import { existsSync, readFileSync } from "node:fs";

const release = new URL("./public/version.json", import.meta.url);
const buildDate = existsSync(release) ? JSON.parse(readFileSync(release, "utf8")).version : new Date().toISOString();
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export estático: se publica como web estática (Cloudflare Pages) sin servidor.
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    // Fecha del build: el HTML estático se genera con ella y la app la actualiza al abrirse.
    NEXT_PUBLIC_BUILD_DATE: buildDate,
  },
};

export default nextConfig;
