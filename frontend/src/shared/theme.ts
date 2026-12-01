// Seasonal theme: pure date -> theme rules plus the stored/query/date resolution used by the footer switcher.
// index.html carries the same logic as a classic inline script so the theme is set before first paint;
// theme.test.ts runs that script against every day of a leap and a common year to keep both in sync.

export const SEASONS = ['spring', 'summer', 'autumn', 'halloween', 'winter'] as const
export type Season = (typeof SEASONS)[number]
export type Theme = Season | 'off'
export type ThemePref = Theme | 'auto'

export const THEME_PREFS: readonly ThemePref[] = ['auto', ...SEASONS, 'off']
export const THEME_STORAGE_KEY = 'theme-pref'

const THEMES: readonly string[] = [...SEASONS, 'off']

// Keep this evaluation order. Month is 1-12. Event overlays (Christmas, Lunar New Year...) would slot in before the season rules.
export function seasonalTheme(date: Date = new Date()): Season {
  const m = date.getMonth() + 1
  const d = date.getDate()
  if ((m === 10 && d >= 15) || (m === 11 && d <= 2)) return 'halloween'
  if ((m === 9 && d >= 24) || m === 10 || m === 11) return 'autumn'
  if (m === 12 || m === 1 || m === 2) return 'winter'
  if (m >= 6 && m <= 9) return 'summer'
  return 'spring'
}

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && THEMES.includes(value)
}

export function isThemePref(value: unknown): value is ThemePref {
  return value === 'auto' || isTheme(value)
}

// Explicit stored choice > ?theme= > date. A stored "auto" (or nothing) is no explicit choice.
export function resolveTheme(stored: string | null, search: string, date: Date = new Date()): Theme {
  if (isTheme(stored)) return stored
  const query = new URLSearchParams(search).get('theme')
  return isTheme(query) ? query : seasonalTheme(date)
}

export function readThemePref(): ThemePref {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return isThemePref(value) ? value : 'auto'
  } catch {
    return 'auto'
  }
}

export function writeThemePref(pref: ThemePref): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, pref)
  } catch {
    // Storage blocked: the choice still applies until the page is closed.
  }
}

export function appliedTheme(): Theme {
  const current = document.documentElement.dataset.theme
  return isTheme(current) ? current : resolveTheme(readThemePref(), location.search)
}

// Stores the choice and applies it immediately.
export function setThemePref(pref: ThemePref): Theme {
  writeThemePref(pref)
  const theme = resolveTheme(pref, location.search)
  document.documentElement.dataset.theme = theme
  return theme
}
