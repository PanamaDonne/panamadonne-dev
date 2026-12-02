import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import {
  about,
  earlier,
  facts,
  hero,
  offers,
  pricing,
  site,
  steps,
  featuredOrder,
  moreOrder,
  studies,
} from "@/lib/site";
import { cn } from "cn";

const textLink =
  "inline-flex min-h-11 items-center underline decoration-border underline-offset-4 hover:decoration-foreground";

export default function HomePage() {
  return (
    <main>
      <Container className="grid gap-14 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-8">
          <p className="text-sm tracking-[0.14em] text-muted-foreground uppercase">
            {hero.kicker}
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.7rem,7vw,5.5rem)] leading-[0.96] tracking-tight">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {hero.lede}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed">{hero.offersLine}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#start"
              className={cn(buttonVariants(), "h-12 px-5 text-base")}
            >
              Start a conversation
            </Link>
            <Link
              href="/#work"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 px-5 text-base",
              )}
            >
              See the work
            </Link>
          </div>
        </div>
        <dl className="grid content-end gap-5 md:col-span-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-border pt-3">
              <dt className="text-sm text-stamp">{fact.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed">{fact.text}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <section id="work" className="scroll-mt-20 border-t border-border">
        <Container className="py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-4xl tracking-tight md:text-5xl">Work</h2>
            <p className="mt-4 text-muted-foreground">
              Two products I kept for years, then other builds from the same
              stretch. Where it was Shinlab, the client kept the product.
            </p>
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
                      <p className="mt-2 text-sm text-muted-foreground">
                        {study.years} · {study.role}
                      </p>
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
          <h3 className="mt-16 text-3xl tracking-tight">Also built</h3>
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
                      <p className="mt-2 text-sm text-muted-foreground">
                        {study.years} · {study.role}
                      </p>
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

      <section id="hire" className="scroll-mt-20 border-t border-border">
        <Container className="py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-4xl tracking-tight md:text-5xl">
              Three ways to hire me
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I work as one person. You get me in the code, the reviews, and
              the release.
            </p>
          </div>
          <ol className="mt-12">
            {offers.map((offer) => (
              <li
                key={offer.index}
                className="grid gap-3 border-t border-border py-8 md:grid-cols-12 md:gap-8"
              >
                <p className="text-sm text-muted-foreground md:col-span-1">
                  {offer.index}
                </p>
                <h3 className="text-3xl tracking-tight md:col-span-3">
                  {offer.title}
                </h3>
                <div className="md:col-span-8">
                  <p className="leading-relaxed">{offer.summary}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {offer.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl border-t border-border pt-8 leading-relaxed">
            {pricing}
          </p>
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
            <div className="mt-6 grid gap-4 leading-relaxed">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="start" className="scroll-mt-20 border-t border-border">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <h2 className="text-4xl tracking-tight md:text-5xl">
              Start a conversation
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Work starts {site.available}. Write now if you want a place in
              that month.
            </p>
            <ol className="mt-8">
              {steps.map((step) => (
                <li key={step.index} className="border-t border-border py-4">
                  <p className="text-sm text-stamp">
                    {step.index} {step.title}
                  </p>
                  <p className="mt-1 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed">
              Or write directly to{" "}
              <a href={`mailto:${site.email}`} className={textLink}>
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phoneHref} className={textLink}>
                {site.phone}
              </a>
              .
            </p>
          </div>
          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
