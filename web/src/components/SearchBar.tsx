export function SearchBar() {
  return (
    <div className="card">
      <div className="kicker">Search</div>
      <input
        type="text"
        placeholder="Search pages, concepts, sources..."
        style={{ width: "100%", padding: "0.75rem", border: "1px solid #d1d5db", borderRadius: 6 }}
      />
    </div>
  );
}
