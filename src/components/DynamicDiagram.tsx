"use client";

import dynamic from "next/dynamic";

const LazySystemDiagram = dynamic(
  () => import("./SystemDiagram").then((mod) => mod.SystemDiagram),
  {
    ssr: false,
    loading: () => (
      <div
        className="my-8 border border-rule bg-surface min-h-[188px] p-6 font-ui text-sm text-muted"
        aria-hidden="true"
      >
        Loading system diagram...
      </div>
    ),
  }
);

export function DynamicSystemDiagram({
  variant,
}: {
  variant: "code-guardian" | "accreditpro";
}) {
  return <LazySystemDiagram variant={variant} />;
}
