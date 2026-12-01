/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY, resolveTheme, seasonalTheme, setThemePref, type Season } from './theme'

// Local-time constructor on purpose: ISO strings parse as UTC and shift the day in some timezones.
const at = (y: number, month: number, day: number) => new Date(y, month - 1, day)

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  history.replaceState(null, '', '/')
})
afterEach(() => vi.useRealTimers())

it.each<[string, Date, Season]>([
  ['28 Feb', at(2026, 2, 28), 'winter'],
  ['29 Feb (leap year)', at(2028, 2, 29), 'winter'],
  ['1 Mar', at(2026, 3, 1), 'spring'],
  ['31 May', at(2026, 5, 31), 'spring'],
  ['1 Jun', at(2026, 6, 1), 'summer'],
  ['23 Sep', at(2026, 9, 23), 'summer'],
  ['24 Sep', at(2026, 9, 24), 'autumn'],
  ['14 Oct', at(2026, 10, 14), 'autumn'],
  ['15 Oct', at(2026, 10, 15), 'halloween'],
  ['2 Nov', at(2026, 11, 2), 'halloween'],
  ['3 Nov', at(2026, 11, 3), 'autumn'],
  ['30 Nov', at(2026, 11, 30), 'autumn'],
  ['1 Dec', at(2026, 12, 1), 'winter'],
  ['1 Jan', at(2026, 1, 1), 'winter'],
])('picks the season for %s', (_label, date, expected) => {
  expect(seasonalTheme(date)).toBe(expected)
})

it('resolves stored choice, then ?theme=, then the date', () => {
  const autumn = at(2026, 10, 1)
  expect(resolveTheme('winter', '?theme=spring', autumn)).toBe('winter')
  expect(resolveTheme('off', '', autumn)).toBe('off')
  expect(resolveTheme('auto', '?theme=spring', autumn)).toBe('spring')
  expect(resolveTheme(null, '?theme=halloween', autumn)).toBe('halloween')
  expect(resolveTheme(null, '?theme=bogus', autumn)).toBe('autumn')
  expect(resolveTheme('bogus', '', autumn)).toBe('autumn')
})

it('stores the choice and applies it at once', () => {
  expect(setThemePref('winter')).toBe('winter')
  expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('winter')
  expect(document.documentElement.dataset.theme).toBe('winter')
})

it('still applies the choice when storage throws', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  expect(setThemePref('off')).toBe('off')
  expect(document.documentElement.dataset.theme).toBe('off')
})

// The inline script in index.html cannot import theme.ts, so it must agree with it on every day.
it('keeps the pre-paint script in index.html in step with seasonalTheme', () => {
  const html = readFileSync('index.html', 'utf8') // vitest runs from frontend/
  const code = /<script>([\s\S]*?)<\/script>/.exec(html)![1]
  vi.useFakeTimers()
  for (const year of [2027, 2028]) {
    for (let day = new Date(year, 0, 1); day.getFullYear() === year; day = new Date(year, day.getMonth(), day.getDate() + 1)) {
      vi.setSystemTime(new Date(year, day.getMonth(), day.getDate(), 12))
      document.documentElement.removeAttribute('data-theme')
      new Function(code)()
      expect(document.documentElement.dataset.theme, day.toDateString()).toBe(seasonalTheme(day))
    }
  }
})

it('lets the pre-paint script honour stored choice, ?theme= and a blocked storage', () => {
  const html = readFileSync('index.html', 'utf8')
  const code = /<script>([\s\S]*?)<\/script>/.exec(html)![1]
  const run = () => {
    document.documentElement.removeAttribute('data-theme')
    new Function(code)()
    return document.documentElement.dataset.theme
  }
  history.replaceState(null, '', '/?theme=spring')
  expect(run()).toBe('spring')
  localStorage.setItem(THEME_STORAGE_KEY, 'off')
  expect(run()).toBe('off')
  localStorage.setItem(THEME_STORAGE_KEY, 'auto')
  expect(run()).toBe('spring')
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  expect(run()).toBe('spring')
})
