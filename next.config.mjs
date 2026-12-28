import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
// The live site is plain files on GitHub Pages. The editor (/keystatic) only runs on this computer.
const staticSite = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root },
  allowedDevOrigins: ["127.0.0.1"],
  ...(staticSite ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
