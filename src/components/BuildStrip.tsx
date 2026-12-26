import Link from "next/link";
import type { BuildInfo } from "@/lib/build-info";

function formatDeployTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toISOString().replace("T", " ").slice(0, 16) + " UTC";
}

export function BuildStrip({ buildInfo }: { buildInfo: BuildInfo }) {
  const items: Array<{ label: string; value: string; href?: string }> = [];

  if (buildInfo.commitShort) {
    items.push({
      label: "commit",
      value: buildInfo.commitShort,
      href: buildInfo.commitUrl ?? undefined,
    });
  }

  if (buildInfo.deployedAt) {
    items.push({
      label: "deployed",
      value: formatDeployTime(buildInfo.deployedAt),
      href: buildInfo.workflowRunUrl ?? undefined,
    });
  }

  if (
    typeof buildInfo.checksPassed === "number" &&
    typeof buildInfo.checksTotal === "number"
  ) {
    items.push({
      label: "checks",
      value: `${buildInfo.checksPassed}/${buildInfo.checksTotal} passed`,
      href: buildInfo.workflowRunUrl ?? undefined,
    });
  }

  const lh = buildInfo.lighthouse;
  if (
    lh &&
    typeof lh.performance === "number" &&
    typeof lh.accessibility === "number" &&
    typeof lh.bestPractices === "number" &&
    typeof lh.seo === "number"
  ) {
    items.push({
      label: "lighthouse",
      value: `${lh.performance} / ${lh.accessibility} / ${lh.bestPractices} / ${lh.seo}`,
      href: buildInfo.workflowRunUrl ?? "/pipeline",
    });
  }

  // Hide the build strip completely when there is no real CI data.
  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className="border-y border-rule py-3 font-ui text-sm flex flex-wrap items-center gap-x-6 gap-y-2"
      aria-label="Latest build metadata"
    >
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline gap-2">
          <span className="text-muted">{item.label}</span>
          {item.href ? (
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="font-mono text-[13px]"
            >
              {item.value}
            </a>
          ) : (
            <span className="font-mono text-[13px] text-text">{item.value}</span>
          )}
        </div>
      ))}
      <Link href="/pipeline" className="sm:ml-auto whitespace-nowrap">
        Pipeline details
      </Link>
    </div>
  );
}
