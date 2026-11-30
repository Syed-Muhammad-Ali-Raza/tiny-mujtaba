"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { PlaceholderImage } from "@/components/placeholder-image";
import { TiltCard } from "@/components/tilt-card";
import { caseStudies } from "@/config/site";

export function CaseStudyGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {caseStudies.map((study, index) => (
        <motion.article
          key={study.brand}
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : index * 0.1 }}
        >
          <TiltCard className="h-full">
            <article className="soft-card flex h-full flex-col overflow-hidden rounded-[1.75rem]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <PlaceholderImage
                  src={study.image}
                  alt={study.alt}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-extrabold text-primary shadow-sm backdrop-blur">
                  {study.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-2xl font-extrabold">{study.brand}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{study.summary}</p>
                <div className="mt-5 flex items-center gap-2 rounded-2xl bg-baby-blue/50 px-4 py-3 text-sm font-bold text-secondary-foreground">
                  <TrendingUp className="h-4 w-4 shrink-0" aria-hidden />
                  {study.result}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-lg font-extrabold text-primary">{study.metric}</span>
                  <a
                    href={study.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition hover:-translate-y-0.5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`View the ${study.brand} collaboration on Instagram`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          </TiltCard>
        </motion.article>
      ))}
    </div>
  );
}
