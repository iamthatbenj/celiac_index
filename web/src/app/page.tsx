import Link from "next/link";
import { Layout } from "@/components/Layout";
import { SearchBar } from "@/components/SearchBar";
import { SourceCard } from "@/components/SourceCard";

export default function HomePage() {
  return (
    <Layout
      aside={
        <>
          <SearchBar />
          <SourceCard title="Graph-backed UI scaffold" description="Next step: wire these screens to Fuseki queries and wiki content." />
        </>
      }
    >
      <div className="kicker">Home</div>
      <h1 className="title">Celiac Knowledge Explorer</h1>
      <p>A hybrid UI scaffold for readable wiki content, graph context, and source provenance.</p>
      <div className="list">
        <Link href="/pages/overview">Open overview page</Link>
        <Link href="/pages/glutenases">Open glutenases page</Link>
        <Link href="/concepts/latiglutenase">Open latiglutenase concept</Link>
        <Link href="/sources/paper-glutenase-alv003-attenuates-gluten-induced-mucosal-injury">Open source detail</Link>
      </div>
    </Layout>
  );
}
