export function SourceCard({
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
      <h3 className="title">{title}</h3>
      {evidenceRole || date ? (
        <div className="muted small-meta stack-xs">
          {[evidenceRole, date ? `Published ${date}` : null].filter(Boolean).join(" · ")}
        </div>
      ) : null}
      {identifier ? (
        <div className="muted small-meta stack-xs">
          {doiHref ? (
            <a href={doiHref} target="_blank" rel="noreferrer">
              {identifier}
            </a>
          ) : (
            identifier
          )}
        </div>
      ) : null}
      {description ? <p>{description}</p> : null}
    </div>
  );
}
