import { Layout } from "@/components/Layout";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { AssertionList } from "@/components/AssertionList";
import { MiniGraph } from "@/components/MiniGraph";
import { getConceptAssertions, getConceptContext, getConceptSources, getConceptSummary, getNeighborhoodEdges, getConceptTaxonomy } from "@/lib/concepts";
import { sitePath } from "@/lib/sitePath";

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

  return (
    <Layout
      aside={
        <>
          <ConceptSidebar title={concept.label} summary={concept.definition} rows={rows} sources={sources} />
          <MiniGraph conceptSlug={slug} conceptLabel={concept.label} edges={edges} />
        </>
      }
    >
      <div className="kicker">Concept</div>
      <h1 className="title">{concept.label}</h1>
      <div className="card">
        <div className="kicker">Concept role</div>
        <p>Concept pages collect graph assertions and source-backed context around one learning unit. They are a drill-down layer around wiki prose, not a replacement for the article narrative.</p>
      </div>
      <p>{concept.definition}</p>
      {concept.aliases.length ? <p className="muted">Aliases: {concept.aliases.join("; ")}</p> : null}
      {concept.types.length ? <p className="muted">Types: {concept.types.join(", ")}</p> : null}
      {taxonomy.some((item) => item.relation === "narrower") ? (
        <div className="card">
          <div className="kicker">Cluster contents</div>
          <div className="tag-list">
            {taxonomy.filter((item) => item.relation === "narrower").map((item) => (
              <a className="tag" key={item.slug} href={sitePath(`/concepts/${item.slug}`)}>{item.label}</a>
            ))}
          </div>
        </div>
      ) : null}
      {assertions.length ? <AssertionList items={assertions} /> : (
        <div className="card"><div className="muted">No direct graph assertions for this concept yet.</div></div>
      )}
    </Layout>
  );
}
