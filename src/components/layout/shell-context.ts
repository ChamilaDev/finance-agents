import { useOutletContext } from "react-router-dom"

export type ShellContext = {
  /** Opens the "Search or ask Tessera" command palette. */
  openSearch: () => void
}

/** Shell actions for pages rendered inside AppShell. */
export function useShell(): ShellContext {
  return useOutletContext<ShellContext>()
}
