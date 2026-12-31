"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { getMailtoUrl, getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs border border-border-subtle text-ink transition-colors hover:border-ink"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {isOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="motion-drawer-enter fixed inset-0 z-50 flex h-[100dvh] flex-col bg-ink text-ink-on-dark"
            >
              <div className="flex items-center justify-between border-b border-border-dark px-5 py-5 sm:px-8">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="font-editorial text-xl font-semibold tracking-[0.06em] text-ink-on-dark"
                >
                  {SITE_CONFIG.name}
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs border border-border-dark text-ink-on-dark transition-colors hover:border-canvas"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8 sm:px-8">
                <nav aria-label="Mobile navigation">
                  <ul className="divide-y divide-border-dark border-b border-border-dark">
                    <li>
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "block py-4 font-editorial text-3xl transition-colors",
                          pathname === "/"
                            ? "text-accent"
                            : "text-ink-on-dark hover:text-accent",
                        )}
                      >
                        Home
                      </Link>
                    </li>
                    {PRIMARY_NAV_ITEMS.map((item) => {
                      const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "block py-4 font-editorial text-3xl transition-colors",
                              isActive
                                ? "text-accent"
                                : "text-ink-on-dark hover:text-accent",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-10 space-y-6">
                  <LinkButton
                    href="/consultation"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    Book a Consultation
                  </LinkButton>

                  <div className="flex flex-col gap-3 border-t border-border-dark pt-6 text-sm text-ink-on-dark-muted">
                    <a
                      href={getWhatsAppUrl(
                        "Hello SOFIYYAH CONCEPT, I would like to discuss a creative project.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between py-1 hover:text-ink-on-dark"
                    >
                      <span>
                        WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={getMailtoUrl("Project Enquiry — SOFIYYAH CONCEPT")}
                      className="inline-flex items-center justify-between py-1 hover:text-ink-on-dark"
                    >
                      <span>{SITE_CONFIG.contact.email}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
