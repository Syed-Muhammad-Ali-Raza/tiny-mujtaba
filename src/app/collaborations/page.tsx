import type { Metadata } from "next";
import { BrandCta } from "@/components/brand-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BrandMarquee } from "@/components/collaborations/brand-marquee";
import { CaseStudyGrid } from "@/components/collaborations/case-study-grid";
import { TestimonialCarousel } from "@/components/collaborations/testimonial-carousel";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import {
  breadcrumbSchema,
  caseStudyListSchema,
  pageMetadata,
  webPageSchema,
} from "@/lib/seo";

const description = `Past brand collaborations, case studies, and testimonials from ${site.nickname}.`;

export const metadata: Metadata = pageMetadata({
  title: "Collaborations",
  description,
  path: "/collaborations",
});

export default function CollaborationsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/collaborations",
            title: "Collaborations",
            description,
            type: "CollectionPage",
          }),
          caseStudyListSchema(),
          breadcrumbSchema("/collaborations", [{ label: "Collaborations" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Collaborations" }]} />
      <PageHero
        eyebrow="Collaborations"
        title="Good stories, made together"
        description="A few brands we've had the joy of working with, and the kind words they left behind."
      />
      <BrandMarquee />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Case studies"
          title="Campaigns with a little extra sparkle"
          description="Each partnership was shaped around the account's voice and the brand's goals."
        />
        <div className="mt-12">
          <CaseStudyGrid />
        </div>
      </section>

      <section className="bg-white/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Kind words"
            title="What our brand partners say"
            description="Real feedback from the people behind the products."
          />
          <div className="mt-12">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <BrandCta
        eyebrow="Your brand could be next"
        title="Let's tell your story our way"
        description="We keep collaborations warm, honest, and clear from the first email to the final post."
      />
    </>
  );
}
