import { HttpTypes } from "@medusajs/types"
import { isVariantInStock } from "./inventory"
import { STORE_NAME } from "./site"
import { getStoreImageSource } from "./store-image-source"
import {
  buildReturnPolicy,
  buildShippingDetails,
  getRegionPolicies,
} from "./store-policies"

const SCHEMA_IN_STOCK = "https://schema.org/InStock"
const SCHEMA_OUT_OF_STOCK = "https://schema.org/OutOfStock"

export const getPricedVariants = (product: HttpTypes.StoreProduct) =>
  (product.variants ?? []).filter(
    (variant) => variant.calculated_price?.calculated_amount != null
  )

export const buildProductStructuredData = ({
  product,
  region,
  countryCode,
  productUrl,
}: {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  productUrl: string
}) => {
  const currency = region.currency_code.toUpperCase()
  const images = (product.images ?? [])
    .map((image) => image.url)
    .filter(Boolean)
  if (!images.length && product.thumbnail) {
    images.push(product.thumbnail)
  }
  const absoluteImage = (source: string) => new URL(getStoreImageSource(source), productUrl).href
  const imageUrls = images.map(absoluteImage)
  const description = product.description || product.title
  const brand = { "@type": "Brand", name: STORE_NAME }
  const policies = getRegionPolicies(region)
  const optionTitles = new Map(
    (product.options ?? []).map((option) => [option.id, option.title])
  )

  const buildOffer = (variant: HttpTypes.StoreProductVariant, url: string) => ({
    "@type": "Offer",
    url,
    sku: variant.sku || undefined,
    price: variant.calculated_price!.calculated_amount!.toFixed(2),
    priceCurrency: currency,
    availability: isVariantInStock(variant)
      ? SCHEMA_IN_STOCK
      : SCHEMA_OUT_OF_STOCK,
    itemCondition: "https://schema.org/NewCondition",
    ...(policies
      ? {
          shippingDetails: buildShippingDetails(policies, countryCode, currency),
          hasMerchantReturnPolicy: buildReturnPolicy(policies, countryCode),
        }
      : {}),
  })

  const variants = getPricedVariants(product)

  if (variants.length <= 1) {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description,
      image: imageUrls,
      brand,
      sku: variants[0]?.sku || undefined,
      url: productUrl,
      offers: variants[0] ? buildOffer(variants[0], productUrl) : undefined,
    }
  }

  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.title,
    description,
    image: imageUrls,
    brand,
    url: productUrl,
    productGroupID: product.id,
    variesBy: (product.options ?? []).flatMap(({ title }) => {
      const property = title?.trim().toLowerCase()
      const attribute = property === "colour" ? "color" : property
      return attribute && ["color", "size", "material", "pattern"].includes(attribute)
        ? [`https://schema.org/${attribute}`]
        : []
    }),
    hasVariant: variants.map((variant) => {
      const variantUrl = `${productUrl}?v_id=${variant.id}`
      return {
        "@type": "Product",
        name: `${product.title} - ${variant.title}`,
        sku: variant.sku || undefined,
        image: variant.images?.[0]?.url ? absoluteImage(variant.images[0].url) : imageUrls[0],
        additionalProperty: (variant.options ?? []).map((value) => ({
          "@type": "PropertyValue",
          name: optionTitles.get(value.option_id ?? ""),
          value: value.value,
        })),
        ...Object.fromEntries((variant.options ?? []).flatMap((value) => {
          const property = optionTitles.get(value.option_id ?? "")?.trim().toLowerCase()
          const attribute = property === "colour" ? "color" : property
          return attribute && ["color", "size", "material", "pattern"].includes(attribute)
            ? [[attribute, value.value]]
            : []
        })),
        offers: buildOffer(variant, variantUrl),
      }
    }),
  }
}

/** Serializes JSON-LD for a `<script>` tag without allowing `</script>` breakouts. */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c")
