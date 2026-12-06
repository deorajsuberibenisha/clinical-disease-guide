/* Posterior reversible encephalopathy syndrome (PRES) — encephalopathy, seizures, visual disturbance, headache with bilateral
   parieto-occipital vasogenic oedema; triggers — BP surges, pre-eclampsia/eclampsia, renal failure, chemotherapy/immunosuppressants
   (calcineurin inhibitors), autoimmune disease, sepsis, transplant; treat trigger, lower BP gradually (≤ 20–25% first hours, MAP
   105–125), magnesium in pregnancy, short antiseizure course; not always reversible.
   NEW page (batch N-80, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Hinduja A. Posterior reversible encephalopathy syndrome: clinical features and outcome. Front Neurol 2020;11:71 (PMC7034490):
     headache, reduced consciousness, seizures, visual change, nausea/vomiting, focal deficits; bilateral parieto-occipital cortical/
     subcortical vasogenic oedema, other regions less; triggers — BP fluctuation, pre-eclampsia/eclampsia, renal failure, cytotoxic
     drugs, autoimmune disease, infection/sepsis, transplant (7–25% after bone marrow transplant); female predominance; vasogenic,
     cytotoxic and immunogenic theories; may occur with normal or low BP; encephalopathy 28–94%; seizures 74–87% (GTC 54–64%, focal
     3–28%, status 3–17%), within first 24–48 h, epilepsy rare later; visual — reduced acuity, diplopia, field loss, cortical
     blindness, hallucinations; rare spinal cord; patterns — parieto-occipital, holohemispheric watershed, superior frontal sulcus,
     central (brainstem) variant; atypical — unilateral, restricted diffusion, haemorrhage (10–30%), enhancement; ~70% need ICU; poor
     outcome — corpus callosum, extensive oedema, haemorrhage, SAH, restricted diffusion, raised CRP, non-convulsive seizures; recurrence
     with recurrent triggers; management — remove trigger (stop chemo/immunosuppressant), lower BP gradually ≤ 20–25% in first hours,
     MAP 105–125 mmHg; magnesium sulfate in pregnancy; antiseizure drugs can be tapered quickly after resolution.
   - Pilato F, Distefano M, Calandrelli R. Posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction
     syndrome: clinical and radiological considerations. Front Neurol 2020;11:34 (PMC7033494): PRES and RCVS overlap (thunderclap
     headache, postpartum, vasoactive drugs); imaging and outcome comparisons. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pres",
title: "Posterior reversible encephalopathy syndrome (PRES)",
subtitle: "Seizures, confusion and blurred or lost vision in a patient with very high or swinging BP, eclampsia, kidney failure or on chemotherapy/tacrolimus — MRI shows posterior swelling; treat the trigger and lower BP gently",
age: "Adults and children; women > men", specs: ["neuro", "emerg", "obg", "neph"],
keywords: ["PRES", "posterior reversible encephalopathy syndrome", "reversible posterior leukoencephalopathy", "hypertensive encephalopathy", "eclampsia seizure MRI", "cortical blindness hypertension", "tacrolimus neurotoxicity", "cyclosporine seizure", "calcineurin inhibitor PRES", "chemotherapy encephalopathy", "vasogenic oedema occipital", "parieto-occipital"],
related: ["preeclampsia-preg", "cerebral-venous-thrombosis", "ckd-electrolytes", "sle-adult", "sepsis-adult", "epilepsy-adult", "delirium-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2020",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Features</h4><p>Encephalopathy, seizures (74–87%), visual loss, headache ${r(1)}.</p></div>
<div><h4>Triggers</h4><p>BP surges, eclampsia, renal failure, chemo/immunosuppressants, autoimmune, sepsis ${r(1)}.</p></div>
<div><h4>BP</h4><p>Lower ≤ 20–25% in first hours; MAP 105–125 ${r(1)}.</p></div>
<div><h4>Not always benign</h4><p>Haemorrhage 10–30%; ~70% need ICU ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Eclampsia is the commonest trigger in Bhutanese practice — give magnesium sulfate and control BP per the obstetric protocol ${r(1)} ${P("preeclampsia-preg", "Pre-eclampsia")} ${LB.loc()}. MRI is at JDWNRH; CT may be normal or show posterior hypodensity ${LB.exp("CT")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Imaging", "Bilateral parieto-occipital vasogenic oedema; also watershed, frontal, brainstem patterns " + r(1)],
["Course", "Usually reversible if trigger treated; permanent damage and death occur " + r(1)],
["Overlap", "RCVS — thunderclap headache, postpartum, vasoactive drugs " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Rapid BP rise exceeds autoregulation (posterior circulation has less sympathetic protection) → hyperperfusion and blood–brain barrier leak; endothelial toxicity (drugs, sepsis, autoimmunity) explains PRES at normal BP ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antiseizure duration", "Short; taper after resolution " + r(1)],
["Reversibility", "Often but not always — myth of benignity " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Confusion/drowsiness (28–94%) ${r(1)}.</li>
<li>Seizures in first 24–48 h; status 3–17% ${r(1)}.</li>
<li>Blurred vision, field loss, cortical blindness, visual hallucinations ${r(1)}.</li>
<li>Headache, vomiting, focal deficits ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Cerebral venous thrombosis", "Venogram " + P("cerebral-venous-thrombosis", "CVT")],
["Posterior circulation stroke", "Restricted diffusion, arterial territory " + r(1)],
["Encephalitis", "CSF, fever " + P("autoimmune-encephalitis", "AE")],
["Hepatic/metabolic encephalopathy", "History, labs " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI with FLAIR, DWI, SWI ${r(1)}.</li>
<li>BP trend, renal function, urine protein, drug levels (tacrolimus) ${r(1)} ${LB.exp("LEVELS")}.</li>
<li>EEG if drowsy — exclude non-convulsive status ${r(1)}.</li>
<li>CRP (high linked to mortality) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "PRES BP target and action check", html: `<div class="calc" data-calc="prescheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Remove trigger: stop/reduce chemotherapy or calcineurin inhibitor ${r(1)}.</li>
<li>Lower BP gradually (≤ 20–25% in first hours; MAP 105–125) with IV ${dr("labetalol")} ${r(1)} ${LB.exp("AGENT")}.</li>
<li>Pregnancy: magnesium sulfate; delivery per obstetrics ${r(1)}.</li>
<li>Seizures: ${dr("levetiracetam")} or other; taper after resolution ${r(1)} ${LB.exp("ASM")}.</li>
<li>ICU for encephalopathy/status ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("labetalol"), "BP " + LB.exp("AGENT")],
["Magnesium sulfate", "Eclampsia " + r(1)],
[dr("levetiracetam"), "Seizures " + LB.exp("ASM")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy/postpartum:</b> eclampsia — magnesium ${r(1)}.</li>
<li><b>Transplant/chemo:</b> 7–25% after bone marrow transplant ${r(1)}.</li>
<li><b>Children:</b> kidney disease, chemotherapy ${LB.exp("PAED")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["BP 220/130, seizure, can't see", "PRES — lower MAP 20–25% over hours " + r(1)],
["Renal transplant on tacrolimus, normal BP, seizure", "PRES possible — level, reduce/switch " + r(1)],
["Postpartum thunderclap headache + PRES", "Think RCVS overlap " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Haemorrhage, infarction, status epilepticus, death; recurrence with recurrent triggers ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat MRI to confirm resolution; long-term epilepsy rare ${r(1)} ${LB.exp("MRI")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Seizure/encephalopathy + trigger", [F.s("MRI FLAIR/DWI"), F.a, F.d("Posterior vasogenic oedema?"), F.a, F.b([["Yes", F.s("Remove trigger, lower BP")], ["No", F.s("Other cause")]]), F.a, F.e("Short ASM; repeat MRI")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normalising BP fast", "Ischaemia", "≤ 20–25% first hours " + r(1)],
["Missing tacrolimus cause", "Recurs", "Drug review " + r(1)],
["Assuming benign", "Haemorrhage/death", "ICU, monitor " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest MRI area?", "Parieto-occipital.")}
${qa("Intern/MO", "Pregnancy drug?", "Magnesium sulfate.")}
${qa("Registrar", "BP reduction target?", "≤ 20–25% in first hours; MAP 105–125.")}
${qa("Specialist", "Poor-outcome imaging?", "Corpus callosum, extensive oedema, haemorrhage, restricted diffusion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hinduja A. Posterior reversible encephalopathy syndrome: clinical features and outcome. Front Neurol 2020;11:71. <a href="https://europepmc.org/article/PMC/PMC7034490" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Pilato F, Distefano M, Calandrelli R. Posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction syndrome: clinical and radiological considerations. Front Neurol 2020;11:34. <a href="https://europepmc.org/article/PMC/PMC7033494" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Hinduja 2020", "<span class='pass'>Read</span>", "Clinical, BP target"],
["Pilato 2020", "<span class='pass'>Read</span>", "PRES/RCVS overlap"],
["Merck", "<span class='warn'>No page</span>", ""],
["BP agent, ASM, paediatric, CT", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
