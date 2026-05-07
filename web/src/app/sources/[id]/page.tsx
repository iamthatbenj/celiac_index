import { Layout } from "@/components/Layout";
import { SourceCard } from "@/components/SourceCard";
import { AssertionList } from "@/components/AssertionList";
import { getSourceDetail } from "@/lib/sources";

export default async function SourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const source = await getSourceDetail(id);

  return (
    <Layout aside={<SourceCard title={source.title} identifier={source.identifier} description={source.description} />}>
      <div className="kicker">Source</div>
      <h1 className="title">{source.title}</h1>
      {source.date ? <p className="muted">{source.date}</p> : null}
      <p className="muted">{source.identifier}</p>
      <AssertionList items={source.assertions} />
    </Layout>
  );
}
