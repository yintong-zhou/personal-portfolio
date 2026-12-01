import type { Project } from '../../../shared/api/types'
import { ArrowIcon } from '../../../shared/components/ArrowIcon'
import { chapter } from '../../../shared/chapter'
import { texts } from '../../../shared/texts'

// One line of the Home list. It opens the repository in a new tab; a project without a repository is plain text.
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reveal = index % 2 === 0 ? 'rl' : 'rr'
  const content = (
    <>
      <span className="mono rm" aria-hidden="true" lang="zh-Hans" style={{ fontWeight: 500 }}>
        {chapter(index + 1)}
      </span>
      <span className="name">{project.title}</span>
      <span className="mono rm techs">{[project.language, ...project.technologies].filter(Boolean).slice(0, 3).join(' · ')}</span>
      <span className="ra" aria-hidden="true">
        <ArrowIcon />
      </span>
    </>
  )
  return (
    <li>
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className={`row ${reveal}`}>
          {content}
          <span className="sr-only">{texts.projects.newTab}</span>
        </a>
      ) : (
        <div className={`row ${reveal}`}>{content}</div>
      )}
    </li>
  )
}
