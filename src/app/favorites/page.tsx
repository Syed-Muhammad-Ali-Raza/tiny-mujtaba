import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGallery } from "@/components/favorites/product-gallery";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/config/site";
import {
  breadcrumbSchema,
  pageMetadata,
  productListSchema,
  webPageSchema,
} from "@/lib/seo";

const description = `Baby products ${site.nickname} genuinely loves, with easy-to-browse categories and honest notes.`;

export const metadata: Metadata = pageMetadata({
  title: "Favorites",
  description,
  path: "/favorites",
});

export default function FavoritesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/favorites", title: "Favorites", description }),
          productListSchema(),
          breadcrumbSchema("/favorites", [{ label: "Favorites" }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Favorites" }]} />
      <PageHero
        eyebrow="Favorites"
        title="The things we actually reach for"
        description="A little shelf of baby gear, toys, and everyday heroes, organized so you can find what you need fast."
      />

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8">
        <ProductGallery />
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-12 sm:px-8">
        <Reveal className="flex flex-col items-start gap-4 rounded-[1.5rem] border border-border/70 bg-baby-blue/40 p-6 sm:flex-row sm:items-center sm:p-7">
          <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/80 text-secondary-foreground shadow-sm">
            <Info className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <h2 className="font-heading text-lg font-extrabold">A quick note about links</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{site.disclosureNote}</p>
          </div>
          <Link
            href="/disclosure"
            className="shrink-0 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-sm"
          >
            Read full disclosure
          </Link>
        </Reveal>
      </section>
    </>
  );
}
