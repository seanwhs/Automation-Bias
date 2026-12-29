// Added material (not from the original guide). Written from general knowledge; verify before relying on it.
import raw from './guide.md?raw'
import { sections } from '../lib/content'
import { references, studies } from './modules'
import { findings } from './research'
import { caseFiles } from './cases'
import { moreCases, moreChecklists, moreConcepts, moreQuestions, moreTerms, scenarios } from './more'

export type Kind = 'Concept' | 'Question' | 'Playbook' | 'Case study' | 'Scenario' | 'Term' | 'Guide passage' | 'Source'
export interface Entry { kind: Kind; title: string; body: string; href?: string; steps?: string[] }

const make = (kind: Kind, block: string): Entry[] => block.trim().split('\n').map((line) => {
  const [title = '', body = ''] = line.split('|')
  return { kind, title, body }
})

const concepts = make('Concept', `
Anchoring|An early machine answer becomes the starting point, and later adjustment is usually too small. Form your own estimate first.
Algorithm aversion|The opposite failure: abandoning a useful system after seeing it err, even when it still beats unaided judgement.
Calibrated trust|Reliance that matches how reliable the system is for this task, in these conditions. Trust should differ between tasks.
Misuse, disuse and abuse|Parasuraman and Riley's terms: over-reliance, under-use, and deploying automation without regard for the people affected.
Out-of-the-loop problem|After long passive monitoring, people are slower to notice trouble and to take back control.
Mode confusion|The operator believes the system is in one mode while it is in another, so its behaviour seems surprising or goes unnoticed.
Fluency effect|Text that is easy to read feels more credible, whether or not it is true.
Sycophancy|A model may agree with the view built into your question. Agreement is then weak evidence that you are right.
Hallucination|Plausible generated content that is false or unsupported, such as an invented citation.
Default effect|People tend to keep a pre-filled option. Each default in a decision screen acts as a recommendation.
Moral crumple zone|Madeleine Elish's term for blame falling on the nearest human when that person had little real control.
Token human oversight|A person signs off but lacks the time, information or authority to change the outcome.
Levels of automation|Systems range from offering options, to acting unless vetoed, to acting without telling anyone. Risk of disengagement changes with the level.
Vigilance decrement|Detection of rare signals falls as a monitoring period goes on. Rotation and active tasks help.
`)

const faqs = make('Question', `
Is automation bias the same as trusting technology?|No. Relying on a reliable tool can be sensible. The problem is stopping the checks that would reveal when it is wrong.
Are experts immune?|No. Experience helps people spot some errors, but studies of pilots and clinicians show trained users can also follow or miss things.
Will telling people to be careful fix it?|Rarely on its own. Change the workflow: independent judgement first, verification steps, and measured catch rates.
Does showing an explanation help?|Sometimes. A convincing explanation can also raise acceptance of wrong answers, so test its effect.
Does a human in the loop make a system safe?|Only if that person has the time, evidence, skill and authority to disagree.
How is it different from complacency?|Complacency usually describes reduced monitoring. Automation bias describes the resulting errors of action and omission. They overlap heavily.
Should high-risk work avoid AI altogether?|Not necessarily. Compare the whole human and system process with the alternative, including how failures are caught.
How often should people work unassisted?|There is no single correct interval. Set it by how quickly the skill fades and how costly a failed takeover would be.
Can a second AI do the checking?|It can catch some errors, but shared data or design can produce shared blind spots. Keep an independent source of truth.
What should a student do?|Attempt the problem first, then compare. Check facts and citations at their source.
`)

const cases = make('Case study', `
Air France 447, 2009|After unreliable airspeed readings the autopilot disconnected. The crew did not recover from the resulting stall. France's BEA investigated. Lesson: rehearse manual takeover.
Royal Majesty grounding, 1995|The GPS lost its antenna signal and silently switched to estimated positions. The crew trusted the display for over a day. Source to check: NTSB report. Lesson: cross-check with independent means.
Therac-25, 1985 to 1987|A radiation therapy machine gave massive overdoses. Operators saw unclear error messages and could continue. Lesson: do not let software replace independent safety interlocks.
Patriot fratricides, 2003|Patriot missile batteries engaged friendly aircraft after misclassification. Lesson: time pressure plus trusted classification leaves little room to doubt.
Tempe self-driving crash, 2018|An Uber test vehicle struck and killed a pedestrian while the safety operator was looking away. The NTSB cited the operator's inattention and company oversight.
Mata v. Avianca, 2023|Lawyers filed case citations invented by ChatGPT and were sanctioned by a US federal court. Lesson: open every cited source.
Post Office Horizon, United Kingdom|Faulty accounting software showed shortfalls, and many branch operators were wrongly prosecuted. Lesson: system records are evidence to test, not proof.
Robodebt, Australia|Automated income averaging raised unlawful welfare debts. A Royal Commission reported in 2023. Lesson: challenge the rule, not only individual outputs.
Childcare benefits scandal, Netherlands|Families were wrongly treated as fraudsters, with risk profiling among the failures. The government resigned in 2021.
`)

