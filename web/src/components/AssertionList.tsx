import { groupByRelationship } from "@/lib/relationshipGroups";
import { sitePath } from "@/lib/sitePath";

type Assertion = {
  subject?: string;
  subjectLabel?: string;
  predicate: string;
  target: string;
  targetLabel?: string;
  sourceTitles?: string[];
  sourceIds?: string[];
  sourceCount?: number;
};

export function AssertionList({ items, showSubject = false }: { items: Assertion[]; showSubject?: boolean }) {
  const primary = items.filter((item) => item.predicate.toLowerCase() !== "associated with");
  const broad = items.filter((item) => item.predicate.toLowerCase() === "associated with");

  const renderItem = (item: Assertion, i: number) => (
    <div key={i} className="relation-row">
      <div>
        {showSubject && item.subject ? (
          <>
            <a href={sitePath(`/concepts/${item.subject}`)}>{item.subjectLabel ?? item.subject}</a>{" "}
          </>
        ) : null}
        <strong>{item.predicate}</strong> →{" "}
        <a href={sitePath(`/concepts/${item.target}`)}>{item.targetLabel ?? item.target}</a>
      </div>
      {item.sourceCount ? (
        <div className="muted small-meta">
          Cited in {item.sourceCount} {item.sourceCount === 1 ? "source" : "sources"}
        </div>
      ) : null}
      {item.sourceTitles?.length ? (
        <div className="muted small-meta">
          {item.sourceTitles.slice(0, 2).map((title, idx) => {
            const sid = item.sourceIds?.[idx];
            return (
              <span key={`${title}-${idx}`}>
                {idx > 0 ? " • " : ""}
                {sid ? (
                  <a href={sitePath(`/sources/${sid}`)} className="muted-link">{title}</a>
                ) : (
                  title
                )}
              </span>
            );
          })}
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="card">
      <div className="kicker">Key relationships</div>
      <div className="list" style={{ marginTop: "0.5rem" }}>
        {groupByRelationship(primary).map(({ group, items: groupItems }) => (
          <div key={group.name}>
            <div className="kicker" style={{ marginBottom: "0.35rem" }}>{group.name}</div>
            <div className="list">{groupItems.map(renderItem)}</div>
          </div>
        ))}
      </div>
      {broad.length ? (
        <details style={{ marginTop: "0.75rem" }}>
          <summary className="muted" style={{ cursor: "pointer" }}>
            Show broader associations ({broad.length})
          </summary>
          <div className="list" style={{ marginTop: "0.75rem" }}>
            {broad.map(renderItem)}
          </div>
        </details>
      ) : null}
    </div>
  );
}
