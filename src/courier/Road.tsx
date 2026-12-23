import { Courier } from './Courier'

/** A line the courier drives along. `stops` are percentages where it leaves a message. */
export function Road({ stops = [] }: { stops?: number[] }) {
  return (
    <div className="road" data-track={stops.length > 0 || undefined} aria-hidden="true">
      <Courier />
      {stops.map((stop) => (
        <span className="message" key={stop} style={{ left: `${stop}%` }} />
      ))}
    </div>
  )
}
