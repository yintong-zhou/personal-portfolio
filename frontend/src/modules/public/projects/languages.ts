import type { Project } from '../../../shared/api/types'
import { texts } from '../../../shared/texts'

export const languageOf = (project: Project) => project.language ?? texts.projects.other

// "All" first, then each language by number of projects (ties alphabetical).
export function languageFilters(projects: Project[]): { label: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const project of projects) counts.set(languageOf(project), (counts.get(languageOf(project)) ?? 0) + 1)
  const languages = [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
  return [{ label: texts.projects.all, count: projects.length }, ...languages]
}
