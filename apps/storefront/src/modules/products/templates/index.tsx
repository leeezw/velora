import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <div className="velora-commerce">
      <div className="velora-container velora-detail" data-testid="product-container">
        <div className="velora-detail-gallery">
          <VariantImageGallery product={product} />
        </div>
        <div className="velora-detail-info">
          <ProductInfo product={product} />
          <ProductActions product={product} region={region} />
          <ProductTabs product={product} />
        </div>
      </div>
      <div
        className="velora-container velora-related"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonProductGrid numberOfProducts={4} square />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </div>
  )
}

export default ProductTemplate
