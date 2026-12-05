/* Health of older people — comprehensive geriatric assessment, falls, polypharmacy — adults ≥65. NEW page (batch N-25, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Comprehensive geriatric assessment' (last updated Nov 2026: multidimensional — functional
   ability (ADLs: eating, dressing, bathing, transferring, toileting, continence; IADLs: meals, housework, medications, errands, finances, telephone),
   physical health (vision, hearing, continence, gait, balance), cognition and mental health (screening tests, Geriatric Depression Scale),
   socioenvironmental (support network, caregivers, home safety); interdisciplinary team (geriatrician, nurse, social worker, pharmacist); medications incl.
   non-prescription; nutrition — weight stability; substance use; falls in past 6 months; chair-rise/walk timing).
   Merck 'Falls in older adults' (last updated Aug 2025: leading cause of injury-related death ≥65; disorders and medications major risk factors; risk rises
   with number of drugs; psychoactive drugs most implicated; history of falls, conditions, drugs, alcohol; orthostatic BP supine then after standing 1 and
   3 min; Timed Up and Go >12 s = significantly increased risk; home hazard checklist (night lights, marked steps); PT/exercise for ≥2 falls or gait/balance
   problems — home-based possible; tai chi; programmes long-term (≥4 months); osteoporosis screening, calcium and vitamin D to reduce fracture risk; safe
   falling techniques).
   Bhutan: no geriatric guideline found in STG (grep); existing pages on dementia, osteoporosis, hip fracture linked. Frailty definitions and Beers criteria
   NOT read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "older-people-health",
title: "Health of Older People — Assessment, Falls and Medicines",
subtitle: "Look beyond the single complaint: function, memory, mood, vision, hearing, continence, nutrition, medicines and home — and ask every older person about falls",
age: "Adult (≥65)", specs: ["medicine", "rehab", "ph"],
keywords: ["older people", "elderly care", "geriatrics", "comprehensive geriatric assessment", "CGA", "falls", "fall prevention", "Timed Up and Go", "TUG test", "orthostatic hypotension", "polypharmacy", "activities of daily living", "ADL", "IADL", "frailty", "home safety", "tai chi"],
related: ["dementia-adult", "osteoporosis-adult", "hipfx-adult", "depression-adult", "syncope-adult", "parkinsons-adult", "cataract", "hearing-loss", "pressure-ulcer", "fracture-rehab", "nutrition-adult", "palliative-care", "prolapse-adult", "bph-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Older adults often have several conditions, many medicines and reduced reserve. A comprehensive assessment of function, health, mind and home — and active fall prevention — keeps them independent longer ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Assess</h4><p>ADLs/IADLs, vision, hearing, continence, gait, memory, mood, nutrition, medicines, social support ${r(1)}.</p></div>
<div><h4>Falls</h4><p>Leading cause of injury death ≥65; ask every visit ${r(2)}.</p></div>
<div><h4>Quick test</h4><p>Timed Up and Go &gt;12 s = high fall risk; lying/standing BP at 1 and 3 min ${r(2)}.</p></div>
<div><h4>Medicines</h4><p>Risk rises with each drug; psychoactive drugs worst ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No national geriatric guideline was found in the STG. Most older Bhutanese live with family — involve carers in assessment and home safety (steep stairs, outdoor toilets, slippery floors, wood stoves) ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Assessment domains", html: `
${tbl(["Domain", "What to check " + r(1)], [
["Function", "ADLs: eating, dressing, bathing, transfers, toilet, continence. IADLs: cooking, housework, medicines, errands, money, phone"],
["Physical", "Vision, hearing, continence, gait and balance, weight change"],
["Cognition and mood", "Memory screen; depression scale " + P("dementia-adult", "Dementia") + ", " + P("depression-adult", "Depression")],
["Medicines", "All prescription and non-prescription drugs"],
["Social/environment", "Carers, support, finances, home safety"],
["Falls", "Number in past 6 months; chair-rise and walk test"]
])}
` },

{ id: "patho", title: "Why falls happen", html: `${F.chart("Falls", [F.s("Intrinsic: weakness, balance, vision, cognition, orthostatic BP, feet"), F.a, F.s("Drugs: psychoactive, antihypertensives; number of drugs"), F.a, F.s("Extrinsic: home hazards, footwear, lighting"), F.a, F.e("Fall → fracture, fear of falling, loss of independence")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Vitamin D/calcium", "May reduce fracture risk when appropriate (with osteoporosis screening) " + r(2)],
["Exercise programmes", "Long-term (≥4 months); tai chi effective " + r(2)],
["Frailty tools / Beers criteria", LB.exp("NOT READ")]
])}
` },

{ id: "presentation", title: "Atypical presentations", html: `
<ul>
<li>Illness in older people often presents as falls, confusion, incontinence or "off legs" rather than classic symptoms ${LB.exp("NOT IN SOURCE")}.</li>
<li>After a fall: ask what happened, symptoms before (dizziness, palpitations, syncope), injuries, time on floor ${r(2)} ${P("syncope-adult", "Syncope")}.</li>
</ul>
<h3>The typical patient</h3>
<p>An 80-year-old man has fallen twice in 3 months; he takes amlodipine, a sleeping tablet and an antihistamine. BP 140/80 lying, 112/70 at 3 min standing; TUG 18 s. → Orthostatic hypotension and sedating drugs: stop/reduce sedatives, review antihypertensive, physiotherapy balance programme, home hazard check, vision test, bone health ${r(2)}.</p>
` },

{ id: "ddx", title: "Causes to look for after a fall", html: `
${tbl(["Cause", "Page"], [
["Syncope, arrhythmia", P("syncope-adult", "Syncope") + ", " + P("af-adult", "AF")],
["Parkinsonism", P("parkinsons-adult", "Parkinson disease")],
["Poor vision", P("cataract", "Cataract")],
["Dementia, delirium", P("dementia-adult", "Dementia")],
["Hypoglycaemia", P("hypo-adult", "Hypoglycaemia")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Lying BP, then standing at 1 and 3 min ${r(2)}.</li>
<li>Timed Up and Go (rise, walk 3 m, turn, return, sit) — &gt;12 s high risk ${r(2)}.</li>
<li>Vision, hearing, feet; cognition and mood screens ${r(1)}.</li>
<li>Bloods/ECG as indicated; osteoporosis screening ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Falls risk check", html: `<div class="calc" data-calc="fallscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Falls ${r(2)}</h3>
<ul>
<li>Review and reduce medicines (especially psychoactive drugs).</li>
<li>Physiotherapy/exercise for ≥2 falls or abnormal gait/balance; tai chi; continue ≥4 months.</li>
<li>Home hazards: lighting, night lights, marked steps, rails, remove clutter and loose rugs ${LB.exp("RUGS")}.</li>
<li>Bone health: osteoporosis screening, calcium and vitamin D when appropriate ${P("osteoporosis-adult", "Osteoporosis")}.</li>
<li>Teach safe falling and how to get up ${r(2)}.</li>
</ul>
<h3>General ${r(1)}</h3>
<ul><li>Use the assessment to make a shared plan; involve carers; interdisciplinary team (doctor, nurse, social worker, pharmacist).</li><li>Treat vision, hearing, continence, mood and nutrition problems found.</li></ul>
` },

{ id: "drugs", title: "Medicines that raise fall risk", html: `
${tbl(["Group", "Examples"], [
["Psychoactive (highest risk)", "Benzodiazepines, sleeping tablets, antidepressants, antipsychotics " + r(2) + " " + LB.exp("EXAMPLES")],
["Cardiovascular", "Antihypertensives, diuretics (orthostatic BP) " + LB.exp("NOT IN EXTRACT")],
["Anticholinergic", "Sedating antihistamines, bladder drugs " + LB.exp("NOT IN EXTRACT")],
["Any", "Risk rises with the number of medicines " + r(2)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Hemiplegia, Parkinson disease:</b> very high fall risk ${P("stroke-rehab", "Stroke rehab")}.</li>
<li><b>Living alone:</b> plan for getting help after a fall ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Hospital patients:</b> delirium and pressure-injury prevention ${P("pressure-ulcer", "Pressure injuries")}, ${P("perioperative-care", "Perioperative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Family wants a sleeping tablet for grandmother", "Explain fall risk; sleep hygiene; review causes " + r(2) + " " + P("insomnia-adult", "Insomnia")],
["Repeated falls but refuses help", "Respect choice, reduce hazards, alarm/family check-ins " + LB.exp("NOT IN SOURCE")],
["Lost 6 kg in 6 months", "Nutrition, depression, cancer, teeth, social review " + r(1) + " " + P("weightloss-adult", "Weight loss")]
])}
` },

{ id: "complications", title: "Consequences", html: `<p>Hip and other fractures, head injury, long lie, fear of falling, loss of independence, care-home admission, death ${r(2)} ${P("hipfx-adult", "Hip fracture")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Ask about falls at every visit; repeat assessment yearly or after any change ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Older patient", [F.s("Ask: falls in last 6 months? Function? Medicines?"), F.a, F.d("Fall or gait problem?"), F.a, F.b([["Yes", F.s("Orthostatic BP, TUG, vision, drugs, home, bone health")], ["No", F.s("Annual CGA domains")]]), F.a, F.e("Exercise ≥4 months, deprescribe, home safety, carers")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sitting BP only", "Orthostatic hypotension missed", "Measure at 1 and 3 min standing " + r(2)],
["Adding drugs for each symptom", "Polypharmacy, falls", "Review all medicines " + r(2)],
["'Old age' as the diagnosis", "Treatable causes missed", "Structured assessment " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Timed Up and Go result indicating high fall risk?", "More than 12 seconds.")}
${qa("Intern/MO", "Which drug class most increases falls?", "Psychoactive drugs (sedatives, hypnotics, antidepressants, antipsychotics).")}
${qa("Registrar", "Name four IADLs.", "Preparing meals, housework, taking medicines, managing money (also errands, telephone).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Comprehensive geriatric assessment. Last updated Nov 2026. <a href="https://www.merckmanuals.com/professional/geriatrics/approach-to-the-geriatric-patient/comprehensive-geriatric-assessment" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Falls in older adults. Last updated Aug 2025. <a href="https://www.merckmanuals.com/professional/geriatrics/falls-in-older-adults/falls-in-older-adults" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck CGA + falls", "<span class='pass'>Read</span>", "2025–2026"], ["Frailty, Beers criteria, NICE falls", "<span class='unv'>Not read</span>", "Marked"], ["Bhutan guideline", "<span class='unv'>Not found</span>", "Marked"]], "qc")}` }
]
});
})();
