import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/** Follows the system until the visitor picks a theme, then remembers the pick. */
export function useTheme() {
  // The server renders dark; the visitor's real theme is read after mount.
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: light)')
    const read = () => {
      const picked = document.documentElement.dataset.theme
      setTheme(picked === 'light' || picked === 'dark' ? picked : system.matches ? 'light' : 'dark')
    }
    read()
    system.addEventListener('change', read)
    return () => system.removeEventListener('change', read)
  }, [])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the pick still applies to this visit.
    }
    setTheme(next)
  }

  return { theme, toggle }
}
