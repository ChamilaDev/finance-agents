import { Eyebrow, Money, Panel, PanelHeader } from "@/components/common"
import { spendMosaic } from "@/data/mock-data"
import { cn } from "@/lib/utils"

type Tile = (typeof spendMosaic)[number]

const CHANGE_TONE = { pos: "text-pos", neg: "text-neg" } as const

/** Splits "19% · +14% timber prices" so the change figure can wear its tone. */
function TileNote({ tile }: { tile: Tile }) {
  if (!("note" in tile)) return null
  const tone = "noteTone" in tile ? CHANGE_TONE[tile.noteTone] : undefined
  const match = tone ? /([+−-]\d+(?:\.\d+)?%)/.exec(tile.note) : null
  if (!match) return <>{tile.note}</>
  const before = tile.note.slice(0, match.index)
  const after = tile.note.slice(match.index + match[0].length)
  return (
    <>
      {before}
      <span className={cn("num", tone)}>{match[0]}</span>
      {after}
    </>
  )
}

function MosaicTile({ tile }: { tile: Tile }) {
  const span = { gridColumn: `span ${tile.cols} / span ${tile.cols}`, gridRow: `span ${tile.rows} / span ${tile.rows}` }

  if (tile.style === "ink") {
    return (
      <li style={span} className="flex min-w-0 flex-col justify-between rounded-md bg-ink p-4 text-bg">
        <p className="text-[11px] leading-4 font-semibold tracking-[0.08em] uppercase opacity-70">{tile.label}</p>
        <div>
          <Money amount={tile.amount} whole className="block text-[28px] leading-[34px] font-medium" />
          <p className="text-[11.5px] leading-4 opacity-70">
            <TileNote tile={tile} />
          </p>
        </div>
      </li>
    )
  }

  if (tile.style === "emerald") {
    return (
      <li style={span} className="flex min-w-0 flex-col justify-between rounded-md bg-emerald-soft p-3.5">
        <Eyebrow className="text-emerald-text">{tile.label}</Eyebrow>
        <div>
          <Money amount={tile.amount} whole className="block text-[22px] leading-7 font-medium text-ink" />
          <p className="text-[11.5px] leading-4 text-ink-2">
            <TileNote tile={tile} />
          </p>
        </div>
      </li>
    )
  }

  const small = tile.cols === 1
  return (
    <li style={span} className="flex min-w-0 items-end justify-between gap-2 rounded-md bg-sunken p-3">
      <div className="min-w-0">
        <Eyebrow className="line-clamp-2">{tile.label}</Eyebrow>
        <Money amount={tile.amount} whole className={cn("block font-medium text-ink", small && "text-[12.5px]")} />
      </div>
      {"change" in tile ? (
        <span className={cn("num shrink-0 text-[11.5px] leading-4", CHANGE_TONE[tile.changeTone])}>{tile.change}</span>
      ) : null}
    </li>
  )
}

/** "Where the money went": a 6-column grid of 84px rows, each tile spanning its share. */
export function SpendMosaic({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <PanelHeader
        title="Where the money went"
        action={<span className="text-[12.5px] text-ink-2">December so far · change vs November</span>}
      />
      <ul aria-label="Spend by category, December so far" className="grid auto-rows-[84px] grid-cols-6 gap-1.5 p-4">
        {spendMosaic.map((tile) => (
          <MosaicTile key={tile.label} tile={tile} />
        ))}
      </ul>
    </Panel>
  )
}
