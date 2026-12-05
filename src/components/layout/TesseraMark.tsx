import { cn } from "@/lib/utils"

type TesseraMarkProps = {
  className?: string
  /** "dark" for the always-dark sidebar and login panel, "theme" to follow the page theme. */
  surface?: "dark" | "theme"
}

/** 2×2 tile mark; the top-right tile is lime. */
export function TesseraMark({ className, surface = "dark" }: TesseraMarkProps) {
  const tile = surface === "dark" ? "fill-sidebar-strong" : "fill-ink"
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" className={cn("size-6 shrink-0", className)}>
      <rect x="0" y="0" width="12" height="12" rx="3" className={tile} />
      <rect x="14" y="0" width="12" height="12" rx="3" className="fill-lime" />
      <rect x="0" y="14" width="12" height="12" rx="3" className={tile} opacity=".35" />
      <rect x="14" y="14" width="12" height="12" rx="3" className={tile} />
    </svg>
  )
}
