import { Layout } from "@/components/Layout";
import { getHomeClusters } from "@/lib/concepts";
import { getHomeStats, listExtractionSources } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

const learningJourneys = [
  {
    title: "Understand Celiac Disease",
    href: "/pages/overview",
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
    href: "/pages/diagnosis",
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
    href: "/pages/gluten-exposure-and-cross-contamination",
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
    href: "/pages/malabsorption",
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
    href: "/pages/research",
    description: "See which experimental treatments are being studied alongside the gluten-free diet — and where the evidence stands.",
    links: [
      { href: "/pages/research", label: "Research overview" },
      { href: "/pages/glutenases", label: "Glutenases" },
      { href: "/pages/larazotide-acetate", label: "Larazotide acetate" },
      { href: "/pages/tolerance-induction", label: "Tolerance induction" },
    ],
  },
];

function formatSubjectLabel(label: string) {
  if (!label) return label;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default async function HomePage() {
  const [clusters, stats, recentSources] = await Promise.all([
    getHomeClusters(),
    getHomeStats(),
    listExtractionSources(),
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
            {learningJourneys.map((journey) => (
              <li className="path-item" key={journey.title}>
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
                <h3 className="subject-title">{formatSubjectLabel(cluster.label)}</h3>
                {cluster.definition ? <p className="subject-summary">{cluster.definition}</p> : null}
              </a>
            ))}
          </div>
        </section>

        <section className="home-section" aria-labelledby="recent-research-heading">
          <div className="home-section-header">
            <h2 id="recent-research-heading">Recent research in the library</h2>
            <p className="muted">Published guidelines, reviews, and clinical studies cited across the guide.</p>
          </div>
          <ul className="research-list">
            {recentSources.slice(0, 4).map((source) => (
              <li className="research-item" key={source.id}>
                <h3 className="research-title">
                  <a href={sitePath(`/sources/${source.id}`)}>{source.title}</a>
                </h3>
                <div className="research-meta muted small-meta">
                  {[source.evidenceRole || "Research", source.date ? `Published ${source.date}` : null]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
                {source.description ? <p className="research-summary">{source.description}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Layout>
  );
}
