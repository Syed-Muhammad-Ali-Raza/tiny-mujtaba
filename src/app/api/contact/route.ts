import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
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
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages right now. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot: pretend bots succeeded so they do not retry with different values.
  if (data.companyWebsite) {
    return NextResponse.json({ ok: true, message: "Thanks for reaching out!" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { ok: false, error: "The contact form is not configured yet. Please email us directly." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New collaboration inquiry from ${data.brand}`,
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
    return NextResponse.json(
      { ok: false, error: "We could not send your message. Please try again or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Thanks for reaching out! We'll be in touch soon." });
}
