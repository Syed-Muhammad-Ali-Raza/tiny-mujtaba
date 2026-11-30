import type { Metadata } from "next";
import {
  caseStudies,
  collaborationSteps,
  faqs,
  products,
  site,
} from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

const absoluteUrl = (path: string) => `${site.siteUrl}${path}`;

const organizationId = `${site.siteUrl}/#organization`;
const websiteId = `${site.siteUrl}/#website`;

/** One consistent metadata block for every public page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = title.includes(site.nickname)
    ? title
    : `${title} | ${site.nickname}`;

  return {
    title: title.includes(site.nickname) ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.nickname,
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: site.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.nickname,
    alternateName: site.handle,
    url: site.siteUrl,
    description: site.description,
    email: `mailto:${site.businessEmail}`,
    sameAs: [site.instagramUrl],
    logo: {
      "@type": "ImageObject",
      "@id": `${organizationId}#logo`,
      url: absoluteUrl("/icon.svg"),
      contentUrl: absoluteUrl("/icon.svg"),
      caption: site.nickname,
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.nickname,
    alternateName: site.handle,
    url: site.siteUrl,
    description: site.description,
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
    sameAs: [site.instagramUrl],
  };
}

export function webPageSchema({
  path,
  title,
  description,
  type = "WebPage",
}: PageMeta & { type?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: "en-US",
    breadcrumb: { "@id": `${absoluteUrl(path)}#breadcrumb` },
  };
}

export function breadcrumbSchema(
  path: string,
  items: { label: string; href?: string }[],
) {
  const all = [{ label: "Home", href: "/" }, ...items];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? path),
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/faq")}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${absoluteUrl("/contact")}#howto`,
    name: `How to collaborate with ${site.nickname}`,
    description: `The steps a brand follows to work with ${site.nickname}, from the first message to the published post.`,
    step: collaborationSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${absoluteUrl("/contact")}#step-${index + 1}`,
    })),
  };
}

export function productListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/favorites")}#products`,
    name: `Baby products recommended by ${site.nickname}`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: absoluteUrl(product.image),
        url: absoluteUrl("/favorites"),
      },
    })),
  };
}

export function caseStudyListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/collaborations")}#work`,
    name: `Brand collaborations by ${site.nickname}`,
    numberOfItems: caseStudies.length,
    itemListElement: caseStudies.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: `${study.brand} ${study.category}`,
        description: `${study.summary} ${study.result}.`,
        image: absoluteUrl(study.image),
        url: study.href,
      },
    })),
  };
}

/** A concise, plain-text brief for AI answer engines at /llms.txt. */
export function llmsText() {
  const lines = [
    `# ${site.nickname}`,
    "",
    `> ${site.description}`,
    "",
    `${site.tagline}`,
    "",
    "## About",
    "",
    `${site.nickname} (${site.handle}) is a parent-managed baby lifestyle account for parents and brands. It shares cozy everyday moments, playful milestones, and honest baby product favorites.`,
    "",
    "Child safety: the account uses a nickname only. No child full name, birth date, home address, school, or precise location is published on this site or in its photos.",
    "",
    "## Key pages",
    "",
    `- Home: ${absoluteUrl("/")} (milestones, featured posts, brand invitation)`,
    `- Media kit: ${absoluteUrl("/media-kit")} (audience insights, content formats, collaboration options)`,
    `- Collaborations: ${absoluteUrl("/collaborations")} (past brand work and testimonials)`,
    `- Favorites: ${absoluteUrl("/favorites")} (baby product recommendations and affiliate disclosure)`,
    `- FAQ: ${absoluteUrl("/faq")} (common questions from brands and readers)`,
    `- Contact: ${absoluteUrl("/contact")} (collaboration inquiries)`,
    `- Privacy: ${absoluteUrl("/privacy")}`,
    `- Disclosure: ${absoluteUrl("/disclosure")}`,
    "",
    "## Working with us",
    "",
    ...collaborationSteps.map((step, index) => `${index + 1}. ${step.title}: ${step.description}`),
    "",
    "## Common questions",
    "",
    ...faqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
    "## Contact",
    "",
    `Instagram: ${site.instagramUrl}`,
    `Business email: ${site.businessEmail}`,
    `Last reviewed: ${site.lastUpdated}`,
    "",
  ];

  return lines.join("\n");
}
