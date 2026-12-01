import type { CSSProperties } from 'react'
import { SeasonDecor } from './SeasonDecor'

// Decorative building blocks of the ink and paper design. Everything here is aria-hidden.

interface Stalk {
  x: number
  top: number
  w: number
  first: number // offset of the first node below the top of the stalk
  step: number
  nodes: number
}

const bambooGroups = {
  large: [
    { x: 43, top: 60, w: 34, first: 115, step: 120, nodes: 7 },
    { x: 117, top: 200, w: 26, first: 95, step: 100, nodes: 7 },
    { x: 190, top: 120, w: 30, first: 125, step: 130, nodes: 6 },
  ],
  small: [
    { x: 46, top: 160, w: 28, first: 105, step: 110, nodes: 6 },
    { x: 114, top: 300, w: 22, first: 85, step: 90, nodes: 6 },
  ],
  portrait: [
    { x: 53, top: 120, w: 34, first: 115, step: 120, nodes: 7 },
    { x: 137, top: 260, w: 26, first: 95, step: 100, nodes: 7 },
  ],
} satisfies Record<string, Stalk[]>

const leafAngles = [
  [-38, -12],
  [200, 226],
]

// Snow shapes are always rendered; theme.css shows them in winter only (.snow).
const snowStyle = { fill: '#fff', stroke: 'var(--color-foreground)', strokeWidth: 1.5, strokeLinejoin: 'round' } as const

function Leaf({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d="M0 0C18 -16 52 -16 76 0C52 14 18 14 0 0Z"
        style={{ fill: 'var(--leaf)' }}
        stroke="var(--color-foreground)"
        strokeWidth="2.5"
      />
      <path d="M4 0H64" stroke="var(--color-foreground)" strokeWidth="1.5" />
      {/* Leaves pointing left are rotated past 90deg: flip the cap so it stays on top. */}
      <path className="snow" d="M15 -9C24 -17.5 48 -17.5 57 -9C50 -8 44 -11 38 -8C32 -11 24 -8 15 -9Z" style={snowStyle} transform={angle > 90 ? 'scale(1 -1)' : undefined} />
    </g>
  )
}

