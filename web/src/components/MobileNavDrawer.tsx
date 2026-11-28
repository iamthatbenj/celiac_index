"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export type ResolvedNavSection = {
  title: string;
  links: Array<{ href: string; label: string }>;
};

export function MobileNavDrawer({
  homeHref,
  sections,
}: {
  homeHref: string;
  sections: ResolvedNavSection[];
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";

  function isActive(href: string) {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    return normalizedPath === normalizedHref;
  }

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !drawerRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !drawerRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeDrawer(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu-button"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
        <span>Menu</span>
      </button>

      {open ? (
        <div className="mobile-drawer-layer">
          <div
            className="mobile-drawer-backdrop"
            aria-hidden="true"
            onClick={() => closeDrawer(true)}
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="mobile-drawer-header">
              <a
                className="mobile-drawer-brand"
                href={homeHref}
                onClick={() => closeDrawer(false)}
              >
                Celiac Index
              </a>
              <button
                ref={closeRef}
                type="button"
                className="mobile-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => closeDrawer(true)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4L14 14M14 4L4 14"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {sections.map((section) => (
                <div key={section.title} className="mobile-drawer-section">
                  <div className="sidebar-nav-heading mobile-drawer-heading">{section.title}</div>
                  <div className="mobile-drawer-links">
                    {section.links.map((link) => {
                      const active = isActive(link.href);
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          className={active ? "mobile-drawer-link nav-link-active" : "mobile-drawer-link"}
                          aria-current={active ? "page" : undefined}
                          onClick={() => closeDrawer(false)}
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
