// Light / dark theme. Sets `.dark` on <html>, remembers an explicit choice in localStorage
// and otherwise follows the system setting (and keeps following it if it changes).
import { useCallback, useSyncExternalStore } from "react"

export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "tessera-theme"

const listeners = new Set<() => void>()
const systemQuery = (): MediaQueryList | null =>
  typeof window === "undefined" ? null : window.matchMedia("(prefers-color-scheme: dark)")

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark"
}

/** The theme the user picked, or null if they never chose one. */
export function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

export function getSystemTheme(): Theme {
  return systemQuery()?.matches ? "dark" : "light"
}

/** The theme currently in effect: stored choice first, then the system setting. */
export function getTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme()
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}

function emit(): void {
  applyTheme(getTheme())
  listeners.forEach((listener) => listener())
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  emit()
}

export function toggleTheme(): void {
  setTheme(getTheme() === "dark" ? "light" : "dark")
}

/** Forget the explicit choice and follow the system setting again. */
export function clearTheme(): void {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY)
  } catch {
    // ignore
  }
  emit()
}

let initialised = false

/** Call once before rendering. Applies the theme and tracks system and cross-tab changes. */
export function initTheme(): void {
  applyTheme(getTheme())
  if (initialised) return
  initialised = true
  systemQuery()?.addEventListener("change", () => {
    if (getStoredTheme() === null) emit()
  })
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) emit()
  })
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** React hook: the current theme plus setters. Re-renders when the theme changes. */
export function useTheme(): { theme: Theme; setTheme: (theme: Theme) => void; toggleTheme: () => void } {
  const theme = useSyncExternalStore(subscribe, getTheme, (): Theme => "light")
  return {
    theme,
    setTheme: useCallback((next: Theme) => setTheme(next), []),
    toggleTheme: useCallback(() => toggleTheme(), []),
  }
}
