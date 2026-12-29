import { useEffect, useState, useSyncExternalStore } from 'react'
import { Moon, Sun, Link as LinkIcon, FileWarning, Gauge, ClipboardCheck, Radio } from 'lucide-react'
import { sections } from './lib/content'
import { useStored } from './lib/store'
import { Explorer } from './components/Explorer'
import { Loop } from './components/Loop'
import { Assessment } from './pages/Assessment'
import { Game } from './pages/Game'
import { Evidence } from './pages/Evidence'
import { Cases } from './pages/Cases'
import { Calibration } from './pages/Calibration'
import { AutoComplete, Citations } from './pages/Sources'
import { heroStats } from './data/research'

const pages = {
  cases: ['Case files', Cases],
  evidence: ['Evidence', Evidence],
  autocomplete: ['Auto-completion', AutoComplete],
  calibration: ['Calibration lab', Calibration],
  game: ['Game', Game],
  assessment: ['Assessment', Assessment],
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

  useEffect(() => { document.documentElement.setAttribute('data-theme', dark ? 'fieldguide' : 'fieldguide-light') }, [dark])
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
  const pct = Math.round((done.size / sections.length) * 100)

  return (
    <>
      <a href='#main' className='sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 z-50 btn btn-sm'>Skip to content</a>
      <header className='sticky top-0 z-30 shadow-lg shadow-black/10'>
        <div className='bg-neutral text-neutral-content px-[max(4vw,16px)] py-3 flex items-center justify-between gap-4'>
          <a href='#' className='brand display flex items-center gap-3 text-2xl font-bold tracking-tight no-underline'>
            <span className='grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content'><Radio size={18} /></span>
            Automation&nbsp;Bias<span className='hidden text-[.65rem] font-mono uppercase tracking-[.2em] opacity-60 sm:inline'>field guide</span>
          </a>
          <div className='flex items-center gap-4'>
            <span className='hidden items-center gap-3 md:flex' title={`${done.size} of ${sections.length} guide sections read`}>
              <span className='font-mono text-xs uppercase tracking-widest opacity-70'>Guide</span>
              <span className='radial-progress display text-xs font-bold' role='progressbar' aria-valuenow={pct} style={{ '--value': pct, '--size': '2.4rem', '--thickness': '4px' } as React.CSSProperties}>{pct}%</span>
            </span>
            <button className='btn btn-circle btn-ghost' onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
        <div className='bg-base-300 px-[max(4vw,12px)]'>
          <nav className='tabs tabs-box flex flex-wrap gap-1 overflow-x-auto py-1.5' aria-label='Main'>
            <a href='#' className={`tab ${!current && !Page ? 'tab-active' : ''}`} aria-current={!current && !Page ? 'page' : undefined}>Guide</a>
            {Object.entries(pages).map(([key, [label]]) => (
              <a key={key} href={`#${key}`} className={`tab ${route === key ? 'tab-active' : ''}`} aria-current={route === key ? 'page' : undefined}>{label}</a>
            ))}
            <span className='ml-auto hidden items-center font-mono text-xs uppercase tracking-widest opacity-70 lg:flex'>{done.size}/{sections.length} chapters read</span>
          </nav>
        </div>
      </header>

      <main id='main'>
        {current ? (
          <article className='band prose mx-auto'>
            <p className='kicker mb-2'>Section {index + 1} of {sections.length} · {current.group}</p>
            <h1>{current.title}</h1>
            <div dangerouslySetInnerHTML={{ __html: current.html }} />
            <div className='hazard my-8' aria-hidden='true' />
            <div className='flex flex-wrap gap-3'>
              <button className='btn' aria-pressed={done.has(current.slug)} onClick={() => toggle(current.slug)}>
                {done.has(current.slug) ? '✓ Marked as read' : 'Mark as read'}
              </button>
              <button className='btn btn-outline flex items-center gap-2' onClick={() =>
                navigator.clipboard.writeText(window.location.href).then(
                  () => setStatus({ route, text: 'Link copied' }), () => setStatus({ route, text: 'Copy the link from the address bar' }))}>
                <LinkIcon size={16} /> Copy link
              </button>
              <a href='#' className='btn btn-ghost no-underline'>All chapters</a>
            </div>
            {next && (
              <a href={`#${next.slug}`} className='card card-border mt-8 bg-base-200 p-5 no-underline transition hover:bg-base-300'>
                <span className='kicker'>Next chapter</span>
                <span className='display text-xl font-semibold'>{next.title}</span>
              </a>
            )}
            <p role='status' aria-live='polite'>{status}</p>
          </article>
        ) : Page ? (
          <Page />
        ) : (
          <>
            <section className='grid-bg band soft'>
              <p className='kicker'>Human factors · Field guide № 1</p>
              <h1 className='mt-3 max-w-3xl'>When the machine answers, do you stop checking?</h1>
              <p className='max-w-2xl text-lg'>Automation bias is over-relying on automated output even when contradictions sit right in front of you. This guide walks the loop it forms, the field record of what it has cost, and the engineering that bounds it.</p>
              <div className='my-6 flex flex-wrap gap-3'>
                <a className='btn btn-primary no-underline' href='#cases'><FileWarning size={18} /> Case files</a>
                <a className='btn btn-outline no-underline' href='#calibration'><Gauge size={18} /> Calibration lab</a>
                <a className='btn btn-outline no-underline' href='#assessment'><ClipboardCheck size={18} /> Assessment</a>
              </div>
              <Loop />
              <div className='stats stats-vertical mt-8 w-full shadow md:stats-horizontal'>
                {heroStats.map((s) => (
                  <div className='stat' key={s.k}>
                    <div className='stat-title font-mono text-xs uppercase tracking-widest'>{s.k}</div>
                    <div className='stat-value display'>{s.v}</div>
                    <div className='stat-desc'>{s.d}</div>
                  </div>
                ))}
              </div>
            </section>

            <Explorer />

            <section className='band soft'>
              <p className='kicker mb-1'>The written guide</p>
              <h2 className='mt-0'>Read chapter by chapter</h2>
              <ul className='cols list-none gap-6 md:grid md:grid-cols-2'>
                {sections.map((s, i) => (
                  <li key={s.slug} className={`card card-border bg-base-100 transition hover:-translate-y-0.5 hover:shadow-lg ${done.has(s.slug) ? 'border-2 border-success' : ''}`}>
                    <a href={`#${s.slug}`} className='flex items-start gap-4 p-5 no-underline'>
                      <span className='display text-2xl font-bold opacity-30'>{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <span className='display block text-lg font-semibold'>{s.title}</span>
                        <span className='kind'>{done.has(s.slug) ? '✓ read' : s.group}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </main>

      <footer className='bg-neutral text-neutral-content px-[max(4vw,16px)] py-8 flex flex-wrap items-center justify-between gap-4 text-sm'>
        <span>Built as a study aid. Case and experiment entries cite public sources — verify before decisions.</span>
        <button
          className='btn btn-sm btn-outline no-underline'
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
