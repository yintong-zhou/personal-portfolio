import { Container } from '../../../../shared/components/Container'
import { HeroBackdrop } from '../../../../shared/components/Decor'
import { texts } from '../../../../shared/texts'
import { HeroCopy } from './HeroCopy'

export function HomeHero() {
  return (
    <section data-hero="entrance" className="hero">
      <HeroBackdrop vertical="你好" seal="竹" />
      <Container className="w-full">
        <HeroCopy />
      </Container>
      <div className="cue" aria-hidden="true">
        <span className="mono">{texts.home.scroll}</span>
        <i />
      </div>
    </section>
  )
}
