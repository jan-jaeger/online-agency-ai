/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Porträt und Projektbilder automatisch als AVIF/WebP ausliefern
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
