import type { HttpTypes } from "@medusajs/types"
import ItemsTemplate from "@modules/cart/templates/items"
import DiscountCode from "@modules/checkout/components/discount-code"
import Review from "@modules/checkout/components/review"
import CartTotals from "@modules/common/components/cart-totals"

export default function CheckoutSummary({ cart }: { cart: HttpTypes.StoreCart }) {
  return (
    <aside className="velora-purchase-summary" aria-labelledby="checkout-summary">
      <h2 id="checkout-summary">Order Summary</h2>
      <ItemsTemplate cart={cart} preview />
      <DiscountCode cart={cart} />
      <CartTotals totals={cart} shippingPending={!cart.shipping_methods?.length} />
      <Review cart={cart} />
    </aside>
  )
}
