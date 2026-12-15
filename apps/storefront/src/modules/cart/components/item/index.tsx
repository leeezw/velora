"use client"

import { useRef, useState } from "react"
import type { HttpTypes } from "@medusajs/types"
import { deleteLineItem, updateLineItem } from "@lib/data/cart"
import { notifyCartUpdated } from "@lib/util/cart-events"
import { MAX_LINE_ITEM_QUANTITY } from "@lib/util/cart-limits"
import ErrorMessage from "@modules/checkout/components/error-message"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import Link from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"

export default function Item({ item, currencyCode, preview = false }: {
  item: HttpTypes.StoreCartLineItem
  currencyCode: string
  preview?: boolean
}) {
  const [pending, setPending] = useState<"quantity" | "remove" | null>(null)
  const [error, setError] = useState<string | null>(null)
  const busy = useRef(false)
  const title = item.product_title || item.title
  const inventory = item.variant?.manage_inventory && !item.variant.allow_backorder ? item.variant.inventory_quantity : null
  const limit = Math.min(inventory ?? MAX_LINE_ITEM_QUANTITY, MAX_LINE_ITEM_QUANTITY)
  const href = item.product_handle ? `/products/${item.product_handle}` : undefined

  async function mutate(quantity?: number) {
    if (busy.current) return

    busy.current = true
    setPending(quantity === undefined ? "remove" : "quantity")
    setError(null)

    try {
      if (quantity === undefined) {
        await deleteLineItem(item.id)
      } else {
        await updateLineItem({ lineId: item.id, quantity })
      }

      notifyCartUpdated()
    } catch {
      setError(quantity === undefined
        ? "This item couldn’t be removed. Please try again."
        : "This quantity couldn’t be updated. Check availability or try again.")
    } finally {
      busy.current = false
      setPending(null)
    }
  }

  return (
    <li className="velora-bag-item" data-testid="product-row" aria-busy={!!pending}>
      {href ? (
        <Link href={href} className="velora-bag-photo" aria-label={title}>
          <Thumbnail size="square" thumbnail={item.thumbnail} images={item.variant?.product?.images} />
        </Link>
      ) : (
        <div className="velora-bag-photo">
          <Thumbnail size="square" thumbnail={item.thumbnail} images={item.variant?.product?.images} />
        </div>
      )}
      <div className="velora-bag-item-info">
        <p className="velora-bag-item-title" data-testid="product-title">
          {href ? <Link href={href}>{title}</Link> : title}
        </p>
        {item.variant?.title && <p className="velora-bag-meta" data-testid="product-variant">Variant: {item.variant.title}</p>}
        {preview ? (
          <p className="velora-bag-meta">Quantity {item.quantity}</p>
        ) : (
          <>
            <LineItemUnitPrice item={item} style="tight" currencyCode={currencyCode} />
            <fieldset className="velora-quantity" disabled={!!pending}>
              <legend className="sr-only">Quantity for {title}</legend>
              <button type="button" aria-label={`Decrease quantity for ${title}`} disabled={item.quantity <= 1} onClick={() => mutate(item.quantity - 1)}>−</button>
              <output aria-label={`Quantity for ${title}`} data-testid="product-quantity">{item.quantity}</output>
              <button type="button" aria-label={`Increase quantity for ${title}`} disabled={item.quantity >= limit} onClick={() => mutate(item.quantity + 1)}>+</button>
            </fieldset>
            <button type="button" className="velora-text-link" aria-label={`Remove ${title}`} disabled={!!pending} data-testid="product-delete-button" onClick={() => mutate()}>
              {pending === "remove" ? "Removing…" : "Remove"}
            </button>
            <ErrorMessage error={error} data-testid="product-error-message" />
          </>
        )}
      </div>
      <div className="velora-bag-line-total" aria-label="Line total">
        <LineItemPrice item={item} style="tight" currencyCode={currencyCode} />
      </div>
    </li>
  )
}
