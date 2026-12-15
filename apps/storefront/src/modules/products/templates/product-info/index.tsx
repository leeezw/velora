import { HttpTypes } from "@medusajs/types"
import Link from "@modules/common/components/localized-client-link"

export default function ProductInfo({ product }: { product: HttpTypes.StoreProduct }) {
  return (
    <div id="product-info">
      {product.collection && (
        <Link href={`/collections/${product.collection.handle}`} className="velora-eyebrow">
          {product.collection.title}
        </Link>
      )}
      <h1 data-testid="product-title">{product.title}</h1>
    </div>
  )
}
