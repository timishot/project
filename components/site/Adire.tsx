/**
 * Adire motifs as SVG, matching the ones the WebGL cloth draws.
 * Each fills a 100 by 100 tile centred on 0,0 and takes the text colour.
 */

const n = (value: number) => Number(value.toFixed(2));
const point = (angle: number, radius: number) =>
  `${n(Math.cos(angle) * radius)} ${n(Math.sin(angle) * radius)}`;

const Sun = () => (
  <>
    <circle r="11" fill="currentColor" />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return (
        <path
          key={i}
          fill="currentColor"
          d={`M${point(a - 0.1, 18)} L${point(a - 0.1, 42)} L${point(a + 0.1, 42)} L${point(a + 0.1, 18)} Z`}
        />
      );
    })}
  </>
);

const Rings = () => (
  <>
    <circle r="6" fill="currentColor" />
    {[15, 27, 39].map((r) => (
      <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth="6" />
    ))}
  </>
);

const Dots = () => (
  <>
    {Array.from({ length: 25 }, (_, i) => (
      <circle key={i} cx={((i % 5) - 2) * 18} cy={(Math.floor(i / 5) - 2) * 18} r="5.6" fill="currentColor" />
    ))}
  </>
);

const Diamonds = () => (
  <>
    <path d="M0 -8 L8 0 L0 8 L-8 0 Z" fill="currentColor" />
    {[19, 31, 43].map((r) => (
      <path key={r} d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0 Z`} fill="none" stroke="currentColor" strokeWidth="6" />
    ))}
  </>
);

const Chevrons = () => (
  <>
    {[-18, -2, 14, 30].map((y) => (
      <path key={y} d={`M-42 ${y + 14} L0 ${y - 22} L42 ${y + 14}`} fill="none" stroke="currentColor" strokeWidth="7" />
    ))}
  </>
);

const Leaves = () => (
  <>
    {[45, 135, 225, 315].map((turn) => (
      <path key={turn} transform={`rotate(${turn})`} d="M7 0 Q28 -23 55 0 Q28 23 7 0 Z" fill="currentColor" />
    ))}
  </>
);

const motifs = { sun: Sun, rings: Rings, dots: Dots, diamonds: Diamonds, chevrons: Chevrons, leaves: Leaves };
export type MotifName = keyof typeof motifs;

export function Motif({ name }: { name: MotifName }) {
  const Shape = motifs[name];
  return <Shape />;
}

/** A length of cloth that repeats two motifs in a checkerboard, at any size. */
export function AdireStrip({ id, pair }: { id: string; pair: [MotifName, MotifName] }) {
  return (
    <svg className="adire-strip" aria-hidden="true">
      <defs>
        <pattern id={id} width="200" height="200" patternUnits="userSpaceOnUse">
          {[0, 1, 2, 3].map((i) => {
            const x = (i % 2) * 100;
            const y = Math.floor(i / 2) * 100;
            return (
              <g key={i} transform={`translate(${x + 50} ${y + 50})`}>
                <Motif name={pair[(i + Math.floor(i / 2)) % 2]} />
                <rect x="-50" y="-50" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="3" />
              </g>
            );
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
