export function SourceCard({
  title,
  identifier,
  evidenceRole,
  date,
  description,
}: {
  title: string;
  identifier?: string;
  evidenceRole?: string;
  date?: string;
  description?: string;
}) {
  return (
    <div className="card">
      <div className="kicker">Source</div>
      <h4 className="title">{title}</h4>
      {evidenceRole ? <div className="tag">{evidenceRole}</div> : null}
      {date ? <div className="muted">Year: {date}</div> : null}
      {identifier ? <div className="muted">{identifier}</div> : null}
      {description ? <p>{description}</p> : null}
    </div>
  );
}
