import type { Metadata } from "next"
import { Suspense } from "react"

import { TableCard } from "@/components/ers/table-card"

export const metadata: Metadata = {
  title: "ERS table card",
  description: "The slaps that count tonight, readable from across the table.",
}

export default function Page() {
  return (
    <Suspense>
      <TableCard />
    </Suspense>
  )
}
