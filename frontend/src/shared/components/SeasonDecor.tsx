import type { CSSProperties } from 'react'
import type { Season } from '../theme'

// Seasonal decoration of every hero: particles plus the halloween and winter extras. Everything is aria-hidden.
// All themes are rendered and theme.css shows the one matching <html data-theme>, so switching never re-renders.

const BAT_PATH = 'M12 4C10 1 6 0 0 2C3 4 3 8 5 10C7 8 9 8 12 12C15 8 17 8 19 10C21 8 21 4 24 2C18 0 14 1 12 4Z'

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
  const summer = season === 'summer'
  const style: Record<string, string | number> = {
    left: `${(i * 61 + 13) % 96}%`,
    '--s': `${min + ((i * a) % b)}px`,
    '--dx': `${sign * (40 + ((i * 23) % 90))}px`,
    '--rot': `${sign * (360 + ((i * 50) % 360))}deg`,
    '--dur': `${summer ? 4 + (i % 5) : 9 + ((i * 13) % 9)}s`,
    '--delay': `${summer ? -(i * 0.9) : -((i * 29) % 14)}s`,
  }
  if (summer) style.top = `${35 + ((i * 17) % 56)}%` // fireflies float; the others fall from the CSS default top
  return style as CSSProperties
}

function Spider() {
  return (
    <div className="spider" aria-hidden="true">
      <svg focusable="false" width="44" height="170" viewBox="0 0 44 170">
        <path d="M22 0V128" stroke="#09090B" strokeWidth="1.5" />
        <g stroke="#09090B" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M16 142L5 134L2 148M16 148L4 150L3 162M16 153L8 163L10 168M28 142L39 134L42 148M28 148L40 150L41 162M28 153L36 163L34 168" />
        </g>
        <ellipse cx="22" cy="146" rx="9" ry="11" fill="#09090B" />
        <circle cx="22" cy="132" r="6" fill="#09090B" />
        <circle cx="19.5" cy="131" r="1.4" fill="#fff" />
        <circle cx="24.5" cy="131" r="1.4" fill="#fff" />
      </svg>
    </div>
  )
}

function Pumpkin() {
  return (
    <div className="pumpkin" aria-hidden="true">
      <div className="bob">
        <svg focusable="false" width="130" height="118" viewBox="0 0 130 118">
          <path d="M62 26C62 14 66 8 74 4" stroke="#09090B" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M62 26C62 14 66 8 74 4" stroke="#00755A" strokeWidth="8" strokeLinecap="round" fill="none" />
          <g fill="#FF8A1F" stroke="#09090B" strokeWidth="3" strokeLinejoin="round">
            <ellipse cx="34" cy="68" rx="30" ry="40" />
            <ellipse cx="96" cy="68" rx="30" ry="40" />
            <ellipse cx="65" cy="68" rx="34" ry="44" />
          </g>
          <g fill="#09090B">
            <path d="M44 56L54 74L34 74Z" />
            <path d="M86 56L96 74L76 74Z" />
            <path d="M40 88L48 98L56 88L65 98L74 88L82 98L90 88L90 94L82 106L74 96L65 106L56 96L48 106L40 94Z" />
          </g>
        </svg>
      </div>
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
            {Array.from({ length: sets[season].count }, (_, i) => {
              const bat = season === 'halloween' && i % 3 === 0
              return (
                <span key={i} className={bat ? 'ptc bat' : 'ptc'} style={particleStyle(season, i)}>
                  {bat && (
                    <svg focusable="false" viewBox="0 0 24 14">
                      <path d={BAT_PATH} fill="#09090B" />
                    </svg>
                  )}
                </span>
              )
            })}
          </div>
        ))}
      </div>
      <Spider />
      <Pumpkin />
      <SnowDrift />
    </>
  )
}
