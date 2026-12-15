"use client"

import { useId, useRef, useState } from "react"
import type { HttpTypes } from "@medusajs/types"
import { applyPromotions } from "@lib/data/cart"
import ErrorMessage from "../error-message"

export default function DiscountCode({ cart }: { cart: HttpTypes.StoreCart }) {
  const inputId = useId()
  const [code, setCode] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const busy = useRef(false)
  const promotions = cart.promotions ?? []
  const manualCodes = promotions.flatMap((promotion) =>
    !promotion.is_automatic && promotion.code ? [promotion.code] : []
  )

  async function save(codes: string[], added?: string) {
    if (busy.current) return

    busy.current = true
    setPending(true)
    setError(null)

    try {
      const { cart: updatedCart } = await applyPromotions(codes)
      if (!updatedCart) {
        setError(added ? "This code couldn’t be applied. Check the code and try again." : "The code couldn’t be removed. Try again.")
      } else if (added && !updatedCart.promotions?.some((promotion) => promotion.code?.toUpperCase() === added.toUpperCase())) {
        setError("This code is unavailable for your order.")
      } else if (added) {
        setCode("")
      }
    } catch {
      setError(added ? "This code couldn’t be applied. Check the code and try again." : "The code couldn’t be removed. Try again.")
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return (
    <div className="velora-discount" aria-busy={pending}>
      <form action={async () => {
        const nextCode = code.trim()
        if (nextCode) await save([...new Set([...manualCodes, nextCode])], nextCode)
      }}>
        <label htmlFor={inputId}>Discount code</label>
        <div className="velora-discount-entry">
          <input id={inputId} name="code" value={code} onChange={(event) => setCode(event.target.value)} disabled={pending} maxLength={100} data-testid="discount-input" />
          <button type="submit" disabled={!code.trim() || pending} data-testid="discount-apply-button">
            {pending ? "Updating…" : "Apply"}
          </button>
        </div>
        <ErrorMessage error={error} data-testid="discount-error-message" />
      </form>
      {promotions.length > 0 && (
        <ul className="velora-discount-applied" aria-label="Applied discount codes">
          {promotions.map((promotion) => (
            <li key={promotion.id} data-testid="discount-row">
              <span data-testid="discount-code">{promotion.code}</span>
              {!promotion.is_automatic && promotion.code && (
                <button type="button" className="velora-text-link" disabled={pending} aria-label={`Remove discount code ${promotion.code}`} data-testid="remove-discount-button" onClick={() =>
                  save(manualCodes.filter((activeCode) => activeCode !== promotion.code))
                }>
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
