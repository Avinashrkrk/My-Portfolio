interface PreviewNode {
  x: number;
  label: string;
  accent?: boolean;
}

const PREVIEW_FLOWS: Record<
  "code-guardian" | "accreditpro" | "shopixo",
  { caption: string; nodes: readonly PreviewNode[]; three?: boolean }
> = {
  "code-guardian": {
    caption: "PR review flow · preview frame",
    nodes: [
      { x: 0, label: "webhook" },
      { x: 102, label: "inngest" },
      { x: 204, label: "gemini" },
      { x: 306, label: "pr reply", accent: true },
    ],
  },
  accreditpro: {
    caption: "Simplified architecture · preview frame",
    nodes: [
      { x: 0, label: "csv check" },
      { x: 102, label: "rbac" },
      { x: 204, label: "api" },
      { x: 306, label: "postgres", accent: true },
    ],
  },
  shopixo: {
    caption: "App architecture · preview frame",
    three: true,
    nodes: [
      { x: 0, label: "react ui" },
      { x: 136, label: "supabase" },
      { x: 272, label: "postgres", accent: true },
    ],
  },
};

export function ProjectPreviewFrame({
  kind,
}: {
  kind: "code-guardian" | "accreditpro" | "shopixo";
}) {
  const flow = PREVIEW_FLOWS[kind];
  const boxWidth = flow.three ? 112 : 84;
  const viewWidth = flow.three ? 384 : 390;

  return (
    <div
      className="border border-rule px-5 py-7 flex flex-col justify-between gap-4"
      style={{ backgroundColor: "var(--color-muted-surface)" }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span>{flow.caption}</span>
        <span>svg</span>
      </div>
      <svg viewBox={`0 0 ${viewWidth} 52`} className="w-full h-auto block">
        {flow.nodes.map((node, index) => {
          const next = flow.nodes[index + 1];
          return (
            <g key={node.label}>
              {next && (
                <line
                  x1={node.x + boxWidth}
                  y1={26}
                  x2={next.x}
                  y2={26}
                  strokeWidth="1.5"
                  className="work-flow-line"
                />
              )}
              <rect
                x={node.x + 1}
                y={10}
                width={boxWidth - 2}
                height={32}
                strokeWidth="1.25"
                className={node.accent ? "work-node-accent" : "work-node-box"}
              />
              <text
                x={node.x + boxWidth / 2}
                y={30}
                textAnchor="middle"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                className={node.accent ? "work-node-accent-label" : undefined}
                fill={node.accent ? undefined : "var(--color-text)"}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
