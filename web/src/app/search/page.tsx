import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { searchCatalog } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export const metadata: Metadata = {
  title: "Search",
};

const typeLabel: Record<string, string> = {
  page: "Guide",
  research: "Active research",
  concept: "Topic",
  source: "Research paper",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const trimmedQuery = q.trim();
  const results = trimmedQuery ? await searchCatalog(trimmedQuery) : [];

  return (
    <Layout hideTopbarSearch>
      <div className="reference-shell">
        <a className="tag back-link" href={sitePath("/")}>
          ← Home
        </a>
        <h1 className="page-title">Search Celiac Index</h1>
        <p className="muted">Search full guide text, medical terms, everyday aliases, and research papers.</p>
        <SearchBar initialQuery={trimmedQuery} />
        {trimmedQuery ? (
          <section className="stack-lg" aria-labelledby="search-results-heading">
            <h2 id="search-results-heading" className="section-subheading">
              {results.length
                ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${trimmedQuery}”`
                : `No matches for “${trimmedQuery}”`}
            </h2>
            {results.length ? (
              <div className="list">
                {results.map((result) => (
                  <article className="card" key={`${result.type}-${result.slug}`}>
                    <h3 className="card-heading">
                      <a href={sitePath(result.href)}>{result.title}</a>
                    </h3>
                    <div className="muted small-meta stack-xs">
                      {[typeLabel[result.type] ?? result.type, result.meta].filter(Boolean).join(" · ")}
                    </div>
                    {result.snippet ? <p>{result.snippet}</p> : null}
                  </article>
                ))}
              </div>
            ) : (
              <div className="card">
                <p className="muted">
                  Try a broader word like “oats”, “biopsy”, “anemia”, “cross-contact”, or “gluten”.
                </p>
              </div>
            )}
          </section>
        ) : (
          <section className="card stack-lg" aria-labelledby="suggested-searches-heading">
            <h2 id="suggested-searches-heading" className="card-heading">
              Popular starting searches
            </h2>
            <div className="tag-list stack-sm">
              {["symptoms", "TTG IgA", "oats", "cross-contact", "bone health", "anemia", "glutenases"].map((term) => (
                <a className="tag" key={term} href={sitePath(`/search?q=${encodeURIComponent(term)}`)}>
                  {term}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
