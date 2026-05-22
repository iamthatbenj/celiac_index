import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { SourceCard } from "@/components/SourceCard";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats, listExtractionSources } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

const learningJourneys = [
  {
    title: "Understand Celiac Disease",
    description: "Start with disease basics, causes, mechanisms, and immune response.",
    links: [
      { href: "/pages/overview", label: "Overview" },
      { href: "/pages/causes", label: "Causes" },
      { href: "/pages/mechanism", label: "Mechanism" },
      { href: "/pages/antigen-presentation", label: "Antigen presentation" },
    ],
  },
  {
    title: "Get Oriented After Diagnosis",
    description: "Understand diagnosis, management, follow-up, and the gluten-free diet.",
    links: [
      { href: "/pages/diagnosis", label: "Diagnosis" },
      { href: "/pages/management", label: "Management" },
      { href: "/pages/follow-up-after-diagnosis", label: "Follow-up" },
      { href: "/pages/gluten-free-diet", label: "Gluten-free diet" },
    ],
  },
  {
    title: "Navigate Gluten Exposure",
    description: "Calibrate cross-contact, thresholds, oats, and persistent symptoms.",
    links: [
      { href: "/pages/gluten-exposure-and-cross-contamination", label: "Cross-contact" },
      { href: "/pages/gluten-thresholds", label: "Gluten thresholds" },
      { href: "/pages/oats", label: "Oats" },
      { href: "/pages/non-responsive-celiac", label: "Persistent symptoms" },
    ],
  },
  {
    title: "Track Complications and Recovery",
    description: "Follow malabsorption, deficiencies, bone health, and monitoring over time.",
    links: [
      { href: "/pages/malabsorption", label: "Malabsorption" },
      { href: "/pages/iron-deficiency-anaemia", label: "Iron-deficiency anemia" },
      { href: "/pages/osteoporosis-celiac", label: "Bone health" },
      { href: "/follow-up", label: "Follow-up dashboard" },
    ],
  },
  {
    title: "Explore Emerging Therapies",
    description: "Compare adjunctive therapies, mechanisms, targets, and trial evidence.",
    links: [
      { href: "/pages/glutenases", label: "Glutenases" },
      { href: "/pages/larazotide-acetate", label: "Larazotide acetate" },
      { href: "/pages/il-15-inhibitors", label: "IL-15 inhibitors" },
      { href: "/pages/tolerance-induction", label: "Tolerance induction" },
    ],
  },
];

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
      <h1 className="title">Celiac Index</h1>
      <p>A narrative-first, concept-augmented Knowledge Explorer for learning celiac disease through readable pages, nearby graph context, and source provenance.</p>

      <div className="card-grid">
        <div className="card">
          <div className="kicker">1. Read</div>
          <h3 className="title">Start with prose</h3>
          <p>Wiki pages give the plain-language path through a topic before asking you to inspect biomedical detail.</p>
        </div>
        <div className="card">
          <div className="kicker">2. Deepen</div>
          <h3 className="title">Use concepts for context</h3>
          <p>Concept pages and sidebars show nearby mechanisms, diagnosis links, management relationships, and disease boundaries.</p>
        </div>
        <div className="card">
          <div className="kicker">3. Verify</div>
          <h3 className="title">Follow sources</h3>
          <p>Source cards explain where graph assertions came from and how each source functions in the learning model.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card"><div className="kicker">Wiki pages</div><h3 className="title">{stats.pageCount}</h3></div>
        <div className="card"><div className="kicker">Mapped concepts</div><h3 className="title">{stats.conceptCount}</h3></div>
        <div className="card"><div className="kicker">Source records</div><h3 className="title">{stats.sourceCount}</h3></div>
      </div>

      <h2>Learning journeys</h2>
      <p className="muted">These journeys are navigation paths, not clinical care pathways. They are meant to help a motivated learner choose a sensible next page.</p>
      <div className="card-grid">
        {learningJourneys.map((journey) => (
          <div className="card" key={journey.title}>
            <div className="kicker">Learning journey</div>
            <h3 className="title">{journey.title}</h3>
            <p>{journey.description}</p>
            <div className="tag-list">
              {journey.links.map((link) => (
                <a className="tag" key={link.href} href={sitePath(link.href)}>{link.label}</a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2>Topic clusters</h2>
      <div className="card-grid">
        {clusters.map((cluster) => (
          <div className="card" key={cluster.slug}>
            <div className="kicker">Concept cluster</div>
            <h3 className="title">
              <a href={sitePath(cluster.href)}>{cluster.label}</a>
            </h3>
            {cluster.definition ? <p>{cluster.definition}</p> : null}
            {cluster.subtopics?.length ? (
              <div className="tag-list">
                {cluster.subtopics.map((item) => (
                  <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>{item.label}</a>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <h2>Practical entry points</h2>
      <div className="card-grid">
        <div className="card"><a href={sitePath("/follow-up")}>Follow-up dashboard</a></div>
        <div className="card"><a href={sitePath("/ontology")}>Ontology reference</a></div>
        <div className="card"><a href={sitePath("/pages/follow-up-after-diagnosis")}>Follow-up after diagnosis</a></div>
        <div className="card"><a href={sitePath("/pages/management")}>Management</a></div>
        <div className="card"><a href={sitePath("/pages/non-responsive-celiac")}>Persistent symptoms</a></div>
        <div className="card"><a href={sitePath("/pages/osteoporosis-celiac")}>Bone health</a></div>
      </div>

      <h2>Recent source records</h2>
      <div className="card-grid">
        {recentSources.slice(0, 4).map((source) => (
          <div className="card" key={source.id}>
            <div className="kicker">Source</div>
            <h3 className="title"><a href={sitePath(`/sources/${source.id}`)}>{source.title}</a></h3>
            {source.evidenceRole ? <div className="muted">{source.evidenceRole}</div> : null}
            {source.date ? <div className="muted">{source.date}</div> : null}
            {source.description ? <p>{source.description}</p> : null}
          </div>
        ))}
      </div>

      <footer className="site-footer">
        Celiac Index is for education and evidence-aware exploration. It is not medical advice or clinical decision support.
      </footer>
    </Layout>
  );
}
