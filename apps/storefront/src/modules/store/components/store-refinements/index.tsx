"use client"

import SortMenu from "@modules/store/components/sort-menu"

import { useSortBy } from "react-instantsearch"
import { CATEGORY_ATTRIBUTE, LABELS_ATTRIBUTE, getSortOptions } from "./attributes"
import CurrentRefinements from "./current-refinements"
import OnSaleToggle from "./on-sale-toggle"
import OptionRefinements from "./option-refinements"
import PriceRange from "./price-range"
import RefinementGroup from "./refinement-group"

export function StoreSort({ currencyCode }: { currencyCode: string }) {
  const items = getSortOptions(currencyCode)
  const { currentRefinement, refine } = useSortBy({ items })

  return <SortMenu items={items} value={currentRefinement} onChange={refine} />
}

export default function StoreRefinements({ currencyCode }: { currencyCode: string }) {
  return (
    <div className="velora-refinements">
      <details>
        <summary>Filters</summary>
        <div className="velora-refinement-panel">
          <RefinementGroup attribute={CATEGORY_ATTRIBUTE} title="Category" />
          <OptionRefinements />
          <PriceRange currencyCode={currencyCode} />
          <OnSaleToggle currencyCode={currencyCode} />
          <RefinementGroup attribute={LABELS_ATTRIBUTE} title="Labels" />
        </div>
      </details>
      <CurrentRefinements currencyCode={currencyCode} />
    </div>
  )
}
