"use client";

import { usePathname } from "next/navigation";
import type { ResolvedNavSection } from "@/components/MobileNavDrawer";

export function SidebarNav({ sections }: { sections: ResolvedNavSection[] }) {
  const pathname = usePathname() || "/";

  function isActive(href: string) {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    return normalizedPath === normalizedHref;
  }

  return (
    <div className="sidebar-nav-sections">
      {sections.map((section) => (
        <div key={section.title} className="sidebar-nav-section">
          <div className="sidebar-nav-heading">{section.title}</div>
          <div className="nav-group">
            {section.links.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={active ? "nav-link nav-link-active" : "nav-link"}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
