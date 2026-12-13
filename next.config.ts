import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = "/Gowri-Shankar-portofolio-";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        trailingSlash: true,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? repoBasePath : "",
    NEXT_PUBLIC_STATIC_EXPORT: isGithubPages ? "true" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
