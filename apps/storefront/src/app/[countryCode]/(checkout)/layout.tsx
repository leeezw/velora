import Nav from "@modules/layout/templates/nav"

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="velora-commerce" data-testid="checkout-container">{children}</div>
    </>
  )
}
