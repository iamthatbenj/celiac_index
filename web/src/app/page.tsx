import { Layout } from "@/components/Layout";
import { SourceCard } from "@/components/SourceCard";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats, listExtractionSources } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

const learningJourneys = [
  {
    title: "Understand Celiac Disease",
    description: "Start with what celiac disease is, why it develops, and how gluten triggers intestinal injury.",
    links: [
      { href: "/pages/overview", label: "Overview" },
      { href: "/pages/symptoms", label: "Symptoms" },
      { href: "/pages/causes", label: "Causes & genetics" },
      { href: "/pages/mechanism", label: "How it works" },
    ],
  },
  {
    title: "Get Oriented After Diagnosis",
    description: "Walk through testing, starting a gluten-free diet, and what ongoing follow-up looks like.",
    links: [
      { href: "/pages/diagnosis", label: "Diagnosis" },
      { href: "/pages/management", label: "Management" },
      { href: "/pages/follow-up-after-diagnosis", label: "Follow-up" },
      { href: "/pages/gluten-free-diet", label: "Gluten-free diet" },
    ],
  },
  {
    title: "Navigate Gluten Exposure",
    description: "Make sense of cross-contact, 20 ppm labels, oats, and what to look at if symptoms linger.",
    links: [
      { href: "/pages/gluten-exposure-and-cross-contamination", label: "Cross-contact" },
      { href: "/pages/gluten-thresholds", label: "Gluten thresholds" },
      { href: "/pages/oats", label: "Oats" },
      { href: "/pages/non-responsive-celiac", label: "Persistent symptoms" },
    ],
  },
  {
    title: "Track Complications & Recovery",
    description: "Understand nutrient deficiencies, iron-deficiency anemia, bone health, and long-term healing.",
    links: [
      { href: "/pages/malabsorption", label: "Malabsorption" },
      { href: "/pages/iron-deficiency-anemia", label: "Iron-deficiency anemia" },
      { href: "/pages/osteoporosis-celiac", label: "Bone health" },
      { href: "/follow-up", label: "Follow-up checklist" },
    ],
  },
  {
    title: "Explore Emerging Therapies",
    description: "See which experimental treatments are being studied alongside the gluten-free diet — and where the evidence stands.",
    links: [
      { href: "/pages/research", label: "Research overview" },
      { href: "/pages/glutenases", label: "Glutenases" },
      { href: "/pages/larazotide-acetate", label: "Larazotide acetate" },
      { href: "/pages/tolerance-induction", label: "Tolerance induction" },
    ],
  },
];

export default async function HomePage() {
  const [clusters, stats, recentSources] = await Promise.all([
    getHomeClusters(),
    getHomeStats(),
    listExtractionSources(),
  ]);

  return (
    <Layout
      aside={
        <>
          <SourceCard
            kicker="New here?"
            title="Start with the basics"
            description="Read What is celiac disease? for a 2-minute summary, or open the Plain-English glossary whenever medical terms show up."
          />
          <div className="card">
            <div className="kicker">Quick links</div>
            <div className="list" style={{ marginTop: "0.45rem" }}>
              <a href={sitePath("/pages/overview")}>What is celiac disease?</a>
              <a href={sitePath("/pages/gluten-related-disorders")}>Celiac vs. gluten sensitivity & wheat allergy</a>
              <a href={sitePath("/pages/glossary")}>Plain-English glossary</a>
              <a href={sitePath("/follow-up")}>Post-diagnosis follow-up checklist</a>
            </div>
          </div>
        </>
      }
    >
      <div className="kicker">Welcome</div>
      <h1 className="title">Celiac Index</h1>
      <p className="lead">
        A plain-language, research-backed guide to celiac disease. Start with approachable overviews, then follow any
        topic as deep as you want into mechanisms, testing, daily life, and the published studies behind them.
      </p>

      <div className="card-grid">
        <div className="card">
          <div className="kicker">1. Start simple</div>
          <h3 className="title">Readable articles first</h3>
          <p>Every guide aims to orient you in plain English before diving into medical or molecular detail.</p>
        </div>
        <div className="card">
          <div className="kicker">2. Go deeper</div>
          <h3 className="title">See how topics connect</h3>
          <p>Sidebars and topic pages map how symptoms, tests, diet challenges, and complications relate to one another.</p>
        </div>
        <div className="card">
          <div className="kicker">3. Check the evidence</div>
          <h3 className="title">Trace back to studies</h3>
          <p>Follow linked clinical guidelines, systematic reviews, and trials to see where specific findings come from.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card"><div className="kicker">Articles</div><h3 className="title">{stats.pageCount}</h3></div>
        <div className="card"><div className="kicker">Mapped topics</div><h3 className="title">{stats.conceptCount}</h3></div>
        <div className="card"><div className="kicker">Research papers</div><h3 className="title">{stats.sourceCount}</h3></div>
      </div>

      <h2>Guided reading paths</h2>
      <p className="muted">Choose a starting point based on what you want to understand next.</p>
      <div className="card-grid">
        {learningJourneys.map((journey) => (
          <div className="card" key={journey.title}>
            <div className="kicker">Reading path</div>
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

      <h2>Browse by subject</h2>
      <div className="card-grid">
        {clusters.map((cluster) => (
          <div className="card" key={cluster.slug}>
            <div className="kicker">Subject area</div>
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

      <h2>Recent research in the library</h2>
      <div className="card-grid">
        {recentSources.slice(0, 4).map((source) => (
          <div className="card" key={source.id}>
            <div className="kicker">{source.evidenceRole || "Research"}</div>
            <h3 className="title"><a href={sitePath(`/sources/${source.id}`)}>{source.title}</a></h3>
            {source.date ? <div className="muted small-meta">Published {source.date}</div> : null}
            {source.description ? <p>{source.description}</p> : null}
          </div>
        ))}
      </div>
    </Layout>
  );
}
