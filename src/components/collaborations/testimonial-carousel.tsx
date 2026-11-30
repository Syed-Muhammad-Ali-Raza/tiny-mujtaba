"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { CarouselNavigator } from "@/components/carousel-navigator";
import { Icon } from "@/components/icon";
import { testimonials } from "@/config/site";

const AUTO_DELAY = 6500;

const themes = [
  {
    bg: "bg-[#f9d5e5]",
    button: "bg-[#b84076]",
    dot: "bg-[#efbcd1]",
    progress: "bg-[#efbcd1]",
  },
  {
    bg: "bg-[#dcefff]",
    button: "bg-[#3d719d]",
    dot: "bg-[#bbd9ee]",
    progress: "bg-[#bbd9ee]",
  },
  {
    bg: "bg-[#fff0b8]",
    button: "bg-[#9a7317]",
    dot: "bg-[#f3dd97]",
    progress: "bg-[#f3dd97]",
  },
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => {
      setCurrentIndex((index) => (index + 1) % testimonials.length);
    }, AUTO_DELAY);
    return () => window.clearTimeout(timer);
  }, [currentIndex, reduceMotion]);

  const active = testimonials[currentIndex];

  return (
    <div className="soft-card mx-auto max-w-3xl rounded-[2rem] p-6 sm:p-10">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Brand testimonials"
        className="min-h-64 sm:min-h-56"
      >
        <AnimatePresence mode="wait">
          <motion.figure
            key={currentIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${currentIndex + 1} of ${testimonials.length}`}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <span aria-hidden className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-baby-pink/70 text-primary">
              <Quote className="h-5 w-5 fill-current" />
            </span>
            <blockquote className="mt-5 font-heading text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
              “{active.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-baby-blue text-primary">
                <Icon name={active.icon} className="h-5 w-5" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-extrabold">{active.name}</span>
                <span className="block text-xs text-muted-foreground">{active.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-7 flex justify-center">
        <CarouselNavigator
          totalSlides={testimonials.length}
          autoDelay={AUTO_DELAY}
          themes={themes}
          currentIndex={currentIndex}
          onIndexChange={setCurrentIndex}
        />
      </div>
    </div>
  );
}
