export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/") || !BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) {
    return assetPath;
  }
  return `${BASE_PATH}${assetPath}`;
}
