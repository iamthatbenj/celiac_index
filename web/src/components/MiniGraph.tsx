import { NeighborhoodEdge } from "@/lib/concepts";
import { sitePath } from "@/lib/sitePath";

type NodePoint = {
  slug: string;
  label: string;
  x: number;
  y: number;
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
  const center = { x: 140, y: 100 };
  const neighborEntries: Array<[string, string]> = [];
  for (const edge of edges) {
    if (edge.from !== conceptSlug) neighborEntries.push([edge.from, edge.fromLabel]);
    if (edge.to !== conceptSlug) neighborEntries.push([edge.to, edge.toLabel]);
  }

  const neighbors = Array.from(new Map<string, string>(neighborEntries).entries())
    .slice(0, 6)
    .map(([slug, label], index, arr) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / Math.max(arr.length, 1);
      const radius = 68;
      return {
        slug,
        label,
        x: center.x + Math.cos(angle) * radius,
        y: center.y + Math.sin(angle) * radius,
      };
    });

  const nodes: NodePoint[] = [
    { slug: conceptSlug, label: conceptLabel, x: center.x, y: center.y, central: true },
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
    <div className="card">
      <div className="kicker">Nearby topics</div>
      {edges.length ? (
        <>
          <svg viewBox="0 0 280 205" className="mini-graph" role="img" aria-label={`Connected topics around ${conceptLabel}`}>
            {renderedEdges.map((edge, i) => (
              <g key={`${edge.from?.slug}-${edge.to?.slug}-${i}`}>
                <line x1={edge.from!.x} y1={edge.from!.y} x2={edge.to!.x} y2={edge.to!.y} stroke="var(--graph-edge)" strokeWidth="1.5" />
              </g>
            ))}
            {nodes.map((node) => (
              <g key={node.slug}>
                <a href={sitePath(`/concepts/${node.slug}`)}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.central ? 20 : 14}
                    fill={node.central ? "var(--graph-center)" : "var(--graph-node)"}
                    stroke={node.central ? "var(--graph-center-stroke)" : "var(--graph-node-stroke)"}
                    strokeWidth="2"
                  />
                  <text x={node.x} y={node.y + (node.central ? 34 : 26)} textAnchor="middle" fontSize="10" fill="var(--text)">
                    {truncate(node.label)}
                  </text>
                </a>
              </g>
            ))}
          </svg>
          <div className="list" style={{ gap: "0.4rem" }}>
            {renderedEdges.slice(0, 4).map((edge, i) => (
              <div key={i} className="muted small-meta">
                <a href={sitePath(`/concepts/${edge.from!.slug}`)} className="muted-link">{edge.from!.label}</a>{" "}
                → {edge.predicate} →{" "}
                <a href={sitePath(`/concepts/${edge.to!.slug}`)} className="muted-link">{edge.to!.label}</a>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="muted">No nearby topic map for this entry yet.</div>
      )}
    </div>
  );
}
