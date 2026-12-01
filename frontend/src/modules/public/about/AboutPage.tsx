import { useExperiences, useSkills } from '../../../shared/api/queries'
import type { Experience, Skill } from '../../../shared/api/types'
import { Bamboo, HeroBackdrop } from '../../../shared/components/Decor'
import { Container } from '../../../shared/components/Container'
import { QueryBoundary } from '../../../shared/components/QueryBoundary'
import { SectionTag } from '../../../shared/components/SectionTag'
import { Tag } from '../../../shared/components/Tag'
import { texts } from '../../../shared/texts'
import { CvPreview } from './CvPreview'
import { ExperienceItem } from './ExperienceItem'

function ExperienceTimeline({ entries }: { entries: Experience[] }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => <ExperienceItem key={entry.id} entry={entry} />)}
    </ol>
  )
}

function groupSkills(skills: Skill[]): [string, string[]][] {
  const groups = new Map<string, string[]>()
  for (const { category, name } of skills) groups.set(category, [...(groups.get(category) ?? []), name])
  return [...groups]
}

function Paragraph({ text, link }: { text: string; link: boolean }) {
  // "ICPN" is a link to the association's site.
  const [before, after] = text.split('ICPN')
  return (
    <p className="profile-text rv">
      {link && after !== undefined ? (
        <>
          {before}
          <a className="link-inline" href="https://icpn.it/">
            ICPN
          </a>
          {after}
        </>
      ) : (
        text
      )}
    </p>
  )
}

export function AboutPage() {
  const experiences = useExperiences()
  const skills = useSkills()
  const [lead, ...rest] = texts.about.paragraphs

  return (
    <>
      <title>{`${texts.about.title} · ${texts.owner.name}`}</title>
      <section className="page-hero">
        <HeroBackdrop vertical="关于我" seal="我" />
        <Container>
          <p className="mono pop" style={{ fontSize: 13 }}>
            <span className="tag accent">
              <b>{texts.about.tag}</b>
            </span>
          </p>
          <h1 className="h-page" style={{ maxWidth: '14ch' }}>
            {texts.about.heading}
          </h1>
        </Container>
      </section>

      <section style={{ padding: '120px 0 150px' }}>
        <Container>
          <div className="profile">
            <div style={{ position: 'sticky', top: 120 }}>
              <div className="portrait wp" aria-hidden="true">
                <div className="lattice" style={{ position: 'absolute', inset: 0, opacity: 0.14 }} />
                <div className="disc" />
                <div style={{ position: 'absolute', right: '-6%', bottom: 0, height: '100%', width: '46%' }}>
                  <div className="sway" style={{ height: '100%' }}>
                    <Bamboo group="portrait" />
                  </div>
                </div>
                <span style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                  <img className="portrait-mark" src="/brand/logos/svg/yintong-mark-jade.svg" alt="" width="96" height="96" />
                  <span className="zh" lang="zh-Hans" style={{ writingMode: 'vertical-rl', fontSize: 28, letterSpacing: '0.2em' }}>
                    竹林
                  </span>
                </span>
              </div>
            </div>
            <div className="profile-copy">
              <SectionTag>{texts.about.profileTag}</SectionTag>
              <p className="profile-lead">
                <span className="hl">{lead}</span>
              </p>
              <dl className="facts">
                <dt>{texts.about.facts.basedInLabel}</dt>
                <dd style={{ marginTop: 4 }}>{texts.about.facts.basedIn}</dd>
              </dl>
              {rest.map((paragraph, index) => (
                <Paragraph key={paragraph} text={paragraph} link={index === rest.length - 1} />
              ))}
              <div>
                <CvPreview />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <QueryBoundary query={skills} emptyText={texts.cv.empty}>
        {(items) => (
          <section style={{ padding: '0 0 150px' }}>
            <Container>
              <div className="stack-col" style={{ gap: 60 }}>
                <div className="stack-col" style={{ gap: 20 }}>
                  <SectionTag>{texts.about.skillsTag}</SectionTag>
                  <h2 className="h-section rv">{texts.about.skillsTitle}</h2>
                </div>
                <div className="skill-grid">
                  {groupSkills(items).map(([category, names]) => (
                    <div key={category} className="rv">
                      <h3 className="mono">{category}</h3>
                      <ul className="chips">
                        {names.map((name) => (
                          <Tag key={name}>{name}</Tag>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}
      </QueryBoundary>

      <section id="experience" style={{ padding: '0 0 150px' }}>
        <Container>
          <div className="stack-col" style={{ gap: 20, marginBottom: 44 }}>
            <SectionTag>{texts.about.experienceTag}</SectionTag>
            <h2 className="h-section rv">{texts.about.experienceTitle}</h2>
          </div>
          <QueryBoundary query={experiences} emptyText={texts.cv.empty}>
            {(entries) => <ExperienceTimeline entries={entries} />}
          </QueryBoundary>
        </Container>
      </section>
    </>
  )
}
