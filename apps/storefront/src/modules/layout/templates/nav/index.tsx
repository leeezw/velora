import { Announcement, Menu } from "@modules/velora/navigation"
import { BagIcon, Icon } from "@modules/velora/icons"
import { Suspense } from "react"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import Link from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions(), listLocales(), getLocale(),
  ])

  return (
    <header className="velora-header">
      <Announcement preview={process.env.VELORA_STOREFRONT_PUBLIC !== "true"} />
      <nav aria-label="Main navigation" className="velora-nav velora-container">
        <div className="velora-mobile-menu">
          <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
        </div>
        <Link href="/" className="velora-wordmark" data-testid="nav-store-link">VELORA</Link>
        <div className="velora-nav-links">
          <Menu name="Shop" />
          <Menu name="Collections" />
          <Link href="/#best-sellers">Best Sellers</Link>
          <Link href="/guide/gifts">Gifts</Link>
          <Link href="/#our-story">Our Story</Link>
          <Link href="/guide/journal">Journal</Link>
        </div>
        <div className="velora-nav-actions">
          <Search />
          <Link href="/account" className="velora-account-link" aria-label="Account" data-testid="nav-account-link"><Icon name="account" /></Link>
          <Suspense fallback={<Link href="/cart" data-testid="nav-cart-link"><BagIcon count={0} /></Link>}>
            <CartButton />
          </Suspense>
        </div>
      </nav>
    </header>
  )
}
