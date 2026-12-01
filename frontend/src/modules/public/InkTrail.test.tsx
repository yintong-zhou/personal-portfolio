import { fireEvent, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { InkTrail } from './InkTrail'

afterEach(() => vi.unstubAllGlobals())

it('draws and clears strokes only when motion is enabled', () => {
  const media = { matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }
  vi.stubGlobal('matchMedia', vi.fn(() => media))
  let frame: FrameRequestCallback = () => {}
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { frame = callback; return 1 })
  const { container, unmount } = render(<InkTrail />)
  const move = (x: number) => {
    const event = new Event('pointermove')
    Object.assign(event, { pointerType: 'mouse', clientX: x, clientY: 10 })
    fireEvent(window, event)
  }
  move(10)
  move(30)
  move(100)
  frame(performance.now())
  const path = container.querySelector('path')!
  expect(path.getAttribute('d')).toMatch(/^M .* Z$/)
  const blot = container.querySelector('image')!
  expect(blot).toHaveAttribute('transform', 'translate(100 10)')
  frame(performance.now() + 350)
  expect(path).not.toHaveAttribute('d')
  expect(blot.style.visibility).toBe('visible')
  media.matches = false
  move(50)
  move(80)
  expect(path).not.toHaveAttribute('d')
  unmount()
  expect(media.removeEventListener).toHaveBeenCalled()
})
