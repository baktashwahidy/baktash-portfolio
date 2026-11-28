import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      { source: "/imkon/shop", destination: "/shop", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "baktashwahidy.com" }],
        destination: "https://www.baktashwahidy.com/:path*",
        permanent: true,
      },
    ];
  },
  images: { formats: ["image/avif", "image/webp"] },
};
export default config;
