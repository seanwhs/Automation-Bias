// Second content expansion. Written from general knowledge plus 2026 source checks; verify before relying on it.
export const moreConcepts = `
Confirmation bias|After seeing a suggestion, people search for support for it. Ask what would show it is wrong.
Satisfaction of search|Finding one abnormality, or one highlighted item, can end the search before others are found.
Authority bias|Advice gains weight from the apparent status of its source, including a system labelled intelligent.
Precision bias|A score such as 87.3% looks measured even when its basis is weak. Ask what was measured and on whom.
Automation surprise|The system does something the operator did not expect, often after an unnoticed mode change.
Skill decay|Abilities fade without practice. Judgement needed for takeover may fade before anyone notices.
Never-skilling|A newcomer who always has assistance may not build the skill in the first place.
Responsibility gap|No one feels able to answer for an outcome shaped by developers, vendors, managers and users.
Alert fatigue|Frequent false alarms teach people to dismiss warnings, including real ones.
Distribution shift|Live data differs from the data a model was developed on, so past accuracy may no longer apply.
Model drift|Performance changes over time as the world, data or model version changes. Monitor it, not just at launch.
Base rate neglect|A flag for a rare event can be wrong most of the time even when the test seems accurate.
Proxy measure|A system optimises a stand-in, such as cost for health need, and misses what was really wanted.
Feedback loop|Decisions change the data later used to train or judge the system, which can entrench errors.
Interruptibility|People need a practical, safe way to stop or reverse an automated action.
Contestability|Someone affected by a decision can learn of it, challenge it and obtain a real review.
Independent verification|A check that does not rely on the output being checked or on the same data.
Cognitive offloading|Using tools to hold or process information. It helps until the offloaded skill is needed.
Self-assessment gap|The distance between how much a tool feels it helped and what a clock or test shows. Measure output, not feeling.
Cognitive debt|Proposed cumulative loss of independent reasoning from chronic delegation to AI. Named in a 2025 EEG study; still a hypothesis.
Conservatism bias|The opposite failure of automation bias: rejecting correct machine advice, e.g. after seeing uncalibrated low confidence.
Appropriate reliance|Accepting the machine when it is right and refusing when it is wrong. The goal, rather than trust or distrust in general.
Dissociation of assisted and unaided|Performance with a tool can rise while the skill to work without it falls. Test both, separately.
Uncertainty expression|How a system words its doubt. First-person hedges ("I'm not sure") engage scrutiny more than abstract ones.
Guardrail design for learning|Tutor or assistant design that makes the person attempt first and withholds answers, protecting unaided skill.
Drift toward mediocrity|When most output is AI-made and most review is shallow, quality baselines slide without anyone deciding to.
Automation coercion|The system makes disagreeing expensive or hard — extra forms, lost defaults, pressure — so deference is the easy path by design.
Action laundering|Chains of delegated steps ("the agent that the pipeline ran") leaving no accountable human decision to examine.
Correlated checks|Multiple green signals from tools sharing data, model or assumptions: they look independent but fail together.
Throughput trap|Measuring reviews per hour pushes toward accepting everything; volume becomes the enemy of verification.
`
export const moreQuestions = `
Why do fluent answers feel right?|Ease of reading is easily mistaken for accuracy. Judge claims against evidence, not style.
Does higher accuracy remove the risk?|No. Rarer errors can be harder to catch because people stop expecting them.
Should a model show confidence scores?|Only if they are tested against outcomes. Uncalibrated scores can mislead.
Is rejecting more suggestions always better?|No. Good oversight accepts correct output and catches wrong output. Track both.
Who is accountable for an accepted suggestion?|It depends on law and role. Organisations should define it in advance and give reviewers real authority.
Can AI be used to learn without losing skill?|It can help. Attempt first, ask for explanations, and practise without it at intervals.
What should happen after an incident?|Ask what people saw, what the interface suggested, what checking was possible and what discouraged it.
How can a small team start?|Pick one high-stakes action, require one independent check, and record overrides for review.
Does time pressure matter?|Yes. It encourages shortcuts. If review needs ten minutes, a one-minute target undermines it.
What is a good sign of healthy use?|People can say what they checked, disagree without penalty and still do the core task unaided.
Is it fair to expect constant vigilance?|No — attention fades by design. Build checks that survive inattention: gates, artefacts, sampling, drills.
Should we ban my team from pasting AI answers into reviews?|Bans teach little. Make the machine view separate: independent check recorded first, then compare, and keep the diff small.
Does the legal rules change anything day to day?|Mostly it names what good practice already is: real oversight, an override path, records, contestable decisions.
When should we turn the agent off?|Define it beforehand: error-rate thresholds, blast radius, or a failed takeover drill. A standing stop rule beats an argument at 2am.
`
export const scenarios = `
The confident citation|An assistant gives a perfect-looking reference for your report. What do you do? Open the source and confirm it exists and supports the claim.
The green dashboard|No alerts fire but customers report delays. Inspect raw data and user reports; the monitor may not cover this fault.
The pre-filled form|A system fills in an address from an old record. Confirm with the person before submitting.
The quick merge|All tests pass on AI-written code, and the tests were AI-written too. Add a test from the requirement yourself.
The low fraud score|A payment scores low risk but the payee changed today. Verify by a separate, known channel.
The smooth translation|A translated safety notice reads well. Have a competent reader check meaning, numbers and negatives.
The ranked shortlist|Only the top ten applicants are ever opened. Sample lower-ranked files and review the criteria.
The silent detector|An image tool marks nothing. Complete your normal full reading anyway.
The route change|Navigation sends a heavy vehicle down a narrow lane. Trust the signs and stop to re-plan.
The meeting notes|An AI summary assigns an action to someone. Check the recording or ask before circulating.
The 3am rollback|An agent offers to revert a bad deploy automatically. Require the exact command and affected rows shown before it runs.
The hundred-PR week|The agent shipped ninety changes you skimmed. Cap what one person approves per day and read a random sample in full.
The confident plan|An agent lists its steps and they all look sensible. Check that the risky step is the one gated, not assumed.
The silent migration|A change "ran fine." Ask for the before/after counts: success is not evidence the guards still hold.
The borrowed authority|A model result becomes the basis for a refusal. Give the person a real route to contest it, human to human.
The green-on-green merge|The code and its tests came from one tool. Verify behaviour against the spec with a check made another way.
The handoff|The agent stops mid-task and needs you. Ask who holds what, what changed and what is half-done before acting.
`
export const moreCases = `
Asiana 214, San Francisco, 2013|A crew landing short of the runway had expected automation to hold speed. The NTSB cited flight management errors and complexity of automated controls.
Turkish Airlines 1951, Amsterdam, 2009|A faulty radio altimeter led the autothrottle to reduce thrust, and the crew noticed too late. Investigated by the Dutch Safety Board.
Tesla crash, Williston, 2016|A car on Autopilot struck a crossing truck. The NTSB pointed to driver over-reliance among the factors.
Air Canada chatbot, 2024|A tribunal held the airline responsible for wrong fare information given by its website chatbot.
Detroit facial recognition arrest, 2020|Robert Williams was wrongly arrested after a faulty face match was relied on. Lesson: a match is a lead, not proof.
Amazon recruiting tool, reported 2018|An experimental screening model penalised signs of being a woman and was dropped. Lesson: audit what a model has learned.
Deloitte report, Australia, 2025|A government report contained fabricated references linked to AI use, and part of the fee was refunded.
`
export const moreTerms = `
Alarm|A signal that asks for attention or action.
Audit trail|A record of inputs, outputs, actions and who took them.
Calibration|How closely stated confidence matches how often the answer is correct.
Decision support|Software that informs a choice while a person remains the decider.
False negative|A real problem that the system does not flag.
False positive|A flag raised when there is no real problem.
Ground truth|The verified fact against which an output is judged.
Guardrail|A limit that blocks or restricts unsafe actions.
Human in the loop|A person must act before the system proceeds.
Human on the loop|A person monitors and can intervene while the system acts.
Override|A person changes or rejects an automated result.
Rubber-stamping|Approval without meaningful review.
Red teaming|Deliberately probing a system to find failures.
Kill switch|A tested means to stop an automated process fast, held by someone empowered to use it.
Blast radius|How far the damage of one action spreads; sets how much verification it deserves.
Staged rollout|Releasing a change to a small slice first so failures arrive small and early.
Memory item|A response drilled to reflex, used when instruments and time are both against you.
Canary|A deliberately flawed item planted to measure whether reviewers still catch things.
Blind-first|Recording a human judgement before seeing the machine’s, to keep it unanchored.
Action log|A per-step record of what automated software actually did, kept inspectable after the fact.
`
export const moreChecklists = `
Writing with autocomplete|Keep your own meaning.|Decide your point first;Read the suggestion in full;Check tone and facts;Delete what you would not have said
Buying an AI tool|Before signing.|Ask for test results on people like yours;Ask how errors are reported;Confirm logs and override exist;Plan how to stop using it
Launching an automated decision|Before go-live.|Name an accountable owner;Test edge cases;Provide an appeal route;Set a rollback trigger
Teaching a class about AI|Make checking visible.|Show a flawed answer;Have students verify it;Discuss why it persuaded;Assess reasoning, not polish
On-call incident triage|When the tool proposes a cause.|Read raw logs;List another explanation;Test before changing production;Record what was verified
Publishing AI-assisted content|Before release.|Verify quotes and figures;Open every link;Confirm names and dates;Name a human editor
Running AI agents|When software can act for you.|Grant minimum access;Require approval for irreversible actions;Keep backups;Review the action log
Post-incident review|Look past the model.|Rebuild what the user saw;Find the missed check;Ask what made checking hard;Assign a process fix
`
