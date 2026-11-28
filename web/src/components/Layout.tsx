import { MobileNavDrawer, type ResolvedNavSection } from "@/components/MobileNavDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { sitePath } from "@/lib/sitePath";

const navSections = [
  {
    title: "Start here",
    links: [
      { href: "/", label: "Home" },
      { href: "/pages/overview", label: "What is celiac disease?" },
      { href: "/pages/symptoms", label: "Signs & symptoms" },
      { href: "/pages/diagnosis", label: "Diagnosis" },
      { href: "/pages/glossary", label: "Plain-English glossary" },
      { href: "/search", label: "Search" },
    ],
  },
  {
    title: "How it works",
    links: [
      { href: "/pages/causes", label: "Causes & genetics" },
      { href: "/pages/mechanism", label: "How gluten causes damage" },
      { href: "/pages/antigen-presentation", label: "Immune response" },
      { href: "/pages/gluten-related-disorders", label: "Celiac vs. related conditions" },
    ],
  },
  {
    title: "Living with celiac",
    links: [
      { href: "/pages/management", label: "Management overview" },
      { href: "/pages/gluten-free-diet", label: "Gluten-free diet" },
      { href: "/pages/follow-up-after-diagnosis", label: "Follow-up after diagnosis" },
      { href: "/follow-up", label: "Follow-up checklist" },
      { href: "/pages/gluten-exposure-and-cross-contamination", label: "Cross-contact" },
      { href: "/pages/gluten-thresholds", label: "Gluten thresholds" },
      { href: "/pages/oats", label: "Oats" },
    ],
  },
  {
    title: "Complications & persistence",
    links: [
      { href: "/pages/non-responsive-celiac", label: "Persistent symptoms" },
      { href: "/pages/refractory-celiac", label: "Refractory celiac" },
      { href: "/pages/iron-deficiency-anemia", label: "Iron-deficiency anemia" },
      { href: "/pages/osteoporosis-celiac", label: "Bone health" },
    ],
  },
  {
    title: "Emerging therapies & reference",
    links: [
      { href: "/pages/research", label: "Research overview" },
      { href: "/pages/glutenases", label: "Gluten-digesting enzymes" },
      { href: "/pages/larazotide-acetate", label: "Larazotide acetate" },
      { href: "/pages/il-15-inhibitors", label: "IL-15 inhibitors" },
      { href: "/ontology", label: "Topic atlas" },
    ],
  },
];

function NavLinks() {
  return (
    <div className="list">
      {navSections.map((section) => (
        <div key={section.title}>
          <div className="kicker" style={{ marginBottom: "0.45rem" }}>{section.title}</div>
          <div className="nav-group">
            {section.links.map((link) => (
              <a key={link.href} href={sitePath(link.href)}>{link.label}</a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Layout({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  const resolvedSections: ResolvedNavSection[] = navSections.map((section) => ({
    title: section.title,
    links: section.links.map((link) => ({
      href: sitePath(link.href),
      label: link.label,
    })),
  }));

  return (
    <div className={aside ? "layout" : "layout layout-no-aside"}>
      <nav className="sidebar" aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="kicker">Celiac Index</div>
          <h2 className="title">
            <a href={sitePath("/")} style={{ color: "inherit" }}>Celiac Guide</a>
          </h2>
        </div>
        <NavLinks />
      </nav>
      <main className="main">
        <div className="topbar">
          <a className="mobile-brand" href={sitePath("/")}>Celiac Index</a>
          <form action={sitePath("/search")} method="get" className="topbar-search" role="search">
            <input
              name="q"
              type="search"
              placeholder="Search symptoms, tests, diet, studies..."
              aria-label="Search Celiac Index"
              className="search-input topbar-search-input"
            />
            <button type="submit" className="search-button">Search</button>
          </form>
          <div className="topbar-actions">
            <ThemeToggle />
            <MobileNavDrawer homeHref={sitePath("/")} sections={resolvedSections} />
          </div>
        </div>
        {children}
      </main>
      {aside ? <aside className="aside" aria-label="Related context">{aside}</aside> : null}
      <footer className="site-footer">
        Celiac Index is an educational resource built from published research. It is not medical advice or a substitute for clinical care.
      </footer>
    </div>
  );
}
