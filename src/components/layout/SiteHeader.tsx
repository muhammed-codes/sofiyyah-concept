import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { NavLinks } from "@/components/layout/NavLinks";
import { MobileNav } from "@/components/layout/MobileNav";
import { LinkButton } from "@/components/ui/Button";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/95 backdrop-blur-sm">
      <ScrollProgress />
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label={`${SITE_CONFIG.name} — Home`}
        >
          <span className="font-editorial text-xl font-semibold tracking-[0.06em] text-ink transition-colors group-hover:text-accent-strong sm:text-2xl">
            {SITE_CONFIG.name}
          </span>
          <span className="mt-0.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-ink-subtle">
            Creative Agency
          </span>
        </Link>

        <NavLinks />

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LinkButton href="/consultation" variant="primary" size="sm">
              Book a Consultation
            </LinkButton>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
