import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import dotnet from '../../../assets/icons/dotnet.svg'
import javascript from '../../../assets/icons/javascript.svg'
import sqlServer from '../../../assets/icons/microsoft-sql-server.svg'
import oracle from '../../../assets/icons/oracle.svg'
import postgresql from '../../../assets/icons/postgresql.svg'
import { texts } from '../../../shared/texts'

const dataLogos: Record<string, string> = {
  Oracle: oracle,
  'SQL Server': sqlServer,
  PostgreSQL: postgresql,
}

function Chips({ detail }: { detail: string }) {
  return (
    <ul className="chips" style={{ gap: 10 }}>
      {detail.split(', ').map((name) => (
        <li key={name} className="chip">
          {name}
        </li>
      ))}
    </ul>
  )
}

export function StackDiagram() {
  const figureRef = useRef<HTMLElement>(null)
  const { frontEnd, backend, data, services, summary } = texts.home.stack

  // The packets on the connectors only travel while the diagram is on screen.
  useEffect(() => {
    const figure = figureRef.current
    if (!figure || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      figure.dataset.inView = String(entry.isIntersecting)
    })
    observer.observe(figure)
    return () => observer.disconnect()
  }, [])

  return (
    <figure ref={figureRef} aria-label={summary} className="panel m-0">
      <div className="lattice" aria-hidden="true" style={{ position: 'absolute', inset: 0, opacity: 0.07 }} />
      <div className="stk">
        <div className="sc rl">
          <img src={javascript} alt="" width={28} height={28} />
          <h3>{frontEnd.label}</h3>
          <Chips detail={frontEnd.detail} />
        </div>
        <div className="cn" aria-hidden="true" />
        <div className="sc rv">
          <img src={dotnet} alt="" width={28} height={28} />
          <h3>{backend.label}</h3>
          <Chips detail={backend.detail} />
        </div>
        <div className="cn" aria-hidden="true" />
        <div className="dcol">
          <h3 className="mono dl">{data.label}</h3>
          <ul>
            {data.items.map((name) => (
              <li key={name} className="dt rr">
                {dataLogos[name] && <img src={dataLogos[name]} alt="" width={28} height={28} />}
                {name}
              </li>
            ))}
          </ul>
          <h3 className="mono dl second">{services.label}</h3>
          <ul>
            {services.items.map((name) => (
              <li key={name} className="dt rr">
                <ArrowUpRight aria-hidden="true" size={28} strokeWidth={2.6} color="var(--color-accent)" className="shrink-0" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  )
}
