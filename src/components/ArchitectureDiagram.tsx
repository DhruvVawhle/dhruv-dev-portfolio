import { useEffect, useMemo, useState } from 'react';
import { ArchEdge, ArchNode } from '../data/portfolioData';

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  summary: string;
}

const STAGE_LABELS: Record<ArchNode['stage'], string> = {
  ingress: 'Ingress',
  core: 'Core',
  intelligence: 'Inference',
  storage: 'Storage',
};

const STAGE_ACCENTS: Record<ArchNode['stage'], string> = {
  ingress: 'text-emerald-700 dark:text-emerald-400',
  core: 'text-[#0a45ff] dark:text-blue-400',
  intelligence: 'text-violet-700 dark:text-violet-400',
  storage: 'text-amber-700 dark:text-amber-400',
};

const CANVAS_WIDTH = 700;
const CANVAS_HEIGHT = 256;
const NODE_WIDTH = 186;
const NODE_HEIGHT = 72;

interface PositionedNode extends ArchNode {
  indexLabel: string;
  px: number;
  py: number;
}

function computeBalancedLayout(nodes: ArchNode[]): PositionedNode[] {
  if (nodes.length === 0) return [];

  // Group nodes into vertical columns based on their logical x coordinates
  const uniqueCols = Array.from(new Set(nodes.map((n) => n.x))).sort(
    (a, b) => a - b,
  );
  const colCount = uniqueCols.length;
  const horizontalMargin = 20;
  const usableWidth = CANVAS_WIDTH - horizontalMargin * 2 - NODE_WIDTH;

  const colXMap = new Map<number, number>();
  uniqueCols.forEach((rawX, colIdx) => {
    const px =
      colCount === 1
        ? (CANVAS_WIDTH - NODE_WIDTH) / 2
        : horizontalMargin + (usableWidth * colIdx) / (colCount - 1);
    colXMap.set(rawX, Math.round(px));
  });

  // Position nodes cleanly within each column by their logical y ordering
  const nodesByCol = new Map<number, ArchNode[]>();
  for (const node of nodes) {
    const list = nodesByCol.get(node.x) ?? [];
    list.push(node);
    nodesByCol.set(node.x, list);
  }

  const pyMap = new Map<string, number>();
  for (const [, colNodes] of nodesByCol) {
    const sorted = [...colNodes].sort((a, b) => a.y - b.y);
    if (sorted.length === 1) {
      pyMap.set(sorted[0].id, Math.round((CANVAS_HEIGHT - NODE_HEIGHT) / 2));
    } else {
      const topMargin = 26;
      const bottomMargin = 26;
      const usableHeight =
        CANVAS_HEIGHT - topMargin - bottomMargin - NODE_HEIGHT;
      sorted.forEach((n, idx) => {
        const py = topMargin + (usableHeight * idx) / (sorted.length - 1);
        pyMap.set(n.id, Math.round(py));
      });
    }
  }

  return nodes.map((node, idx) => ({
    ...node,
    indexLabel: String(idx + 1).padStart(2, '0'),
    px: colXMap.get(node.x) ?? 20,
    py: pyMap.get(node.id) ?? 92,
  }));
}

