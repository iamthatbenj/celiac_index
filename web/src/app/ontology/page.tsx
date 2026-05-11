import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { OntologyBrowser } from "@/components/OntologyBrowser";
import { getHomeClusters, getConceptSummary, getConceptTaxonomy } from "@/lib/concepts";
import { listWikiPages } from "@/lib/catalog";
import pageMap from "../../../../app/page-concept-map.json";
import { humanizeTerm } from "@/lib/sparql";

export default async function OntologyPage() {
  const [clusters, pages] = await Promise.all([getHomeClusters(), listWikiPages()]);
  const pageBySlug = new Map(pages.map((page) => [page.slug, page.title]));
  const conceptToPages = new Map<string, Array<{ slug: string; title: string }>>();
  const conceptToRelated = new Map<string, Set<string>>();

  for (const [pageSlug, entry] of Object.entries(pageMap as Record<string, { primaryConcepts?: string[]; secondaryConcepts?: string[] }>)) {
    const concepts = [...(entry.primaryConcepts ?? []), ...(entry.secondaryConcepts ?? [])].map((item) => item.replace(/^kb:/, ""));
    for (const concept of concepts) {
      if (!conceptToPages.has(concept)) conceptToPages.set(concept, []);
      conceptToPages.get(concept)!.push({ slug: pageSlug, title: pageBySlug.get(pageSlug) ?? humanizeTerm(pageSlug) });
      if (!conceptToRelated.has(concept)) conceptToRelated.set(concept, new Set());
      for (const other of concepts) {
        if (other !== concept) conceptToRelated.get(concept)!.add(other);
      }
    }
  }

  const detailedClusters = await Promise.all(
    clusters.map(async (cluster) => {
      const taxonomy = await getConceptTaxonomy(cluster.slug);
      const concepts = [{ slug: cluster.slug, label: cluster.label }, ...taxonomy.filter((item) => item.relation === "narrower").map((item) => ({ slug: item.slug, label: item.label }))];
      return { ...cluster, concepts };
    })
  );

  const allConceptSlugs = Array.from(new Set(detailedClusters.flatMap((cluster) => cluster.concepts.map((concept) => concept.slug))));
  const detailEntries = await Promise.all(
    allConceptSlugs.map(async (slug) => {
      const [summary, taxonomy] = await Promise.all([getConceptSummary(slug), getConceptTaxonomy(slug)]);
      return [slug, {
        slug,
        label: summary.label,
        definition: summary.definition,
        broader: taxonomy.filter((item) => item.relation === "broader").map((item) => ({ slug: item.slug, label: item.label })),
        narrower: taxonomy.filter((item) => item.relation === "narrower").map((item) => ({ slug: item.slug, label: item.label })),
        pages: conceptToPages.get(slug) ?? [],
        relatedConcepts: Array.from(conceptToRelated.get(slug) ?? []).slice(0, 8).map((item) => ({ slug: item, label: humanizeTerm(item) })),
      }] as const;
    })
  );

  const conceptDetails = Object.fromEntries(detailEntries);

  return (
    <Layout aside={<SearchBar />}>
      <div className="kicker">Reference</div>
      <h1 className="title">Ontology reference</h1>
      <p>A structured browser for the ontology, designed as a reference atlas rather than a node-link graph.</p>
      <OntologyBrowser clusters={detailedClusters} conceptDetails={conceptDetails} />
    </Layout>
  );
}
