import { useStored } from '../lib/store'
import { questions } from '../data/modules'

export function Assessment() {
  const [picked, setPicked] = useStored<Record<number, number>>('ab.quiz.answers', {})
  const [marked, setMarked] = useStored('ab.quiz', false)
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  const pass = Math.ceil(questions.length * 0.8)
  const complete = Object.keys(picked).length === questions.length
  return (
    <section className="band">
      <h1>Assessment</h1>
      <p>Answer all {questions.length} questions. A score of {pass} or more is a pass.</p>
      {questions.map((q, i) => (
        <fieldset key={q.q} className="item" disabled={marked}>
          <legend className="font-semibold pt-3">{i + 1}. {q.q}</legend>
          {q.options.map((o, n) => (
            <label key={o} className="py-1">
              <input type="radio" name={`q${i}`} checked={picked[i] === n} onChange={() => setPicked({ ...picked, [i]: n })} /> {o}
            </label>
          ))}
          {marked && <p>{picked[i] === q.answer ? 'Correct. ' : `Incorrect. The answer is “${q.options[q.answer]}”. `}{q.why}</p>}
        </fieldset>
      ))}
      <p role="status" className="pt-4">{marked && `You scored ${score} of ${questions.length}. ${score >= pass ? 'Passed.' : 'Review the guide and try again.'}`}</p>
      {marked
        ? <button className="btn" onClick={() => { setPicked({}); setMarked(false); window.scrollTo(0, 0) }}>Try again</button>
        : <button className="btn disabled:opacity-50" disabled={!complete} onClick={() => setMarked(true)}>Check answers</button>}
    </section>
  )
}
