import Link from "next/link";

import { Container } from "@/components/container";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#hire", label: "Hire" },
  { href: "/#start", label: "Start" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="h-1 bg-stamp" />
      <Container className="flex flex-wrap items-center gap-x-6 gap-y-1 py-1">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-base tracking-tight"
        >
          {site.name}
        </Link>
        <nav aria-label="Page" className="flex items-center gap-1 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="inline-flex min-h-11 items-center text-sm text-stamp sm:ml-auto">
          Available {site.available}
        </p>
      </Container>
    </header>
  );
}
