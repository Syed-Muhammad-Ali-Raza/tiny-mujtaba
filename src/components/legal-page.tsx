import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { legalReviewedOn, type PrivacySection } from "@/config/site";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  sections: PrivacySection[];
};

export function LegalPage({ eyebrow, title, description, intro, sections }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />

      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <Reveal className="soft-card rounded-[2rem] p-6 sm:p-10">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
          <div className="mt-10 space-y-9">
            {sections.map((section, index) => (
              <div key={section.heading}>
                <div className="flex items-baseline gap-3">
                  <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-baby-pink text-xs font-extrabold text-[#9c3262]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-xl font-extrabold sm:text-2xl">{section.heading}</h2>
                </div>
                <p className="mt-3 pl-11 text-sm leading-relaxed text-muted-foreground sm:text-base">{section.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 border-t border-border/70 pt-6 text-xs font-semibold text-muted-foreground">
            Last reviewed: {legalReviewedOn}. Questions? Email the business address in the footer.
          </p>
        </Reveal>
      </section>
    </>
  );
}
