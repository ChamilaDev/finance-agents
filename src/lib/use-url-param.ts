import { useCallback } from "react"
import { useSearchParams } from "react-router-dom"

/** A string kept in the URL query (e.g. ?q=INV-2207), so links and the command palette can set it. */
export function useUrlParam(key: string): [string, (value: string) => void] {
  const [params, setParams] = useSearchParams()
  const value = params.get(key) ?? ""
  const setValue = useCallback(
    (next: string) =>
      setParams(
        (previous) => {
          const updated = new URLSearchParams(previous)
          if (next) updated.set(key, next)
          else updated.delete(key)
          return updated
        },
        { replace: true }
      ),
    [key, setParams]
  )
  return [value, setValue]
}

/** Case-insensitive "does any of these fields contain the query". */
export function matchesQuery(query: string, ...fields: string[]): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return fields.some((field) => field.toLowerCase().includes(needle))
}
