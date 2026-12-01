import { Link, NavLink } from 'react-router'
import { texts } from '../../shared/texts'

const links = [
  { to: '/', label: texts.nav.home, end: true },
  { to: '/about', label: texts.nav.about, end: false },
  { to: '/projects', label: texts.nav.projects, end: false },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="prog" aria-hidden="true" />
      <nav className="bar" aria-label="Main">
        <Link to="/" viewTransition className="nl brand-link" aria-label={texts.owner.name}>
          <img className="brand-mark" src="/brand/logos/svg/yintong-mark-jade.svg" alt="" width="28" height="28" />
        </Link>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} viewTransition className="nl">
            {l.label}
          </NavLink>
        ))}
        <a className="btn-main" href="#contact">
          {texts.nav.contact}
        </a>
      </nav>
    </header>
  )
}
