import type { Metadata } from "next";
import { ContactForm, ContactSidebar } from "@/components/contact/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Pitch a collaboration, ask a question, or say hello to ${site.nickname}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${site.nickname}`,
    description: `Pitch a collaboration, ask a question, or say hello to ${site.nickname}.`,
    url: `${site.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say hello"
        title="Let's make something wonderful"
        description="Tell us a little about your brand and what you have in mind. We read every message ourselves."
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <Reveal className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <ContactForm />
          <ContactSidebar />
        </Reveal>
      </section>
    </>
  );
}
