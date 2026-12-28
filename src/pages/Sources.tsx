import { references, studies } from '../data/modules'
import { findings } from '../data/research'

const Cite = ({ n }: { n: number }) => <a href="#citations" aria-label={`Citation ${n + 1}`}>[{n + 1}]</a>

export function AutoComplete() {
  return (
    <section className="band">
      <h1>Auto-completion bias</h1>
      <p>Here this means letting an inline suggestion steer what you write, code or conclude. It is used as a descriptive label for one form of over-reliance, not as a formally established term.</p>
      <p>The suggestion arrives before your own wording is formed, and accepting it takes one key. Before pressing it, decide what you meant to write, then compare.</p>
      {studies.map((s) => <div key={s.title} className="item"><h2>{s.title}</h2><p>{s.text} <Cite n={s.ref} /></p></div>)}
      <p className="pt-4"><a href="#game">Practise with the accept or reject game</a></p>
    </section>
  )
}

export function Citations() {
  return (
    <section className="band">
      <h1>Citations</h1>
      <p>“From the original guide” entries have not all been independently checked.</p>
      <ol className="list-decimal pl-6">
        {references.map(([text, url, origin]) => (
          <li key={text} className="py-2">{url ? <a href={url}>{text}</a> : text} <small>({origin === 'original' ? 'From the original guide' : 'Added'})</small></li>
        ))}
      </ol>
      <h2>Sources for recent evidence</h2>
      <ul>{findings.map((f) => <li key={f.url} className="py-2"><a href={f.url}>{f.source}</a></li>)}</ul>
    </section>
  )
}
