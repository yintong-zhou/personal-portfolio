import { useProjects } from '../../../shared/api/queries'
import { Container } from '../../../shared/components/Container'
import { HeroBackdrop } from '../../../shared/components/Decor'
import { QueryBoundary } from '../../../shared/components/QueryBoundary'
import { SectionTag } from '../../../shared/components/SectionTag'
import { texts } from '../../../shared/texts'
import { FeaturedCard } from './FeaturedCard'
import { ProjectArchive } from './ProjectArchive'

const FEATURED = 2

export function ProjectsPage() {
  const projects = useProjects()
  return (
    <>
      <title>{`${texts.projects.title} · ${texts.owner.name}`}</title>
      <section className="page-hero">
        <HeroBackdrop vertical="作品集" seal="作" />
        <Container>
          <p className="mono pop" style={{ fontSize: 13 }}>
            <span className="tag accent">
              <b>{texts.projects.tag}</b>
            </span>
          </p>
          <h1 className="h-page">{texts.projects.title}</h1>
          <p className="lead fade-in">{texts.projects.lead}</p>
        </Container>
      </section>
      <QueryBoundary padded query={projects} emptyText={texts.projects.empty}>
        {(items) => (
          <>
            <section style={{ padding: '90px 0 60px' }}>
              <Container>
                <div className="stack-col" style={{ gap: 56 }}>
                  <SectionTag>{texts.projects.featuredTag}</SectionTag>
                  <div className="pc-list">
                    {items.slice(0, FEATURED).map((project, index) => (
                      <FeaturedCard key={project.slug} project={project} index={index} />
                    ))}
                  </div>
                </div>
              </Container>
            </section>
            {items.length > FEATURED && (
              <section className="muted-band" style={{ padding: '80px 0 200px', borderTop: 'var(--ink)' }}>
                <Container>
                  <div className="stack-col" style={{ gap: 40 }}>
                    <ProjectArchive projects={items.slice(FEATURED)} startNumber={FEATURED + 1} />
                  </div>
                </Container>
              </section>
            )}
          </>
        )}
      </QueryBoundary>
    </>
  )
}
