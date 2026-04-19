/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  env: {
    NEXT_PUBLIC_CORPORATE_API_URL: process.env.NEXT_PUBLIC_CORPORATE_API_URL,
    NEXT_PUBLIC_MVP_API_URL: process.env.NEXT_PUBLIC_MVP_API_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
};
module.exports = nextConfig;
