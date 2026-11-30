import Link from "next/link";
import { ArrowUpRight, Flower2, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { footerLinks, navigation, site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border/70 bg-white/50 pb-10 pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full bg-baby-pink/45 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-baby-blue/60 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-baby-pink text-primary">
                <Flower2 className="h-6 w-6" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-2xl font-extrabold">{site.nickname}</span>
                <span className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {site.handle}
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{site.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden /> Instagram <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
              <a
                href={`mailto:${site.businessEmail}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Mail className="h-4 w-4" aria-hidden /> Email us
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.14em] text-foreground">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-semibold text-muted-foreground hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.14em] text-foreground">
              Good to know
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-semibold text-muted-foreground hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/media-kit" className="text-sm font-semibold text-muted-foreground hover:text-primary">
                  Media kit
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs italic leading-relaxed text-muted-foreground">{site.disclosureNote}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} {site.nickname}. Made with care.</p>
          <p>No child identifying details are shared on this site.</p>
        </div>
      </div>
    </footer>
  );
}
