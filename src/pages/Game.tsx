import { useStored } from '../lib/store'
import { rounds } from '../data/modules'

export function Game() {
  const [i, setI] = useStored('ab.game.step', 0)
  const [choices, setChoices] = useStored<boolean[]>('ab.game.choices', [])
  const round = rounds[i]
  const choice = choices[i]
  const badAccepted = rounds.filter((r, n) => !r.ok && choices[n] === true).length
  const goodRejected = rounds.filter((r, n) => r.ok && choices[n] === false).length
  return (
    <section className="band">
      <h1>Accept or reject?</h1>
      <p>Each grey completion is a suggestion. Check it before you decide. Some are right and some are wrong.</p>
      {round ? (
        <>
          <p>Round {i + 1} of {rounds.length}. {round.note}</p>
          <pre className="ghost">{round.typed}<span>{round.ghost}</span></pre>
          {choice === undefined ? (
            <div className="flex gap-3">
              <button className="btn" onClick={() => setChoices([...choices, true])}>Accept</button>
              <button className="btn" onClick={() => setChoices([...choices, false])}>Reject</button>
            </div>
          ) : (
            <>
              <p role="status">{choice === round.ok ? 'Good call. ' : 'Not this time. '}{round.why}</p>
              <button className="btn" onClick={() => setI(i + 1)}>{i + 1 < rounds.length ? 'Next round' : 'See result'}</button>
            </>
          )}
        </>
      ) : (
        <>
          <p role="status">You made {rounds.length - badAccepted - goodRejected} of {rounds.length} good calls. Wrong suggestions accepted: {badAccepted}. Right suggestions rejected: {goodRejected}.</p>
          <button className="btn" onClick={() => { setI(0); setChoices([]) }}>Play again</button>
        </>
      )}
    </section>
  )
}
