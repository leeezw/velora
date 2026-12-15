"use client"

import { addToCart } from "@lib/data/cart"
import { MAX_LINE_ITEM_QUANTITY } from "@lib/util/cart-limits"
import { useIntersection } from "@lib/hooks/use-in-view"
import { notifyCartUpdated } from "@lib/util/cart-events"
import { isVariantInStock } from "@lib/util/inventory"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { isEqual } from "lodash"
import { useParams, usePathname } from "next/navigation"
import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt) => {
    if (varopt.option_id) acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

const getDefaultVariant = (product: HttpTypes.StoreProduct) =>
  product.variants?.find(isVariantInStock) ?? product.variants?.[0]

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  const pathname = usePathname()
  // Preselect a valid variant for the native add-to-bag form. The linked variant is applied after hydration.
  const [options, setOptions] = useState<Record<string, string | undefined>>(
    () => optionsAsKeymap(getDefaultVariant(product)?.options ?? null) ?? {}
  )
  const [isUrlVariantApplied, setIsUrlVariantApplied] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [cartMessage, setCartMessage] = useState<{ text: string; error?: boolean }>()
  const submitting = useRef(false)
  const countryCode = useParams().countryCode as string

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  // update the options when a variant is selected
  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  //check if the selected options produce a valid variant
  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  useEffect(() => {
    const variantId = new URLSearchParams(window.location.search).get("v_id")
    const variant = product.variants?.find((v) => v.id === variantId)
    if (variant) {
      setOptions(optionsAsKeymap(variant.options) ?? {})
    }
    setIsUrlVariantApplied(true)
  }, [product.variants])

  useEffect(() => {
    if (!isUrlVariantApplied) {
      return
    }

    const params = new URLSearchParams(window.location.search)
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    const query = params.toString()
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname)
  }, [selectedVariant, isValidVariant, isUrlVariantApplied, pathname])

  const inStock = useMemo(
    () => isVariantInStock(selectedVariant),
    [selectedVariant]
  )

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  const maxQuantity = selectedVariant?.manage_inventory && !selectedVariant.allow_backorder
    ? Math.max(1, Math.min(selectedVariant.inventory_quantity ?? 1, MAX_LINE_ITEM_QUANTITY))
    : MAX_LINE_ITEM_QUANTITY
  const selectedQuantity = Math.min(quantity, maxQuantity)

  const handleAddToCart = async () => {
    if (!selectedVariant?.id || !inStock || disabled || submitting.current) return

    submitting.current = true
    setIsAdding(true)
    setCartMessage(undefined)

    try {
      await addToCart({ variantId: selectedVariant.id, quantity: selectedQuantity, countryCode })
      notifyCartUpdated()
      setCartMessage({ text: `Added to bag · ${selectedQuantity} ${selectedQuantity === 1 ? "item" : "items"}` })
    } catch {
      setCartMessage({ text: "Couldn’t add this item. Check the quantity and try again.", error: true })
    } finally {
      submitting.current = false
      setIsAdding(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleAddToCart()
  }

  return (
    <>
      <div className="velora-detail-actions" ref={actionsRef}>
        <form
          method="post"
          action={`/${countryCode}/cart/add`}
          onSubmit={handleSubmit}
          className="velora-detail-form"
          {...{
            toolname: "add_to_cart",
            tooldescription:
              "Add the selected product variant to the shopping cart",
          }}
        >
          <input type="hidden" name="product_id" value={product.id} />
          <input
            type="hidden"
            name="variant_id"
            value={isValidVariant ? selectedVariant?.id ?? "" : ""}
          />
          <ProductPrice product={product} variant={selectedVariant} />
          {product.material && <p className="velora-detail-material">{product.material}</p>}
          {product.description && <p className="velora-detail-description" data-testid="product-description">{product.description}</p>}
          <div>
            {(product.variants?.length ?? 0) > 1 && (
              <div className="flex flex-col gap-y-4">
                {(product.options || []).map((option) => {
                  return (
                    <div key={option.id}>
                      <OptionSelect
                        option={option}
                        current={options[option.id]}
                        updateOption={setOptionValue}
                        title={option.title ?? ""}
                        name={`options[${option.id}]`}
                        data-testid="product-options"
                        disabled={!!disabled || isAdding}
                      />
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {selectedVariant && isValidVariant && (
            <p
              className="text-small-regular text-ui-fg-subtle"
              data-testid="product-availability"
            >
              {inStock ? "In stock" : "Out of stock"}
            </p>
          )}

          <Button
            type="submit"
            disabled={
              !inStock ||
              !selectedVariant ||
              !!disabled ||
              isAdding ||
              !isValidVariant
            }
            variant="primary"
            className="velora-cta"
            isLoading={isAdding}
            data-testid="add-product-button"
          >
            {!selectedVariant
              ? "Select variant"
              : !inStock || !isValidVariant
              ? "Out of stock"
              : "Add to Bag"}
          </Button>
          <fieldset className="velora-quantity" disabled={isAdding || !inStock || disabled}>
            <legend className="sr-only">Quantity</legend>
            <button type="button" aria-label="Decrease quantity" disabled={selectedQuantity <= 1} onClick={() => setQuantity(selectedQuantity - 1)}>−</button>
            <input aria-label="Quantity" name="quantity" type="number" min={1} max={maxQuantity} value={selectedQuantity} onChange={(event) => setQuantity(Math.max(1, Math.min(event.target.valueAsNumber || 1, maxQuantity)))} />
            <button type="button" aria-label="Increase quantity" disabled={selectedQuantity >= maxQuantity} onClick={() => setQuantity(selectedQuantity + 1)}>+</button>
          </fieldset>
          <p role="status" className={cartMessage?.error ? "velora-cart-error" : "velora-cart-message"}>{cartMessage?.text}</p>
        </form>
        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={!inView}
          feedback={cartMessage}
          optionsDisabled={!!disabled || isAdding}
        />
      </div>
    </>
  )
}
