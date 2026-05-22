import { Layout } from "@/components/Layout";
import { sitePath } from "@/lib/sitePath";
import { SearchBar } from "@/components/SearchBar";

const sections = [
  {
    title: "Serology and recovery",
    href: "/pages/follow-up-after-diagnosis",
    points: [
      "Track symptoms together with TTG-IgA or related serology.",
      "Remember that normal serology does not prove full mucosal healing.",
    ],
  },
  {
    title: "Micronutrients",
    href: "/pages/malabsorption",
    points: [
      "Recheck iron, folate, B12, vitamin D, and calcium as clinically indicated.",
      "A gluten-free diet improves many deficiencies, but not always completely.",
    ],
  },
  {
    title: "Bone health",
    href: "/pages/osteoporosis-celiac",
    points: [
      "Use DEXA and bone-risk follow-up where appropriate.",
      "Bone disease is multifactorial, not just calcium/vitamin D malabsorption.",
    ],
  },
  {
    title: "Persistent symptoms",
    href: "/pages/non-responsive-celiac",
    points: [
      "Do not jump straight to refractory disease.",
      "Reassess gluten exposure, diet quality, and alternative explanations.",
    ],
  },
  {
    title: "Diet quality",
    href: "/pages/management",
    points: [
      "A strict GFD can still be nutritionally incomplete.",
      "Low fortification, cost, and processed substitutes matter in long-term care.",
    ],
  },
  {
    title: "Contamination and oats",
    href: "/pages/gluten-exposure-and-cross-contamination",
    points: [
      "Calibrate contamination risk without drifting into hypervigilance.",
      "Oats remain a special case: often tolerated if pure, but not always simple.",
    ],
  },
];

export default function FollowUpDashboardPage() {
  return (
    <Layout aside={<SearchBar />}>
      <div className="kicker">Dashboard</div>
      <h1 className="title">Follow-up dashboard</h1>
      <p>A practical orientation screen for what to monitor after diagnosis.</p>
      <div className="card-grid">
        {sections.map((section) => (
          <div className="card" key={section.title}>
            <div className="kicker">Follow-up area</div>
            <h3 className="title"><a href={sitePath(section.href)}>{section.title}</a></h3>
            <ul>
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Layout>
  );
}
