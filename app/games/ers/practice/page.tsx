import type { Metadata } from "next"
import { Suspense } from "react"

import { ErsPractice } from "@/components/ers/practice"

export const metadata: Metadata = {
  title: "ERS practice round",
  description: "A guided first round of Egyptian Rat Screw with real cards.",
}

export default function Page() {
  return (
    <Suspense>
      <ErsPractice />
    </Suspense>
  )
}
