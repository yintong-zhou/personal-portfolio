import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
const trailLength = 76
const fadeTime = 320

// Round the joins on both edges of a single filled silhouette.
function edge(points: Point[]) {
  let curve = ''
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i]
    const next = points[i + 1]
    curve += ` Q ${p.x} ${p.y} ${(p.x + next.x) / 2} ${(p.y + next.y) / 2}`
  }
  const last = points[points.length - 1]
  return curve + ` L ${last.x} ${last.y}`
}

export function InkTrail() {
  const pathRef = useRef<SVGPathElement>(null)
  const blotRef = useRef<SVGImageElement>(null)
  const washRef = useRef<SVGRadialGradientElement>(null)
  useEffect(() => {
    const path = pathRef.current
    const blot = blotRef.current!
    const wash = washRef.current!
    if (!path || !window.matchMedia) return
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const points: (Point & { distance: number })[] = []
    let frame = 0
    let lastMove = 0

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      points.length = 0
      path?.removeAttribute('d')
      blot.style.visibility = 'hidden'
      document.documentElement.classList.remove('ink-active')
    }

    function draw(now: number) {
      frame = 0
      const strength = Math.min(1, 1 - (now - lastMove) / fadeTime)
      const head = points[points.length - 1]
      blot.setAttribute('transform', `translate(${head.x} ${head.y})`)
      blot.style.visibility = 'visible'
      document.documentElement.classList.add('ink-active')
      if (strength <= 0 || points.length === 1) {
        path?.removeAttribute('d')
        points.splice(0, points.length - 1)
        return
      }
      wash.setAttribute('cx', String(head.x))
      wash.setAttribute('cy', String(head.y))
      wash.setAttribute('r', String(trailLength * strength))
      const left: Point[] = []
      const right: Point[] = []
      const limit = head.distance - trailLength * strength
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        const next = points[i + 1] ?? p
        if (next.distance <= limit) continue
        const prev = points[i - 1] ?? p
        const angle = Math.atan2(next.y - prev.y, next.x - prev.x)
        const fraction = p.distance < limit ? (limit - p.distance) / (next.distance - p.distance) : 0
        const x = p.x + (next.x - p.x) * fraction
        const y = p.y + (next.y - p.y) * fraction
        const start = Math.max(points[0].distance, limit)
        const radius = 4 * strength * Math.max(0, p.distance - start) / Math.max(1, head.distance - start)
        const dx = Math.sin(angle) * radius
        const dy = Math.cos(angle) * radius
        left.push({ x: x - dx, y: y + dy })
        right.push({ x: x + dx, y: y - dy })
      }
      right.reverse()
      path!.setAttribute('d', `M ${left[0].x} ${left[0].y}${edge(left)} L ${right[0].x} ${right[0].y}${edge(right)} Z`)
      path!.style.opacity = String(strength)
      frame = requestAnimationFrame(draw)
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== 'mouse' || document.querySelector('dialog[open]')) return reset()
      const x = event.clientX
      const y = event.clientY
      const prev = points[points.length - 1]
      const step = prev ? Math.hypot(x - prev.x, y - prev.y) : 0
      if (prev && step < 1) return
      lastMove = performance.now()
      const distance = (prev?.distance ?? 0) + step
      points.push({ x, y, distance })
      while (points.length > 2 && points[1].distance < distance - trailLength) points.shift()
      if (!frame) frame = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', reset)
    document.addEventListener('pointerleave', reset)
    enabled.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      document.removeEventListener('pointerleave', reset)
      enabled.removeEventListener('change', reset)
      reset()
    }
  }, [])

  return (
    <svg className="ink-trail" aria-hidden="true">
      <defs>
        <radialGradient id="ink-wash" ref={washRef} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-foreground)" />
          <stop offset="55%" stopColor="var(--color-foreground)" stopOpacity=".85" />
          <stop offset="100%" stopColor="var(--color-foreground)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path ref={pathRef} fill="url(#ink-wash)" />
      <image ref={blotRef} href="/ink-cursor.svg" x="-12" y="-12" width="24" height="24" visibility="hidden" />
    </svg>
  )
}
