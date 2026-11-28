import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { sitePath } from "@/lib/sitePath";

export const metadata: Metadata = {
  title: "Follow-up Checklist",
};

const sections = [
  {
    title: "Blood tests & healing",
    href: "/pages/follow-up-after-diagnosis",
    points: [
      "Clinicians usually track both symptoms and antibody levels (such as TTG-IgA) over time.",
      "Normal blood tests are encouraging, but they do not always prove the intestinal lining has fully healed.",
    ],
  },
  {
    title: "Vitamins & minerals",
    href: "/pages/malabsorption",
    points: [
      "Commonly checked nutrients include iron, folate, vitamin B12, vitamin D, and calcium.",
      "A gluten-free diet improves many deficiencies, though some people still need targeted follow-up.",
    ],
  },
  {
    title: "Bone health",
    href: "/pages/osteoporosis-celiac",
    points: [
      "Low bone density can show up early, even in newly diagnosed young adults.",
      "Bone loss in celiac disease comes from both nutrient malabsorption and chronic inflammation.",
    ],
  },
  {
    title: "If symptoms continue",
    href: "/pages/non-responsive-celiac",
    points: [
      "Ongoing symptoms are common and usually stem from accidental gluten exposure or overlap issues (like SIBO or lactose intolerance).",
      "True refractory celiac disease is rare and only considered after simpler causes are ruled out.",
    ],
  },
  {
    title: "Overall diet quality",
    href: "/pages/management",
    points: [
      "A strictly gluten-free diet can still run low on fiber, iron, and B vitamins.",
      "Working with a celiac-experienced dietitian helps balance safety, nutrition, and sustainability.",
    ],
  },
  {
    title: "Cross-contact & oats",
    href: "/pages/gluten-exposure-and-cross-contamination",
    points: [
      "Focus on repeated or high-risk sources of exposure (shared fryers, restaurant prep) rather than perfectionism.",
      "Pure, uncontaminated oats are tolerated by most people, though commercial oat contamination is common.",
    ],
  },
];

export default function FollowUpDashboardPage() {
  return (
    <Layout>
      <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "0.85rem" }}>
        ← Home
      </a>
      <div className="kicker">Practical guide</div>
      <h1 className="title">Follow-up after diagnosis</h1>
      <p className="lead">
        A quick overview of the main areas people and their care teams typically revisit after a celiac diagnosis.
      </p>
      <div className="card-grid">
        {sections.map((section) => (
          <div className="card" key={section.title}>
            <div className="kicker">Key area</div>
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
