/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "images.unsplash.com",
      "your-other-allowed-domains.com", // replace with your actual domains
      "cdn.jsdelivr.net",
    ],
  },
};

module.exports = nextConfig;