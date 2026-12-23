// An original pixel truck. One character is one pixel; the letters are CSS classes.
const PIXELS = [
  'TTTTTTTTTTTTT..AAAAAAA.',
  'TTTBBTTTBBTTT..AAAAAAAA',
  'TTTBTTTTTBTTT..AAWWWWWW',
  'TTBBTTTTTBBTT..AAWEWEWW',
  'TTTBTTTTTBTTT..AAWEWEWW',
  'TTTBBTTTBBTTT..AAWWWWWW',
  'TTTTTTTTTTTTTAAAAAAAAAA',
  'RTTTTTTTTTTTTAAAAAAAALL',
  'KKKKKKKKKKKKKKKKKKKKKKK',
  '..KKK.KKK......KKKK....',
  '..KHK.KHK......KHHK....',
  '..KKK.KKK......KKKK....',
]

const runs = PIXELS.flatMap((line, y) =>
  [...line.matchAll(/([A-Z])\1*/g)].map((run) => ({ x: run.index, y, width: run[0].length, ink: run[1] })),
)

export function Courier() {
  return (
    <svg className="courier" viewBox="0 0 23 12" shapeRendering="crispEdges" aria-hidden="true">
      {runs.map(({ x, y, width, ink }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={1} className={`ink-${ink}`} />
      ))}
    </svg>
  )
}
