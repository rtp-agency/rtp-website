/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      { source: "/impressum", destination: "/en/impressum", permanent: true },
      { source: "/privacy", destination: "/en/privacy", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/logos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/work/:path*.(jpg|png|webp)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
