import { getSiteOrigin } from "@lib/util/site"
import type { MetadataRoute } from "next"

export default async function robots(): Promise<MetadataRoute.Robots> {
  if (process.env.VELORA_STOREFRONT_PUBLIC !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } }
  }

  const origin = await getSiteOrigin()

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/buy/", "/ucp/"],
    },
    sitemap: `${origin}/sitemap.xml`,
  }
}
