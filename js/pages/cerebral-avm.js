/* Brain arteriovenous malformation (AVM) — tangle of arteries draining directly into veins; presents in young adults with
   intracerebral haemorrhage, seizures or headache, or incidentally; annual rupture ~2–4%, higher after a bleed; DSA gold standard;
   Spetzler-Martin grade (size, eloquence, deep venous drainage) and supplementary Lawton-Young (age, unruptured, diffuse nidus);
   options — conservative, microsurgery, radiosurgery, embolisation.
   NEW page (batch N-80, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Cerebral arteriovenous malformations (Alexandrov AV, Krishnaiah B; Jun 2025): frontal-parietal,
     frontal, lateral cerebellum, occipital; dural AVMs; young adults; haemorrhage (usually intraparenchymal, also SAH/IVH),
     focal seizures that often generalise, headache, cranial bruit; CT/MRI/CTA/MRA; DSA gold standard; goal — prevent
     haemorrhagic stroke; conservative if low bleed risk or high treatment risk; microsurgery, radiosurgery, embolisation or
     multimodal; ruptured AVMs usually treated (cites AHA/ASA 2017 statement).
   - Ajiboye N, Chalouhi N, Starke RM, Zanaty M, Bell R. Cerebral arteriovenous malformations: evaluation and management.
     ScientificWorldJournal 2014;2014:649036 (PMC4216697): annual haemorrhage 2–4% unruptured; 38–71% present with haemorrhage;
     after a bleed risk 32.9% first year then 11.3%/year (Brown), Toronto 9.65% first year, 3.67% after 5 years; seizures 18–40%,
     respond to antiepileptics; seizure presentation doesn't raise rupture risk; ARUBA — first RCT, criticised design/short
     follow-up; surveillance MRI annually/biennially; manage hypertension, headache, seizures; Spetzler-Martin eloquent sites —
     sensorimotor, language, visual cortex, hypothalamus, thalamus, internal capsule, brainstem, cerebellar peduncles, deep
     cerebellar nuclei; microsurgery gold standard for cure; radiosurgery obliteration over 2–3 years, AVM < 3.5 cm ideal,
     bleeding risk persists until obliteration; partial embolisation doesn't remove risk; pre-op embolisation complications ~6.5%.
   - Hafez A, Koroknay-Pál P, Oulasvirta E, et al. The application of the novel grading scale (Lawton-Young) to predict the outcome
     of brain AVM. Neurosurgery 2019;84(2):529–536 (PMC6331307): SM size small 0–3 cm, medium 3–6, large > 6; deep venous drainage;
     eloquence; 5 grades; supplemented SM adds age, haemorrhage history, nidus diffuseness; older age, unruptured and diffuse nidus
     → worse surgical outcome; age bands < 20, 20–40, > 40.
   - Grüter BE, Sun W, Fierstra J, Regli L, Germans MR. Systematic review of brain AVM grading systems evaluating microsurgical
     treatment recommendation. Neurosurg Rev 2021;44(5):2571–2582 (PMC8490254): annual rupture ~2.3%, ICH mortality ~10%, morbidity
     30–50%; Spetzler-Ponce A/B/C (verified in 1476 patients); example — 21 mm nidus = 1 size point; age > 40 = 3 supplementary
     points; recommend (supplemented) Spetzler-Ponce for supratentorial, AVICH for ruptured, Nisson for posterior fossa; posterior
     fossa AVMs 5-year rupture up to 12%.
   - China M, Vastani A, Hill CS, et al. Gamma Knife radiosurgery for cerebral AVMs: a systematic review and meta-analysis.
     Neurosurg Rev 2022;45(3):1987–2004 (PMC9160151): annual rupture 2–4%; annual haemorrhage < 1% (unruptured superficial) up to
     33% (ruptured, deep); post-GKRS ICH 6.1%, permanent symptomatic radiation change 2.1%, transient 5.2%, case fatality 2.3%;
     obliteration 56.7% angiography-confirmed, 67.8% angiography-or-MRI; median time to obliteration 35.4 months. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cerebral-avm",
title: "Brain arteriovenous malformation (AVM)",
subtitle: "A young adult with a lobar brain bleed, a first seizure or an incidental tangle on MRI — angiogram it, grade it (Spetzler-Martin) and send to a neurovascular team; ruptured AVMs bleed again",
age: "Young adults mostly; children", specs: ["neuro", "nsurg", "emerg", "paeds"],
keywords: ["AVM", "arteriovenous malformation", "brain AVM", "cerebral AVM", "Spetzler-Martin", "Spetzler-Ponce", "Lawton-Young", "supplementary grading", "lobar haemorrhage young", "intracerebral haemorrhage young adult", "radiosurgery AVM", "gamma knife", "embolisation AVM", "ARUBA", "cranial bruit", "dural AV fistula"],
related: ["sah-adult", "stroke-adult", "stroke-child", "epilepsy-adult", "headache-adult", "cerebral-venous-thrombosis", "antenatal-care"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Presents</h4><p>Haemorrhage (38–71%), seizures (18–40%), headache ${r(2)}.</p></div>
<div><h4>Rupture risk</h4><p>2–4%/year unruptured; much higher first year after a bleed ${r(2)}.</p></div>
<div><h4>Diagnose</h4><p>CT/MRI, CTA/MRA; DSA gold standard ${r(1)}.</p></div>
<div><h4>Grade</h4><p>Spetzler-Martin: size, eloquence, deep drainage ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT and CTA are available at JDWNRH; DSA, AVM surgery, embolisation and radiosurgery need referral abroad (India) ${LB.exp("LOCAL")} ${LB.loc()}. Stabilise bleeds and seizures locally ${P("stroke-adult", "Stroke")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Sites", "Frontal-parietal, frontal, lateral cerebellum, occipital; dural AVMs " + r(1)],
["ICH outcome", "Mortality ~10%, morbidity 30–50% " + r(4)],
["Posterior fossa", "More aggressive; 5-year rupture up to 12% " + r(4)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Arteries flow directly into veins without capillaries; high-flow, thin-walled vessels can rupture ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Unruptured AVM", "ARUBA favoured medical care; design criticised " + r(2)],
["Grading", "No universal score; Spetzler-Ponce supratentorial, AVICH ruptured " + r(4)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Intraparenchymal (or SAH/IVH) haemorrhage ${r(1)}.</li>
<li>Focal seizures, often generalising ${r(1)}.</li>
<li>Headache; cranial bruit ${r(1)}.</li>
<li>Incidental finding ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hypertensive ICH", "Older, deep " + P("stroke-adult", "Stroke")],
["Aneurysmal SAH", P("sah-adult", "SAH")],
["Cavernoma", "MRI, angiographically occult " + LB.exp("CAV")],
["Venous haemorrhage", P("cerebral-venous-thrombosis", "CVT")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Non-contrast CT for haemorrhage; MRI/MRA, CTA ${r(1)}.</li>
<li>DSA to confirm and plan ${r(1)}.</li>
<li>Surveillance MRI annually/biennially if conservative ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Spetzler-Martin and supplementary grade", html: `<div class="calc" data-calc="avmgrade"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Ruptured: usually treated ${r(1)}.</li>
<li>Microsurgery: gold standard for cure; higher SM grade = higher risk ${r(2)}.</li>
<li>Radiosurgery: &lt; 3.5 cm; obliteration ~68% at median ~3 years; bleed risk until then ${r(2)} ${r(5)}.</li>
<li>Embolisation: mostly adjunct; partial doesn't remove risk ${r(2)}.</li>
<li>Seizures: ${dr("levetiracetam")} or other ${r(2)} ${LB.exp("ASM")}; control BP ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("levetiracetam"), "Seizures " + LB.exp("ASM")],
[dr("carbamazepine"), "Focal seizures " + LB.exp("ASM")],
[dr("labetalol"), "BP in acute ICH " + LB.exp("BP")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> AVM a leading cause of paediatric ICH ${LB.exp("PAED")} ${P("stroke-child", "Child stroke")}.</li>
<li><b>Pregnancy:</b> neurovascular + obstetric plan ${LB.exp("PREG")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young adult, lobar ICH", "CTA/DSA for AVM " + r(1)],
["Incidental grade V AVM", "Usually conservative " + r(1) + " " + r(3)],
["After radiosurgery, new headache", "MRI — radiation change or bleed " + r(5)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Rebleed, epilepsy, deficit; post-radiosurgery ICH 6.1%, permanent radiation injury 2.1% ${r(5)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Imaging to confirm obliteration; surveillance if untreated ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("ICH/seizure, young", [F.s("CT, CTA/MRA"), F.a, F.d("AVM?"), F.a, F.b([["Ruptured", F.s("Stabilise, refer, treat")], ["Unruptured", F.s("Grade, team decision")]]), F.a, F.e("DSA; follow-up imaging")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No angiography in young ICH", "Missed AVM", "CTA " + r(1)],
["Partial embolisation = safe", "Still bleeds", "Complete obliteration " + r(2)],
["Ignoring rebleed risk year 1", "High early rebleed", "Treat ruptured " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Gold-standard imaging?", "Digital subtraction angiography.")}
${qa("Intern/MO", "Annual bleed risk unruptured?", "About 2–4%.")}
${qa("Registrar", "SM components?", "Size, eloquence, deep venous drainage.")}
${qa("Specialist", "Radiosurgery latency?", "Obliteration over 2–3 years; bleed risk persists.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cerebral arteriovenous malformations. Alexandrov AV, Krishnaiah B. Jun 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/stroke/cerebral-arteriovenous-malformations-avms" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ajiboye N, Chalouhi N, Starke RM, Zanaty M, Bell R. Cerebral arteriovenous malformations: evaluation and management. ScientificWorldJournal 2014;2014:649036. <a href="https://europepmc.org/article/PMC/PMC4216697" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Hafez A, Koroknay-Pál P, Oulasvirta E, et al. The application of the novel grading scale (Lawton-Young grading system) to predict the outcome of brain arteriovenous malformation. Neurosurgery 2019;84(2):529–536. <a href="https://europepmc.org/article/PMC/PMC6331307" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-4">Grüter BE, Sun W, Fierstra J, Regli L, Germans MR. Systematic review of brain arteriovenous malformation grading systems evaluating microsurgical treatment recommendation. Neurosurg Rev 2021;44(5):2571–2582. <a href="https://europepmc.org/article/PMC/PMC8490254" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-5">China M, Vastani A, Hill CS, Tancu C, Grover PJ. Gamma Knife radiosurgery for cerebral arteriovenous malformations: a systematic review and meta-analysis. Neurosurg Rev 2022;45(3):1987–2004. <a href="https://europepmc.org/article/PMC/PMC9160151" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck AVM", "<span class='pass'>Read</span>", "Jun 2025"],
["Ajiboye 2014, Hafez 2019, Grüter 2021, China 2022", "<span class='pass'>Read</span>", "Risk, grading, radiosurgery"],
["ASM, BP agent, paediatric, pregnancy", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
