import { useMemo, useState } from 'react'

// Bayes on a screening test. Base rate P, sensitivity (true-positive rate) S,
// false-positive rate F. Of a screened population we derive the four cells.
export function Calibration() {
  const [base, setBase] = useState(0.5)   // % of items that truly hide a problem
  const [sens, setSens] = useState(90)     // % of real problems the tool flags
  const [fpr, setFpr] = useState(5)         // % of clean items the tool wrongly flags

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
      ppv: alerted ? flaggedReal / alerted : 0,            // alert is real
      npv: quiet ? missed / quiet : 0,                      // silence hides a problem
      burdenReal: problem ? flaggedReal / problem : 0,      // tool finds real problems
    }
  }, [base, sens, fpr])

  const cells = [
    { key: 'flaggedReal', v: m.flaggedReal, label: 'Problems flagged', tone: 'ok' },
    { key: 'flaggedFake', v: m.flaggedFake, label: 'Clean items flagged', tone: 'warn' },
    { key: 'missed', v: m.missed, label: 'Problems missed (silence)', tone: 'bad' },
    { key: 'cleanQuiet', v: m.cleanQuiet, label: 'Clean left quiet', tone: 'calm' },
  ]
  const r = (n: number) => Math.round(n).toLocaleString('en-US')
  const p = (x: number) => `${(x * 100).toFixed(x * 100 >= 10 ? 0 : 1)}%`

  return (
    <section className="band">
      <h1>Calibration lab</h1>
      <p>Errors of omission hide in the quiet cells. Move the sliders on a screening tool that checks 10,000 items—code, claims, transactions, scans—and see what a green tick and a silent row really mean.</p>

      <div className="grid gap-x-8 gap-y-4 md:grid-cols-3">
        <label className="block">How often is a real problem present? <b>{base}%</b>
          <input type="range" min={0.1} max={30} step={0.1} value={base} onChange={(e) => setBase(+e.target.value)} />
        </label>
        <label className="block">Tool catches what share of real problems (sensitivity)? <b>{sens}%</b>
          <input type="range" min={40} max={99} step={1} value={sens} onChange={(e) => setSens(+e.target.value)} />
        </label>
        <label className="block">Tool wrongly flags what share of clean items? <b>{fpr}%</b>
          <input type="range" min={0} max={30} step={0.5} value={fpr} onChange={(e) => setFpr(+e.target.value)} />
        </label>
      </div>

      <div className="cells mt-6">
        {cells.map((c) => (
          <div key={c.key} className={`cell ${c.tone}`}>
            <span className="num">{r(c.v)}</span>
            <span className="lab">{c.label}</span>
          </div>
        ))}
      </div>

      <div className="readouts">
        <p><b>{p(m.ppv)}</b> of alerts are real problems. The rest are noise that still asks for your attention.</p>
        <p><b>{p(m.npv)}</b> is the chance that a silent “no flag” item actually hides a problem — the error of omission, quantified.</p>
        <p>The tool clears {p(1 - m.npv)} of quiet items correctly, which is why silence feels safe even when it rarely is at low base rates.</p>
      </div>

      <p className="note">Drop the base rate toward the rare end and watch the flagged pool fill with clean items while the missed problems slip by unremarked. That is why “the detector found nothing” is weak evidence, and why healthy oversight reads raw data even on green days.</p>
    </section>
  )
}
