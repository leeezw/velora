import type { HttpTypes } from "@medusajs/types"
import ScopedCatalog, { type ScopedCatalogControls } from "@modules/store/templates/scoped-catalog"

export default function CollectionTemplate({ collection, ...controls }: ScopedCatalogControls & {
  collection: HttpTypes.StoreCollection
}) {
  return <ScopedCatalog {...controls} title={collection.title} collectionId={collection.id} />
}
