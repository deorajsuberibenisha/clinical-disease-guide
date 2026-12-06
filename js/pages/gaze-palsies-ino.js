/* Supranuclear and internuclear eye movement disorders — internuclear ophthalmoplegia (MLF; MS in young, stroke in old),
   one-and-a-half syndrome, horizontal gaze palsy (pons), vertical gaze palsy / Parinaud (dorsal midbrain, pineal tumour),
   downgaze palsy (PSP).
   NEW page (batch N-76, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Internuclear Ophthalmoplegia (Rubin M; Aug 2025, updated Nov 2026): paresis of ipsilateral adduction
     in horizontal gaze, spared in convergence; uni- or bilateral; MLF links VI nucleus/PPRF to contralateral III nucleus; young —
     MS, often bilateral; older — stroke, unilateral; rare — Chiari, neurosyphilis, Lyme, tumour, trauma, Wernicke, pernicious
     anaemia, TCA/phenothiazine/opioid intoxication; convergence spared distinguishes from III palsy (which also has vertical, ptosis,
     pupil signs); diplopia on gaze to opposite side, nystagmus of abducting eye; one-and-a-half — PPRF + MLF same side: affected eye
     no horizontal movement, other eye only abducts; MS, infarct, haemorrhage, tumour; treat cause; limited recovery after infarct.
   - Merck — Conjugate Gaze Palsies (Rubin M; Aug 2025): horizontal commonest, then upward, downward least; horizontal — pontine lesion
     of PPRF/VI nucleus, ipsilateral pontine stroke common, loss of gaze toward lesion, may not respond to any stimulus; milder →
     nystagmus; vertical gaze limited with ageing; vertical palsies from midbrain infarcts/tumours; Parinaud (dorsal midbrain) —
     pineal tumour or pretectal tumour/infarct: impaired upgaze, lid retraction (Collier), setting-sun, convergence–retraction
     nystagmus, mid-dilated pupils with light–near dissociation; impaired voluntary downgaze with preserved doll's-eye → progressive
     supranuclear palsy.
   - Nij Bijvank JA, van Rijn LJ, Balk LJ, Tan HS, Uitdehaag BMJ, Petzold A. Diagnosing and quantifying a common deficit in multiple
     sclerosis: internuclear ophthalmoplegia. Neurology 2019;92(20):e2299–e2308 (PMC6598816): infrared oculography (DEMoNS protocol)
     in 210 MS patients — INO prevalence 34%, rising with disease duration and disability; earlier clinical estimates 24–55%;
     adduction delay, abducting overshoot; versional dysconjugacy index used; specificity ~98%. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "gaze-palsies-ino",
title: "Gaze palsies and internuclear ophthalmoplegia",
subtitle: "Both eyes failing to move together — an eye that won't turn in on side-gaze but does on convergence (INO: MS in the young, stroke in the old), or eyes that won't look up (midbrain/pineal) or down (PSP)",
age: "Adults (young adults with MS; older adults with stroke)", specs: ["neuro", "eye", "nsurg"],
keywords: ["internuclear ophthalmoplegia", "INO", "MLF lesion", "medial longitudinal fasciculus", "one-and-a-half syndrome", "gaze palsy", "horizontal gaze palsy", "PPRF", "Parinaud syndrome", "dorsal midbrain syndrome", "upgaze palsy", "Collier sign", "setting-sun sign", "convergence-retraction nystagmus", "light-near dissociation", "pineal tumour", "progressive supranuclear palsy", "downgaze palsy"],
related: ["ms-adult", "stroke-adult", "ocular-motor-palsies", "brain-tumour-adult", "parkinsons-adult", "hydrocephalus-child", "alcohol-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>INO</h4><p>Weak adduction on side-gaze, normal on convergence; nystagmus of abducting eye ${r(1)}.</p></div>
<div><h4>Causes</h4><p>Young: MS (often bilateral); old: stroke (unilateral) ${r(1)}.</p></div>
<div><h4>Vertical</h4><p>Upgaze palsy + lid retraction + light–near dissociation = Parinaud (pineal) ${r(2)}.</p></div>
<div><h4>Do</h4><p>MRI brain stem; treat cause ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>An acute gaze palsy is a stroke until proven otherwise — use the stroke pathway ${P("stroke-adult", "Stroke")} ${LB.loc()}. Wernicke encephalopathy (alcohol, malnutrition) can cause INO and gaze palsies — give thiamine ${r(1)} ${P("alcohol-adult", "Alcohol")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Disorder", "Lesion / cause"], [
["INO", "MLF — MS (young), stroke (old) " + r(1)],
["One-and-a-half", "PPRF + MLF same side — MS, infarct, haemorrhage, tumour " + r(1)],
["Horizontal gaze palsy", "Pons (PPRF/VI nucleus) — stroke " + r(2)],
["Upgaze palsy (Parinaud)", "Dorsal midbrain — pineal tumour, infarct " + r(2)],
["Downgaze palsy", "Progressive supranuclear palsy " + r(2)],
["INO in MS", "34% by oculography " + r(3)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>For horizontal gaze, the PPRF drives the ipsilateral VI nucleus (lateral rectus) and, via the MLF, the contralateral III subnucleus (medial rectus). An MLF lesion disconnects adduction from side-gaze, but convergence uses a separate pathway — so convergence is spared ${r(1)}. Vertical gaze is integrated in the midbrain (riMLF, interstitial nucleus of Cajal) ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Detecting INO", "Bedside misses subtle cases; oculography (VDI) more sensitive " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>INO: horizontal diplopia or blurred vision on looking to the opposite side ${r(1)}.</li>
<li>Bilateral INO in young adult → MS ${r(1)} ${P("ms-adult", "MS")}.</li>
<li>Parinaud: upgaze palsy, Collier lid retraction, setting-sun, convergence–retraction nystagmus, light–near dissociation ${r(2)}.</li>
<li>PSP: falls, slowed vertical saccades then downgaze palsy ${r(2)} ${P("parkinsons-adult", "Parkinsonism")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Adduction weak also on convergence, ptosis, pupil", "Third nerve palsy " + P("ocular-motor-palsies", "III palsy")],
["Fatigable, variable", "Myasthenia (can mimic INO) " + LB.exp("MG")],
["Upgaze limited, elderly, otherwise well", "Ageing " + r(2)],
["Child with large head, setting-sun", "Hydrocephalus " + P("hydrocephalus-child", "Hydrocephalus")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Test pursuit, saccades, convergence, doll's-eye ${r(1)} ${r(2)}.</li>
<li>MRI brain (brain stem, pineal) ${LB.exp("MRI")}.</li>
<li>Acute onset: stroke work-up ${P("stroke-adult", "Stroke")}.</li>
<li>Selected: syphilis, Lyme, B12, drug levels ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Eye movement localiser", html: `<div class="calc" data-calc="gazeloc"></div>` },

{ id: "manage", title: "Management", html: `<ul><li>Treat cause (MS therapy, stroke care, tumour/hydrocephalus surgery, thiamine) ${r(1)} ${r(2)}.</li><li>Diplopia: patch/prism ${LB.exp("PATCH")}.</li></ul>` },

{ id: "drugs", title: "Medicines", html: `<p>No direct drug. Thiamine for suspected Wernicke ${r(1)} ${LB.exp("THIAMINE")}; stop TCA/phenothiazine/opioid if intoxication ${r(1)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Young adults:</b> MS ${r(1)}.</li><li><b>Children/teens:</b> pineal tumour, hydrocephalus (Parinaud) ${r(2)}.</li><li><b>Elderly:</b> stroke, PSP ${r(1)} ${r(2)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["25-year-old, bilateral INO, past optic neuritis", "MRI — MS " + P("ms-adult", "MS")],
["70-year-old, sudden unilateral INO", "Stroke pathway " + P("stroke-adult", "Stroke")],
["Teen, headache, cannot look up, pupils react to near only", "MRI — pineal tumour " + P("brain-tumour-adult", "Tumour")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Persistent diplopia, reading difficulty ${r(3)}.</li><li>Limited recovery after infarct ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Per underlying disease ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Eyes not moving together", [F.d("Horizontal or vertical?"), F.a, F.b([["Horizontal", F.s("Convergence spared? → INO")], ["Vertical", F.s("Up (midbrain) / down (PSP)")]]), F.a, F.d("Acute?"), F.a, F.b([["Yes", F.s("Stroke pathway")], ["No", F.s("MRI, MS work-up")]]), F.a, F.e("Treat cause")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not testing convergence", "INO called III palsy", "Test convergence " + r(1)],
["Missing subtle INO in MS", "Under-recognised", "Fast saccades " + r(3)],
["Ignoring light–near dissociation", "Missed pineal tumour", "Check near reflex " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "INO lesion site?", "Medial longitudinal fasciculus.")}
${qa("Intern/MO", "Bilateral INO in a 25-year-old suggests?", "Multiple sclerosis.")}
${qa("Registrar", "Features of Parinaud syndrome?", "Upgaze palsy, lid retraction, convergence–retraction nystagmus, light–near dissociation.")}
${qa("Specialist", "Downgaze palsy with preserved doll's-eye?", "Progressive supranuclear palsy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Internuclear ophthalmoplegia. Rubin M. Aug 2025 (updated Nov 2026). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/internuclear-ophthalmoplegia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Conjugate gaze palsies. Rubin M. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/conjugate-gaze-palsies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Nij Bijvank JA, van Rijn LJ, Balk LJ, Tan HS, Uitdehaag BMJ, Petzold A. Diagnosing and quantifying a common deficit in multiple sclerosis: internuclear ophthalmoplegia. Neurology 2019;92(20):e2299–e2308. <a href="https://europepmc.org/article/PMC/PMC6598816" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck INO + gaze palsies", "<span class='pass'>Read</span>", "Aug–Nov 2025/26"],
["Nij Bijvank 2019", "<span class='pass'>Read</span>", "INO in MS"],
["MRI as default, MG mimic, patching", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
