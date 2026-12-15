import type { HttpTypes } from "@medusajs/types"
import Link from "@modules/common/components/localized-client-link"
import ScopedCatalog, { type ScopedCatalogControls } from "@modules/store/templates/scoped-catalog"

export default function CategoryTemplate({ category, ...controls }: ScopedCatalogControls & {
  category: HttpTypes.StoreProductCategory
}) {
  const parent = category.parent_category
  const children = category.category_children ?? []

  return (
    <ScopedCatalog
      {...controls}
      title={category.name}
      categoryId={category.id}
      activeCategory={category.handle}
      description={category.description}
      parent={parent && <Link className="velora-eyebrow" href={`/categories/${parent.handle}`}>{parent.name}</Link>}
    >
      {children.length > 0 && (
        <nav aria-label="Subcategories" className="velora-category-nav">
          {children.map(({ id, name, handle }) => (
            <Link key={id} href={`/categories/${handle}`}>{name}</Link>
          ))}
        </nav>
      )}
    </ScopedCatalog>
  )
}
