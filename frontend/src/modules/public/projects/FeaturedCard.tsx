import { useId, useState, type CSSProperties } from 'react'
import type { Project } from '../../../shared/api/types'
import { ArrowIcon } from '../../../shared/components/ArrowIcon'
import { Tag } from '../../../shared/components/Tag'
import { buttonClass } from '../../../shared/components/buttonStyles'
import { chapter } from '../../../shared/chapter'
import { texts } from '../../../shared/texts'

// The right column: a drawn browser frame. A project logo sits in it when there is one; the frame itself is decoration.
function Shot({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="shot" aria-hidden="true">
      <div className="lattice" style={{ position: 'absolute', inset: 0, opacity: 0.14 }} />
      <div className="dots">
        <i />
        <i />
        <i />
      </div>
      <div className="view">
        <div className="lattice" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
        {project.logoUrl && !failed ? (
          <img src={project.logoUrl} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
        ) : (
          <div className="bob" style={{ position: 'absolute', right: 20, top: 20, width: 56, height: 56, border: '2px solid var(--color-foreground)', borderRadius: '50%', background: 'color-mix(in srgb, var(--color-accent-light) 70%, transparent)' }} />
        )}
      </div>
      <div className="bars">
        <i style={{ width: '92%' }} />
        <i style={{ width: '64%' }} />
        <i style={{ width: '78%' }} />
      </div>
      <span className="mono cap">{project.language ?? project.title}</span>
    </div>
  )
}

export function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const titleId = useId()
  const style = { top: 104 + index * 22, '--r': index % 2 === 0 ? '-0.7deg' : '0.7deg' } as CSSProperties
  return (
    <article className="pc rv" style={style} aria-labelledby={titleId}>
      <span className="sticker mono" aria-hidden="true">
        {texts.projects.featured(index + 1)}
      </span>
      <div className="pc-text">
        <div className="stack-col" style={{ gap: 20 }}>
          <p className="mono" lang="zh-Hans" aria-hidden="true" style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-accent)' }}>
            {chapter(index + 1)}
          </p>
          <h2 id={titleId}>{project.title}</h2>
          {project.summary && (
            <p style={{ maxWidth: '40ch', fontSize: 17, lineHeight: 1.65, color: 'var(--color-muted-foreground)' }}>{project.summary}</p>
          )}
          {project.technologies.length > 0 && (
            <ul className="chips">
              {project.technologies.slice(0, 4).map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          )}
        </div>
        {(project.repoUrl || project.siteUrl) && (
          <div className="flex flex-wrap gap-4" style={{ marginTop: 12 }}>
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className={buttonClass('main')}>
                {texts.projects.viewRepo}
                <span className="sr-only">{texts.projects.newTab}</span>
                <ArrowIcon />
              </a>
            )}
            {project.siteUrl && (
              <a href={project.siteUrl} target="_blank" rel="noreferrer" className={buttonClass('secondary')}>
                {texts.projects.openSite}
                <span className="sr-only">{texts.projects.newTab}</span>
              </a>
            )}
          </div>
        )}
      </div>
      <Shot key={project.logoUrl} project={project} />
    </article>
  )
}
