import type { CSSProperties } from 'react'
import type { Season } from '../theme'

// Seasonal decoration of every hero: particles plus the halloween (Chinese ghost festival) and winter extras. Everything is aria-hidden.
// All themes are rendered and theme.css shows the one matching <html data-theme>, so switching never re-renders.

// count, size in px (min + i * a % b), same formula for every theme so server and client agree (no Math.random).
const sets: Record<Season, { count: number; min: number; a: number; b: number }> = {
  spring: { count: 16, min: 10, a: 5, b: 7 },
  summer: { count: 10, min: 6, a: 3, b: 5 },
  autumn: { count: 14, min: 14, a: 3, b: 8 },
  halloween: { count: 12, min: 12, a: 5, b: 8 },
  winter: { count: 22, min: 6, a: 3, b: 8 },
}

function particleStyle(season: Season, i: number): CSSProperties {
  const { min, a, b } = sets[season]
  const sign = i % 2 ? 1 : -1
  const floats = season === 'summer' || (season === 'halloween' && i % 3 === 0) // fireflies and ghost fire float, the rest falls
  const style: Record<string, string | number> = {
    left: `${(i * 61 + 13) % 96}%`,
    '--s': `${min + ((i * a) % b)}px`,
    '--dx': `${sign * (40 + ((i * 23) % 90))}px`,
    '--rot': `${sign * (360 + ((i * 50) % 360))}deg`,
    '--dur': `${floats ? 4 + (i % 5) : 9 + ((i * 13) % 9)}s`,
    '--delay': `${floats ? -(i * 0.9) : -((i * 29) % 14)}s`,
  }
  if (floats) style.top = `${35 + ((i * 17) % 56)}%` // floating items sit at a fixed height; the others fall from the CSS default top
  return style as CSSProperties
}

// The drawings are SVG files in src/assets/halloween, set as CSS backgrounds in theme.css so they load only when the theme shows them.

const hangings = [
  { kind: 'lantern', left: '30%', cord: 90, dur: 2.6, delay: 0 },
  { kind: 'talisman', left: '41%', cord: 70, dur: 3.1, delay: -1.2 },
  { kind: 'lantern', left: '52%', cord: 110, dur: 2.9, delay: -0.8 },
  { kind: 'talisman', left: '63%', cord: 80, dur: 3.4, delay: -2 },
  { kind: 'lantern', left: '74%', cord: 95, dur: 2.7, delay: -1.5 },
] as const

// Red lanterns and fu talismans hanging from the top on cords, swinging like a pendulum.
function Hangings() {
  return (
    <div className="hangings" aria-hidden="true">
      {hangings.map((h) => (
        <div key={h.left} className="hang" style={{ left: h.left, '--dur': `${h.dur}s`, '--delay': `${h.delay}s` } as CSSProperties}>
          <i className="cord" style={{ height: h.cord }} />
          <i className={h.kind} />
        </div>
      ))}
    </div>
  )
}

// Jiangshi, the hopping vampire.
function Jiangshi() {
  return (
    <div className="jiangshi" aria-hidden="true">
      <i className="hop" />
    </div>
  )
}

function SnowDrift() {
  return (
    <svg className="drift" aria-hidden="true" focusable="false" viewBox="0 0 1440 70" preserveAspectRatio="none">
      <path
        d="M0 40C120 14 240 54 400 32C560 8 680 52 860 30C1040 6 1200 50 1440 28V70H0Z"
        fill="#fff"
        stroke="#09090B"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SeasonDecor() {
  return (
    <>
      <div className="ptcs" aria-hidden="true">
        {(Object.keys(sets) as Season[]).map((season) => (
          <div key={season} className={`ptc-set ${season}`}>
            {Array.from({ length: sets[season].count }, (_, i) => (
              <span key={i} className={season === 'halloween' && i % 3 === 0 ? 'ptc wisp' : 'ptc'} style={particleStyle(season, i)} />
            ))}
          </div>
        ))}
      </div>
      <Hangings />
      <Jiangshi />
      <SnowDrift />
    </>
  )
}
