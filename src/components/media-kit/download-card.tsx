import { Download, FileText, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { site } from "@/config/site";

export function DownloadCard() {
  return (
    <Reveal className="soft-card relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
      <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-soft-yellow/60 blur-2xl" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-baby-pink text-primary shadow-sm">
            <FileText className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-heading text-2xl font-extrabold">The full media kit, ready to go</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A one-page PDF placeholder with space for your real numbers, packages, and contact details. Replace{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">public/media-kit.pdf</code> when you&apos;re ready.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> Updated monthly • Easy to share
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
          <Button asChild className="rounded-full px-6">
            <a href={site.mediaKitPdf} download>
              <Download className="h-4 w-4" aria-hidden /> Download PDF
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full bg-white/70 px-6">
            <a href={`mailto:${site.businessEmail}`}>
              <Mail className="h-4 w-4" aria-hidden /> Request a custom kit
            </a>
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
