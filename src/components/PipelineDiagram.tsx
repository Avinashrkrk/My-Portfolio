"use client";

import { useState, type KeyboardEvent } from "react";

export interface PipelineStage {
  id: string;
  label: string;
  shortLabel: string;
  why: string;
  configTitle: string;
  config: string;
}

const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: "commit",
    label: "Commit",
    shortLabel: "commit",
    why: "Every push to main or pull request triggers the same checks so broken code never reaches deployment.",
    configTitle: ".github/workflows/ci.yml",
    config: `on:
  push:
    branches: [main]
  pull_request:
    branches: [main]`,
  },
  {
    id: "lint",
    label: "Lint",
    shortLabel: "lint",
    why: "Catches hook mistakes, accessibility issues, and unused code before a build starts.",
    configTitle: ".github/workflows/ci.yml",
    config: `- name: Lint
  run: bun run lint`,
  },
  {
    id: "typecheck",
    label: "Type check",
    shortLabel: "types",
    why: "Runs strict TypeScript checking with no emit so contract mismatches fail fast.",
    configTitle: ".github/workflows/ci.yml",
    config: `- name: Type check
  run: bun run typecheck`,
  },
  {
    id: "docker",
    label: "Docker build",
    shortLabel: "docker",
    why: "Verifies the Next.js standalone production output inside a minimal non-root container image.",
    configTitle: "Dockerfile",
    config: `FROM oven/bun:1-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN bun install --frozen-lockfile

FROM node:22-alpine AS runner
RUN addgroup -S app && adduser -S app -G app
USER app
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/ || exit 1`,
  },
  {
    id: "smoke",
    label: "Smoke test",
    shortLabel: "smoke",
    why: "Starts the container locally in CI and confirms key routes return HTTP 200 and server-rendered HTML.",
    configTitle: "scripts/smoke-test.sh",
    config: `set -euo pipefail
docker run -d --name portfolio-smoke -p 3000:3000 "$IMAGE_TAG"
for route in "/" "/work" "/pipeline" "/about"; do
  curl -fsS "http://127.0.0.1:3000\${route}" > /dev/null
done`,
  },
  {
    id: "deploy",
    label: "Deploy",
    shortLabel: "deploy",
    why: "Publishes the prebuilt artifact to Vercel only after every check and container test passes.",
    configTitle: ".github/workflows/ci.yml",
    config: `- name: Deploy prebuilt to Vercel
  if: github.ref == 'refs/heads/main'
  run: vercel deploy --prebuilt --prod --token="$VERCEL_TOKEN"`,
  },
];

export function PipelineDiagram({
  passedMap,
}: {
  passedMap?: Record<string, boolean | null | undefined>;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = PIPELINE_STAGES[selectedIndex] ?? PIPELINE_STAGES[0]!;

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((index + 1) % PIPELINE_STAGES.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (index - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length
      );
    }
  }

  return (
    <div className="border border-rule bg-surface">
      <div
        className="overflow-x-auto border-b border-rule px-4 py-5"
        role="tablist"
        aria-label="CI/CD pipeline stages"
      >
        <div className="min-w-[520px] flex items-center justify-between gap-2 relative">
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-[18px] h-px bg-rule"
          />
          {PIPELINE_STAGES.map((stage, index) => {
            const isSelected = index === selectedIndex;
            const passed = passedMap?.[stage.id] === true;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`stage-panel-${stage.id}`}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="relative z-10 flex flex-col items-center gap-2 px-2 py-1 text-center font-ui text-xs transition-colors"
              >
                <span
                  className="w-4 h-4 rounded-full border-2 block transition-colors"
                  style={{
                    borderColor:
                      isSelected || passed
                        ? "var(--color-accent)"
                        : "var(--color-rule)",
                    backgroundColor: isSelected
                      ? "var(--color-accent)"
                      : "var(--color-surface)",
                  }}
                />
                <span
                  className={
                    isSelected
                      ? "font-semibold text-text"
                      : "text-muted hover:text-text"
                  }
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`stage-panel-${active.id}`}
        role="tabpanel"
        aria-live="polite"
        className="p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-ui text-lg font-semibold text-text">
            {active.label}
          </h3>
          <span className="font-mono text-xs text-muted">
            {active.configTitle}
          </span>
        </div>
        <p className="text-[16px] leading-relaxed text-text">{active.why}</p>
        <pre className="border border-rule bg-bg p-4 overflow-x-auto text-[13px] leading-relaxed text-text">
          <code>{active.config}</code>
        </pre>
      </div>
    </div>
  );
}
