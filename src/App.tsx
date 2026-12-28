import { useDeferredValue, useEffect, useState, useSyncExternalStore } from 'react'
import { Moon, Sun, Link as LinkIcon } from 'lucide-react'
import { groups, sections, type Group } from './lib/content'
import { findings } from './data/research'
import { Loop } from './components/Loop'
import { Assessment } from './pages/Assessment'
import { Game } from './pages/Game'
import { AutoComplete, Citations } from './pages/Sources'

const pages = {
  autocomplete: ['Auto-completion bias', AutoComplete],
  assessment: ['Assessment', Assessment],
  game: ['Game', Game],
  citations: ['Citations', Citations],
} as const

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export default function App() {
  const route = useSyncExternalStore(subscribe, () => window.location.hash.slice(1))
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<Group>('All')
  const [done, setDone] = useState<ReadonlySet<string>>(new Set())
  const [copied, setStatus] = useState({ route: '', text: '' })
  const status = copied.route === route ? copied.text : ''
  const q = useDeferredValue(query.trim().toLowerCase())

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { window.scrollTo(0, 0) }, [route])

  const current = sections.find((s) => s.slug === route)
  const index = current ? sections.indexOf(current) : -1
  const next = sections[index + 1]
  const Page = Object.entries(pages).find(([key]) => key === route)?.[1][1]
  const shown = sections.filter((s) => (group === 'All' || s.group === group) && s.text.includes(q))
  const toggle = (slug: string) => {
    const copy = new Set(done)
    if (!copy.delete(slug)) copy.add(slug)
    setDone(copy)
  }

  return (
    <>
      <header className="sticky top-0 z-10">
        <div className="bar flex items-center justify-between">
          <a href="#" className="brand">Automation Bias</a>
          <button className="p-3" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        <nav className="levels" aria-label="Main">
          <a href="#" aria-current={!current && !Page && route !== 'evidence' ? 'page' : undefined}>Guide</a>
          <a href="#evidence" aria-current={route === 'evidence' ? 'page' : undefined}>Recent evidence</a>
          {Object.entries(pages).map(([key, [label]]) => (
            <a key={key} href={`#${key}`} aria-current={route === key ? 'page' : undefined}>{label}</a>
          ))}
          <span className="ml-auto">{done.size} of {sections.length} read</span>
        </nav>
      </header>
      <main>
        {current ? (
          <article className="band prose">
            <a href="#">Back to all sections</a>
            <h1>{current.title}</h1>
            <div dangerouslySetInnerHTML={{ __html: current.html }} />
            <div className="flex flex-wrap gap-3 pt-6">
              <button className="btn" aria-pressed={done.has(current.slug)} onClick={() => toggle(current.slug)}>
                {done.has(current.slug) ? 'Marked as read' : 'Mark as read'}
              </button>
              <button className="btn flex items-center gap-2" onClick={() =>
                navigator.clipboard.writeText(window.location.href).then(
                  () => setStatus({ route, text: 'Link copied' }), () => setStatus({ route, text: 'Copy the link from the address bar' }))}>
                <LinkIcon size={16} /> Copy link
              </button>
              {next && <a className="btn" href={`#${next.slug}`}>Next: {next.title}</a>}
            </div>
            <p role="status">{status}</p>
          </article>
        ) : Page ? (
          <Page />
        ) : route === 'evidence' ? (
          <section className="band">
            <h1>Recent evidence</h1>
            <p>These items were researched separately and are not part of the original guide.</p>
            {findings.map((f) => (
              <div key={f.url} className="item">
                <h2>{f.title}</h2><p>{f.text}</p><a href={f.url}>{f.source}</a>
              </div>
            ))}
          </section>
        ) : (
          <>
            <section className="band soft">
              <h1>When the machine answers, do you stop checking?</h1>
              <p>Automation bias is over-relying on automated output, even when evidence against it is in front of you. Step through how it takes hold.</p>
              <Loop />
            </section>
            <section className="band">
              <h2>Read the guide</h2>
              <label className="block">Search the guide
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
              <div className="flex flex-wrap gap-2 py-4">
                {groups.map((g) => <button key={g} className="btn" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
              </div>
              <ul>
                {shown.map((s) => (
                  <li key={s.slug} className="item"><a href={`#${s.slug}`}>{s.title}</a><span>{done.has(s.slug) ? 'Read' : s.group}</span></li>
                ))}
              </ul>
              {shown.length === 0 && <p>No sections match. Try a shorter search or choose All.</p>}
            </section>
          </>
        )}
      </main>
      <footer className="bar py-8">Reading progress lasts until you reload the page.</footer>
    </>
  )
}
