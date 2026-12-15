import { notFound } from "next/navigation"
import Link from "@modules/common/components/localized-client-link"
import Image from "@modules/common/components/store-image"
import { Icon } from "@modules/velora/icons"

type Guide = { title: string; photo: string; text: string; link: string; action: string }
const guides: Record<string, Guide> = {
  gifts: {
    title: "The Gift Edit", photo: "story",
    text: "A coin pendant for the friend who collects little keepsakes. A pair of curved hoops for the one who puts her hair up before coffee. Start with the piece you can already picture her wearing.",
    link: "/collections/essentials", action: "Explore gifts",
  },
  signature: {
    title: "The Signature", photo: "rings",
    text: "A single band, folded into a soft twist. Wear it alone to bring the curve into focus, or pair it with a slender bangle.",
    link: "/categories/rings", action: "Explore rings",
  },
  journal: {
    title: "The VELORA Journal", photo: "hero",
    text: "How to layer necklaces. Start with a short, delicate chain at the collarbone. Add a pendant a little lower, leaving space between the two. For an open neckline, let the longer chain follow the line of your shirt.",
    link: "/categories/necklaces", action: "Shop necklaces",
  },
  story: {
    title: "More Than Jewelry", photo: "essentials",
    text: "Our favorite pieces are the ones we reach for on an ordinary morning. A pair of hoops by the mirror. A pendant that rests just above the collar. VELORA began with a love for those small rituals and the way they become part of a personal style.",
    link: "/collections/essentials", action: "Explore Essentials",
  },
  care: {
    title: "Materials & Care", photo: "pave",
    text: "Keep each piece in a separate soft pouch. Remove jewelry before swimming, showering or applying perfume. Wipe it gently with a soft, dry cloth after wear. Check each product page for available material details.",
    link: "/store", action: "Explore the collection",
  },
  sustainability: {
    title: "Sustainability", photo: "bracelets",
    text: "A good place to start is caring for the pieces you already wear. Keeping jewelry dry and storing it separately helps prevent scratches. Sourcing and packaging information will be shared when confirmed.",
    link: "/guide/care", action: "Read our care guide",
  },
  faq: {
    title: "Frequently Asked Questions", photo: "necklaces",
    text: "Where can I choose a size? Select a piece to see the available sizes. How do I apply a discount code? Enter it in your shopping bag before checkout. Where can I see my orders? Sign in to your account to view your order history.",
    link: "/account", action: "My account",
  },
}
type Props = { params: Promise<{ topic: string }> }

function guide(topic: string) {
  if (!Object.hasOwn(guides, topic)) notFound()
  return guides[topic]
}

export async function generateMetadata({ params }: Props) {
  return { title: guide((await params).topic).title + " | VELORA" }
}

export default async function GuidePage({ params }: Props) {
  const article = guide((await params).topic)
  return (
    <article className="v-guide">
      <div className="velora-photo">
        <Image src={`/velora/${article.photo}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, 48vw" />
      </div>
      <div>
        <p className="velora-eyebrow">VELORA</p>
        <h1>{article.title}</h1>
        <p>{article.text}</p>
        <Link className="velora-button" href={article.link}>{article.action}<Icon name="arrow" /></Link>
      </div>
    </article>
  )
}
