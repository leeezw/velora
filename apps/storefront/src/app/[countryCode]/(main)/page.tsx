import Image from "@modules/common/components/store-image"
import type { Metadata } from "next"
import { listProducts } from "@lib/data/products"
import { Hero, Community } from "@modules/velora/home-controls"
import { Benefits, Featured, featuredHandles } from "@modules/velora/features"
import { Icon } from "@modules/velora/icons"
import { getSiteOrigin } from "@lib/util/site"
import { toJsonLd } from "@lib/util/product-structured-data"
import Link from "@modules/common/components/localized-client-link"

const title = "VELORA | Fine Everyday Jewelry"
const description = "Discover refined earrings, necklaces, rings and bracelets from VELORA. Elegance in Every Moment."
const categories = ["Earrings", "Necklaces", "Rings", "Bracelets"]

type PageProps = { params: Promise<{ countryCode: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const [{ countryCode }, origin] = await Promise.all([params, getSiteOrigin()])
  const url = `${origin}/${countryCode}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "VELORA", images: ["/velora/hero.webp"], type: "website" },
  }
}

export default async function Home({ params }: PageProps) {
  const { countryCode } = await params
  const preview = process.env.VELORA_STOREFRONT_PUBLIC !== "true"
  const [origin, catalog] = await Promise.all([
    getSiteOrigin(),
    listProducts({ countryCode, queryParams: { handle: featuredHandles, limit: featuredHandles.length } })
      .catch((error) => {
        console.error("Unable to load VELORA featured products", error)
        return null
      }),
  ])
  const products = featuredHandles.flatMap((handle) =>
    catalog?.response.products.filter((product) => product.handle === handle) ?? []
  )

  return (
    <div className="velora-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd({
        "@context": "https://schema.org", "@type": "WebSite", name: "VELORA", url: origin,
      }) }} />
      <Hero />

      <section className="velora-categories" aria-label="Shop by Category">
        {categories.map((category) => {
          const handle = category.toLowerCase()
          return (
            <Link key={handle} href={`/categories/${handle}`} className="velora-category" data-category={handle}>
              <Image src={`/velora/home/${handle}.webp`} alt="" fill sizes="(max-width: 767px) 46vw, 23vw" />
              <div>
                <h2>{category}</h2>
                <span>Shop Now <Icon name="arrow" /></span>
              </div>
            </Link>
          )
        })}
      </section>

      <section className="velora-essentials" aria-labelledby="essentials-title">
        <div className="v-collection-image">
          <Image src="/velora/home/collection.webp" alt="Layered gold rings on sunlit stone" fill sizes="(max-width: 767px) 100vw, 68vw" />
        </div>
        <div className="v-collection-copy">
          <p className="velora-eyebrow">Essentials Collection</p>
          <h2 id="essentials-title">The Essentials</h2>
          <p>Modern classics designed for everyday wear.<br />Effortless, versatile, and always in style.</p>
          <Link href="/collections/essentials" className="velora-button">
            Explore Essentials <Icon name="arrow" />
          </Link>
        </div>
      </section>

      <Featured products={products} preview={preview} />
      <Benefits preview={preview} />

      <section id="our-story" className="velora-story" aria-labelledby="story-title">
        <div className="velora-photo">
          <Image src="/velora/home/packaging.webp" alt="VELORA gift box with a ribbon, jewelry pouch and note" fill sizes="(max-width: 767px) 100vw, 52vw" />
        </div>
        <div className="v-story-copy">
          <p className="velora-eyebrow">Our Story</p>
          <h2 id="story-title">More Than Jewelry</h2>
          <p>VELORA was born from a simple belief — that everyday moments deserve a touch of elegance. We create timeless, thoughtfully designed jewelry for modern women to express their style, confidence, and individuality.</p>
          <Link href="/guide/story" className="velora-button">Discover Our Story <Icon name="arrow" /></Link>
        </div>
      </section>
      <Community />
    </div>
  )
}
