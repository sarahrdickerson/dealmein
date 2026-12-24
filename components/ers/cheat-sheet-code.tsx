"use client"

import { QrCodeIcon } from "lucide-react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"

import { TableDialog } from "@/components/ers/table-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { ersHref, type ErsRules } from "@/lib/games/ers"

/** Rendered only once the dialog opens, so the page address is available. */
function Code({ href }: { href: string }) {
  return (
    <div className="mx-auto w-full max-w-72 rounded-2xl bg-(--playing-card) p-4">
      <QRCodeSVG
        value={new URL(href, window.location.origin).toString()}
        title="Code for the cheat sheet"
        className="h-auto w-full"
        bgColor="var(--playing-card)"
        fgColor="var(--playing-card-black)"
      />
    </div>
  )
}

export function CheatSheetCode({
  rules,
  className,
}: {
  rules: ErsRules
  className?: string
}) {
  const href = ersHref("/sheet", rules)
  return (
    <TableDialog
      trigger={
        <Button variant="outline" className={className}>
          <QrCodeIcon data-icon="inline-start" />
          Cheat sheet
        </Button>
      }
      title="Scan for the cheat sheet"
      description="Point a phone camera here to get tonight’s rules. No app or account needed."
    >
      <Code href={href} />
      <Link href={href} className={buttonVariants({ variant: "link" })}>
        Open it on this phone
      </Link>
    </TableDialog>
  )
}
