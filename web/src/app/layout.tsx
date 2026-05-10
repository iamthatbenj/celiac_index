import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Celiac Index",
  description: "Hybrid wiki and graph explorer for celiac disease knowledge.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
