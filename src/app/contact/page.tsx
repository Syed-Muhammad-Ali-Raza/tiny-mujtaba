import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm, ContactSidebar } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/config/site";
import {
  breadcrumbSchema,
  howToSchema,
  pageMetadata,
  webPageSchema,
} from "@/lib/seo";

const description = `Pitch a collaboration, ask a question, or say hello to ${site.nickname}.`;

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/contact", title: "Contact", description, type: "ContactPage" }),
          howToSchema(),
          breadcrumbSchema("/contact", [{ label: "Contact" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Contact" }]} />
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
