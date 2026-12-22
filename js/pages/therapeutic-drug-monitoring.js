/* Therapeutic drug monitoring (drug levels) — NEW (batch N-159, 22 Dec 2026). Related: digoxin-toxicity, lithium-toxicity, antiseizure-drug-toxicity, epilepsy-adult, bipolar-adult, af-adult, aki-adult, adverse-drug-reactions, polypharmacy-deprescribing. Sources (search summaries): Merck/MSD reference ranges TDM: phenytoin 10–20 mcg/mL, vancomycin trough 5–10 (older), gentamicin trough 1.0–1.9 (traditional dosing). LITFL TDM: lithium 0.6–1.2 mmol/L, digoxin 0.5–2.1 (units vary), vancomycin trough 10–20 mg/L. NHS Highland/Tayside TDM guidelines: record exact sample and dose times; vancomycin trough pre-dose, peak 2 h after infusion; steady state ~4–5 half-lives (lithium ~5 days, phenytoin 2–3 weeks); loading doses mislead early levels; lithium recheck after interacting drug changes. Review (Diagnosis 2018) timing errors. Sampling times (digoxin ≥ 6 h, lithium 12 h), corrected phenytoin and AUC-based vancomycin recalled, marked. Calculator: tdmcalc. */
registerPage({
id: "therapeutic-drug-monitoring",
title: "Therapeutic drug monitoring (drug levels)",
subtitle: "Measure blood levels of drugs with a narrow therapeutic range — such as digoxin, lithium, phenytoin, carbamazepine, valproate, vancomycin and gentamicin — at the right time after the dose and at steady state. A level taken at the wrong time is misleading. Always interpret with the clinical picture, kidney function and albumin.",
age: "Adults and children", specs: ["medicine","neuro","psych","id"],
keywords: ["therapeutic drug monitoring","TDM","drug levels","digoxin level","lithium level","phenytoin level","vancomycin trough","gentamicin level","trough level","steady state","corrected phenytoin"],
related: ["digoxin-toxicity","lithium-toxicity","antiseizure-drug-toxicity","epilepsy-adult","bipolar-adult","af-adult","aki-adult","adverse-drug-reactions","polypharmacy-deprescribing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sample at steady state (~4–5 half-lives) and at the right time; record dose and sample times.${r(1,2)} Lithium 0.6–1.2 mmol/L (12 h post dose); phenytoin 10–20 mg/L total.${r(2,3)}</p>
<div class="glance">
<div><h4>Digoxin</h4><p>≥ 6 h post dose.</p></div>
<div><h4>Lithium</h4><p>12 h post dose.</p></div>
<div><h4>Phenytoin</h4><p>Correct for albumin.</p></div>
<div><h4>Vanco</h4><p>Pre-dose trough.</p></div>
<div><h4>Gent</h4><p>Per protocol.</p></div>
<div><h4>Times</h4><p>Write them down.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lithium, digoxin and phenytoin levels are available at JDWNRH; vancomycin and gentamicin levels may not be — use extended-interval gentamicin with renal monitoring and avoid prolonged courses ${LB.loc()}. Label samples with the time of last dose ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Target ranges and timing", html: `
${tbl(["Drug", "Usual target", "When to sample", "Steady state"], [["Digoxin", "0.5–1.0 µg/L (HF); up to 2 (AF)", "≥ 6 h after dose", "~1–2 weeks"],["Lithium", "0.6–1.0 (maintenance), up to 1.2 mmol/L", "12 h after dose", "~5 days"],["Phenytoin", "10–20 mg/L total", "Trough (any time if long half-life)", "2–3 weeks"],["Carbamazepine", "4–12 mg/L", "Trough", "2–4 weeks (autoinduction)"],["Valproate", "50–100 mg/L (limited value)", "Trough", "2–4 days"],["Vancomycin", "Trough 10–20 mg/L (or AUC 400–600)", "Before 4th dose", "~2 days"],["Gentamicin", "Trough &lt; 1 mg/L (extended interval)", "Per nomogram (6–14 h) or pre-dose", "—"]])}
<p>Ranges from Merck/LITFL;${r(2,3)} timing and HF digoxin target ${LB.exp()}; local laboratory ranges take precedence.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Narrow therapeutic index drugs, variable clearance (kidney, liver, interactions) and non-linear kinetics (phenytoin) make dose–level relationships unpredictable.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vancomycin: older trough targets vs AUC-guided dosing;${r(2,3)} digoxin units and upper limits vary.${r(3)}</p>
` },

{ id: "presentation", title: "When to measure", html: `
<ul><li>After starting or changing dose (at steady state), suspected toxicity, non-response, adherence query, interacting drugs, AKI, pregnancy.${r(1)}</li><li>Not routinely for every drug.</li></ul>
` },

{ id: "ddx", title: "Interacting factors", html: `
<ul><li>Lithium rises with NSAIDs, ACE inhibitors, thiazides, dehydration.</li><li>Digoxin rises with amiodarone, verapamil, clarithromycin; toxicity worse with low K/Mg.</li><li>Phenytoin: low albumin raises free fraction; enzyme inducers/inhibitors.</li></ul>
` },

{ id: "invest", title: "Investigations alongside", html: `
<ul><li>Creatinine/eGFR, potassium and magnesium (digoxin), albumin (phenytoin), TSH and calcium (lithium).</li></ul>
` },

{ id: "staging", title: "Drug level tool", html: `
<p>Choose the drug and enter the level and timing: the tool interprets it (and corrects phenytoin for albumin).</p>
<div class="calc" data-calc="tdmcalc"></div>
` },

{ id: "manage", title: "Acting on a level", html: `
<ul><li>Low: check adherence and timing before increasing.</li><li>High with toxicity: hold, supportive care, specific antidote (digoxin Fab), dialysis for severe lithium.</li><li>High without toxicity: check timing; reduce or omit dose.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("digoxin")}; ${dr("phenytoin")}; ${dr("vancomycin")}; ${dr("gentamicin")}; lithium (see lithium-toxicity).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: lithium and antiseizure levels fall — monitor monthly, then postpartum rise.</li><li>Elderly/AKI: lower doses, more frequent levels.</li><li>Neonates: different gentamicin/vancomycin regimens.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lithium 1.6 taken 3 h post dose", "Repeat at 12 h; assess toxicity"],["Phenytoin 8, albumin 20", "Corrected ≈ 15 — therapeutic"],["Digoxin 2.4, nausea, K 3.0", "Toxicity — hold, correct K, ECG"]])}
` },

{ id: "complications", title: "Errors", html: `
<p>Sampling at wrong time, from the infusion line, before steady state, no dose time recorded.${r(1,4)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lithium every 3 months (stable) with renal and thyroid tests every 6 months ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Drug level result", [F.s("Was it at steady state and right time?"), F.a, F.d("Clinical toxicity?"), F.b([["Yes", F.e("Hold, treat toxicity regardless of level")], ["No", F.e("Adjust dose; repeat at steady state")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Digoxin level 2 h after dose", "False high", "Wait ≥ 6 h"],["Phenytoin total level in low albumin", "Toxicity missed", "Correct or measure free level"],["Ignoring toxicity because level 'normal'", "Harm", "Treat the patient"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why measure at steady state?", "Levels before 4–5 half-lives underestimate final level.")}
${qa("Intern/MO", "Lithium sampling time?", "12 hours after the last dose.")}
${qa("Specialist", "Corrected phenytoin formula?", "Measured / (0.2 × albumin g/dL + 0.1) (Sheiner-Tozer).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Highland. Therapeutic drug monitoring guidelines (via search summary). <a href="https://rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/therapeutic-guidelines/drug-monitoring/therapeutic-drug-monitoring-guidelines" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-2">Laboratory reference ranges: therapeutic drug monitoring. MSD Manual (via search summary). <a href="https://www.msdmanuals.com/professional/multimedia/table/laboratory-reference-ranges-therapeutic-drug-monitoring" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">LITFL. Therapeutic drug monitoring (via search summary). <a href="https://litfl.com/therapeutic-drug-monitoring/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-4">TDM timing errors. Diagnosis 2018 (via search summary). <a href="https://www.degruyterbrill.com/document/doi/10.1515/dx-2018-0001/html" target="_blank" rel="noopener">De Gruyter</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Ranges, steady state", "<span class='warn'>Search summary</span>", "MSD/LITFL/NHS"],["Sampling times, corrections", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tdmcalc"]], "qc")}
` }
]
});
