import type { HttpTypes } from "@medusajs/types"
import { getProductPrice } from "@lib/util/get-product-price"
import { getStoreImageSource } from "@lib/util/store-image-source"
import Image from "@modules/common/components/store-image"
import Link from "@modules/common/components/localized-client-link"
import { SavePiece } from "./home-controls"
import { Icon, type IconName } from "./icons"

// Only the local preview of the five original demo products has design-sample ratings.
const samples: Record<string, [string, number]> = {
  "curve-hoop-earrings": ["earrings", 328],
  "luna-coin-necklace": ["necklaces", 412],
  "twist-ring": ["rings", 276],
  "pave-hoop-earrings": ["pave", 189],
  "classic-bangle": ["bracelets", 203],
}
export const featuredHandles = Object.keys(samples)

function FeatureCard({ product, preview }: { product: HttpTypes.StoreProduct; preview: boolean }) {
  const { cheapestPrice } = getProductPrice({ product })
  const sample = samples[product.handle]
  const original = sample && product.thumbnail && getStoreImageSource(product.thumbnail) === `/velora/${sample[0]}.webp`
  // A merchant's replacement thumbnail always takes precedence over sample art.
  const image = original ? `/velora/home/${product.handle}.webp` : product.thumbnail
  return (
    <li>
      <Link href={`/products/${product.handle}`} className="velora-product">
        <div className="velora-photo">
          {image && <Image src={image} alt="" fill sizes="(max-width: 767px) 44vw, 18vw" />}
        </div>
        <h3>{product.title}</h3>
        {cheapestPrice && <p>{cheapestPrice.calculated_price}</p>}
        {preview && original && (
          <div className="v-sample-rating" title="Design preview only. These are sample ratings." aria-label="Sample rating for design preview" role="img">
            {[1, 2, 3, 4].map((i) => <Icon key={i} name="star" />)}
            <Icon name="halfStar" />
            <span>({sample[1]})</span>
          </div>
        )}
      </Link>
      <SavePiece id={product.id} name={product.title} />
    </li>
  )
}

export function Featured({ products, preview }: { products: HttpTypes.StoreProduct[]; preview: boolean }) {
  return (
    <section id="best-sellers" className="velora-featured" aria-labelledby="velora-featured">
      <div className="v-featured-title">
        <h2 id="velora-featured">Best Sellers</h2>
        <Link href="/store">View All <Icon name="arrow" /></Link>
      </div>
      {products.length ? (
        <ul className="velora-product-grid">
          {products.map((product) => <FeatureCard key={product.id} product={product} preview={preview} />)}
        </ul>
      ) : <p className="velora-empty">Featured pieces are currently unavailable.</p>}
    </section>
  )
}

type Benefit = [IconName, string, string, string]
const sampleBenefits: Benefit[] = [
  ["gem", "Premium Materials", "925 Silver & 18K Gold Plated", "/guide/care"],
  ["drop", "Everyday Ready", "Water-Resistant & Durable", "/guide/care"],
  ["box", "Free Shipping", "On Orders $75+", "/shipping"],
  ["returns", "Easy Returns", "Within 30 Days", "/returns"],
]
const publicBenefits: Benefit[] = [
  ["gem", "The Essentials", "Explore the collection", "/collections/essentials"],
  ["drop", "Jewelry Care", "Caring for your pieces", "/guide/care"],
  ["box", "Shipping", "Delivery information", "/shipping"],
  ["returns", "Returns", "Read our policy", "/returns"],
]

export function Benefits({ preview }: { preview: boolean }) {
  return (
    <ul className="v-benefits" aria-label={preview ? "Sample benefits for design preview" : "Customer services"}>
      {(preview ? sampleBenefits : publicBenefits).map(([icon, title, copy, href]) => (
        <li key={icon}>
          <Link href={href} title={preview ? "Design preview. Materials, shipping and return terms are not confirmed." : undefined}>
            <Icon name={icon} />
            <span><strong>{title}</strong>{copy}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
