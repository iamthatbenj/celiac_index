import { ThemeToggle } from "@/components/ThemeToggle";
import { sitePath } from "@/lib/sitePath";

const navSections = [
  {
    title: "Start here",
    links: [
      { href: "/", label: "Home" },
      { href: "/search", label: "Search" },
      { href: "/pages/overview", label: "Overview" },
      { href: "/ontology", label: "Ontology" },
    ],
  },
  {
    title: "Understand the disease",
    links: [
      { href: "/pages/causes", label: "Causes" },
      { href: "/pages/mechanism", label: "Mechanism" },
      { href: "/pages/antigen-presentation", label: "Antigen presentation" },
      { href: "/pages/gluten-related-disorders", label: "Related disorders" },
    ],
  },
  {
    title: "After diagnosis",
    links: [
      { href: "/pages/management", label: "Management" },
      { href: "/pages/follow-up-after-diagnosis", label: "Follow-up" },
      { href: "/follow-up", label: "Follow-up dashboard" },
      { href: "/pages/gluten-free-diet", label: "Gluten-free diet" },
      { href: "/pages/gluten-exposure-and-cross-contamination", label: "Cross-contact" },
      { href: "/pages/gluten-thresholds", label: "Gluten thresholds" },
      { href: "/pages/oats", label: "Oats" },
    ],
  },
  {
    title: "Complications and persistence",
    links: [
      { href: "/pages/non-responsive-celiac", label: "Non-responsive celiac" },
      { href: "/pages/refractory-celiac", label: "Refractory celiac" },
      { href: "/pages/iron-deficiency-anaemia", label: "Iron deficiency anemia" },
      { href: "/pages/osteoporosis-celiac", label: "Bone disease" },
    ],
  },
  {
    title: "Therapies and evidence",
    links: [
      { href: "/pages/glutenases", label: "Glutenases" },
      { href: "/pages/larazotide-acetate", label: "Larazotide acetate" },
      { href: "/pages/il-15-inhibitors", label: "IL-15 inhibitors" },
      { href: "/concepts/latiglutenase", label: "Concept: latiglutenase" },
      { href: "/sources/paper-glutenase-alv003-attenuates-gluten-induced-mucosal-injury", label: "Source: ALV003 trial" },
    ],
  },
];

export function Layout({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-brand">
          <div className="kicker">Celiac Index</div>
          <h2 className="title">Knowledge Explorer</h2>
        </div>
        <div className="list">
          {navSections.map((section) => (
            <div key={section.title}>
              <div className="kicker" style={{ marginBottom: "0.5rem" }}>{section.title}</div>
              <div className="list">
                {section.links.map((link) => (
                  <a key={link.href} href={sitePath(link.href)}>{link.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
      <main className="main">
        <div className="topbar">
          <div className="topbar-spacer" />
          <ThemeToggle />
        </div>
        {children}
      </main>
      <aside className="aside">{aside}</aside>
    </div>
  );
}
