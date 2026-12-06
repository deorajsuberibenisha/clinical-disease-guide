/* Cerebral venous thrombosis (CVT, cerebral venous sinus thrombosis) in adults — young women (pregnancy, puerperium, oral
   contraceptives), infection, thrombophilia; headache, seizures, papilloedema, focal deficits, venous haemorrhagic infarction; CT/CTV,
   MRI/MRV; anticoagulation with LMWH even with haemorrhage; warfarin or dabigatran 3–12 months; decompressive surgery for malignant CVT.
   NEW page (batch N-79, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Luo Y, Tian X, Wang X. Diagnosis and treatment of cerebral venous thrombosis: a review. Front Aging Neurosci 2018;10:2
     (PMC5797620): focal oedema, venous infarction, seizures, intracranial hypertension; young adults, women of childbearing age,
     children; incidence up to ~13 per million/year; perinatal ~11.6 per 100,000 deliveries; children ~0.67 per 100,000/year; OCP
     share rising; headache in 80–90% (mostly acute–subacute, persistent; unilateral ~65%); seizure predictors — GCS < 8, focal
     lesion, haemorrhagic infarction, frontal, superior sagittal sinus, high D-dimer; mortality in large series ~4%; death mostly from
     oedema/herniation; LMWH or UFH acute (LMWH lower in-hospital mortality, better 6-month function, less new ICH in studies); then
     oral anticoagulants usually 3–12 months; endovascular thrombolysis/thrombectomy for deterioration despite anticoagulation;
     decompressive surgery in malignant CVT (non-operated with herniation died); headache after LP can be CVT.
   - Ranjan R, Ken-Dror G, Sharma P. Pathophysiology, diagnosis and management of cerebral venous thrombosis: a comprehensive review.
     Medicine (Baltimore) 2023;102(48):e36366 (PMC10695550): 0.5–1% of strokes; F:M 3:1 in young adults; risk factors — pregnancy/
     puerperium, OCP, LP, COVID-19 vaccine (< 1%), thrombophilia, infection, cancer; headache 70–90%, seizure 30–40%, papilloedema
     30–60%, focal deficit 30–50%, aphasia 15–20%, reduced consciousness 15–25%, coma 5–15%; CT + CTV sensitivity 95%, specificity 91%;
     empty delta sign; MRV with susceptibility imaging most sensitive; DSA if unclear or for intervention; AHA 2011 — UFH/LMWH then
     warfarin; ESO 2017 — LMWH (not if HIT/VITT), decompressive craniectomy, anticonvulsants for seizures; lifelong anticoagulation
     considered for APS/severe thrombophilia; RE-SPECT CVT dabigatran vs warfarin — recurrence ~1%, bleeding ~3%, recanalisation
     60–67%; rivaroxaban in children (EINSTEIN-Jr) favourable; apixaban encouraging. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cerebral-venous-thrombosis",
title: "Cerebral venous thrombosis (adult)",
subtitle: "A young woman on the pill, pregnant or just delivered, with a worsening headache, seizures or blurred vision — ask for a venogram, and anticoagulate even if the scan shows bleeding",
age: "Young adults, mostly women 20–50; children see stroke page", specs: ["neuro", "emerg", "obg", "medicine"],
keywords: ["cerebral venous thrombosis", "CVT", "cerebral venous sinus thrombosis", "CVST", "dural sinus thrombosis", "superior sagittal sinus thrombosis", "transverse sinus thrombosis", "empty delta sign", "postpartum headache seizure", "oral contraceptive headache", "venous infarct", "papilloedema headache", "CT venogram", "MR venogram", "heparin CVT", "dabigatran CVT"],
related: ["idiopathic-intracranial-hypertension", "stroke-adult", "stroke-child", "headache-adult", "vte-adult", "contraception-adult", "preeclampsia-preg", "sah-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2023",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Who</h4><p>Young women (3:1): pregnancy, puerperium, OCP; infection, thrombophilia ${r(2)}.</p></div>
<div><h4>Features</h4><p>Headache 70–90%, seizures 30–40%, papilloedema 30–60%, focal deficits ${r(2)}.</p></div>
<div><h4>Scan</h4><p>CT + CT venogram (95%/91%) or MRI + MRV ${r(2)}.</p></div>
<div><h4>Treat</h4><p>LMWH now — even with haemorrhagic infarct; then oral anticoagulant 3–12 months ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT venography is available at JDWNRH and some regional hospitals ${LB.loc()}. Start ${dr("enoxaparin")} once confirmed; ${dr("warfarin")} is the realistic long-term drug where INR monitoring exists ${LB.loc()}. Postpartum headache with seizure — think CVT as well as eclampsia ${P("preeclampsia-preg", "Pre-eclampsia")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency", "0.5–1% of strokes; up to ~13 per million/year " + r(1) + " " + r(2)],
["Perinatal", "~11.6 per 100,000 deliveries " + r(1)],
["Mortality", "~4% in large series; mainly cerebral oedema/herniation " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Sinus thrombosis blocks CSF absorption (raised ICP, papilloedema) and cortical vein thrombosis causes venous congestion → oedema, haemorrhagic infarction and seizures ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Heparin type", "LMWH preferred (ESO) over UFH; UFH if surgery may be needed " + r(1) + " " + r(2)],
["Oral agent", "Warfarin (AHA 2011); dabigatran equal in RE-SPECT CVT " + r(2)],
["Duration", "3–12 months; lifelong for APS/severe thrombophilia " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Persistent, worsening headache; may be thunderclap or post-LP ${r(1)}.</li>
<li>Seizures, focal weakness, aphasia (left transverse sinus) ${r(2)}.</li>
<li>Blurred vision, papilloedema, drowsiness, coma ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["IIH", "Normal venogram " + P("idiopathic-intracranial-hypertension", "IIH")],
["SAH", "Thunderclap, blood in cisterns " + P("sah-adult", "SAH")],
["Eclampsia / PRES", "BP, proteinuria " + P("preeclampsia-preg", "Pre-eclampsia")],
["Arterial stroke", "Arterial territory " + P("stroke-adult", "Stroke")],
["Meningitis/abscess", "Fever, CSF " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CT (hyperdense sinus/cord sign) + CT venogram (empty delta) ${r(1)} ${r(2)}.</li>
<li>MRI + MRV with susceptibility sequences — most sensitive ${r(2)}.</li>
<li>FBC/platelets (VITT, HIT), coagulation; thrombophilia later ${r(2)} ${LB.exp("THROMBO")}.</li>
<li>Look for infection (ear, sinus), cancer, pregnancy ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "CVT risk and treatment check", html: `<div class="calc" data-calc="cvtcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("enoxaparin")} (or ${dr("heparin_ufh")}) at full dose, including with haemorrhagic infarct ${r(1)} ${r(2)}.</li>
<li>Then ${dr("warfarin")} or ${dr("dabigatran")} for 3–12 months ${r(1)} ${r(2)}.</li>
<li>Seizures: ${dr("levetiracetam")} ${r(2)} ${LB.exp("ASM")}.</li>
<li>Deterioration despite anticoagulation: endovascular therapy; herniation — decompressive craniectomy ${r(1)} ${r(2)}.</li>
<li>Stop oestrogen contraception ${LB.exp("OCP")} ${P("contraception-adult", "Contraception")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("enoxaparin"), "Acute " + r(2)],
[dr("warfarin"), "3–12 months " + r(2)],
[dr("dabigatran"), "Alternative to warfarin " + r(2)],
[dr("acetazolamide"), "Raised ICP/vision (AHA 2011) " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> LMWH throughout; avoid warfarin/DOAC ${LB.exp("PREG")}.</li>
<li><b>After COVID vaccine with low platelets:</b> VITT — no heparin ${r(2)}.</li>
<li><b>Children:</b> ${P("stroke-child", "Stroke in children")}; rivaroxaban studied ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 7 postpartum, headache then seizure, BP normal", "CT venogram — CVT " + r(2)],
["Haemorrhagic venous infarct on CT", "Still anticoagulate " + r(1) + " " + r(2)],
["Worsening on heparin, dilated pupil", "Neurosurgery — decompression " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Herniation, status epilepticus, visual loss, recurrence, dependency ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat venography 3–6 months; review contraception, thrombophilia ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Headache + seizure/papilloedema in young woman", [F.s("CT + CTV / MRV"), F.a, F.d("CVT?"), F.a, F.b([["Yes", F.s("LMWH now")], ["No", F.s("Other cause")]]), F.a, F.e("Warfarin/dabigatran 3–12 months")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Withholding heparin due to bleed", "Clot extends", "Anticoagulate " + r(2)],
["Plain CT only", "Misses CVT", "Ask for venogram " + r(2)],
["Calling postpartum headache 'post-spinal'", "Missed CVT", "Persistent → image " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest symptom?", "Headache.")}
${qa("Intern/MO", "Sign on contrast CT?", "Empty delta sign.")}
${qa("Registrar", "Anticoagulate with haemorrhagic infarct?", "Yes — LMWH.")}
${qa("Specialist", "RE-SPECT CVT result?", "Dabigatran ≈ warfarin; recurrence ~1%, bleeding ~3%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Luo Y, Tian X, Wang X. Diagnosis and treatment of cerebral venous thrombosis: a review. Front Aging Neurosci 2018;10:2. <a href="https://europepmc.org/article/PMC/PMC5797620" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Ranjan R, Ken-Dror G, Sharma P. Pathophysiology, diagnosis and management of cerebral venous thrombosis: a comprehensive review. Medicine (Baltimore) 2023;102(48):e36366. <a href="https://europepmc.org/article/PMC/PMC10695550" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Luo 2018 review", "<span class='pass'>Read</span>", "Clinical, heparin"],
["Ranjan 2023 review", "<span class='pass'>Read</span>", "Imaging, DOAC, guidelines"],
["Merck", "<span class='warn'>No page</span>", "Not available"],
["Pregnancy drug, OCP, follow-up imaging, ASM", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
