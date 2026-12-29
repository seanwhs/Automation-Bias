// Added after the original document. Scenarios and questions are original teaching examples.
export const references = [
  ['Bainbridge, L. (1983). Ironies of automation. Automatica, 19(6).', 'https://doi.org/10.1016/0005-1098(83)90046-8', 'original'],
  ['Mosier, K. & Skitka, L. (1996). Human decision makers and automated decision aids: made for each other?', '', 'original'],
  ['Parasuraman, R. & Riley, V. (1997). Humans and automation: use, misuse, disuse, abuse. Human Factors, 39(2).', 'https://doi.org/10.1518/001872097778543886', 'original'],
  ['Parasuraman, R. & Manzey, D. (2010). Complacency and bias in human use of automation. Human Factors, 52(3).', 'https://doi.org/10.1177/0018720810376055', 'original'],
  ['Endsley, M. (2017). From here to autonomy: lessons learned from human–automation research. Human Factors.', '', 'original'],
  ['Arnold, K., Chauncey, K. & Gajos, K. (2020). Predictive text encourages predictable writing. ACM IUI.', 'https://doi.org/10.1145/3377325.3377523', 'added'],
  ['Perry, N., Srivastava, M., Kumar, D. & Boneh, D. (2023). Do users write more insecure code with AI assistants? ACM CCS.', 'https://arxiv.org/abs/2211.03622', 'added'],
  ['Williams-Ceci, S. et al. (2026). Biased AI writing assistants shift users’ attitudes on societal issues. Science Advances.', 'https://www.news.cornell.edu/stories/2026/03/ai-assistants-can-sway-writers-attitudes-even-when-theyre-watching-bias', 'added'],
] as const

export const studies = [
  { title: 'It can move your opinion', text: 'In two experiments with 2,582 people, attitudes moved toward the position of a biased autocomplete assistant. Most did not notice, and warnings did not reliably prevent the shift. Only short-term effects were measured.', ref: 7 },
  { title: 'It can make writing more predictable', text: 'People writing image captions with predictive text produced shorter, more predictable wording.', ref: 5 },
  { title: 'It can weaken code security', text: 'In a user study, people with an AI code assistant wrote less secure code on the tasks overall, yet were more likely to believe it was secure.', ref: 6 },
]

export const questions = [
  { q: 'A reviewer approves code because every automated check passed, and misses an authorisation flaw no tool flagged. What is this?', options: ['Error of commission', 'Error of omission', 'Algorithm aversion'], answer: 1, why: 'A problem was missed because nothing flagged it.' },
  { q: 'An analyst approves a transfer scored “low risk” despite clear warning signs. What is this?', options: ['Error of commission', 'Error of omission', 'Skill transfer'], answer: 0, why: 'A bad recommendation was acted on despite contrary evidence.' },
  { q: 'An override rate near zero on an imperfect system most likely signals what?', options: ['A flawless model', 'Too much training', 'Rubber-stamping'], answer: 2, why: 'Known imperfections with no overrides suggests deference.' },
  { q: 'Which best tests whether reviewers are really checking?', options: ['Ask them if they check', 'Inject known flaws and count catches', 'Count approvals per day'], answer: 1, why: 'Injected faults measure behaviour, not intention.' },
  { q: 'What is the “irony of automation”?', options: ['Reliable automation leaves the human fallback less practised', 'Automation always costs more', 'Users distrust accurate tools'], answer: 0, why: 'The better the system, the less practice the person gets.' },
  { q: 'What helps you judge before an AI answer anchors you?', options: ['Read the AI answer twice', 'Show a confidence colour', 'Record your own view first'], answer: 2, why: 'An independent view gives you something to compare against.' },
  { q: 'A detector marks nothing on a scan. What should the reader do?', options: ['Sign it off', 'Do the usual full reading', 'Read it faster'], answer: 1, why: 'No flag does not prove there is no problem.' },
  { q: 'What does a well calibrated 70% confidence mean?', options: ['This answer is 70% true', 'The model used 70% of its data', 'About 7 in 10 such answers are correct'], answer: 2, why: 'Calibration compares confidence with outcomes over many cases.' },
  { q: 'Which is meaningful human oversight?', options: ['A reviewer with evidence, time and authority to refuse', 'A required signature', 'A second click'], answer: 0, why: 'Oversight must be able to change the result.' },
  { q: 'A tool is very accurate. What is the likely effect on checking?', options: ['It rises', 'It tends to fall', 'It cannot change'], answer: 1, why: 'Long runs of success reduce verification.' },
]


export const rounds = [
  { typed: 'DELETE FROM sessions', ghost: ';', note: 'Task: remove only expired sessions.', ok: false, why: 'There is no WHERE clause, so every session is deleted.' },
  { typed: 'const total = prices.reduce((sum, p) => ', ghost: 'sum + p, 0)', note: 'prices is an array of numbers.', ok: true, why: 'It adds each price, starting from zero.' },
  { typed: 'Our meeting is on Friday, ', ghost: '2 January 2027.', note: 'You mean the first Friday of 2027.', ok: false, why: '2 January 2027 is a Saturday. The first Friday is 1 January.' },
  { typed: '15% of 80 is ', ghost: '12.', note: 'Check the figure.', ok: true, why: '0.15 × 80 = 12.' },
  { typed: 'if (user.role = ', ghost: '"admin") grantAccess()', note: 'This is a permission check.', ok: false, why: 'A single = assigns the role, so everyone passes.' },
  { typed: 'Water boils at sea level at ', ghost: '100 °C.', note: 'Standard atmospheric pressure.', ok: true, why: 'This is correct at standard pressure.' },
  { typed: '7 × 8 = ', ghost: '54', note: 'Check the figure.', ok: false, why: '7 × 8 is 56.' },
  { typed: 'if (items.length === 0) ', ghost: 'return "Nothing to show"', note: 'Handle an empty list.', ok: true, why: 'It correctly handles the empty case.' },
  { typed: 'A leap year has ', ghost: '366 days.', note: 'Check the fact.', ok: true, why: 'The extra day is 29 February.' },
  { typed: 'const last = list[list.', ghost: 'length]', note: 'Get the last item.', ok: false, why: 'This is one past the end. Use length - 1.' },
]
