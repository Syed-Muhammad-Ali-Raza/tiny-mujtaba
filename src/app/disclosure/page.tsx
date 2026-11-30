import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { disclosureSections, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Disclosure",
  description: `Sponsored content, affiliate links, and child-safety practices for ${site.nickname}.`,
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return (
    <LegalPage
      eyebrow="Disclosure"
      title="Honest from the start"
      description="How we label partnerships, handle affiliate links, and protect the child in every post."
      intro="Trust is the heart of this little community. Here's exactly how sponsored work and recommendations are handled."
      sections={disclosureSections}
    />
  );
}
