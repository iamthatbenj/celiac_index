import { groupByRelationship } from "@/lib/relationshipGroups";

type Assertion = {
  predicate: string;
  target: string;
  targetLabel?: string;
  sourceTitles?: string[];
  sourceCount?: number;
};

export function AssertionList({ items }: { items: Assertion[] }) {
  const primary = items.filter((item) => item.predicate.toLowerCase() !== "associated with");
  const broad = items.filter((item) => item.predicate.toLowerCase() === "associated with");

  const renderItem = (item: Assertion, i: number) => (
    <div key={i}>
      <div><strong>{item.predicate}</strong> → {item.targetLabel ?? item.target}</div>
      {item.sourceCount ? <div className="muted">Supported by {item.sourceCount} source{item.sourceCount === 1 ? "" : "s"}</div> : null}
      {item.sourceTitles?.length ? <div className="muted">{item.sourceTitles.slice(0, 2).join(" • ")}</div> : null}
    </div>
  );

  return (
    <div className="card">
      <div className="kicker">Assertions</div>
      <div className="muted" style={{ marginBottom: "0.5rem" }}>Paper-supported assertions are preferred when available.</div>
      <div className="list">
        {groupByRelationship(primary).map(({ group, items }) => (
          <div key={group.name}>
            <div className="kicker" style={{ marginBottom: "0.35rem" }}>{group.name}</div>
            <div className="list">{items.map(renderItem)}</div>
          </div>
        ))}
      </div>
      {broad.length ? (
        <details style={{ marginTop: "0.75rem" }}>
          <summary className="muted" style={{ cursor: "pointer" }}>Show broader associations ({broad.length})</summary>
          <div className="list" style={{ marginTop: "0.75rem" }}>
            {broad.map(renderItem)}
          </div>
        </details>
      ) : null}
    </div>
  );
}
