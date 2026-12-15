import type { DossierPhase, Project, ProjectImage, ProjectSection } from '../types'

/**
 * Short year range from a timeline string:
 * "March 2025 – Present" → "2025–PRES", "October 2025 - October 2026" → "2025–26",
 * "May – August 2026" → "2026".
 */
export function projectYear(timeline: string) {
  const years = timeline.match(/\b(19|20)\d{2}\b/g) ?? []
  const present = /present/i.test(timeline)
  if (years.length === 0) return present ? 'PRESENT' : ''
  const first = years[0]
  const last = years[years.length - 1]
  if (present) return `${first}–PRES`
  if (last !== first) return `${first}–${last.slice(2)}`
  return first
}

/**
 * A 1–2 sentence version of a longer text for the home page: the first
 * sentence, plus the second if the first is very short.
 */
export function firstSentences(text: string) {
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)/g)?.map((s) => s.trim()) ?? [text.trim()]
  if (sentences.length > 1 && sentences[0].length < 90) return `${sentences[0]} ${sentences[1]}`
  return sentences[0]
}

/** The home page summary for a project: its `brief`, or the start of its summary. */
export function briefSummary(project: Project) {
  return project.brief ?? firstSentences(project.summary)
}

/**
 * A second view of the project for the hover crossfade on the home page: the
 * project's `hoverImage` if set, otherwise the first picture in its sections
 * that isn't the cover image.
 */
export function secondaryImage(project: Project) {
  if (project.hoverImage) return project.hoverImage
  const walk = (sections: ProjectSection[]): ProjectImage | undefined => {
    for (const section of sections) {
      const found = section.images?.find((img) => img.src !== project.cover?.src) ?? (section.subsections && walk(section.subsections))
      if (found) return found
    }
    return undefined
  }
  return walk(project.sections)
}

/** The first tag, used as the card's category label. */
export function projectCategory(project: Project) {
  return project.tags[0] ?? (project.category === 'industry' ? 'Industry' : 'Project')
}

export const PHASES: { id: DossierPhase; title: string }[] = [
  { id: 'objective', title: 'Objective & Constraints' },
  { id: 'design', title: 'Mechanical Architecture & Design' },
  { id: 'validation', title: 'Analysis & Validation' },
  { id: 'outcomes', title: 'Quantified Outcomes' },
]

/** Which dossier part a section belongs to, from its `phase` or its title. */
export function sectionPhase(section: ProjectSection): DossierPhase {
  if (section.phase) return section.phase
  const t = section.title.toLowerCase()
  if (/result|outcome|impact|lesson|next step/.test(t)) return 'outcomes'
  if (/overview|problem|requirement|need|objective|constraint/.test(t)) return 'objective'
  if (/fea|analysis|test|validation|prototyp|fitting|printing, assembly/.test(t)) return 'validation'
  return 'design'
}
