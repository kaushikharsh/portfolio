import { type RefObject, useEffect } from 'react'
import { courierPosition } from './courierPosition'

/** One courier drives every track inside `page` in turn, as the visitor scrolls. */
export function useCourier(page: RefObject<HTMLElement | null>, playing: boolean) {
  // Scroll drives the DOM directly: a React render per scroll event would be wasted work.
  useEffect(() => {
    if (!playing) return
    const tracks = [...page.current!.querySelectorAll<HTMLElement>('[data-track]')].map((road) => ({
      road,
      courier: road.querySelector<SVGElement>('.courier')!,
      messages: [...road.querySelectorAll<HTMLElement>('.message')],
    }))
    let frame = 0

    function update() {
      frame = 0
      const position = courierPosition(tracks.map(({ road }) => road.getBoundingClientRect().top), innerHeight)
      tracks.forEach(({ road, courier, messages }, i) => {
        const here = position?.road === i
        const progress = here ? position.progress : position && i < position.road ? 1 : 0
        const rear = progress * (road.clientWidth - courier.clientWidth)
        road.toggleAttribute('data-courier', here)
        road.style.setProperty('--progress', String(progress))
        for (const message of messages) {
          message.toggleAttribute('data-waiting', message.offsetLeft + message.offsetWidth > rear)
        }
      })
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      for (const { road, messages } of tracks) {
        road.removeAttribute('data-courier')
        for (const message of messages) message.removeAttribute('data-waiting')
      }
    }
  }, [page, playing])
}
