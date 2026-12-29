import { useState } from 'react'
import { findings, type Finding } from '../data/research'

const domains = ['All', ...new Set(findings.map((f) => f.domain))] as const
type Domain = (typeof domains)[number]

const statusClass: Record<Finding['status'], string> = {
  'randomised trial': 'trial',
  'field trial': 'trial',
  observational: 'obs',
  law: 'law',
  preprint: 'pre',
}

export function Evidence() {
  const [d, setD] = useState<Domain>('All')
  const shown = d === 'All' ? findings : findings.filter((f) => f.domain === d)
  return (
    <>
      <section className="band soft">
        <h1>{d === 'All' ? 'The evidence' : d + ' evidence'}</h1>
        <p>Direct studies and rulings on AI-era over-reliance, gathered from primary sources and checked 29 Dec 2026. Each row names the method—what the finding can and cannot support. This is a reading list, not the guide.</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {domains.map((x) => (
            <button key={x} className="btn" aria-pressed={x === d} onClick={() => setD(x)}>{x}</button>
          ))}
        </div>
        <p role="status">{shown.length} of {findings.length} items · sorted newest first</p>
      </section>
      <section className="band">
        <ol className="evid">
          {[...shown].sort((a, b) => b.year - a.year).map((f) => (
            <li key={f.url}>
              <article>
                <div className="gap-2 md:flex md:items-baseline md:justify-between">
                  <h2>{f.title}</h2>
                  <span className={`pill ${statusClass[f.status]}`}>{f.status}</span>
                </div>
                <p>{f.text}</p>
                {f.caveat && <p className="note">Read with care: {f.caveat}</p>}
                <footer className="meta">
                  <a href={f.url}>{f.source}</a>
                  <span>{f.year} · {f.domain}</span>
                </footer>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
