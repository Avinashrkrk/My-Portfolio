"use client";

import { useState, type KeyboardEvent } from "react";

interface DiagramStep {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
}

const CODE_GUARDIAN_STEPS: readonly DiagramStep[] = [
  {
    id: "webhook",
    label: "PR webhook",
    sublabel: "GitHub App",
    detail:
      "GitHub sends a signed pull request event when a PR is opened or updated. Returning promptly keeps the webhook handler fast.",
  },
  {
    id: "inngest",
    label: "Inngest job",
    sublabel: "Retry on limits",
    detail:
      "Processing the diff runs asynchronously in an Inngest background job so API rate limits trigger automatic retries instead of dropping the review.",
  },
  {
    id: "gemini",
    label: "Gemini review",
    sublabel: "Custom rules",
    detail:
      "The job fetches the PR diff, attaches any per-repo custom rules stored via Drizzle ORM, and asks Gemini for structured review feedback.",
  },
  {
    id: "comment",
    label: "PR comment",
    sublabel: "GitHub API",
    detail:
      "The generated review comments are posted directly back onto the pull request through the GitHub App installation token.",
  },
];

const ACCREDITPRO_STEPS: readonly DiagramStep[] = [
  {
    id: "csv",
    label: "CSV intake",
    sublabel: "Schema & dupes",
    detail:
      "Files are parsed and validated on the client for schema shape, hierarchy prerequisites, and in-file duplicates before any multipart request is sent.",
  },
  {
    id: "guard",
    label: "RBAC guard",
    sublabel: "useReadOnly()",
    detail:
      "Protected routes enforce role access across 8+ portals (HOD, IQAC, Institutional Admin, Coordinator). Super Admin impersonation sessions run through useReadOnly() to block writes.",
  },
  {
    id: "api",
    label: "Typed API layer",
    sublabel: "JWT refresh",
    detail:
      "Frontend services unwrap Spring Boot ApiResponse<T> payloads with Bearer token injection, queued 401 silent refresh, and deduplicated 403 notifications.",
  },
  {
    id: "core",
    label: "Spring Boot core",
    sublabel: "Tenant scope",
    detail:
      "REST controllers resolve institutionId and departmentId scope before routing requests to domain services, workflow approval states, and report generation.",
  },
  {
    id: "storage",
    label: "Data & storage",
    sublabel: "DB & object store",
    detail:
      "Records persist in PostgreSQL with Flyway migrations; uploaded evidence streams through a storage adapter supporting Azure Blob Storage and Cloudflare R2.",
  },
];

export function SystemDiagram({
  variant,
}: {
  variant: "code-guardian" | "accreditpro";
}) {
  const steps =
    variant === "accreditpro" ? ACCREDITPRO_STEPS : CODE_GUARDIAN_STEPS;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = steps[selectedIndex] ?? steps[0]!;

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((index + 1) % steps.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((index - 1 + steps.length) % steps.length);
    }
  }

  return (
    <figure className="my-8 border border-rule bg-surface">
      <div
        className="overflow-x-auto border-b border-rule px-4 py-5"
        role="tablist"
        aria-label={
          variant === "accreditpro"
            ? "AccreditPro simplified data flow"
            : "Code Guardian pull request review flow"
        }
      >
        <div className="min-w-[520px] flex items-stretch gap-2">
          {steps.map((step, index) => {
            const isSelected = index === selectedIndex;
            return (
              <div key={step.id} className="flex items-center flex-1 min-w-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`step-panel-${variant}-${step.id}`}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-full text-left border px-3 py-2.5 transition-colors"
                  style={{
                    borderColor: isSelected
                      ? "var(--color-accent)"
                      : "var(--color-rule)",
                    backgroundColor: isSelected
                      ? "var(--color-bg)"
                      : "var(--color-surface)",
                  }}
                >
                  <span className="block font-ui text-xs font-semibold text-text leading-tight">
                    {step.label}
                  </span>
                  <span className="block font-mono text-[11px] text-muted mt-1 leading-tight">
                    {step.sublabel}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <svg
                    width="18"
                    height="12"
                    viewBox="0 0 18 12"
                    aria-hidden="true"
                    className="shrink-0 text-muted"
                  >
                    <path
                      d="M1 6h14m-4-4 4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <figcaption
        id={`step-panel-${variant}-${active.id}`}
        role="tabpanel"
        aria-live="polite"
        className="px-5 py-4"
      >
        <p className="font-ui text-xs text-muted mb-1">
          Step {selectedIndex + 1} of {steps.length} — {active.label}
        </p>
        <p className="text-[16px] leading-relaxed text-text">{active.detail}</p>
      </figcaption>
    </figure>
  );
}
