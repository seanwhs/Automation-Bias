import { useEffect, useState } from 'react'

// Tiny localStorage-backed state so quiz, game and reading progress survive reloads.
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or blocked; the page still works in memory */
    }
  }, [key, value])
  return [value, setValue] as const
}
