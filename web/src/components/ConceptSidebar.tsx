import { groupByRelationship, normalizePredicate } from "@/lib/relationshipGroups";
import { sitePath } from "@/lib/sitePath";
import type { ContextRow, SourceCardData } from "@/lib/concepts";

function dedupeRows(rows: ContextRow[]) {
  const seen = new Set<string>();
  return rows.filter((row) => {
    const key = `${row.section}|${normalizePredicate(row.predicate)}|${normalizePredicate(row.neighbor)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderRows(rows: ContextRow[], limit = 3) {
  return dedupeRows(rows).slice(0, limit).map((row, i) => (
    <div key={`${row.section}-${row.predicate}-${row.neighbor}-${i}`} className="relation-row">
      <div>
        {row.section === "incoming" ? (
          <>
            <a href={sitePath(`/concepts/${row.neighbor}`)}>{row.neighborLabel}</a>{" "}
            <span className="muted">{row.predicate}</span> this
          </>
        ) : (
          <>
            <strong>{row.predicate}</strong> →{" "}
            <a href={sitePath(`/concepts/${row.neighbor}`)}>{row.neighborLabel}</a>
          </>
        )}
      </div>
      {row.sourceTitle ? (
        <div className="muted small-meta">
          {row.sourceId ? (
            <a href={sitePath(`/sources/${row.sourceId}`)} className="muted-link">{row.sourceTitle}</a>
          ) : (
            row.sourceTitle
          )}
        </div>
      ) : null}
    </div>
  ));
}

export function ConceptSidebar({
  conceptSlug,
  title,
  summary,
  rows,
  sources,
}: {
  conceptSlug?: string;
  title: string;
  summary?: string;
  rows?: ContextRow[];
  sources?: SourceCardData[];
}) {
  const items = rows ?? [];
  const grouped = groupByRelationship(items);
  const shownKeys = new Set(
    grouped
      .slice(0, 3)
      .flatMap(({ items: groupItems }) => dedupeRows(groupItems).slice(0, 3))
      .map((r) => `${r.section}|${normalizePredicate(r.predicate)}|${normalizePredicate(r.neighbor)}`)
  );
  const extraRows = dedupeRows(items).filter(
    (r) => !shownKeys.has(`${r.section}|${normalizePredicate(r.predicate)}|${normalizePredicate(r.neighbor)}`)
  );

  return (
    <div>
      <div className="card">
        <div className="kicker">Key topic</div>
        <h3 className="title">
          {conceptSlug ? <a href={sitePath(`/concepts/${conceptSlug}`)}>{title}</a> : title}
        </h3>
        {summary ? <p className="muted">{summary}</p> : null}
      </div>

      {grouped.slice(0, 3).map(({ group, items: groupItems }) => (
        <div className="card" key={group.name}>
          <div className="kicker">How it connects</div>
          <h4 className="title">{group.name}</h4>
          <p className="muted">{group.description}</p>
          <div className="list">{renderRows(groupItems, 3)}</div>
        </div>
      ))}

      <div className="card">
        <div className="kicker">Research & sources</div>
        <div className="list" style={{ marginTop: "0.4rem" }}>
          {(sources ?? []).slice(0, 5).map((source) => (
            <div key={source.source} className="relation-row">
              <a href={sitePath(`/sources/${source.source}`)}>{source.title}</a>
              <div className="muted small-meta">
                {[source.evidenceRole, source.date].filter(Boolean).join(" • ")}
              </div>
            </div>
          ))}
          {!(sources && sources.length) ? <div className="muted">No linked research papers yet.</div> : null}
        </div>
      </div>

      {extraRows.length ? (
        <details className="card">
          <summary className="kicker" style={{ cursor: "pointer" }}>
            More connections ({extraRows.length})
          </summary>
          <div className="list" style={{ marginTop: "0.75rem" }}>{renderRows(extraRows, 10)}</div>
        </details>
      ) : null}
    </div>
  );
}
