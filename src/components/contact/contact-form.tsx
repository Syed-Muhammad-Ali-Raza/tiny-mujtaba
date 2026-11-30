"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Mail, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/floating-input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { budgetRanges, collaborationOptions, site } from "@/config/site";
import { contactSchema, type ContactFormInput, type ContactInput } from "@/lib/contact";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-bold text-destructive">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      brand: "",
      collaborationType: "",
      budgetRange: "",
      message: "",
      companyWebsite: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Something went wrong. Please try again.");
      }

      toast.success("Message sent!", {
        description: "Thanks for reaching out. We'll reply within 1 to 2 business days.",
      });
      setSubmitted(true);
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "We couldn't send that message.");
    }
  }

  return (
    <div className="soft-card rounded-[2rem] p-6 sm:p-9 lg:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-96 flex-col items-center justify-center text-center"
          >
            <motion.span
              aria-hidden
              className="grid h-20 w-20 place-items-center rounded-full bg-baby-pink text-primary"
              animate={reduceMotion ? undefined : { rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            >
              <CheckCircle2 className="h-10 w-10" />
            </motion.span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold">Your note is on its way!</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              We&apos;ll read every word and get back to you within 1 to 2 business days. In the meantime, feel free to
              explore the media kit.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button className="rounded-full px-6" onClick={() => setSubmitted(false)}>
                Send another note
              </Button>
              <Button asChild variant="outline" className="rounded-full bg-white/70 px-6">
                <a href="/media-kit">View media kit</a>
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <FloatingInput
                  label="Your name"
                  className="h-13 rounded-2xl border-border/80 bg-white/70 px-5 py-3.5 text-base"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-error"
                  autoComplete="name"
                  {...register("name")}
                />
                <FieldError id="name-error" message={errors.name?.message} />
              </div>
              <div>
                <FloatingInput
                  label="Work email"
                  type="email"
                  className="h-13 rounded-2xl border-border/80 bg-white/70 px-5 py-3.5 text-base"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-error"
                  autoComplete="email"
                  {...register("email")}
                />
                <FieldError id="email-error" message={errors.email?.message} />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <FloatingInput
                  label="Brand name"
                  className="h-13 rounded-2xl border-border/80 bg-white/70 px-5 py-3.5 text-base"
                  aria-invalid={Boolean(errors.brand)}
                  aria-describedby="brand-error"
                  autoComplete="organization"
                  {...register("brand")}
                />
                <FieldError id="brand-error" message={errors.brand?.message} />
              </div>

              <div>
                <Label htmlFor="collaboration-type" className="mb-1.5 block text-sm font-bold">
                  Collaboration type
                </Label>
                <Controller
                  control={control}
                  name="collaborationType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        id="collaboration-type"
                        className="h-13 w-full rounded-2xl border-border/80 bg-white/70 px-5"
                        aria-invalid={Boolean(errors.collaborationType)}
                        aria-describedby="collaboration-error"
                      >
                        <SelectValue placeholder="Choose one" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {collaborationOptions.map((option) => (
                          <SelectItem key={option} value={option} className="rounded-xl font-semibold">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError id="collaboration-error" message={errors.collaborationType?.message} />
              </div>
            </div>

            <div>
              <Label htmlFor="budget-range" className="mb-1.5 block text-sm font-bold">
                Budget range
              </Label>
              <Controller
                control={control}
                name="budgetRange"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id="budget-range"
                      className="h-13 w-full rounded-2xl border-border/80 bg-white/70 px-5"
                      aria-invalid={Boolean(errors.budgetRange)}
                      aria-describedby="budget-error"
                    >
                      <SelectValue placeholder="Choose one" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      {budgetRanges.map((option) => (
                        <SelectItem key={option} value={option} className="rounded-xl font-semibold">
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError id="budget-error" message={errors.budgetRange?.message} />
            </div>

            <div>
              <Label htmlFor="message" className="mb-1.5 block text-sm font-bold">
                Tell us about your idea
              </Label>
              <Textarea
                id="message"
                rows={6}
                placeholder="What are you launching? What would the perfect collaboration look like?"
                className="resize-none rounded-2xl border-border/80 bg-white/70 p-5 text-base leading-relaxed"
                aria-invalid={Boolean(errors.message)}
                aria-describedby="message-error"
                {...register("message")}
              />
              <FieldError id="message-error" message={errors.message?.message} />
            </div>

            <div aria-hidden className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
              <label htmlFor="companyWebsite">Leave this field empty</label>
              <input id="companyWebsite" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
            </div>

            <div className="flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-muted-foreground">
                By sending, you agree that we may reply to your inquiry. We never share your details.
              </p>
              <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0 rounded-full px-7">
                {isSubmitting ? (
                  <>
                    <Send className="h-4 w-4 animate-pulse" aria-hidden /> Sending…
                  </>
                ) : (
                  <>
                    Send note <ArrowRight className="h-4 w-4" aria-hidden />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactSidebar() {
  return (
    <div className="space-y-5">
      <div className="soft-card rounded-[1.6rem] p-6">
        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-baby-pink text-primary">
          <Sparkles className="h-5 w-5" />
        </span>
        <h2 className="mt-4 font-heading text-xl font-extrabold">What happens next?</h2>
        <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
          <li className="flex gap-3">
            <span aria-hidden className="font-extrabold text-primary">1.</span> We read your note and check the fit.
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="font-extrabold text-primary">2.</span> We reply with rates, ideas, and availability.
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="font-extrabold text-primary">3.</span> Together, we make something lovely.
          </li>
        </ol>
      </div>

      <div className="rounded-[1.6rem] border border-border/70 bg-baby-blue/45 p-6">
        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-white/80 text-secondary-foreground">
          <Mail className="h-5 w-5" />
        </span>
        <h2 className="mt-4 font-heading text-xl font-extrabold">Prefer email?</h2>
        <a
          href={`mailto:${site.businessEmail}`}
          className="mt-2 inline-block break-all text-sm font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
        >
          {site.businessEmail}
        </a>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Include your brand, timeline, and budget so we can reply with a useful answer.
        </p>
      </div>

      <div className="rounded-[1.6rem] bg-soft-yellow/55 p-6 text-sm leading-relaxed text-muted-foreground">
        <p className="font-extrabold text-foreground">A quick note on safety</p>
        <p className="mt-2">
          We never share identifying details about the child. Please don&apos;t ask for a full name, birth date, address,
          or precise location, and we&apos;ll happily decline those requests.
        </p>
      </div>
    </div>
  );
}
