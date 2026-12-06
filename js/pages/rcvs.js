/* Reversible cerebral vasoconstriction syndrome (RCVS) — recurrent thunderclap headaches with diffuse segmental cerebral artery
   constriction that reverses within ~3 months; idiopathic or secondary (vasoactive substances, postpartum); complications —
   convexity SAH, ICH, PRES, seizures (early) and ischaemic stroke (later); nimodipine for headaches; avoid glucocorticoids.
   NEW page (batch N-81, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026 (full text, Europe PMC):
   - Chen SP, Wang SJ. Pathophysiology of reversible cerebral vasoconstriction syndrome. J Biomed Sci 2022;29(1):72 (PMC9489486):
     unifying term 2007 (Call–Fleming, postpartum angiopathy, migrainous vasospasm, drug-induced angiopathy); ~2% of headache-clinic
     patients in Taiwan; up to 13% of young stroke (< 45 y) in an Italian study; idiopathic mainly in Asia, secondary (vasoactive
     substances, postpartum) mainly in Europe/America; women ~40–55 y, men ~10 y younger; thunderclap headaches triggered by
     defecation, exertion, sex, urination, cough, bathing, emotion; BP surges in > 1/3; vasoconstriction may take 3 months to
     resolve; ~1/3 have seizure, transient deficits, ischaemic stroke, convexity SAH/ICH or PRES; severe constriction → PRES/stroke
     risk; female, migraine, hypertension, cocaine → haemorrhage; haemorrhage/oedema in first 2 weeks, ischaemia later; calcium
     channel blockers, particularly nimodipine, may abort headaches; recurrence risk long-term; sympathetic overactivity, BBB
     breakdown, endothelial dysfunction; overlap with PRES and eclampsia.
   - Pilato F, Distefano M, Calandrelli R. Posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction
     syndrome: clinical and radiological considerations. Front Neurol 2020;11:34 (PMC7033494): severe thunderclap headache; CSF
     normal or near normal; DSA useful in RCVS; asymmetric lesions; over 90% excellent outcome; good prognosis 78–90%, mortality 1–5%
     mainly postpartum/pregnancy; glucocorticoids, intra-arterial vasodilators and baseline infarction associated with poor outcome;
     delayed worsening in first weeks from infarcts/haemorrhage; postpartum RCVS may be fulminant; misdiagnosis as CNS vasculitis
     leads to unnecessary invasive tests and immunosuppression; vessel wall enhancement for vasculitis vs RCVS debated. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "rcvs",
title: "Reversible cerebral vasoconstriction syndrome (RCVS)",
subtitle: "Repeated 'worst-ever' thunderclap headaches over days, set off by straining, sex, coughing or bathing, often postpartum or after vasoactive drugs — exclude aneurysm, then avoid steroids and watch for bleeding and stroke",
age: "Women 40–55 y (men ~10 y younger); postpartum", specs: ["neuro", "emerg", "obg"],
keywords: ["RCVS", "reversible cerebral vasoconstriction syndrome", "Call-Fleming syndrome", "thunderclap headache recurrent", "postpartum angiopathy", "convexity subarachnoid haemorrhage", "sexual headache", "exertional thunderclap", "segmental vasoconstriction", "string of beads", "nimodipine headache", "drug-induced cerebral angiopathy"],
related: ["sah-adult", "pres", "headache-adult", "stroke-adult", "preeclampsia-preg", "cerebral-venous-thrombosis", "cerebral-avm"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2022",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Hallmark</h4><p>Recurrent thunderclap headaches + segmental arterial constriction ${r(1)}.</p></div>
<div><h4>Triggers</h4><p>Straining, sex, cough, bathing, emotion; postpartum; vasoactive substances ${r(1)}.</p></div>
<div><h4>Complications</h4><p>~1/3: cSAH, ICH, PRES, seizure (early); stroke (later) ${r(1)}.</p></div>
<div><h4>Avoid</h4><p>Glucocorticoids — linked to poor outcome ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any thunderclap headache needs CT at JDWNRH to exclude aneurysmal SAH first ${P("sah-adult", "SAH")} ${LB.loc()}. Postpartum thunderclap headache with high BP — think eclampsia, PRES and RCVS together ${r(2)} ${P("preeclampsia-preg", "Pre-eclampsia")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency", "~2% of headache-clinic patients (Taiwan); up to 13% of stroke < 45 y (Italy) " + r(1)],
["Course", "Constriction resolves within ~3 months " + r(1)],
["Outcome", "> 90% excellent; mortality 1–5%, mainly postpartum " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Disturbed cerebral vascular tone — sympathetic overactivity, endothelial dysfunction, blood–brain barrier breakdown; overlaps with PRES and eclampsia ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Calcium channel blockers", "Nimodipine may abort headaches; no RCT " + r(1)],
["Vessel wall MRI", "Vasculitis vs RCVS — debated " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Multiple thunderclap headaches over days–weeks ${r(1)}.</li>
<li>BP surges with attacks (&gt; 1/3) ${r(1)}.</li>
<li>Seizures, focal deficits, visual loss with complications ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Aneurysmal SAH", "Basal blood, aneurysm " + P("sah-adult", "SAH")],
["Primary CNS vasculitis", "Gradual headache, abnormal CSF " + r(2) + " " + LB.exp("PACNS")],
["CVT", P("cerebral-venous-thrombosis", "CVT")],
["PRES", P("pres", "PRES") + " (may coexist)"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CT ± LP to exclude aneurysmal SAH ${LB.exp("LP")}.</li>
<li>MRI (FLAIR, DWI, SWI) and CTA/MRA; DSA if unclear ${r(2)}.</li>
<li>Early angiogram may be normal — repeat ${LB.exp("REPEAT")}.</li>
<li>CSF normal or near-normal ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "RCVS fit and risk check", html: `<div class="calc" data-calc="rcvscheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop vasoactive triggers; avoid straining ${r(1)} ${LB.exp("TRIG")}.</li>
<li>Nimodipine may abort headaches ${r(1)} ${LB.exp("DOSE")}.</li>
<li>Avoid glucocorticoids and intra-arterial vasodilators ${r(2)}.</li>
<li>Analgesia, BP control, seizure treatment ${LB.exp("SUPP")}.</li>
<li>Monitor first weeks for haemorrhage then ischaemia ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Nimodipine", "Headache abortion " + r(1)],
[dr("levetiracetam"), "Seizures " + LB.exp("ASM")],
[dr("prednisolone"), "Avoid — worse outcome " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Postpartum:</b> may be fulminant ${r(2)}.</li>
<li><b>Migraine, hypertension, cocaine:</b> haemorrhage risk ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Third thunderclap in a week, CT normal", "CTA/MRA — RCVS " + r(1)],
["Labelled vasculitis, normal CSF", "Reconsider RCVS before immunosuppression " + r(2)],
["Day 10 new hemiparesis", "Delayed ischaemia — MRI " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>cSAH, ICH, PRES, seizures (first 2 weeks); ischaemic stroke (later); recurrence ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat vascular imaging to confirm reversal by ~3 months ${r(1)} ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Thunderclap headache", [F.s("CT ± LP: exclude aneurysm"), F.a, F.d("Recurrent + segmental constriction?"), F.a, F.b([["Yes", F.s("RCVS: stop triggers, nimodipine")], ["No", F.s("Other cause")]]), F.a, F.e("No steroids; reimage at 3 months")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids for 'vasculitis'", "Worse outcome", "Think RCVS " + r(2)],
["Stopping at normal CT", "Missed RCVS", "Vessel imaging " + r(2)],
["Discharging early", "Delayed stroke", "Watch first weeks " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hallmark?", "Recurrent thunderclap headaches.")}
${qa("Intern/MO", "Common secondary causes?", "Vasoactive substances, postpartum.")}
${qa("Registrar", "Drug to avoid?", "Glucocorticoids.")}
${qa("Specialist", "Time to reversal?", "Up to ~3 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chen SP, Wang SJ. Pathophysiology of reversible cerebral vasoconstriction syndrome. J Biomed Sci 2022;29(1):72. <a href="https://europepmc.org/article/PMC/PMC9489486" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Pilato F, Distefano M, Calandrelli R. Posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction syndrome: clinical and radiological considerations. Front Neurol 2020;11:34. <a href="https://europepmc.org/article/PMC/PMC7033494" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Chen 2022", "<span class='pass'>Read</span>", "Clinical, pathophysiology"],
["Pilato 2020", "<span class='pass'>Read</span>", "Imaging, prognosis"],
["Specific trigger drugs, nimodipine dose, LP, follow-up", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
