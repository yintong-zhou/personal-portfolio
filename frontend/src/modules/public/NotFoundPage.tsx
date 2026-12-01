import { ButtonLink } from '../../shared/components/ButtonLink'
import { Container } from '../../shared/components/Container'
import { texts } from '../../shared/texts'

export function NotFoundPage() {
  return (
    <section className="page-hero">
      <Container>
        <title>{`${texts.notFound.title} · ${texts.owner.name}`}</title>
        <h1 className="h-page">{texts.notFound.title}</h1>
        <div className="hero-actions">
          <ButtonLink to="/" variant="main">
            {texts.notFound.back}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
