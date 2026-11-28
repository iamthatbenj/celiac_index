import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { MarkdownPage } from "@/components/MarkdownPage";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { MiniGraph } from "@/components/MiniGraph";
import { getWikiPage } from "@/lib/pages";
import { listWikiPages } from "@/lib/catalog";
import { getPageConceptEntry } from "@/lib/pageConceptMap";
import { getConceptContext, getConceptSources, getConceptSummary, getNeighborhoodEdges } from "@/lib/concepts";
import { loadGraphData } from "@/lib/graphData";
import { sitePath } from "@/lib/sitePath";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const page = await getWikiPage(slug);
    return { title: page.title };
  } catch {
    return { title: "Article" };
  }
}

export default async function WikiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const [page, map, graph, allPages] = await Promise.all([
      getWikiPage(slug),
      getPageConceptEntry(slug),
      loadGraphData(),
      listWikiPages(),
    ]);
    const pageTitles = Object.fromEntries(allPages.map((p) => [p.slug, p.title]));
    const primary = map?.primaryConcepts?.[0]?.replace(/^kb:/, "") ?? slug;
    const hasMappedConcept = Boolean(graph.concepts[primary]);

    const [summary, rows, sources, edges] = hasMappedConcept
      ? await Promise.all([
          getConceptSummary(primary),
          getConceptContext(primary),
          getConceptSources(primary),
          getNeighborhoodEdges(primary),
        ])
      : [null, [], [], []];

    return (
      <Layout
        aside={
          summary ? (
            <>
              <ConceptSidebar
                conceptSlug={primary}
                title={summary.label}
                summary={summary.definition}
                rows={rows}
                sources={sources}
              />
              <MiniGraph conceptSlug={primary} conceptLabel={summary.label} edges={edges} />
            </>
          ) : undefined
        }
      >
        <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "0.85rem" }}>
          ← Home
        </a>
        <div className="kicker">Article</div>
        <h1 className="title">{page.title}</h1>
        <MarkdownPage content={page.body} rawToSourceId={graph.rawToSourceId} pageTitles={pageTitles} />
      </Layout>
    );
  } catch {
    notFound();
  }
}
