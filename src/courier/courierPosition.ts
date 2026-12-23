const START = 0.9
const DRIVE_PX = 320

/**
 * Which road the courier is on, and how far along it (0 to 1).
 * `roadTops` are viewport offsets in page order. Null until the first road is reached.
 */
export function courierPosition(roadTops: number[], viewportHeight: number) {
  const start = viewportHeight * START
  const road = roadTops.findLastIndex((top) => top < start)
  if (road === -1) return null
  return { road, progress: Math.min(1, (start - roadTops[road]) / DRIVE_PX) }
}
