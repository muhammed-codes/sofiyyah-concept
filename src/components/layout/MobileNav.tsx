"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { getMailtoUrl, getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const DRAWER_EXIT_MS = 340;

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleOpen = useCallback(() => {
    clearCloseTimer();
    setIsClosing(false);
    setIsOpen(true);
  }, [clearCloseTimer]);

  const handleClose = useCallback(() => {
    if (!isOpen || isClosing) return;
    setIsClosing(true);
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, DRAWER_EXIT_MS);
  }, [isOpen, isClosing, clearCloseTimer]);

  useEffect(() => {
    clearCloseTimer();
    setIsOpen(false);
    setIsClosing(false);
  }, [pathname, clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const allLinks = [{ label: "Home", href: "/" }, ...PRIMARY_NAV_ITEMS];

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open navigation menu"
        aria-expanded={isOpen && !isClosing}
        aria-controls="mobile-navigation-drawer"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs border border-border-subtle text-ink transition-colors duration-200 hover:border-ink active:scale-95"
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
              className={cn(
                "fixed inset-0 z-50 flex h-[100dvh] flex-col bg-ink text-ink-on-dark",
                isClosing ? "motion-drawer-close" : "motion-drawer-open",
              )}
            >
              <div className="flex items-center justify-between border-b border-border-dark px-5 py-5 sm:px-8">
                <Link
                  href="/"
                  onClick={handleClose}
                  className="font-editorial text-xl font-semibold tracking-[0.06em] text-ink-on-dark"
                >
                  {SITE_CONFIG.name}
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs border border-border-dark text-ink-on-dark transition-transform duration-200 hover:border-canvas active:scale-95"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8 sm:px-8">
                <nav aria-label="Mobile navigation">
                  <ul className="divide-y divide-border-dark border-b border-border-dark">
                    {allLinks.map((item, index) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname === item.href ||
                            pathname.startsWith(`${item.href}/`);

                      return (
                        <li
                          key={item.href}
                          className="motion-drawer-item"
                          style={{ animationDelay: `${140 + index * 55}ms` }}
                        >
                          <Link
                            href={item.href}
                            onClick={handleClose}
                            className={cn(
                              "block py-4 font-editorial text-3xl transition-colors duration-200",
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

                <div
                  className="motion-drawer-item mt-10 space-y-6"
                  style={{
                    animationDelay: `${180 + allLinks.length * 55}ms`,
                  }}
                >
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
