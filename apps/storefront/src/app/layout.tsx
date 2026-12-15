import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"
import "styles/velora.css"
import "styles/velora-home.css"


export const metadata: Metadata = {
  icons: { icon: "/favicon.ico" },
  robots: process.env.VELORA_STOREFRONT_PUBLIC === "true" ? undefined : { index: false, follow: false },
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <head>
        <link rel="ucp" href="/.well-known/ucp" />
      </head>
      <body>
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
