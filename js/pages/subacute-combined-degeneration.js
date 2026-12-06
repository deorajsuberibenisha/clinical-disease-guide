/* Subacute combined degeneration (SCD) and neurological vitamin B12 deficiency — dorsal column + corticospinal degeneration,
   neuropathy, cognitive/psychiatric change; can occur without anaemia; causes (pernicious anaemia, vegan diet, metformin, acid
   suppression, gastric/ileal surgery, nitrous oxide); B12 < 200 pg/mL, MMA if borderline; IM B12 for neurological disease; never
   folate alone.
   NEW page (batch N-80, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Subacute Combined Degeneration (Rubin M; Mar 2025): B12-deficiency degeneration of brain and cord
     white matter, ± demyelinating/axonal neuropathy; early — reduced position/vibration, mild weakness, hyporeflexia; later —
     spasticity, hyperreflexia with absent ankle jerks, extensor plantars, worse leg position/vibration loss, ataxia, stocking-glove;
     touch/pain/temperature usually spared; irritability, depression; advanced — paranoia ("megaloblastic madness"), delirium,
     confusion, postural hypotension, can mimic Alzheimer; CBC, B12, folate; CT/MRI to exclude other causes; oral or (severe) IM B12;
     symptoms persisting months–years become irreversible; lifelong unless cause corrected.
   - Merck Manual Professional — Vitamin B12 Deficiency (Braunstein; updated Jun 2026): vegans; liver stores 3–5 years; breastfed
     infants of vegan mothers deficient by 4–6 months — supplement from birth; older adults — reduced acid; ileal disease/resection,
     pancreatitis, gastric/bariatric surgery, HIV, antacids, metformin, repeated nitrous oxide; pernicious anaemia = autoimmune
     atrophic gastritis, gastric cancer risk; neurological disease without anaemia or macrocytosis; B12 < 200 pg/mL (< 145 pmol/L)
     deficient; 200–350 pg/mL borderline → MMA (raised also in renal failure), homocysteine, holotranscobalamin < 40 pg/mL; folate
     must not replace B12 (masks anaemia, neuro progresses); treatment — oral 1000–2000 mcg daily if not severe and no neuro signs;
     severe — 1 mg IM 1–4 times weekly for several weeks until haematology corrected, then monthly; haematology corrects within 6
     weeks (reticulocytes 1 week), neuro slower; dementia in elderly usually doesn't improve; lifelong treatment. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "subacute-combined-degeneration",
title: "Subacute combined degeneration and neurological B12 deficiency",
subtitle: "Tingling feet, unsteady in the dark, lost vibration sense with brisk knees but absent ankle jerks — check B12 even if the blood count is normal, and give injections before the damage becomes permanent",
age: "Adults (older, vegetarian, metformin, gastric surgery); infants of vegan mothers", specs: ["neuro", "medicine", "gi", "paeds"],
keywords: ["subacute combined degeneration", "SCD", "vitamin B12 deficiency", "B12 myelopathy", "cobalamin deficiency", "pernicious anaemia", "pernicious anemia", "dorsal column", "vibration loss", "positive Romberg", "megaloblastic madness", "methylmalonic acid", "nitrous oxide myelopathy", "metformin B12", "vegetarian B12", "hydroxocobalamin", "cyanocobalamin injection"],
related: ["anaemia-adult", "hereditary-spastic-paraplegia", "neuropathy-adult", "dementia-adult", "transverse-myelitis", "coeliac-malabsorption", "dm-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Signs</h4><p>Lost vibration/position, ataxia, spastic legs with absent ankle jerks, extensor plantars ${r(1)}.</p></div>
<div><h4>Trap</h4><p>Neurological damage occurs without anaemia or macrocytosis ${r(2)}.</p></div>
<div><h4>Test</h4><p>B12 &lt; 200 pg/mL deficient; 200–350 → MMA/homocysteine ${r(2)}.</p></div>
<div><h4>Treat</h4><p>${dr("vitamin_b12")} 1 mg IM 1–4×/week, then monthly, lifelong; never folate alone ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese are lifelong vegetarians or eat little meat — B12 deficiency is a realistic cause of neuropathy, myelopathy and cognitive change ${r(2)} ${LB.exp("LOCAL")}. Give IM B12 on clinical suspicion after taking blood; it is cheap and safe ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Cause", "Examples"], [
["Low intake", "Vegan/strict vegetarian; breastfed infants of vegan mothers " + r(2)],
["Poor absorption", "Pernicious anaemia, low acid in elderly, gastric/bariatric surgery, ileal disease, pancreatitis, HIV " + r(2)],
["Drugs/toxins", "Metformin, antacids/acid suppression, repeated nitrous oxide " + r(2)]
])}
<p>Liver stores last 3–5 years after intake stops ${r(2)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>B12 is needed for myelin; deficiency causes spongy degeneration of dorsal columns and lateral corticospinal tracts, plus peripheral neuropathy and cerebral white matter change ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Oral vs IM", "Oral 1000–2000 mcg if mild, no neuro signs; IM for severe/neurological " + r(2)],
["Schilling test", "Rarely needed; not for older adults " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Early: tingling, numb feet, unsteady, mild weakness ${r(1)}.</li>
<li>Late: spasticity, ataxia, positive Romberg, stocking-glove loss ${r(1)} ${LB.exp("ROMBERG")}.</li>
<li>Mind: irritability, depression, paranoia, delirium, dementia-like ${r(1)}.</li>
<li>Postural hypotension in advanced cases ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Copper deficiency myelopathy", "Zinc excess, bariatric surgery " + LB.exp("CU")],
["Cervical myelopathy", "Neck/arm features, MRI " + r(1)],
["HSP / HTLV", P("hereditary-spastic-paraplegia", "HSP")],
["Diabetic/alcohol neuropathy", "No spasticity " + P("neuropathy-adult", "Neuropathy")],
["Alzheimer disease", "B12 check in all dementia " + P("dementia-adult", "Dementia")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC, smear, B12, folate ${r(1)} ${r(2)}.</li>
<li>Borderline B12: MMA (also high in renal failure), homocysteine, holotranscobalamin ${r(2)}.</li>
<li>Intrinsic factor antibodies in younger adults ${r(2)}.</li>
<li>MRI spine (dorsal column T2 signal) to exclude other causes ${r(1)} ${LB.exp("MRI")}.</li>
</ul>
` },

{ id: "staging", title: "B12 result and treatment plan", html: `<div class="calc" data-calc="b12plan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Neurological: ${dr("vitamin_b12")} 1 mg IM 1–4 times weekly for several weeks, then monthly ${r(2)}.</li>
<li>Mild, no neuro signs: oral 1000–2000 mcg daily ${r(2)}.</li>
<li>Do not give ${dr("folic_acid")} alone ${r(2)}.</li>
<li>Stop nitrous oxide; review metformin/acid suppression ${r(2)} ${LB.exp("DRUG")}.</li>
<li>Lifelong unless cause corrected ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("vitamin_b12"), "IM or high-dose oral " + r(2)],
[dr("folic_acid"), "Only with B12, if also folate deficient " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants of vegan mothers:</b> B12 from birth; deficiency by 4–6 months ${r(2)}.</li>
<li><b>Older adults:</b> dementia usually does not reverse ${r(2)}.</li>
<li><b>Recreational nitrous oxide users:</b> acute myelopathy ${r(2)} ${LB.exp("N2O")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Hb normal, MCV normal, vibration lost", "Still check B12 " + r(2)],
["B12 280 pg/mL, neuropathy", "MMA/homocysteine; treat if raised " + r(2)],
["Anaemic patient given folate only, now ataxic", "B12 deficiency unmasked — IM B12 " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Permanent paraparesis, ataxia, dementia if delayed ${r(1)}.</li><li>Gastric cancer risk in pernicious anaemia ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Reticulocytes at 1 week, FBC by 6 weeks; neuro review over months ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sensory ataxia / spastic legs / cognitive change", [F.s("FBC, B12, folate"), F.a, F.d("B12 < 200?"), F.a, F.b([["Yes", F.s("IM B12")], ["200–350", F.s("MMA/homocysteine")]]), F.a, F.e("Find cause; lifelong")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for anaemia", "Neuro first", "Test on signs " + r(2)],
["Folate alone", "Neuro worsens", "Give B12 " + r(2)],
["Stopping B12", "Relapse", "Lifelong " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Tracts affected?", "Dorsal columns and lateral corticospinal.")}
${qa("Intern/MO", "Reflex paradox?", "Brisk knees, absent ankle jerks, extensor plantars.")}
${qa("Registrar", "Borderline B12 test?", "Methylmalonic acid.")}
${qa("Specialist", "Drug causes?", "Metformin, acid suppression, nitrous oxide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Subacute combined degeneration. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/subacute-combined-degeneration" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Vitamin B12 deficiency. Updated Jun 2026. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck SCD", "<span class='pass'>Read</span>", "Mar 2025"],
["Merck B12 deficiency", "<span class='pass'>Read</span>", "Cut-offs, dosing"],
["Copper, MRI, N₂O, local prevalence", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
