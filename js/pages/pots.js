/* Postural orthostatic tachycardia syndrome (POTS) — chronic orthostatic intolerance with sustained HR rise ≥ 30/min (≥ 40 at
   12–19 y) within 10 min of standing, no orthostatic hypotension, ≥ 3 months, no other cause; young women; comorbid migraine,
   hypermobile EDS, ME/CFS, MCAS, autoimmune; active stand test, ECG, basic labs; water 3 L, salt, compression, recumbent exercise;
   propranolol low dose, ivabradine, midodrine, pyridostigmine, fludrocortisone; no sinus node ablation.
   NEW page (batch N-81, 7 Dec 2026, session f75a768b).
   Source read directly 7 Dec 2026 (full text, Europe PMC):
   - Raj SR, Fedorowski A, Sheldon RS. Diagnosis and management of postural orthostatic tachycardia syndrome. CMAJ
     2022;194(10):E378–E385 (PMC8920526): criteria (all) — sustained HR rise ≥ 30/min (≥ 40 if 12–19 y) within 10 min upright, in ≥ 2
     readings ≥ 1 min apart; no orthostatic hypotension (drop ≥ 20/10); frequent orthostatic symptoms improving supine; ≥ 3 months;
     no other explanation (acute hypovolaemia, anaemia, OH, adrenal insufficiency, carcinoid, hyperthyroidism, phaeochromocytoma,
     drugs, panic/anxiety, bed rest, recreational drugs); CCS — minimum supine HR 60; morning testing more sensitive; prevalence
     0.1–1%, adolescent girls/young women; inappropriate sinus tachycardia — resting ≥ 100 or 24-h mean > 90; SVT — abrupt on/off,
     Valsalva stops; headache/sleep problems near universal, > 90% fatigue, ≥ half ME/CFS, brain fog, GI symptoms, acrocyanosis;
     comorbidities — migraine ~40%, hEDS/HSD 25%, ME/CFS 21%, fibromyalgia 20%, autoimmune 16%, MCAS 9%, coeliac 3%; 77% told
     psychiatric before diagnosis; low stroke volume, hyperadrenergic, neuropathic, hypovolaemic subtypes; post-viral (incl.
     COVID-19), autoimmune 15–20%; evaluation — supine 5–10 min then standing HR/BP at 1, 3, 5, 8, 10 min; 12-lead ECG; Holter for
     IST; labs Hb, electrolytes, renal, ferritin, TSH, morning cortisol; no routine cardiac/neuro tests; tilt optional; treatment —
     stop aggravating drugs; water 3 L/d, salt 2 tsp/d, waist-high compression, recumbent aerobic exercise (may feel worse first
     month); propranolol 10–20 mg up to 4×/day (CCS strong), ivabradine 2.5–7.5 mg bd, pyridostigmine 30–60 mg tds, midodrine
     2.5–15 mg tds (not within 4 h of bed), methyldopa, clonidine, fludrocortisone 0.1–0.2 mg (watch K), desmopressin (watch Na);
     no RCT-proven drugs; sinus node ablation/procedures recommended against. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pots",
title: "Postural orthostatic tachycardia syndrome (POTS)",
subtitle: "A young woman whose heart races and head swims every time she stands, better lying down, for months — not anxiety; do a 10-minute stand test, exclude other causes, and start water, salt and stockings",
age: "Adolescent girls and young women mostly (12–50 y)", specs: ["cardio", "neuro", "medicine", "paeds"],
keywords: ["POTS", "postural orthostatic tachycardia syndrome", "postural tachycardia syndrome", "orthostatic intolerance", "dysautonomia", "active stand test", "tilt table", "brain fog standing", "long COVID tachycardia", "hypermobile Ehlers-Danlos POTS", "inappropriate sinus tachycardia", "midodrine", "ivabradine POTS"],
related: ["syncope-adult", "me-cfs", "marfan-ehlers-danlos", "anxiety-adult", "arrhythmia-adult", "thyroid-adult", "multiple-system-atrophy"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2022",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Criteria</h4><p>HR rise ≥ 30 (≥ 40 at 12–19 y) within 10 min standing; no OH; ≥ 3 months ${r(1)}.</p></div>
<div><h4>Who</h4><p>0.1–1%; adolescent girls, young women ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Anaemia, dehydration, thyroid, drugs, adrenal ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Water 3 L, salt, compression, recumbent exercise; propranolol low dose ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The stand test needs only a BP machine and a watch — any BHU can do it ${r(1)} ${LB.loc()}. Check Hb and ferritin first: iron deficiency anaemia is common in young Bhutanese women and mimics POTS ${LB.exp("LOCAL")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Comorbidity", "Approx. %"], [
["Migraine", "40 " + r(1)],
["Hypermobile EDS/HSD", "25 " + r(1)],
["ME/CFS", "21 " + r(1)],
["Autoimmune", "16 " + r(1)],
["Mast cell activation", "9 " + r(1)]
])}
<p>77% were told they had a psychiatric problem before diagnosis ${r(1)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Low stroke volume with reflex tachycardia; subtypes — hyperadrenergic, neuropathic (partial sympathetic denervation), hypovolaemic; often post-viral (including COVID-19) or autoimmune ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Minimum supine HR", "CCS requires ≥ 60 " + r(1)],
["Drugs", "No RCT-proven or approved drug " + r(1)],
["Sinus node ablation", "Recommended against " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Light-headedness, palpitations, tremor, blurred vision on standing; better lying ${r(1)}.</li>
<li>Fatigue (&gt; 90%), brain fog, headache, poor sleep ${r(1)}.</li>
<li>Nausea, bloating, bowel upset; acrocyanosis of legs ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Orthostatic hypotension", "BP drop ≥ 20/10 " + r(1)],
["Inappropriate sinus tachycardia", "Resting ≥ 100 or 24-h mean > 90 " + r(1)],
["SVT", "Abrupt on/off; stops with Valsalva " + P("arrhythmia-adult", "Arrhythmia")],
["Vasovagal syncope", "Normal stand test " + P("syncope-adult", "Syncope")],
["Anxiety/panic", P("anxiety-adult", "Anxiety") + " " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Active stand: supine 5–10 min, then HR/BP at 1, 3, 5, 8, 10 min; morning better ${r(1)}.</li>
<li>12-lead ECG; Holter if IST suspected ${r(1)}.</li>
<li>Hb, electrolytes, renal, ferritin, TSH, morning cortisol ${r(1)}.</li>
<li>Tilt test optional ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "POTS stand test", html: `<div class="calc" data-calc="potsstand"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop aggravating drugs ${r(1)}.</li>
<li>Water 3 L/day, salt 2 tsp/day, waist-high compression ${r(1)}.</li>
<li>Recumbent aerobic exercise; may feel worse for a month ${r(1)}.</li>
<li>High HR: ${dr("propranolol")} 10–20 mg up to 4×/day; ivabradine 5 mg bd if β-blocker unsuitable ${r(1)}.</li>
<li>Low BP: midodrine 5 mg at 8 am, noon, 4 pm ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Watch"], [
[dr("propranolol"), "10–20 mg up to qds", "Asthma, bradycardia " + r(1)],
["Ivabradine", "2.5–7.5 mg bd", "Visual, cost " + r(1)],
["Midodrine", "2.5–15 mg tds", "Supine hypertension " + r(1)],
["Pyridostigmine", "30–60 mg tds", "Diarrhoea " + r(1)],
["Fludrocortisone", "0.1–0.2 mg daily", "Low K " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> threshold ≥ 40/min; improve with treatment ${r(1)}.</li>
<li><b>Post-COVID:</b> reported; frequency unclear ${r(1)}.</li>
<li><b>Hypermobility:</b> check joints ${P("marfan-ehlers-danlos", "EDS")} ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["HR +35 but Hb 8", "Treat anaemia first — not POTS " + r(1)],
["Borderline rise in afternoon", "Retest in morning " + r(1)],
["Labelled anxiety", "Stand test " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Functional disability, school/work loss; syncope ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Refer to expert if poor response ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Orthostatic symptoms ≥ 3 months", [F.s("10-min stand test"), F.a, F.d("HR ≥ +30, no OH?"), F.a, F.b([["Yes", F.s("Exclude causes; ECG, labs")], ["No", F.s("OH/IST/vasovagal")]]), F.a, F.e("Fluids, salt, compression, exercise ± drugs")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it anxiety", "Delay", "Stand test " + r(1)],
["Missing anaemia/thyroid", "Wrong diagnosis", "Labs " + r(1)],
["Midodrine at bedtime", "Supine hypertension", "Last dose 4 pm " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Adult HR threshold?", "≥ 30/min within 10 min.")}
${qa("Intern/MO", "Teen threshold?", "≥ 40/min (12–19 y).")}
${qa("Registrar", "First-line drug?", "Low-dose propranolol.")}
${qa("Specialist", "Procedure to avoid?", "Sinus node ablation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Raj SR, Fedorowski A, Sheldon RS. Diagnosis and management of postural orthostatic tachycardia syndrome. CMAJ 2022;194(10):E378–E385. <a href="https://europepmc.org/article/PMC/PMC8920526" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Raj 2022 CMAJ", "<span class='pass'>Read</span>", "Criteria, doses"],
["Merck", "<span class='warn'>Not found</span>", ""],
["Local anaemia note", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
