import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { privacySections, site } from "@/config/site";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const description = `How ${site.nickname} handles the information brands and visitors share.`;

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/privacy", title: "Privacy Policy", description, type: "PrivacyPolicy" }),
          breadcrumbSchema("/privacy", [{ label: "Privacy" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Privacy" }]} />
      <LegalPage
        eyebrow="Privacy"
        title="Privacy, kept simple"
        description="What we collect, why we collect it, and how we keep a child's details out of it."
        intro="We respect your inbox and your family's privacy. This page explains what happens when you contact us or browse this site."
        sections={privacySections}
      />
    </>
  );
}
