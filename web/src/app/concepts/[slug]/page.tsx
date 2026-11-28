import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { AssertionList } from "@/components/AssertionList";
import { MiniGraph } from "@/components/MiniGraph";
import {
  getConceptAssertions,
  getConceptContext,
  getConceptSources,
  getConceptSummary,
  getNeighborhoodEdges,
  getConceptTaxonomy,
} from "@/lib/concepts";
import { loadGraphData } from "@/lib/graphData";
import { sitePath } from "@/lib/sitePath";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concept = await getConceptSummary(slug);
  return { title: concept.label };
}

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const graph = await loadGraphData();
  if (!graph.concepts[slug]) {
    notFound();
  }

  const [concept, rows, sources, assertions, edges, taxonomy] = await Promise.all([
    getConceptSummary(slug),
    getConceptContext(slug),
    getConceptSources(slug),
    getConceptAssertions(slug),
    getNeighborhoodEdges(slug),
    getConceptTaxonomy(slug),
  ]);

  const broader = taxonomy.filter((item) => item.relation === "broader");
  const narrower = taxonomy.filter((item) => item.relation === "narrower");

  return (
    <Layout
      aside={
        <>
          <ConceptSidebar
            conceptSlug={slug}
            title={concept.label}
            summary={concept.definition}
            rows={rows}
            sources={sources}
          />
          <MiniGraph conceptSlug={slug} conceptLabel={concept.label} edges={edges} />
        </>
      }
    >
      <a className="tag back-link" href={sitePath("/")}>
        ← Home
      </a>
      <h1 className="page-title">{concept.label}</h1>
      {concept.definition ? <p className="lead">{concept.definition}</p> : null}
      {concept.aliases.length ? (
        <p className="muted small-meta">Also known as: {concept.aliases.join(", ")}</p>
      ) : null}

      {concept.pages.length ? (
        <section className="card" aria-labelledby="read-plain-heading">
          <h2 id="read-plain-heading" className="card-heading">
            Read in plain English
          </h2>
          <div className="tag-list stack-sm">
            {concept.pages.map((page) => (
              <a className="tag" key={page.slug} href={sitePath(`/pages/${page.slug}`)}>
                {page.title}
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {broader.length ? (
        <section className="card" aria-labelledby="part-of-heading">
          <h2 id="part-of-heading" className="card-heading">
            Part of
          </h2>
          <div className="tag-list stack-sm">
            {broader.map((item) => (
              <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>
                {item.label}
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {narrower.length ? (
        <section className="card" aria-labelledby="subtopics-heading">
          <h2 id="subtopics-heading" className="card-heading">
            Subtopics
          </h2>
          <div className="tag-list stack-sm">
            {narrower.map((item) => (
              <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>
                {item.label}
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {assertions.length ? (
        <AssertionList items={assertions} />
      ) : (
        <div className="card">
          <div className="muted">See the related context panel for incoming connections and linked research papers on this topic.</div>
        </div>
      )}
    </Layout>
  );
}
