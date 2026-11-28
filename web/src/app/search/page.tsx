import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { searchCatalog } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export const metadata: Metadata = {
  title: "Search",
};

const typeLabel: Record<string, string> = {
  page: "Article",
  concept: "Topic",
  source: "Research paper",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = q ? await searchCatalog(q) : [];

  return (
    <Layout>
      <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "0.85rem" }}>
        ← Home
      </a>
      <div className="kicker">Search</div>
      <h1 className="title">Search Celiac Index</h1>
      <p className="muted">Search full article text, medical terms, aliases, and research papers.</p>
      <SearchBar initialQuery={q} />
      {q ? (
        <div className="list" style={{ marginTop: "1rem" }}>
          {results.length ? (
            results.map((result) => (
              <div className="card" key={`${result.type}-${result.slug}`}>
                <div className="kicker">{typeLabel[result.type] ?? result.type}</div>
                <h3 className="title">
                  <a href={sitePath(result.href)}>{result.title}</a>
                </h3>
                {result.meta ? <div className="muted small-meta">{result.meta}</div> : null}
                {result.snippet ? <p>{result.snippet}</p> : null}
              </div>
            ))
          ) : (
            <div className="card">
              <div className="muted">No matches found for “{q}”. Try a broader term like “oats”, “biopsy”, “anemia”, or “gluten”.</div>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ marginTop: "1rem" }}>
          <div className="kicker">Try searching for</div>
          <div className="tag-list" style={{ marginTop: "0.45rem" }}>
            {["symptoms", "TTG IgA", "oats", "cross-contact", "bone health", "anemia", "glutenases"].map((term) => (
              <a className="tag" key={term} href={sitePath(`/search?q=${encodeURIComponent(term)}`)}>{term}</a>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
