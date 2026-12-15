import { Suspense, type ReactNode } from "react"
import { listCatalogCategories } from "@lib/data/categories"
import { listCatalogOptions } from "@lib/data/products"
import { OPTION_VALUE_QUERY_KEY, type OptionValueIds } from "@lib/util/product-option-filters"
import CatalogHeading from "@modules/store/components/catalog-heading"
import RefinementList from "@modules/store/components/refinement-list"
import type { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import PaginatedProducts from "./paginated-products"

export type ScopedCatalogControls = {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
  query?: string
}

type ScopedCatalogProps = ScopedCatalogControls & {
  title: string
  activeCategory?: string
  description?: string | null
  parent?: ReactNode
  children?: ReactNode
} & ({ collectionId: string; categoryId?: never } | { categoryId: string; collectionId?: never })

export default async function ScopedCatalog({
  title,
  collectionId,
  categoryId,
  activeCategory,
  description,
  parent,
  children,
  sortBy = "created_at",
  page,
  countryCode,
  optionValueIds,
  query,
}: ScopedCatalogProps) {
  const [categories, options] = await Promise.all([
    listCatalogCategories(),
    listCatalogOptions(countryCode, categoryId !== undefined ? { category_id: [categoryId] } : { collection_id: [collectionId] }),
  ])
  const pageNumber = Math.max(Number.parseInt(page ?? "1", 10) || 1, 1)

  return (
    <div className="velora-commerce">
      <div className="velora-container velora-catalog" data-testid="category-container">
        {parent}
        <CatalogHeading title={title} categories={categories} activeCategory={activeCategory} description={description} />
        {children}
        <div className="velora-catalog-tools">
          <form role="search" method="get" className="velora-catalog-search">
            <input type="hidden" name="sortBy" value={sortBy} />
            {optionValueIds?.map((id) => <input key={id} type="hidden" name={OPTION_VALUE_QUERY_KEY} value={id} />)}
            <input type="search" name="q" defaultValue={query} aria-label="Search products" placeholder="Search products" maxLength={200} />
            <button type="submit">Search</button>
          </form>
          <RefinementList options={options} sortBy={sortBy} data-testid="sort-by-container" />
        </div>
        <Suspense fallback={<SkeletonProductGrid numberOfProducts={5} square />}>
          <PaginatedProducts
            sortBy={sortBy}
            page={pageNumber}
            collectionId={collectionId}
            categoryId={categoryId}
            countryCode={countryCode}
            optionValueIds={optionValueIds}
            query={query}
          />
        </Suspense>
      </div>
    </div>
  )
}
