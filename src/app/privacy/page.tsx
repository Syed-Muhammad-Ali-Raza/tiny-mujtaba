import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacySections, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.nickname} handles the information brands and visitors share.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy, kept simple"
      description="What we collect, why we collect it, and how we keep a child's details out of it."
      intro="We respect your inbox and your family's privacy. This page explains what happens when you contact us or browse this site."
      sections={privacySections}
    />
  );
}
