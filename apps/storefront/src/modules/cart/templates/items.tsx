import type { HttpTypes } from "@medusajs/types"
import Item from "@modules/cart/components/item"

export default function ItemsTemplate({ cart, preview = false }: {
  cart: HttpTypes.StoreCart
  preview?: boolean
}) {
  const items = [...(cart.items ?? [])].sort((first, second) =>
    String(second.created_at ?? "").localeCompare(String(first.created_at ?? ""))
  )

  return (
    <ul className={preview ? "velora-bag-items velora-bag-preview" : "velora-bag-items"} data-testid="items-table">
      {items.map((item) => <Item key={item.id} item={item} currencyCode={cart.currency_code} preview={preview} />)}
    </ul>
  )
}
