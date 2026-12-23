export type Lane = 'direct' | 'queue'
export type RequestState = 'waiting' | 'working' | 'done'

export const REQUESTS = 20

const WORK_MS = 400
// Two workers plus a short hand-off give the ~90% gain the real system saw.
const LANES = {
  direct: { workers: 1, handOff: 0 },
  queue: { workers: 2, handOff: 200 },
}

function startTime(lane: Lane, request: number) {
  const { workers, handOff } = LANES[lane]
  return handOff + Math.floor(request / workers) * WORK_MS
}

export function finishTime(lane: Lane) {
  return startTime(lane, REQUESTS - 1) + WORK_MS
}

/** What each request is doing `elapsed` ms after they were all sent. */
export function requestStates(lane: Lane, elapsed: number): RequestState[] {
  return Array.from({ length: REQUESTS }, (_, request) => {
    const start = startTime(lane, request)
    if (elapsed < start) return 'waiting'
    return elapsed < start + WORK_MS ? 'working' : 'done'
  })
}
