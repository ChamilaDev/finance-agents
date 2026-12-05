import { useId, useState } from "react"
import { toast } from "sonner"

import { Panel } from "@/components/common"
import { Switch } from "@/components/ui/switch"
import { teamLimits } from "@/data/mock-data"

export function TeamLimits({ className }: { className?: string }) {
  const id = useId()
  const [limits, setLimits] = useState(() => teamLimits.map((limit) => limit.on))

  return (
    <Panel className={className} aria-labelledby={`${id}-title`}>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <h2 id={`${id}-title`}>Team-wide limits</h2>
          <p className="mt-1 text-[12.5px] leading-[18px] text-ink-2">Rules every agent follows, whatever its own settings say.</p>
        </div>
        <ul>
          {teamLimits.map((limit, index) => (
            <li key={limit.label} className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
              <label htmlFor={`${id}-${index}`} className="cursor-pointer text-[12.5px] leading-[18px]">
                {limit.label}
              </label>
              <Switch
                id={`${id}-${index}`}
                checked={limits[index]}
                onCheckedChange={(on) => {
                  setLimits((current) => current.map((value, i) => (i === index ? on : value)))
                  toast(on ? "Limit turned on for every agent." : "Limit turned off for every agent.", { description: limit.label })
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}
