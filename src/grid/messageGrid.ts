export type Dot = { col: number; row: number; size: 1 | 2; phase: number; glow: number }
export type Point = { col: number; row: number }
export type Message = {
  /** Where the message is, or was `behind` cells ago. */
  at(behind: number): Point
}

export const MAX_MESSAGES = 5

const DOT_DENSITY = 0.018
const CELLS_PER_MS = 0.014
const FADE_MS = 1800
const MAX_TRIP = 45

type Trip = Message & { to: Dot; travelled: number; length: number }

export function createMessageGrid(cols: number, rows: number, random: () => number = Math.random) {
  const dots: Dot[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (random() < DOT_DENSITY) {
        dots.push({ col, row, size: random() < 0.3 ? 2 : 1, phase: random() * Math.PI * 2, glow: 0 })
      }
    }
  }

  let trips: Trip[] = []
  let untilNext = 400

  function send() {
    if (dots.length < 2 || trips.length >= MAX_MESSAGES) return
    const from = dots[Math.floor(random() * dots.length)]
    const nearby = dots.filter((dot) => dot !== from && distance(from, dot) <= MAX_TRIP)
    if (nearby.length === 0) return
    const to = nearby[Math.floor(random() * nearby.length)]
    trips.push(createTrip(from, to, random() < 0.5))
  }

  return {
    dots: dots as readonly Dot[],
    get messages(): readonly Message[] {
      return trips
    },
    step(ms: number) {
      for (const dot of dots) dot.glow = Math.max(0, dot.glow - ms / FADE_MS)

      for (const trip of trips) {
        trip.travelled += ms * CELLS_PER_MS
        if (trip.travelled >= trip.length) trip.to.glow = 1
      }
      trips = trips.filter((trip) => trip.travelled < trip.length)

      untilNext -= ms
      if (untilNext <= 0) {
        send()
        untilNext = 700 + random() * 1400
      }
    },
  }
}

function distance(a: Point, b: Point) {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row)
}

/** Messages turn at most once: along the row then the column, or the other way round. */
function createTrip(from: Dot, to: Dot, rowFirst: boolean): Trip {
  const corner = rowFirst ? { col: to.col, row: from.row } : { col: from.col, row: to.row }
  const firstLeg = distance(from, corner)
  return {
    to,
    travelled: 0,
    length: distance(from, to),
    at(behind) {
      const d = Math.min(this.length, Math.max(0, this.travelled - behind))
      return d <= firstLeg ? along(from, corner, d) : along(corner, to, d - firstLeg)
    },
  }
}

function along(a: Point, b: Point, d: number): Point {
  return { col: a.col + Math.sign(b.col - a.col) * d, row: a.row + Math.sign(b.row - a.row) * d }
}
