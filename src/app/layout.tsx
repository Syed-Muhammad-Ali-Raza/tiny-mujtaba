import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SparkleCursor } from "@/components/sparkle-cursor";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/config/site";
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
  robots: { index: true, follow: true },
  category: "lifestyle",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.nickname,
  alternateName: site.handle,
  url: site.siteUrl,
  description: site.description,
  sameAs: [site.instagramUrl],
};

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
