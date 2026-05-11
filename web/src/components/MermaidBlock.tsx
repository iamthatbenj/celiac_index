"use client";

import { useEffect, useId, useState } from "react";
import mermaid from "mermaid";

let initialized = false;

export function MermaidBlock({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "-");
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      if (!initialized) {
        mermaid.initialize({ startOnLoad: false, securityLevel: "loose", theme: "neutral" });
        initialized = true;
      }

      try {
        const { svg } = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(svg);
      } catch {
        if (!cancelled) setSvg("");
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  if (!svg) {
    return (
      <pre>
        <code>{chart}</code>
      </pre>
    );
  }

  return <div className="mermaid-block" dangerouslySetInnerHTML={{ __html: svg }} />;
}
