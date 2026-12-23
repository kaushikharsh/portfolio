import { useEffect, useState } from 'react'

/** Motion starts on, unless the visitor's system asks for less of it. */
export function useMotion() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const read = () => setPlaying(!reduced.matches)
    read()
    reduced.addEventListener('change', read)
    return () => reduced.removeEventListener('change', read)
  }, [])

  return { playing, toggle: () => setPlaying((on) => !on) }
}
