"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "celiac-index-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const next = saved === "dark" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
      <span className="theme-toggle-label">{theme === "light" ? "Light" : "Play mode"}</span>
      <span className="theme-toggle-pill" aria-hidden="true">
        <span className="theme-toggle-knob">{theme === "light" ? "☀️" : "🎨"}</span>
      </span>
    </button>
  );
}
