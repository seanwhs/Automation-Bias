import { useMemo, useState } from 'react'
import { caseFiles, type CaseFile, type CaseMode } from '../data/cases'

const modeBadge: Record<CaseMode, { label: string; cls: string; blurb: string }> = {
  commission: { label: 'Commission', cls: 'badge-warning', blurb: 'acted on the machine’s wrong answer' },
  omission: { label: 'Omission', cls: 'badge-error', blurb: 'trusted the machine’s silence' },
  both: { label: 'Both', cls: 'badge-info', blurb: 'the two failure modes compounded' },
}
const domains = ['All', ...new Set(caseFiles.map((c) => c.domain))]

function Card({ c }: { c: CaseFile }) {
  const b = modeBadge[c.mode]
  return (
    <li className='case card card-border bg-base-100 shadow-sm' data-mode={c.mode}>
      <div className='card-body gap-2 p-5'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='font-mono text-xs tracking-[.14em] opacity-70'>{c.year}</span>
          <span className={`badge badge-sm badge-outline ${b.cls}`}>{b.label}</span>
          <span className='kind ml-auto'>{c.domain}</span>
        </div>
        <h2 className='card-title text-lg'>{c.name}</h2>
        <p className='text-sm font-semibold text-primary not-italic'>{c.toll}</p>
        <p>{c.story}</p>
        <p className='text-sm'><b>The seam:</b> {c.trigger}</p>
        <p className='text-sm'><b>What would have helped:</b> {c.lesson}</p>
        <div className='card-actions justify-end mt-1'>
          <a href={c.url} className='link link-hover text-sm' target='_blank' rel='noreferrer'>{c.source} ↗</a>
        </div>
      </div>
    </li>
  )
}

export function Cases() {
  const [q, setQ] = useState('')
  const [d, setD] = useState('All')
  const [m, setM] = useState<CaseMode | 'All'>('All')
  const shown = useMemo(() => {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean)
    return caseFiles
      .filter((c) => (d === 'All' || c.domain === d) && (m === 'All' || c.mode === m))
      .filter((c) => w.every((x) => `${c.name} ${c.story} ${c.lesson} ${c.toll} ${c.domain}`.toLowerCase().includes(x)))
      .sort((a, b) => a.year - b.year)
  }, [q, d, m])
  const commission = shown.filter((c) => c.mode === 'commission' || c.mode === 'both').length
  const omission = shown.filter((c) => c.mode === 'omission' || c.mode === 'both').length

  return (
    <>
      <section className='grid-bg band soft'>
        <p className='kicker'>The record · {caseFiles.length} documented incidents, 1979–2025</p>
        <h1 className='mt-3'>Case files</h1>
        <p className='max-w-2xl text-lg'>Automation bias is easiest to learn from other people’s inspections. Each file names the failure mode, the exact seam where a human stopped checking, and what the investigation recommended.</p>
        <div className='stats stats-vertical mt-4 shadow md:stats-horizontal'>
          <div className='stat'><div className='stat-title font-mono uppercase text-xs tracking-widest'>Shown</div><div className='stat-value display'>{shown.length}</div></div>
          <div className='stat'><div className='stat-title font-mono uppercase text-xs tracking-widest'>Commission mix</div><div className='stat-value display text-warning'>{commission}</div><div className='stat-desc'>acted on wrong outputs</div></div>
          <div className='stat'><div className='stat-title font-mono uppercase text-xs tracking-widest'>Omission mix</div><div className='stat-value display text-error'>{omission}</div><div className='stat-desc'>trusted the silence</div></div>
          <div className='stat'><div className='stat-title font-mono uppercase text-xs tracking-widest'>Span</div><div className='stat-value display'>{shown.length ? `${shown[0].year}–${shown[shown.length - 1].year}` : '—'}</div></div>
        </div>
      </section>
      <section className='band'>
        <label className='block max-w-xl'>Search the files
          <input type='search' className='input input-bordered w-full' placeholder='alarms, stall, citations, CAD…' value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className='my-3 flex flex-wrap gap-2'>
          {domains.map((x) => <button key={x} className={`btn btn-sm ${d === x ? 'btn-primary' : 'btn-outline'}`} onClick={() => setD(x)}>{x}</button>)}
        </div>
        <div className='flex flex-wrap gap-2'>
          {(['All', 'commission', 'omission', 'both'] as const).map((x) => (
            <button key={x} className={`btn btn-sm btn-soft ${m === x ? 'btn-primary' : ''}`} onClick={() => setM(x)}>{x === 'All' ? 'any failure mode' : `${x} — ${modeBadge[x].blurb}`}</button>
          ))}
        </div>
        <p role='status' className='font-mono text-xs uppercase tracking-widest opacity-70 py-3'>{shown.length} of {caseFiles.length} files · oldest first</p>
        <ul className='grid list-none gap-5 md:grid-cols-2'>
          {shown.map((c) => <Card key={c.id} c={c} />)}
        </ul>
        {!shown.length && <p>Nothing matches. Try “alert”, “stall”, “CAD” or clear the filters.</p>}
        <p className='mt-6 text-sm opacity-80 max-w-2xl'>Summaries condense official reports and reputable coverage; links go to article pages that cite the primary documents. Figures are cross-checked as of Dec 2026 — verify the primary report before you repeat them.</p>
      </section>
    </>
  )
}
