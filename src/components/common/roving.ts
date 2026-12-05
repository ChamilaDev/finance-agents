import type * as React from "react"

/**
 * Arrow-key / Home / End navigation for a group of options (radio group or tab list).
 * Returns the index to select, or null if the key is not a navigation key.
 */
export function rovingIndex(event: React.KeyboardEvent, index: number, count: number): number | null {
  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      return (index + 1) % count
    case "ArrowLeft":
    case "ArrowUp":
      return (index - 1 + count) % count
    case "Home":
      return 0
    case "End":
      return count - 1
    default:
      return null
  }
}

/** Focus the option at `index` among the siblings of the event target that share its role. */
export function focusSibling(event: React.KeyboardEvent<HTMLElement>, index: number): void {
  const role = event.currentTarget.getAttribute("role")
  const group = event.currentTarget.parentElement
  if (!role || !group) return
  group.querySelectorAll<HTMLElement>(`:scope > [role="${role}"]`)[index]?.focus()
}
