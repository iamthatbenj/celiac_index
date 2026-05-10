import { Layout } from "@/components/Layout";
import { SourceCard } from "@/components/SourceCard";
import { AssertionList } from "@/components/AssertionList";
import { getSourceDetail } from "@/lib/sources";

export default async function SourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const source = await getSourceDetail(id);

  return (
    <Layout
      aside={
        <SourceCard title={source.title} identifier={source.identifier} description={source.description} />
      }
    >
      <div className="kicker">Source</div>
      <h1 className="title">{source.title}</h1>
      <div className="card">
        <div className="kicker">Citation details</div>
        {source.date ? <p className="muted">Year: {source.date}</p> : null}
        <p className="muted">Identifier: {source.identifier}</p>
        {source.description ? <p>{source.description}</p> : null}
      </div>
      <div className="card">
        <div className="kicker">Extracted assertions</div>
        <AssertionList items={source.assertions} />
      </div>
    </Layout>
  );
}
