import { Plus } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export function AddAgentCard() {
  return (
    <article className="flex flex-col items-start justify-center gap-3 rounded-lg border border-dashed border-line-strong p-5">
      <span aria-hidden="true" className="grid size-11 place-items-center rounded-lg bg-sunken text-ink-2">
        <Plus className="size-5" strokeWidth={1.9} />
      </span>
      <h2>Add an agent</h2>
      <p className="text-[12.5px] leading-[18px] text-ink-2">Payroll checks and VAT returns are in early access.</p>
      <Button size="sm" variant="line" onClick={() => toast("Browsing agents isn’t part of the demo.")}>
        Browse agents
      </Button>
    </article>
  )
}
