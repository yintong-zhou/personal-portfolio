import { screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderRoute } from '../../test/render'
import { texts } from '../../shared/texts'

it('shows the owner, the pages and the contact link in the navigation', () => {
  renderRoute('/about')
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  expect(nav.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
  expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
  expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
  expect(nav.queryByRole('link', { name: 'CV' })).not.toBeInTheDocument()
  expect(screen.getByRole('banner')).toHaveTextContent('Yintong Zhou')
  expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Yintong Zhou' })).toHaveAttribute('href', '/')
})

it.each([
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
])('marks only the current navigation link on %s', (path, label) => {
  renderRoute(path)
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const current = nav.getAllByRole('link').filter((link) => link.getAttribute('aria-current') === 'page')
  expect(current).toEqual([nav.getByRole('link', { name: label, current: 'page' })])
})

it('offers a skip link to the main content as the first link', () => {
  renderRoute('/')
  expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '#main')
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
})

it('shows identity and public links in the footer', () => {
  renderRoute('/')
  const footer = screen.getByRole('contentinfo')
  expect(footer).toHaveTextContent(texts.owner.name)
  expect(footer).toHaveTextContent(`${texts.owner.role} · ${texts.owner.location}`)
  expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/yintong-zhou',
  )
  expect(within(footer).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/yintong-zhou',
  )
})

it.each(['/', '/about', '/cv', '/projects', '/nope'])('closes %s with one email action and the legal line', (path) => {
  renderRoute(path)
  expect(document.querySelectorAll('#contact')).toHaveLength(1)
  const contact = document.getElementById('contact')!
  expect(contact).toHaveTextContent(texts.closing.line)
  const emailLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href')?.startsWith('mailto:'))
  expect(emailLinks).toEqual([within(contact).getByRole('link', { name: 'Write to me' })])
  expect(emailLinks[0]).toHaveAttribute('href', 'mailto:contactdm.yt@gmail.com')
  const footer = screen.getByRole('contentinfo')
  expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} ${texts.owner.name}`)
  expect(footer).toHaveTextContent(texts.footer.trademarks)
})
