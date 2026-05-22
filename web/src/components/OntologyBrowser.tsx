"use client";

import { useMemo, useState } from "react";
import { sitePath } from "@/lib/sitePath";

type ConceptRef = { slug: string; label: string };
type PageRef = { slug: string; title: string };

type Cluster = {
  slug: string;
  label: string;
  definition?: string;
  href: string;
  concepts: ConceptRef[];
};

type ConceptDetail = {
  slug: string;
  label: string;
  definition?: string;
  broader: ConceptRef[];
  narrower: ConceptRef[];
  pages: PageRef[];
  relatedConcepts: ConceptRef[];
};

export function OntologyBrowser({
  clusters,
  conceptDetails,
}: {
  clusters: Cluster[];
  conceptDetails: Record<string, ConceptDetail>;
}) {
  const [selectedCluster, setSelectedCluster] = useState(clusters[0]?.slug ?? "");
  const selectedClusterData = clusters.find((cluster) => cluster.slug === selectedCluster) ?? clusters[0];
  const [selectedConcept, setSelectedConcept] = useState(selectedClusterData?.concepts[0]?.slug ?? "");

  const concepts = selectedClusterData?.concepts ?? [];
  const selectedConceptData = conceptDetails[selectedConcept] ?? conceptDetails[concepts[0]?.slug ?? ""];

  const visibleConcepts = useMemo(() => {
    if (!selectedClusterData) return [] as ConceptRef[];
    return selectedClusterData.concepts;
  }, [selectedClusterData]);

  function chooseCluster(slug: string) {
    setSelectedCluster(slug);
    const next = clusters.find((cluster) => cluster.slug === slug);
    setSelectedConcept(next?.concepts[0]?.slug ?? "");
  }

  return (
    <div className="ontology-browser card">
      <div className="kicker">Reference view</div>
      <h2 className="title">Ontology browser</h2>
      <p className="muted">A columnar reference for how the ontology is organized, without graph-style layout.</p>

      <div className="ontology-columns">
        <section className="ontology-column">
          <div className="kicker">1. Top clusters</div>
          <div className="list">
            {clusters.map((cluster) => (
              <button
                type="button"
                key={cluster.slug}
                className={`ontology-item ${cluster.slug === selectedCluster ? "active" : ""}`}
                onClick={() => chooseCluster(cluster.slug)}
              >
                <strong>{cluster.label}</strong>
                {cluster.definition ? <span className="muted">{cluster.definition}</span> : null}
              </button>
            ))}
          </div>
        </section>

        <section className="ontology-column">
          <div className="kicker">2. Concepts in cluster</div>
          <div className="list">
            {visibleConcepts.map((concept) => (
              <button
                type="button"
                key={concept.slug}
                className={`ontology-item ${concept.slug === selectedConcept ? "active" : ""}`}
                onClick={() => setSelectedConcept(concept.slug)}
              >
                <strong>{concept.label}</strong>
              </button>
            ))}
          </div>
        </section>

        <section className="ontology-column">
          <div className="kicker">3. Structure around focus</div>
          {selectedConceptData ? (
            <div className="list">
              <div className="ontology-panel">
                <h3 className="title">{selectedConceptData.label}</h3>
                {selectedConceptData.definition ? <p className="muted">{selectedConceptData.definition}</p> : null}
                <a href={sitePath(`/concepts/${selectedConceptData.slug}`)}>Open concept page</a>
              </div>

              {selectedConceptData.broader.length ? (
                <div className="ontology-panel">
                  <div className="kicker">Broader</div>
                  <div className="tag-list">
                    {selectedConceptData.broader.map((item) => (
                      <button type="button" key={item.slug} className="tag ontology-tag-button" onClick={() => setSelectedConcept(item.slug)}>{item.label}</button>
                    ))}
                  </div>
                </div>
              ) : null}

              {selectedConceptData.narrower.length ? (
                <div className="ontology-panel">
                  <div className="kicker">Narrower</div>
                  <div className="tag-list">
                    {selectedConceptData.narrower.map((item) => (
                      <button type="button" key={item.slug} className="tag ontology-tag-button" onClick={() => setSelectedConcept(item.slug)}>{item.label}</button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="muted">Select a concept.</div>
          )}
        </section>

        <section className="ontology-column">
          <div className="kicker">4. Wiki landing points</div>
          {selectedConceptData ? (
            <div className="list">
              <div className="ontology-panel">
                <div className="kicker">Mapped pages</div>
                <div className="list">
                  {selectedConceptData.pages.length ? selectedConceptData.pages.map((page) => (
                    <a key={page.slug} href={sitePath(`/pages/${page.slug}`)}>{page.title}</a>
                  )) : <div className="muted">No direct mapped pages yet.</div>}
                </div>
              </div>

              {selectedConceptData.relatedConcepts.length ? (
                <div className="ontology-panel">
                  <div className="kicker">Related mapped concepts</div>
                  <div className="tag-list">
                    {selectedConceptData.relatedConcepts.map((item) => (
                      <button type="button" key={item.slug} className="tag ontology-tag-button" onClick={() => setSelectedConcept(item.slug)}>{item.label}</button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
