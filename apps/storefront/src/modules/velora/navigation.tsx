"use client"

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react"
import { useState } from "react"
import Link from "@modules/common/components/localized-client-link"
import { Icon } from "./icons"

const menus = {
  Shop: [
    ["All Jewelry", "/store"],
    ["Earrings", "/categories/earrings"],
    ["Necklaces", "/categories/necklaces"],
    ["Rings", "/categories/rings"],
    ["Bracelets", "/categories/bracelets"],
  ],
  Collections: [
    ["The Essentials", "/collections/essentials"],
    ["The Gift Edit", "/guide/gifts"],
    ["Best Sellers", "/#best-sellers"],
  ],
}

export function Menu({ name }: { name: keyof typeof menus }) {
  return (
    <Popover className="v-nav-menu">
      {({ close }) => (
        <>
          <Link href={menus[name][0][1]} onClick={() => close()}>{name}</Link>
          <PopoverButton aria-label={`Open ${name} menu`}><Icon name="down" /></PopoverButton>
          <PopoverPanel className="v-nav-panel">
            {menus[name].map(([label, href]) => (
              <Link key={label} href={href} onClick={() => close()}>{label}</Link>
            ))}
          </PopoverPanel>
        </>
      )}
    </Popover>
  )
}

export function Announcement({ preview }: { preview: boolean }) {
  const [index, setIndex] = useState(0)
  const messages = [
    preview ? (
      <span key="sample" title="Design preview only. Shipping and welcome offers are not active.">
        Free Shipping on Orders $75+ <i aria-hidden="true">|</i> 10% Off Your First Order
      </span>
    ) : "Fine Everyday Jewelry",
    preview ? "Development preview · Sample catalog and offers" : "Elegance in Every Moment.",
    <Link key="shop" href="/collections/essentials">Explore The Essentials</Link>,
  ]
  return (
    <div className="velora-announcement">
      <button type="button" aria-label="Previous announcement" onClick={() => setIndex((index + messages.length - 1) % messages.length)}><Icon name="arrow" /></button>
      <div aria-live="polite">{messages[index]}</div>
      <button type="button" aria-label="Next announcement" onClick={() => setIndex((index + 1) % messages.length)}><Icon name="arrow" /></button>
    </div>
  )
}
