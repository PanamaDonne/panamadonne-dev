import { Container } from "@/components/container";
import { site } from "@/lib/site";

const linkClass =
  "inline-flex min-h-11 items-center underline decoration-border underline-offset-4 hover:decoration-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="py-14 md:py-20">
        <a
          href={`mailto:${site.email}`}
          className="flex min-h-11 max-w-full items-center font-serif text-[clamp(1.7rem,5vw,3.25rem)] leading-tight tracking-tight [overflow-wrap:anywhere]"
        >
          {site.email}
        </a>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <a
              href={site.linkedin}
              className={linkClass}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={site.github}
              className={linkClass}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              Email
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className={linkClass}>
              {site.phone}
            </a>
          </li>
        </ul>
        <p className="mt-10 max-w-md text-sm text-muted-foreground">
          {site.name} · {site.city}. This site stores nothing and runs no
          analytics. A note you write leaves with your email app.
        </p>
      </Container>
    </footer>
  );
}
