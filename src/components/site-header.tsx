"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Flower2, Mail, Menu, X } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { footerLinks, navigation, site } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border/80 bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <motion.span
            aria-hidden
            tabIndex={-1}
            className="grid h-10 w-10 place-items-center rounded-2xl bg-baby-pink text-primary shadow-sm"
            whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.08 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          >
            <Flower2 className="h-5 w-5" />
          </motion.span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl font-extrabold text-foreground">
              {site.nickname}
            </span>
            <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {site.handle}
            </span>
            <span className="sr-only"> home</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                isActive(item.href)
                  ? "text-primary"
                  : "text-muted-foreground hover:bg-white/70 hover:text-foreground"
              }`}
            >
              {item.label}
              {isActive(item.href) ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-baby-pink/60"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </a>
          </Button>
          <Button asChild className="rounded-full px-6 shadow-md shadow-primary/20">
            <Link href="/contact">Work with us</Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl lg:hidden"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-5 py-5 sm:px-8">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold ${
                      isActive(item.href)
                        ? "bg-baby-pink/70 text-primary"
                        : "text-foreground hover:bg-white/80"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-4">
                <Button asChild variant="outline" className="flex-1 rounded-full">
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                    <InstagramIcon className="h-4 w-4" /> Instagram
                  </a>
                </Button>
                <Button asChild className="flex-1 rounded-full">
                  <Link href="/contact">
                    <Mail className="h-4 w-4" /> Contact
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 pt-3 text-xs font-semibold text-muted-foreground">
                {footerLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
