import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCategoryByHandle } from "@lib/data/categories"
import CategoryTemplate from "@modules/categories/templates"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { parseOptionValueIds } from "@lib/util/product-option-filters"
import { getListingMetadata } from "@lib/util/site"

type Props = {
  params: Promise<{ category: string[]; countryCode: string }>
  searchParams: Promise<
    Record<string, string | string[] | undefined> & {
      sortBy?: SortOptions
      page?: string
      q?: string
      optionValueIds?: string | string[]
    }
  >
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [params, search] = await Promise.all([props.params, props.searchParams])
  const category = await getCategoryByHandle(params.category)

  if (!category) notFound()

  return {
    title: `${category.name} | VELORA`,
    description: category.description || `Explore ${category.name.toLowerCase()} from VELORA Fine Everyday Jewelry.`,
    ...await getListingMetadata(params.countryCode, `/categories/${category.handle}`, search),
  }
}

export default async function CategoryPage(props: Props) {
  const searchParams = await props.searchParams
  const params = await props.params
  const { sortBy, page } = searchParams
  const optionValueIds = parseOptionValueIds(searchParams)

  const productCategory = await getCategoryByHandle(params.category)

  if (!productCategory) {
    notFound()
  }

  return (
    <CategoryTemplate
      category={productCategory}
      sortBy={sortBy}
      page={page}
      countryCode={params.countryCode}
      optionValueIds={optionValueIds}
      query={typeof searchParams.q === "string" ? searchParams.q.trim().slice(0, 200) : undefined}
    />
  )
}
