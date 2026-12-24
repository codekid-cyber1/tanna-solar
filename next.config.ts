import type { NextConfig } from "next";

// `EXPORT=1 npm run build` writes a plain static site to /out (any host, no server needed).
const isExport = process.env.EXPORT === "1";

const config: NextConfig = {
  ...(isExport ? { output: "export", assetPrefix: "./" } : {}),
  images: { unoptimized: true },
};

export default config;
