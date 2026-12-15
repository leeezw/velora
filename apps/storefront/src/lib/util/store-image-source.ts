export const isBrandAsset = (path: string) => /^\/velora\/[a-z0-9/-]+\.webp$/.test(path)

export function getStoreImageSource(source: string) {
  if (!source.startsWith("http://localhost:8000/velora/") &&
      !source.startsWith("http://127.0.0.1:8000/velora/")) {
    return source
  }

  // The Medusa development seed uses absolute URLs for the Admin UI.
  const path = new URL(source).pathname
  return isBrandAsset(path) ? path : source
}
