"use client";

import { motion, useReducedMotion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { PlaceholderImage } from "@/components/placeholder-image";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";
import { featuredPosts, site } from "@/config/site";

const toneClass = {
  pink: "from-baby-pink/70 to-white",
  blue: "from-baby-blue/70 to-white",
  yellow: "from-soft-yellow/70 to-white",
} as const;

export function PostGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="Little moments"
        title="A feed full of feel-good things"
        description="A peek at the kind of content our community comes back for. Tap any card to say hello on Instagram."
        action={
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <InstagramIcon className="h-4 w-4" aria-hidden /> Follow along
          </a>
        }
      />

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {featuredPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : (index % 3) * 0.08 }}
          >
            <TiltCard className="h-full">
              <a
                href={post.href}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-[1.75rem] border border-border/80 bg-gradient-to-br shadow-[0_18px_40px_-30px_rgba(87,52,76,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${toneClass[post.tone]}`} />
                <PlaceholderImage
                  src={post.image}
                  alt={post.alt}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/45 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 sm:h-10 sm:w-10">
                  <InstagramIcon className="h-4 w-4" aria-hidden />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
                  <p className="line-clamp-2 text-xs font-extrabold leading-snug drop-shadow sm:text-sm">
                    {post.caption}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-white/90 sm:text-xs">
                    <Heart className="h-3 w-3 fill-current" aria-hidden /> {post.likes}
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3" aria-hidden /> little joy
                    </span>
                  </p>
                </div>
              </a>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
