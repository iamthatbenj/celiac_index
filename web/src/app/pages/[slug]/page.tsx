import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { MarkdownPage } from "@/components/MarkdownPage";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { MiniGraph } from "@/components/MiniGraph";
import { ResearchHorizonBand } from "@/components/ResearchHorizonBand";
import { getWikiPage } from "@/lib/pages";
import { listWikiPages } from "@/lib/catalog";
import { getPageConceptEntry } from "@/lib/pageConceptMap";
import { getConceptContext, getConceptSources, getConceptSummary, getNeighborhoodEdges } from "@/lib/concepts";
import { loadGraphData } from "@/lib/graphData";
import { getResearchForPage, listResearchItems } from "@/lib/research";
import { findReadingPathPosition } from "@/lib/readingPaths";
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
    return { title: "Guide" };
  }
}

export default async function WikiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const [page, map, graph, allPages, pageResearch, allResearch] = await Promise.all([
      getWikiPage(slug),
      getPageConceptEntry(slug),
      loadGraphData(),
      listWikiPages(),
      getResearchForPage(slug),
      listResearchItems(),
    ]);
    const pageTitles = Object.fromEntries(allPages.map((p) => [p.slug, p.title]));
    const primary = map?.primaryConcepts?.[0]?.replace(/^kb:/, "") ?? slug;
    const hasMappedConcept = Boolean(graph.concepts[primary]);
    const pathPos = findReadingPathPosition(`/pages/${slug}`);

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
        <nav className="article-breadcrumb" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          {pathPos ? (
            <>
              <span aria-hidden="true">/</span>
              <a href={sitePath(pathPos.path.href)}>{pathPos.path.title}</a>
              <span className="muted small-meta">
                (Part {pathPos.index + 1} of {pathPos.total})
              </span>
            </>
          ) : null}
        </nav>

        <h1 className="page-title">{page.title}</h1>

        {page.headings.length >= 3 ? (
          <nav className="article-toc" aria-label="On this page">
            <div className="article-toc-title">On this page</div>
            <ul className="article-toc-list">
              {page.headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <MarkdownPage content={page.body} rawToSourceId={graph.rawToSourceId} pageTitles={pageTitles} />

        <ResearchHorizonBand
          items={pageResearch}
          totalResearchCount={allResearch.length}
          currentPageSlug={slug}
        />

        {pathPos ? (
          <nav className="path-pager" aria-label={`Continue reading ${pathPos.path.title}`}>
            <div className="path-pager-meta muted small-meta">
              Reading path: <strong>{pathPos.path.title}</strong> ({pathPos.index + 1} of {pathPos.total})
            </div>
            <div className="path-pager-links">
              {pathPos.prev ? (
                <a className="button-secondary" href={sitePath(pathPos.prev.href)}>
                  ← Previous: {pathPos.prev.label}
                </a>
              ) : (
                <a className="button-secondary" href={sitePath("/")}>
                  ← All reading paths
                </a>
              )}
              {pathPos.next ? (
                <a className="button-primary" href={sitePath(pathPos.next.href)}>
                  Next: {pathPos.next.label} →
                </a>
              ) : (
                <a className="button-primary" href={sitePath("/")}>
                  Choose another path →
                </a>
              )}
            </div>
          </nav>
        ) : null}
      </Layout>
    );
  } catch {
    notFound();
  }
}
