import { expect, test } from 'vitest'
import { REQUESTS, finishTime, requestStates } from '../src/queue/queueModel'

const count = (states: string[], state: string) => states.filter((s) => s === state).length

test('everything waits before the run starts', () => {
  expect(count(requestStates('direct', 0 - 1), 'waiting')).toBe(REQUESTS)
  expect(count(requestStates('queue', 0 - 1), 'waiting')).toBe(REQUESTS)
})

test('without a queue, requests are handled one at a time', () => {
  const states = requestStates('direct', 1000)
  expect(count(states, 'working')).toBe(1)
  expect(count(states, 'done')).toBe(2)
})

test('with a queue, two workers share the requests', () => {
  const states = requestStates('queue', 1100)
  expect(count(states, 'working')).toBe(2)
  expect(count(states, 'done')).toBe(4)
})

test('the queue finishes 20 requests in 4.2s instead of 8s, about 90% more throughput', () => {
  expect(finishTime('direct')).toBe(8000)
  expect(finishTime('queue')).toBe(4200)
  expect(count(requestStates('direct', 8000), 'done')).toBe(20)
  expect(count(requestStates('queue', 4200), 'done')).toBe(20)
})
