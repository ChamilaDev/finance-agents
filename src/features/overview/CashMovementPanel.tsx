import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

import { AgentNote } from "@/components/common"
import { Button } from "@/components/ui/button"
import { novaOverviewNote } from "@/data/mock-data"
import { CashMovementPanel as CashPanel } from "@/features/cash/CashMovementPanel"

/** Overview version of the cash panel, with Nova's note underneath. */
export function CashMovementPanel({ className }: { className?: string }) {
  const navigate = useNavigate()
  return (
    <CashPanel className={className} subtitle="Money in and out each day, with Nova’s 7-day forecast">
      <AgentNote
        agent="nova"
        className="mx-5 mt-2 mb-5"
        updated="9 min ago"
        actions={
          <>
            <Button size="sm" variant="line" onClick={() => navigate("/cash")}>
              See the forecast
            </Button>
            <Button
              size="sm"
              variant="text"
              onClick={() => toast("Nova: a slow December from two hotel clients is the main risk to your £2.6M cash floor.")}
            >
              Why this matters
            </Button>
          </>
        }
      >
        {novaOverviewNote}
      </AgentNote>
    </CashPanel>
  )
}
