/* Polypharmacy and deprescribing — NEW (batch N-162, 22 Dec 2026). Related: older-people-health, adverse-drug-reactions, prescribing-renal-hepatic, dementia-adult, orthostatic-hypotension-pots, prescription-drug-misuse, therapeutic-drug-monitoring, malnutrition-older. Sources (search summaries): STOPP/START version 3 (O'Mahony 2023, Eur Geriatr Med; PMC10447584): 133 STOPP and 57 START criteria (190, +66.7% over v2), Delphi panel; purpose — optimise medication, reduce ADRs, deprescribe and start omitted drugs; size is a practical challenge in primary care (Drug Safety 2024 Q&amp;A, single-table version). Process steps (list, goals, benefit-harm, prioritise, taper, monitor), anticholinergic burden scores and common targets recalled, marked. Calculator: deprx. */
registerPage({
id: "polypharmacy-deprescribing",
title: "Polypharmacy and deprescribing",
subtitle: "Many older people take five or more medicines, and some of them cause more harm than good — falls, confusion, bleeding, kidney injury. A structured medication review lists every medicine, checks each against the person's goals, kidney function and tools such as STOPP/START, and stops or reduces those that are no longer needed, one at a time with follow-up.",
age: "Adults, especially older people", specs: ["medicine","rehab","pall"],
keywords: ["polypharmacy","deprescribing","medication review","STOPP START","potentially inappropriate medicines","anticholinergic burden","older people medicines","pill burden","Beers criteria"],
related: ["older-people-health","adverse-drug-reactions","prescribing-renal-hepatic","dementia-adult","orthostatic-hypotension-pots","prescription-drug-misuse","therapeutic-drug-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">STOPP/START v3: 133 STOPP + 57 START criteria to deprescribe harmful and start omitted drugs.${r(1)} Review goals, stop one drug at a time, follow up.</p>
<div class="glance">
<div><h4>List</h4><p>All medicines incl. OTC.</p></div>
<div><h4>Goals</h4><p>What matters to patient.</p></div>
<div><h4>Check</h4><p>STOPP/START, eGFR.</p></div>
<div><h4>Prioritise</h4><p>Harm first.</p></div>
<div><h4>Taper</h4><p>One at a time.</p></div>
<div><h4>Review</h4><p>2–6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older patients may get medicines from several hospitals and BHUs, plus traditional medicine (gSo-ba Rig-pa) — ask about all sources at review ${LB.loc()}. A single up-to-date medicine list in the health booklet helps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Polypharmacy (≥ 5 drugs) affects most people over 75 ${LB.exp()}; inappropriate polypharmacy increases falls, delirium, admissions and death.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Ageing reduces renal/hepatic clearance and increases sensitivity (CNS, BP); interactions and prescribing cascades (a side effect treated with another drug).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>STOPP/START (Europe) vs Beers (US) criteria; both are aids, not rules.${r(1,2)}</p>
` },

{ id: "presentation", title: "When to review", html: `
<ul><li>≥ 5–10 medicines, falls, delirium, admission/discharge, new frailty or dementia, end of life, care home entry.</li></ul>
` },

{ id: "ddx", title: "Common targets", html: `
${tbl(["Drug group", "Harm", "Action"], [["Benzodiazepines/Z-drugs", "Falls, confusion", "Taper"],["Anticholinergics (amitriptyline, oxybutynin, chlorphenamine)", "Delirium, constipation, retention", "Stop/switch"],["Antipsychotics in dementia", "Stroke, death", "Review at 6–12 weeks"],["PPIs long term", "C. difficile, fractures", "Step down"],["NSAIDs", "AKI, bleeding, HF", "Stop"],["Sulfonylureas/insulin tight targets", "Hypoglycaemia", "Relax targets"],["Antihypertensives with OH", "Falls", "Reduce"],["Statins at end of life", "Pill burden", "Stop"]])}
<p>Examples ${LB.exp("COMPILED")} — STOPP v3 covers these.${r(1)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>eGFR, electrolytes, lying/standing BP, HbA1c, drug levels where relevant, cognitive screen.</li></ul>
` },

{ id: "staging", title: "Review tool", html: `
<p>Tick medicines and features: the tool lists deprescribing priorities.</p>
<div class="calc" data-calc="deprx"></div>
` },

{ id: "manage", title: "Process", html: `
<ol><li>Gather full list (including OTC, traditional).</li><li>Clarify goals and life expectancy.</li><li>For each drug: indication, benefit, harm, time to benefit.</li><li>Prioritise drugs with highest harm/lowest benefit.</li><li>Agree changes; taper those causing withdrawal.</li><li>Monitor and document; inform all prescribers.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Start omitted beneficial drugs where appropriate (START): e.g. ${dr("alendronate")} with ${dr("calcium_vitd")} after fragility fracture, statin after stroke if life expectancy allows.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: anticholinergic load; simplified regimens, blister packs.</li><li>End of life: stop preventive drugs, keep symptom control.</li><li>Kidney disease: dose adjust (see prescribing-renal-hepatic).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["88-year-old, 14 drugs, falls", "Stop sedatives/antihypertensives first"],["Patient fears stopping statin", "Discuss time-to-benefit vs prognosis"],["Specialist-started drug", "Communicate before stopping"]])}
` },

{ id: "complications", title: "Risks of deprescribing", html: `
<p>Withdrawal (beta-blockers, benzodiazepines, antidepressants, PPIs rebound), recurrence of condition — taper and monitor.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 2–6 weeks after each change; annual structured review for those on ≥ 5 drugs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Medication review", [F.s("Full list + goals"), F.a, F.s("Check each drug (STOPP/START, eGFR)"), F.a, F.e("Stop/taper one at a time → review in 2–6 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating side effect with new drug", "Prescribing cascade", "Ask: could this be a drug effect?"],["Stopping several drugs at once", "Unclear cause of problems", "One at a time"],["Ignoring OTC/traditional medicines", "Missed interactions", "Ask specifically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define polypharmacy.", "Usually ≥ 5 regular medicines.")}
${qa("Intern/MO", "What does START identify?", "Beneficial medicines omitted.")}
${qa("Specialist", "Prescribing cascade example?", "Amlodipine oedema treated with furosemide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">O'Mahony D, et al. STOPP/START criteria version 3. Eur Geriatr Med 2023 (PMC10447584) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10447584/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Lunghi C, et al. STOPP/START v3 practical Q&amp;A. Drug Saf 2024 (via search summary). <a href="https://link.springer.com/doi/10.1007/s40264-024-01453-1" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["STOPP/START v3", "<span class='warn'>Search summary</span>", "O'Mahony 2023"],["Process, targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "deprx"]], "qc")}
` }
]
});
