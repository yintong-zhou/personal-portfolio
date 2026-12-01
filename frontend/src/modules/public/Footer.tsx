import { Link } from 'react-router'
import { ArrowIcon } from '../../shared/components/ArrowIcon'
import { Sparkle } from '../../shared/components/Decor'
import { SectionTag } from '../../shared/components/SectionTag'
import { buttonClass } from '../../shared/components/buttonStyles'
import { site } from '../../shared/site'
import { texts } from '../../shared/texts'
import { ThemeSwitcher } from './ThemeSwitcher'

const pageLinks = [
  { to: '/', label: texts.nav.home },
  { to: '/about', label: texts.nav.about },
  { to: '/projects', label: texts.nav.projects },
]

// The closing band (reached by the Contact link in the navigation) and the black footer. Both appear on every page.
export function Footer() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="contact">
        <div className="lattice" aria-hidden="true" />
        <Sparkle top="16%" left="82%" size={46} />
        <Sparkle top="70%" left="70%" size={24} delay={1} fill="var(--color-background)" />
        <span className="zh zh-big rr" lang="zh-Hans" aria-hidden="true">
          合作
        </span>
        <div className="wrap">
          <SectionTag>{texts.contact.tag}</SectionTag>
          <h2 id="contact-title" className="rv">
            {texts.contact.titleStart} <span className="hit">{texts.contact.titleHit}</span>
          </h2>
          <p className="copy rv">
            {texts.contact.copy} {texts.closing.line}
          </p>
          <a href={`mailto:${site.email}`} className={`${buttonClass('main')} rv`}>
            {texts.closing.action}
            <ArrowIcon />
          </a>
        </div>
      </section>
      <footer className="foot">
        <div className="wrap">
          <div className="footer-identity">
            <img src="/brand/logos/svg/yintong-mark-white.svg" alt="" width="40" height="40" />
            <div>
            <p className="mono line">
              © {new Date().getFullYear()} {texts.owner.name} · {texts.footer.continued} ·{' '}
              <span className="zh" lang="zh-Hans">
                未完待续
              </span>
            </p>
            <p className="mono line">
              {texts.owner.role} · {texts.owner.location}
            </p>
            </div>
          </div>
          <ul>
            {pageLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} viewTransition className="nl">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.githubUrl} className="nl">
                {texts.footer.github}
              </a>
            </li>
            <li>
              <a href={site.linkedinUrl} className="nl">
                {texts.footer.linkedin}
              </a>
            </li>
          </ul>
          <ThemeSwitcher />
          <small className="mono">{texts.footer.trademarks}</small>
        </div>
      </footer>
    </>
  )
}
