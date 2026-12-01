import { useState } from 'react'
import { texts } from '../../shared/texts'
import { THEME_PREFS, appliedTheme, readThemePref, seasonalTheme, setThemePref, type Theme, type ThemePref } from '../../shared/theme'

// Footer row: current theme label plus one toggle button per choice. The choice is stored and applied at once.
export function ThemeSwitcher() {
  const [pref, setPref] = useState<ThemePref>(readThemePref)
  const [theme, setTheme] = useState<Theme>(appliedTheme)

  const choose = (next: ThemePref) => {
    setPref(next)
    setTheme(setThemePref(next))
  }
  const note = pref !== 'auto' ? '' : theme === seasonalTheme() ? ` ${texts.theme.auto}` : ` ${texts.theme.preview}`

  return (
    <div className="theme-switch" role="group" aria-label={texts.theme.label.replace(/:$/, '')}>
      <p className="mono line">
        {texts.theme.label} {texts.theme.names[theme]}
        {note}
      </p>
      <div className="theme-buttons">
        {THEME_PREFS.map((value) => (
          <button key={value} type="button" className="theme-btn" aria-pressed={pref === value} onClick={() => choose(value)}>
            {texts.theme.names[value]}
          </button>
        ))}
      </div>
    </div>
  )
}
