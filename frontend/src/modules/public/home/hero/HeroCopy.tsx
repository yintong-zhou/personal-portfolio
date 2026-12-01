import { ArrowIcon } from '../../../../shared/components/ArrowIcon'
import { ButtonLink } from '../../../../shared/components/ButtonLink'
import { texts } from '../../../../shared/texts'

// What the owner does: title, subtitle and the two actions. Who the owner is lives on the About page.
export function HeroCopy() {
  const { titleLines, titleHit } = texts.home
  return (
    <div className="hero-copy">
      <p className="mono pop" style={{ fontSize: 13 }}>
        <span className="tag accent">
          <b>{texts.home.eyebrow}</b>
        </span>
      </p>
      <h1 className="h-hero" aria-label={texts.home.title}>
        {titleLines.map((line, index) => (
          <span key={line} className="ln">
            <span>
              {line}
              {index === titleLines.length - 1 ? (
                <>
                  {' '}
                  <span className="hit">{titleHit}</span>
                </>
              ) : (
                ' '
              )}
            </span>
          </span>
        ))}
      </h1>
      <p className="lead fade-in">{texts.home.subtitle}</p>
      <div className="hero-actions fade-in">
        <ButtonLink to="/projects" variant="main">
          {texts.home.seeProjects}
          <ArrowIcon />
        </ButtonLink>
        <ButtonLink to="/about#experience" variant="secondary">
          {texts.home.readCv}
        </ButtonLink>
      </div>
    </div>
  )
}
