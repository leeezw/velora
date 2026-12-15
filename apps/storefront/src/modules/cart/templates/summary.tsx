import type { HttpTypes } from "@medusajs/types"
import { getCheckoutStep } from "@lib/util/checkout-step"
import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import Link from "@modules/common/components/localized-client-link"

export default function Summary({ cart }: { cart: HttpTypes.StoreCart }) {
  return (
    <aside className="velora-purchase-summary" aria-labelledby="bag-summary">
      <h2 id="bag-summary">Order Summary</h2>
      <CartTotals totals={cart} shippingPending={!cart.shipping_methods?.length} estimated />
      <Link href={`/checkout?step=${getCheckoutStep(cart)}`} className="velora-purchase-cta" data-testid="checkout-button">
        Checkout <span aria-hidden="true">→</span>
      </Link>
      <DiscountCode cart={cart} />
      <p className="velora-purchase-note">Payment and carrier integrations are pending.</p>
    </aside>
  )
}
