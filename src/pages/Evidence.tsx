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
  const shown = (d === 'All' ? findings : findings.filter((f) => f.domain === d)).slice().sort((a, b) => b.year - a.year)
  return (
    <>
      <section className='grid-bg band soft'>
        <p className='kicker'>Primary sources · checked 29 Dec 2026</p>
        <h1 className='mt-3'>The evidence</h1>
        <p className='max-w-2xl text-lg'>Direct studies and rulings on AI-era over-reliance. Every card names its method, because “what kind of study is this?” is the most important question a non-expert can ask — and the one automation bias most reliably suppresses.</p>
        <div className='join my-4 flex-wrap'>
          {domains.map((x) => (
            <button key={x} className={`btn btn-sm ${x === d ? 'btn-primary' : 'btn-outline'}`} onClick={() => setD(x)}>{x}</button>
          ))}
        </div>
        <p role='status' className='font-mono text-xs uppercase tracking-widest opacity-70'>{shown.length} of {findings.length} items · newest first</p>
      </section>
      <section className='band'>
        <ul className='grid list-none gap-5 md:grid-cols-2'>
          {shown.map((f) => (
            <li key={f.url} className={`card card-border bg-base-100 shadow-sm ${f.status.includes('trial') ? 'border-l-4 border-l-secondary' : ''}`}>
              <div className='card-body p-5'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className={`pill ${statusClass[f.status]}`}>{f.status}</span>
                  <span className='kind ml-auto'>{f.domain} · {f.year}</span>
                </div>
                <h2 className='card-title text-lg leading-snug'>{f.title}</h2>
                <p className='text-sm'>{f.text}</p>
                {f.caveat && <p className='text-sm opacity-75'><b>With care:</b> {f.caveat}</p>}
                <div className='card-actions justify-end'>
                  <a href={f.url} className='link link-hover text-sm' target='_blank' rel='noreferrer'>{f.source} ↗</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