export function Bamboo({ group, className = '', style }: { group: keyof typeof bambooGroups; className?: string; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 260 1000"
      preserveAspectRatio="xMaxYMax meet"
      className={className}
      style={{ width: '100%', height: '100%', overflow: 'visible', ...style }}
    >
      {bambooGroups[group].map((s) => {
        const cx = s.x + s.w / 2
        const h = 1000 - s.top
        return (
          <g key={s.x}>
            <rect x={s.x} y={s.top} width={s.w} height={h} rx={s.w / 2} style={{ fill: 'var(--stalk)' }} stroke="var(--color-foreground)" strokeWidth="3" />
            <rect x={s.x + s.w * 0.18} y={s.top + 8} width={s.w * 0.16} height={h - 16} rx={s.w * 0.08} style={{ fill: 'var(--stalk-hi)' }} opacity=".55" />
            <path
              className="snow"
              d={`M${s.x - 1} ${s.top + s.w * 0.55}C${s.x - 2} ${s.top - s.w * 0.35} ${s.x + s.w + 2} ${s.top - s.w * 0.35} ${s.x + s.w + 1} ${s.top + s.w * 0.55}C${s.x + s.w * 0.8} ${s.top + s.w * 0.4} ${s.x + s.w * 0.6} ${s.top + s.w * 0.7} ${cx} ${s.top + s.w * 0.5}C${s.x + s.w * 0.4} ${s.top + s.w * 0.7} ${s.x + s.w * 0.2} ${s.top + s.w * 0.4} ${s.x - 1} ${s.top + s.w * 0.55}Z`}
              style={snowStyle}
            />
            {Array.from({ length: s.nodes }, (_, i) => {
              const y = s.top + s.first + i * s.step
              const [a, b] = leafAngles[i % 2]
              return (
                <g key={i}>
                  <rect x={cx - (s.w + 10) / 2} y={y} width={s.w + 10} height="10" rx="4" fill="var(--color-foreground)" />
                  <Leaf x={cx} y={y + 5} angle={a} />
                  <Leaf x={cx} y={y + 5} angle={b} />
                  <path className="snow" d={`M${cx - (s.w + 10) / 2 + 1} ${y}C${cx - (s.w + 10) / 2 + 3} ${y - 9} ${cx + (s.w + 10) / 2 - 3} ${y - 9} ${cx + (s.w + 10) / 2 - 1} ${y}Z`} style={snowStyle} />
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

export function Blossom({ fill = 'var(--color-accent)', className = '', style }: { fill?: string; className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" width="100%" height="100%" className={className} style={style}>
      <g fill={fill} stroke="var(--color-foreground)" strokeWidth="2">
        <circle cx="24" cy="10" r="9" />
        <circle cx="37" cy="19" r="9" />
        <circle cx="32" cy="35" r="9" />
        <circle cx="16" cy="35" r="9" />
        <circle cx="11" cy="19" r="9" />
      </g>
      <circle cx="24" cy="24" r="5" fill="var(--color-foreground)" />
    </svg>
  )
}

export function Sparkle({ top, left, size, delay = 0, fill }: { top: string; left: string; size: number; delay?: number; fill?: string }) {
  return (
    <span
      className="spk deco"
      aria-hidden="true"
      style={{ top, left, width: size, height: size, animationDelay: `${delay}s` }}
    >
      <Blossom fill={fill} />
    </span>
  )
}

export function Cloud({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`cloud deco ${className}`} aria-hidden="true" style={{ left: 0, ...style }}>
      <svg aria-hidden="true" focusable="false" width="200" height="70" viewBox="0 0 100 40">
        <path
          d="M6 36C0 28 8 20 16 23C16 10 34 6 40 18C48 8 66 12 66 24C78 20 90 26 86 36Z"
          fill="var(--color-background)"
          stroke="var(--color-accent)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M24 30C26 26 32 26 34 30M50 30C52 25 60 25 62 30" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

// The scene behind every page head: moon, ink-wash mountains, clouds, bamboo, brush text, a seal and the seasonal layer.
export function HeroBackdrop({ vertical, seal }: { vertical: string; seal: string }) {
  return (
    <>
      <div className="moon p1 deco" aria-hidden="true">
        <i className="disc" />
        <i className="ring spin" />
        <i className="ring-in spin-r" />
      </div>
      <svg className="mountains deco" aria-hidden="true" focusable="false" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 170L110 110L210 150L350 60L470 140L620 90L760 165L900 70L1040 140L1200 60L1320 130L1440 100V260H0Z" style={{ fill: 'var(--m1)' }} />
        <path d="M0 210C120 150 200 190 320 140C440 90 520 190 660 170C800 150 880 80 1000 130C1120 180 1240 120 1440 190V260H0Z" style={{ fill: 'var(--m2)' }} />
        <path d="M0 240C160 200 280 230 420 205C580 180 700 240 880 220C1060 200 1220 230 1440 215V260H0Z" style={{ fill: 'var(--m3)' }} />
      </svg>
      <Cloud style={{ top: '24%', opacity: 0.9 }} />
      <Cloud style={{ top: '62%', animationDuration: '120s', animationDelay: '-50s', transform: 'scale(.7)' }} />
      <div className="p3 deco bamboo-main" aria-hidden="true" style={{ right: '-1%', top: '-2%', height: '106%', width: 250 }}>
        <div className="sway" style={{ height: '100%' }}>
          <Bamboo group="large" />
        </div>
      </div>
      <div className="p3 deco bamboo-small" aria-hidden="true" style={{ left: '-2%', bottom: '-4%', height: '58%', width: 150, opacity: 0.95 }}>
        <div className="sway b" style={{ height: '100%' }}>
          <Bamboo group="small" />
        </div>
      </div>
      <SeasonDecor />
      <span className="zh bob deco vtext" lang="zh-Hans" aria-hidden="true">
        {vertical}
      </span>
      <div className="seal stampin deco" aria-hidden="true" style={{ right: 'clamp(110px,17vw,280px)', bottom: 130 }}>
        <span lang="zh-Hans">{seal}</span>
      </div>
      <Sparkle top="20%" left="46%" size={34} />
      <Sparkle top="62%" left="40%" size={22} delay={0.9} fill="var(--color-background)" />
      <Sparkle top="14%" left="70%" size={26} delay={1.5} />
    </>
  )
}
