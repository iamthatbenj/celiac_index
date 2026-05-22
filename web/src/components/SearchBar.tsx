import { sitePath } from "@/lib/sitePath";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  return (
    <form action={sitePath("/search")} method="get" className="card">
      <div className="kicker">Search</div>
      <input
        name="q"
        type="text"
        defaultValue={initialQuery}
        placeholder="Search pages, concepts, sources..."
        style={{ width: "100%", padding: "0.75rem", border: "1px solid #d1d5db", borderRadius: 6 }}
      />
    </form>
  );
}
