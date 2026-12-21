import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The built-in MCP endpoint writes dev logs that can retrigger rebuilds in a loop. Not used here.
    mcpServer: false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 keeps the doctor portrait sharp.
    qualities: [75, 90],
  },
  async redirects() {
    // URLs of the previous website, kept so shared links and search results still land correctly.
    return [
      // The two listing pages were removed (their items are in the header menus), so their URLs go to the home page.
      { source: "/advanced-endoscopy", destination: "/", permanent: false },
      { source: "/conditions", destination: "/", permanent: false },
      { source: "/procedures", destination: "/", permanent: false },
      { source: "/appointment", destination: "/contact#appointment", permanent: true },
      { source: "/locations", destination: "/contact#locations", permanent: false },
      // EMR page slug, renamed so it no longer duplicates colonoscopy & polypectomy.
      { source: "/procedures/emr-polypectomy", destination: "/procedures/endoscopic-mucosal-resection", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
