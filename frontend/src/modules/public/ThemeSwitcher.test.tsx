import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it } from 'vitest'
import { THEME_STORAGE_KEY } from '../../shared/theme'
import { ThemeSwitcher } from './ThemeSwitcher'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  history.replaceState(null, '', '/')
})

it('lists every choice as a toggle button and marks Auto by default', () => {
  render(<ThemeSwitcher />)
  expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Auto', 'Spring', 'Summer', 'Autumn', 'Halloween', 'Winter', 'Off'])
  expect(screen.getByRole('button', { name: 'Auto' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText(/Seasonal theme:/)).toHaveTextContent('(auto, by date)')
})

it('applies a choice at once, stores it and updates the label', () => {
  render(<ThemeSwitcher />)
  fireEvent.click(screen.getByRole('button', { name: 'Halloween' }))
  expect(document.documentElement.dataset.theme).toBe('halloween')
  expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('halloween')
  expect(screen.getByRole('button', { name: 'Halloween' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'Auto' })).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByText(/Seasonal theme:/)).toHaveTextContent('Seasonal theme: Halloween')
  expect(screen.getByText(/Seasonal theme:/)).not.toHaveTextContent('auto')
})

it('turns the decoration off', () => {
  render(<ThemeSwitcher />)
  fireEvent.click(screen.getByRole('button', { name: 'Off' }))
  expect(document.documentElement.dataset.theme).toBe('off')
})
