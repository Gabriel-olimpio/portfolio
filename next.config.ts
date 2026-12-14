import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/resumo", destination: "/sobre", permanent: true }];
  },
};

export default config;
