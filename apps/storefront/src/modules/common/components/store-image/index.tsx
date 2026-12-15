import Image, { type ImageProps } from "next/image"
import { getStoreImageSource, isBrandAsset } from "@lib/util/store-image-source"

export default function StoreImage({ src, alt, ...props }: ImageProps) {
  const source = typeof src === "string" ? getStoreImageSource(src) : src

  // Campaign crops are pre-sized WebP files. Re-encoding small photographs loses texture.
  const unoptimized = typeof source === "string" &&
    (source.startsWith("/velora/home/") || !isBrandAsset(source))

  return <Image {...props} src={source} alt={alt} unoptimized={unoptimized} />
}
