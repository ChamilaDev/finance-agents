import { Moon, Sun } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { company } from "@/data/mock-data"
import { gbpCompact, signedGbp } from "@/lib/format"
import { useTheme } from "@/lib/theme"

// Temporary start page until the AppShell and routes are built.
export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className="mx-auto max-w-[1360px] px-10 pt-8 pb-14">
      <p className="eyebrow">Project set up</p>
      <h1 className="mt-1">Tessera</h1>
      <p className="mt-1 text-ink-2">
        Finance operations for {company.name}. Cash on hand <span className="num text-ink">{gbpCompact(3_180_000)}</span>,
        net cash flow <span className="num text-pos">{signedGbp(174_000, { compact: true })}</span>.
      </p>
      <div className="mt-6 flex gap-2">
        <Button onClick={() => toast("Nothing is sent anywhere: this is a demo.")}>Ask Tessera</Button>
        <Button variant="line" onClick={toggleTheme}>
          {theme === "dark" ? <Sun strokeWidth={1.9} /> : <Moon strokeWidth={1.9} />}
          {theme === "dark" ? "Light theme" : "Dark theme"}
        </Button>
      </div>
    </main>
  )
}
