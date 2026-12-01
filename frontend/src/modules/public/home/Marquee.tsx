import { Blossom } from '../../../shared/components/Decor'
import { texts } from '../../../shared/texts'

// Decorative ticker: the words are repeated, so it stays out of the accessibility tree.
function Group() {
  const items = [...texts.home.marquee.slice(0, 1), '开发者', ...texts.home.marquee.slice(1)]
  return (
    <span className="marquee-group">
      {items.map((item) => (
        <span key={item} className="contents">
          {/[一-鿿]/.test(item) ? (
            <span className="zh" lang="zh-Hans">
              {item}
            </span>
          ) : (
            <span>{item}</span>
          )}
          <span style={{ width: 18, height: 18, display: 'inline-block' }}>
            <Blossom fill="var(--color-accent-light)" />
          </span>
        </span>
      ))}
    </span>
  )
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mq">
        {Array.from({ length: 6 }, (_, i) => (
          <Group key={i} />
        ))}
      </div>
    </div>
  )
}
