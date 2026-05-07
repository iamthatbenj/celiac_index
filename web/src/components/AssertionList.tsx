type Assertion = {
  predicate: string;
  target: string;
  targetLabel?: string;
  sourceTitle?: string;
};

export function AssertionList({ items }: { items: Assertion[] }) {
  return (
    <div className="card">
      <div className="kicker">Assertions</div>
      <div className="list">
        {items.map((item, i) => (
          <div key={i}>
            <div><strong>{item.predicate}</strong> → {item.targetLabel ?? item.target}</div>
            {item.sourceTitle ? <div className="muted">{item.sourceTitle}</div> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
