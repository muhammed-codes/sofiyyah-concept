import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow text-accent-strong">404 — Page Not Found</p>
          <h1 className="heading-page mt-4 text-ink">
            The page you are looking for is not available.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            The link may have moved or been mistyped. Explore our portfolio,
            review our creative services, or return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <LinkButton href="/" variant="primary">
              Return Home
            </LinkButton>
            <LinkButton href="/portfolio" variant="secondary">
              Explore Our Work
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
