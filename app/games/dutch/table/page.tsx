import type { Metadata } from "next"
import { Suspense } from "react"

import { TableCard } from "@/components/dutch/table-card"

export const metadata: Metadata = {
  title: "Dutch table card",
  description: "Special cards and points, readable from across the table.",
}

export default function Page() {
  return (
    <Suspense>
      <TableCard />
    </Suspense>
  )
}
