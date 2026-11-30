import type { Metadata } from "next";
import { BrandCta } from "@/components/brand-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { StatsStrip } from "@/components/home/stats-strip";
import { AudienceCharts } from "@/components/media-kit/audience-charts";
import { DownloadCard } from "@/components/media-kit/download-card";
import { MediaKitOfferings } from "@/components/media-kit/offering-grid";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const description = `Audience insights, content formats, and collaboration options for brands working with ${site.nickname}.`;

export const metadata: Metadata = pageMetadata({
  title: "Media Kit",
  description,
  path: "/media-kit",
});

export default function MediaKitPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/media-kit", title: "Media Kit", description }),
          breadcrumbSchema("/media-kit", [{ label: "Media Kit" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Media Kit" }]} />
      <PageHero
        eyebrow="Media kit"
        title="Everything you need to say hello"
        description="A friendly, transparent snapshot of the audience, the content, and the ways we can work together."
      />
      <StatsStrip />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Who's here"
          title="A community of engaged grown-ups"
          description="Broad audience insights from Instagram. No precise locations or personal details, just the picture brands need."
        />
        <div className="mt-10">
          <AudienceCharts />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
        <SectionHeading
          eyebrow="What we make"
          title="Content that feels like play, not an ad"
          description="Every format is shaped around the account's gentle, joyful voice."
        />
        <div className="mt-12">
          <MediaKitOfferings />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <DownloadCard />
      </section>

      <BrandCta
        eyebrow="Ready when you are"
        title="Let's build something delightful together"
        description="Share your idea and we'll send a tailored proposal with honest pricing and a simple timeline."
      />
    </>
  );
}
