interface MiniNode {
  x: number;
  label: string;
  accent?: boolean;
}

const DIAGRAMS: Record<string, readonly MiniNode[]> = {
  "Code Guardian": [
    { x: 0, label: "webhook" },
    { x: 102, label: "inngest" },
    { x: 204, label: "gemini" },
    { x: 306, label: "pr comment", accent: true },
  ],
  AccreditPro: [
    { x: 0, label: "csv" },
    { x: 102, label: "guard" },
    { x: 204, label: "api" },
    { x: 306, label: "db / blob", accent: true },
  ],
  Shopixo: [
    { x: 0, label: "react ui" },
    { x: 136, label: "supabase" },
    { x: 272, label: "postgres", accent: true },
  ],
};

export function WorkMiniDiagram({ title }: { title: string }) {
  const nodes = DIAGRAMS[title];
  if (!nodes) return null;

  const isThree = nodes.length === 3;
  const boxWidth = isThree ? 112 : 84;
  const viewWidth = isThree ? 384 : 390;

  return (
    <div className="w-full md:w-[390px] shrink-0" aria-hidden="true">
      <svg
        viewBox={`0 0 ${viewWidth} 52`}
        className="w-full h-auto block"
      >
        {nodes.map((node, index) => {
          const next = nodes[index + 1];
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
                rx="0"
                strokeWidth="1.25"
                className={node.accent ? "work-node-accent" : "work-node-box"}
              />
              <text
                x={node.x + boxWidth / 2}
                y={30}
                textAnchor="middle"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                className={
                  node.accent ? "work-node-accent-label" : undefined
                }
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
