import { getPerspectiveMeta, type ResearchItem } from "@/lib/researchMeta";
import { sitePath } from "@/lib/sitePath";

export function ResearchHorizonBand({
  items,
  totalResearchCount,
  currentPageSlug,
}: {
  items: ResearchItem[];
  totalResearchCount: number;
  currentPageSlug: string;
}) {
  if (!items.length) return null;

  return (
    <section className="research-horizon" aria-labelledby="research-horizon-heading">
      <div className="research-horizon-header">
        <div className="research-horizon-eyebrow">
          <span className="research-horizon-dot" aria-hidden="true" />
          Active research · Not standard care today
        </div>
        <h2 id="research-horizon-heading" className="research-horizon-title">
          What researchers are exploring
        </h2>
        <p className="research-horizon-intro">
          The guide above reflects established knowledge. Below is a plain-language snapshot of active studies and
          investigational approaches connected to this topic.
        </p>
      </div>

      <div className="research-horizon-list">
        {items.map((item) => {
          const showDeepDive =
            item.deepDivePage && item.deepDivePage !== `/pages/${currentPageSlug}`;
          return (
            <article key={item.slug} className="research-horizon-card">
              <div className="research-card-top">
                <div className="research-pill-row">
                  <span className={`research-stage-badge stage-${item.stageTone ?? "active-evidence"}`}>
                    {item.stage}
                  </span>
                  {item.perspectives.map((p) => (
                    <span key={p} className="research-perspective-chip">
                      {getPerspectiveMeta(p).shortLabel}
                    </span>
                  ))}
                </div>
                <h3 className="research-card-title">
                  <a href={sitePath(`/research#${item.slug}`)}>{item.title}</a>
                </h3>
              </div>

              <p className="research-card-summary">{item.summary}</p>

              <details className="research-card-details">
                <summary className="research-details-summary">
                  What studies show, open questions &amp; citations ({item.citations.length})
                </summary>
                <div className="research-details-body">
                  {item.whatsKnown.length ? (
                    <div>
                      <div className="research-sublabel">What studies have shown</div>
                      <ul className="research-bullet-list">
                        {item.whatsKnown.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.openQuestions.length ? (
                    <div>
                      <div className="research-sublabel">Still unproven or limited</div>
                      <ul className="research-bullet-list">
                        {item.openQuestions.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.citations.length ? (
                    <div>
                      <div className="research-sublabel">Key papers behind this summary</div>
                      <ul className="research-citation-list">
                        {item.citations.map((c) => (
                          <li key={c.title} className="research-citation-item">
                            <span className="research-citation-title">{c.title}</span>
                            <span className="muted small-meta">
                              {[c.authors, c.year, c.type].filter(Boolean).join(" · ")}
                            </span>
                            <span className="research-citation-links">
                              {c.doi ? (
                                <a
                                  href={`https://doi.org/${c.doi}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="small-meta"
                                >
                                  DOI ↗
                                </a>
                              ) : null}
                              {c.sourceId ? (
                                <a href={sitePath(`/sources/${c.sourceId}`)} className="small-meta">
                                  Source details
                                </a>
                              ) : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {showDeepDive || item.conceptSlug ? (
                    <div className="research-card-actions">
                      {showDeepDive ? (
                        <a className="tag" href={sitePath(item.deepDivePage!)}>
                          Read deep-dive guide →
                        </a>
                      ) : null}
                      {item.conceptSlug ? (
                        <a className="tag" href={sitePath(`/concepts/${item.conceptSlug}`)}>
                          Explore connected topic
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </details>
            </article>
          );
        })}
      </div>

      <div className="research-horizon-footer">
        <a className="home-text-link" href={sitePath("/research")}>
          Browse all {totalResearchCount} active research areas →
        </a>
      </div>
    </section>
  );
}
