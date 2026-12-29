import { marked } from 'marked'
import raw from '../data/guide.md?raw'

export const groups = ['All', 'Understand', 'Apply', 'Reference'] as const
export type Group = (typeof groups)[number]
export interface Section { slug: string; title: string; group: Group; html: string; text: string }

const groupFor = (t: string): Group =>
  /Glossary|Reading|Conclusion|Rules/.test(t) ? 'Reference'
  : /Definition|Failure Modes|Why It|Manifest|Evidence|Experiments|Safety|Agent|Anatomy/.test(t) ? 'Understand' : 'Apply'

export const sections: Section[] = raw.split(/^## /m).slice(1).map((chunk) => {
  const [title = '', ...rest] = chunk.split('\n')
  const body = rest.join('\n')
    .replace(/```mermaid[\s\S]*?```/g, '*See the interactive feedback loop on the home page.*')
    .replace(/^---\s*$/gm, '')
  return {
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title, group: groupFor(title),
    html: marked.parse(body, { async: false }),
    text: `${title} ${body}`.toLowerCase(),
  }
})
