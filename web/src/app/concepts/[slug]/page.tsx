import { Layout } from "@/components/Layout";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { AssertionList } from "@/components/AssertionList";
import { MiniGraph } from "@/components/MiniGraph";
import { getConceptAssertions, getConceptContext, getConceptSources, getConceptSummary, getNeighborhoodEdges } from "@/lib/concepts";

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [concept, rows, sources, assertions, edges] = await Promise.all([
    getConceptSummary(slug),
    getConceptContext(slug),
    getConceptSources(slug),
    getConceptAssertions(slug),
    getNeighborhoodEdges(slug),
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
      <p>{concept.definition}</p>
      {concept.aliases.length ? <p className="muted">Aliases: {concept.aliases.join("; ")}</p> : null}
      {concept.types.length ? <p className="muted">Types: {concept.types.join(", ")}</p> : null}
      <AssertionList items={assertions} />
    </Layout>
  );
}
