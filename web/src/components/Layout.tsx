import Link from "next/link";

export function Layout({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="kicker">Celiac Index</div>
        <h2 className="title">Knowledge Explorer</h2>
        <div className="list">
          <Link href="/">Home</Link>
          <Link href="/pages/overview">Overview</Link>
          <Link href="/pages/mechanism">Mechanism</Link>
          <Link href="/pages/diagnosis">Diagnosis</Link>
          <Link href="/pages/management">Management</Link>
          <Link href="/pages/glutenases">Glutenases</Link>
          <Link href="/concepts/latiglutenase">Concept: latiglutenase</Link>
          <Link href="/sources/paper-glutenase-alv003-attenuates-gluten-induced-mucosal-injury">Source: ALV003 trial</Link>
        </div>
      </nav>
      <main className="main">{children}</main>
      <aside className="aside">{aside}</aside>
    </div>
  );
}
