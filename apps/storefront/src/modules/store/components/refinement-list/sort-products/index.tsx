"use client"

import SortMenu from "@modules/store/components/sort-menu"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: string) => void
  "data-testid"?: string
}

const sortOptions = [
  {
    value: "created_at",
    label: "Latest Arrivals",
  },
  {
    value: "price_asc",
    label: "Price: Low to High",
  },
  {
    value: "price_desc",
    label: "Price: High to Low",
  },
]

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
}: SortProductsProps) => {
  return (
    <SortMenu
      items={sortOptions}
      value={sortBy}
      onChange={(value) => setQueryParams("sortBy", value)}
      data-testid={dataTestId}
    />
  )
}

export default SortProducts
