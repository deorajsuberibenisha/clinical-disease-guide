/* Normal pressure hydrocephalus (idiopathic and secondary) — gait disturbance, cognitive impairment, urinary incontinence with
   ventriculomegaly (Evans index ≥ 0.3, DESH) and normal CSF pressure; tap test; shunt; a treatable cause of dementia and falls.
   NEW page (batch N-77, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Normal Pressure Hydrocephalus (Huang J; Full Review Feb 2025, updated Dec 2025): gait disturbance,
     urinary incontinence, dementia, enlarged ventricles, normal/slightly raised CSF pressure; defective CSF resorption; Swedish study
     0.2% at 70–79 y, 5.9% ≥ 80 y; secondary (SAH, meningitis, TBI) vs idiopathic; gait unsteady, magnetic; dementia late —
     executive/attention first, memory later; urinary incontinence common; triad nonspecific (vascular dementia mimics); imaging —
     ventricles disproportionate to atrophy, tight high convexity, enlarged Sylvian fissures; LP — normal opening pressure; remove
     30–50 mL as diagnostic trial; improvement may take hours; VP shunt for acceptable surgical risk; case series — gait, continence,
     function improve; cognition less.
   - Nakajima M, Yamada S, Miyajima M, et al. Guidelines for Management of Idiopathic Normal Pressure Hydrocephalus (Third Edition):
     Endorsed by the Japanese Society of NPH. Neurol Med Chir (Tokyo) 2021;61(2):63–97 (PMC7905302): DESH — Evans index ≥ 0.3 plus
     high-convexity/midline tightness and Sylvian enlargement (SINPHONI); possible iNPH — ≥ 1 triad symptom, not explained by other
     disease, no preceding cause of ventriculomegaly; probable — possible + CSF pressure ≤ 200 mmH2O and normal content + either DESH
     with gait disturbance or improvement after tap/drainage test; definite — improvement after shunt; iNPH grading scale (iNPHGS)
     gait/cognition/urinary each 0–4; gait disturbance 94–100%, cognitive 78–98%, urinary 60–92%; full triad ~60% (only 12.1% in a
     Japanese survey); apathy 70%; prevalence worldwide meta-analysis 175/100,000, 400/100,000 ≥ 80 y; tap test evaluated within 24 h
     and repeatedly up to a week; tap test sensitivity 58%, specificity 75%; callosal angle < 90° separates from Alzheimer (sens 97%,
     spec 88%); Japan 2012 — LP shunt 55.1%, VP 43.2%; serious adverse events 22% LP vs 15% VP (one comparison); VP complications 10%;
     subdural haematoma from over-drainage 5.5% VP vs 12.7% VA; programmable valves reduce over-drainage. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "normal-pressure-hydrocephalus",
title: "Normal pressure hydrocephalus (NPH)",
subtitle: "An older person with a shuffling 'magnetic' gait, urgency or wetting and slowing of thinking — big ventricles on CT; a lumbar tap that improves walking predicts benefit from a shunt",
age: "Older adults (usually > 60)", specs: ["neuro", "nsurg", "medicine", "rehab"],
keywords: ["normal pressure hydrocephalus", "NPH", "iNPH", "idiopathic normal pressure hydrocephalus", "magnetic gait", "wet wobbly wacky", "Hakim triad", "ventriculomegaly", "Evans index", "DESH", "tap test", "lumbar drain", "VP shunt", "LP shunt", "reversible dementia", "falls elderly gait apraxia"],
related: ["dementia-adult", "parkinsons-adult", "urinary-incontinence-adult", "hydrocephalus-child", "chronic-subdural-adult", "sah-adult", "older-people-health"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Triad</h4><p>Gait (94–100%), cognition (78–98%), urinary (60–92%); full triad in ~60% or fewer ${r(2)}.</p></div>
<div><h4>Imaging</h4><p>Evans index ≥ 0.3 + tight high convexity + wide Sylvian fissures (DESH) ${r(2)}.</p></div>
<div><h4>Test</h4><p>LP: normal pressure; remove 30–50 mL; reassess gait within 24 h and up to a week ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>VP or LP shunt — gait and continence improve most ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Consider NPH in any older person with falls and "Parkinson-like" walking who does not respond to levodopa ${P("parkinsons-adult", "Parkinson")} ${LB.loc()}. CT is available in regional hospitals; tap test and shunting at JDWNRH neurosurgery ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Prevalence", "175/100,000 overall; 400/100,000 ≥ 80 y (meta-analysis); 5.9% ≥ 80 in a Swedish study " + r(1) + " " + r(2)],
["Types", "Idiopathic vs secondary (SAH, meningitis, head injury) " + r(1)],
["Mechanism", "Impaired CSF absorption " + r(1)],
["Course", "Progressive; treatable " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Defective CSF resorption causes ventricular enlargement with normal or slightly raised pressure; periventricular fibres to the legs and bladder are stretched → gait and continence problems; frontal–subcortical circuits → apathy and executive slowing ${r(1)} ${r(2)} ${LB.exp("FIBRES")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Shunt type", "VP (Merck, West) vs LP shunt commoner in Japan " + r(1) + " " + r(2)],
["Tap test", "Supportive but sensitivity only 58% — negative test does not exclude " + r(2)],
["Evidence for shunt", "Case series, no randomised trials (Merck) " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gait: small steps, wide base, shuffling, feet "stuck" (magnetic), turning unstable ${r(1)} ${r(2)}.</li>
<li>Cognition: apathy (70%), slowing, poor attention; memory later ${r(1)} ${r(2)}.</li>
<li>Urinary urgency, frequency, then incontinence ${r(2)}.</li>
<li>Frontal release signs, bradykinesia in some ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Rest tremor, levodopa response", "Parkinson disease " + P("parkinsons-adult", "Parkinson")],
["Memory first, atrophy", "Alzheimer — callosal angle > 90° " + P("dementia-adult", "Dementia")],
["Step-wise decline, white-matter lesions", "Vascular dementia " + r(1)],
["Recent fall, anticoagulant", "Chronic subdural " + P("chronic-subdural-adult", "Subdural")],
["Spastic legs, sensory level", "Cervical myelopathy " + LB.exp("MYEL")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CT/MRI: Evans index, DESH, callosal angle ${r(2)}.</li>
<li>Timed walk / TUG before and after tap ${r(2)} ${LB.exp("TUG")}.</li>
<li>LP: opening pressure ≤ 200 mmH2O, normal CSF; tap 30–50 mL ${r(1)} ${r(2)}.</li>
<li>Cognitive screen (e.g., MMSE/MoCA) ${r(1)}.</li>
<li>Exclude B12, thyroid, syphilis per dementia work-up ${LB.exp("REV")}.</li>
</ul>
` },

{ id: "staging", title: "iNPH grading scale and diagnostic level", html: `<div class="calc" data-calc="inphgs"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Shunt (VP or LP, programmable valve) if fit and tap-positive or DESH with typical gait ${r(1)} ${r(2)}.</li>
<li>Physiotherapy, falls prevention, continence care ${LB.exp("REHAB")}.</li>
<li>Treat secondary cause; review anticoagulation before surgery ${LB.exp("ANTICOAG")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No effective drug therapy; acetazolamide not established ${LB.exp("ACZ")}. Manage urgency cautiously (anticholinergics worsen cognition) ${LB.exp("ANTICHOL")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Frail elderly:</b> weigh surgical risk; lumbar drain trial ${r(1)}.</li>
<li><b>Asymptomatic ventriculomegaly with DESH (AVIM):</b> 6–17% per year develop iNPH — monitor ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["78 y, falls, urgency, Evans 0.36, DESH", "Tap test → shunt " + r(2)],
["Tap negative but DESH typical", "Probable iNPH still; extended drainage or shunt discussion " + r(2)],
["Headache after shunt, new confusion", "CT — subdural from over-drainage " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Shunt: obstruction, infection, headache, subdural haematoma (VP ~5.5%) ${r(2)}.</li><li>Untreated: falls, immobility, dependence ${LB.exp("FALLS")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Gait and iNPHGS at 1, 3, 12 months after shunt; valve adjustment ${r(2)} ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Gait ± cognition ± urine, older adult", [F.s("CT/MRI"), F.a, F.d("Evans ≥ 0.3 / DESH?"), F.a, F.b([["No", F.s("Other causes")], ["Yes", F.s("LP tap 30–50 mL")]]), F.a, F.d("Improved / typical DESH?"), F.a, F.e("Shunt if fit")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelled Parkinson or 'old age'", "Missed treatable cause", "Image ventricles " + r(1)],
["Relying on full triad", "Only 12–60% have it", "Gait + imaging " + r(2)],
["Single early assessment after tap", "Missed delayed response", "Reassess up to a week " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic triad?", "Gait disturbance, cognitive impairment, urinary incontinence.")}
${qa("Intern/MO", "Evans index threshold?", "≥ 0.3.")}
${qa("Registrar", "What is DESH?", "Disproportionately enlarged subarachnoid-space hydrocephalus — tight high convexity with enlarged Sylvian fissures.")}
${qa("Specialist", "Which symptom improves least after shunt?", "Cognition.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Normal pressure hydrocephalus. Huang J. Feb 2025 (updated Dec 2025). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Nakajima M, Yamada S, Miyajima M, Ishii K, Kuriyama N, Kazui H, et al. Guidelines for management of idiopathic normal pressure hydrocephalus (third edition): endorsed by the Japanese Society of Normal Pressure Hydrocephalus. Neurol Med Chir (Tokyo) 2021;61(2):63–97. <a href="https://europepmc.org/article/PMC/PMC7905302" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck NPH", "<span class='pass'>Read</span>", "Dec 2025"],
["Japanese iNPH guideline 3rd ed", "<span class='pass'>Read</span>", "Criteria, iNPHGS, shunts"],
["Drug therapy, rehab, follow-up timing", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
