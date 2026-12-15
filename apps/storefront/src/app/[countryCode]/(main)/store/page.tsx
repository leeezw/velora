import { Metadata } from "next"
import { notFound } from "next/navigation"

import { listCatalogCategories } from "@lib/data/categories"
import { getSiteOrigin } from "@lib/util/site"
import { getRegion } from "@lib/data/regions"
import StoreTemplate from "@modules/store/templates"

export async function generateMetadata({ params }: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const [{ countryCode }, origin] = await Promise.all([params, getSiteOrigin()])

  return {
    title: "All Jewelry | VELORA",
    description: "Explore VELORA earrings, necklaces, rings and bracelets for everyday wear.",
    alternates: { canonical: `${origin}/${countryCode}/store` },
  }
}

export default async function StorePage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const [region, categories] = await Promise.all([
    getRegion(countryCode),
    listCatalogCategories(),
  ])

  if (!region) {
    notFound()
  }

  return <StoreTemplate currencyCode={region.currency_code} categories={categories} />
}
