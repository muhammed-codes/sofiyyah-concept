import type { LegalSection } from "@/types/content";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalDocument({
  eyebrow,
  title,
  description,
  lastUpdated,
  sections,
}: LegalDocumentProps) {
  return (
    <article className="pt-14 pb-20 md:pt-20 md:pb-28">
      <Container>
        <div className="hero-enter border-b border-border-subtle pb-12">
          <SectionHeading
            as="h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <p className="mt-6 text-xs uppercase tracking-[0.12em] text-ink-subtle">
            Document Status: Drafted to reflect actual site implementation ·
            Last reviewed {lastUpdated}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Table of Contents */}
          <nav
            aria-label="Policy sections"
            className="lg:col-span-4"
          >
            <p className="eyebrow text-accent-strong">Contents</p>
            <ul className="mt-4 space-y-2.5 border-t border-border-subtle pt-4 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-ink-muted transition-colors hover:text-accent-strong"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Policy Sections */}
          <div className="space-y-12 lg:col-span-8">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-border-subtle pb-10 last:border-b-0"
              >
                <h2 className="heading-card text-ink">{section.title}</h2>

                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.ownerConfirmationNote ? (
                  <div className="mt-5 border-l-2 border-accent-strong bg-surface/75 p-4 text-xs leading-relaxed text-ink-muted">
                    {section.ownerConfirmationNote}
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
