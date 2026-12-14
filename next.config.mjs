/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML site to ./out,
  // which can be hosted anywhere (Vercel, Netlify, GitHub Pages, any web server).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
