"use client";

import { motion, useReducedMotion } from "motion/react";
import { Icon, type IconName } from "@/components/icon";
import { TiltCard } from "@/components/tilt-card";
import { collaborationTypes, contentCategories } from "@/config/site";

type Offering = {
  title: string;
  description: string;
  icon: IconName;
};

function OfferingCards({ title, items, tone }: { title: string; items: Offering[]; tone: "pink" | "blue" }) {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <h3 className="font-heading text-2xl font-extrabold sm:text-3xl">{title}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.05 }}
          >
            <TiltCard className="h-full">
              <div
                className={`h-full rounded-[1.5rem] border border-border/70 p-5 shadow-sm transition ${
                  tone === "pink" ? "bg-baby-pink/35" : "bg-baby-blue/45"
                }`}
              >
                <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-white/80 text-primary shadow-sm">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h4 className="mt-4 font-heading text-lg font-extrabold">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function MediaKitOfferings() {
  return (
    <div className="space-y-14">
      <OfferingCards title="What we create" items={contentCategories} tone="pink" />
      <OfferingCards title="How we work together" items={collaborationTypes} tone="blue" />
    </div>
  );
}
