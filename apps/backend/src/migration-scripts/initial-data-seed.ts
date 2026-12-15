import { MedusaContainer } from "@medusajs/framework"
import { DEFAULT_REGION_STORE_POLICIES } from "../lib/region-store-policies"
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from "@medusajs/medusa/core-flows"

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  )

  const countries = ["us"]

  logger.info("Seeding store data...")
  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: "Default Sales Channel",
          description: "Created by Medusa",
        },
      ],
    },
  })

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: "Default Publishable API Key",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  })

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel.id],
    },
  })

  const {
    result: [store],
  } = await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "VELORA",
          supported_currencies: [
            {
              currency_code: "usd",
              is_default: true,
            },
          ],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  })

  logger.info("Seeding region data...")
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "United States",
          currency_code: "usd",
          countries,
          payment_providers: ["pp_system_default"],
          metadata: DEFAULT_REGION_STORE_POLICIES,
        },
      ],
    },
  })
  const region = regionResult[0]
  logger.info("Finished seeding regions.")

  logger.info("Seeding tax regions...")
  await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  })
  logger.info("Finished seeding tax regions.")

  logger.info("Seeding stock location data...")
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "VELORA development warehouse",
          address: {
            city: "New York",
            country_code: "US",
            address_1: "",
          },
        },
      ],
    },
  })
  const stockLocation = stockLocationResult[0]

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  })

  logger.info("Seeding fulfillment data...")
  // This is created by a migration script in core.
  const { data: shippingProfileResult } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  })
  const shippingProfile = shippingProfileResult[0]

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "VELORA development warehouse delivery",
    type: "shipping",
    service_zones: [
      {
        name: "United States",
        geo_zones: [{ country_code: "us", type: "country" }],
      },
    ],
  })

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  })

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Development shipping",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Local test rate. Carrier integration pending.",
          code: "standard",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 10,
          },
          {
            region_id: region.id,
            amount: 10,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },

    ],
  })
  logger.info("Finished seeding fulfillment data.")

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel.id],
    },
  })
  logger.info("Finished seeding stock location data.")

  logger.info("Seeding VELORA development catalog")

  const categories = ["Earrings", "Necklaces", "Rings", "Bracelets"]
  const { result: categoryResult } = await createProductCategoriesWorkflow(container).run({
    input: {
      product_categories: categories.map((name) => ({
        name,
        handle: name.toLowerCase(),
        is_active: true,
      })),
    },
  })
  const { result: [collection] } = await createCollectionsWorkflow(container).run({
    input: { collections: [{ title: "The Essentials", handle: "essentials" }] },
  })

  const catalog = [
    { title: "Curve Hoop Earrings", handle: "curve-hoop-earrings", category: "Earrings", image: "earrings", price: 49, description: "Sculptural hoops with a softly rounded silhouette." },
    { title: "Luna Coin Necklace", handle: "luna-coin-necklace", category: "Necklaces", image: "necklaces", price: 69, description: "A delicate chain finished with a gold-tone coin pendant." },
    { title: "Twist Ring", handle: "twist-ring", category: "Rings", image: "rings", price: 45, description: "A sculpted band with intertwined lines.", sizes: ["6", "7", "8"] },
    { title: "Pavé Hoop Earrings", handle: "pave-hoop-earrings", category: "Earrings", image: "pave", price: 59, description: "Slim hoops with a row of light-catching pavé details." },
    { title: "Classic Bangle", handle: "classic-bangle", category: "Bracelets", image: "bracelets", price: 79, description: "A polished oval bangle with a clean profile.", sizes: ["Small", "Medium"] },
  ]

  const assetOrigin = process.env.VELORA_ASSET_ORIGIN ?? "http://localhost:8000"
  await createProductsWorkflow(container).run({
    input: {
      products: catalog.map((item) => {
        const sizes = item.sizes ?? ["One size"]
        const image = new URL(`/velora/${item.image}.webp`, assetOrigin).href
        return {
          title: item.title,
          handle: item.handle,
          description: item.description,
          status: ProductStatus.PUBLISHED,
          thumbnail: image,
          images: [{ url: image }],
          metadata: { development_sample: true },
          collection_id: collection.id,
          category_ids: [categoryResult.find(({ name }) => name === item.category)!.id],
          shipping_profile_id: shippingProfile.id,
          sales_channels: [{ id: defaultSalesChannel.id }],
          options: [{ title: "Size", values: sizes }],
          variants: sizes.map((size) => ({
            title: size,
            sku: `VEL-${item.handle}-${size}`.toUpperCase(),
            options: { Size: size },
            manage_inventory: true,
            prices: [{ amount: item.price, currency_code: "usd" }],
          })),
        }
      }),
    },
  })

  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id", "sku"],
  })

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.filter(({ sku }) => sku?.startsWith("VEL-")).map(({ id }) => ({
        location_id: stockLocation.id,
        stocked_quantity: 24,
        inventory_item_id: id,
      })),
    },
  })
}
