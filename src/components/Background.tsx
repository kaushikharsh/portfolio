import { useEffect, useRef } from 'react'
import { createMessageGrid } from '../grid/messageGrid'
import type { Theme } from '../useTheme'

const CELL = 16
const TRAIL = 9

export function Background({ playing, theme }: { playing: boolean; theme: Theme }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const grid = useRef<ReturnType<typeof createMessageGrid>>(null)

  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx = context
    // Canvas needs resolved colours, so the stylesheet hands them over as real properties.
    const style = getComputedStyle(canvas)
    const dotColor = style.color
    const messageColor = style.borderTopColor
    let frame = 0
    let last = 0
    let clock = 0

    function resize() {
      const { clientWidth: width, clientHeight: height } = canvas
      const scale = Math.min(devicePixelRatio, 2)
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)]
      if (!grid.current || canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        grid.current = createMessageGrid(Math.ceil(width / CELL), Math.ceil(height / CELL))
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      draw()
    }

    function square(col: number, row: number, size: number) {
      ctx.fillRect(col * CELL + (CELL - size) / 2, row * CELL + (CELL - size) / 2, size, size)
    }

    function draw() {
      if (!grid.current) return
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)

      for (const dot of grid.current.dots) {
        ctx.fillStyle = dotColor
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(clock / 1400 + dot.phase)
        ctx.beginPath()
        ctx.arc(dot.col * CELL + CELL / 2, dot.row * CELL + CELL / 2, dot.size, 0, Math.PI * 2)
        ctx.fill()
        if (dot.glow > 0) {
          ctx.fillStyle = messageColor
          ctx.globalAlpha = dot.glow
          square(dot.col, dot.row, 4 + dot.glow * 3)
        }
      }

      ctx.fillStyle = messageColor
      for (const message of grid.current.messages) {
        for (let i = 0; i < TRAIL; i++) {
          const { col, row } = message.at(i * 0.6)
          ctx.globalAlpha = (1 - i / TRAIL) ** 2
          square(col, row, i === 0 ? 5 : 3)
        }
      }
      ctx.globalAlpha = 1
    }

    function tick(now: number) {
      const ms = last ? Math.min(50, now - last) : 0
      last = now
      clock += ms
      grid.current?.step(ms)
      draw()
      frame = requestAnimationFrame(tick)
    }

    // Browsers already stop animation frames in hidden tabs; the 50ms cap absorbs the gap.
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (playing) frame = requestAnimationFrame(tick)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [playing, theme])

  return <canvas ref={ref} className="background" aria-hidden="true" />
}
