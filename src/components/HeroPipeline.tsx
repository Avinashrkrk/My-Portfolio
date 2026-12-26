import Link from "next/link";
import type { BuildInfo } from "@/lib/build-info";

interface StageDef {
  key: keyof NonNullable<BuildInfo["stages"]>;
  label: string;
}

const STAGES: readonly StageDef[] = [
  { key: "commit", label: "commit" },
  { key: "lint", label: "lint" },
  { key: "typecheck", label: "types" },
  { key: "dockerBuild", label: "docker" },
  { key: "smokeTest", label: "smoke" },
  { key: "deploy", label: "deploy" },
];

export function HeroPipeline({ buildInfo }: { buildInfo: BuildInfo }) {
  const stages = buildInfo.stages ?? null;

  return (
    <section
      aria-label="Delivery pipeline overview"
      className="border-y border-rule py-7 md:py-9"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <p className="font-ui text-sm font-medium text-text">
          Self-documented delivery pipeline
        </p>
        <Link href="/pipeline" className="font-ui text-sm whitespace-nowrap">
          Inspect configs
        </Link>
      </div>

      {/* Desktop horizontal pipeline: 32px nodes, 14px labels, moving pulse */}
      <div className="hidden md:block relative">
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-[15px] h-[2px] bg-rule overflow-hidden"
        >
          <div
            className="h-full w-1/4 pipeline-pulse-x"
            style={{ backgroundColor: "var(--color-accent)" }}
          />
        </div>

        <ol className="relative z-10 flex items-start justify-between">
          {STAGES.map((stage, index) => {
            const passed = stages?.[stage.key] === true;
            const isDeploy = stage.key === "deploy";
            return (
              <li
                key={stage.key}
                className={`flex flex-col items-center gap-3 ${
                  passed ? "pipeline-stage-lit" : ""
                }`}
                style={
                  passed ? { animationDelay: `${index * 90}ms` } : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono text-[11px]"
                  style={{
                    borderColor: "var(--color-accent)",
                    backgroundColor:
                      passed || isDeploy
                        ? "var(--color-accent)"
                        : "var(--color-surface)",
                    color:
                      passed || isDeploy
                        ? "var(--color-accent-fg)"
                        : "var(--color-text)",
                  }}
                >
                  {index + 1}
                </span>
                <span className="font-ui text-[14px] font-medium text-text">
                  {stage.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile vertical pipeline: 32px nodes, 14px labels, moving pulse */}
      <div className="md:hidden relative pl-1">
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-rule overflow-hidden"
        >
          <div
            className="w-full h-1/4 pipeline-pulse-y"
            style={{ backgroundColor: "var(--color-accent)" }}
          />
        </div>

        <ol className="relative z-10 space-y-5">
          {STAGES.map((stage, index) => {
            const passed = stages?.[stage.key] === true;
            const isDeploy = stage.key === "deploy";
            return (
              <li
                key={stage.key}
                className={`flex items-center gap-4 ${
                  passed ? "pipeline-stage-lit" : ""
                }`}
                style={
                  passed ? { animationDelay: `${index * 90}ms` } : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center font-mono text-[11px]"
                  style={{
                    borderColor: "var(--color-accent)",
                    backgroundColor:
                      passed || isDeploy
                        ? "var(--color-accent)"
                        : "var(--color-surface)",
                    color:
                      passed || isDeploy
                        ? "var(--color-accent-fg)"
                        : "var(--color-text)",
                  }}
                >
                  {index + 1}
                </span>
                <span className="font-ui text-[14px] font-medium text-text">
                  {stage.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
