/* Progressive supranuclear palsy (PSP) — 4-repeat tauopathy; late-middle-age onset; early backward falls, slow vertical saccades →
   vertical (downgaze) supranuclear gaze palsy, axial rigidity, pseudobulbar palsy, dysphagia, frontal cognitive change; poor
   levodopa response; MRI midbrain atrophy (hummingbird, morning glory); supportive care, falls and swallow, advance care planning.
   NEW page (batch N-82, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Progressive supranuclear palsy (Rajput A, Noyes E; Mar 2026): basal ganglia/brainstem degeneration,
     phosphorylated tau tangles; late middle age; first symptom difficulty looking up/down or managing stairs; downgaze lost,
     reflex vertical movements (doll's head) preserved; bradykinesia, rigidity, axial dystonia, falls backward; dysphagia,
     dysarthria, emotional lability, depression, sleep disorder, ± rest tremor; dementia; many incapacitated in ~5 y, death ~10 y;
     MDS 2017 types — PSP-RS (≥ 70%), PSP-P (modest transient levodopa response), OM, PGF, SL, F, CBS, PLS, C, PI; non-RS forms may
     lack ophthalmoplegia for years; clinical diagnosis; MRI to exclude others — midbrain atrophy (hummingbird/penguin sagittal,
     morning glory axial); antiparkinsonian drugs less effective; PT/OT for mobility and falls; early advance directives; early
     cognitive impairment with dysphagia; aspiration common cause of death.
   - Phokaewvarangkul O, Bhidayasiri R. How to spot ocular abnormalities in progressive supranuclear palsy? A practical review.
     Transl Neurodegener 2019;8:20 (PMC6617936): postural instability, vertical gaze palsy, dysarthria, neck/trunk dystonic rigidity,
     pseudobulbar palsy; NINDS-SPSP criteria — progressive, onset > 40 y, falls in first year plus slow vertical saccades or
     supranuclear gaze palsy (high PPV, low early sensitivity); MDS 2017 criteria — 4 domains (ocular motor, postural instability,
     akinesia, cognitive), probable/possible/suggestive; consider PSP in levodopa-unresponsive parkinsonism with falls, executive
     dysfunction, dysarthria, eye signs; PSP-P ~32% of variants, asymmetric, tremor, moderate early levodopa response, confused with
     PD; seven bedside eye signs — square wave jerks (fixate 10–30 s), slow (vertical first) saccades, vertical supranuclear gaze
     palsy, 'round the houses' sign, decreased blink rate, blepharospasm, apraxia of eyelid opening; diplopia, photophobia. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "progressive-supranuclear-palsy",
title: "Progressive supranuclear palsy (PSP)",
subtitle: "An older adult with 'Parkinson disease' who falls backwards in the first year, can't look down, stares without blinking and doesn't improve on levodopa — test vertical saccades and plan for swallowing and falls",
age: "Onset > 40 y, usually 60s", specs: ["neuro", "medicine", "rehab", "pall"],
keywords: ["PSP", "progressive supranuclear palsy", "Steele-Richardson-Olszewski", "Richardson syndrome", "vertical gaze palsy", "downgaze palsy", "slow vertical saccades", "square wave jerks", "hummingbird sign", "morning glory sign", "atypical parkinsonism", "Parkinson plus", "backward falls", "tauopathy"],
related: ["parkinsons-adult", "multiple-system-atrophy", "dementia-adult", "gaze-palsies-ino", "dystonia", "achalasia-dysphagia", "tremor-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Classic</h4><p>Early backward falls + vertical gaze palsy, axial rigidity ${r(1)} ${r(2)}.</p></div>
<div><h4>Clue</h4><p>Parkinsonism not responding to levodopa ${r(2)}.</p></div>
<div><h4>MRI</h4><p>Midbrain atrophy — hummingbird, morning glory ${r(1)}.</p></div>
<div><h4>Course</h4><p>Disabled ~5 y, death ~10 y; aspiration ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bedside eye signs need no equipment — any MO can test slow vertical saccades and downgaze ${r(2)} ${LB.loc()}. Involve family early in advance care planning and swallowing safety; refer to JDWNRH neurology to confirm ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type (MDS)", "Feature"], [
["PSP-RS (≥ 70%)", "Gaze palsy + early falls " + r(1)],
["PSP-P", "Asymmetric, tremor, modest levodopa response — mistaken for PD " + r(1) + " " + r(2)],
["PSP-PGF, SL, F, CBS, C, PI, OM", "Gait freezing, aphasia, frontal, corticobasal, cerebellar " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Neuronal loss in basal ganglia and brainstem with phosphorylated tau tangles; vertical gaze centres (riMLF, interstitial nucleus of Cajal) affected ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Criteria", "Point"], [
["NINDS-SPSP", "High PPV, poor early/variant sensitivity " + r(2)],
["MDS 2017", "4 domains; probable/possible/suggestive " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Trouble looking down, stairs, falls backwards ${r(1)}.</li>
<li>Staring face, reduced blinking, eyelid opening apraxia, photophobia ${r(2)}.</li>
<li>Dysarthria, dysphagia, emotional lability ${r(1)}.</li>
<li>Apathy, executive dysfunction, dementia ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Parkinson disease", "Asymmetric, levodopa response " + P("parkinsons-adult", "PD")],
["MSA", "Autonomic failure, cerebellar " + P("multiple-system-atrophy", "MSA")],
["NPH", "Gait, urine, cognition " + P("normal-pressure-hydrocephalus", "NPH")],
["Vascular parkinsonism", "Lower-body, infarcts " + LB.exp("VASC")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Bedside eye exam: square wave jerks, saccade speed, downgaze, doll's head ${r(1)} ${r(2)}.</li>
<li>MRI brain — exclude others; midbrain atrophy ${r(1)}.</li>
<li>Levodopa trial ${r(1)} ${LB.exp("TRIAL")}.</li>
<li>Swallow assessment ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "PSP bedside check", html: `<div class="calc" data-calc="pspcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Levodopa trial; benefit small and transient ${r(1)}.</li>
<li>Physio/OT: falls, mobility ${r(1)}.</li>
<li>Speech and swallow therapy; aspiration risk ${r(1)}.</li>
<li>Early advance care planning; palliative care ${r(1)}.</li>
<li>Depression and sleep treatment ${r(1)} ${LB.exp("MOOD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Levodopa", "Trial; limited " + r(1)],
[dr("amitriptyline"), "Mood/sleep " + LB.exp("MOOD")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>PSP-P:</b> often labelled PD for years ${r(2)}.</li>
<li><b>Carers:</b> high burden; plan early ${LB.exp("CARE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'PD' with falls in year 1", "Check vertical saccades " + r(2)],
["Coughing on drinks", "Swallow assessment " + r(1)],
["Can't open eyes", "Eyelid opening apraxia " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, fractures, aspiration pneumonia (common cause of death) ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular swallow, falls and goals-of-care review ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Parkinsonism + early falls", [F.s("Eye exam"), F.a, F.d("Slow vertical saccades/gaze palsy?"), F.a, F.b([["Yes", F.s("Probable PSP; MRI")], ["No", F.s("Other parkinsonism")]]), F.a, F.e("Supportive, ACP")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for full gaze palsy", "Late diagnosis", "Saccade speed " + r(2)],
["Escalating levodopa", "Side effects", "Accept limited benefit " + r(1)],
["Late ACP", "Crisis decisions", "Discuss early " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Direction of gaze lost first?", "Vertical, especially downward.")}
${qa("Intern/MO", "Fall direction?", "Backwards.")}
${qa("Registrar", "MRI sign?", "Hummingbird (midbrain atrophy).")}
${qa("Specialist", "Common cause of death?", "Aspiration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Progressive supranuclear palsy. Rajput A, Noyes E. Mar 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/progressive-supranuclear-palsy-psp" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Phokaewvarangkul O, Bhidayasiri R. How to spot ocular abnormalities in progressive supranuclear palsy? A practical review. Transl Neurodegener 2019;8:20. <a href="https://europepmc.org/article/PMC/PMC6617936" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck PSP", "<span class='pass'>Read</span>", "Mar 2026"],
["Phokaewvarangkul 2019", "<span class='pass'>Read</span>", "Eye signs, criteria"],
["Mood drugs, carers, vascular", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
