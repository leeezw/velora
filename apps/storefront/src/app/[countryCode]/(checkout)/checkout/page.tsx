import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { redirect } from "next/navigation"
import { getCheckoutStep } from "@lib/util/checkout-step"
import Link from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Checkout | VELORA",
  robots: { index: false, follow: false },
}

export default async function Checkout({ params, searchParams }: {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ step?: string }>
}) {
  const [{ countryCode }, { step }] = await Promise.all([params, searchParams])
  const cart = await retrieveCart()

  if (!cart?.items?.length) redirect(`/${countryCode}/cart`)

  const currentStep = getCheckoutStep(cart)
  if (!step || !["address", "delivery", "payment", "review"].includes(step) ||
    (currentStep === "address" && step !== "address") ||
    (currentStep === "delivery" && (step === "payment" || step === "review"))) {
    redirect(`/${countryCode}/checkout?step=${currentStep}`)
  }

  const customer = await retrieveCustomer()

  return (
    <div className="velora-container velora-purchase">
      <Link href="/cart" className="velora-text-link" data-testid="back-to-cart-link">← Back to bag</Link>
      <h1 className="velora-purchase-title">Checkout</h1>
      <p className="velora-checkout-preview">
        Development checkout. Payment and carrier integrations are pending. No payment will be collected.
      </p>
      <div className="velora-purchase-grid velora-checkout-grid">
        <PaymentWrapper cart={cart}>
          <CheckoutForm cart={cart} customer={customer} />
        </PaymentWrapper>
        <CheckoutSummary cart={cart} />
      </div>
    </div>
  )
}
