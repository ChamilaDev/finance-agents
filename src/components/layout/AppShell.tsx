import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import { Menu, Search } from "lucide-react"

import { AgentPanelHost } from "./AgentPanelHost"
import { CommandPalette } from "./CommandPalette"
import { Sidebar } from "./Sidebar"
import { TesseraMark } from "./TesseraMark"
import type { ShellContext } from "./shell-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { useMediaQuery } from "@/lib/use-media-query"

/**
 * Sidebar + content column, no top bar.
 * ≥1280px: full 232px sidebar · 768–1279px: 64px icon rail · <768px: sidebar in a Sheet behind a menu button.
 */
export function AppShell() {
  const wide = useMediaQuery("(min-width: 1280px)")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const openSearch = () => {
    setMobileOpen(false)
    setSearchOpen(true)
  }

  return (
    <div className="flex min-h-svh">
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-btn px-3 py-2 text-btn-text focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-svh shrink-0 border-r border-sidebar md:block dark:border-sidebar-line">
        <Sidebar collapsed={!wide} onOpenSearch={openSearch} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Below 768px only: the sidebar lives in a Sheet, opened from here. */}
        <div className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-surface px-3 md:hidden">
          <Button variant="text" size="icon" aria-label="Open navigation" onClick={() => setMobileOpen(true)}>
            <Menu strokeWidth={1.9} />
          </Button>
          <TesseraMark surface="theme" className="size-5" />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">Tessera</span>
          <Button variant="text" size="icon" aria-label="Search or ask Tessera" className="ml-auto" onClick={openSearch}>
            <Search strokeWidth={1.9} />
          </Button>
        </div>

        <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          <Outlet context={{ openSearch } satisfies ShellContext} />
        </main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="data-[side=left]:w-[232px] data-[side=left]:border-sidebar-line data-[side=left]:sm:max-w-[232px]"
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Main navigation for Tessera</SheetDescription>
          <Sidebar collapsed={false} onOpenSearch={openSearch} onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      <AgentPanelHost />
    </div>
  )
}
