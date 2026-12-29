import { useMemo, useState } from 'react'

const presets = [
  { name: 'Lung cancer screening', base: 0.2, sens: 85, fpr: 6 },
  { name: 'Fraud detection', base: 0.1, sens: 75, fpr: 2 },
  { name: 'Security log triage', base: 2, sens: 90, fpr: 5 },
  { name: 'Content moderation', base: 4, sens: 80, fpr: 10 },
  { name: 'Code review queue', base: 12, sens: 85, fpr: 4 },
]

// Bayes on a screening tool: base rate P, sensitivity S (flags real problems),
// false-positive rate F (flags clean items). Derived on 10,000 items.
export function Calibration() {
  const [base, setBase] = useState(0.5)
  const [sens, setSens] = useState(90)
  const [fpr, setFpr] = useState(5)

  const m = useMemo(() => {
    const N = 10_000
    const problem = (N * base) / 100
    const clean = N - problem
    const flaggedReal = (problem * sens) / 100
    const missed = problem - flaggedReal
    const flaggedFake = (clean * fpr) / 100
    const cleanQuiet = clean - flaggedFake
    const alerted = flaggedReal + flaggedFake
    const quiet = missed + cleanQuiet
    return {
      problem, clean, flaggedReal, missed, flaggedFake, cleanQuiet, alerted, quiet,
      ppv: alerted ? flaggedReal / alerted : 0,
      npv: quiet ? missed / quiet : 0,
    }
  }, [base, sens, fpr])

  const cells = [
    { key: 'flaggedReal', v: m.flaggedReal, label: 'Real problems flagged', tone: 'ok' },
    { key: 'flaggedFake', v: m.flaggedFake, label: 'Clean items flagged (noise)', tone: 'warn' },
    { key: 'missed', v: m.missed, label: 'Problems missed in silence', tone: 'bad' },
    { key: 'cleanQuiet', v: m.cleanQuiet, label: 'Clean, correctly quiet', tone: 'calm' },
  ]
  const r = (n: number) => Math.round(n).toLocaleString('en-US')
  const p = (x: number) => `${(x * 100).toFixed(x * 100 >= 10 ? 0 : 1)}%`
  const set = (x: typeof presets[number]) => { setBase(x.base); setSens(x.sens); setFpr(x.fpr) }

  return (
    <section className='band prose mx-auto'>
      <p className='kicker'>Interactive · Bayes you can feel</p>
      <h1>Calibration lab</h1>
      <p>Errors of omission live in the quiet cells. You screen 10,000 items — code, claims, transactions, scans — with one detector. Move the sliders, or start from a realistic preset, and watch what “a green tick” and “a silent row” actually mean.</p>

      <div className='no-print my-4 flex flex-wrap gap-2 not-prose'>
        {presets.map((x) => <button key={x.name} className='btn btn-sm btn-soft' onClick={() => set(x)}>{x.name}</button>)}
      </div>

      <div className='grid gap-x-8 gap-y-5 not-prose md:grid-cols-3 max-w-4xl'>
        <label className='block'>Real problem present in… <b>{base}%</b> of items
          <input type='range' className='range range-primary range-sm' min={0.1} max={30} step={0.1} value={base} onChange={(e) => setBase(+e.target.value)} />
        </label>
        <label className='block'>Detector flags <b>{sens}%</b> of real problems
          <input type='range' className='range range-secondary range-sm' min={40} max={99} step={1} value={sens} onChange={(e) => setSens(+e.target.value)} />
        </label>
        <label className='block'>Detector false-alarms on <b>{fpr}%</b> of clean items
          <input type='range' className='range range-warning range-sm' min={0} max={30} step={0.5} value={fpr} onChange={(e) => setFpr(+e.target.value)} />
        </label>
      </div>

      <div className='cells mt-6 not-prose'>
        {cells.map((c) => (
          <div key={c.key} className={`cell ${c.tone}`}>
            <span className='num'>{r(c.v)}</span>
            <span className='lab'>{c.label}</span>
          </div>
        ))}
      </div>

      <div className='readouts'>
        <p><b className='text-warning'>{p(m.ppv)}</b> of alerts point at real problems — the rest is noise that still bills your attention.</p>
        <p><b className='text-error'>{p(m.npv)}</b> is the chance that a silent “no flag” item actually hides a problem: the error of omission, sized.</p>
        <p>The tool keeps {p(1 - m.npv)} of quiet items genuinely safe, which is exactly why silence <em>feels</em> like evidence even when, at low base rates, it barely is.</p>
      </div>

      <p className='note mt-4 max-w-2xl'>Drop the base rate toward the rare end. The flagged pile fills with false alarms (alert fatigue begins), while most real problems walk through unremarked (complacency begins). Same detector, two opposite failures — and only structural checking survives both.</p>
    </section>
  )
}
