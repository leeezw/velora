"use client"

import { useSearchParams } from "next/navigation"
import type { HttpTypes } from "@medusajs/types"
import PaymentButton from "../payment-button"

export default function Review({ cart }: { cart: HttpTypes.StoreCart }) {
  const step = useSearchParams().get("step")
  const giftCards = (cart as HttpTypes.StoreCart & { gift_cards?: unknown[] }).gift_cards
  const paidByGiftCard = !!giftCards?.length && cart.total === 0

  if (step !== "review" || !cart.shipping_address?.address_1 ||
    !cart.shipping_methods?.length || (!cart.payment_collection && !paidByGiftCard)) {
    return null
  }

  return (
    <div className="velora-checkout-review">
      <PaymentButton cart={cart} data-testid="submit-order-button" />
    </div>
  )
}
