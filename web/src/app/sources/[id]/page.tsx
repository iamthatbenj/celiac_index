import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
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
    <Layout>
      <div className="reference-shell">
        <a className="tag back-link" href={sitePath("/")}>
          ← Home
        </a>
        <h1 className="page-title">{source.title}</h1>
        {source.evidenceRole || source.date ? (
          <p className="muted small-meta stack-xs">
            {[source.evidenceRole || "Research source", source.date ? `Published ${source.date}` : null]
              .filter(Boolean)
              .join(" · ")}
          </p>
        ) : null}
        {source.description ? <p className="lead">{source.description}</p> : null}

        <section className="card" aria-labelledby="publication-details-heading">
          <h2 id="publication-details-heading" className="card-heading">
            Publication details
          </h2>
          {source.creator ? (
            <p className="muted small-meta">
              <strong>Authors:</strong> {source.creator}
            </p>
          ) : null}
          {source.date ? (
            <p className="muted small-meta">
              <strong>Year:</strong> {source.date}
            </p>
          ) : null}
          {source.evidenceRole ? (
            <p className="muted small-meta">
              <strong>Source type:</strong> {source.evidenceRole} (describes the kind of publication, not a medical recommendation)
            </p>
          ) : null}
          {source.identifier ? (
            <p className="muted small-meta">
              <strong>External identifier:</strong>{" "}
              {source.doiHref ? (
                <a href={source.doiHref} target="_blank" rel="noreferrer">
                  {source.identifier}
                </a>
              ) : (
                source.identifier
              )}
            </p>
          ) : null}
        </section>

        {source.relatedPages.length ? (
          <section className="card" aria-labelledby="plain-english-guides-heading">
            <h2 id="plain-english-guides-heading" className="card-heading">
              Read the plain-English guides
            </h2>
            <div className="tag-list stack-sm">
              {source.relatedPages.map((page) => (
                <a className="tag" key={page.slug} href={sitePath(`/pages/${page.slug}`)}>
                  {page.title}
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <section className="card" aria-labelledby="topics-covered-heading">
          <h2 id="topics-covered-heading" className="card-heading">
            Topics covered
          </h2>
          <div className="tag-list stack-sm">
            {source.concepts.length ? (
              source.concepts.map((concept) => (
                <a className="tag" key={concept.slug} href={sitePath(`/concepts/${concept.slug}`)}>
                  {concept.label}
                </a>
              ))
            ) : (
              <div className="muted">No specific topic links extracted for this source yet.</div>
            )}
          </div>
        </section>

        {source.assertions.length ? <AssertionList items={source.assertions} showSubject /> : null}
      </div>
    </Layout>
  );
}
