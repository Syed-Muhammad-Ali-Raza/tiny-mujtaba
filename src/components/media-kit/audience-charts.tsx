"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { audienceStats, type AudienceStat } from "@/config/site";

function ProgressGroup({ title, subtitle, items }: { title: string; subtitle: string; items: AudienceStat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="soft-card rounded-[1.75rem] p-6 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-heading text-xl font-extrabold">{title}</h3>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</span>
      </div>
      <div className="mt-6 space-y-4">
        {items.map((item, index) => (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-bold text-foreground">{item.label}</span>
              <span className="font-extrabold text-primary">{item.display}</span>
            </div>
            <div
              className="h-3 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-label={`${title}: ${item.label}`}
              aria-valuenow={item.value}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className={`h-full rounded-full ${
                  index % 3 === 0
                    ? "bg-primary"
                    : index % 3 === 1
                      ? "bg-[#6aa7d8]"
                      : "bg-[#e9b949]"
                }`}
                initial={reduceMotion ? false : { width: 0 }}
                animate={isInView ? { width: `${item.value}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: reduceMotion ? 0 : index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AudienceCharts() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ProgressGroup title="Age range" subtitle="Adults" items={audienceStats.ageRange} />
      <ProgressGroup title="Gender split" subtitle="Instagram insights" items={audienceStats.genderSplit} />
      <ProgressGroup title="Top regions" subtitle="Broad areas only" items={audienceStats.topLocations} />
    </div>
  );
}
