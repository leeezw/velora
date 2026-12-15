import type { HttpTypes } from "@medusajs/types"
import Link from "@modules/common/components/localized-client-link"
import EmptyCartMessage from "../components/empty-cart-message"
import ItemsTemplate from "./items"
import Summary from "./summary"

export default function CartTemplate({ cart, customer }: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) {
  return (
    <div className="velora-commerce">
      <div className="velora-container velora-purchase" data-testid="cart-container">
        <h1 className="velora-purchase-title">Your Shopping Bag</h1>
        {cart?.items?.length ? (
          <div className="velora-purchase-grid velora-bag-grid">
            <section aria-label="Items in your bag">
              <ItemsTemplate cart={cart} />
              {!customer && (
                <p className="velora-bag-account">Already have an account? <Link href="/account">Sign in</Link></p>
              )}
              <Link href="/store" className="velora-text-link">Continue shopping</Link>
            </section>
            <Summary cart={cart} />
          </div>
        ) : <EmptyCartMessage />}
      </div>
    </div>
  )
}
