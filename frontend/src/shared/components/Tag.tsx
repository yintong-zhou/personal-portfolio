import type { ReactNode } from 'react'

// A technology or skill chip. It is a list item: chips always sit in a <ul class="chips">.
export function Tag({ children }: { children: ReactNode }) {
  return <li className="chip">{children}</li>
}
