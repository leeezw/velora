import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!products?.length) {
    return null
  }

  return (
    <section className="velora-product-rail content-container" aria-label={collection.title}>
      <div className="velora-section-heading">
        <div>
          <span className="velora-eyebrow">CURATED FOR YOU</span>
          <h2>{collection.title}</h2>
        </div>
        <LocalizedClientLink href={`/collections/${collection.handle}`} className="velora-text-link">
          Shop the edit <span aria-hidden="true">↗</span>
        </LocalizedClientLink>
      </div>
      <ul className="velora-product-grid">
        {products.slice(0, 8).map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </section>
  )
}
