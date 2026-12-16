/* Headache in pregnancy and postpartum — NEW (batch N-123, 16 Dec 2026).
   Related: headache-adult, preeclampsia-preg, cerebral-venous-thrombosis, sah-adult, idiopathic-intracranial-hypertension, pituitary-disorders, post-dural-puncture-headache.
   Sources (search summaries, PMC reviews — PMC10563971, PMC10069269, Frontiers Neurol 2023, Toronto obstetric teaching slides): primary
   headaches usually improve in pregnancy; secondary causes more likely — cerebral venous thrombosis (headache in 80–90%; 1 in 2,500–10,000
   pregnancies), PRES/pre-eclampsia (visual symptoms mimic aura), post-dural puncture headache, stroke, pituitary apoplexy; red flags —
   thunderclap, raised BP, neurological/systemic signs, sudden onset, positional, no prior headache; severe headache not explained by
   pre-eclampsia → non-contrast CT; migraine is a risk factor for pre-eclampsia and stroke; non-drug management first; CVT — therapeutic LMWH.
   Drug choices marked expert. No image used. */
registerPage({
id: "headache-pregnancy",
title: "Headache in pregnancy and after birth",
subtitle: "Most headaches in pregnancy are migraine or tension headaches, which usually improve. But a new or severe headache — especially after 20 weeks or after delivery — may be pre-eclampsia, a clot in the brain's veins, bleeding, or a leak after a spinal. Always check the blood pressure.",
age: "Pregnant and postpartum women", specs: ["obg", "neuro"],
keywords: ["headache in pregnancy", "postpartum headache", "migraine in pregnancy", "pre-eclampsia headache", "cerebral venous thrombosis pregnancy", "PRES", "thunderclap headache pregnancy"],
related: ["headache-adult", "preeclampsia-preg", "cerebral-venous-thrombosis", "sah-adult", "idiopathic-intracranial-hypertension", "pituitary-disorders", "post-dural-puncture-headache"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Primary headaches usually improve in pregnancy; secondary causes — <b>pre-eclampsia/PRES, cerebral venous thrombosis, post-dural puncture headache, stroke, apoplexy</b> — become more likely (reviews).${r(1)} Red flags: thunderclap, high BP, neurological signs, positional, new headache (reviews).${r(1)}</p>
<div class="glance">
<div><h4>First</h4><p>Check BP.</p></div>
<div><h4>Thunderclap</h4><p>CT.</p></div>
<div><h4>Postpartum</h4><p>CVT, PDPH.</p></div>
<div><h4>Migraine</h4><p>Paracetamol.</p></div>
<div><h4>Avoid</h4><p>NSAIDs late.</p></div>
<div><h4>Imaging</h4><p>Safe if needed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Headache with high BP is a leading warning sign of eclampsia — ANC and BHU staff should check BP and urine protein for every pregnant woman with headache ${LB.loc()}. CT is available at regional referral hospitals; MRI at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `${tbl(["Type", "Examples"], [
["Primary", "Migraine, tension-type"],["Hypertensive", "Pre-eclampsia, PRES"],["Vascular", "CVT, SAH, RCVS, stroke"],["Other", "PDPH, IIH, apoplexy, meningitis"]])}<p>(reviews)</p>` },

{ id: "patho", title: "Why", html: `<p>Oestrogen stabilisation helps migraine; hypercoagulability raises CVT; endothelial dysfunction causes PRES (reviews; mechanism expert).</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["Triptans", "Avoid", "Sumatriptan acceptable if needed", "Specialist; paracetamol first " + LB.exp()]])}` },

{ id: "presentation", title: "History", html: `<ul><li>Onset, severity, previous headache, visual symptoms, epigastric pain, posture, neuraxial anaesthesia, fever (reviews).</li></ul>` },

{ id: "ddx", title: "Red flags (reviews)", html: `${tbl(["Flag", "Think"], [
["High BP after 20 weeks", "Pre-eclampsia"],["Thunderclap", "SAH, RCVS, apoplexy"],["Seizure, focal signs", "CVT, eclampsia, stroke"],["Positional after spinal", "PDPH"],["Fever, neck stiffness", "Meningitis"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["BP, urine protein, platelets, LFT", "All after 20 weeks"],["Non-contrast CT", "Severe not explained by pre-eclampsia (Toronto)"],["MRI/MRV", "CVT " + LB.exp()]])}` },

{ id: "staging", title: "Headache-pregnancy tool", html: `
<p>Enter weeks and BP and tick features: the tool flags dangerous causes (reviews).</p>
<div class="calc" data-calc="hapreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>Primary: non-drug first (reviews); ${dr("paracetamol")}; ${dr("metoclopramide")} for nausea ${LB.exp()}.</li>
<li>Pre-eclampsia: ${dr("labetalol")}/${dr("nifedipine")}, ${dr("magnesium_sulfate")} (see preeclampsia-preg).</li>
<li>CVT: therapeutic ${dr("enoxaparin")} (reviews).</li>
<li>Migraine prophylaxis if frequent: ${dr("propranolol")} ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [
[dr("paracetamol"), "First line"],[dr("ibuprofen"), "Avoid after 20 weeks " + LB.exp()],["Ergotamine", "Avoid " + LB.exp()]])}` },

{ id: "populations", title: "Postpartum", html: `<p>CVT, PDPH, postpartum pre-eclampsia, RCVS peak in the first weeks (reviews).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["Day 6 postpartum, severe headache, seizure", "CVT or eclampsia — BP, imaging"],["Known migraine, typical, normal BP", "Paracetamol"],["Headache 34 weeks, BP 160/110", "Severe pre-eclampsia"]])}` },

{ id: "complications", title: "Complications", html: `<p>Eclampsia, stroke, death if missed ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>BP check at every visit; migraine history raises pre-eclampsia risk (reviews).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Headache in pregnancy", [F.s("Check BP"), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.e("Work-up, imaging")], ["No", F.e("Primary headache care")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling visual aura 'migraine'", "Missed PRES", "BP"],["Withholding CT", "Missed bleed", "Image if needed"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First check in a pregnant woman with headache?", "Blood pressure.")}
${qa("Intern/MO", "Commonest first symptom of CVT?", "Headache, 80–90% (reviews).")}
${qa("Specialist", "Postural headache after spinal?", "PDPH.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Reviews of headache in pregnancy (PMC10563971; PMC10069269; Frontiers in Neurology 2023;14:1239078; University of Toronto obstetric teaching) via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Red flags, causes"],["Drug choices", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hapreg"]], "qc")}` }
]
});
