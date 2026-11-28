import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { ResearchHubClient } from "@/components/ResearchHubClient";
import { listResearchItems } from "@/lib/research";
import { listWikiPages } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export const metadata: Metadata = {
  title: "Active Celiac Research",
  description:
    "Plain-language summaries of active celiac disease research — spanning diagnosis, diet and gluten thresholds, drug candidates, complications, and biology.",
};

export default async function ResearchHubPage() {
  const [items, pages] = await Promise.all([listResearchItems(), listWikiPages()]);
  const pageTitles = Object.fromEntries(pages.map((p) => [p.slug, p.title]));

  return (
    <Layout>
      <div className="reference-shell">
        <nav className="article-breadcrumb" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          <span aria-hidden="true">/</span>
          <span>Active research</span>
        </nav>

        <div className="research-hub-hero">
          <div className="research-horizon-eyebrow">
            <span className="research-horizon-dot" aria-hidden="true" />
            Active research · Not standard care today
          </div>
          <h1 className="page-title" style={{ marginTop: "0.35rem" }}>
            What Researchers Are Exploring
          </h1>
          <p className="lead">
            Each summary below pulls together multiple published studies into one plain-language snapshot — grouped by
            the same areas you read across Celiac Index. Experimental therapies and early tools do not replace a strict
            gluten-free diet today.
          </p>
        </div>

        <ResearchHubClient items={items} pageTitles={pageTitles} />
      </div>
    </Layout>
  );
}
