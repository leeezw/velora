"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Icon } from "./icons"

const networks = ["instagram", "tiktok", "pinterest", "facebook", "youtube"] as const

export default function Connections() {
  const [notice, setNotice] = useState("")
  const { countryCode } = useParams<{ countryCode: string }>()
  return (
    <div className="v-connections">
      <h2>Stay Connected</h2>
      <div className="v-socials">
        {networks.map((network) => (
          <button key={network} type="button" aria-label={network} onClick={() => setNotice("Social profiles are coming soon.")}>
            <Icon name={network} />
          </button>
        ))}
      </div>
      {notice && <p role="status">{notice}</p>}
      <details>
        <summary><span className="v-country" aria-hidden="true" />{countryCode === "us" ? "USD $" : countryCode.toUpperCase()} <Icon name="down" /></summary>
        <p>United States · US Dollar</p>
      </details>
    </div>
  )
}
