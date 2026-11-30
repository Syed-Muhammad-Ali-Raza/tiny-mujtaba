import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-5 sm:px-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted-foreground">
        {all.map((item, index) => {
          const last = index === all.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href ?? "/"} className="hover:text-primary">
                  {item.label}
                </Link>
              )}
              {!last ? <ChevronRight className="h-3 w-3" aria-hidden /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
