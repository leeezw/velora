import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCollectionByHandle } from "@lib/data/collections"
import CollectionTemplate from "@modules/collections/templates"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { parseOptionValueIds } from "@lib/util/product-option-filters"
import { getListingMetadata } from "@lib/util/site"

type Props = {
  params: Promise<{ handle: string; countryCode: string }>
  searchParams: Promise<
    Record<string, string | string[] | undefined> & {
      page?: string
      q?: string
      sortBy?: SortOptions
      optionValueIds?: string | string[]
    }
  >
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [params, search] = await Promise.all([props.params, props.searchParams])
  const collection = await getCollectionByHandle(params.handle)

  if (!collection) notFound()

  return {
    title: `${collection.title} | VELORA`,
    description: `Shop ${collection.title} from VELORA, with refined jewelry for every day.`,
    ...await getListingMetadata(params.countryCode, `/collections/${collection.handle}`, search),
  }
}

export default async function CollectionPage(props: Props) {
  const searchParams = await props.searchParams
  const params = await props.params
  const { sortBy, page } = searchParams
  const optionValueIds = parseOptionValueIds(searchParams)

  const collection = await getCollectionByHandle(params.handle).then(
    (collection) => collection,
  )

  if (!collection) {
    notFound()
  }

  return (
    <CollectionTemplate
      collection={collection}
      page={page}
      sortBy={sortBy}
      countryCode={params.countryCode}
      optionValueIds={optionValueIds}
      query={typeof searchParams.q === "string" ? searchParams.q.trim().slice(0, 200) : undefined}
    />
  )
}
