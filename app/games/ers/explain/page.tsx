import type { Metadata } from "next"
import { Suspense } from "react"

import { ErsExplain } from "@/components/ers/explain"

export const metadata: Metadata = {
  title: "ERS explained",
  description:
    "Egyptian Rat Screw for a new player, one short screen at a time.",
}

export default function Page() {
  return (
    <Suspense>
      <ErsExplain />
    </Suspense>
  )
}
