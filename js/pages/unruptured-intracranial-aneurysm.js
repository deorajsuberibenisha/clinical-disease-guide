/* Unruptured intracranial aneurysm — NEW (batch N-383, 22 Dec 2026). Related: sah-adult, headache-adult, cerebral-avm, htn-adult, tobacco-dependence, pkd-adult, marfan-ehlers-danlos, ocular-motor-palsies, stroke-adult, ct-head-interpretation. Sources (search summaries): PHASES and UIATS tables (PMC7425825, PMC8059702, PubMed 28667020); ISUIA and size meta-analysis (PMC4471401); conservative management of 661 patients over 4 decades (PubMed 40446344 — PHASES < 8, ELAPSS < 15); ESO guideline on unruptured aneurysms; AHA/ASA 2015 guideline cited. Prevalence, risk factors, red flags, treatment options and indications, surveillance and screening recalled, marked. Calculator: phasescalc. */
registerPage({
id: "unruptured-intracranial-aneurysm",
title: "Unruptured intracranial aneurysm",
subtitle: "Reviews and scores (via search summary): PHASES (Population, Hypertension, Age ≥ 70, Size, Earlier SAH from another aneurysm, Site) estimates 5-year rupture risk — size 7.0–9.9 mm scores 3, hypertension and age ≥ 70 each 1; scores ≤ 3 carry low but not negligible risk; ISUIA — anterior circulation aneurysms < 7 mm without prior SAH had about 0% 5-year rupture, though other series show small aneurysms do rupture; meta-analysis — ≥ 7 mm significantly higher risk; UIATS adds patient and treatment factors (size 7–12.9 mm 2 points) to produce a recommendation; conservative series (2025) — no ruptures with PHASES < 8 or ELAPSS < 15; AHA/ASA 2015 and ESO guidelines. Recalled: prevalence about 3% of adults; risk factors — smoking, hypertension, family history (≥ 2 first-degree relatives), ADPKD, connective tissue disease, female sex; red flags — new third nerve palsy with pupil involvement (posterior communicating aneurysm), thunderclap headache (sentinel bleed/SAH); management — stop smoking, control BP, avoid heavy alcohol/stimulants; treat (coiling, flow diverter, clipping) larger, symptomatic, growing, irregular/daughter sac, posterior circulation, young patients; observe small low-risk with MRA/CTA at 6–12 months then less often; screening relatives with ≥ 2 affected or ADPKD with family history;",
age: "Adults", specs: ["neuro","nsurg"],
keywords: ["unruptured intracranial aneurysm","brain aneurysm","cerebral aneurysm","berry aneurysm","incidental aneurysm","PHASES score","aneurysm coiling","aneurysm clipping","third nerve palsy aneurysm","aneurysm screening family","ADPKD aneurysm"],
related: ["sah-adult","headache-adult","cerebral-avm","htn-adult","tobacco-dependence","pkd-adult","marfan-ehlers-danlos","ocular-motor-palsies","stroke-adult","ct-head-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small balloon-like bulges on brain arteries are found in about 3 in 100 adults, usually by chance on a scan; most never burst, but rupture causes a devastating subarachnoid haemorrhage — estimate risk with the PHASES score (size, site, age, blood pressure, previous bleed, population), stop smoking and control blood pressure for everyone, follow small low-risk aneurysms with repeat MR or CT angiography, and refer larger, growing, irregular or symptomatic ones (new third nerve palsy, thunderclap headache) urgently for coiling or clipping.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>~3% adults.</p></div>
<div><h4>Score</h4><p>PHASES.</p></div>
<div><h4>Everyone</h4><p>Stop smoking, BP.</p></div>
<div><h4>Small, low risk</h4><p>Repeat MRA.</p></div>
<div><h4>Treat</h4><p>Coil or clip.</p></div>
<div><h4>Urgent</h4><p>3rd nerve palsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, aneurysm coiling and clipping require referral abroad; for incidental small aneurysms, emphasise stopping smoking and doma (areca) with tobacco, controlling blood pressure, and arrange repeat imaging at JDWNRH; send anyone with thunderclap headache or new pupil-involving third nerve palsy as an emergency ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Annual rupture risk for most small aneurysms is under 1% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Weakness of the arterial wall at branch points (circle of Willis) with haemodynamic stress and inflammation; growth predicts rupture.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment threshold for 5–7 mm aneurysms.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually none (incidental).</li><li>Third nerve palsy with dilated pupil (PCom), visual field defect, headache.</li><li>Sentinel headache before rupture.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infundibulum, vessel loop, AVM, cavernous carotid aneurysm, dissecting aneurysm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CTA or MRA; DSA for treatment planning.</li><li>BP, smoking history, family history, kidney ultrasound if ADPKD suspected.</li></ul>
` },

{ id: "staging", title: "PHASES tool", html: `
<p>Enter the factors: the tool estimates 5-year rupture risk.</p>
<div class="calc" data-calc="phasescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: smoking cessation, BP control, limit alcohol, avoid stimulants.${r(1,2)}</li><li>Observe small low-risk: imaging at 6–12 months then every 1–2 years.</li><li>Treat: growth, symptoms, size ≥ 7 mm (individualised), irregular shape, posterior circulation, prior SAH, young age.</li><li>Endovascular coiling/flow diverter or microsurgical clipping.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antihypertensives per ${dr("amlodipine")}/guideline; avoid stimulants; antiplatelets after stenting/flow diverter (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: most deliver normally; specialist input.</li><li>ADPKD/family history: screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4 mm incidental MCA aneurysm, age 60", "Risk factors, repeat MRA"],["New ptosis and dilated pupil", "Emergency CTA"],["Aneurysm grew 2 mm", "Refer for treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture (SAH), mass effect, procedural stroke.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRA/CTA at 6–12 months, then 1–2-yearly if stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental aneurysm", [F.s("PHASES, shape, growth"), F.a, F.d("High risk?"), F.b([["Yes", F.e("Neurovascular treatment")], ["No", F.e("Risk factor control, surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring smoking", "Growth/rupture", "Cessation support"],["Pupil-involving third nerve palsy as 'diabetic'", "Missed aneurysm", "Urgent CTA"],["No surveillance plan", "Missed growth", "Schedule imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence?", "About 3% of adults.")}
${qa("Intern/MO", "Modifiable risk factors?", "Smoking and hypertension.")}
${qa("Specialist", "PHASES components?", "Population, Hypertension, Age, Size, Earlier SAH, Site.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Conservative management of 661 patients with UIA (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40446344/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PHASES score study (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28667020/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PHASES, size data, UIATS", "<span class='warn'>Search summary</span>", "Reviews"],["Risk factors, treatment indications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phasescalc"]], "qc")}
` }
]
});
