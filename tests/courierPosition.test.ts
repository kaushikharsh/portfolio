import { expect, test } from 'vitest'
import { courierPosition } from '../src/courier/courierPosition'

// Viewport 800px tall: a road starts at 720px from the top and is finished 320px later.
test('no courier until the first road scrolls into range', () => {
  expect(courierPosition([730, 1500], 800)).toBeNull()
})

test('drives along the road as it scrolls', () => {
  expect(courierPosition([560, 1400], 800)).toEqual({ road: 0, progress: 0.5 })
})

test('waits at the end once delivered', () => {
  expect(courierPosition([300, 1100], 800)).toEqual({ road: 0, progress: 1 })
})

test('moves to the next road when that one starts', () => {
  expect(courierPosition([-200, 640], 800)).toEqual({ road: 1, progress: 0.25 })
})
