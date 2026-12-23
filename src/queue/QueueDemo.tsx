import { useEffect, useState, type CSSProperties } from 'react'
import { finishTime, type Lane, REQUESTS, requestStates } from './queueModel'

const LAST = finishTime('direct')
const lanes: { lane: Lane; title: string; workers: number }[] = [
  { lane: 'direct', title: 'One at a time', workers: 1 },
  { lane: 'queue', title: 'Through a queue, two workers', workers: 2 },
]

export function QueueDemo({ playing }: { playing: boolean }) {
  const [elapsed, setElapsed] = useState(-1)
  const [run, setRun] = useState(0)
  const running = run > 0 && elapsed < LAST

  useEffect(() => {
    if (run === 0) return
    if (!playing) {
      setElapsed(LAST) // With motion paused, go straight to the outcome.
      return
    }
    const began = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      // Steps of 100ms are enough for the model, and React skips repeated values.
      const next = Math.min(LAST, Math.max(0, Math.floor((now - began) / 100) * 100))
      setElapsed(next)
      if (next < LAST) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [run, playing])

  function send() {
    setElapsed(0)
    setRun((n) => n + 1)
  }

  return (
    <div className="demo">
      <div className="demo-bar">
        <button type="button" onClick={send}>
          {run === 0 ? `Send ${REQUESTS} requests` : 'Send again'}
        </button>
        <p role="status">
          {run > 0 && !running
            ? `The queue took ${seconds(finishTime('queue'))} instead of ${seconds(LAST)}, about 90% more requests per second.`
            : ''}
        </p>
      </div>

      {lanes.map(({ lane, title, workers }) => {
        const time = Math.min(Math.max(0, elapsed), finishTime(lane))
        const states = requestStates(lane, elapsed)
        return (
          <div className="lane" key={lane}>
            <p>
              {title} <span className="time">{seconds(time)}</span>
            </p>
            <div className="lane-track" aria-hidden="true">
              {Array.from({ length: workers }, (_, i) => (
                <span className="worker" key={i} style={vars({ slot: i, workers })} />
              ))}
              {states.map((state, i) => (
                <span
                  className="request"
                  data-state={state}
                  key={i}
                  style={vars({ col: Math.floor(i / 2), row: i % 2, slot: i % workers, workers })}
                />
              ))}
            </div>
          </div>
        )
      })}
      <p className="note">A simplified model, timed to match the real gain.</p>
    </div>
  )
}

const seconds = (ms: number) => `${(ms / 1000).toFixed(1)}s`

function vars(values: Record<string, number>) {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [`--${key}`, value])) as CSSProperties
}
