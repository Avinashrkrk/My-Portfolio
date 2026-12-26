import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="nav-link font-ui text-sm font-semibold tracking-tight whitespace-nowrap"
        >
          {siteConfig.name}
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-4 sm:gap-6 font-ui text-sm"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link text-muted hover:text-text whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
