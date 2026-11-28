import { MobileNavDrawer, type ResolvedNavSection } from "@/components/MobileNavDrawer";
import { SidebarNav } from "@/components/SidebarNav";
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
      { href: "/pages/larazotide-acetate", label: "Larazotide (barrier)" },
      { href: "/pages/il-15-inhibitors", label: "IL-15 blockers (immune)" },
      { href: "/ontology", label: "Topic atlas" },
    ],
  },
];

export function Layout({
  children,
  aside,
  hideTopbarSearch = false,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
  hideTopbarSearch?: boolean;
}) {
  const resolvedSections: ResolvedNavSection[] = navSections.map((section) => ({
    title: section.title,
    links: section.links.map((link) => ({
      href: sitePath(link.href),
      label: link.label,
    })),
  }));

  return (
    <div className={aside ? "layout" : "layout layout-no-aside"}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <nav className="sidebar" aria-label="Main navigation">
        <div className="sidebar-brand">
          <a className="sidebar-brand-link" href={sitePath("/")}>
            Celiac Index
          </a>
        </div>
        <SidebarNav sections={resolvedSections} />
      </nav>
      <main id="main-content" tabIndex={-1} className="main">
        <header className="topbar">
          <a className="mobile-brand" href={sitePath("/")}>
            Celiac Index
          </a>
          {hideTopbarSearch ? (
            <div className="topbar-spacer" aria-hidden="true" />
          ) : (
            <form
              action={sitePath("/search")}
              method="get"
              className="topbar-search"
              role="search"
              aria-label="Site search"
            >
              <input
                name="q"
                type="search"
                placeholder="Search symptoms, tests, diet, studies..."
                aria-label="Search Celiac Index"
                className="search-input topbar-search-input"
              />
              <button type="submit" className="search-button">
                Search
              </button>
            </form>
          )}
          <div className="topbar-actions">
            <ThemeToggle />
            <MobileNavDrawer homeHref={sitePath("/")} sections={resolvedSections} />
          </div>
        </header>
        {children}
      </main>
      {aside ? (
        <aside className="aside" aria-label="Related context">
          {aside}
        </aside>
      ) : null}
      <footer className="site-footer">
        Celiac Index is an educational resource built from published research. It is not medical advice or a substitute for clinical care.
      </footer>
    </div>
  );
}
