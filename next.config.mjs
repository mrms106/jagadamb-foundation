import { WIDTHS, makePhotos } from "./scripts/make-photos.mjs";

await makePhotos();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/photoLoader.js",
    imageSizes: WIDTHS.slice(0, 2),
    deviceSizes: WIDTHS.slice(2),
  },
  experimental: { inlineCss: true },
  reactCompiler: true,
};

export default nextConfig;
