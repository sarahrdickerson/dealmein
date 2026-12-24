import { cn } from "@/lib/utils"

export function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Screen({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <main
      className={cn(
        "mx-auto flex min-h-svh w-full max-w-xl flex-col gap-8 px-5 pt-5 pb-8",
        className
      )}
    >
      {children}
    </main>
  )
}
