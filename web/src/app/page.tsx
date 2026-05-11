import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { SourceCard } from "@/components/SourceCard";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats, listExtractionSources } from "@/lib/catalog";

export default async function HomePage() {
  const [clusters, stats, recentSources] = await Promise.all([getHomeClusters(), getHomeStats(), listExtractionSources()]);

  return (
    <Layout
      aside={
        <>
          <SearchBar />
          <SourceCard
            title="Suggested starting point"
            description="Use follow-up, management, and complication pages as the practical bridge from diagnosis to daily life and long-term monitoring."
          />
        </>
      }
    >
      <div className="kicker">Home</div>
      <h1 className="title">Celiac Knowledge Explorer</h1>
      <p>A readable wiki with graph-backed context, provenance, and educational navigation.</p>

      <div className="stats-grid">
        <div className="card"><div className="kicker">Wiki pages</div><h3 className="title">{stats.pageCount}</h3></div>
        <div className="card"><div className="kicker">Mapped concepts</div><h3 className="title">{stats.conceptCount}</h3></div>
        <div className="card"><div className="kicker">Source records</div><h3 className="title">{stats.sourceCount}</h3></div>
      </div>

      <h2>Topic clusters</h2>
      <div className="card-grid">
        {clusters.map((cluster) => (
          <div className="card" key={cluster.slug}>
            <div className="kicker">Concept cluster</div>
            <h3 className="title">
              <a href={cluster.href}>{cluster.label}</a>
            </h3>
            {cluster.definition ? <p>{cluster.definition}</p> : null}
            {cluster.subtopics?.length ? (
              <div className="tag-list">
                {cluster.subtopics.map((item) => (
                  <a className="tag" key={item.slug} href={`/concepts/${item.slug}`}>{item.label}</a>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <h2>Practical entry points</h2>
      <div className="card-grid">
        <div className="card"><a href="/follow-up">Follow-up dashboard</a></div>
        <div className="card"><a href="/ontology">Ontology reference</a></div>
        <div className="card"><a href="/pages/follow-up-after-diagnosis">Follow-up after diagnosis</a></div>
        <div className="card"><a href="/pages/management">Management</a></div>
        <div className="card"><a href="/pages/non-responsive-celiac">Persistent symptoms</a></div>
        <div className="card"><a href="/pages/osteoporosis-celiac">Bone health</a></div>
      </div>

      <h2>Recent source records</h2>
      <div className="card-grid">
        {recentSources.slice(0, 4).map((source) => (
          <div className="card" key={source.id}>
            <div className="kicker">Source</div>
            <h3 className="title"><a href={`/sources/${source.id}`}>{source.title}</a></h3>
            {source.date ? <div className="muted">{source.date}</div> : null}
            {source.description ? <p>{source.description}</p> : null}
          </div>
        ))}
      </div>
    </Layout>
  );
}
