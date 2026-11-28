"use client";

import { useEffect, useId, useState } from "react";

function getActiveTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function readToken(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = window.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function getMermaidThemeVariables(theme: "light" | "dark") {
  const isDark = theme === "dark";
  const cardBg = readToken("--card-bg", isDark ? "#1e243d" : "#fffdf9");
  const text = readToken("--text", isDark ? "#f4f1ea" : "#1d2433");
  const link = readToken("--link", isDark ? "#5eead4" : "#0d6b66");
  const accentWarm = readToken("--accent-warm", isDark ? "#fbbf24" : "#b45309");
  const accentWarmSoft = readToken("--accent-warm-soft", isDark ? "#2e291d" : "#fef3dc");
  const graphNode = readToken("--graph-node", isDark ? "#243356" : "#e6f5f2");
  const sidebarBg = readToken("--sidebar-bg", isDark ? "#181d32" : "#f4ede1");
  const controlBorder = readToken("--control-border", isDark ? "#68759e" : "#8b7f6e");
  const muted = readToken("--muted", isDark ? "#b8bfd4" : "#525b6e");

  return {
    background: cardBg,
    primaryColor: graphNode,
    primaryTextColor: text,
    primaryBorderColor: link,
    secondaryColor: accentWarmSoft,
    secondaryTextColor: text,
    secondaryBorderColor: accentWarm,
    tertiaryColor: sidebarBg,
    tertiaryTextColor: text,
    lineColor: muted,
    textColor: text,
    mainBkg: graphNode,
    nodeBorder: link,
    clusterBkg: sidebarBg,
    clusterBorder: controlBorder,
    edgeLabelBackground: cardBg,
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
