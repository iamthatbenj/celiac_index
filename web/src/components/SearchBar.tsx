import { sitePath } from "@/lib/sitePath";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  return (
    <form
      action={sitePath("/search")}
      method="get"
      className="card search-card"
      role="search"
      aria-label="Catalog search"
    >
      <label htmlFor="site-search-input" className="field-label">
        Search guides, topics, and published studies
      </label>
      <div className="search-row">
        <input
          id="site-search-input"
          name="q"
          type="search"
          defaultValue={initialQuery}
          placeholder="Search symptoms, tests, diet, studies..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </div>
    </form>
  );
}
