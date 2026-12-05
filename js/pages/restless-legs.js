/* Restless legs syndrome (RLS, Willis-Ekbom disease) and periodic limb movement disorder (PLMD). NEW page (batch N-28, 5 Dec 2026, scheduled run).
   Source read directly 5 Dec 2026: Merck Manual Professional 'Periodic limb movement disorder and restless legs syndrome' (last updated Jul 2026: RLS
   irresistible urge to move limbs with creeping/crawling paraesthesia, worse at rest and in the evening, relieved by moving; PLMD repetitive twitches
   every 20–40 s in sleep, often unaware, polysomnography to confirm; >30% of RLS have PLMD; causes/associations — iron deficiency, anaemia, uraemia/CKD,
   liver failure, diabetes, neuropathy, pregnancy, Parkinson disease, MS, spinal cord disorders, drug withdrawal, stimulants, some antidepressants,
   dopamine antagonists; >1/3 of primary RLS familial; sedentary life, smoking, obesity; diagnose RLS from history; tests for anaemia, iron, liver, renal;
   ferritin <50 mcg/L → ferrous sulfate + vitamin C 100–200 mg at bedtime first line; gabapentin enacarbil drug of choice if iron fails/not deficient
   (less augmentation); gabapentin or pregabalin especially with pain; dopamine agonists (pramipexole, ropinirole, rotigotine, levodopa) effective but
   augmentation, rebound, impulse control — not recommended long term; benzodiazepines only for sleep continuity, caution; opioids for severe refractory
   painful RLS; tonic motor activation device; sleep hygiene).
   Second guideline (AASM 2024 RLS guideline): full text NOT reached (publisher page 404; not open access on PMC) — marked; drug doses therefore single-
   source or 'not in source'. Bhutan STG 2024: no RLS entry. NEML 2025: gabapentin 300 mg (DH), ferrous sulphate 200 mg + folic acid. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "restless-legs",
title: "Restless Legs Syndrome and Periodic Limb Movements",
subtitle: "An evening urge to move the legs with crawling feelings, eased by walking — check ferritin first (treat if below 50), stop drugs that worsen it, then gabapentin-type medicines; avoid long-term dopamine agonists because of augmentation",
age: "Adults (also children, pregnancy)", specs: ["neuro", "medicine"],
keywords: ["restless legs", "restless legs syndrome", "RLS", "Willis-Ekbom", "periodic limb movement", "PLMD", "leg jerks in sleep", "creeping legs", "crawling sensation legs", "augmentation", "ferritin restless legs", "gabapentin restless legs", "pramipexole", "ropinirole", "insomnia legs"],
related: ["insomnia-adult", "anaemia-adult", "ckd-adult", "dialysis-adult", "neuropathy-adult", "parkinsons-adult", "ms-adult", "dm-adult", "anaemia-preg", "depression-adult", "osa-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A sensorimotor disorder: an irresistible urge to move the legs (sometimes arms), usually with unpleasant crawling or creeping sensations, worse when resting and at bedtime, relieved by moving ${r(1)}.</p>
<div class="glance">
<div><h4>Diagnose</h4><p>From the history alone; sleep study only if PLMD suspected ${r(1)}.</p></div>
<div><h4>Look for</h4><p>Iron deficiency, CKD, pregnancy, neuropathy, Parkinson disease, culprit drugs ${r(1)}.</p></div>
<div><h4>First</h4><p>Ferritin &lt;50 mcg/L → oral iron + vitamin C at bedtime ${r(1)}.</p></div>
<div><h4>Then</h4><p>Gabapentin enacarbil / gabapentin / pregabalin; dopamine agonists short-term only ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG entry ${LB.exp("NOT IN STG")}. NEML has gabapentin 300 mg (district hospital) and ferrous sulphate + folic acid ${r(2)}; gabapentin enacarbil, pregabalin and dopamine agonists were not found ${LB.exp("NEML")}. Iron deficiency is common in women and children — check Hb and ferritin before any other drug ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "RLS versus PLMD", html: `
${tbl(["Feature", "Restless legs syndrome", "Periodic limb movement disorder " + r(1)], [
["Awake or asleep", "Awake, evening/rest", "Asleep"],
["Sensation", "Creeping, crawling, sometimes pain", "None — patient often unaware"],
["Movement", "Voluntary moving, walking to relieve", "Twitch/kick every 20–40 s"],
["Complaint", "Trouble falling asleep, waking", "Unrefreshing sleep, daytime sleepiness, kicked partner"],
["Diagnosis", "History", "Polysomnography"]
])}
<p>More than 30% of people with RLS also have PLMD ${r(1)}.</p>
` },

{ id: "patho", title: "Causes", html: `
<p>Mechanism unclear — probably abnormal brain dopamine signalling, closely linked with low brain iron ${r(1)}.</p>
${tbl(["Group", "Examples " + r(1)], [
["Primary", "Family history in &gt;1/3; sedentary life, smoking, obesity"],
["Iron/blood", "Iron deficiency, anaemia " + P("anaemia-adult", "Anaemia")],
["Organ failure", "CKD/uraemia, liver failure " + P("ckd-adult", "CKD")],
["Neurological", "Neuropathy, Parkinson disease, MS, spinal cord disease " + P("neuropathy-adult", "Neuropathy")],
["Pregnancy", "Especially later pregnancy " + P("anaemia-preg", "Anaemia in pregnancy")],
["Drugs", "Stimulants, some antidepressants, dopamine antagonists (e.g. metoclopramide, antipsychotics), drug withdrawal"]
])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Dopamine agonists", "Older practice: first line. Merck (2026): effective but not for long-term use (augmentation) " + r(1)],
["Ferritin threshold", "Merck: supplement if &lt;50 mcg/L " + r(1) + "; other guidelines use higher cut-offs " + LB.exp("NOT READ")],
["AASM 2024 guideline", "Not read — publisher page unavailable " + LB.exp("NOT READ")]
])}
` },

{ id: "presentation", title: "Symptoms", html: `
<ul>
<li>Urge to move the legs (or arms), usually with creeping, crawling, pulling or aching feelings ${r(1)}.</li>
<li>Starts or worsens when sitting or lying; worst around bedtime ${r(1)}.</li>
<li>Relieved by stretching, kicking or walking ${r(1)}.</li>
<li>Difficulty falling asleep, repeated waking; worse with stress ${r(1)}.</li>
<li>Bed partner reports kicking during sleep (PLMD) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old woman with heavy periods cannot sit through evening prayers because of a crawling feeling in both calves that only walking relieves; she sleeps 4 hours. Hb 10.8, ferritin 12. → RLS with iron deficiency: oral iron with vitamin C at bedtime, treat menorrhagia, sleep hygiene; reassess in 3 months ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Leg cramps", "Painful muscle tightening, not an urge; relieved by stretching " + LB.exp("NOT IN SOURCE")],
["Peripheral neuropathy", "Burning/numbness, not relieved by movement, present at rest and walking " + P("neuropathy-adult", "Neuropathy")],
["Akathisia", "Whole-body restlessness on antipsychotics/antiemetics " + r(1)],
["Positional discomfort", "Relieved by simple change of position " + LB.exp("NOT IN SOURCE")],
["PAD claudication", "Pain on walking, relieved by rest — the opposite " + P("pad-adult", "PAD")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>FBC, <b>ferritin</b> (iron studies), creatinine/eGFR, liver tests ${r(1)}.</li>
<li>Glucose/HbA1c if neuropathy suspected ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
<li>Polysomnography only if PLMD suspected or another sleep disorder (OSA) likely ${r(1)} ${P("osa-adult", "OSA")}.</li>
</ul>
` },

{ id: "staging", title: "RLS check and plan", html: `<div class="calc" data-calc="rlscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>1. Remove triggers ${r(1)}</h3>
<ul><li>Stop or replace worsening drugs where possible (stimulants, some antidepressants, dopamine antagonists); reduce caffeine and alcohol ${LB.exp("CAFFEINE/ALCOHOL")}.</li><li>Sleep hygiene; regular activity; stop smoking; weight loss ${r(1)} ${P("insomnia-adult", "Insomnia")}.</li></ul>
<h3>2. Iron ${r(1)}</h3>
<ul><li>Ferritin &lt;50 mcg/L: ferrous sulfate plus vitamin C 100–200 mg at bedtime; recheck ferritin ${r(1)} ${LB.exp("IRON DOSE/RECHECK")}.</li></ul>
<h3>3. Medicines if symptoms still disturb sleep or life ${r(1)}</h3>
<ul>
<li><b>Alpha-2-delta ligands first:</b> gabapentin enacarbil (once daily with food a few hours before sleep) — drug of choice; ${dr("gabapentin")} or pregabalin, especially when RLS is painful. Side effects: drowsiness, dizziness ${r(1)}.</li>
<li><b>Dopamine agonists</b> (pramipexole, ropinirole, rotigotine, levodopa): work, but cause <b>augmentation</b> (symptoms earlier in the day, spreading to arms), rebound, nausea, postural hypotension and impulse-control problems — avoid long-term ${r(1)}.</li>
<li>Benzodiazepines: improve sleep continuity but not movements; caution (sleep apnoea, tolerance) ${r(1)}.</li>
<li>Opioids: severe, painful, refractory RLS only, specialist, with care ${r(1)}.</li>
<li>Tonic motor activation device for refractory moderate–severe primary RLS ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Role", "Notes"], [
["Ferrous sulfate + vitamin C 100–200 mg", "First if ferritin &lt;50 " + r(1), "Iron dose " + LB.exp("NOT IN SOURCE")],
["Gabapentin enacarbil", "Drug of choice " + r(1), "Not on NEML; dose " + LB.exp("NOT IN SOURCE")],
[dr("gabapentin"), "Painful RLS / alternative " + r(1), "NEML 300 mg (DH) " + r(2) + "; dose " + LB.exp("NOT IN SOURCE")],
["Pregabalin", "Painful RLS " + r(1), "Less studied"],
["Pramipexole, ropinirole, rotigotine", "Short-term only " + r(1), "Augmentation, impulse control"],
["Opioids", "Severe refractory " + r(1), "Specialist"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> common; usually improves after delivery; check iron ${r(1)} ${LB.exp("POSTPARTUM")}.</li>
<li><b>Dialysis/CKD:</b> frequent; correct anaemia and iron ${r(1)} ${P("dialysis-adult", "Dialysis")}.</li>
<li><b>Parkinson disease:</b> overlap with dopaminergic therapy ${r(1)} ${P("parkinsons-adult", "Parkinson disease")}.</li>
<li><b>Older adults:</b> gabapentinoids cause dizziness and falls ${LB.exp("FALLS")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["On pramipexole for years, symptoms now start at noon and in arms", "Augmentation: specialist plan to switch to an alpha-2-delta ligand, check ferritin " + r(1)],
["Depressed patient worse after starting an antidepressant", "Drug-induced RLS — review choice " + r(1)],
["Haemodialysis patient awake all night", "Iron/anaemia correction, dialysis adequacy, gabapentin with renal dosing " + LB.exp("RENAL DOSE")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic insomnia, daytime sleepiness, low mood; treatment-related augmentation, rebound and impulse-control disorders with dopamine agonists ${r(1)} ${P("depression-adult", "Depression")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck ferritin after iron; review sleep and symptoms after each change; ask about augmentation at every visit if on a dopamine agonist ${r(1)} ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Urge to move legs at rest/evening, relieved by moving", [F.s("Check FBC, ferritin, creatinine, LFT; drug review"), F.a, F.d("Ferritin &lt;50 mcg/L?"), F.a, F.b([["Yes", F.s("Oral iron + vitamin C at bedtime")], ["No", F.s("Sleep hygiene, triggers")]]), F.a, F.d("Still troublesome?"), F.a, F.e("Gabapentinoid; dopamine agonist only short-term; refer if refractory")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping ferritin", "Misses the commonest treatable cause", "Ferritin in every case " + r(1)],
["Escalating dopamine agonist dose", "Worsens augmentation", "Switch, don't escalate " + r(1)],
["Metoclopramide/antipsychotic for nausea in RLS", "Worsens RLS", "Avoid dopamine antagonists " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "How is RLS diagnosed?", "Clinically from the history; polysomnography only for suspected PLMD.")}
${qa("Intern/MO", "Ferritin below which iron is given in RLS (Merck)?", "Below 50 mcg/L.")}
${qa("Registrar", "What is augmentation?", "Symptoms becoming earlier, more intense or spreading to arms on dopaminergic treatment.")}
${qa("Specialist", "Preferred drug class for chronic RLS?", "Alpha-2-delta ligands (gabapentin enacarbil, gabapentin, pregabalin).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Periodic limb movement disorder (PLMD) and restless legs syndrome (RLS). Last updated Jul 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/periodic-limb-movement-disorder-plmd-and-restless-legs-syndrome-rls" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck RLS/PLMD", "<span class='pass'>Read</span>", "Jul 2026"], ["Second guideline (AASM 2024)", "<span class='unv'>Not read</span>", "Not accessible — single source page"], ["Drug doses", "<span class='unv'>Not in source</span>", "Use formulary"], ["Bhutan STG", "<span class='unv'>No entry</span>", "Marked"]], "qc")}` }
]
});
})();
