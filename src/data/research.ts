// Researched additions (not part of the original document). Sources checked on 29 Dec 2026.
export interface Finding {
  title: string
  text: string
  source: string
  url: string
  year: number
  domain: 'Code' | 'Learning' | 'Medicine' | 'Design' | 'Law' | 'Work'
  status: 'randomised trial' | 'field trial' | 'observational' | 'law' | 'preprint'
  caveat?: string
}

export const heroStats = [
  { k: 'Developer time', v: '+19%', d: 'slower with AI, yet felt faster (METR, 2025)' },
  { k: 'Exam after AI tutor', v: '−17%', d: 'unaided scores fell; practice rose (PNAS, 2025)' },
  { k: 'Unaided scanning', v: '28.4→22.4%', d: 'polyp detection after AI arrived (Lancet GH, 2025)' },
  { k: 'AI Act oversight', v: 'Art. 14', d: 'over-reliance is a named legal risk (EU, 2024)' },
]

export const findings: Finding[] = [
  {
    title: 'AI slowed experienced developers by 19%; they felt 20% faster',
    text: 'In a randomised trial, 16 open-source developers handled 246 real issues with and without AI tools (mainly Cursor with Claude models). With AI they took 19% longer, yet predicted a 24% speed-up beforehand and still believed a 20% speed-up afterwards. Reviewing and steering the tool consumed the typing time it saved. METR notes limits: a small self-selected sample, and tasks in codebases where developers already had deep context.',
    source: 'Becker, Rush et al., METR, July 2025',
    url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study',
    year: 2025,
    domain: 'Code',
    status: 'randomised trial',
    caveat: 'Self-reported time; n=16; one toolchain (early-2025).',
  },
  {
    title: 'Measuring this is getting harder: developers now refuse AI-free trials',
    text: 'METR reported in February 2026 that recruitment for its follow-up productivity experiment became biased: many developers declined studies requiring AI-free periods, and 30-50% filtered out tasks they did not want to do without AI. When a workforce resists measurement of a tool, that reluctance is itself a signal of dependence.',
    source: 'METR, February 2026 update',
    url: 'https://metr.org/blog/2026-02-24-uplift-update',
    year: 2026,
    domain: 'Code',
    status: 'observational',
  },
  {
    title: 'Unguarded AI tutoring raised practice scores and lowered exam scores',
    text: 'In a pre-registered cluster-randomised field trial with ~1,000 high-school students, an unguarded GPT-4 tutor improved assisted practice performance by 48% but left students 17% worse than control on the immediate closed-book exam. Students did not perceive the loss. A hint-only tutor removed the harm without adding benefit.',
    source: 'Bastani et al., PNAS, 2025',
    url: 'https://www.pnas.org/doi/10.1073/pnas.2422633122',
    year: 2025,
    domain: 'Learning',
    status: 'field trial',
    caveat: 'One school, one subject, four sessions, GPT-4-era model.',
  },
  {
    title: 'Brain connectivity dropped with more AI support while writing',
    text: 'An EEG study of 54 participants writing essays over four months found the strongest, most distributed brain networks in the no-tool group, and the weakest in the ChatGPT group; 83% of LLM users could not accurately quote the essays they had just written. The preprint itself flags small samples and no peer review yet—treat the direction, not the precise numbers, as the warning.',
    source: 'Kosmyna et al., MIT Media Lab, 2025 (preprint)',
    url: 'https://arxiv.org/abs/2506.08872',
    year: 2025,
    domain: 'Learning',
    status: 'preprint',
  },
  {
    title: 'Confidence in AI predicts less critical thinking; confidence in self predicts more',
    text: 'A CHI-2025 survey of 319 knowledge workers (936 first-hand task examples) found the enaction of critical thinking falls as confidence in the AI rises and grows as self-confidence rises. GenAI also reshapes what checking means: effort shifts toward verifying, integrating, and stewarding rather than originating.',
    source: 'Lee et al., Microsoft Research, CHI 2025',
    url: 'https://microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/',
    year: 2025,
    domain: 'Work',
    status: 'observational',
  },
  {
    title: 'Miscalibrated AI confidence amplifies automation bias and conservatism',
    text: 'In a within-subjects study, 184 people solved logic puzzles with a scripted AI advisor. Well-calibrated confidence scores improved accuracy by 20%; miscalibrated scores improved it by only 2%, roughly tripled automation bias (odds 0.46 vs 0.14), and inflated conservatism—rejecting advice that was actually right. Displayed confidence only protects you if the number is earned.',
    source: 'Fregosi et al., AAAI-26',
    url: 'https://ojs.aaai.org/index.php/AAAI/article/view/38798',
    year: 2026,
    domain: 'Design',
    status: 'randomised trial',
  },
  {
    title: 'First-person hedging ("I\'m not sure") reduces over-reliance',
    text: 'In a pre-registered experiment (N=404) answering medical questions beside a simulated LLM search engine that was wrong half the time, first-person uncertainty phrases lowered agreement with wrong answers and raised final accuracy. General phrasing ("it is unclear") produced weaker, non-significant effects. How an model says it is unsure matters as much as saying it.',
    source: 'Kim et al., FAccT 2024',
    url: 'https://arxiv.org/abs/2405.00623',
    year: 2024,
    domain: 'Medicine',
    status: 'randomised trial',
  },
  {
    title: 'Skills after AI support: colonoscopy detection fell',
    text: 'At four centres in Poland, adenoma detection in non-AI colonoscopies fell from 28.4% to 22.4% after an AI detection system was introduced. This was a retrospective observational study, so it does not prove the AI caused the fall—but it matches what verification decay predicts: attention that the machine borrowed is slow to give back.',
    source: 'Budzyń et al., Lancet Gastroenterology & Hepatology, 2025',
    url: 'https://wrap.warwick.ac.uk/id/eprint/191005',
    year: 2025,
    domain: 'Medicine',
    status: 'observational',
  },
  {
    title: 'Frequent AI use is linked to weaker critical thinking, via offloading',
    text: 'A survey study found frequent use of AI tools correlated with lower critical-thinking scores, with self-reported cognitive offloading mediating the relationship, most strongly in younger heavy users. Association, not proof of causation; it fits the same pattern as the experimental results above.',
    source: 'Gerlich, Societies 15(1):6, 2025',
    url: 'https://www.mdpi.com/2075-4698/15/1/6',
    year: 2025,
    domain: 'Learning',
    status: 'observational',
  },
  {
    title: 'Automation bias is named in EU law',
    text: 'Article 14 of the AI Act says people overseeing high-risk systems should be enabled to remain aware of the tendency to over-rely on their output, and should be able to disregard or reverse an output without penalty.',
    source: 'Regulation (EU) 2024/1689',
    url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
    year: 2024,
    domain: 'Law',
    status: 'law',
  },
  {
    title: 'High-risk duties now start later',
    text: 'A 2026 amendment moved the dates to 2 December 2027 for stand-alone high-risk systems and 2 August 2028 for those built into products.',
    source: 'European Parliament, Digital Omnibus on AI',
    url: 'https://europarl.europa.eu/legislative-train/spotlight-Simplification%202024-2029/file-digital-omnibus-on-ai',
    year: 2026,
    domain: 'Law',
    status: 'law',
  },
]
