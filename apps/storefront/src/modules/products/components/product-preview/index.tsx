import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({ product })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="velora-product group block"
      data-testid="product-link"
    >
      <div data-testid="product-wrapper">
        <div className="velora-product__image">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            alt={product.title}
            size="full"
            isFeatured={isFeatured}
            className="velora-product__thumbnail"
          />
          <span className="velora-product__action" aria-hidden="true">Discover ↗</span>
        </div>
        <div className="velora-product__details">
          <span className="velora-product__name" data-testid="product-title">
            {product.title}
          </span>
          <span className="velora-product__price">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </span>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
