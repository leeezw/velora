import Link from "@modules/common/components/localized-client-link"
import Connections from "@modules/velora/connections"

const groups = [
  { title: "Shop", links: [
    ["Earrings", "/categories/earrings"], ["Necklaces", "/categories/necklaces"],
    ["Rings", "/categories/rings"], ["Bracelets", "/categories/bracelets"], ["All Jewelry", "/store"],
  ] },
  { title: "Collections", links: [
    ["The Essentials", "/collections/essentials"], ["The Signature", "/guide/signature"],
    ["The Gift Edit", "/guide/gifts"], ["New Arrivals", "/collections/essentials?sortBy=created_at"],
    ["Best Sellers", "/#best-sellers"],
  ] },
  { title: "Help", links: [
    ["Shipping & Delivery", "/shipping"], ["Returns & Exchanges", "/returns"],
    ["FAQs", "/guide/faq"], ["Contact Us", "/contact"],
  ] },
  { title: "About", links: [
    ["Our Story", "/#our-story"], ["Materials & Care", "/guide/care"],
    ["Sustainability", "/guide/sustainability"], ["Journal", "/guide/journal"],
  ] },
]

export default function Footer() {
  return (
    <footer className="velora-footer">
      <div className="velora-footer-grid">
        <div className="v-footer-logo">
          <Link href="/" className="velora-wordmark">VELORA</Link>
          <p className="velora-eyebrow">Fine Everyday Jewelry</p>
        </div>
        {groups.map(({ title, links }) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <Connections />
      </div>
    </footer>
  )
}
