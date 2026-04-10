/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
  allowedDevOrigins: ['172.20.10.2'],
};

module.exports = nextConfig;
