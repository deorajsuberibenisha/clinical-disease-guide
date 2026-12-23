/* Opioid prescribing, conversion and safety — NEW (batch N-264, 22 Dec 2026). Related: cancer-pain, chronic-pain, syringe-driver-palliative, palliative-care, opioid-overdose, opioid-use-disorder, last-days-of-life, prescribing-renal-hepatic, acute-postoperative-pain, neuropathic-pain. Sources: no search run for this topic this batch — content recalled from NICE CG140 Palliative care for adults: strong opioids (2012/2016), Faculty of Pain Medicine Opioids Aware (dose equivalents), Palliative Care Formulary (PCF8) conversion tables, SIGN 106 cancer pain, CDC 2022 opioid prescribing guideline, WHO 2018 cancer pain guideline, marked. Calculator: opioidconvcalc. */
registerPage({
id: "opioid-conversion",
title: "Opioid prescribing, conversion and safety",
subtitle: "Strong opioids are essential for severe acute pain, cancer pain and end-of-life care. Safe use needs the right starting dose, careful titration, conversion between drugs and routes, and anticipating side effects. Starting doses (opioid-naive adults): Oral morphine immediate-release 2.5–5 mg every 4 hours as needed (start lower if frail or with renal impairment), or modified-release 10–15 mg every 12 hours once needs are known; Breakthrough dose: about 1/10 to 1/6 of the total 24-hour dose; Approximate equivalences to oral morphine 10 mg (they vary; reduce by 25–50% when switching drugs because of incomplete cross-tolerance): SC or IV morphine: 5 mg (ratio 2:1); Oral oxycodone: 6.7 mg (1.5:1). SC oxycodone: about 3.3–5 mg; Oral hydromorphone: 2 mg (5:1); Oral tramadol: 100 mg (1:10). Oral codeine: 100 mg (1:10); Transdermal fentanyl: a 12 microgram/hour patch is about 30–45 mg oral morphine per day. Not for opioid-naive patients or unstable pain; takes 12–24 hours to reach effect; Buprenorphine patch: 10 micrograms/hour is about 24 mg oral morphine per day; Methadone: non-linear, long half-life, QT effects: specialist only; Renal impairment (eGFR under 30): morphine metabolites accumulate (drowsiness, myoclonus). Prefer oxycodone at reduced dose, fentanyl or alfentanil, or buprenorphine (specialist advice). Side effects: constipation (always co-prescribe a laxative: stimulant plus softener), nausea (first week; haloperidol or metoclopramide), drowsiness (usually settles), toxicity (pinpoint pupils, myoclonus, hallucinations, respiratory depression). For toxicity: reduce or switch; naloxone in small titrated doses (e.g. 40–100 micrograms IV) in palliative patients to avoid acute withdrawal and pain crisis. Safety: Prescribe the opioid by name, dose, route, frequency and formulation (immediate- or modified-release); Avoid combining with benzodiazepines or gabapentinoids where possible; Shortest duration for acute pain (3–7 days); taper long-term opioids slowly (10% a month); Driving advice; safe storage; naloxone kits for high-risk patients; Opioids have limited benefit in chronic non-cancer pain.",
age: "Adults", specs: ["pall","medicine"],
keywords: ["opioid conversion","equianalgesic dose","oral morphine to subcutaneous","oxycodone morphine ratio","fentanyl patch conversion","breakthrough dose one sixth","opioid toxicity myoclonus","morphine renal impairment","naloxone palliative titration","opioid induced constipation laxative","opioid starting dose naive","tapering long term opioids"],
related: ["cancer-pain","chronic-pain","syringe-driver-palliative","palliative-care","opioid-overdose","opioid-use-disorder","prescribing-renal-hepatic","acute-postoperative-pain","neuropathic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start oral morphine 2.5–5 mg 4-hourly as needed in opioid-naive adults; breakthrough = 1/10–1/6 of the 24-h dose; convert using ratios (oral:SC morphine 2:1, oral morphine:oxycodone 1.5:1) and reduce by 25–50% when switching drugs; always prescribe laxatives; avoid morphine in severe renal impairment; use fentanyl patches only for stable pain in opioid-tolerant patients.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Start</h4><p>2.5–5 mg PO.</p></div>
<div><h4>Breakthrough</h4><p>1/6 of 24 h.</p></div>
<div><h4>PO:SC</h4><p>2:1.</p></div>
<div><h4>Switch</h4><p>Reduce 25–50%.</p></div>
<div><h4>Renal</h4><p>Avoid morphine.</p></div>
<div><h4>Always</h4><p>Laxative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oral morphine (tablets and solution) and injectable morphine are available at hospitals in Bhutan under narcotic regulations; fentanyl patches are limited — teach families to keep breakthrough doses and laxatives, and use the syringe driver for those unable to swallow ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Conversion errors are a leading cause of opioid harm ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>μ-receptor agonism; active metabolites (M6G, M3G) cleared renally.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Conversion ratios (oxycodone 1.5 vs 2; fentanyl).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain control vs toxicity signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Toxicity vs disease progression, hypercalcaemia, sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal function; calcium; review all sedatives.</li></ul>
` },

{ id: "staging", title: "Opioid conversion tool", html: `
<p>Enter current opioid dose: the tool calculates equivalents.</p>
<div class="calc" data-calc="opioidconvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Titrate, convert safely, manage side effects.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; oxycodone; fentanyl patch; ${dr("tramadol")}; ${dr("naloxone")}; ${dr("senna")} + ${dr("lactulose")}; ${dr("haloperidol")}/${dr("metoclopramide")} (nausea).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/frail: lower starts, slower titration.</li><li>Liver failure: reduce doses, longer intervals.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MR morphine 60 mg bd, can't swallow", "SC morphine 60 mg/24 h by syringe driver"],["Myoclonus, eGFR 20 on morphine", "Switch to oxycodone (reduced) or alfentanil"],["Fentanyl patch for new acute pain", "Inappropriate — use IR morphine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory depression, constipation, delirium, dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review within 24–72 h after changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Opioid change needed", [F.s("Calculate 24-h oral morphine equivalent"), F.a, F.d("Switching drug (not just route)?"), F.b([["Yes", F.e("Convert, reduce 25–50%, titrate")], ["No", F.e("Route ratio only")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fentanyl patch in opioid-naive", "Respiratory arrest", "Tolerant, stable only"],["No laxative", "Severe constipation", "Co-prescribe"],["Full naloxone dose in palliative patient", "Pain crisis", "Titrate small doses"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Oral to SC morphine ratio?", "2:1.")}
${qa("Intern/MO", "Breakthrough dose?", "1/10–1/6 of 24-h dose.")}
${qa("Specialist", "Opioid in eGFR &lt; 30?", "Avoid morphine; consider alfentanil/fentanyl.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG140. Palliative care: strong opioids (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg140" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Faculty of Pain Medicine. Opioids Aware — dose equivalents (recalled). <a href="https://www.fpm.ac.uk/opioids-aware" target="_blank" rel="noopener">FPM</a></li>
<li id="ref-3">WHO guidelines for cancer pain management (2018) (recalled). <a href="https://www.who.int/publications/i/item/9789241550390" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Starting doses, ratios, safety", "<span class='warn'>Recalled</span>", "Not searched — verify locally"],["Calculator", "<span class='pass'>Tested</span>", "opioidconvcalc"]], "qc")}
` }
]
});
