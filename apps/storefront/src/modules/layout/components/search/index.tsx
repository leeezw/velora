"use client"

import { Icon } from "@modules/velora/icons"
import Link from "next/link"
import { useParams } from "next/navigation"
import { lazy, Suspense, useState } from "react"
import useToggleState from "@lib/hooks/use-toggle-state"

const SearchOverlay = lazy(() => import("./overlay"))

export default function Search() {
  const { state: isOpen, open, close } = useToggleState()
  const [hasOpened, setHasOpened] = useState(false)
  const { countryCode } = useParams<{ countryCode: string }>()

  return (
    <>
      <Link
        href={`/${countryCode}/search`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          setHasOpened(true)
          open()
        }}
        prefetch={false}
        aria-label="Search products"
        className="flex items-center hover:text-ui-fg-base"
        data-testid="nav-search-button"
      >
        <Icon name="search" />
      </Link>
      {hasOpened && (
        <Suspense fallback={null}>
          <SearchOverlay isOpen={isOpen} close={close} />
        </Suspense>
      )}
    </>
  )
}
