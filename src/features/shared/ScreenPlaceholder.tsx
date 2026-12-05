import { Panel } from "@/components/common"

/** Temporary body for screens that aren't built yet. */
export function ScreenPlaceholder({ reference, contents }: { reference: string; contents: string }) {
  return (
    <Panel className="grid min-h-[320px] place-items-center border-dashed px-6 py-10 text-center">
      <div className="max-w-md">
        <p className="eyebrow">Placeholder</p>
        <p className="mt-2 text-ink-2">{contents}</p>
        <p className="num mt-3 text-[12px] text-ink-3">reference/{reference}</p>
      </div>
    </Panel>
  )
}
