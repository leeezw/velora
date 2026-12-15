"use client"

import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react"
import { Icon } from "@modules/velora/icons"

type SortMenuProps = {
  items: { label: string; value: string }[]
  value: string
  onChange: (value: string) => void
  "data-testid"?: string
}

export default function SortMenu({
  items,
  value,
  onChange,
  "data-testid": testId = "sort-by-container",
}: SortMenuProps) {
  const selected = items.find((item) => item.value === value) ?? items[0]

  return (
    <Listbox value={selected.value} onChange={onChange}>
      <ListboxButton
        className="velora-sort"
        data-testid={testId}
        aria-label={`Sort by ${selected.label}`}
      >
        <span className="velora-sort-label">Sort by</span>
        <span className="velora-sort-value">{selected.label}</span>
        <Icon name="down" />
      </ListboxButton>
      <ListboxOptions
        anchor={{ to: "bottom end", gap: 6, padding: 12 }}
        modal={false}
        transition
        className="velora-sort-menu"
      >
        {items.map((item) => (
          <ListboxOption key={item.value} value={item.value} className="velora-sort-choice">
            {item.label}
            <Icon name="check" />
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  )
}
