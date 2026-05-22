import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  typedRoutes: true,
  basePath,
  outputFileTracingIncludes: {
    "/*": ["../wiki/**/*", "../extractions/**/*", "../graph/queries/**/*", "../app/page-concept-map.json"],
  },
};

export default nextConfig;
