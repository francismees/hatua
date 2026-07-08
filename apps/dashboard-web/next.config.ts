import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@hatua/demo-data", "@hatua/shared-types"],
  async rewrites() {
    // The mobile apps ship as static Expo web builds in public/{parent,teacher}-app.
    return [
      { source: "/parent-app", destination: "/parent-app/index.html" },
      { source: "/teacher-app", destination: "/teacher-app/index.html" }
    ];
  }
};

export default nextConfig;
