import { groupByRelationship, normalizePredicate } from "@/lib/relationshipGroups";
import { sitePath } from "@/lib/sitePath";

type ContextRow = {
  section: string;
  predicate: string;
  neighbor: string;
  neighborLabel?: string;
  sourceTitle?: string;
};

type SourceCardData = {
  source: string;
  title: string;
  identifier?: string;
  date?: string;
  evidenceRole?: string;
};


function dedupeRows(rows: ContextRow[]) {
  const seen = new Set<string>();
  return rows.filter((row) => {
    const key = `${normalizePredicate(row.predicate)}|${normalizePredicate(row.neighborLabel ?? row.neighbor)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderRows(rows: ContextRow[], limit = 2) {
  return dedupeRows(rows).slice(0, limit).map((row, i) => (
    <div key={`${row.predicate}-${row.neighbor}-${i}`}>
      <div>
        <strong>{row.predicate}</strong> → {row.neighborLabel ?? row.neighbor}
      </div>
      {row.sourceTitle ? <div className="muted">{row.sourceTitle}</div> : null}
    </div>
  ));
}

export function ConceptSidebar({
  title,
  summary,
  rows,
  sources,
}: {
  title: string;
  summary?: string;
  rows?: ContextRow[];
  sources?: SourceCardData[];
}) {
  const items = rows ?? [];
  const extraRows = dedupeRows(items).slice(4, 10);

  return (
    <div>
      <div className="card">
        <div className="kicker">Current concept</div>
        <h3 className="title">{title}</h3>
        {summary ? <p className="muted">{summary}</p> : null}
      </div>

      {groupByRelationship(items).slice(0, 3).map(({ group, items: groupItems }) => (
        <div className="card" key={group.name}>
          <div className="kicker">Guided context</div>
          <h4 className="title">{group.name}</h4>
          <p className="muted">{group.description}</p>
          <div className="list">{renderRows(groupItems, 2)}</div>
        </div>
      ))}

      <div className="card">
        <div className="kicker">Key sources</div>
        <div className="muted" style={{ marginBottom: "0.5rem" }}>Paper-derived evidence is shown first when available.</div>
        <div className="list">
          {(sources ?? []).slice(0, 4).map((source) => (
            <div key={source.source}>
              <a href={sitePath(`/sources/${source.source}`)}>{source.title}</a>
              {source.evidenceRole ? <div className="muted">{source.evidenceRole}</div> : null}
              {source.date ? <div className="muted">{source.date}</div> : null}
              {source.identifier ? <div className="muted">{source.identifier}</div> : null}
            </div>
          ))}
          {!(sources && sources.length) ? <div className="muted">No source cards found.</div> : null}
        </div>
      </div>

      {extraRows.length ? (
        <details className="card">
          <summary className="kicker" style={{ cursor: "pointer" }}>More graph context</summary>
          <div className="list" style={{ marginTop: "0.75rem" }}>{renderRows(extraRows, 6)}</div>
        </details>
      ) : null}

      {!items.length ? (
        <div className="card">
          <div className="kicker">Graph context</div>
          <div className="muted">No graph context found.</div>
        </div>
      ) : null}
    </div>
  );
}
