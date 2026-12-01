import type { ReactNode } from 'react'

// The skewed black label above a section title, e.g. "02 // Stack".
export function SectionTag({ children, className = 'rl' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mono ${className}`}>
      <span className="tag">
        <b>{children}</b>
      </span>
    </p>
  )
}
