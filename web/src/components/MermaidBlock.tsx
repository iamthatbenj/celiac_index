"use client";

import { useEffect, useId, useState } from "react";

function getActiveTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getMermaidThemeVariables(theme: "light" | "dark") {
  if (theme === "dark") {
    return {
      background: "#1e243d",
      primaryColor: "#25314f",
      primaryTextColor: "#f4f1ea",
      primaryBorderColor: "#5eead4",
      secondaryColor: "#2b2a46",
      secondaryTextColor: "#f4f1ea",
      secondaryBorderColor: "#fbbf24",
      tertiaryColor: "#1d2a3d",
      tertiaryTextColor: "#f4f1ea",
      lineColor: "#8fa2c9",
      textColor: "#f4f1ea",
      mainBkg: "#25314f",
      nodeBorder: "#5eead4",
      clusterBkg: "#181d32",
      clusterBorder: "#647099",
      edgeLabelBackground: "#1e243d",
    };
  }
  return {
    background: "#fffdf9",
    primaryColor: "#e6f5f2",
    primaryTextColor: "#1d2433",
    primaryBorderColor: "#0d6b66",
    secondaryColor: "#fdf2dc",
    secondaryTextColor: "#1d2433",
    secondaryBorderColor: "#b45309",
    tertiaryColor: "#f4ede1",
    tertiaryTextColor: "#1d2433",
    lineColor: "#525b6e",
    textColor: "#1d2433",
    mainBkg: "#e6f5f2",
    nodeBorder: "#0d6b66",
    clusterBkg: "#f7f1e7",
    clusterBorder: "#8b7f6e",
    edgeLabelBackground: "#fffdf9",
  };
}

export function MermaidBlock({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "-");
  const [svg, setSvg] = useState<string>("");
  const [failed, setFailed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(getActiveTheme());
    const observer = new MutationObserver(() => {
      setTheme(getActiveTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const { default: mermaid } = await import("mermaid");
        if (cancelled) return;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: getMermaidThemeVariables(theme),
        });

        const { svg: rendered } = await mermaid.render(`mermaid-${id}-${theme}`, chart);
        if (!cancelled) {
          setFailed(false);
          setSvg(rendered);
        }
      } catch {
        if (!cancelled) {
          setFailed(true);
          setSvg("");
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, id, theme]);

  if (failed) {
    return (
      <pre>
        <code>{chart}</code>
      </pre>
    );
  }

  if (!svg) {
    return (
      <div className="mermaid-block mermaid-loading" role="status" aria-live="polite">
        <span className="muted small-meta">Loading diagram…</span>
      </div>
    );
  }

  return <div className="mermaid-block" dangerouslySetInnerHTML={{ __html: svg }} />;
}
