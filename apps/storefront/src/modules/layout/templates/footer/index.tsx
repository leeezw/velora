import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const [{ collections }, categories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({ fields: "id,name,handle,parent_category_id" }),
  ])

  return (
    <footer className="velora-footer">
      <div className="content-container">
        <div className="velora-footer__top">
          <div className="velora-footer__intro">
            <LocalizedClientLink href="/" className="velora-footer__logo">VELORA</LocalizedClientLink>
            <p>Elegance in every moment.<br />Discover jewelry that feels like you.</p>
            <span className="velora-eyebrow">FINE EVERYDAY JEWELRY</span>
          </div>
          <div className="velora-footer__column">
            <h3>Explore</h3>
            <LocalizedClientLink href="/store">Shop All</LocalizedClientLink>
            {categories?.filter((category) => !category.parent_category_id).slice(0, 4).map((category) => (
              <LocalizedClientLink key={category.id} href={`/categories/${category.handle}`} data-testid="category-link">{category.name}</LocalizedClientLink>
            ))}
            {collections?.slice(0, 2).map((collection) => (
              <LocalizedClientLink key={collection.id} href={`/collections/${collection.handle}`}>{collection.title}</LocalizedClientLink>
            ))}
          </div>
          <div className="velora-footer__column">
            <h3>Customer Care</h3>
            <LocalizedClientLink href="/shipping">Shipping</LocalizedClientLink>
            <LocalizedClientLink href="/returns">Returns</LocalizedClientLink>
            <LocalizedClientLink href="/contact">Contact</LocalizedClientLink>
            <LocalizedClientLink href="/account">My Account</LocalizedClientLink>
            <LocalizedClientLink href="/search">Search</LocalizedClientLink>
          </div>
          <div className="velora-footer__column">
            <h3>VELORA</h3>
            <LocalizedClientLink href="/#our-story">Our Story</LocalizedClientLink>
            <LocalizedClientLink href="/privacy">Privacy</LocalizedClientLink>
            <LocalizedClientLink href="/terms">Terms</LocalizedClientLink>
          </div>
        </div>
        <div className="velora-footer__bottom">
          <span>© {new Date().getFullYear()} VELORA. All rights reserved.</span>
          <span>Designed for every moment.</span>
        </div>
      </div>
    </footer>
  )
}
