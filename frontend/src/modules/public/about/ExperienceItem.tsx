import type { Experience } from '../../../shared/api/types'
import { Tag } from '../../../shared/components/Tag'
import { formatDateRange } from '../../../shared/format'
import { texts } from '../../../shared/texts'
import './experience-marker.css'

export function ExperienceItem({ entry }: { entry: Experience }) {
  return (
    <li className="xp">
      <div>
        <p className="mono date">
          {formatDateRange(entry.startDate, entry.endDate)}
          <span aria-hidden="true" className="experience-marker" />
        </p>
        {entry.endDate === null && <p className="where">{texts.cv.current}</p>}
      </div>
      <div className="xp-body">
        <h3>{entry.role}</h3>
        <p className="where">{entry.location ? `${entry.company} · ${entry.location}` : entry.company}</p>
        <ul className="points">
          {entry.description.split('\n').map((line, index) => (
            <li key={index}>
              {line.includes('icpn.it') ? (
                <>
                  {line.split('icpn.it')[0]}
                  <a className="link-inline" href="https://icpn.it/">
                    icpn.it
                  </a>
                  {line.split('icpn.it')[1]}
                </>
              ) : (
                line
              )}
            </li>
          ))}
        </ul>
        {entry.skills && entry.skills.length > 0 && (
          <ul aria-label={texts.cv.skills} className="chips">
            {entry.skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}
