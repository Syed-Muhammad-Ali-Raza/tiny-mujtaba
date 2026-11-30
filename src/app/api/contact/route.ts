import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_RATE_KEYS = 10_000;
const MAX_BODY_BYTES = 16 * 1024;

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const baseHeaders = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

function json(
  body: unknown,
  status = 200,
  headers: Record<string, string> = {},
) {
  return NextResponse.json(body, {
    status,
    headers: { ...baseHeaders, ...headers },
  });
}

function getClientIp(request: Request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && isIP(realIp)) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  for (const candidate of forwarded?.split(",") ?? []) {
    const ip = candidate.trim();
    if (isIP(ip)) return ip;
  }

  return "unknown";
}

function checkRateLimit(ip: string) {
  const now = Date.now();

  for (const [key, value] of rateLimit) {
    if (value.resetAt < now) rateLimit.delete(key);
  }

  if (rateLimit.size >= MAX_RATE_KEYS) {
    const oldest = rateLimit.keys().next().value;
    if (typeof oldest === "string") rateLimit.delete(oldest);
  }

  const entry = rateLimit.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { limited: false, retryAfter: 0 };
  }

  entry.count += 1;
  return {
    limited: entry.count > MAX_REQUESTS,
    retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const rawHost =
      request.headers.get("x-forwarded-host") ??
      request.headers.get("host") ??
      "";
    const host = rawHost.split(",")[0]?.trim().toLowerCase();
    return Boolean(host) && originHost === host;
  } catch {
    return false;
  }
}

type BodyResult =
  | { ok: true; value: unknown }
  | { ok: false; status: number; error: string };

async function readLimitedJson(request: Request): Promise<BodyResult> {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { ok: false, status: 413, error: "Your message is too long." };
  }

  const reader = request.body?.getReader();
  if (!reader) {
    try {
      return { ok: true, value: JSON.parse(await request.text()) };
    } catch {
      return { ok: false, status: 400, error: "Invalid request." };
    }
  }

  const decoder = new TextDecoder();
  let text = "";
  let received = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      received += value.byteLength;
      if (received > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413, error: "Your message is too long." };
      }

      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400, error: "Invalid request." };
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientIp(request));
  if (limit.limited) {
    return json(
      { ok: false, error: "Too many messages right now. Please try again in a few minutes." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  if (!isSameOrigin(request)) {
    return json({ ok: false, error: "Invalid request origin." }, 403);
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Unsupported content type." }, 415);
  }

  const body = await readLimitedJson(request);
  if (!body.ok) {
    return json({ ok: false, error: body.error }, body.status);
  }

  const parsed = contactSchema.safeParse(body.value);
  if (!parsed.success) {
    return json({ ok: false, error: "Please check the form and try again." }, 400);
  }

  const data = parsed.data;

  // Honeypot: pretend bots succeeded so they do not retry with different values.
  if (data.companyWebsite) {
    return json({ ok: true, message: "Thanks for reaching out!" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return json(
      { ok: false, error: "The contact form is not configured yet. Please email us directly." },
      503,
    );
  }

  const resend = new Resend(apiKey);
  const safeMessage = escapeHtml(data.message).replace(/\r?\n/g, "<br />");
  const safeBrand = data.brand.replace(/[\r\n]+/g, " ").slice(0, 100);

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New collaboration inquiry from ${safeBrand}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Brand: ${data.brand}`,
      `Collaboration: ${data.collaborationType}`,
      `Budget: ${data.budgetRange}`,
      "",
      data.message,
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#403540">
        <h2 style="color:#b84076">New collaboration inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Brand:</strong> ${escapeHtml(data.brand)}</p>
        <p><strong>Collaboration:</strong> ${escapeHtml(data.collaborationType)}</p>
        <p><strong>Budget:</strong> ${escapeHtml(data.budgetRange)}</p>
        <p><strong>Message:</strong><br />${safeMessage}</p>
      </div>
    `,
  });

  if (error) {
    return json(
      { ok: false, error: "We could not send your message. Please try again or email us directly." },
      502,
    );
  }

  return json({ ok: true, message: "Thanks for reaching out! We'll be in touch soon." });
}
