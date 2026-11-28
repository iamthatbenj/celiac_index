import { Layout } from "@/components/Layout";
import { sitePath } from "@/lib/sitePath";

export default function NotFound() {
  return (
    <Layout>
      <div className="home-shell">
        <h1 className="home-title">Page not found</h1>
        <p className="lead">
          We couldn’t find that guide, topic, or study in Celiac Index. It may have moved, or the address might have a typo.
        </p>
        <div className="home-actions">
          <a className="button-primary" href={sitePath("/")}>
            Go to Celiac Index home
          </a>
          <a className="button-secondary" href={sitePath("/search")}>
            Search the guide
          </a>
        </div>
      </div>
    </Layout>
  );
}
