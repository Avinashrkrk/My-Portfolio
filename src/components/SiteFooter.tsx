import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule mt-20">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-ui text-sm text-muted">
        <p>
          {siteConfig.name} · {siteConfig.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <Link href="/pipeline">Pipeline</Link>
        </div>
      </div>
    </footer>
  );
}
