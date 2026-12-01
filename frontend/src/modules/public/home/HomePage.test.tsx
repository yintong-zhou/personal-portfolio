import { screen, waitFor, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { publicApi } from '../../../shared/api/publicApi'
import { texts } from '../../../shared/texts'
import { bare, full } from '../../../test/fixtures'
import { renderRoute } from '../../../test/render'

it('shows the title, subtitle and the two actions', async () => {
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([])
  renderRoute('/')
  expect(screen.getByRole('heading', { level: 1, name: texts.home.title })).toBeInTheDocument()
  expect(screen.getByText(texts.home.subtitle)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'See projects' })).toHaveAttribute('href', '/projects')
  expect(screen.getByRole('link', { name: 'Read my CV' })).toHaveAttribute('href', '/about#experience')
})

it('explains the stack with readable tool names and five brand marks', () => {
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([])
  renderRoute('/')
  const heading = screen.getByRole('heading', { level: 2, name: texts.home.stackTitle })
  const diagram = screen.getByRole('figure', { name: texts.home.stack.summary })
  for (const name of [
    'Frontend',
    ...texts.home.stack.frontEnd.detail.split(', '),
    'Backend',
    ...texts.home.stack.backend.detail.split(', '),
    'Oracle',
    'SQL Server',
    'PostgreSQL',
    'External APIs',
  ]) {
    expect(within(diagram).getByText(name)).toBeVisible()
  }
  expect(within(diagram).getByRole('heading', { name: 'Data', level: 3 })).toBeVisible()
  expect(within(diagram).getByRole('heading', { name: 'External services', level: 3 })).toBeVisible()
  expect(diagram.querySelectorAll('img[alt=""]')).toHaveLength(5)
  expect(heading.compareDocumentPosition(diagram) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

it('lists the four most recent projects as rows that open the repository', async () => {
  const third = { ...full, slug: 'third', title: 'Third project', siteUrl: null, repoUrl: 'https://github.com/example/third' }
  const fourth = { ...full, slug: 'fourth', title: 'Fourth project', siteUrl: 'https://fourth.example.com/' }
  const fifth = { ...full, slug: 'fifth', title: 'Fifth project' }
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([full, bare, third, fourth, fifth])
  renderRoute('/')
  const section = (await screen.findByRole('heading', { level: 2, name: texts.home.previewTitle })).closest('section')!
  const rows = within(section).getAllByRole('listitem')
  expect(rows).toHaveLength(4)
  expect(within(rows[0]).getByRole('link')).toHaveAttribute('href', full.repoUrl)
  expect(within(rows[1]).queryByRole('link')).toBeNull()
  expect(within(rows[2]).getByRole('link')).toHaveAttribute('href', third.repoUrl)
  expect(within(section).queryByText(fifth.title)).not.toBeInTheDocument()
  expect(within(section).getByRole('link', { name: texts.home.previewAll })).toHaveAttribute('href', '/projects')
  expect(document.querySelector('main a[href^="/projects/"]')).toBeNull()
  const sections = screen.getByRole('main').querySelectorAll(':scope > section')
  expect(sections).toHaveLength(4)
  expect(within(sections[2] as HTMLElement).getByRole('figure', { name: texts.home.stack.summary })).toBeVisible()
})

it('hides the preview section when no project is published', async () => {
  const spy = vi.spyOn(publicApi, 'getProjects').mockResolvedValue([])
  renderRoute('/')
  await waitFor(() => expect(spy).toHaveBeenCalled())
  await new Promise((r) => setTimeout(r, 0))
  expect(screen.queryByRole('heading', { name: 'Projects' })).toBeNull()
  expect(screen.queryByRole('link', { name: texts.home.previewAll })).not.toBeInTheDocument()
})

it('invites the visitor to get in touch by email', () => {
  vi.spyOn(publicApi, 'getProjects').mockResolvedValue([])
  renderRoute('/')
  expect(within(screen.getByRole('main')).queryByRole('link', { name: texts.closing.action })).toBeNull()
  expect(screen.getByRole('link', { name: texts.closing.action })).toHaveAttribute(
    'href',
    'mailto:contactdm.yt@gmail.com',
  )
})
