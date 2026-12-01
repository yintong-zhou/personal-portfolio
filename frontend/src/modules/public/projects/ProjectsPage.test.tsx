import { fireEvent, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { publicApi } from '../../../shared/api/publicApi'
import type { Project } from '../../../shared/api/types'
import { texts } from '../../../shared/texts'
import { bare, full } from '../../../test/fixtures'
import { renderRoute } from '../../../test/render'

const make = (n: number, language: string | null): Project => ({
  ...full,
  slug: `p${n}`,
  title: `Project ${n}`,
  language,
  repoUrl: `https://github.com/example/p${n}`,
})

it('features the first two projects and archives the rest', async () => {
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([full, make(1, 'C#'), make(2, 'C#')])
  renderRoute('/projects')
  const featured = await screen.findAllByRole('heading', { level: 2, name: /Full project|Project 1/ })
  expect(featured).toHaveLength(2)
  expect(screen.getByRole('heading', { level: 1, name: texts.projects.title })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: texts.projects.archiveTitle })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 3, name: 'Project 2' })).toBeInTheDocument()
})

it('opens every project directly on GitHub', async () => {
  const repoOnly = { ...full, slug: 'repo-only', title: 'Repo only', siteUrl: null }
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([full, repoOnly, bare])
  renderRoute('/projects')
  await screen.findAllByRole('article')
  const hrefs = within(screen.getByRole('main')).getAllByRole('link').map((link) => link.getAttribute('href'))
  // Featured cards: repository and site of the first, repository of the second. The bare project has no link.
  expect(hrefs).toEqual([full.repoUrl, full.siteUrl, repoOnly.repoUrl])
})

it('filters the archive by language, shows six at a time and announces the count', async () => {
  const projects = [full, bare, ...Array.from({ length: 6 }, (_, i) => make(i, 'TypeScript')), make(9, 'Python'), make(10, null)]
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue(projects)
  renderRoute('/projects')
  const group = await screen.findByRole('group', { name: texts.projects.filterLabel })
  const buttons = within(group).getAllByRole('button')
  expect(buttons.map((b) => b.textContent)).toEqual(['All 8', 'TypeScript 6', 'Other 1', 'Python 1'])
  expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText(texts.projects.count(8))).toHaveAttribute('aria-live', 'polite')
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6)

  fireEvent.click(screen.getByRole('button', { name: texts.projects.showMore(2) }))
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(8)
  fireEvent.click(screen.getByRole('button', { name: texts.projects.showLess }))
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6)

  fireEvent.click(buttons[3])
  expect(buttons[3]).toHaveAttribute('aria-pressed', 'true')
  expect(buttons[0]).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByText(texts.projects.count(1))).toBeInTheDocument()
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Project 9'])
  expect(screen.queryByRole('button', { name: /Show/ })).toBeNull()
})

it('has no project detail page any more', async () => {
  renderRoute('/projects/full-project')
  expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
})

it('shows the empty state when nothing is published', async () => {
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([])
  renderRoute('/projects')
  expect(await screen.findByText('No projects published yet.')).toBeInTheDocument()
})

it('shows an error and keeps navigation usable when loading fails', async () => {
  vi.spyOn(publicApi, 'getProjects').mockRejectedValue(new Error('network'))
  renderRoute('/projects')
  expect(await screen.findByRole('alert')).toHaveTextContent(texts.errors.load)
  expect(screen.getByRole('navigation')).toBeInTheDocument()
  expect(screen.getByRole('contentinfo')).toBeInTheDocument()
})
