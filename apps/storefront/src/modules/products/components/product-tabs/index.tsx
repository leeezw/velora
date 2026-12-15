import { HttpTypes } from "@medusajs/types"
import Link from "@modules/common/components/localized-client-link"

export default function ProductTabs({ product }: { product: HttpTypes.StoreProduct }) {
  const details = [
    ["Material", product.material],
    ["Country of origin", product.origin_country],
    ["Weight", product.weight ? `${product.weight} g` : null],
    ["Dimensions", product.length && product.width && product.height
      ? `${product.length} × ${product.width} × ${product.height}` : null],
  ].filter(([, value]) => value)

  return (
    <div className="velora-detail-tabs">
      <details>
        <summary>Details &amp; Materials</summary>
        {details.length ? (
          <dl>
            {details.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        ) : <p>Material and dimension specifications are pending for this sample.</p>}
      </details>
      <details>
        <summary>Shipping &amp; Returns</summary>
        <p>See our <Link href="/shipping">shipping information</Link> and <Link href="/returns">returns policy</Link>.</p>
      </details>
      <details>
        <summary>Jewelry Care</summary>
        <p>Store each piece separately in a soft pouch and wipe gently with a dry, soft cloth after wearing.</p>
      </details>
    </div>
  )
}
