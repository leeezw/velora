import Link from "@modules/common/components/localized-client-link"

export type CatalogCategory = { name: string; handle: string }

const categoryOrder = ["earrings", "necklaces", "rings", "bracelets"]

export default function CatalogHeading({
  title,
  categories,
  activeCategory,
  allActive = false,
  description,
}: {
  title: string
  categories: CatalogCategory[]
  activeCategory?: string
  allActive?: boolean
  description?: string | null
}) {
  const sorted = [...categories].sort((first, second) => {
    const rank = (handle: string) => {
      const index = categoryOrder.indexOf(handle)
      return index === -1 ? categoryOrder.length : index
    }

    return rank(first.handle) - rank(second.handle) || first.name.localeCompare(second.name)
  })

  return (
    <>
      <div className="velora-catalog-heading">
        <h1 data-testid="store-page-title">{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <nav className="velora-category-nav" aria-label="Jewelry categories">
        <Link href="/store" aria-current={allActive ? "page" : undefined}>All Jewelry</Link>
        {sorted.map(({ handle, name }) => (
          <Link key={handle} href={`/categories/${handle}`} aria-current={activeCategory === handle ? "page" : undefined}>
            {name}
          </Link>
        ))}
      </nav>
    </>
  )
}
