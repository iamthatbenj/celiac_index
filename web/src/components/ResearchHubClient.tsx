"use client";

import { useEffect, useMemo, useState } from "react";
import {
  RESEARCH_PERSPECTIVES,
  getPerspectiveMeta,
  type ResearchItem,
  type ResearchPerspectiveId,
  type ResearchStageTone,
} from "@/lib/researchMeta";
import { sitePath } from "@/lib/sitePath";

const VALID_PERSPECTIVES = new Set<string>(RESEARCH_PERSPECTIVES.map((p) => p.id));

const STAGE_FILTERS: Array<{ id: "all" | ResearchStageTone; label: string }> = [
  { id: "all", label: "All stages" },
  { id: "clinical-trials", label: "Clinical trials" },
  { id: "active-evidence", label: "Active evidence" },
  { id: "emerging-tool", label: "Emerging tools" },
  { id: "early", label: "Early lab / pilot" },
  { id: "setback", label: "Trial setback / paused" },
];

export function ResearchHubClient({
  items,
  pageTitles,
}: {
  items: ResearchItem[];
  pageTitles: Record<string, string>;
}) {
  const [perspective, setPerspective] = useState<"all" | ResearchPerspectiveId>("all");
  const [stageTone, setStageTone] = useState<"all" | ResearchStageTone>("all");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("perspective");
    if (param && VALID_PERSPECTIVES.has(param)) {
      setPerspective(param as ResearchPerspectiveId);
    }
  }, []);

  function selectPerspective(next: "all" | ResearchPerspectiveId) {
    setPerspective(next);
    const url = new URL(window.location.href);
    if (next === "all") {
      url.searchParams.delete("perspective");
    } else {
      url.searchParams.set("perspective", next);
    }
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
  }

  const perspectiveCounts = useMemo(() => {
    const counts: Record<string, number> = { all: items.length };
    for (const p of RESEARCH_PERSPECTIVES) {
      counts[p.id] = items.filter((item) => item.perspectives.includes(p.id)).length;
    }
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesPerspective = perspective === "all" || item.perspectives.includes(perspective);
      const matchesStage = stageTone === "all" || (item.stageTone ?? "active-evidence") === stageTone;
      return matchesPerspective && matchesStage;
    });
  }, [items, perspective, stageTone]);

  const activePerspectiveMeta =
    perspective === "all" ? null : RESEARCH_PERSPECTIVES.find((p) => p.id === perspective) ?? null;

  return (
    <div className="research-hub">
      <div className="research-filter-bar" role="region" aria-label="Filter active research">
        <div className="research-filter-group">
          <div className="kicker">Perspective</div>
          <div className="research-filter-chips" role="tablist" aria-label="Research perspectives">
            <button
              type="button"
              role="tab"
              aria-selected={perspective === "all"}
              className={perspective === "all" ? "research-filter-btn active" : "research-filter-btn"}
              onClick={() => selectPerspective("all")}
            >
              All ({perspectiveCounts.all})
            </button>
            {RESEARCH_PERSPECTIVES.map((p) => (
              <button
                type="button"
                role="tab"
                key={p.id}
                aria-selected={perspective === p.id}
                className={perspective === p.id ? "research-filter-btn active" : "research-filter-btn"}
                onClick={() => selectPerspective(p.id)}
              >
                {p.shortLabel} ({perspectiveCounts[p.id] ?? 0})
              </button>
            ))}
          </div>
          {activePerspectiveMeta ? (
            <p className="muted small-meta" style={{ margin: "0.35rem 0 0" }}>
              {activePerspectiveMeta.description}
            </p>
          ) : null}
        </div>

        <div className="research-filter-group">
          <div className="kicker">Maturity stage</div>
          <div className="research-filter-chips">
            {STAGE_FILTERS.map((s) => (
              <button
                type="button"
                key={s.id}
                aria-pressed={stageTone === s.id}
                className={stageTone === s.id ? "research-stage-filter active" : "research-stage-filter"}
                onClick={() => setStageTone(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="muted small-meta" style={{ marginBottom: "1rem" }}>
        Showing {filtered.length} of {items.length} aggregated research areas.
      </p>

      {filtered.length ? (
        <div className="research-hub-grid">
          {filtered.map((item) => (
            <article key={item.slug} id={item.slug} className="research-dossier-card">
              <div className="research-card-top">
                <div className="research-pill-row">
                  <span className={`research-stage-badge stage-${item.stageTone ?? "active-evidence"}`}>
                    {item.stage}
                  </span>
                  {item.perspectives.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className="research-perspective-chip research-perspective-chip-btn"
                      onClick={() => selectPerspective(p)}
                      title={`Filter by ${getPerspectiveMeta(p).label}`}
                    >
                      {getPerspectiveMeta(p).shortLabel}
                    </button>
                  ))}
                </div>
                <h2 className="research-dossier-title">{item.title}</h2>
              </div>

              <p className="research-card-summary">{item.summary}</p>

              <div className="research-two-col">
                <div>
                  <div className="research-sublabel">What studies have shown</div>
                  <ul className="research-bullet-list">
                    {item.whatsKnown.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="research-sublabel">Still unproven or limited</div>
                  <ul className="research-bullet-list">
                    {item.openQuestions.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {item.relatedPages.length || item.conceptSlug ? (
                <div className="research-links-block">
                  <div className="research-sublabel">Connected guides &amp; topics</div>
                  <div className="tag-list">
                    {item.relatedPages.map((slug) => (
                      <a key={slug} className="tag" href={sitePath(`/pages/${slug}`)}>
                        {pageTitles[slug] ?? slug}
                      </a>
                    ))}
                    {item.conceptSlug ? (
                      <a className="tag" href={sitePath(`/concepts/${item.conceptSlug}`)}>
                        Topic graph →
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {item.citations.length ? (
                <details className="research-card-details">
                  <summary className="research-details-summary">
                    Key papers &amp; citations ({item.citations.length})
                  </summary>
                  <ul className="research-citation-list" style={{ marginTop: "0.6rem" }}>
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
                </details>
              ) : null}

              {item.lastReviewed ? (
                <div className="muted small-meta" style={{ marginTop: "0.65rem" }}>
                  Synthesis reviewed {item.lastReviewed}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            No research areas match both filters. Try switching back to <strong>All stages</strong> or{" "}
            <strong>All perspectives</strong>.
          </p>
        </div>
      )}
    </div>
  );
}
