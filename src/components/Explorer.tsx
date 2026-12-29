import { useDeferredValue, useState, type ReactNode } from 'react'
import { library, type Entry, type Kind } from '../data/library'
import { groups, type Group } from '../lib/content'

const views: Record<Group, { intro: string; kinds: Kind[] }> = {
  All: { intro: 'Search everything, or pick a type of material to browse.', kinds: ['Guide passage', 'Concept', 'Question', 'Playbook', 'Scenario', 'Case study', 'Term', 'Source'] },
  Understand: { intro: 'Learn the ideas: open a question, then explore the concepts behind it.', kinds: ['Question', 'Concept'] },
  Apply: { intro: 'Do the work: tick off a checklist, or think through a practice scenario.', kinds: ['Playbook', 'Scenario'] },
  Reference: { intro: 'Look things up: terms from A to Z, real cases and sources.', kinds: ['Term', 'Case study', 'Source'] },
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function Mark({ text, words }: { text: string; words: string[] }): ReactNode {
  if (!words.length) return text
  return text.split(new RegExp(`(${words.map(escape).join('|')})`, 'gi')).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

function Card({ entry, words }: { entry: Entry; words: string[] }) {
  const at = words.length ? Math.max(0, entry.body.toLowerCase().indexOf(words[0] ?? '') - 60) : 0
  const long = entry.body.length > 320
  return (
    <div className='card card-border item bg-base-100 shadow-sm'>
      <span className='kind'>{entry.kind}</span>
      <h3 className='text-lg font-semibold leading-snug'><Mark text={entry.title} words={words} /></h3>
      <p className='break-words text-[.95rem]'><Mark text={long ? `${at ? '…' : ''}${entry.body.slice(at, at + 280)}…` : entry.body} words={words} /></p>
      {entry.steps && entry.steps.map((s) => <label key={s} className='tick'><input type='checkbox' className='checkbox checkbox-sm' /> <span><Mark text={s} words={words} /></span></label>)}
      {entry.href && entry.kind === 'Guide passage' && <a href={`#${entry.href}`} className='link text-sm'>Read the full chapter →</a>}
      {entry.href && entry.kind === 'Source' && <a href={entry.href} className='link text-sm' target='_blank' rel='noreferrer'>Open source ↗</a>}
      {entry.href && entry.kind === 'Case study' && <a href={entry.href} className='link text-sm' target='_blank' rel='noreferrer'>Read the account ↗</a>}
    </div>
  )
}

export function Explorer() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<Group>('All')
  const [kind, setKind] = useState<Kind | null>(null)
  const words = useDeferredValue(query).toLowerCase().split(/\s+/).filter(Boolean)
  const view = views[group]
  const matches = (e: Entry) => {
    const hay = `${e.title} ${e.body} ${e.steps?.join(' ') ?? ''}`.toLowerCase()
    return words.every((w) => hay.includes(w))
  }
  // A search covers the chosen view; "All" covers the whole library.
  let shown = library.filter((e) => view.kinds.includes(e.kind) && (!kind || e.kind === kind) && matches(e))
  const inTitle = (e: Entry) => Number(words.some((w) => e.title.toLowerCase().includes(w)))
  if (words.length) shown = shown.sort((a, b) => inTitle(b) - inTitle(a))
  else if (group === 'Reference') shown = shown.sort((a, b) => view.kinds.indexOf(a.kind) - view.kinds.indexOf(b.kind) || a.title.localeCompare(b.title))
  const overview = group === 'All' && !words.length && !kind

  return (
    <section className='band'>
      <p className='kicker mb-1'>The library</p>
      <h2 className='mt-0'>Search and explore</h2>
      <label className='block max-w-xl'>Search {group === 'All' ? 'the whole site' : group}
        <input type='search' className='input input-bordered w-full max-w-xl' value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <div className='join my-3 flex-wrap max-w-lg'>
        {groups.map((g) => <button key={g} className={`btn btn-sm ${g === group ? 'btn-primary' : 'btn-outline'}`} onClick={() => { setGroup(g); setKind(null) }}>{g}</button>)}
      </div>
      <p>{view.intro}</p>
      {view.kinds.length > 1 && (
        <div className='my-2 flex flex-wrap gap-2'>
          {view.kinds.map((k) => (
            <button key={k} className={`btn btn-xs ${k === kind ? 'btn-neutral' : 'btn-soft'}`} aria-pressed={k === kind} onClick={() => setKind(k === kind ? null : k)}>
              {k} ({library.filter((e) => e.kind === k && matches(e)).length})
            </button>
          ))}
        </div>
      )}
      {!overview && <p role='status' className='font-mono text-xs uppercase tracking-widest opacity-70'>{shown.length} results</p>}
      {overview ? null : group === 'Understand' && !words.length
          ? shown.map((e) => e.kind === 'Question'
          ? <details key={e.title} className='collapse collapse-arrow bg-base-200 my-1.5 rounded-box'><summary className='collapse-title font-semibold text-base-content'>{e.title}</summary><div className='collapse-content'><p>{e.body}</p></div></details>
          : <Card key={e.title} entry={e} words={words} />)
        : <div className={`mt-3 grid gap-4 ${group === 'Apply' ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3'}`}>{shown.map((e) => <Card key={`${e.kind}${e.title}`} entry={e} words={words} />)}</div>}
      {!overview && !shown.length && <p>Nothing matches here. Try fewer words or choose All.</p>}
    </section>
  )
}
