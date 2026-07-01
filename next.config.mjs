/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Static export: no server, deploy the `out/` folder anywhere (Vercel, Netlify,
  // Cloudflare Pages, S3, GitHub Pages).
};

export default nextConfig;
