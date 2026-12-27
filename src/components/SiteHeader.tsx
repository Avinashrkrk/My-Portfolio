"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "research-awards", label: "Research & awards" },
  { id: "contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const top = visible[0];
        if (top) {
          setActiveId(top.target.id);
        }
      },
      {
        rootMargin: "-80px 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-surface">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="h-14 flex items-center justify-between gap-3">
          <Link
            href="/#home"
            className="nav-link font-ui text-sm font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop single-row nav */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 font-ui text-sm"
          >
            {NAV_ITEMS.map((item) => {
              const active = isHome && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  aria-current={active ? "true" : undefined}
                  className="nav-link whitespace-nowrap py-1 border-b-2 transition-colors"
                  style={{
                    color: active ? "var(--color-accent)" : "var(--color-muted)",
                    borderColor: active ? "var(--color-accent)" : "transparent",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <ThemeToggle />
          </nav>

          {/* Mobile right action */}
          <div className="md:hidden shrink-0">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile scrollable section nav (prevents 375px header overflow) */}
        <nav
          aria-label="Primary mobile"
          className="md:hidden flex items-center gap-4 overflow-x-auto no-scrollbar border-t border-rule h-10 font-ui text-xs"
        >
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setActiveId(item.id)}
                aria-current={active ? "true" : undefined}
                className="nav-link whitespace-nowrap py-1 border-b-2 shrink-0 transition-colors"
                style={{
                  color: active ? "var(--color-accent)" : "var(--color-muted)",
                  borderColor: active ? "var(--color-accent)" : "transparent",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
