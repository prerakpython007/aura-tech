/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'upload.wikimedia.org',
      'images.unsplash.com',
      'logos-world.net',
      'slide-images-aura.s3.ap-south-1.amazonaws.com', // Added AWS S3 bucket domain
      'store.storeimages.cdn-apple.com', // Apple products
      'i.dell.com', // Dell products
      'ssl-product-images.www8-hp.com', // HP products
      'p1-ofp.static.pub', // Lenovo products
      'p2-ofp.static.pub', // Lenovo products
      'dlcdnwebimgs.asus.com', // ASUS products
      'static-ecapac.acer.com', // Acer products
      'asset.msi.com', // MSI products
      'images.samsung.com', // Samsung products
      'ui-avatars.com', // Profile avatars
    ],
  },
};

module.exports = nextConfig;