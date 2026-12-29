// Case files: documented incidents gathered from public investigation reports and
// reporting (Dec 2026). Plain-language summaries for study — check the primary
// report before citing figures or causes in any formal context.
export type CaseMode = 'commission' | 'omission' | 'both'
export interface CaseFile {
  id: string
  name: string
  year: number
  domain: 'Aviation' | 'Rail & marine' | 'Clinical' | 'Energy & infrastructure' | 'Finance & markets' | 'Software & IT' | 'Legal & admin' | 'Security & autonomy'
  mode: CaseMode
  toll: string
  story: string
  trigger: string
  lesson: string
  source: string
  url: string
}

export const caseFiles: CaseFile[] = [
  {
    id: 'af447', name: 'Air France 447', year: 2009, domain: 'Aviation', mode: 'both',
    toll: '228 deaths — the deadliest aviation disaster of the 2000s',
    story: 'An A330 crossing a tropical cloud band lost reliable airspeed when pitot tubes iced over. The autopilot disconnected with a warning the crew acknowledged but did not act on, and for over three minutes the aircraft flew the wrong way: a co-pilot held nose-up while indications he distrusted conflicted with ones he could not read.',
    trigger: 'The crew could not say which instrument they should believe, so they believed none — and never executed the one memory drill (nose down, full thrust) that would have saved it.',
    lesson: 'Automation changes what failure feels like. When instruments disagree, the pilot needs a rehearsed manual reflex, not an instrument debate. BEA highlighted training for upset recovery and degraded-mode hand-flying.',
    source: 'BEA final report (2012)', url: 'https://en.wikipedia.org/wiki/Air_France_Flight_447',
  },
  {
    id: 'max', name: 'Boeing 737 MAX (Lion 610 · Ethiopian 302)', year: 2019, domain: 'Aviation', mode: 'both',
    toll: '346 deaths; worldwide fleet grounding', 'story': 'A trim system (MCAS) that crews were not told about pushed nose-down whenever one of two angle-of-attack vanes disagreed. In both crashes the crews fought repeated trims, ran the stabilizer checklist (which first told them to cut the very power they later restored), and lost.',
    trigger: 'The system’s existence and its single-sensor dependency were outside the crew’s model of the machine — bias is impossible to resist when the machine’s behavior is hidden.',
    lesson: 'Operator-facing documentation is a safety surface. Regulators later required: no new function whose activation is unknown to the crew; two-sensor agreement; and clearer memory items. (House committee & JATR reports.)',
    source: 'House TRAN committee report (2020)', url: 'https://en.wikipedia.org/wiki/Boeing_737_MAX_groundings',
  },
  {
    id: 'asiana', name: 'Asiana 214, San Francisco', year: 2013, domain: 'Aviation', mode: 'omission',
    toll: '3 deaths, more than 180 injured',
    story: 'On an automation-assisted approach, the captain hand-flew a visual approach that fell below path and speed, while both pilots focused on a display question (do the magenta diamonds show commanded or actual values?) and expected the autothrottles to catch the speed — they were in a mode that holds nothing.',
    trigger: 'Assumptions about what the automation was still watching for. Nobody said the magic words out loud; the monitors were monitoring the automation, not the runway.',
    lesson: 'NTSB cited over-reliance on automation and inadequate mode awareness. Modern crew training teaches "aviate, navigate, communicate" plus explicit callouts at gates on automated approaches.',
    source: 'NTSB report (2014)', url: 'https://en.wikipedia.org/wiki/Asiana_Airlines_Flight_214',
  },
  {
    id: 'tk1951', name: 'Turkish Airlines 1951, Amsterdam', year: 2009, domain: 'Aviation', mode: 'both',
    toll: '9 deaths',
    story: 'A faulty radio altimeter reported the ground at 1,968 feet instead of ~3,500. The autothrottle interpreted landing phase and pulled thrust to idle over open fields; the crew was busy troubleshooting unrelated flight-management messages and registered the descent as one more nuisance.',
    trigger: 'Silent cascade: one bad input, a system that trusted it, and a crew whose attention was already spent on other automation quirks.',
    lesson: 'Alarm and mode messages consume the very attention you need to notice their failure. DSB’s findings pushed for altimeter reliability design and crew procedures for unreliable-radio-altimeter cases.',
    source: 'Dutch Safety Board (2011)', url: 'https://en.wikipedia.org/wiki/Turkish_Airlines_Flight_1951',
  },
  {
    id: 'birgenair', name: 'Birgenair 301', year: 1996, domain: 'Aviation', mode: 'commission',
    toll: '189 deaths',
    story: 'Mud daubers built nests in the static ports of a parked 757; on takeoff, one airspeed tape disagreed with the other. The crew — trained with emphasis on overspeed scenarios — reacted to low-and-decreasing indicated airspeed by pulling up, flying the actual airplane into a stall; the real speed was much lower.',
    trigger: 'Training emphasis becomes a prior: the display that "must" be wrong was treated as the known failure, and the response was the practiced-but-wrong one.',
    lesson: 'Unreliable-airspeed procedures are now drilled in both directions: pitch-and-power targets that do not assume any speed tape, plus crew coordination for a stalled airplane.',
    source: 'Dominican DGCAA final report (1996)', url: 'https://en.wikipedia.org/wiki/Birgenair_Flight_301',
  },
  {
    id: 'amtrak188', name: 'Amtrak 188, Philadelphia', year: 2015, domain: 'Rail & marine', mode: 'both',
    toll: '8 deaths, more than 200 injured',
    story: 'A speed-limited 50 mph curve came at the moment the engineer was handling a brake-reset alert on the cab display; brakes that had set automatically released, and the train took the curve at more than double the limit. The curve did not have positive-train-control enforcement installed.',
    trigger: 'Automated enforcement that existed on paper elsewhere but not at the exact mile where it was needed; distraction by an interface alert.',
    lesson: 'Partial coverage of a safety system can be worse than none for calibration: crews learn speed is enforced, except when it is not. PTC rollout accelerated after this crash.',
    source: 'NTSB railway accident report (2016)', url: 'https://en.wikipedia.org/wiki/2015_Philadelphia_Amtrak_derailment',
  },
  {
    id: 'vincennes', name: 'USS Vincennes / Iran Air 655', year: 1988, domain: 'Security & autonomy', mode: 'commission',
    toll: '290 deaths',
    story: 'In the combat information center, an interface that displayed "hostile-tagged" tracks — combined with a track the system had labeled from the only airfile it knew at that range — led operators to treat a climbing Airbus as an attacking fighter. The ship engaged despite an ambiguous IFF read.',
    trigger: 'Track-classification labels in a tense, time-pressured loop; human confirmation became validation of the label rather than an independent check.',
    lesson: 'Later doctrine and UIs separated "manual" from "automatic" track evaluation more explicitly, and the case anchors every training on display-induced confidence.',
    source: 'DoD/Shipself defense review (1988)', url: 'https://en.wikipedia.org/wiki/Iran_Air_Flight_655',
  },
  {
    id: 'patriot', name: 'Patriot misses & friendly fire', year: 1991, domain: 'Security & autonomy', mode: 'both',
    toll: '28 deaths (Dhahran); two friendly aircraft downed (2003)',
    story: 'At Dhahran, a systems clock that drifted with uptime made an incoming Scud’s track uncatchable — software that had degraded silently after ~100 hours of running. In 2003, batteries under attack engaged two friendly aircraft against their crews’ identification attempts.',
    trigger: 'Trust in an indicator that is no longer meaningful (time-critical data through software reuse), plus an engagement decision under stress where the system made disengagement harder.',
    lesson: 'Reused software carries invisible preconditions; and a system that resists being told "that is one of ours" converts automation bias into automation coercion.',
    source: 'US GAO reports (1992, 2003)', url: 'https://en.wikipedia.org/wiki/Patriot_missile',
  },
  {
    id: 'tmi', name: 'Three Mile Island', year: 1979, domain: 'Energy & infrastructure', mode: 'both',
    toll: 'No deaths; the most famous near-catastrophe in US commercial nuclear history',
    story: 'A stuck-open relief valve vented coolant while the control-room light, wired to the valve’s command signal rather than its seal, showed "closed." Operators then shut off emergency feedwater — because the indicators said the pressurizer was full.',
    trigger: 'Indicators that report intent, not state. The operators acted logically on displays that were lying about the world.',
    lesson: 'The Kemeny Commission made human-factors design a regulatory requirement: instruments must show physical state where state drives risk, and procedures must survive "what if the instrument is wrong."',
    source: 'Kemeny Commission report (1979)', url: 'https://en.wikipedia.org/wiki/Three_Mile_Island_accident',
  },
  {
    id: 'davis', name: 'Davis-Besse reactor', year: 2002, domain: 'Energy & infrastructure', mode: 'omission',
    toll: 'Near-miss; NRC cited a crater a few inches from breaching the reactor vessel head',
    story: 'Alarm panels routinely bypassed for nuisance alerts meant a slow boric-acid leak went unnoticed for months through borated-water traces, rising humidity and silenced annunciators. Operators had made the alert layer optional — including the alarms that mattered.',
    trigger: '"Put it in bypass." When most alarms are noise, the human removes alarms as an alarm. The system’s voice was muted before it ever spoke.',
    lesson: 'Alarm-management programs (ISA-18.2 style) came from such cases: rationalize setpoints, count and act on suppressions, and never measure operators on quietness.',
    source: 'NRC final assessment (2005)', url: 'https://en.wikipedia.org/wiki/Davis-Besse_Nuclear_Power_Plant',
  },
  {
    id: 'therac', name: 'Therac-25 overdoses', year: 1985, domain: 'Clinical', mode: 'both',
    toll: 'Six patients received massive overdoses; deaths and permanent injuries followed',
    story: 'A redesigned treatment machine relied on software (not hardware) interlocks; race conditions let electrons-fire at full power with no target shielding. Error codes appeared cryptically; operators, told the machine was double-checked and could not hurt anyone, reset and continued.',
    trigger: 'A safety claim ("the design makes overdose impossible") plus opaque warnings converts alarm into annoyance — and annoyance into workarounds.',
    lesson: 'Nancy Leveson’s analysis founded modern software-safety practice: independent redundant physical interlocks, meaningful failure messages, and never letting a vendor’s safety claim stand untested at the point of use.',
    source: 'Leveson, "Software Failures in Therac-25"', url: 'https://en.wikipedia.org/wiki/Therac-25',
  },
  {
    id: 'horizon', name: 'Post Office Horizon scandal', year: 2015, domain: 'Finance & markets', mode: 'both',
    toll: '900+ subpostmasters prosecuted; several deaths; the biggest UK miscarriage-of-justice scandal',
    story: 'Horizon’s accounting showed branch shortfalls that were later proven to be system errors; hundreds of shortfalls went unexplained. Auditors accepted the vendor’s "error rate" claims; managers accepted "the computer says you are short" while operators could not explain why.',
    trigger: 'Institutional trust in the system’s record as ground truth — and the absence of any channel that treated a record as evidence to test.',
    lesson: 'A statutory inquiry concluded the system’s reliability was misrepresented, records were infected with unproven errors and the courts’ convictions unsafe. "Records from software" must be auditable as claims, not facts.',
    source: 'Inquiry Report (2024)', url: 'https://en.wikipedia.org/wiki/British_Post_Office_scandal',
  },
  {
    id: 'robodebt', name: 'Australia’s Robodebt program', year: 2016, domain: 'Legal & admin', mode: 'both',
    toll: '~500,000 unlawful debt notices (~A$1.2B); scheme repaid with interest; Royal Commission referrals',
    story: 'Welfare assessments were averaged across years by an automated matching scheme that many claimants could not understand or contest; appeals stalls; officials deferred to the letter the system generated because the letter came from "the system."',
    trigger: 'The letter’s authority came from its automation, not its correctness; contestability was formal, not real.',
    lesson: 'Royal Commission (2023): lawful-administration failures hide when machine-generated conclusions carry the state’s voice. Every automated assessment needs a human with the mandate to stop the assembly line.',
    source: 'Royal Commission final report (2023)', url: 'https://www.robodebt.royalcommission.gov.au/',
  },
  {
    id: 'wenzhou', name: 'Wenzhou rail collision', year: 2011, domain: 'Rail & marine', mode: 'both',
    toll: '40 deaths',
    story: 'Lightning disabled the signaling blocks on a busy Chinese high-speed line. Trains then moved on improvised phone authorizations under degraded rules, and a following train rear-ended a stopped one on the viaduct.',
    trigger: 'When the automated protection layer dies mid-shift, what remains is procedure — and procedure had no rehearsed degraded mode.',
    lesson: 'Automation-outage drills must cover handover states, not just normal operation. The state council report blamed equipment failure plus emergency response failures.',
    source: 'State Council investigation (2011)', url: 'https://en.wikipedia.org/wiki/Wenzhou_train_collision',
  },
  {
    id: 'knight', name: 'Knight Capital’s 45 minutes', year: 2012, domain: 'Finance & markets', mode: 'omission',
    toll: '$440M lost in a single morning; the firm was effectively dead within days',
    story: 'A deployment pushed old, retired market-access code to one of eight servers; a flag that should have kept it dormant had been removed months earlier. The server began buying high and selling thousands of times a second. Nobody monitoring was calibrated for “profit at impossible size,” and kill switches were fumbled.',
    trigger: 'Post-deployment verification relied on the same automation that was misbehaving; market-wide alarms existed but the firm’s own checks did not ask “why is our own flow exploding?”',
    lesson: 'The SEC barred Knight from the markets and ordered controls; every change-management program since cites it: staged rollouts, verified removal of dead code, and a tested kill switch someone is empowered to pull.',
    source: 'SEC order (2013)', url: 'https://en.wikipedia.org/wiki/Knight_Capital_Group',
  },
  {
    id: 'zillow', name: 'Zillow Offers', year: 2021, domain: 'Finance & markets', mode: 'commission',
    toll: 'Business shut down with up to $569M of write-downs; 25% of staff laid off',
    story: 'Zillow scaled a home-flipping business on its pricing model: buy whatever the algorithm valued profitably, at targets of thousands of homes a month. Market turning points outran the model’s confidence bands; roughly two-thirds of its inventory was later listed below purchase price.',
    trigger: 'A model accurate “on average, on past data” was used exactly where its tail — fast-changing markets — decided the firm’s fate, and the offer pipeline had no human pricing override at volume.',
    lesson: 'CNN/analysts’ summary: average accuracy is the wrong metric for tail risk. Deploy decision-scale checks: regime detection, per-cohort error rates, and volume brakes when price volatility spikes.',
    source: 'LA Times / CNN (Nov 2021)', url: 'https://latimes.com/business/story/2021-11-02/zillow-shuts-home-flipping-business-after-losses-ibuyers-home-sales',
  },
  {
    id: 'tempe', name: 'Uber self-driving fatality (Herzberg)', year: 2018, domain: 'Security & autonomy', mode: 'both',
    toll: '1 death; company safety program later charged',
    story: 'An Uber test car in Tempe, AZ detected the pedestrian crossing with her bicycle in stages — vehicle, then unknown, then bicycle — without committing, while braking was suppressed to limit false alarms. The remote safety operator, watching phone video per the app’s stream, looked up too late.',
    trigger: 'A monitoring role that had been reduced (per NTSB: insufficient safety culture, minimal training on monitoring itself) plus an ADAS tuned to stay quiet — the perfect omission setup.',
    lesson: 'NTSB pointed to the human-factors failure of “supervising a supervisor.” Levels of autonomy need measured attention demands, robust takeover budgets, and suppression logic that cannot mute its own uncertainty.',
    source: 'NTSB HWY-19/01', url: 'https://en.wikipedia.org/wiki/Death_of_Elaine_Herzberg',
  },
  {
    id: 'williston', name: 'Tesla Autopilot, Williston', year: 2016, domain: 'Security & autonomy', mode: 'commission',
    toll: '1 death; the first widely reported autonomy fatality',
    story: 'On a divided highway the truck’s white trailer crossed the field of view against bright sky; the vision/radar stack did not classify the obstruction, Autopilot maintained following speed and only braked after impact began. The driver streamed video in the cab and later had seconds of warning at most.',
    trigger: '“Autopilot” naming invited a supervisory posture the system did not earn; hands-on-wheel reminders existed but engagement, not contact, is what safety required.',
    lesson: 'NTSB’s probable cause led to naming and marketing rules being debated worldwide: the label, not just the engineering, calibrates human trust. Level-2 means the human drives the whole trip.',
    source: 'NTSB preliminary findings (2017)', url: 'https://en.wikipedia.org/wiki/Joshua_Brown_(Tesla_enthusiast)',
  },
  {
    id: 'deepwater', name: 'Deepwater Horizon', year: 2010, domain: 'Energy & infrastructure', mode: 'both',
    toll: '11 deaths; the largest marine oil spill in history',
    story: 'In the final hours, the negative-pressure test on the well was anomalous: gauges read strangely and the result was, after discussion, declared a pass. Managers proceeding to displace mud had incentives and a narrative in which the tests “usually look odd.”',
    trigger: 'The presidential commission found decision-makers failed to attach meaning to the negative test signals and treated anomaly as noise — an omission culture reinforced by schedule pressure.',
    lesson: 'When tests are ambiguous, ambiguity itself is the signal. High-reliability organizations pre-commit: these readings, or worse, mean stop — no discussion round.',
    source: 'National Commission report (2011)', url: 'https://en.wikipedia.org/wiki/Deepwater_Horizon_explosion',
  },
  {
    id: 'crowdstrike', name: 'CrowdStrike channel-file outage', year: 2024, domain: 'Software & IT', mode: 'omission',
    toll: '~8.5M Windows devices crashed; flights, hospitals and banks disrupted worldwide',
    story: 'A content update to a sensor’s template validation passed testing at the file level, hit one out-of-bounds condition at runtime, and blue-screened every machine that took it — because fast, automatic, fleet-wide content deployment was the point of the product.',
    trigger: 'No independent gate: the same pipeline authored, validated and pushed. Reviewers of the update concept had designed the update path.',
    lesson: 'Post-incident, staged ring deployment, customer-controlled timing, and kernel-space work moving to user space became the standard fixes everyone cites for agent and update design.',
    source: 'Company post-mortem + U.S. Senate HELP report (2024)', url: 'https://en.wikipedia.org/wiki/2024_CrowdStrike_outage',
  },
  {
    id: 'ariane', name: 'Ariane 5, Flight 501', year: 1996, domain: 'Security & autonomy', mode: 'omission',
    toll: 'Rocket self-destructed ~40 s after launch; ~$500M payload gone',
    story: 'Software reused from the older Ariane 4 computed horizontal bias in a 64-bit float space the new, faster vehicle exceeded; the exception killed the primary inertial platform, and the backup reproduced the same crash instantly by design. Steering vanes went full deflection and the range officer destroyed the stack.',
    trigger: 'Common-mode reuse: two “independent” channels ran the same defect, and diagnostics suppressed the backup to “simplify.”',
    lesson: 'Independent means independent by mechanism, not by count. Fault-tolerant designs must tolerate their own identical behavior. Formal precondition checks on reuse are now standard space practice.',
    source: 'ESA Inquiry Board report (1996)', url: 'https://en.wikipedia.org/wiki/Ariane_5',
  },
  {
    id: 'aviance', name: 'Mata v. Avianca fabricated citations', year: 2023, domain: 'Legal & admin', mode: 'commission',
    toll: 'Sanctions (fines); referral of counsel to Florida and DC bars',
    story: 'New York lawyers filed a brief with six invented “opinions” ChatGPT had supplied, complete with fabricated appellate holdings; opposing counsel and the court discovered none existed.',
    trigger: 'Citations that looked perfect in format — the exact pattern judges and clerks (and cite-checkers) are trained to spot-check rather than open. Verification was the only fix, and it was skipped.',
    lesson: '“Open every cited source” is now in most firm AI policies; courts worldwide added certification language; and the incident defined the LLM-era error of commission for legal practice.',
    source: 'S.D.N.Y. order (Mata v. Avianca)', url: 'https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc.',
  },
  {
    id: 'aircanada', name: 'Air Canada chatbot bereavement fare', year: 2024, domain: 'Legal & admin', mode: 'commission',
    toll: 'CA$812 in damages plus fees; the company’s “separate legal entity” defense became the lesson',
    story: 'The airline’s website bot told a bereaved passenger he could claim a retroactive bereavement fare; the policy behind it said otherwise. Air Canada argued the chatbot was a distinct entity responsible for itself.',
    trigger: 'The company published fluent advice it had not made answerable; the customer had no way to see which sentences were grounded in the policy corpus.',
    lesson: 'You are responsible for what your automated mouth says, and surfacing source passages on every answer is now a standard enterprise requirement.',
    source: 'BC Civil Resolution Tribunal', url: 'https://en.wikipedia.org/wiki/Air_Canada_chatbot_lawsuit',
  },
  {
    id: 'williams', name: 'Robert Williams, facial-recognition arrest', year: 2020, domain: 'Legal & admin', mode: 'commission',
    toll: '~30 hours jailed; $3M city settlement (2024); sparked municipal bans',
    story: 'Detroit police acted on a facial-recognition match that was wrong — the man’s photo had been in the system because of a prior case. The match triggered the arrest; later detective confirmation did not independently re-verify identity.',
    trigger: 'A single-tool “match” report treated as identification; confirmation steps were anchored by the initial lead.',
    lesson: 'Policy language (“match means maybe, not yes”) and one-probe-at-a-time rules after the 2019 ACLU testing wave; courts of public opinion moved first. Leads from tools need evidence that could have been found without the tool.',
    source: 'Reporting and litigation summaries', url: 'https://en.wikipedia.org/wiki/Robert_Williams_(wrongful_arrest)',
  },
  {
    id: 'usairways', name: 'US Airways 1549, the Hudson', year: 2009, domain: 'Aviation', mode: 'omission',
    toll: 'Zero deaths, all 155 survived — as a counter-example',
    story: 'After the bird strike, the captain disconnected the autopilot almost immediately and flew the airplane; the automated flight-management path in the procedures he knew could not have done what gliding did.',
    trigger: '(Inverted here) The crew’s manual currency was the thing the automation never had.',
    lesson: 'The accident reports and the pilots’ own teaching: rehearse flying the raw aircraft; automation is a tool you set down and pick up. This is Bainbridge’s ironies answered with training dollars.',
    source: 'NTSB AAR-10/03', url: 'https://en.wikipedia.org/wiki/US_Airways_Flight_1549',
  },
  {
    id: 'autoland', name: 'Garmin Autoland, first save', year: 2025, domain: 'Aviation', mode: 'omission',
    toll: 'All aboard alive — the design case for bounded autonomy',
    story: 'With the pilot incapacitated on a U.S. general-aviation flight, Garmin’s Autoland took the aircraft, declared squawk 7700, computed fuel and terrain, cut the engines’ threats, flared and stopped at the nearest suitable airport while passengers spoke to ATC.',
    trigger: '(Inverted) Here the automation acted when the human could not, because it was designed to prove its case with visible steps rather than ask for trust.',
    lesson: 'Autonomy that announces state, shows its plan, and owns authority transitions is trusted appropriately — the Collier Board cited exactly that human-factors work.',
    source: 'Garmin/CNN coverage (Dec 2025)', url: 'https://cnn.com/2025/12/23/us/airplane-lands-itself-first-aviation-automation',
  },
]
