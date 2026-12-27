export function ArchitectureDiagram({
  variant,
}: {
  variant: "code-guardian" | "accreditpro";
}) {
  if (variant === "code-guardian") {
    return (
      <figure className="my-8 border border-rule bg-surface p-4 sm:p-6">
        <div className="flex items-baseline justify-between gap-2 mb-4">
          <figcaption className="font-ui text-sm font-semibold text-text">
            Code Guardian — Event-Driven Architecture
          </figcaption>
          <span className="font-mono text-xs text-muted">SVG</span>
        </div>
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 760 280"
            className="w-full min-w-[600px] h-auto block"
            role="img"
            aria-label="Code Guardian architecture: GitHub PR webhook passes HMAC check, dispatches to Inngest durable steps, reads rules from Neon PostgreSQL, calls Gemini Flash fallback chain, and updates the PR comment."
          >
            {/* Swimlane backgrounds */}
            <rect x="8" y="8" width="160" height="264" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
            <text x="88" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">GITHUB</text>

            <rect x="186" y="8" width="184" height="264" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
            <text x="278" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">NEXT.JS 15 (VERCEL)</text>

            <rect x="388" y="8" width="176" height="264" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
            <text x="476" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">INNGEST WORKER</text>

            <rect x="582" y="8" width="170" height="264" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
            <text x="667" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">DATA &amp; AI</text>

            {/* GitHub nodes */}
            <rect x="24" y="54" width="128" height="44" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="88" y="73" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">PR Events</text>
            <text x="88" y="88" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">opened / sync</text>

            <rect x="24" y="122" width="128" height="44" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="88" y="141" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">PR Mentions</text>
            <text x="88" y="156" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">@CodeGuardian</text>

            <rect x="24" y="200" width="128" height="48" fill="var(--color-accent)" stroke="var(--color-accent)" strokeWidth="1.25" />
            <text x="88" y="221" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-accent-fg)" fontFamily="var(--font-schibsted-grotesk), sans-serif">PR Thread Reply</text>
            <text x="88" y="236" textAnchor="middle" fontSize="9.5" fill="var(--color-accent-fg)" fontFamily="var(--font-jetbrains-mono), monospace">PATCH comment</text>

            {/* Next.js nodes */}
            <rect x="202" y="86" width="152" height="54" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.5" />
            <text x="278" y="109" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Webhook Route</text>
            <text x="278" y="125" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">HMAC-SHA256 verify</text>

            <rect x="202" y="198" width="152" height="50" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="278" y="219" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Dashboard &amp; Rules</text>
            <text x="278" y="235" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">Auth.js v5 + RSC</text>

            {/* Inngest nodes */}
            <rect x="404" y="64" width="144" height="52" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="476" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">processPrReview</text>
            <text x="476" y="102" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">step.run() retries</text>

            <rect x="404" y="138" width="144" height="52" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="476" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">processChatComment</text>
            <text x="476" y="176" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">bot loop guard</text>

            <rect x="404" y="206" width="144" height="42" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="476" y="224" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Post Placeholder</text>
            <text x="476" y="238" textAnchor="middle" fontSize="9" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">edit in place</text>

            {/* Data & AI nodes */}
            <rect x="598" y="64" width="138" height="62" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="667" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Gemini Flash</text>
            <text x="667" y="104" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">3.6 → 3.7 → 3.5</text>
            <text x="667" y="117" textAnchor="middle" fontSize="9" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">fallback chain</text>

            <rect x="598" y="158" width="138" height="68" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
            <text x="667" y="182" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Neon PostgreSQL</text>
            <text x="667" y="198" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">Drizzle ORM</text>
            <text x="667" y="212" textAnchor="middle" fontSize="9" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">repos · jobs · rules</text>

            {/* Connectors */}
            <path d="M152 76 L202 104" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
            <path d="M152 144 L202 122" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
            <path d="M354 106 L404 90" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
            <path d="M354 122 L404 164" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
            <path d="M548 90 L598 90" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
            <path d="M548 164 L598 110" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
            <path d="M548 176 L598 190" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
            <path d="M404 227 L152 227" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
          </svg>
        </div>
      </figure>
    );
  }

  return (
    <figure className="my-8 border border-rule bg-surface p-4 sm:p-6">
      <div className="flex items-baseline justify-between gap-2 mb-4">
        <figcaption className="font-ui text-sm font-semibold text-text">
          AccreditPro — Simplified Multi-Tenant Architecture
        </figcaption>
        <span className="font-mono text-xs text-muted">SVG</span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 250"
          className="w-full min-w-[600px] h-auto block"
          role="img"
          aria-label="AccreditPro simplified architecture: 8+ institutional role portals connect through client-side CSV validation and RBAC read-only guard to Java Spring Boot REST APIs, PostgreSQL, and cloud object storage."
        >
          {/* Swimlanes */}
          <rect x="8" y="8" width="166" height="234" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
          <text x="91" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">ROLE PORTALS (8+)</text>

          <rect x="192" y="8" width="184" height="234" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
          <text x="284" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">REACT + TYPESCRIPT</text>

          <rect x="394" y="8" width="176" height="234" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
          <text x="482" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">SPRING BOOT API</text>

          <rect x="588" y="8" width="164" height="234" fill="var(--color-muted-surface)" stroke="var(--color-rule)" />
          <text x="670" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-muted)" fontFamily="var(--font-schibsted-grotesk), sans-serif">STORAGE LAYER</text>

          {/* Actors */}
          <rect x="24" y="54" width="134" height="44" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="91" y="74" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Coordinators &amp; HOD</text>
          <text x="91" y="89" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">CSV &amp; evidence</text>

          <rect x="24" y="114" width="134" height="44" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="91" y="134" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">IQAC &amp; Admin</text>
          <text x="91" y="149" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">reviews &amp; reports</text>

          <rect x="24" y="174" width="134" height="44" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.25" />
          <text x="91" y="194" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Super Admin</text>
          <text x="91" y="209" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">read-only preview</text>

          {/* Frontend */}
          <rect x="208" y="54" width="152" height="50" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="284" y="75" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">CSV Pre-flight Check</text>
          <text x="284" y="91" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">schema · dupes · rows</text>

          <rect x="208" y="120" width="152" height="46" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <text x="284" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">RBAC &amp; Guard</text>
          <text x="284" y="155" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">role routes · read-only</text>

          <rect x="208" y="180" width="152" height="40" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="284" y="204" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Typed API + Token Refresh</text>

          {/* Backend */}
          <rect x="410" y="64" width="144" height="52" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="482" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Security &amp; Tenant</text>
          <text x="482" y="102" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">JWT · tenant scope</text>

          <rect x="410" y="138" width="144" height="62" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="482" y="164" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Domain Services</text>
          <text x="482" y="180" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">workflows · exports</text>

          {/* Storage */}
          <rect x="604" y="64" width="132" height="58" fill="var(--color-accent)" stroke="var(--color-accent)" strokeWidth="1.25" />
          <text x="670" y="90" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-accent-fg)" fontFamily="var(--font-schibsted-grotesk), sans-serif">PostgreSQL</text>
          <text x="670" y="106" textAnchor="middle" fontSize="9.5" fill="var(--color-accent-fg)" fontFamily="var(--font-jetbrains-mono), monospace">migrations + JPA</text>

          <rect x="604" y="146" width="132" height="54" fill="var(--color-surface)" stroke="var(--color-rule)" strokeWidth="1.25" />
          <text x="670" y="170" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)" fontFamily="var(--font-schibsted-grotesk), sans-serif">Object Storage</text>
          <text x="670" y="186" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" fontFamily="var(--font-jetbrains-mono), monospace">versioned evidence</text>

          {/* Connectors */}
          <path d="M158 76 L208 79" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
          <path d="M158 136 L208 143" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
          <path d="M158 196 L208 148" stroke="var(--color-accent)" strokeWidth="1.25" fill="none" strokeDasharray="4 3" />
          <path d="M284 104 L284 120" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
          <path d="M284 166 L284 180" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
          <path d="M360 200 L410 92" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
          <path d="M482 116 L482 138" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
          <path d="M554 156 L604 95" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
          <path d="M554 176 L604 173" stroke="var(--color-text)" strokeWidth="1.25" fill="none" />
        </svg>
      </div>
    </figure>
  );
}
