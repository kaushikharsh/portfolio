import { expect, test } from 'vitest'
import { createMessageGrid, MAX_MESSAGES } from '../src/grid/messageGrid'

// Small repeatable random source, so a failure can be replayed.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

function run(grid: ReturnType<typeof createMessageGrid>, ms: number, each: () => void) {
  for (let t = 0; t < ms; t += 16) {
    grid.step(16)
    each()
  }
}

test('messages travel along grid lines and stay on the grid', () => {
  const grid = createMessageGrid(80, 50, seeded(7))
  let seen = 0
  run(grid, 60_000, () => {
    for (const message of grid.messages) {
      const { col, row } = message.at(0)
      seen++
      expect(Number.isInteger(col) || Number.isInteger(row)).toBe(true)
      expect(col >= 0 && col < 80 && row >= 0 && row < 50).toBe(true)
    }
  })
  expect(seen).toBeGreaterThan(0)
})

test('an arriving message lights up its destination, which then fades', () => {
  const grid = createMessageGrid(80, 50, seeded(7))
  let brightest = 0
  run(grid, 20_000, () => {
    brightest = Math.max(brightest, ...grid.dots.map((dot) => dot.glow))
  })
  expect(brightest).toBe(1)
  const lit = grid.dots.find((dot) => dot.glow > 0)
  if (lit) {
    const before = lit.glow
    grid.step(16)
    expect(lit.glow).toBeLessThan(before)
  }
})

test('never has more than the maximum number of messages in flight', () => {
  const grid = createMessageGrid(200, 120, seeded(3))
  run(grid, 120_000, () => expect(grid.messages.length).toBeLessThanOrEqual(MAX_MESSAGES))
})

test('a screen too small to hold two dots stays quiet', () => {
  const grid = createMessageGrid(1, 1, seeded(1))
  run(grid, 10_000, () => expect(grid.messages).toHaveLength(0))
})
