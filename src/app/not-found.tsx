import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Baby, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <span aria-hidden className="grid h-20 w-20 place-items-center rounded-full bg-baby-pink text-primary">
        <Baby className="h-10 w-10" />
      </span>
      <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-soft-yellow/70 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-foreground">
        <Sparkles className="h-3.5 w-3.5" aria-hidden /> 404
      </span>
      <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">This little page wandered off</h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        The page you were looking for isn&apos;t here, but there are plenty of happy moments back on the home page.
      </p>
      <Button asChild size="lg" className="mt-8 rounded-full px-7">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back home
        </Link>
      </Button>
    </section>
  );
}
