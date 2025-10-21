/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'upload.wikimedia.org',
      'images.unsplash.com',
      'logos-world.net',
      'slide-images-aura.s3.ap-south-1.amazonaws.com', // Added AWS S3 bucket domain
    ],
  },
};

module.exports = nextConfig;