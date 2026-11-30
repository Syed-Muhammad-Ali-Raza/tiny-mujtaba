import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { highlights } from "@/config/site";

export function StatsStrip() {
  return (
    <section aria-label="Account highlights" className="relative py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="soft-card grid grid-cols-2 gap-y-8 rounded-[2rem] px-6 py-8 sm:px-10 lg:grid-cols-4 lg:gap-y-0">
          {highlights.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col items-center text-center ${
                index > 0 ? "lg:border-l lg:border-border" : ""
              }`}
            >
              <CountUp
                value={item.value}
                decimals={item.decimals}
                suffix={item.suffix}
                className="font-heading text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl"
              />
              <p className="mt-1.5 text-sm font-extrabold text-foreground">{item.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.hint}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
