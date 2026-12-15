import Link from "@modules/common/components/localized-client-link"

export default function EmptyCartMessage() {
  return (
    <section className="velora-empty-bag" data-testid="empty-cart-message">
      <h2>Your bag is empty.</h2>
      <Link href="/store" className="velora-purchase-cta">Explore jewelry <span aria-hidden="true">→</span></Link>
    </section>
  )
}
