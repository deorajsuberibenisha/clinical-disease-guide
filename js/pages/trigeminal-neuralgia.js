/* Trigeminal neuralgia — adults. NEW page (batch N-30, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Trigeminal neuralgia (Rubin, Aug 2025: older adults, women; arterial loop compression
   (AICA, ectatic basilar), venous loop; tumour, AVM, aneurysm, MS plaque (younger) — usually with sensory loss; paroxysms seconds to 2 min, up to
   100/day, maxillary division commonest, unilateral, triggers chewing/brushing/smiling; diagnosis clinical; ddx chronic paroxysmal hemicrania (5–8 min,
   indometacin), postherpetic (constant, V1, rash), migraine, sinus/dental; normal neuro exam — deficits → MRI; carbamazepine titrated, then
   oxcarbazepine, lamotrigine, gabapentin, baclofen, phenytoin, amitriptyline, pregabalin; nerve block temporary; botulinum toxin; microvascular
   decompression (Jannetta; ~15% recur); gamma knife; percutaneous ganglion lesions; anaesthesia dolorosa 4% after rhizotomy). FDA prescribing
   information for Tegretol (carbamazepine), as held in this app's drug monograph: trigeminal neuralgia start 100 mg twice daily on day 1, maximum
   1200 mg/day; boxed warning — screen for HLA-B*1502 before starting in genetically at-risk (Asian) ancestry; aplastic anaemia/agranulocytosis.
   Bhutan STG: trigeminal only under herpes zoster. NEML 2025: carbamazepine 200 mg, gabapentin 300 mg, lamotrigine 50 mg listed.
   EAN 2019 guideline not read — not cited. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "trigeminal-neuralgia",
title: "Trigeminal Neuralgia",
subtitle: "Electric-shock facial pain for seconds, set off by chewing, brushing or touch: carbamazepine first (HLA-B*1502 risk in Asian patients) — neurological signs mean MRI",
age: "Adult", specs: ["neuro", "nsurg", "ent"],
keywords: ["trigeminal neuralgia", "tic douloureux", "facial pain", "electric shock face pain", "carbamazepine trigeminal", "oxcarbazepine", "microvascular decompression", "Jannetta", "gamma knife", "HLA-B*1502", "postherpetic neuralgia face", "atypical facial pain", "dental pain mimic"],
related: ["headache-adult", "toothache", "rhinosinusitis-adult", "ms-adult", "viral-skin", "bells-palsy-adult", "brain-tumour-adult", "sjs-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Trigeminal neuralgia is brief, severe, stabbing one-sided facial pain in the territory of the trigeminal nerve, usually from an artery pressing on the nerve root. It mainly affects older adults and women ${r(1)}.</p>
<div class="glance">
<div><h4>Recognise</h4><p>Seconds-to-2-minute electric shocks, up to 100 a day, triggered by chewing, brushing teeth, talking, touch ${r(1)}.</p></div>
<div><h4>Examine</h4><p>Neuro exam is normal. Numbness, other deficits or young age → MRI (tumour, MS) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Carbamazepine titrated slowly; alternatives oxcarbazepine, lamotrigine, gabapentin, baclofen ${r(1)}.</p></div>
<div><h4>Safety</h4><p>Asian ancestry: HLA-B*1502 → risk of SJS/TEN with carbamazepine — screen first where possible ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carbamazepine 200 mg, gabapentin 300 mg and lamotrigine 50 mg are on the NEML 2025 ${r(3)}. Bhutanese patients are of an at-risk (Asian) ancestry for HLA-B*1502 carbamazepine reactions; if testing is not available, warn about rash/fever/mouth ulcers and stop at once ${r(2)} ${LB.exp("LOCAL HLA TESTING AVAILABILITY")} ${P("sjs-adult", "SJS/TEN")}. Many patients first see a dentist — unnecessary extractions are common ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Cause " + r(1)], [
["Classical (commonest)", "Arterial loop (AICA, ectatic basilar) or venous loop compressing the nerve root entry zone"],
["Secondary", "Tumour, AVM, aneurysm, multiple sclerosis plaque (younger patients) — usually with sensory loss or other deficits"],
["Mechanism", "Focal demyelination → ectopic (ephaptic) firing, central disinhibition"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Trigeminal neuralgia", [F.s("Vessel loop pulsates against trigeminal root"), F.a, F.s("Local demyelination"), F.a, F.s("Light touch fibres 'short-circuit' to pain fibres"), F.a, F.e("Paroxysmal shock-like pain from trigger zones")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Second-line drug", "Merck lists oxcarbazepine, lamotrigine, gabapentin, baclofen, phenytoin, amitriptyline, pregabalin without a fixed order " + r(1)],
["Surgery", "Microvascular decompression vs ablative procedures — specialist choice; ablation relief may be temporary " + r(1)],
["HLA-B*1502", "FDA: screen at-risk ancestry before carbamazepine " + r(2) + "; testing often unavailable locally " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Lancinating, excruciating paroxysms lasting seconds to 2 minutes; maxillary (cheek, upper teeth) most often, then mandibular; usually one side ${r(1)}.</li>
<li>Triggers: chewing, brushing teeth, smiling, washing face, wind; cannot sleep on that side ${r(1)}.</li>
<li>Between attacks: pain-free (classical) and normal examination ${r(1)}.</li>
<li>Weight loss and dehydration if eating triggers pain ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 62-year-old woman has 3 months of 10–30-second electric shocks in the right cheek and upper gum when chewing or brushing; two teeth already extracted. Sensation normal. → Classical trigeminal neuralgia: carbamazepine started low and titrated (HLA-B*1502 test if available); refer if not controlled ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue " + r(1)], [
["Dental pain", "Tooth sensitivity to hot/cold, caries, swelling " + P("toothache", "Toothache")],
["Sinusitis", "Nasal discharge, fever, positional ache " + P("rhinosinusitis-adult", "Rhinosinusitis")],
["Postherpetic neuralgia", "Constant burning pain, ophthalmic division, previous rash/scars " + P("viral-skin", "Viral skin")],
["Chronic paroxysmal hemicrania", "5–8 min attacks, responds dramatically to indometacin"],
["Migraine", "Longer, throbbing " + P("headache-adult", "Headache")],
["MS / tumour (secondary TN)", "Facial numbness, other deficits, younger → MRI " + P("ms-adult", "MS")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Diagnosis is clinical; examine facial sensation, corneal reflex, other cranial nerves, mouth and teeth ${r(1)} ${LB.exp("CORNEAL REFLEX STANDARD")}.</li>
<li>MRI if any neurological deficit, young age or atypical features ${r(1)}; also before surgery ${LB.exp("PRE-SURGICAL MRI STANDARD")}.</li>
<li>Before carbamazepine: HLA-B*1502 in at-risk ancestry; baseline FBC, sodium, liver tests ${r(2)} ${LB.exp("SODIUM/LFT BASELINE STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Trigeminal neuralgia helper", html: `<div class="calc" data-calc="trigem"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Medicines ${r(1)} ${r(2)}</h3>
<ul>
<li>${dr("carbamazepine")} first line: FDA label for TN — 100 mg twice daily on day 1, increase gradually to the lowest effective dose, max 1200 mg/day; often effective long term ${r(2)}.</li>
<li>Warn: rash, fever, mouth ulcers, sore throat or bruising → stop and seek care (SJS/TEN, agranulocytosis) ${r(2)}.</li>
<li>If ineffective or not tolerated: oxcarbazepine, ${dr("lamotrigine")} (slow titration — rash risk), ${dr("gabapentin")}, ${dr("baclofen")}, phenytoin, ${dr("amitriptyline")}, pregabalin ${r(1)}.</li>
<li>Peripheral nerve block — temporary relief; botulinum toxin at trigger points if drugs fail (limited data) ${r(1)}.</li>
</ul>
<h3>Procedures (neurosurgery) ${r(1)}</h3>
<ul>
<li>Microvascular decompression (Jannetta): pad between artery and nerve; usually relieves pain, ~15% recur.</li>
<li>Gamma-knife radiosurgery; percutaneous gasserian ganglion lesions (thermal, chemical, balloon) — may leave numbness; anaesthesia dolorosa in 4% after rhizotomy; relief may be temporary.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("carbamazepine"), "First line; 100 mg BD day 1, titrate, max 1200 mg/day " + r(2), "Listed (200 mg) " + r(3)],
["Oxcarbazepine", "Alternative first/second line " + r(1), "Not found"],
[dr("lamotrigine"), "Second line; slow titration " + r(1), "Listed (50 mg) " + r(3)],
[dr("gabapentin"), "Second line " + r(1), "Listed (300 mg) " + r(3)],
[dr("baclofen"), "Second line / add-on " + r(1), LB.exp("CHECK NEML ENTRY")],
[dr("amitriptyline"), "Option " + r(1), LB.exp("CHECK NEML ENTRY")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Asian ancestry:</b> HLA-B*1502 — carbamazepine (and lamotrigine) severe skin reactions ${r(2)}.</li>
<li><b>Young adults or bilateral pain:</b> think MS — MRI ${r(1)} ${LB.exp("BILATERAL CLUE STANDARD")}.</li>
<li><b>Older adults:</b> carbamazepine causes dizziness, ataxia, low sodium — start low ${LB.exp("ELDERLY ADVERSE EFFECTS STANDARD")}.</li>
<li><b>Pregnancy:</b> antiseizure drug risks — specialist ${LB.exp("NOT IN SOURCES READ")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Fever, rash and mouth ulcers 2 weeks after carbamazepine", "Stop immediately — possible SJS/TEN; urgent care " + r(2) + " " + P("sjs-adult", "SJS/TEN")],
["Patient requesting more tooth extractions", "Explain diagnosis; liaise with dentist " + LB.exp("STANDARD")],
["Facial numbness with the pain", "Secondary TN — MRI " + r(1)],
["Severe attacks, cannot eat or drink", "Admit for fluids; titrate drugs; neurosurgical advice " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Disabling pain, weight loss, depression; drug toxicity (SJS/TEN, marrow suppression, hyponatraemia); after ablative procedures facial numbness or anaesthesia dolorosa ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review response and side effects during titration; reduce slowly during remission ${LB.exp("TAPER STANDARD")}.</li><li>Refer to neurology/neurosurgery if drugs fail or are not tolerated ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Paroxysmal facial pain", [F.s("Seconds-long shocks, triggers, one side"), F.a, F.d("Neuro deficit, young, or atypical?"), F.a, F.b([["Yes", F.s("MRI — secondary cause")], ["No", F.s("Classical TN")]]), F.a, F.s("Carbamazepine (HLA-B*1502 check) → alternatives"), F.a, F.e("Not controlled → neurosurgery (MVD, radiosurgery, ablation)")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Tooth extraction for TN", "Pain persists, lost teeth", "Recognise trigger pattern " + r(1)],
["Starting carbamazepine at full dose", "Toxicity, ataxia", "Start 100 mg BD, titrate " + r(2)],
["Ignoring HLA-B*1502 in Asian patients", "SJS/TEN", "Screen or warn " + r(2)],
["No MRI with numbness", "Missed tumour/MS", "Examine sensation " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line drug for trigeminal neuralgia?", "Carbamazepine.")}
${qa("Intern/MO", "Which division is most often affected?", "Maxillary (V2).")}
${qa("Registrar", "Which genetic test before carbamazepine in Asian patients?", "HLA-B*1502.")}
${qa("Specialist", "Name of the surgery separating vessel from nerve root?", "Microvascular decompression (Jannetta procedure).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Trigeminal neuralgia. Aug 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/trigeminal-neuralgia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">US FDA prescribing information, Tegretol (carbamazepine) — dosing for trigeminal neuralgia and boxed warning (HLA-B*1502), via the drug monograph in this app. <a href="#/fdb/carbamazepine">Carbamazepine monograph</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck TN", "<span class='pass'>Read</span>", "Aug 2025"], ["FDA carbamazepine label", "<span class='pass'>Read (monograph)</span>", "Dose + boxed warning"], ["EAN 2019 guideline", "<span class='unv'>Not read</span>", "—"], ["Local HLA testing", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
