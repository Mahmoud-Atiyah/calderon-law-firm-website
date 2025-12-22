import type { NextConfig } from "next";

import "./scripts/node-patches";

const nextConfig: NextConfig = {
  experimental: {
    // Use worker threads instead of separate Node processes to satisfy sandbox restrictions.
    workerThreads: true,
    // Run webpack compilers in-process to avoid spawning child workers (blocked in this environment).
    webpackBuildWorker: false,
  },
  turbopack: {
    root: __dirname,
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
