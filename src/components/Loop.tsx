import { useState } from 'react'

const steps = [
  ['The system is reliable', 'High reliability produces many uneventful interactions.'],
  ['Deferring works', 'Each successful act of deference looks reasonable.'],
  ['Trust generalises', 'Confidence spreads beyond what was actually checked.'],
  ['Checking decays', 'Verification effort quietly falls.'],
  ['Errors slip through', 'Unflagged problems are missed, and bad outputs are acted on.'],
  ['No correction arrives', 'Outcomes stay silent or get blamed on the system, so the loop restarts.'],
] as const

export function Loop() {
  const [i, setI] = useState(0)
  return (
    <div className='max-w-5xl'>
      <p className='kicker mb-2'>The self-sealing loop</p>
      <ol className='loop'>
        {steps.map(([name]) => {
          const n = steps.findIndex((s) => s[0] === name)
          return (
            <li key={name} className='h-full'>
              <button className={`btn w-full h-full ${n === i ? 'btn-primary' : 'btn-outline'}`} aria-pressed={n === i} onClick={() => setI(n)}>
                <b>{name}</b>
              </button>
            </li>
          )
        })}
      </ol>
      <div className='alert alert mt-2 flex flex-wrap justify-between gap-3 py-3 shadow-none'>
        <span aria-live='polite'>{steps[i]?.[1]}</span>
        <button className='btn btn-sm btn-neutral' onClick={() => setI((i + 1) % steps.length)}>Next step →</button>
      </div>
    </div>
  )
}
