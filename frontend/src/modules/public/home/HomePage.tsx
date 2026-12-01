import { Link } from 'react-router'
import { useProjects } from '../../../shared/api/queries'
import { ArrowIcon } from '../../../shared/components/ArrowIcon'
import { Container } from '../../../shared/components/Container'
import { SectionTag } from '../../../shared/components/SectionTag'
import { buttonClass } from '../../../shared/components/buttonStyles'
import { texts } from '../../../shared/texts'
import { HomeHero } from './hero/HomeHero'
import { Marquee } from './Marquee'
import { ProjectRow } from './ProjectRow'
import { StackDiagram } from './StackDiagram'

export function HomePage() {
  const projects = useProjects().data ?? []

  return (
    <>
      <title>{`${texts.owner.name} · ${texts.owner.role}`}</title>
      <HomeHero />
      <Marquee />
      <section className="section" style={{ paddingTop: 190, paddingBottom: 120 }}>
        <span className="zh outline-zh rl" lang="zh-Hans" aria-hidden="true">
          故事
        </span>
        <Container>
          <div className="stack-col" style={{ gap: 44, position: 'relative' }}>
            <SectionTag>{texts.home.backgroundTag}</SectionTag>
            <p className="statement">
              <span className="hl">{texts.home.statement}</span>
            </p>
          </div>
        </Container>
      </section>
      <section className="section" style={{ paddingBottom: 170 }}>
        <Container>
          <div className="stack-col" style={{ gap: 48 }}>
            <div className="stack-col" style={{ gap: 20 }}>
              <SectionTag>{texts.home.stackTag}</SectionTag>
              <h2 className="h-section rv" style={{ maxWidth: '16ch' }}>
                {texts.home.stackTitle}
              </h2>
            </div>
            <StackDiagram />
          </div>
        </Container>
      </section>
      {projects.length > 0 && (
        <section className="section" style={{ paddingTop: 40, paddingBottom: 170 }}>
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4" style={{ marginBottom: 48 }}>
              <div className="stack-col" style={{ gap: 20 }}>
                <SectionTag>{texts.home.previewTag}</SectionTag>
                <h2 className="h-section rv">{texts.home.previewTitle}</h2>
              </div>
              <Link to="/projects" viewTransition className={`${buttonClass('secondary')} rr`}>
                {texts.home.previewAll}
                <ArrowIcon />
              </Link>
            </div>
            <ul className="rows">
              {projects.slice(0, 4).map((project, index) => (
                <ProjectRow key={project.slug} project={project} index={index} />
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
