import { Link } from "react-router-dom"
import { toast } from "sonner"

import { Num, Panel, PanelHeader, StatusTag } from "@/components/common"
import { Button } from "@/components/ui/button"
import { waitingOnYou } from "@/data/mock-data"

export function WaitingOnYou({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <PanelHeader title="Waiting on you" action={<Num className="text-[12.5px] text-ink-2">{waitingOnYou.length}</Num>} />
      <ol>
        {waitingOnYou.map((item) => {
          const isMoney = item.amount.startsWith("£")
          return (
            <li key={item.title} className="flex flex-col gap-2 border-b border-line px-5 py-4 last:border-b-0">
              <div className="flex items-center justify-between gap-3">
                <StatusTag label={item.tag} tone={item.tone} />
                {isMoney ? (
                  <Num className="font-semibold text-ink">{item.amount}</Num>
                ) : (
                  <span className="text-[12.5px] text-ink-2">{item.amount}</span>
                )}
              </div>
              <p>
                <span className="font-semibold text-ink">{item.title}</span>
                <br />
                <span className="text-[12.5px] leading-[18px] text-ink-2">{item.context}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button asChild size="sm" variant={item.primary ? "main" : "line"}>
                  <Link to={item.to}>{item.action}</Link>
                </Button>
                {item.primary ? (
                  <Button
                    size="sm"
                    variant="text"
                    onClick={() => toast("Calling Mossgrove Textiles on the number on file isn’t part of the demo.")}
                  >
                    Call supplier
                  </Button>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </Panel>
  )
}
