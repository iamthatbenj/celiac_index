import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { SourceCard } from "@/components/SourceCard";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats } from "@/lib/catalog";

export default async function HomePage() {
  const [clusters, stats] = await Promise.all([getHomeClusters(), getHomeStats()]);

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
              <a href={`/concepts/${cluster.slug.replace(/^kb:/, "")}`}>{cluster.label}</a>
            </h3>
            {cluster.definition ? <p>{cluster.definition}</p> : null}
          </div>
        ))}
      </div>

      <h2>Practical entry points</h2>
      <div className="card-grid">
        <div className="card"><a href="/pages/follow-up-after-diagnosis">Follow-up after diagnosis</a></div>
        <div className="card"><a href="/pages/management">Management</a></div>
        <div className="card"><a href="/pages/non-responsive-coeliac">Persistent symptoms</a></div>
        <div className="card"><a href="/pages/osteoporosis-coeliac">Bone health</a></div>
      </div>
    </Layout>
  );
}
