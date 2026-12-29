import { useStored } from '../lib/store'
import { rounds } from '../data/modules'

export function Game() {
  const [i, setI] = useStored('ab.game.i', 0)
  const [choices, setChoices] = useStored<boolean[]>('ab.game.choices', [])
  const round = rounds[i]
  const choice = choices[i]
  const badAccepted = rounds.filter((r, n) => !r.ok && choices[n] === true).length
  const goodRejected = rounds.filter((r, n) => r.ok && choices[n] === false).length
  const good = rounds.length - badAccepted - goodRejected
  const verdict = good >= rounds.length * 0.8 ? 'Sharp. You read the completion before believing it.'
    : good >= rounds.length * 0.5 ? 'Mixed. A few suggestions slipped past on pattern-matching, not on checking.'
    : 'The autocomplete felt right and you took it — which is exactly how this bias works. Play again after the Evidence page.'
  return (
    <section className='band prose mx-auto'>
      <p className='kicker'>Training · {rounds.length} completions</p>
      <h1>Accept or reject?</h1>
      <p>Each greyed completion is a suggestion you could press Tab to take. Check it before you decide — some are right, some are subtly wrong. Time yourself mentally; rubber-stamping usually feels fast.</p>
      {round ? (
        <>
          <p><span className='font-mono text-primary'>Round {i + 1}</span> / {rounds.length} — {round.note}</p>
          <div className='mockup-code max-w-2xl'>
            <pre data-prefix='>'><code className='cursor-blink'>{round.typed}<span className='opacity-50 italic'>{round.ghost}</span></code></pre>
          </div>
          {choice === undefined ? (
            <div className='no-print flex gap-3 flex-wrap'>
              <button className='btn btn-primary' onClick={() => setChoices([...choices, true])}>Accept <kbd className='kbd kbd-xs'>Tab</kbd></button>
              <button className='btn btn-outline btn-error' onClick={() => setChoices([...choices, false])}>Reject</button>
            </div>
          ) : (
            <div className='note shadow-none alert max-w-2xl' style={{ borderColor: 'var(--color-base-300)' }}>
              <p role='status'>{choice ? 'You accepted it. ' : 'You rejected it. '}{round.why}</p>
              <div className='card-actions justify-between'>
                <span className='font-mono text-sm'>{choice === round.ok ? '✓ good call' : '✗ wrong call'}</span>
                <button className='btn btn-sm btn-neutral' onClick={() => setI(i + 1)}>{i + 1 < rounds.length ? 'Next round →' : 'See result'}</button>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <p role='status'>You made {good} of {rounds.length} good calls.</p>
          <div className='stats stats-vertical shadow md:stats-horizontal max-w-2xl'>
            <div className='stat'><div className='stat-title font-mono uppercase text-xs'>Bad suggestions accepted</div><div className='stat-value display text-warning'>{badAccepted}</div><div className='stat-desc'>errors of commission</div></div>
            <div className='stat'><div className='stat-title font-mono uppercase text-xs'>Good suggestions rejected</div><div className='stat-value display text-info'>{goodRejected}</div><div className='stat-desc'>over-correction</div></div>
            <div className='stat'><div className='stat-title font-mono uppercase text-xs'>Call quality</div><div className='stat-value display text-success'>{Math.round(good / rounds.length * 100)}%</div></div>
          </div>
          <p>{verdict}</p>
          <button className='btn btn-primary no-print' onClick={() => { setI(0); setChoices([]) }}>Play again</button>
        </>
      )}
    </section>
  )
}
