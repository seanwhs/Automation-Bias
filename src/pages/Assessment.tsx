import { useStored } from '../lib/store'
import { questions } from '../data/modules'

export function Assessment() {
  const [picked, setPicked] = useStored<Record<number, number>>('ab.quiz.answers', {})
  const [marked, setMarked] = useStored('ab.quiz.marked', false)
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  const pass = Math.ceil(questions.length * 0.8)
  const complete = Object.keys(picked).length === questions.length
  const answeredCount = Object.keys(picked).length
  return (
    <section className='band prose mx-auto'>
      <p className='kicker no-print'>Check your calibration · {questions.length} items</p>
      <h1>Assessment</h1>
      <p>Answer all {questions.length} questions. A score of {pass} or more is a pass. Your answers persist in this browser; nothing is sent anywhere.</p>
      <progress className='progress progress-primary w-full max-w-xl no-print' value={answeredCount} max={questions.length}></progress>
      {questions.map((q, i) => (
        <fieldset key={q.q} className={`item card card-border my-3 bg-base-100 ${marked ? (picked[i] === q.answer ? 'correct' : 'wrong') : ''} no-border`} disabled={marked}>
          <legend className='card-title pt-3 text-base'>{i + 1}. {q.q}</legend>
          {q.options.map((o, n) => (
            <label key={o} className='qopt'>
              <input type='radio' name={`q${i}`} className='radio radio-sm' checked={picked[i] === n} onChange={() => setPicked({ ...picked, [i]: n })} /> {o}
            </label>
          ))}
          {marked && <p role='status' className={picked[i] === q.answer ? 'text-success' : 'text-error'}><b>{picked[i] === q.answer ? 'Correct. ' : `Not this time — the answer is “${q.options[q.answer]}”. `}</b>{q.why}</p>}
        </fieldset>
      ))}
      <div className='flex flex-wrap items-center gap-3 pt-4 no-print'>
        {marked
          ? (<>
            <div className='radial-progress text-primary display text-sm' style={{ '--value': Math.round(score / questions.length * 100), '--size': '3.6rem', '--thickness': '5px' } as React.CSSProperties} role='status' aria-valuenow={score} aria-valuemin={0} aria-valuemax={questions.length}>{Math.round(score / questions.length * 100)}%</div>
            <p role='status'>{`You scored ${score} of ${questions.length}. ${score >= pass ? 'Passed — good calibration.' : 'Below the pass mark — review the Evidence and Case Files, then retry.'}`}</p>
            <button className='btn' onClick={() => { setPicked({}); setMarked(false); window.scrollTo(0, 0) }}>Try again</button>
          </>)
          : <button className='btn btn-primary disabled:opacity-50' disabled={!complete} onClick={() => setMarked(true)}>Check answers</button>}
      </div>
    </section>
  )
}
