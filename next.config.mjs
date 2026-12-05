/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server rendering is required for the database, API routes and admin panel (static export dropped).
  images: { unoptimized: true },
  experimental: { serverComponentsExternalPackages: ["postgres"] },
};
export default nextConfig;
