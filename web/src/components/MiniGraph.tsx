import { NeighborhoodEdge } from "@/lib/concepts";
import { sitePath } from "@/lib/sitePath";

type NodePoint = {
  slug: string;
  label: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  central?: boolean;
};

function truncate(label: string, max = 18) {
  return label.length > max ? `${label.slice(0, max - 1)}…` : label;
}

export function MiniGraph({
  conceptSlug,
  conceptLabel,
  edges,
}: {
  conceptSlug: string;
  conceptLabel: string;
  edges: NeighborhoodEdge[];
}) {
  const center = { x: 170, y: 122 };
  const neighborEntries: Array<[string, string]> = [];
  for (const edge of edges) {
    if (edge.from !== conceptSlug) neighborEntries.push([edge.from, edge.fromLabel]);
    if (edge.to !== conceptSlug) neighborEntries.push([edge.to, edge.toLabel]);
  }

  const neighbors: NodePoint[] = Array.from(new Map<string, string>(neighborEntries).entries())
    .slice(0, 6)
    .map(([slug, label], index, arr) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / Math.max(arr.length, 1);
      const radiusX = 88;
      const radiusY = 72;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = center.x + cos * radiusX;
      const y = center.y + sin * radiusY;

      const anchor: "start" | "middle" | "end" = "middle";
      const labelX = Math.max(58, Math.min(282, x));
      const labelY = sin <= 0 ? y - 16 : y + 23;

      return { slug, label, x, y, labelX, labelY, anchor };
    });

  const nodes: NodePoint[] = [
    {
      slug: conceptSlug,
      label: conceptLabel,
      x: center.x,
      y: center.y,
      labelX: center.x,
      labelY: center.y + 28,
      anchor: "middle",
      central: true,
    },
    ...neighbors,
  ];

  const nodeMap = new Map(nodes.map((node) => [node.slug, node]));
  const renderedEdges = edges
    .map((edge) => ({
      from: nodeMap.get(edge.from),
      to: nodeMap.get(edge.to),
      predicate: edge.predicate,
    }))
    .filter((edge) => edge.from && edge.to)
    .slice(0, 8);

  return (
    <section className="card">
      <h2 className="card-heading">Nearby topics</h2>
      {edges.length ? (
        <>
          <svg
            viewBox="0 0 340 248"
            className="mini-graph"
            role="img"
            aria-label={`Connected topics around ${conceptLabel}`}
          >
            {renderedEdges.map((edge, i) => (
              <g key={`${edge.from?.slug}-${edge.to?.slug}-${i}`}>
                <line
                  x1={edge.from!.x}
                  y1={edge.from!.y}
                  x2={edge.to!.x}
                  y2={edge.to!.y}
                  stroke="var(--graph-edge)"
                  strokeWidth="1.5"
                />
              </g>
            ))}
            {nodes.map((node) => (
              <g key={node.slug}>
                <a href={sitePath(`/concepts/${node.slug}`)}>
                  <title>{node.label}</title>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.central ? 16 : 10}
                    fill={node.central ? "var(--graph-center)" : "var(--graph-node)"}
                    stroke={node.central ? "var(--graph-center-stroke)" : "var(--graph-node-stroke)"}
                    strokeWidth="2"
                  />
                  <text
                    x={node.labelX}
                    y={node.labelY}
                    textAnchor={node.anchor}
                    fontSize={node.central ? "10.5" : "10"}
                    fontWeight={node.central ? "600" : "400"}
                    fill="var(--text)"
                  >
                    {truncate(node.label, node.central ? 22 : 17)}
                  </text>
                </a>
              </g>
            ))}
          </svg>
          <div className="list mini-graph-legend">
            {renderedEdges.slice(0, 4).map((edge, i) => (
              <div key={i} className="muted small-meta">
                <a href={sitePath(`/concepts/${edge.from!.slug}`)} className="muted-link">
                  {edge.from!.label}
                </a>{" "}
                → {edge.predicate} →{" "}
                <a href={sitePath(`/concepts/${edge.to!.slug}`)} className="muted-link">
                  {edge.to!.label}
                </a>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="muted">No nearby topic map for this entry yet.</div>
      )}
    </section>
  );
}
