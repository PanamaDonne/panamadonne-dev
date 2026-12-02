import Link from "next/link";

import { Container } from "@/components/container";
import type { Study } from "@/lib/site";

const textLink =
  "underline decoration-border underline-offset-4 hover:decoration-foreground";

export function CaseStudy({ study }: { study: Study }) {
  return (
    <main>
      <Container className="max-w-3xl py-14 md:py-20">
        <p className="text-sm text-muted-foreground">
          <Link href="/#work" className={textLink}>
            Work
          </Link>
          <span aria-hidden="true"> / </span>
          {study.title}
        </p>
        <p className="mt-8 text-sm text-stamp">
          {study.years} · {study.role}
        </p>
        <h1 className="mt-3 text-5xl tracking-tight md:text-7xl">{study.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          {study.summary}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {study.stack.map((item) => (
            <li
              key={item}
              className="border border-border px-2 py-1 text-sm text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-12">
          {study.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-3xl tracking-tight">{section.heading}</h2>
              <div className="mt-4 grid gap-4 text-base leading-relaxed">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {study.links.length > 0 ? (
          <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm">
            {study.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={textLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </main>
  );
}
