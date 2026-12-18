"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const desktopNavLinks = SITE_CONFIG.navigation.filter(
  (item) => item.href !== "#home" && item.href !== "#contact"
);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navigation.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "border-white/12 bg-brand-black/95 backdrop-blur-md"
          : "border-white/10 bg-brand-black"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6 lg:gap-3 xl:gap-6">
          {/* Clean architectural corporate wordmark */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
            aria-label={`${SITE_CONFIG.companyName} — Home`}
          >
            <span
              className="h-2.5 w-2.5 bg-brand-red transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="font-display text-sm font-semibold whitespace-nowrap tracking-[0.18em] text-brand-white uppercase max-[359px]:text-xs max-[359px]:tracking-[0.12em] sm:text-base lg:text-xs lg:tracking-[0.12em] xl:text-base xl:tracking-[0.18em]">
              {SITE_CONFIG.shortWordmark}
            </span>
          </a>

          {/* Desktop smooth-scroll navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-3.5 lg:flex xl:gap-7">
            {desktopNavLinks.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-1 text-xs font-medium tracking-[0.06em] lg:tracking-[0.01em] xl:tracking-[0.06em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red",
                    isActive
                      ? "text-brand-white"
                      : "text-white/65 hover:text-brand-white"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-brand-red"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop primary action + Mobile menu toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden shrink-0 whitespace-nowrap lg:block">
              <Button href="#contact" variant="primary" size="sm">
                Let&apos;s Talk
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-brand-white transition-colors hover:border-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/12 bg-brand-black lg:hidden"
        >
          <Container className="py-6">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-sm font-medium tracking-[0.06em] uppercase transition-colors",
                      isActive ? "text-brand-white" : "text-white/70 hover:text-brand-white"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 bg-brand-red" aria-hidden="true" />}
                  </a>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
