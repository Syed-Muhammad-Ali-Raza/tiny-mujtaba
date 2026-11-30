import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { disclosureSections, site } from "@/config/site";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const description = `Sponsored content, affiliate links, and child-safety practices for ${site.nickname}.`;

export const metadata: Metadata = pageMetadata({
  title: "Disclosure",
  description,
  path: "/disclosure",
});

export default function DisclosurePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/disclosure", title: "Disclosure", description }),
          breadcrumbSchema("/disclosure", [{ label: "Disclosure" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Disclosure" }]} />
      <LegalPage
        eyebrow="Disclosure"
        title="Honest from the start"
        description="How we label partnerships, handle affiliate links, and protect the child in every post."
        intro="Trust is the heart of this little community. Here's exactly how sponsored work and recommendations are handled."
        sections={disclosureSections}
      />
    </>
  );
}
