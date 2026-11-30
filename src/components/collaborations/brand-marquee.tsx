import { Flower2, Sparkles } from "lucide-react";
import { brandLogos } from "@/config/site";

export function BrandMarquee() {
  const loop = [...brandLogos, ...brandLogos];

  return (
    <section aria-labelledby="brand-marquee-heading" className="overflow-hidden border-y border-border/70 bg-white/50 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2
          id="brand-marquee-heading"
          className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground"
        >
          Brands we&apos;ve happily worked with
        </h2>
      </div>
      <div className="relative mt-6 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        <div className="animate-marquee flex w-max shrink-0 items-center gap-4 pr-4">
          {loop.map((brand, index) => (
            <div
              key={`${brand}-${index}`}
              aria-hidden={index >= brandLogos.length}
              className="flex min-w-44 items-center justify-center gap-2 rounded-2xl border border-border/70 bg-white px-6 py-4 text-sm font-extrabold text-muted-foreground shadow-sm sm:min-w-56 sm:text-base"
            >
              <span aria-hidden className="text-primary">
                {index % 2 === 0 ? <Flower2 className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              </span>
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
