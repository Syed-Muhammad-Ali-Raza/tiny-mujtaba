import type { Metadata } from "next";
import Link from "next/link";
import { BrandCta } from "@/components/brand-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { faqs, site } from "@/config/site";
import {
  breadcrumbSchema,
  faqSchema,
  pageMetadata,
  webPageSchema,
} from "@/lib/seo";

const description = `Answers to common questions about ${site.nickname}, brand collaborations, audience insights, product mentions, and child safety.`;

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/faq", title: "FAQ", description }),
          faqSchema(),
          breadcrumbSchema("/faq", [{ label: "FAQ" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <PageHero
        eyebrow="Good to know"
        title="Questions, answered"
        description="A quick guide for brands, parents, and anyone curious about how this account works."
      />

      <section className="mx-auto max-w-4xl px-5 pb-8 sm:px-8">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Reveal
              key={faq.question}
              className="soft-card rounded-[1.6rem] p-6"
              delay={index * 0.04}
            >
              <h2 className="font-heading text-lg font-extrabold sm:text-xl">{faq.question}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.answer}
              </p>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Still curious?{" "}
          <Link href="/contact" className="font-bold text-primary underline decoration-primary/30 underline-offset-4">
            Send us a note
          </Link>{" "}
          or browse the{" "}
          <Link href="/media-kit" className="font-bold text-primary underline decoration-primary/30 underline-offset-4">
            media kit
          </Link>
          .
        </p>
      </section>

      <BrandCta
        eyebrow="Work with us"
        title="Ready when you are"
        description="Share your idea and we'll send a tailored proposal with honest pricing and a simple timeline."
      />
    </>
  );
}
