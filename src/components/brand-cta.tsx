import Link from "next/link";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { site } from "@/config/site";

type BrandCtaProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function BrandCta({
  eyebrow = "Let's make something lovely",
  title = "Have a brand our families would adore?",
  description = "Tell us what you're dreaming up. We'll reply with availability, rates, and ideas that fit naturally into the account.",
}: BrandCtaProps) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-gradient-to-br from-baby-pink via-white to-baby-blue px-6 py-14 text-center shadow-[0_30px_80px_-50px_rgba(87,52,76,0.7)] sm:px-12 sm:py-20">
        <span aria-hidden className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full bg-soft-yellow/60 blur-2xl" />
        <span aria-hidden className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-white/60 blur-2xl" />
        <span className="relative inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary shadow-sm backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> {eyebrow}
        </span>
        <h2 className="relative mx-auto mt-6 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="rounded-full px-7 shadow-lg shadow-primary/20">
            <Link href="/contact">
              Start a conversation <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full bg-white/80 px-7">
            <a href={`mailto:${site.businessEmail}`}>
              <Heart className="h-4 w-4" aria-hidden /> Email {site.nickname}
            </a>
          </Button>
        </div>
        <p className="relative mt-5 text-xs font-semibold text-muted-foreground">
          Typical reply time: 1 to 2 business days
        </p>
      </Reveal>
    </section>
  );
}
