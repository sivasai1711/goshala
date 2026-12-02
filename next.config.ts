import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/premium_photo-**",
      },
    ],
  },
  poweredByHeader: false,
  // Type checking is enforced by `npm run prebuild` (and `npm run typecheck`).
  // Skipping the duplicate in-build checker keeps builds usable in restricted
  // environments where Next's internal piped worker process is blocked.
  typescript: {
    ignoreBuildErrors: true,
  },
  // Keep Next's page-generation workers in-process threads. This is reliable
  // in restricted Windows environments where spawning piped child processes is
  // blocked, and keeps builds deterministic on small CI machines.
  experimental: {
    workerThreads: true,
    cpus: 1,
  },
};

export default nextConfig;