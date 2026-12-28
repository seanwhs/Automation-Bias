// Researched additions (not part of the original document). Checked 29 Dec 2026.
export interface Finding { title: string; text: string; source: string; url: string }
export const findings: Finding[] = [
  { title: 'Skills after AI support: colonoscopy', text: 'At four centres in Poland, adenoma detection in non-AI colonoscopies fell from 28.4% to 22.4% after AI was introduced. This was a retrospective observational study, so it does not prove the AI caused the fall.', source: 'Budzyń et al., Lancet Gastroenterology & Hepatology, 2025', url: 'https://wrap.warwick.ac.uk/id/eprint/191005' },
  { title: 'Automation bias is named in EU law', text: 'Article 14 of the AI Act says people overseeing high-risk systems should be enabled to remain aware of the tendency to over-rely on their output.', source: 'Regulation (EU) 2024/1689', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  { title: 'High-risk duties now start later', text: 'A 2026 amendment moved the dates to 2 December 2027 for stand-alone high-risk systems and 2 August 2028 for those built into products.', source: 'European Parliament, Digital Omnibus on AI', url: 'https://europarl.europa.eu/legislative-train/spotlight-Simplification%202024-2029/file-digital-omnibus-on-ai' },
]