const playbook = (title: string, body: string, steps: string): Entry => ({ kind: 'Playbook', title, body, steps: steps.split(';') })
const playbooks: Entry[] = [
  playbook('Reviewing AI-written code', 'Before merging.', 'State what the change should do;Read every changed line;Test failure and permission cases;Verify new packages exist and are maintained;Run destructive commands on a copy first'),
  playbook('Checking an AI summary', 'Before you pass it on.', 'Open the original source;Confirm each number and name;Ask what is missing;Check that citations exist and support the claim'),
  playbook('Using decision support in care', 'A prompt for local protocols, not a replacement for them.', 'Make your own assessment first;Confirm patient identity and current data;Question pre-filled orders;Record why you accept or override'),
  playbook('Approving a flagged or cleared payment', 'Treat the score as one signal.', 'Look at the raw transaction;Check account age and history;Confirm the payee by a separate channel;Escalate conflicts'),
  playbook('Screening job applicants', 'Keep people in real control.', 'Agree criteria before seeing scores;Sample rejected applications;Compare outcomes across groups;Offer a route to appeal'),
  playbook('Running an injected-fault drill', 'Measure checking without blaming people.', 'Tell the team drills happen;Plant realistic flaws safely;Stop planted items reaching production;Report catch rates and fix the process'),
  playbook('Designing a review screen', 'Make disagreement easy.', 'Show source evidence beside the answer;State uncertainty and missing data;Ask for a judgement first on high stakes;Make override as easy as accept'),
  playbook('Studying with an AI assistant', 'Keep the skill yours.', 'Try the problem first;Ask for hints before answers;Explain the answer in your own words;Redo it later without help'),
]

const passages: Entry[] = sections.flatMap((s) => {
  const chunk = raw.split(/^## /m).find((c) => c.startsWith(s.title + '\n')) ?? ''
  return chunk.split(/^### /m).map((part): Entry => {
    const [head = '', ...rest] = part.split('\n')
    return {
      kind: 'Guide passage', title: head, href: s.slug,
      body: rest.join(' ').replace(/```[\s\S]*?```/g, '').replace(/\*\*|\||-{3,}|`|(^|\s)\*(?=\w)/g, ' ').replace(/\s+/g, ' ').trim(),
    }
  }).filter((e) => e.body && s.title !== 'Glossary')
})

const guideTerms: Entry[] = [...raw.matchAll(/^- \*\*(.+?):\*\* (.+)$/gm)]
  .filter((m) => (m.index ?? 0) > raw.indexOf('## Glossary') && (m.index ?? 0) < raw.indexOf('## Foundational'))
  .map((m) => ({ kind: 'Term', title: m[1] ?? '', body: m[2] ?? '' }))

const sources: Entry[] = [
  ...references.map(([title, url], i): Entry => {
    const study = studies.find((x) => x.ref === i)
    return { kind: 'Source', title, body: study ? `${study.title}. ${study.text}` : '', href: url }
  }),
  ...findings.map((f): Entry => ({ kind: 'Source', title: f.source, body: `${f.title}. ${f.text}`, href: f.url })),
]

const extra: Entry[] = [
  ...make('Concept', moreConcepts), ...make('Question', moreQuestions), ...make('Scenario', scenarios),
  ...make('Case study', moreCases), ...make('Term', moreTerms),
  ...moreChecklists.trim().split('\n').map((line) => {
    const [title = '', body = '', steps = ''] = line.split('|')
    return playbook(title, body, steps)
  }),
]

const caseFileEntries: Entry[] = caseFiles.map((c): Entry => ({
  kind: 'Case study',
  title: `${c.name} (${c.year})`,
  body: `${c.toll}. ${c.story} The seam: ${c.trigger} What would have helped: ${c.lesson} Source: ${c.source}.`,
  href: c.url,
}))

export const library: Entry[] = [...caseFileEntries, ...extra, ...concepts, ...faqs, ...playbooks, ...cases, ...guideTerms, ...passages, ...sources]
