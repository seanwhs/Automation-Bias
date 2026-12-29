import { useEffect, useState, useSyncExternalStore } from 'react'
import { Moon, Sun, Link as LinkIcon } from 'lucide-react'
import { sections } from './lib/content'
import { useStored } from './lib/store'
import { Explorer } from './components/Explorer'
import { Loop } from './components/Loop'
import { Assessment } from './pages/Assessment'
import { Game } from './pages/Game'
import { Evidence } from './pages/Evidence'
import { Calibration } from './pages/Calibration'
import { AutoComplete, Citations } from './pages/Sources'

const pages = {
  autocomplete: ['Auto-completion bias', AutoComplete],
  assessment: ['Assessment', Assessment],
  game: ['Game', Game],
  evidence: ['Evidence', Evidence],
  calibration: ['Calibration lab', Calibration],
  citations: ['Citations', Citations],
} as const

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export default function App() {
  const route = useSyncExternalStore(subscribe, () => window.location.hash.slice(1))
  const [dark, setDark] = useStored('ab.theme', window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [doneArr, setDoneArr] = useStored<string[]>('ab.read', [])
  const done = new Set(doneArr)
  const [copied, setStatus] = useState({ route: '', text: '' })
  const status = copied.route === route ? copied.text : ''

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { window.scrollTo(0, 0) }, [route])

  const current = sections.find((s) => s.slug === route)
  const index = current ? sections.indexOf(current) : -1
  const next = sections[index + 1]
  const Page = Object.entries(pages).find(([key]) => key === route)?.[1][1]
  const toggle = (slug: string) => {
    const copy = new Set(doneArr)
    if (!copy.delete(slug)) copy.add(slug)
    setDoneArr([...copy])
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
          <a href="#" aria-current={!current && !Page ? 'page' : undefined}>Guide</a>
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
        ) : (
          <>
            <section className="band soft">
              <h1>When the machine answers, do you stop checking?</h1>
              <p>Automation bias is over-relying on automated output, even when evidence against it is in front of you. Step through how it takes hold, test yourself, and read the experiments that measure it.</p>
              <Loop />
              <div className="flex flex-wrap gap-3 pt-4">
                <a className="btn" href="#calibration">Try the calibration lab</a>
                <a className="btn" href="#assessment">Take the assessment</a>
              </div>
            </section>
            <Explorer />
            <section className="band soft">
              <h2>Read the guide</h2>
              <ul>
                {sections.map((s) => (
                  <li key={s.slug} className="item"><a href={`#${s.slug}`}>{s.title}</a><span>{done.has(s.slug) ? 'Read' : s.group}</span></li>
                ))}
              </ul>
            </section>
          </>
        )}
      </main>
      <footer className="bar py-8 flex flex-wrap items-center gap-4 justify-between">
        <span>Saved to this browser only: reading progress, quiz and game results.</span>
        <button
          className="btn"
          onClick={() => {
            if (!window.confirm('Clear saved progress and scores on this device?')) return
            for (const k of Object.keys(localStorage)) if (k.startsWith('ab.')) localStorage.removeItem(k)
            setDoneArr([])
          }}
        >
          Reset saved progress
        </button>
      </footer>
    </>
  )
}
