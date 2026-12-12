// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages (no server: no API routes, no runtime env).
  output: 'export',
  // Emit /download/index.html instead of /download.html so every URL resolves on GitHub Pages.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;