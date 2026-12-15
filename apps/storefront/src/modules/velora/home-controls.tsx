"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "@modules/common/components/localized-client-link"
import Image from "@modules/common/components/store-image"
import { Icon } from "./icons"

const slides = [
  {
    image: "home/campaign", alt: "Gold hoops and layered necklaces in the afternoon sun",
    label: "Fine Everyday Jewelry", title: <><span>Elegance in</span> <span>Every Moment.</span></>,
    description: <>Timeless pieces for the modern woman —<br />refined, versatile, and made to be worn every day.</>,
    action: "Shop the Collection", href: "/collections/essentials",
  },
  {
    image: "essentials", alt: "Pavé hoops, bracelets and pendants on silk and stone",
    label: "The Essentials", title: <><span>A little</span> <span>more shine.</span></>,
    description: <>Pair a fine chain with a hint of pavé.<br />Discover the pieces we keep coming back to.</>,
    action: "Shop Best Sellers", href: "/#best-sellers",
  },
  {
    image: "story", alt: "A pendant nestled in a VELORA box",
    label: "The Gift Edit", title: <><span>A moment</span> <span>to remember.</span></>,
    description: <>A delicate pendant, a pair of hoops.<br />Find a piece that feels like her.</>,
    action: "Explore Gifts", href: "/guide/gifts",
  },
]

export function Hero() {
  const [active, setActive] = useState(0)
  const slide = slides[active]
  return (
    <section className="velora-hero" aria-label="Featured collections" aria-roledescription="carousel" data-slide={active}>
      <div className="velora-hero-image">
        <Image src={`/velora/${slide.image}.webp`} alt={slide.alt} fill preload={active === 0} loading={active ? "eager" : undefined} sizes="(max-width: 767px) 135vw, 76vw" />
      </div>
      <div className="velora-hero-copy" aria-live="polite" aria-atomic="true">
        <p className="velora-eyebrow">{slide.label}</p>
        <h1 id="velora-title">{slide.title}</h1>
        <p className="velora-hero-description">{slide.description}</p>
        <Link href={slide.href} className="velora-button">{slide.action}<Icon name="arrow" /></Link>
      </div>
      <div className="v-slide-dots">
        {slides.map(({ label }, index) => (
          <button type="button" key={label} aria-label={`Show ${label}`} aria-pressed={active === index} onClick={() => setActive(index)} />
        ))}
      </div>
    </section>
  )
}

const savedChange = "velora:saved-change"
function subscribe(listener: () => void) {
  window.addEventListener(savedChange, listener)
  window.addEventListener("storage", listener)
  return () => {
    window.removeEventListener(savedChange, listener)
    window.removeEventListener("storage", listener)
  }
}

export function SavePiece({ id, name }: { id: string; name: string }) {
  const key = `velora:saved:${id}`
  const [error, setError] = useState(false)
  const saved = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(key) === "1" } catch { return false }
  }, () => false)
  const toggle = () => {
    try {
      if (saved) localStorage.removeItem(key)
      else localStorage.setItem(key, "1")
      window.dispatchEvent(new Event(savedChange))
      setError(false)
    } catch {
      setError(true)
    }
  }
  return (
    <>
      <button type="button" className="v-save" aria-label={`Save ${name} on this device`} aria-pressed={saved} onClick={toggle}>
        <Icon name="heart" />
      </button>
      {error && <span role="alert">Your browser blocked saving this piece.</span>}
    </>
  )
}

export function Community() {
  const [showNote, setShowNote] = useState(false)
  return (
    <section className="v-community" aria-labelledby="community-title">
      <div className="v-community-photo">
        <Image src="/velora/home/community.webp" alt="" sizes="(max-width: 767px) 100vw, 52vw" fill />
      </div>
      <div className="v-community-copy">
        <h2 id="community-title">Join the VELORA Community</h2>
        <p>Be the first to discover new collections, exclusive offers, and style inspiration.</p>
        <form onSubmit={(event) => { event.preventDefault(); setShowNote(true) }}>
          <input type="email" aria-label="Email address" aria-describedby="signup-status" placeholder="Enter your email" required autoComplete="email" onFocus={() => setShowNote(true)} />
          <button type="submit" aria-label="Join the VELORA Community"><Icon name="arrow" /></button>
        </form>
        <p id="signup-status" role="status">{showNote && "Email signup is coming soon. No address has been saved."}</p>
      </div>
    </section>
  )
}
