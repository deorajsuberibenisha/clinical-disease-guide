/* Pyroglutamic (5-oxoproline) acidosis — NEW (batch N-314, 22 Dec 2026). Related: metabolic-acidosis, acidbase-adult, paracetamol-poisoning, sepsis-adult, toxic-alcohol-poisoning, metformin-lactic-acidosis, ckd-adult, alcoholic-ketoacidosis, frailty, refeeding-syndrome. Sources (search summaries): Systematic review of pyroglutamic acidosis (PMC11476987 — rare, potentially fatal; paracetamol + β-lactamase-resistant penicillin or vigabatrin); PMC10228107 and SGUL case report (paracetamol depletes glutathione; flucloxacillin inhibits 5-oxoprolinase; risk factors age, female, malnutrition, CKD, liver failure, alcohol, sepsis); CKJ (specialist test, underdiagnosed); PMC6297337 (anion gap; urine organic acids); PMC4295266 (stopping paracetamol resolved; diabetes, pregnancy). NAC role recalled, marked. Calculator: pgacalc. */
registerPage({
id: "pyroglutamic-acidosis",
title: "Pyroglutamic (5-oxoproline) acidosis",
subtitle: "A rare but potentially fatal high anion gap metabolic acidosis from glutathione depletion. It usually occurs with regular paracetamol, especially with flucloxacillin or other β-lactamase-resistant penicillins, or vigabatrin (via search summary). Mechanism (via search summary): paracetamol depletes glutathione and flucloxacillin inhibits 5-oxoprolinase, so 5-oxoproline accumulates. Risk factors (via search summary): older age, female sex, malnutrition, CKD, liver disease, alcohol, sepsis, diabetes, pregnancy. Diagnosis (via search summary): unexplained HAGMA with normal lactate and ketones, no toxic alcohols and no renal-failure explanation; confirmed by urine organic acids (5-oxoproline), a specialist test, so it is probably underdiagnosed. Treatment: stop paracetamol (and flucloxacillin if possible); the acidosis resolves (via search summary). Recalled: N-acetylcysteine may replenish glutathione (limited evidence); supportive care; bicarbonate rarely.",
age: "Older adults, especially women; inpatients", specs: ["medicine","emerg"],
keywords: ["pyroglutamic acidosis","5-oxoproline","high anion gap metabolic acidosis unexplained","paracetamol flucloxacillin acidosis","glutathione depletion","malnourished elderly woman sepsis","urine organic acids","normal lactate ketones anion gap","stop paracetamol acidosis","N-acetylcysteine glutathione","vigabatrin acidosis","GOLDMARK anion gap"],
related: ["metabolic-acidosis","acidbase-adult","paracetamol-poisoning","sepsis-adult","toxic-alcohol-poisoning","metformin-lactic-acidosis","ckd-adult","alcoholic-ketoacidosis","frailty","refeeding-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An unexplained high anion gap acidosis — normal lactate and ketones, no toxic alcohols — in a frail, malnourished or septic inpatient taking regular paracetamol (especially with flucloxacillin) suggests pyroglutamic acidosis: stop paracetamol (and flucloxacillin if possible), send urine organic acids, consider N-acetylcysteine, and the acidosis usually resolves.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Drugs</h4><p>Paracetamol + fluclox.</p></div>
<div><h4>Who</h4><p>Frail, septic, women.</p></div>
<div><h4>Lab</h4><p>Unexplained HAGMA.</p></div>
<div><h4>Confirm</h4><p>Urine 5-oxoproline.</p></div>
<div><h4>Rx</h4><p>Stop paracetamol.</p></div>
<div><h4>Adjunct</h4><p>NAC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, urine organic acid testing is unavailable — diagnosis is clinical (unexplained HAGMA with risk drugs); stop paracetamol and review antibiotics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Likely underdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glutathione depletion → loss of feedback on γ-glutamylcysteine synthetase → 5-oxoproline overproduction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NAC benefit.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, Kussmaul breathing, nausea; often in context of sepsis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lactic acidosis, DKA/AKA, toxic alcohols, uraemia, salicylate, D-lactate.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>VBG, anion gap, lactate, ketones, osmolar gap, renal function, urine organic acids.</li></ul>
` },

{ id: "staging", title: "Pyroglutamic tool", html: `
<p>Enter labs: the tool calculates anion gap and interprets.</p>
<div class="calc" data-calc="pgacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop culprit drugs; supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetylcysteine")} (adjunct, recalled).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Low body weight: dose-reduce paracetamol.</li><li>Pregnancy: rare reports.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elderly woman, fluclox for cellulitis, AG 24, lactate normal", "Stop paracetamol; organic acids"],["Must continue β-lactam", "Switch to non-flucloxacillin agent"],["Severe acidaemia", "ICU; NAC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Encephalopathy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>VBG daily until normal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained HAGMA", [F.s("Lactate, ketones, osmolar gap, renal"), F.a, F.d("All negative + paracetamol?"), F.b([["Yes", F.e("Stop paracetamol; organic acids; NAC")], ["No", F.e("Treat identified cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring 'unexplained' anion gap", "Ongoing toxicity", "Think 5-oxoproline"],["Full-dose paracetamol in frail", "Risk", "Weight-adjust"],["Continuing fluclox + paracetamol", "Worsening", "Review combination"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acid-base type?", "High anion gap metabolic acidosis.")}
${qa("Intern/MO", "Drug combination?", "Paracetamol + flucloxacillin.")}
${qa("Specialist", "Confirmatory test?", "Urine organic acids (5-oxoproline).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pyroglutamic acidosis systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11476987/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pyroglutamic acidosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10228107/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Clin Kidney J. 5-oxoprolinuria (via search summary). <a href="https://academic.oup.com/ckj/article/3/6/573/644490" target="_blank" rel="noopener">CKJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, risks, Rx", "<span class='warn'>Search summary</span>", "Reviews"],["NAC", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pgacalc"]], "qc")}
` }
]
});
