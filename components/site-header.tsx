import { Container } from "@/components/container";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="h-1 bg-stamp" />
      <Container className="flex flex-nowrap items-center justify-end gap-x-3 py-3 text-[clamp(0.75rem,3.2vw,0.875rem)] sm:gap-x-6 sm:text-sm">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex h-12 items-center whitespace-nowrap underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          {site.email}
        </a>
        <a
          href={site.linkedin}
          className="inline-flex h-12 items-center whitespace-nowrap underline decoration-border underline-offset-4 hover:decoration-foreground"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={site.phoneHref}
          className="inline-flex h-12 items-center whitespace-nowrap underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          {site.phone}
        </a>
      </Container>
    </header>
  );
}
