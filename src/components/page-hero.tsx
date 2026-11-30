import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-8 pt-16 sm:pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-baby-pink/40 blur-3xl" />
        <span className="absolute -right-10 top-0 h-64 w-64 rounded-full bg-baby-blue/50 blur-3xl" />
        <span className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-soft-yellow/45 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> {eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
          {children ? <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
