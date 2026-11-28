import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  typedRoutes: true,
  basePath,
  outputFileTracingIncludes: {
    "/*": ["../wiki/**/*", "../extractions/**/*", "../graph/graph-data.json", "../graph/queries/**/*", "../app/page-concept-map.json"],
  },
  async redirects() {
    return [
      {
        source: "/pages/iron-deficiency-anaemia",
        destination: "/pages/iron-deficiency-anemia",
        permanent: true,
      },
      {
        source: "/concepts/iron-deficiency-anaemia",
        destination: "/concepts/iron-deficiency-anemia",
        permanent: true,
      },
      {
        source: "/pages/research",
        destination: "/research",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
