"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Heart, Play, Sparkles, Users } from "lucide-react";
import { Icon, type IconName } from "@/components/icon";
import { InstagramIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

const floatingShapes: { name: IconName; className: string; delay: number }[] = [
  { name: "blocks", className: "left-[4%] top-[18%] h-12 w-12 text-[#b84076]", delay: 0 },
  { name: "cloud", className: "right-[8%] top-[12%] h-14 w-14 text-[#6ea5cd]", delay: 0.6 },
  { name: "milk", className: "bottom-[18%] left-[10%] h-12 w-12 text-[#c08a3e]", delay: 1.1 },
  { name: "party", className: "bottom-[12%] right-[12%] h-12 w-12 text-[#b84076]", delay: 0.3 },
  { name: "sparkle", className: "left-[24%] top-[8%] h-8 w-8 text-[#d77bb0]", delay: 0.9 },
  { name: "rainbow", className: "right-[26%] bottom-[6%] h-10 w-10 text-[#6ea5cd]", delay: 1.4 },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-baby-pink/50 blur-3xl" />
        <span className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-baby-blue/55 blur-3xl" />
        <span className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-soft-yellow/45 blur-3xl" />
        {floatingShapes.map((shape, index) => (
          <motion.span
            key={shape.name}
            aria-hidden
            className={`absolute hidden md:block ${shape.className}`}
            animate={
              reduceMotion
                ? undefined
                : { y: [0, index % 2 === 0 ? -18 : 14, 0], rotate: [0, index % 2 === 0 ? 8 : -8, 0] }
            }
            transition={{
              duration: 5 + index * 0.4,
              delay: shape.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon name={shape.name} className="h-full w-full" />
          </motion.span>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="text-center lg:text-left">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary shadow-sm backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Parent made and brand friendly
          </motion.div>

          <motion.h1
            className="mt-6 text-[2.75rem] font-extrabold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Big smiles,
            <span className="relative mx-2 inline-block text-primary">
              tiny trends
              <motion.svg
                aria-hidden
                viewBox="0 0 300 16"
                className="absolute -bottom-2 left-0 w-full text-baby-pink"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
              >
                <motion.path
                  d="M3 11 C 75 2, 225 2, 297 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
            &amp; real magic.
          </motion.h1>

          <motion.p
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0 sm:text-xl"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, we&apos;re {site.nickname}! We share cozy everyday moments, playful milestones, and
            the baby finds we genuinely love. Brands come for the joyful content and stay for the
            community that trusts us.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button asChild size="lg" className="rounded-full px-7 text-base shadow-lg shadow-primary/20">
              <Link href="/contact">
                Let&apos;s collaborate <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7 text-base bg-white/70">
              <Link href="/media-kit">
                <Heart className="h-4 w-4" aria-hidden /> View media kit
              </Link>
            </Button>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-semibold text-muted-foreground lg:justify-start"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
          >
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <InstagramIcon className="h-4 w-4" aria-hidden /> {site.handle}
            </a>
            <span aria-hidden className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 sm:block" />
            <span className="inline-flex items-center gap-2">
              <Play className="h-4 w-4 fill-current" aria-hidden /> Reels parents actually watch
            </span>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.75rem] border-8 border-white/80 bg-baby-pink shadow-[0_30px_90px_-40px_rgba(87,52,76,0.6)]">
            <Image
              src="/images/hero/hero.jpg"
              alt="Candid photo representing Tiny Mujtaba"
              fill
              sizes="(max-width: 768px) 90vw, 430px"
              className="object-cover object-center"
              priority
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/20" />
            <div className="absolute left-4 top-4 rounded-2xl bg-white/90 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur">
              {site.handle}
            </div>
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white/90 px-5 py-3 text-sm font-extrabold text-foreground shadow-md backdrop-blur">
              <Heart className="h-4 w-4 text-primary" aria-hidden /> Joy delivered daily
            </div>
            <motion.div
              aria-hidden
              className="absolute -right-4 top-1/4 flex items-center gap-1.5 rounded-3xl bg-soft-yellow px-4 py-3 text-sm font-extrabold text-foreground shadow-lg"
              animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-4 w-4" /> 100k+ smiles
            </motion.div>
            <motion.div
              aria-hidden
              className="absolute -left-4 bottom-1/4 flex items-center gap-1.5 rounded-3xl bg-baby-blue px-4 py-3 text-sm font-extrabold text-foreground shadow-lg"
              animate={reduceMotion ? undefined : { y: [0, 12, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <Users className="h-4 w-4" /> New friends daily
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
