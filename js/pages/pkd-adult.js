/* Autosomal dominant polycystic kidney disease (ADPKD) — adults. NEW page (batch N-16, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: Merck Manual Professional, ADPKD (full review Mar 2025, updated Oct 2025: incidence 1/1000, ~5% of ESKD; PKD1 chr 16,
   PKD2 chr 4; ARPKD 1/10 000; renal failure 35–45% by 60, 50–75% need RRT by 75; GFR falls ~5 mL/min/yr after 4th decade; liver cysts in most; valve
   disease 25–30% (MVP, AR); cerebral aneurysm ~4% young, up to 10% older adults; haematuria and hypertension each 40–50%, subnephrotic proteinuria 20%;
   pyuria common without infection — diagnose infection by culture + clinical; ultrasound first, age-based criteria with family history; CT/MRI for
   equivocal and volume; genetic testing if no family history/inconclusive/<30 donor; counsel before testing asymptomatic; screen for aneurysm if family
   history of haemorrhagic stroke/aneurysm; strict BP control with ACEi/ARB; treat UTI promptly; cyst aspiration for pain; nephrectomy for massive
   kidneys; increased water intake if safe; tolvaptan slows growth/decline, aquaresis, severe liver injury — specialist; not <18 y; rapid progression
   predictors). Gall F, et al (ERA Genes & Kidney). KDIGO 2025 ADPKD guideline commentary on intracranial aneurysms. Nephrol Dial Transplant 2026
   (PMC13719708; abstract: ICA prevalence ~12.9%, rupture 0.57/1000 person-years; selective screening with family history of ICA/SAH/unexplained sudden
   death; contrast-free MR angiography; rescreen 5–10 y if high risk; thoracic — not abdominal — aortic aneurysm association). KDIGO 2025 full text not read.
   Covers remaining-list item 'Polycystic kidney disease (adult)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pkd-adult",
title: "Polycystic Kidney Disease (ADPKD) — Adults",
subtitle: "Family history, flank pain, haematuria, hypertension and big cystic kidneys: ultrasound diagnosis, strict BP control with ACE inhibitor/ARB, water, treat cyst bleeds and infections, screen selected families for brain aneurysm, plan for CKD",
age: "Adult", specs: ["neph", "medicine"],
keywords: ["polycystic kidney disease", "ADPKD", "PKD", "PKD1", "PKD2", "renal cysts", "kidney cysts", "cyst haemorrhage", "cyst infection", "berry aneurysm", "intracranial aneurysm", "tolvaptan", "liver cysts", "ARPKD", "flank pain haematuria"],
related: ["ckd-adult", "htn-adult", "stones-adult", "uti-adult", "sah-adult", "valvular-heart-disease", "hernia-adult", "ckd-child", "aki-adult", "headache-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ADPKD is an inherited disease (about 1 in 1000) in which cysts slowly enlarge both kidneys. It causes about 5% of kidney failure needing dialysis or transplant ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Family history, flank/back pain, haematuria, hypertension, palpable kidneys, cysts seen by chance ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Ultrasound (age-based cyst criteria if family history); CT/MRI if unclear; genetics if no family history ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Strict BP control with ACE inhibitor/ARB, more water, prompt UTI treatment, tolvaptan for rapid progressors (specialist) ${r(1)}.</p></div>
<div><h4>Watch</h4><p>Brain aneurysm (screen if family history), valve disease, liver cysts, CKD progression ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound is widely available at referral and district hospitals; MR angiography and tolvaptan need referral or are not available ${LB.loc()}. Check whether ACE inhibitors and ARBs (enalapril, losartan) are in stock locally ${LB.loc()}. Plan early for dialysis or transplant.</p>`)}
` },

{ id: "overview", title: "Genetics and course", html: `
${tbl(["Item", "Detail"], [
["Genes", "PKD1 (chromosome 16) in most cases; PKD2 (chromosome 4) in most of the rest " + r(1)],
["Inheritance", "Autosomal dominant, near-complete penetrance; each child has a 50% risk " + r(1) + " " + LB.exp("50% STANDARD GENETICS")],
["Course", "Symptoms usually by the late 20s if they occur; about half never symptomatic " + r(1)],
["Kidney failure", "35–45% by age 60; 50–75% need dialysis or transplant by 75; GFR falls ~5 mL/min/year after age 40 " + r(1)],
["Recessive form (ARPKD)", "1 in 10 000; kidney failure in childhood " + r(1) + " " + P("ckd-child", "CKD (child)")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("ADPKD", [F.s("Polycystin defect → abnormal cilia/flow sensing"), F.a, F.s("Tubules dilate → cysts filled with secreted fluid (vasopressin/cAMP drives growth)"), F.a, F.s("Kidney enlargement, bleeding, infection, stones"), F.a, F.e("Fibrosis → CKD")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position", "This guide"], [
["Aneurysm screening", "Not routine for all; selective if family history of ICA/SAH/sudden death " + r(1) + " " + r(2), "Screen with family history; MRA without contrast"],
["Testing asymptomatic young relatives", "Counsel first; many advise against testing (insurance, mood) " + r(1), "Discuss before scanning"],
["Tolvaptan", "Benefit in rapid progressors; liver toxicity " + r(1), "Specialist only"]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Dull flank, abdominal or back pain; acute pain from cyst bleed or stone ${r(1)}.</li>
<li>Haematuria and hypertension (each ~40–50%); subnephrotic proteinuria in ~20% ${r(1)}.</li>
<li>Fever + flank pain: pyelonephritis or cyst infection ${r(1)}.</li>
<li>Large palpable kidneys in advanced disease; right upper quadrant pain from liver cysts ${r(1)}.</li>
<li>Extra-renal: liver cysts (most), hernias, diverticula, mitral prolapse/aortic regurgitation (25–30%), cerebral aneurysm ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 34-year-old man with hypertension has an episode of visible haematuria after lifting. His father started dialysis at 55. Ultrasound shows enlarged kidneys with many bilateral cysts and liver cysts; creatinine is normal → ADPKD. Start an ACE inhibitor, advise plenty of water, check urine and lipids, and ask about any family history of brain haemorrhage ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Simple renal cysts", "Few, age-related, kidneys normal size " + LB.exp("STANDARD")],
["Acquired cystic disease (long-term dialysis)", "Small kidneys " + LB.exp("STANDARD")],
["Renal stones / pyelonephritis", "Imaging, culture " + P("stones-adult", "Stones") + " " + P("uti-adult", "UTI")],
["Renal tumour", "Solid/complex lesion " + LB.exp("STANDARD")],
["Hydatid cyst", "Endemic, serology " + P("hydatid", "Hydatid")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Ultrasound first; with family history, age-based cyst-count criteria diagnose or exclude ADPKD ${r(1)}.</li>
<li>CT/MRI: equivocal cases and kidney volume (prognosis) ${r(1)}.</li>
<li>Genetic testing: no family history, inconclusive imaging, young potential kidney donor ${r(1)}.</li>
<li>Creatinine/eGFR, urinalysis (pyuria is common without infection — culture before diagnosing UTI), CBC ${r(1)}.</li>
<li>Echo if murmur; MR angiography (no contrast) if family history of aneurysm/SAH/sudden death, or urgently if symptoms ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "ADPKD review checklist", html: `<div class="calc" data-calc="pkdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Slow progression ${r(1)}</h3>
<ul>
<li>Strict BP control, usually with ACE inhibitor (${dr("enalapril")}) or ARB (${dr("losartan")}) ${P("htn-adult", "Hypertension")}.</li>
<li>Increase water intake to suppress vasopressin, if the patient can safely excrete it.</li>
<li>Tolvaptan (specialist) for those at high risk of rapid progression; causes thirst and polyuria; can cause severe liver injury — avoid with liver disease; not under 18.</li>
<li>General CKD care ${P("ckd-adult", "CKD")}.</li>
</ul>
<h3>Complications ${r(1)}</h3>
<ul>
<li>Pain: simple analgesia (${dr("paracetamol")}); avoid NSAIDs in CKD ${LB.exp("NSAID AVOIDANCE STANDARD")}; cyst aspiration for severe pain; nephrectomy for massive kidneys.</li>
<li>Cyst bleed: rest, fluids, analgesia; usually settles ${LB.exp("STANDARD")}.</li>
<li>UTI/cyst infection: treat promptly, guided by culture ${LB.exp("LIPID-SOLUBLE ANTIBIOTIC CHOICE NOT VERIFIED")}.</li>
<li>Kidney failure: haemodialysis, peritoneal dialysis or transplant; ADPKD does not recur in the graft.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
[dr("enalapril"), "BP control / kidney protection " + r(1)],
[dr("losartan"), "If ACE inhibitor not tolerated " + r(1)],
[dr("paracetamol"), "Pain " + LB.exp("STANDARD")],
["Tolvaptan", "Rapid progressors — specialist; liver monitoring " + r(1)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> hypertension and pre-eclampsia risk; ACE inhibitors/ARBs are contraindicated — switch before conception ${LB.exp("STANDARD")}.</li><li><b>Children of patients:</b> 50% risk; counsel before testing; ARPKD is a separate childhood disease ${r(1)}.</li><li><b>Kidney donors from the family:</b> must have ADPKD excluded (genetics if young) ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sudden severe headache in ADPKD", "Treat as possible SAH — urgent CT " + P("sah-adult", "SAH")],
["Fever + flank pain, urine shows pus cells", "Culture; treat pyelonephritis/cyst infection " + r(1)],
["Relative wants to donate a kidney", "Exclude ADPKD (imaging; genetics if &lt;30) " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>CKD and kidney failure, hypertension, cyst bleeding and infection, stones, ruptured intracranial aneurysm, valve disease, hernias, liver cysts ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>BP, eGFR, urine protein at least yearly ${LB.exp("INTERVAL STANDARD")}.</li><li>High-risk aneurysm screen-negative patients: rescreen every 5–10 years ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Bilateral renal cysts / family history", [F.s("Ultrasound + eGFR, urine, BP"), F.a, F.d("ADPKD confirmed?"), F.a, F.s("ACEi/ARB to BP target, water, treat UTI"), F.a, F.b([["Family history ICA/SAH", F.s("MR angiography")], ["Rapid progression", F.s("Nephrology: tolvaptan?")]]), F.a, F.e("CKD care → dialysis/transplant planning")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating sterile pyuria as UTI", "Needless antibiotics", "Culture + clinical picture " + r(1)],
["Ignoring headache", "Missed aneurysm/SAH", "Urgent imaging " + r(1)],
["Poor BP control", "Faster CKD progression", "ACEi/ARB, strict control " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest gene?", "PKD1 on chromosome 16.")}
${qa("Intern/MO", "First imaging test?", "Kidney ultrasound.")}
${qa("Registrar", "Which patients need aneurysm screening?", "Those with a family history of intracranial aneurysm, SAH or unexplained sudden death.")}
${qa("Specialist", "Main risk of tolvaptan?", "Severe liver injury (plus polyuria/thirst).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Autosomal dominant polycystic kidney disease (ADPKD). Mar 2025, updated Oct 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/cystic-kidney-disease/autosomal-dominant-polycystic-kidney-disease-adpkd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">ERA Working Group Genes &amp; Kidney. KDIGO 2025 Clinical Practice Guideline for ADPKD: a commentary on intracranial aneurysms and other vascular manifestations. Nephrol Dial Transplant 2026. doi:10.1093/ndt/gfag096. <a href="https://europepmc.org/article/PMC/PMC13719708" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck ADPKD", "<span class='pass'>Read</span>", "Oct 2025"], ["ERA/KDIGO aneurysm commentary", "<span class='pass'>Abstract</span>", "2026"], ["KDIGO 2025 full text", "<span class='unv'>Not read</span>", "BP targets and cyst-infection antibiotics not stated"]], "qc")}` }
]
});
})();
