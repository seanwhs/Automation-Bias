import { references, studies } from '../data/modules'
import { findings } from '../data/research'

const Cite = ({ n }: { n: number }) => <a href='#citations' className='link-warning' aria-label={`Citation ${n + 1}`}>[{n + 1}]</a>

export function AutoComplete() {
  return (
    <section className='band prose mx-auto'>
      <p className='kicker'>One mechanism, up close</p>
      <h1>Auto-completion bias</h1>
      <p>Here this means letting an inline suggestion steer what you write, code or conclude. It is used as a descriptive label for one form of over-reliance, not as a formally established term.</p>
      <p>The suggestion arrives before your own wording is formed, and accepting it takes one key. Before pressing it, decide what you meant to write, then compare.</p>
      <div className='not-prose grid gap-4 md:grid-cols-2 my-4'>
        {studies.map((s) => (
          <div key={s.title} className='card card-border bg-base-100 shadow-sm'>
            <div className='card-body p-5'>
              <h2 className='card-title text-base'>{s.title}</h2>
              <p className='text-sm'>{s.text} <Cite n={s.ref} /></p>
            </div>
          </div>
        ))}
      </div>
      <p><a href='#game'>Practise with the accept-or-reject game →</a></p>
    </section>
  )
}

export function Citations() {
  return (
    <section className='band prose mx-auto'>
      <p className='kicker'>Provenance</p>
      <h1>Citations</h1>
      <p>“From the original guide” entries have not all been independently checked. Added entries were checked against their sources on 29 Dec 2026.</p>
      <ol className='list-decimal pl-6 space-y-2'>
        {references.map(([text, url, origin]) => (
          <li key={text}>{url ? <a href={url} target='_blank' rel='noreferrer'>{text}</a> : text} <span className='badge badge-sm badge-soft badge-neutral'>{origin === 'original' ? 'From the original guide' : 'Added'}</span></li>
        ))}
      </ol>
      <h2>Sources for recent evidence and case files</h2>
      <ul className='space-y-1'>{findings.map((f) => <li key={f.url}><a href={f.url}>{f.source}</a></li>)}</ul>
    </section>
  )
}
