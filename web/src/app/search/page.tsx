import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { searchCatalog } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = q ? await searchCatalog(q) : [];

  return (
    <Layout aside={<SearchBar initialQuery={q} />}>
      <div className="kicker">Search</div>
      <h1 className="title">Search the knowledge base</h1>
      <p className="muted">Pages, mapped concepts, and extracted source records.</p>
      <SearchBar initialQuery={q} />
      {q ? (
        <div className="list" style={{ marginTop: "1rem" }}>
          {results.length ? (
            results.map((result) => (
              <div className="card" key={`${result.type}-${result.slug}`}>
                <div className="kicker">{result.type}</div>
                <h3 className="title">
                  <a href={sitePath(result.href)}>{result.title}</a>
                </h3>
                {result.meta ? <div className="muted">{result.meta}</div> : null}
                {result.snippet ? <p>{result.snippet}</p> : null}
              </div>
            ))
          ) : (
            <div className="card">
              <div className="muted">No matches found for “{q}”.</div>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ marginTop: "1rem" }}>
          <div className="muted">Enter a query to search pages, concepts, and source extractions.</div>
        </div>
      )}
    </Layout>
  );
}
