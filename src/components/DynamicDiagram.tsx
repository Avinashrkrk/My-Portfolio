"use client";

import dynamic from "next/dynamic";

const LazyPipelineDiagram = dynamic(
  () => import("./PipelineDiagram").then((mod) => mod.PipelineDiagram),
  {
    ssr: false,
    loading: () => (
      <div
        className="border border-rule bg-surface min-h-[268px] p-6 font-ui text-sm text-muted"
        aria-hidden="true"
      >
        Loading interactive pipeline diagram...
      </div>
    ),
  }
);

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

export function DynamicPipelineDiagram({
  passedMap,
}: {
  passedMap?: Record<string, boolean | null | undefined>;
}) {
  return <LazyPipelineDiagram passedMap={passedMap} />;
}

export function DynamicSystemDiagram({
  variant,
}: {
  variant: "code-guardian" | "accreditpro";
}) {
  return <LazySystemDiagram variant={variant} />;
}
