/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — `next build` emits a deployable ./out folder.
  output: "export",
  trailingSlash: true,
  images: {
    // No image optimisation server exists in a static export.
    unoptimized: true,
  },
};

export default nextConfig;
