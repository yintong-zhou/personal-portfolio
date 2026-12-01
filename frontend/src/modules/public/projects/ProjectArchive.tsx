import { useState } from 'react'
import type { Project } from '../../../shared/api/types'
import { ArrowIcon } from '../../../shared/components/ArrowIcon'
import { Tag } from '../../../shared/components/Tag'
import { chapter } from '../../../shared/chapter'
import { texts } from '../../../shared/texts'
import { languageFilters, languageOf } from './languages'

const PAGE_SIZE = 6

function ArchiveCard({ project, number }: { project: Project; number: number }) {
  const content = (
    <>
      <div className="ccs" aria-hidden="true">
        <div className="lattice" style={{ position: 'absolute', inset: 0, opacity: 0.16 }} />
        <div className="moon-sm bob" />
        <span className="zh" lang="zh-Hans">
          {chapter(number)}
        </span>
      </div>
      <div className="cc-body">
        <div className="flex items-center justify-between">
          <span className="mono cat">{languageOf(project)}</span>
          {project.repoUrl && (
            <span className="ra" aria-hidden="true">
              <ArrowIcon />
            </span>
          )}
        </div>
        <h3>{project.title}</h3>
        {project.summary && <p>{project.summary}</p>}
        {project.technologies.length > 0 && (
          <ul className="chips sm">
            {project.technologies.slice(0, 3).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
        )}
      </div>
    </>
  )
  return (
    <li>
      <article className="h-full">
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="cc">
            {content}
            <span className="sr-only">{texts.projects.newTab}</span>
          </a>
        ) : (
          <div className="cc">{content}</div>
        )}
      </article>
    </li>
  )
}

// Filter by language with live counts, six cards at a time. `startNumber` continues the chapter numerals after the featured cards.
export function ProjectArchive({ projects, startNumber = 1 }: { projects: Project[]; startNumber?: number }) {
  const [language, setLanguage] = useState<string>(texts.projects.all)
  const [showAll, setShowAll] = useState(false)
  const filters = languageFilters(projects)
  const numbered = projects.map((project, index) => ({ project, number: startNumber + index }))
  const filtered = numbered.filter(({ project }) => language === texts.projects.all || languageOf(project) === language)
  const shown = showAll ? filtered : filtered.slice(0, PAGE_SIZE)
  const hidden = filtered.length - PAGE_SIZE

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="stack-col" style={{ gap: 20 }}>
          <p className="mono rl">
            <span className="tag">
              <b>{texts.projects.archiveTag}</b>
            </span>
          </p>
          <h2 className="h-section rv">{texts.projects.archiveTitle}</h2>
        </div>
        <p className="mono" aria-live="polite" style={{ fontSize: 13, fontWeight: 500 }}>
          {texts.projects.count(filtered.length)}
        </p>
      </div>
      <div role="group" aria-label={texts.projects.filterLabel} className="flex flex-wrap" style={{ gap: 14 }}>
        {filters.map(({ label, count }) => (
          <button
            key={label}
            type="button"
            className={`fchip${label === language ? ' on' : ''}`}
            aria-pressed={label === language}
            onClick={() => {
              setLanguage(label)
              setShowAll(false)
            }}
          >
            {label} <span className="mono">{count}</span>
          </button>
        ))}
      </div>
      {/* Remounting on a new filter replays the card entrance. */}
      <ul key={language} className="cards">
        {shown.map(({ project, number }) => (
          <ArchiveCard key={project.slug} project={project} number={number} />
        ))}
      </ul>
      {hidden > 0 && (
        <div className="flex justify-center">
          <button type="button" className="fchip" style={{ minHeight: 52, padding: '0 28px' }} onClick={() => setShowAll((v) => !v)}>
            {showAll ? texts.projects.showLess : texts.projects.showMore(hidden)}
          </button>
        </div>
      )}
    </>
  )
}
