/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
       'slide-images-aura.s3.ap-south-1.amazonaws.com',
      "images.unsplash.com",
      "your-other-allowed-domains.com", // replace with your actual domains
      "cdn.jsdelivr.net",
    ],
  },
};

module.exports = nextConfig;