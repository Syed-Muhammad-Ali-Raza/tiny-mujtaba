"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import { milestones } from "@/config/site";

export function MilestoneTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden bg-white/45 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-border" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our journey"
          title="Tiny milestones, one big happy story"
          description="Every little first is worth celebrating, and we're so glad you're here for them."
        />

        <div ref={containerRef} className="relative mt-16">
          <div aria-hidden className="absolute left-4 top-0 h-full w-1 rounded-full bg-border md:left-1/2 md:-translate-x-1/2">
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-primary via-[#d77bb0] to-[#8aaed0]"
              style={reduceMotion ? { scaleY: 1 } : { scaleY: lineScale }}
            />
          </div>

          <ol className="space-y-10 md:space-y-14">
            {milestones.map((milestone, index) => {
              const right = index % 2 === 1;
              return (
                <motion.li
                  key={milestone.month}
                  className={`relative grid gap-4 pl-12 md:grid-cols-2 md:gap-14 md:pl-0 ${
                    right ? "md:[&>div:first-child]:order-2" : ""
                  }`}
                  initial={reduceMotion ? false : { opacity: 0, x: right ? 34 : -34 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    aria-hidden
                    className="absolute left-[10px] top-5 z-10 grid h-9 w-9 place-items-center rounded-full border-4 border-white bg-baby-pink text-primary shadow-md md:left-1/2 md:-translate-x-1/2"
                  >
                    <Icon name={milestone.icon} className="h-4 w-4" />
                  </span>
                  <div className="soft-card rounded-[1.75rem] p-5 sm:p-6">
                    <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                      {milestone.month}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-extrabold sm:text-2xl">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {milestone.description}
                    </p>
                  </div>
                  <div aria-hidden className="hidden md:block" />
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
