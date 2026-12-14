import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="velora-nav-shell sticky top-0 inset-x-0 z-50">
      <div className="velora-announcement">Everyday elegance, made personal. <span>Discover VELORA</span></div>
      <header className="velora-header">
        <nav className="velora-header__inner content-container" aria-label="Main navigation">
          <div className="velora-header__left">
            <div className="velora-mobile-menu">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>
            <div className="velora-header__links">
              <LocalizedClientLink href="/store">Shop All</LocalizedClientLink>
              <LocalizedClientLink href="/store">Collections</LocalizedClientLink>
              <LocalizedClientLink href="/#our-story">Our Story</LocalizedClientLink>
            </div>
          </div>
          <LocalizedClientLink href="/" className="velora-wordmark" data-testid="nav-store-link" aria-label="VELORA home">
            VELORA<span>FINE EVERYDAY JEWELRY</span>
          </LocalizedClientLink>
          <div className="velora-header__actions">
            <Search />
            <LocalizedClientLink href="/account" className="velora-account-link" data-testid="nav-account-link">
              Account
            </LocalizedClientLink>
            <Suspense fallback={<LocalizedClientLink href="/cart" data-testid="nav-cart-link">Bag (0)</LocalizedClientLink>}>
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
