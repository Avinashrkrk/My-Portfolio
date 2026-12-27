import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/work",
        destination: "/#experience",
        permanent: false,
      },
      {
        source: "/about",
        destination: "/#research-awards",
        permanent: false,
      },
      {
        source: "/pipeline",
        destination: "/#home",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
