import Link from "next/link";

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
};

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
  return (
    <div>
      <div className="card">
        <div className="kicker">Current concept</div>
        <h3 className="title">{title}</h3>
        {summary ? <p className="muted">{summary}</p> : null}
      </div>
      <div className="card">
        <div className="kicker">Graph context</div>
        <div className="list">
          {(rows ?? []).slice(0, 8).map((row, i) => (
            <div key={i}>
              <div>
                <strong>{row.predicate}</strong> → {row.neighborLabel ?? row.neighbor}
              </div>
              <div className="muted">{row.section}</div>
              {row.sourceTitle ? <div className="muted">{row.sourceTitle}</div> : null}
            </div>
          ))}
          {!(rows && rows.length) ? <div className="muted">No graph context found.</div> : null}
        </div>
      </div>
      <div className="card">
        <div className="kicker">Sources</div>
        <div className="list">
          {(sources ?? []).slice(0, 6).map((source) => (
            <div key={source.source}>
              <Link href={`/sources/${source.source}`}>{source.title}</Link>
              {source.date ? <div className="muted">{source.date}</div> : null}
              {source.identifier ? <div className="muted">{source.identifier}</div> : null}
            </div>
          ))}
          {!(sources && sources.length) ? <div className="muted">No source cards found.</div> : null}
        </div>
      </div>
    </div>
  );
}
