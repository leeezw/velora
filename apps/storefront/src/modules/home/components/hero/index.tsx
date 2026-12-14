import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  { name: "Earrings", subtitle: "A little everyday glow", className: "velora-category--earrings" },
  { name: "Necklaces", subtitle: "Layers of meaning", className: "velora-category--necklaces" },
  { name: "Rings", subtitle: "Made to be yours", className: "velora-category--rings" },
  { name: "Bracelets", subtitle: "The finishing touch", className: "velora-category--bracelets" },
]

export default function Hero() {
  return (
    <div className="velora-home">
      <section className="velora-hero" aria-labelledby="velora-hero-title">
        <div className="velora-hero__copy">
          <span className="velora-eyebrow">FINE EVERYDAY JEWELRY</span>
          <h1 id="velora-hero-title">Elegance in<br /><em>Every Moment.</em></h1>
          <p>Considered pieces for the everyday. Discover the quiet beauty of jewelry that feels like you.</p>
          <LocalizedClientLink href="/store" className="velora-button velora-button--dark">
            Shop the collection <span aria-hidden="true">↗</span>
          </LocalizedClientLink>
          <span className="velora-hero__index">THE EVERYDAY EDIT · 01 / 04</span>
        </div>
        <div className="velora-hero__photo" role="img" aria-label="Editorial jewelry still life with warm golden details">
          <span className="velora-hero__photo-label">THE ART OF EVERYDAY</span>
        </div>
      </section>

      <section className="velora-section velora-categories" aria-labelledby="velora-categories-heading">
        <div className="velora-section-heading">
          <div>
            <span className="velora-eyebrow">FIND YOUR SIGNATURE</span>
            <h2 id="velora-categories-heading">A piece for every feeling.</h2>
          </div>
          <LocalizedClientLink href="/store" className="velora-text-link">Explore all jewelry <span aria-hidden="true">↗</span></LocalizedClientLink>
        </div>
        <div className="velora-category-grid">
          {categories.map((category) => (
            <LocalizedClientLink key={category.name} href="/store" className={`velora-category ${category.className}`}>
              <span className="velora-category__image" aria-hidden="true" />
              <span className="velora-category__info">
                <strong>{category.name}</strong>
                <span>{category.subtitle}</span>
                <span className="velora-category__arrow" aria-hidden="true">↗</span>
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </section>

      <section className="velora-story" id="our-story" aria-labelledby="velora-story-title">
        <div className="velora-story__photo" role="img" aria-label="Minimal gold jewelry on a warm neutral background" />
        <div className="velora-story__copy">
          <span className="velora-eyebrow">THE VELORA PHILOSOPHY</span>
          <h2 id="velora-story-title">Jewelry for<br /><em>your kind of beautiful.</em></h2>
          <p>We believe the pieces you reach for every day should feel just as special as the moments you save them for. An understated expression of your own style, worn your way.</p>
          <LocalizedClientLink href="/store" className="velora-text-link">Discover the collection <span aria-hidden="true">↗</span></LocalizedClientLink>
        </div>
      </section>
    </div>
  )
}
