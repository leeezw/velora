"use client"

import type { HttpTypes } from "@medusajs/types"
import Link from "next/link"

type OptionsPickerProps = {
  options: HttpTypes.StoreProductOption[]
  selectedValueIds: string[]
  optionHref: (valueIds: string[]) => string
}

export default function OptionsPicker({ options, selectedValueIds, optionHref }: OptionsPickerProps) {
  const groups = new Map<string, Map<string, string[]>>()

  for (const option of options) {
    const title = option.title || "Option"
    const values = groups.get(title) ?? new Map<string, string[]>()
    for (const { id, value } of option.values ?? []) {
      values.set(value, [...(values.get(value) ?? []), id])
    }
    groups.set(title, values)
  }

  return (
    <div className="velora-scope-options">
      {[...groups].map(([title, values]) => (
        <fieldset key={title}>
          <legend>{title}</legend>
          <div className="flex flex-wrap gap-2">
            {[...values].map(([value, ids]) => {
              const isSelected = ids.some((id) => selectedValueIds.includes(id))
              const next = isSelected
                ? selectedValueIds.filter((id) => !ids.includes(id))
                : [...new Set([...selectedValueIds, ...ids])]

              return (
                <Link key={value} href={optionHref(next)} prefetch={false} scroll={false} aria-current={isSelected ? "true" : undefined} className="velora-option">
                  {value}
                </Link>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
