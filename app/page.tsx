import { Suspense } from "react";
import Link from "next/link";

import { Container } from "@/components/container";
import {
  RadioMergeLog,
  RadioMergeLogFallback,
} from "@/components/radio-merges";
import {
  about,
  earlier,
  hobbies,
  facts,
  hero,
  featuredOrder,
  moreOrder,
  studies,
} from "@/lib/site";
export default function HomePage() {
  return (
    <main>
      <section className="bg-[#efe8f6]">
      <Container className="grid gap-14 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="@container md:col-span-8">
          <p className="text-[clamp(1.125rem,5.5vw,1.5rem)] font-semibold whitespace-nowrap text-muted-foreground">
            {hero.kicker}
          </p>
          <p className="mt-2 leading-none whitespace-nowrap text-[clamp(0.625rem,3.45cqi,0.875rem)]">
            {hero.note}
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(1.25rem,3.3vw,2.25rem)] leading-tight font-normal">
            {hero.lede}
          </h1>
        </div>
        <ul className="grid content-end gap-5 md:col-span-4">
          {facts.map((fact) => (
            <li
              key={fact}
              className="border-t border-border pt-3 text-sm leading-relaxed"
            >
              {fact}
            </li>
          ))}
        </ul>
      </Container>
      </section>

      <section id="work" className="scroll-mt-20 border-t border-border">
        <Container className="py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-4xl tracking-tight md:text-5xl">
              Work
              <span className="ml-4 align-baseline text-base text-muted-foreground">
                2021 - Dec 2026
              </span>
            </h2>
          </div>
          <div className="mt-12">
            {featuredOrder.map((slug, index) => {
              const study = studies[slug];
              return (
                <article key={study.slug} className="border-t border-border">
                  <Link
                    href={`/work/${study.slug}`}
                    className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
                  >
                    <p className="text-sm text-muted-foreground md:col-span-1">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="md:col-span-4">
                      <h3 className="text-4xl tracking-tight group-hover:underline">
                        {study.title}
                      </h3>
                    </div>
                    <div className="md:col-span-7">
                      <p className="leading-relaxed">{study.summary}</p>
                      {study.stack.length > 0 ? (
                        <p className="mt-4 text-sm text-muted-foreground">
                          {study.stack.join(" · ")}
                        </p>
                      ) : null}
                      <p className="mt-4 text-sm underline decoration-border underline-offset-4 group-hover:decoration-foreground">
                        Read the work
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="mt-16 max-w-2xl">
            <h3 className="text-3xl tracking-tight">Also built</h3>
            <p className="mt-4 text-muted-foreground">
              Shinner made its own products, and we also built for other
              clients.
            </p>
          </div>
          <div className="mt-4">
            {moreOrder.map((slug, index) => {
              const study = studies[slug];
              return (
                <article key={study.slug} className="border-t border-border">
                  <Link
                    href={`/work/${study.slug}`}
                    className="group grid gap-3 py-6 md:grid-cols-12 md:gap-8"
                  >
                    <p className="text-sm text-muted-foreground md:col-span-1">
                      {String(index + featuredOrder.length + 1).padStart(2, "0")}
                    </p>
                    <div className="md:col-span-4">
                      <h3 className="text-3xl tracking-tight group-hover:underline">
                        {study.title}
                      </h3>
                    </div>
                    <div className="md:col-span-7">
                      <p className="leading-relaxed">{study.summary}</p>
                      {study.stack.length > 0 ? (
                        <p className="mt-3 text-sm text-muted-foreground">
                          {study.stack.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-16 md:py-24">
          <h2 className="text-4xl tracking-tight md:text-5xl">Hobby project</h2>
          <div className="mt-12">
            {hobbies.map((hobby) => (
              <article key={hobby.title} className="border-t border-border py-8">
                <h3 className="text-3xl tracking-tight">{hobby.title}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed">{hobby.summary}</p>
                <a
                  href={hobby.href}
                  className="mt-4 inline-flex text-sm underline decoration-border underline-offset-4 hover:decoration-foreground"
                  target="_blank"
                  rel="noreferrer"
                >
                  {hobby.label}
                </a>
                {hobby.href.endsWith("/radio-days") ? (
                  <Suspense fallback={<RadioMergeLogFallback />}>
                    <RadioMergeLog />
                  </Suspense>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-16 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <h2 className="text-4xl tracking-tight">Before Shinner</h2>
            <ul className="mt-8">
              {earlier.map((item) => (
                <li
                  key={item.place}
                  className="grid gap-1 border-t border-border py-4 sm:grid-cols-[7rem_1fr] sm:gap-4"
                >
                  <p className="text-sm text-muted-foreground">{item.years}</p>
                  <div>
                    <p>{item.place}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="text-4xl tracking-tight">About</h2>
            <img
              src="/about-skate.jpg"
              alt="Daniel Hansson skateboarding"
              width={500}
              height={380}
              className="mt-6 w-full"
            />
            <p className="mt-3 text-sm text-muted-foreground">Mid 90's shifty</p>
            <div className="mt-6 grid gap-4 leading-relaxed">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
