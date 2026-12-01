import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { texts } from '../texts'

export function LoadError() {
  return (
    <p role="alert" className="text-destructive">
      {texts.errors.load}
    </p>
  )
}

// `padded` is for a boundary that fills a whole page: the messages then get their own container and space.
export function QueryBoundary<T>({
  query,
  emptyText,
  children,
  padded = false,
}: {
  query: UseQueryResult<T[]>
  emptyText: string
  children: (items: T[]) => ReactNode
  padded?: boolean
}) {
  const message = (node: ReactNode) => (padded ? <div className="wrap" style={{ paddingBlock: 80 }}>{node}</div> : node)
  if (query.isPending) return null
  if (query.isError) return message(<LoadError />)
  if (!query.data.length) return message(<p className="text-muted-foreground">{emptyText}</p>)
  return children(query.data)
}
