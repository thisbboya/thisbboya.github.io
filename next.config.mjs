import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root },
  // Keystatic's GitHub sign-in runs the local editor on 127.0.0.1
  allowedDevOrigins: ["127.0.0.1"],
  // Server-rendered pages (like the editor) read the content files at request time.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
};

export default nextConfig;
