import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Celiac Index — Plain-Language Guide to Celiac Disease",
    template: "%s — Celiac Index",
  },
  description:
    "An approachable, research-backed guide to celiac disease — from plain-language basics to diagnosis, daily life, and emerging therapies.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
