"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { ContinuousTabs } from "@/components/continuous-tabs";
import { PlaceholderImage } from "@/components/placeholder-image";
import { TiltCard } from "@/components/tilt-card";
import { productCategories, products } from "@/config/site";

const tabs = productCategories.map((category) => ({ id: category, label: category }));

export function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const reduceMotion = useReducedMotion();

  const visibleProducts = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  return (
    <div>
      <h2 className="sr-only">Favorite products by category</h2>
      <div className="min-h-16 overflow-x-auto pb-2 [&_nav]:mx-auto [&_nav]:w-max [&_nav]:rounded-full [&_nav]:border-border/70 [&_nav]:bg-white/75 [&_nav]:shadow-sm [&_nav]:backdrop-blur [&_button]:whitespace-nowrap [&_button]:rounded-full">
        <ContinuousTabs
          tabs={tabs}
          defaultActiveId="All"
          onChange={setActiveCategory}
        />
      </div>

      <p className="mt-4 text-center text-xs font-semibold text-muted-foreground" aria-live="polite">
        Showing {visibleProducts.length} {visibleProducts.length === 1 ? "favorite" : "favorites"}
        {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
      </p>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visibleProducts.map((product) => (
            <motion.article
              key={product.id}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <article className="soft-card flex h-full flex-col overflow-hidden rounded-[1.6rem]">
                  <div className="relative aspect-square overflow-hidden">
                    <PlaceholderImage
                      src={product.image}
                      alt={product.alt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 hover:scale-110"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-extrabold text-primary shadow-sm backdrop-blur">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-lg font-extrabold leading-snug">{product.name}</h3>
                      <span aria-hidden className="text-sm font-extrabold text-muted-foreground">
                        {product.price}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                    <a
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="nofollow sponsored noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <Heart className="h-4 w-4" aria-hidden /> See it <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      <span className="sr-only">(affiliate link)</span>
                    </a>
                  </div>
                </article>
              </TiltCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleProducts.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">No favorites in this category yet. Check back soon!</p>
      ) : null}

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs font-semibold text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
        Some links are affiliate links. We only recommend things we genuinely like.
      </p>
    </div>
  );
}
