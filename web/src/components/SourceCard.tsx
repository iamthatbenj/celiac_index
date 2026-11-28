export function SourceCard({
  kicker = "Source",
  title,
  identifier,
  doiHref,
  evidenceRole,
  date,
  description,
}: {
  kicker?: string;
  title: string;
  identifier?: string;
  doiHref?: string;
  evidenceRole?: string;
  date?: string;
  description?: string;
}) {
  return (
    <div className="card">
      <div className="kicker">{kicker}</div>
      <h4 className="title">{title}</h4>
      {evidenceRole ? <div className="tag" style={{ marginBottom: "0.45rem" }}>{evidenceRole}</div> : null}
      {date ? <div className="muted small-meta">Published: {date}</div> : null}
      {identifier ? (
        <div className="muted small-meta">
          {doiHref ? (
            <a href={doiHref} target="_blank" rel="noreferrer">{identifier}</a>
          ) : (
            identifier
          )}
        </div>
      ) : null}
      {description ? <p>{description}</p> : null}
    </div>
  );
}
