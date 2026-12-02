import { ContactLink } from "@/components/contact-link";
import { Container } from "@/components/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="h-1 bg-stamp" />
      <Container className="flex justify-end py-3">
        <ContactLink />
      </Container>
    </header>
  );
}
