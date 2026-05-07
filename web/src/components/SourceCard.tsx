export function SourceCard({
  title,
  identifier,
  description,
}: {
  title: string;
  identifier?: string;
  description?: string;
}) {
  return (
    <div className="card">
      <div className="kicker">Source</div>
      <h4 className="title">{title}</h4>
      {identifier ? <div className="muted">{identifier}</div> : null}
      {description ? <p>{description}</p> : null}
    </div>
  );
}
