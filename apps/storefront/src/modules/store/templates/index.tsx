"use client"

import type { SearchClient } from "instantsearch.js"
import { Configure, InstantSearch } from "react-instantsearch"

import { PRODUCT_INDEX_NAME, searchClient } from "@lib/search-client"
import CatalogHeading, { type CatalogCategory } from "@modules/store/components/catalog-heading"
import StoreHits from "@modules/store/components/store-hits"
import StoreRefinements, { StoreSort } from "@modules/store/components/store-refinements"
import StoreSearchBox from "@modules/store/components/store-search-box"

const PRODUCT_LIMIT = 15

export default function StoreTemplate({ currencyCode, categories }: {
  currencyCode: string
  categories: CatalogCategory[]
}) {
  return (
    <div className="velora-commerce">
      <div className="velora-container velora-catalog" data-testid="category-container">
        <CatalogHeading title="All Jewelry" categories={categories} allActive />
        <InstantSearch
          indexName={PRODUCT_INDEX_NAME}
          searchClient={searchClient as unknown as SearchClient}
          routing
          future={{ preserveSharedStateOnUnmount: true }}
        >
          <Configure hitsPerPage={PRODUCT_LIMIT} />
          <div className="velora-catalog-tools">
            <StoreSearchBox />
            <StoreSort currencyCode={currencyCode} />
          </div>
          <StoreRefinements currencyCode={currencyCode} />
          <StoreHits hitsPerPage={PRODUCT_LIMIT} currencyCode={currencyCode} />
        </InstantSearch>
      </div>
    </div>
  )
}
