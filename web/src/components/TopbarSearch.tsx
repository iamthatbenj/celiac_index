"use client";

import { useEffect, useRef } from "react";

export function TopbarSearch({ action }: { action: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const slashPendingRef = useRef(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable) {
        event.preventDefault();
        slashPendingRef.current = true;
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      if (event.key === "/" && slashPendingRef.current) {
        slashPendingRef.current = false;
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    const value = inputRef.current?.value.trim() ?? "";
    if (!value) {
      event.preventDefault();
      inputRef.current?.focus();
    }
  }

  return (
    <form
      action={action}
      method="get"
      className="topbar-search"
      role="search"
      aria-label="Site search"
      onSubmit={onSubmit}
    >
      <div className="topbar-search-field">
        <input
          ref={inputRef}
          name="q"
          type="search"
          placeholder="Search symptoms, tests, diet, studies..."
          aria-label="Search Celiac Index"
          className="search-input topbar-search-input"
        />
        <kbd className="search-shortcut-kbd" aria-hidden="true">
          /
        </kbd>
      </div>
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}
