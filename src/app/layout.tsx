import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SparkleCursor } from "@/components/sparkle-cursor";
import { Toaster } from "@/components/ui/sonner";
import { site, verification } from "@/config/site";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fff8f2",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.nickname} | Playful Baby Lifestyle & Brand Collaborations`,
    template: `%s | ${site.nickname}`,
  },
  description: site.description,
  applicationName: site.nickname,
  authors: [{ name: `${site.nickname} (parent-managed)` }],
  keywords: [
    "baby influencer",
    "baby lifestyle",
    "parent creator",
    "family brand collaborations",
    "baby product reviews",
    "sponsored baby content",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.siteUrl,
    siteName: site.nickname,
    title: `${site.nickname} | Tiny milestones, big smiles`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.nickname} | Tiny milestones, big smiles`,
    description: site.description,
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
  verification: {
    google: verification.google || undefined,
    yandex: verification.yandex || undefined,
    other: verification.bing
      ? { "msvalidate.01": verification.bing }
      : undefined,
  },
  category: "lifestyle",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
};

const structuredData = [websiteSchema(), organizationSchema()];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${baloo.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={structuredData} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to content
        </a>
        <SparkleCursor />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
