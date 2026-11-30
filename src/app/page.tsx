import type { Metadata } from "next";
import { BrandCta } from "@/components/brand-cta";
import { Hero } from "@/components/home/hero";
import { MilestoneTimeline } from "@/components/home/milestone-timeline";
import { PostGrid } from "@/components/home/post-grid";
import { StatsStrip } from "@/components/home/stats-strip";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `${site.nickname} | Baby Lifestyle & Brand Collaborations`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.nickname} | Tiny milestones, big smiles`,
    description: site.description,
    url: site.siteUrl,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <PostGrid />
      <MilestoneTimeline />
      <BrandCta />
    </>
  );
}