export default function ArchitectureDiagram({
  nodes,
  edges,
  summary,
}: ArchitectureDiagramProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[0]?.id ?? '');

  useEffect(() => {
    setActiveNodeId(nodes[0]?.id ?? '');
  }, [nodes]);

  const positionedNodes = useMemo(() => computeBalancedLayout(nodes), [nodes]);

  const nodeMap = useMemo(
    () => new Map(positionedNodes.map((n) => [n.id, n])),
    [positionedNodes],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
        <span className="hidden sm:inline">
          Select any node or step below to trace its data path.
        </span>
        <span className="sm:hidden">
          Tap any step below to highlight its connections.
        </span>
        <span className="font-mono text-zinc-600 dark:text-zinc-400">
          {String(positionedNodes.length).padStart(2, '0')} nodes ·{' '}
          {String(edges.length).padStart(2, '0')} flows
        </span>
      </div>

      {/* Unified Blueprint Frame (Balanced SVG Topology on tablet/desktop + Native Vertical Pipeline on mobile) */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-50 dark:bg-[#0D0D10]">
        {/* Interactive System Flow Diagram (tablet & desktop only — avoids clipped horizontal scroll on phones) */}
        <div className="hidden sm:block overflow-x-auto border-b border-zinc-200 dark:border-zinc-800">
          <svg
            viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
            role="img"
            aria-label="Interactive system architecture diagram"
            className="w-full min-w-[580px] h-auto block"
          >
            <defs>
              <marker
                id="arch-arrow"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1.5 L 9 5 L 0 8.5 z"
                  className="fill-zinc-400 dark:fill-zinc-500"
                />
              </marker>
              <marker
                id="arch-arrow-active"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1.5 L 9 5 L 0 8.5 z"
                  className="fill-[#0a45ff] dark:fill-blue-400"
                />
              </marker>
            </defs>

            {/* Subtle architectural column guides */}
            <g
              className="stroke-zinc-200/85 dark:stroke-zinc-800/70"
              strokeWidth="1"
            >
              <line
                x1="0"
                y1={CANVAS_HEIGHT / 2}
                x2={CANVAS_WIDTH}
                y2={CANVAS_HEIGHT / 2}
                strokeDasharray="3 5"
              />
              <line
                x1="232"
                y1="14"
                x2="232"
                y2={CANVAS_HEIGHT - 14}
                strokeDasharray="3 5"
              />
              <line
                x1="468"
                y1="14"
                x2="468"
                y2={CANVAS_HEIGHT - 14}
                strokeDasharray="3 5"
              />
            </g>

            {/* Edges */}
            {edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const isHighlighted =
                edge.from === activeNodeId || edge.to === activeNodeId;

              const x1 = fromNode.px + NODE_WIDTH / 2;
              const y1 = fromNode.py + NODE_HEIGHT / 2;
              const x2 = toNode.px + NODE_WIDTH / 2;
              const y2 = toNode.py + NODE_HEIGHT / 2;

              const dx = x2 - x1;
              const dy = y2 - y1;
              let sx = x1;
              let sy = y1;
              let ex = x2;
              let ey = y2;

              if (Math.abs(dx) > Math.abs(dy)) {
                sx = dx > 0 ? fromNode.px + NODE_WIDTH : fromNode.px;
                ex = dx > 0 ? toNode.px - 5 : toNode.px + NODE_WIDTH + 5;
              } else {
                sy = dy > 0 ? fromNode.py + NODE_HEIGHT : fromNode.py;
                ey = dy > 0 ? toNode.py - 5 : toNode.py + NODE_HEIGHT + 5;
              }

              const mx = (sx + ex) / 2;
              const my = (sy + ey) / 2;
              const pathD =
                Math.abs(dx) > Math.abs(dy)
                  ? `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`
                  : `M ${sx} ${sy} C ${sx} ${my}, ${ex} ${my}, ${ex} ${ey}`;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={pathD}
                    fill="none"
                    strokeWidth={isHighlighted ? 2.2 : 1.5}
                    markerEnd={
                      isHighlighted
                        ? 'url(#arch-arrow-active)'
                        : 'url(#arch-arrow)'
                    }
                    className={
                      isHighlighted
                        ? 'stroke-[#0a45ff] dark:stroke-blue-400 transition-colors duration-150'
                        : 'stroke-zinc-400 dark:stroke-zinc-600 transition-colors duration-150'
                    }
                  />
                  {edge.label && (
                    <text
                      x={mx}
                      y={Math.abs(dx) > Math.abs(dy) ? my - 7 : my + 3}
                      textAnchor="middle"
                      paintOrder="stroke"
                      strokeWidth="4"
                      className={`font-mono text-[9.5px] font-medium select-none stroke-zinc-50 dark:stroke-[#0D0D10] ${
                        isHighlighted
                          ? 'fill-[#0a45ff] dark:fill-blue-300'
                          : 'fill-zinc-700 dark:fill-zinc-300'
                      }`}
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Interactive Nodes */}
            {positionedNodes.map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.indexLabel} ${node.label}: ${node.sublabel}`}
                  onClick={() => setActiveNodeId(node.id)}
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  onFocus={() => setActiveNodeId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNodeId(node.id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={node.px}
                    y={node.py}
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx="10"
                    strokeWidth={isSelected ? 2 : 1.1}
                    className={
                      isSelected
                        ? 'fill-white dark:fill-zinc-900 stroke-[#0a45ff] dark:stroke-blue-400 transition-colors duration-150'
                        : 'fill-white dark:fill-[#141418] stroke-zinc-300 dark:stroke-zinc-700 hover:stroke-zinc-500 transition-colors duration-150'
                    }
                  />

                  {/* Top stage + index bar inside node */}
                  <text
                    x={node.px + 12}
                    y={node.py + 18}
                    className={`font-mono text-[9px] font-semibold select-none ${
                      isSelected
                        ? 'fill-[#0a45ff] dark:fill-blue-400'
                        : 'fill-zinc-500 dark:fill-zinc-400'
                    }`}
                  >
                    {STAGE_LABELS[node.stage]}
                  </text>
                  <text
                    x={node.px + NODE_WIDTH - 12}
                    y={node.py + 18}
                    textAnchor="end"
                    className={`font-mono text-[10px] font-bold select-none ${
                      isSelected
                        ? 'fill-[#0a45ff] dark:fill-blue-400'
                        : 'fill-zinc-500 dark:fill-zinc-400'
                    }`}
                  >
                    {node.indexLabel}
                  </text>

                  {/* Node title */}
                  <text
                    x={node.px + 12}
                    y={node.py + 39}
                    className={`text-[12.5px] font-semibold select-none ${
                      isSelected
                        ? 'fill-zinc-950 dark:fill-white'
                        : 'fill-zinc-900 dark:fill-zinc-100'
                    }`}
                  >
                    {node.label}
                  </text>

                  {/* Tech stack sublabel */}
                  <text
                    x={node.px + 12}
                    y={node.py + 57}
                    className="font-mono text-[9.5px] fill-zinc-600 dark:fill-zinc-400 select-none"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Full Synchronized Numbered Node Breakdown (All Nodes Visible) */}
        <ol className="divide-y divide-zinc-200/85 dark:divide-zinc-800/85 bg-white dark:bg-[#111114]">
          {positionedNodes.map((node) => {
            const isSelected = node.id === activeNodeId;
            const incoming = edges.filter((e) => e.to === node.id);
            const outgoing = edges.filter((e) => e.from === node.id);

            return (
              <li key={node.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveNodeId(node.id)}
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  onFocus={() => setActiveNodeId(node.id)}
                  className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 flex items-start gap-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0a45ff] ${
                    isSelected
                      ? 'bg-blue-50/75 dark:bg-blue-950/30'
                      : 'hover:bg-zinc-50/90 dark:hover:bg-zinc-900/55'
                  }`}
                >
                  <span
                    className={`font-display text-lg font-bold leading-none tracking-[-0.03em] tabular-nums w-7 shrink-0 pt-0.5 transition-colors ${
                      isSelected
                        ? 'text-[#0a45ff] dark:text-blue-400'
                        : 'text-zinc-900 dark:text-zinc-200'
                    }`}
                  >
                    {node.indexLabel}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                          {node.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-zinc-300 dark:text-zinc-700"
                        >
                          ·
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold ${STAGE_ACCENTS[node.stage]}`}
                        >
                          {STAGE_LABELS[node.stage]}
                        </span>
                      </div>

                      <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {node.sublabel}
                      </span>
                    </div>

                    <p className="text-[13.5px] leading-[1.6] text-zinc-800 dark:text-zinc-200">
                      {node.detail}
                    </p>

                    {(incoming.length > 0 || outgoing.length > 0) && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                        {incoming.map((edge) => {
                          const src = nodeMap.get(edge.from);
                          if (!src) return null;
                          return (
                            <span key={`in-${edge.from}`}>
                              From {src.label}
                              {edge.label ? ` (${edge.label})` : ''}
                            </span>
                          );
                        })}
                        {outgoing.map((edge) => {
                          const dst = nodeMap.get(edge.to);
                          if (!dst) return null;
                          return (
                            <span
                              key={`out-${edge.to}`}
                              className={
                                isSelected
                                  ? 'text-[#0a45ff] dark:text-blue-300 font-medium'
                                  : ''
                              }
                            >
                              → {dst.label}
                              {edge.label ? ` (${edge.label})` : ''}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* End-to-End Flow Summary */}
      <p className="text-sm leading-[1.7] text-zinc-800 dark:text-zinc-200">
        {summary}
      </p>
    </div>
  );
}
