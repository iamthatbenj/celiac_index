import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { SourceCard } from "@/components/SourceCard";
import { AssertionList } from "@/components/AssertionList";
import { getSourceDetail } from "@/lib/sources";
import { sitePath } from "@/lib/sitePath";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const source = await getSourceDetail(id);
  return { title: source?.title ?? "Research Source" };
}

export default async function SourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const source = await getSourceDetail(id);
  if (!source) {
    notFound();
  }

  return (
    <Layout
      aside={
        <>
          <SourceCard
            kicker={source.evidenceRole || "Research source"}
            title={source.title}
            identifier={source.identifier || undefined}
            doiHref={source.doiHref}
            evidenceRole={source.evidenceRole || undefined}
            date={source.date || undefined}
            description={source.description || undefined}
          />
          {source.relatedPages.length ? (
            <div className="card">
              <div className="kicker">Related articles</div>
              <div className="list" style={{ marginTop: "0.45rem" }}>
                {source.relatedPages.slice(0, 8).map((page) => (
                  <a key={page.slug} href={sitePath(`/pages/${page.slug}`)}>{page.title}</a>
                ))}
              </div>
            </div>
          ) : null}
        </>
      }
    >
      <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "0.85rem" }}>
        ← Home
      </a>
      <div className="kicker">{source.evidenceRole || "Research source"}</div>
      <h1 className="title">{source.title}</h1>
      {source.description ? <p className="lead">{source.description}</p> : null}

      <div className="card">
        <div className="kicker">Publication details</div>
        {source.creator ? <p className="muted small-meta"><strong>Authors:</strong> {source.creator}</p> : null}
        {source.date ? <p className="muted small-meta"><strong>Year:</strong> {source.date}</p> : null}
        {source.evidenceRole ? (
          <p className="muted small-meta">
            <strong>Source type:</strong> {source.evidenceRole} (describes the kind of publication, not a medical recommendation)
          </p>
        ) : null}
        {source.identifier ? (
          <p className="muted small-meta">
            <strong>Identifier:</strong>{" "}
            {source.doiHref ? (
              <a href={source.doiHref} target="_blank" rel="noreferrer">{source.identifier}</a>
            ) : (
              source.identifier
            )}
          </p>
        ) : null}
      </div>

      {source.relatedPages.length ? (
        <div className="card">
          <div className="kicker">Read the plain-English guides</div>
          <div className="tag-list" style={{ marginTop: "0.45rem" }}>
            {source.relatedPages.map((page) => (
              <a className="tag" key={page.slug} href={sitePath(`/pages/${page.slug}`)}>{page.title}</a>
            ))}
          </div>
        </div>
      ) : null}

      <div className="card">
        <div className="kicker">Topics covered</div>
        <div className="tag-list" style={{ marginTop: "0.45rem" }}>
          {source.concepts.length ? (
            source.concepts.map((concept) => (
              <a className="tag" key={concept.slug} href={sitePath(`/concepts/${concept.slug}`)}>{concept.label}</a>
            ))
          ) : (
            <div className="muted">No specific topic links extracted for this source yet.</div>
          )}
        </div>
      </div>

      {source.assertions.length ? (
        <AssertionList items={source.assertions} showSubject />
      ) : null}
    </Layout>
  );
}
