import type { HttpTypes } from "@medusajs/types"
import { isManual } from "@lib/constants"
import CartTotals from "@modules/common/components/cart-totals"
import Link from "@modules/common/components/localized-client-link"
import Items from "@modules/order/components/items"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"

export default function OrderCompletedTemplate({ order }: { order: HttpTypes.StoreOrder }) {
  const isPreview = process.env.VELORA_STOREFRONT_PUBLIC !== "true"
  const isTest = order.payment_collections?.some((collection) =>
    collection.payments?.some((payment) => isManual(payment.provider_id))
  )

  return (
    <div className="velora-commerce velora-receipt" data-testid="order-complete-container">
      <header>
        <Link href="/" className="velora-wordmark">VELORA</Link>
      </header>
      <div className="velora-receipt-content">
        <h1 className="velora-purchase-title">Thank you for your order.</h1>
        <p className="velora-receipt-number">Order <span data-testid="order-id">#{order.display_id}</span></p>
        {(isTest || isPreview) && (
          <p className="velora-receipt-note" data-testid="test-order-notice">
            Test order confirmed. No payment was collected. Shipping and confirmation emails are pending integration.
          </p>
        )}
        <Link href="/store" className="velora-purchase-cta">Continue Shopping <span aria-hidden="true">→</span></Link>
        <details className="velora-receipt-details">
          <summary>View order details</summary>
          <p>Contact email <span data-testid="order-email">{order.email}</span></p>
          <Items order={order} />
          <CartTotals totals={order} />
          <ShippingDetails order={order} />
          {isTest || isPreview ? (
            <p>Payment method <span data-testid="payment-method">Development test payment</span></p>
          ) : <PaymentDetails order={order} />}
        </details>
      </div>
    </div>
  )
}
