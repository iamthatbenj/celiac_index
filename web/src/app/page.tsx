import { Layout } from "@/components/Layout";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats } from "@/lib/catalog";
import { READING_PATHS } from "@/lib/readingPaths";
import { sitePath } from "@/lib/sitePath";

export default async function HomePage() {
  const [clusters, stats] = await Promise.all([
    getHomeClusters(),
    getHomeStats(),
  ]);

  return (
    <Layout>
      <div className="home-shell">
        <header className="home-hero">
          <h1 className="home-title">Celiac Index</h1>
          <p className="lead home-lead">
            A plain-language, research-backed guide to celiac disease. Start with clear, welcoming overviews, then
            follow any topic as deep as you want into mechanisms, testing, daily life, and published studies.
          </p>
          <div className="home-actions">
            <a className="button-primary" href={sitePath("/pages/overview")}>
              Start with What is celiac disease?
            </a>
            <a className="button-secondary" href={sitePath("/follow-up")}>
              Follow-up checklist
            </a>
            <a className="home-text-link" href={sitePath("/pages/glossary")}>
              Plain-English glossary
            </a>
          </div>
          <p className="home-corpus-meta">
            <span>{stats.pageCount} plain-language guides</span>
            <span aria-hidden="true">·</span>
            <span>{stats.researchCount} active research areas</span>
            <span aria-hidden="true">·</span>
            <span>{stats.conceptCount} connected topics</span>
            <span aria-hidden="true">·</span>
            <span>{stats.sourceCount} cited studies</span>
          </p>
        </header>

        <section className="home-section" aria-labelledby="reading-paths-heading">
          <div className="home-section-header">
            <h2 id="reading-paths-heading">Guided reading paths</h2>
            <p className="muted">Choose a starting point based on what you want to understand next.</p>
          </div>
          <ol className="path-list">
            {READING_PATHS.map((journey) => (
              <li className="path-item" key={journey.id}>
                <div className="path-body">
                  <h3 className="path-title">
                    <a href={sitePath(journey.href)}>{journey.title}</a>
                  </h3>
                  <p className="path-description">{journey.description}</p>
                </div>
                <div className="tag-list path-stops">
                  {journey.links.map((link) => (
                    <a className="tag" key={link.href} href={sitePath(link.href)}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-section" aria-labelledby="subjects-heading">
          <div className="home-section-header home-section-header-inline">
            <div>
              <h2 id="subjects-heading">Browse by subject</h2>
              <p className="muted">Jump straight to a major topic area, or explore all subtopics in the Topic Atlas.</p>
            </div>
            <a className="home-text-link" href={sitePath("/ontology")}>
              Open Topic Atlas →
            </a>
          </div>
          <div className="subject-grid">
            {clusters.map((cluster) => (
              <a className="subject-row" key={cluster.slug} href={sitePath(cluster.href)}>
                <h3 className="subject-title">{cluster.label}</h3>
                {cluster.definition ? <p className="subject-summary">{cluster.definition}</p> : null}
              </a>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
