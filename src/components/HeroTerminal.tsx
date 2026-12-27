import { siteConfig } from "@/lib/site";

export function HeroTerminal() {
  return (
    <div
      className="border border-rule bg-surface flex flex-col min-h-[340px] md:h-[440px]"
      aria-label="Repository overview terminal"
    >
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-rule px-4 h-10 shrink-0">
        <span className="font-mono text-xs text-muted">
          ~/portfolio — main-spec
        </span>
        <span className="font-mono text-xs text-muted">sh</span>
      </div>

      {/* Static, real repository output (no fake logs, no typewriter) */}
      <div className="p-5 font-mono text-[13px] leading-[1.65] overflow-x-auto flex-1 space-y-4 text-text">
        <div>
          <p className="whitespace-nowrap">
            <span style={{ color: "var(--color-accent)" }}>$</span> whoami
          </p>
          <p className="text-muted pl-4">
            {siteConfig.name} — Frontend Developer Intern (2025–2026)
          </p>
          <p className="text-muted pl-4">
            {siteConfig.location} · {siteConfig.availability}
          </p>
        </div>

        <div>
          <p className="whitespace-nowrap">
            <span style={{ color: "var(--color-accent)" }}>$</span> cat
            stack.txt
          </p>
          <p className="text-muted pl-4">
            frontend: TypeScript, React, Next.js, Tailwind CSS
          </p>
          <p className="text-muted pl-4">
            devops:   Linux, shell, networking, Docker, GitHub Actions
          </p>
          <p className="text-muted pl-4">also:     Python, SQL</p>
        </div>

        <div>
          <p className="whitespace-nowrap">
            <span style={{ color: "var(--color-accent)" }}>$</span> ls
            scripts/ .github/workflows/
          </p>
          <p className="text-muted pl-4">
            ci.yml  Dockerfile  smoke-test.sh  build-info.sh
          </p>
          <p className="text-muted pl-4">measure-network.sh  vercel.json</p>
        </div>

        <div>
          <p className="whitespace-nowrap">
            <span style={{ color: "var(--color-accent)" }}>$</span> cat
            delivery.note
          </p>
          <p className="text-muted pl-4">
            Vercel hosts the site. GitHub Actions gates, builds,
          </p>
          <p className="text-muted pl-4">
            verifies inside Docker, and deploys the artifact.
          </p>
        </div>
      </div>
    </div>
  );
}
