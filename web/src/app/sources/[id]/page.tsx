import { Layout } from "@/components/Layout";
import { SourceCard } from "@/components/SourceCard";
import { AssertionList } from "@/components/AssertionList";
import { getSourceDetail } from "@/lib/sources";
import { sitePath } from "@/lib/sitePath";

export default async function SourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const source = await getSourceDetail(id);

  return (
    <Layout
      aside={
        <>
          <SourceCard title={source.title} identifier={source.identifier} evidenceRole={source.evidenceRole} date={source.date} description={source.description} />
          <div className="card">
            <div className="kicker">Linked concepts</div>
            <div className="list">
              {source.concepts.length ? source.concepts.slice(0, 10).map((concept) => (
                <a key={concept.slug} href={sitePath(`/concepts/${concept.slug}`)}>{concept.label}</a>
              )) : <div className="muted">No linked concepts found.</div>}
            </div>
          </div>
        </>
      }
    >
      <div className="kicker">Source</div>
      <h1 className="title">{source.title}</h1>
      <div className="card">
        <div className="kicker">How this source fits</div>
        <p>Source pages show provenance for extracted graph assertions. Evidence Role describes the source type and learning function; it is not a confidence score or treatment recommendation.</p>
      </div>
      <div className="card">
        <div className="kicker">Citation details</div>
        {source.date ? <p className="muted">Year: {source.date}</p> : null}
        {source.evidenceRole ? <p className="muted">Evidence Role: {source.evidenceRole}</p> : null}
        <p className="muted">Identifier: {source.identifier}</p>
        {source.description ? <p>{source.description}</p> : null}
      </div>
      <div className="card">
        <div className="kicker">Linked concepts</div>
        <div className="tag-list">
          {source.concepts.length ? source.concepts.map((concept) => (
            <a className="tag" key={concept.slug} href={sitePath(`/concepts/${concept.slug}`)}>{concept.label}</a>
          )) : <div className="muted">No linked concepts found.</div>}
        </div>
      </div>
      <div className="card">
        <div className="kicker">Extracted assertions</div>
        <AssertionList items={source.assertions} />
      </div>
    </Layout>
  );
}
