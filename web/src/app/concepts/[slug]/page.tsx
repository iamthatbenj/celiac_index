import type { Metadata } from "next";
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
      <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "0.85rem" }}>
        ← Home
      </a>
      <div className="kicker">Topic overview</div>
      <h1 className="title">{concept.label}</h1>
      {concept.definition ? <p className="lead">{concept.definition}</p> : null}
      {concept.aliases.length ? (
        <p className="muted small-meta">Also known as: {concept.aliases.join(", ")}</p>
      ) : null}

      {concept.pages.length ? (
        <div className="card">
          <div className="kicker">Read in plain English</div>
          <div className="tag-list" style={{ marginTop: "0.45rem" }}>
            {concept.pages.map((page) => (
              <a className="tag" key={page.slug} href={sitePath(`/pages/${page.slug}`)}>
                {page.title}
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {broader.length ? (
        <div className="card">
          <div className="kicker">Part of</div>
          <div className="tag-list" style={{ marginTop: "0.45rem" }}>
            {broader.map((item) => (
              <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>{item.label}</a>
            ))}
          </div>
        </div>
      ) : null}

      {narrower.length ? (
        <div className="card">
          <div className="kicker">Subtopics</div>
          <div className="tag-list" style={{ marginTop: "0.45rem" }}>
            {narrower.map((item) => (
              <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>{item.label}</a>
            ))}
          </div>
        </div>
      ) : null}

      {assertions.length ? (
        <AssertionList items={assertions} />
      ) : (
        <div className="card">
          <div className="muted">See the sidebar for incoming connections and linked research papers on this topic.</div>
        </div>
      )}
    </Layout>
  );
}
