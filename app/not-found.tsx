import Link from "next/link";

import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main>
      <Container className="max-w-3xl py-24">
        <p className="text-sm text-stamp">404</p>
        <h1 className="mt-3 text-5xl tracking-tight md:text-6xl">
          This page is not here.
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          The work, the ways to hire me, and the note to start are on the front
          page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          Back to the front
        </Link>
      </Container>
    </main>
  );
}
