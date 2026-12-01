import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { Header } from './Header'

it('renders the owner, the three pages and the contact link in one navigation', () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  )

  const navigation = within(screen.getByRole('navigation', { name: 'Main' }))
  expect(navigation.getByRole('link', { name: 'Yintong Zhou' })).toHaveAttribute('href', '/')
  expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  expect(navigation.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
  expect(navigation.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
  expect(navigation.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
  expect(navigation.getAllByRole('link')).toHaveLength(5)
  expect(navigation.queryByRole('link', { name: 'CV' })).not.toBeInTheDocument()
})
