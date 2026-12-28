// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // ALTERAÇÃO (migração next/image): libera rotas locais com query string
    // (/api/media?pathname=...) e pastas estáticas locais sem alargar remotePatterns.
    localPatterns: [
      {
        pathname: "/api/media",
      },
      {
        pathname: "/home/**",
      },
      {
        pathname: "/logos/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
