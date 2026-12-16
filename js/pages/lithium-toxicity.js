/* Lithium toxicity — NEW (batch N-127, 16 Dec 2026).
   Related: bipolar-adult, aki-adult, thyroid-adult, poisoning-adult, drug-interactions, prescribing-renal-hepatic.
   Sources read: Merck Manual Professional, Symptoms and treatment of specific poisons — lithium (nausea, vomiting, diarrhoea, tremor,
   fasciculations, drowsiness, diabetes insipidus, ataxia, seizures, hypothyroidism; acute — hydration, diazepam, possibly dialysis for end-organ
   damage or level > 4 mmol/L; chronic — dialysis if severe). Search summaries: EXTRIP lithium recommendations (Decker 2015, PMC4422246;
   Buckley PMC7163377 — recommended: impaired kidney function with Li > 4.0, decreased consciousness, seizures, life-threatening dysrhythmias;
   suggested: Li > 5.0, significant confusion, expected > 36 h to < 1.0; continue until < 1.0 or improvement; patterns acute, acute-on-chronic,
   chronic; triggers dose increase, kidney decline, interactions; half-life 12–27 h, up to 58 h in elderly); 2020 cohort questioning criteria.
   Marked: thresholds of toxic levels, charcoal ineffectiveness, saline (expert). No image used. */
registerPage({
id: "lithium-toxicity",
title: "Lithium toxicity",
subtitle: "Lithium works well for bipolar disorder but has a narrow safe range. Toxicity usually creeps up when the patient becomes dehydrated, their kidneys worsen, or a diuretic, ACE inhibitor or NSAID is added: tremor, vomiting, diarrhoea, unsteadiness, confusion and seizures. Stop it, give fluids, and dialyse severe cases.",
age: "Adults", specs: ["psych", "medicine", "emerg"],
keywords: ["lithium toxicity", "lithium overdose", "lithium level high", "lithium dialysis", "EXTRIP lithium", "lithium tremor"],
related: ["bipolar-adult", "aki-adult", "thyroid-adult", "poisoning-adult", "drug-interactions", "prescribing-renal-hepatic"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Features: GI upset, coarse tremor, ataxia, drowsiness, seizures, DI (Merck).${r(1)} Stop lithium, hydrate; <b>dialysis</b> recommended with kidney impairment and Li &gt; 4.0, decreased consciousness, seizures or dysrhythmia; suggested if Li &gt; 5.0 or confusion (EXTRIP).${r(2)}</p>
<div class="glance">
<div><h4>Stop</h4><p>Lithium.</p></div>
<div><h4>Fluids</h4><p>Saline.</p></div>
<div><h4>Level</h4><p>6-hourly.</p></div>
<div><h4>Dialysis</h4><p>EXTRIP.</p></div>
<div><h4>Charcoal</h4><p>Useless.</p></div>
<div><h4>Triggers</h4><p>Drugs, kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lithium is used by psychiatry at JDWNRH; levels are measured there ${LB.loc()}. Patients in districts should have kidney, thyroid and level checks before refills ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Patterns (EXTRIP)", html: `${tbl(["Pattern", "Note"], [["Acute", "Level high, brain later"],["Acute-on-chronic", "Most dangerous " + LB.exp()],["Chronic", "Neurotoxicity at modest levels"]])}` },

{ id: "patho", title: "Kinetics", html: `<p>Renally cleared; half-life 12–27 h, up to 58 h in elderly (review).</p>` },

{ id: "conflicts", title: "Where evidence differs", html: `<p>A 2020 cohort found EXTRIP would indicate more dialysis than given without outcome difference ${r(2)}.</p>` },

{ id: "presentation", title: "Features (Merck)", html: `<ul><li>Nausea, vomiting, diarrhoea, tremor, fasciculations, drowsiness, ataxia, seizures; polyuria (DI).</li></ul>` },

{ id: "ddx", title: "Triggers", html: `${tbl(["Trigger", "Note"], [["Dehydration, AKI", "EXTRIP"],["ACEi/ARB, thiazide, NSAID", "Interactions"],["Dose increase", "EXTRIP"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Lithium level", "Repeat 6-hourly " + LB.exp()],["Creatinine, Na, TSH", "Kidney, DI, thyroid"],["ECG", "Arrhythmia"]])}` },

{ id: "staging", title: "Lithium tool", html: `
<p>Choose pattern and enter level: the tool applies EXTRIP criteria (EXTRIP; Merck).</p>
<div class="calc" data-calc="lithtox"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Stop lithium; IV saline (Merck: hydration).</li><li>${dr("diazepam")} for seizures (Merck).</li><li>Haemodialysis per EXTRIP.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("diazepam"), "Seizures"],["Activated charcoal", "Does not bind lithium " + LB.exp()]])}` },

{ id: "populations", title: "Older adults", html: `<p>Longer half-life; lower dose ranges ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["On lithium + new enalapril, ataxic", "Stop both, fluids, level"],["Li 4.5, creatinine 200", "Dialysis"]])}` },

{ id: "complications", title: "Complications", html: `<p>Persistent cerebellar damage (SILENT), nephrogenic DI, CKD ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Psychiatry review before restarting; levels every 3 months ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Lithium toxicity", [F.s("Stop, saline"), F.a, F.d("EXTRIP criteria?"), F.a, F.b([["Yes", F.e("Dialysis")], ["No", F.e("Repeat level 6 h")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by 'normal' level", "Chronic toxicity", "Clinical"],["Adding NSAID", "Raises level", "Avoid"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Early signs?", "GI upset, tremor (Merck).")}
${qa("Intern/MO", "Dialysis if?", "Kidney impairment + Li > 4.0, reduced consciousness, seizures, dysrhythmia (EXTRIP).")}
${qa("Specialist", "Does charcoal help?", "No.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Symptoms and treatment of specific poisons (lithium salts).</li>
<li id="ref-2">Decker BS et al. Extracorporeal treatment for lithium poisoning: EXTRIP. Clin J Am Soc Nephrol 2015 (PMC4422246); Buckley (PMC7163377); Br J Clin Pharmacol 2020 — via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Features"],["EXTRIP", "<span class='warn'>Search summary</span>", "Criteria"],["Calculator", "<span class='pass'>Tested</span>", "lithtox"]], "qc")}` }
]
});
