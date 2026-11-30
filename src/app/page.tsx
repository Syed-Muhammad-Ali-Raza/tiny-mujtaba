import type { Metadata } from "next";
import { BrandCta } from "@/components/brand-cta";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/home/hero";
import { MilestoneTimeline } from "@/components/home/milestone-timeline";
import { PostGrid } from "@/components/home/post-grid";
import { StatsStrip } from "@/components/home/stats-strip";
import { site } from "@/config/site";
import { pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.nickname} | Baby Lifestyle & Brand Collaborations`,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/",
          title: `${site.nickname} baby lifestyle and brand collaborations`,
          description: site.description,
          type: "ProfilePage",
        })}
      />
      <Hero />
      <StatsStrip />
      <PostGrid />
      <MilestoneTimeline />
      <BrandCta />
    </>
  );
}
