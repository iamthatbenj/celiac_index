import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { OntologyBrowser } from "@/components/OntologyBrowser";
import { formatDisplayLabel, getHomeClusters, getConceptSummary, getConceptTaxonomy } from "@/lib/concepts";
import { listWikiPages } from "@/lib/catalog";
import { loadPageConceptMap } from "@/lib/pageConceptMap";
import { loadGraphData } from "@/lib/graphData";
import { humanizeTerm } from "@/lib/sparql";
import { sitePath } from "@/lib/sitePath";

export const metadata: Metadata = {
  title: "Topic Atlas",
};

export default async function OntologyPage() {
  const [clusters, pages, pageMap, graph] = await Promise.all([
    getHomeClusters(),
    listWikiPages(),
    loadPageConceptMap(),
    loadGraphData(),
  ]);
  const pageBySlug = new Map(pages.map((page) => [page.slug, page.title]));
  const conceptToPages = new Map<string, Array<{ slug: string; title: string }>>();
  const conceptToRelated = new Map<string, Set<string>>();

  for (const [pageSlug, entry] of Object.entries(pageMap)) {
    const concepts = [...(entry.primaryConcepts ?? []), ...(entry.secondaryConcepts ?? [])].map((item) =>
      item.replace(/^kb:/, "")
    );
    for (const concept of concepts) {
      if (!conceptToPages.has(concept)) conceptToPages.set(concept, []);
      if (pageBySlug.has(pageSlug)) {
        conceptToPages.get(concept)!.push({ slug: pageSlug, title: pageBySlug.get(pageSlug)! });
      }
      if (!conceptToRelated.has(concept)) conceptToRelated.set(concept, new Set());
      for (const other of concepts) {
        if (other !== concept) conceptToRelated.get(concept)!.add(other);
      }
    }
  }

  const detailedClusters = await Promise.all(
    clusters.map(async (cluster) => {
      const taxonomy = await getConceptTaxonomy(cluster.slug);
      const concepts = [
        { slug: cluster.slug, label: cluster.label },
        ...taxonomy
          .filter((item) => item.relation === "narrower")
          .map((item) => ({ slug: item.slug, label: item.label })),
      ];
      return { ...cluster, concepts };
    })
  );

  const allConceptSlugs = Array.from(new Set(Object.keys(graph.concepts)));
  const detailEntries = await Promise.all(
    allConceptSlugs.map(async (slug) => {
      const [summary, taxonomy] = await Promise.all([getConceptSummary(slug), getConceptTaxonomy(slug)]);
      return [
        slug,
        {
          slug,
          label: summary.label,
          definition: summary.definition,
          broader: taxonomy.filter((item) => item.relation === "broader").map((item) => ({ slug: item.slug, label: item.label })),
          narrower: taxonomy.filter((item) => item.relation === "narrower").map((item) => ({ slug: item.slug, label: item.label })),
          pages: conceptToPages.get(slug) ?? [],
          relatedConcepts: Array.from(conceptToRelated.get(slug) ?? [])
            .slice(0, 8)
            .map((item) => ({
              slug: item,
              label: formatDisplayLabel(graph.concepts[item]?.label ?? humanizeTerm(item), item),
            })),
        },
      ] as const;
    })
  );

  const conceptDetails = Object.fromEntries(detailEntries);

  return (
    <Layout>
      <a className="tag back-link" href={sitePath("/")}>
        ← Home
      </a>
      <h1 className="page-title">Topic atlas</h1>
      <p className="lead">
        Browse every subject area and subtopic in Celiac Index side-by-side to see how topics organize into plain-language guides.
      </p>
      <OntologyBrowser clusters={detailedClusters} conceptDetails={conceptDetails} />
    </Layout>
  );
}
