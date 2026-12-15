"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useMemo } from "react"
import type { HttpTypes } from "@medusajs/types"

import {
  OPTION_VALUE_QUERY_KEY,
  parseOptionValueIds,
} from "@lib/util/product-option-filters"
import OptionsPicker from "./options-picker"
import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  search?: boolean
  options: HttpTypes.StoreProductOption[]
  "data-testid"?: string
}

const RefinementList = ({
  sortBy,
  options,
  "data-testid": dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const getFilterPath = useCallback(
    (updater: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString())
      updater(params)

      params.delete("page")

      const queryString = params.toString()
      return queryString ? `${pathname}?${queryString}` : pathname
    },
    [pathname, searchParams]
  )

  const setQueryParams = (name: string, value: string) =>
    router.push(getFilterPath((params) => params.set(name, value)), { scroll: false })

  const selectedOptionValueIds = useMemo(
    () => parseOptionValueIds(searchParams),
    [searchParams]
  )

  const optionHref = (valueIds: string[]) =>
    getFilterPath((params) => {
      params.delete(OPTION_VALUE_QUERY_KEY)
      valueIds.forEach((valueId) =>
        params.append(OPTION_VALUE_QUERY_KEY, valueId)
      )
    })

  return (
    <div className="velora-scope-refinements">
      <SortProducts
        sortBy={sortBy}
        setQueryParams={setQueryParams}
        data-testid={dataTestId}
      />
      {options.length > 0 && (
        <details>
          <summary>Filters{selectedOptionValueIds.length ? ` (${selectedOptionValueIds.length})` : ""}</summary>
          <OptionsPicker options={options} selectedValueIds={selectedOptionValueIds} optionHref={optionHref} />
        </details>
      )}
    </div>
  )
}

export default RefinementList
