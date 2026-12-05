/* Delirium (acute confusional state) — adults, especially older people. NEW page (batch N-30, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: NICE CG103 Delirium (2010, amended 2023) Recommendations 1.1–1.8 (risk factors ≥65 y, cognitive impairment/
   dementia, hip fracture, severe illness; indicators — cognitive, perceptual, physical, social changes over hours–days; hypoactive often missed;
   multicomponent prevention within 24 h — orientation, hydration/constipation, hypoxia (oximeters overestimate in dark skin), infection/avoid
   catheters, mobility, pain, medication review, nutrition/dentures, sensory aids/ear wax, sleep; daily observation; 4AT for assessment (CAM-ICU/ICDSC in
   ICU); manage delirium first if unsure vs dementia; treat cause; de-escalate; short-term haloperidol ≤1 week lowest dose, caution Parkinson/Lewy body;
   follow up for dementia if not resolving; information for families). Merck Professional Delirium (Feb 2025, updated Nov 2026: ≥10% of older
   admissions, 15–50% during stay; delirium superimposed on dementia up to 49%; commonest causes drugs (anticholinergics, opioids), dehydration,
   infection; precipitants ≥3 new drugs, catheters, hypoxia, pain, sleep loss, anaesthesia; nonconvulsive status in ICU; DSM-5-TR and CAM; attention
   tests; exam clues — meningism, tremor/myoclonus, ophthalmoplegia/ataxia (Wernicke), focal signs, head injury; tests CT/MRI head, FBC, cultures, CXR,
   urinalysis, SpO2/ABG, electrolytes, urea, creatinine, glucose, drug levels, urine drug screen; second line LFT, calcium, TSH, B12, ESR/CRP, ANA,
   syphilis; then CSF, ammonia, metals, EEG; treatment — cause, thiamine/B12, environment, sensory aids, avoid lines/catheters/restraints (release
   every 2 h if used), antipsychotics not routine, low-dose haloperidol or atypicals, benzodiazepines for alcohol/benzo withdrawal).
   the4at.com (4AT items and scoring: alertness 0/4, AMT4 0/1/2, months backwards 0/1/2, acute change 0/4; 0 / 1–3 / ≥4).
   Bhutan STG (Psychiatry: delirium causes, symptoms, safety, relative nearby, well-lit room, consent for restraint, haloperidol 5–15 mg IM/day in divided
   doses only if very agitated/violent; delirium tremens → alcohol section). NEML 2025: haloperidol 5 mg/mL injection, lorazepam 1 mg, quetiapine 300 mg. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "delirium-adult",
title: "Delirium — Acute Confusion in Adults",
subtitle: "A medical emergency in disguise: sudden fluctuating confusion and inattention — screen with the 4AT, find the cause (drugs, infection, dehydration, hypoxia), avoid sedation",
age: "Adult (older people)", specs: ["medicine", "psych", "emerg", "neuro"],
keywords: ["delirium", "acute confusion", "acute confusional state", "4AT", "CAM", "CAM-ICU", "hypoactive delirium", "hyperactive delirium", "sundowning", "delirium tremens", "post-operative delirium", "ICU delirium", "toxic metabolic encephalopathy", "agitation older patient", "haloperidol delirium", "delirium superimposed on dementia"],
related: ["dementia-adult", "older-people-health", "alcohol-adult", "thiamine-adult", "uti-adult", "sepsis-adult", "hipfx-adult", "perioperative-care", "hypo-adult", "sodium-adult", "coma-adult", "psychosis-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Delirium is an acute, fluctuating disturbance of attention and awareness caused by illness, drugs or withdrawal. At least 10% of older people have it on admission and 15–50% develop it in hospital. It raises the risk of death, dementia and long stays ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Think delirium</h4><p>Any older or ill patient who is newly confused, drowsy, withdrawn or agitated — hypoactive delirium is often missed ${r(1)}.</p></div>
<div><h4>Screen</h4><p>4AT: score ≥4 suggests delirium (CAM-ICU/ICDSC in ICU) ${r(1)} ${r(3)}.</p></div>
<div><h4>Find the cause</h4><p>Drugs, infection, dehydration, hypoxia, glucose/sodium, urinary retention, constipation, pain, withdrawal ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Fix causes, calm familiar environment, family; haloperidol only for distress/risk, lowest dose, ≤1 week ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG psychiatry chapter lists delirium causes and care: keep a relative with the patient, a well-lit room, get family consent before any restraint and document it, and sedate only if very agitated or violent ${r(4)}. The STG dose (haloperidol 5–15 mg IM/day in divided doses) is for agitated adults — in frail older people start much lower, per NICE ${r(1)} ${LB.exp("OLDER-ADULT DOSE NOT IN SOURCES")}. NEML 2025 lists haloperidol injection, lorazepam and quetiapine ${r(5)}.</p>`)}
` },

{ id: "overview", title: "Types and risk factors", html: `
${tbl(["Item", "Details"], [
["Hyperactive", "Agitated, restless, hallucinating, pulling lines " + r(2)],
["Hypoactive", "Quiet, withdrawn, sleepy, slow — mistaken for depression or tiredness " + r(1) + " " + r(2)],
["Mixed", "Alternates between the two " + r(2)],
["Risk factors (NICE)", "Age ≥65, cognitive impairment/dementia, hip fracture, severe illness " + r(1)],
["Predisposing (Merck)", "Dementia, stroke, Parkinson disease, sensory impairment, alcohol, multimorbidity " + r(2)],
["Precipitants", "≥3 new drugs, infection, dehydration, hypoxia, anaemia, catheter, pain, immobility, sleep loss, surgery/anaesthesia " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Delirium", [F.s("Vulnerable brain (age, dementia) + acute insult"), F.a, F.s("Impaired cerebral oxidative metabolism; cholinergic deficiency; inflammatory cytokines"), F.a, F.s("Stress → sympathetic up, cholinergic down"), F.a, F.e("Global failure of attention/arousal (cortex, thalamus, reticular system)")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Screening tool", "NICE: 4AT outside ICU; CAM-ICU or ICDSC in ICU " + r(1) + "; Merck: DSM-5-TR or CAM " + r(2)],
["Antipsychotic", "NICE: short-term haloperidol only if distressed/at risk " + r(1) + "; Merck: atypicals may be preferred in older people (fewer extrapyramidal effects) " + r(2)],
["Imaging", "Merck: CT/MRI head usually part of testing " + r(2) + "; many clinicians image selectively (focal signs, falls, anticoagulants) " + LB.exp("SELECTIVE IMAGING — CLINICAL JUDGEMENT")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Inattention (cannot focus, follow or shift attention) — the core feature ${r(2)}.</li>
<li>Acute onset (hours–days), fluctuating, often worse at night; disorientation, hallucinations (often visual), paranoia, disorganised speech ${r(2)} ${r(4)}.</li>
<li>Disturbed sleep–wake cycle and eating; poor insight ${r(2)}.</li>
<li>Family say "not himself since yesterday" — collateral history is key ${r(1)} ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>An 82-year-old woman with mild dementia, 2 days after hip-fracture surgery, is drowsy and refuses food; at night she pulls out her cannula. 4AT = 8. Morphine PRN, urinary catheter, constipated, Na 128. → Delirium: review opioids, remove catheter, treat constipation and sodium, mobilise, glasses/hearing aids, family visits ${r(1)} ${r(2)} ${P("hipfx-adult", "Hip fracture")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Dementia", "Gradual memory loss over months, attention preserved early; if unsure, treat as delirium " + r(1) + " " + r(2) + " " + P("dementia-adult", "Dementia")],
["Depression", "Hypoactive delirium mimic; attention intact, no fluctuation " + r(2) + " " + P("depression-adult", "Depression")],
["Primary psychosis", "Subacute onset, clear consciousness, younger " + r(2) + " " + P("psychosis-adult", "Psychosis")],
["Non-convulsive status", "Twitches, automatisms, fluctuating drowsiness — EEG " + r(2)],
["Wernicke encephalopathy", "Ophthalmoplegia, ataxia, alcohol/malnutrition " + r(2) + " " + P("thiamine-adult", "Thiamine")],
["Stroke (receptive aphasia)", "Focal signs, language error rather than inattention " + r(2) + " " + P("stroke-adult", "Stroke")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>4AT (or CAM); attention tests — months backwards, digit span ${r(1)} ${r(2)} ${r(3)}.</li>
<li>Medication review: anticholinergics, opioids, benzodiazepines, new or stopped drugs, alcohol ${r(2)}.</li>
<li>Examine: vitals, hydration, infection sources, bladder (retention), rectum (constipation), neuro signs, head injury ${r(2)}.</li>
<li><b>First tests</b>: glucose, SpO2/ABG, FBC, electrolytes (Na, Ca), urea/creatinine, urinalysis (interpret carefully), blood cultures, chest X-ray, drug levels/screen; CT/MRI head as indicated ${r(2)}.</li>
<li><b>If unclear</b>: LFTs, TSH, B12, ESR/CRP, syphilis serology; then LP, ammonia, EEG ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "4AT delirium score", html: `<div class="calc" data-calc="fourat"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Treat the cause ${r(1)} ${r(2)}</h3>
<ul>
<li>Stop/reduce culprit drugs; treat infection, dehydration, hypoxia, retention, constipation, pain; correct glucose/sodium.</li>
<li>Give ${dr("thiamine")} if alcohol or malnutrition (B12 if deficient) ${r(2)}.</li>
<li>Alcohol/benzodiazepine withdrawal: benzodiazepines (e.g. ${dr("lorazepam")}, ${dr("diazepam")}) are the drugs of choice ${r(2)} ${P("alcohol-adult", "Alcohol")}.</li>
</ul>
<h3>Supportive care ${r(1)} ${r(2)} ${r(4)}</h3>
<ul>
<li>Familiar staff, avoid ward moves, clock/calendar, reorientation, family visits; quiet, well-lit room; glasses, hearing aids, ear wax removal.</li>
<li>Hydration, nutrition, mobilise, sleep hygiene (no night-time obs/medication rounds where possible).</li>
<li>Avoid catheters, unnecessary lines and restraints; if restraint unavoidable — trained staff, family consent (Bhutan STG), release at least every 2 hours, document.</li>
</ul>
<h3>Distress or risk ${r(1)} ${r(2)}</h3>
<ul>
<li>De-escalate verbally first.</li>
<li>Then short-term ${dr("haloperidol")} (usually ≤1 week), lowest dose, titrate cautiously; avoid in Parkinson disease / Lewy body dementia. Atypicals (${dr("risperidone")}, ${dr("olanzapine")}, quetiapine) are alternatives in older people ${r(2)}.</li>
<li>Antipsychotics do not treat the cause and may prolong delirium — not routine ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("haloperidol"), "Short-term for distress/risk; Bhutan STG 5–15 mg IM/day in divided doses (agitated adults) " + r(4) + " — lowest dose in older people " + r(1), "Listed (5 mg/mL inj.) " + r(5)],
[dr("lorazepam"), "Alcohol/benzodiazepine withdrawal delirium " + r(2), "Listed (1 mg) " + r(5)],
["Quetiapine", "Atypical alternative (Parkinson disease: least extrapyramidal) " + r(2) + " " + LB.exp("PARKINSON CHOICE STANDARD"), "Listed (300 mg) " + r(5)],
[dr("thiamine"), "Alcohol, malnutrition, Wernicke " + r(2), LB.exp("CHECK NEML ENTRY")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Dementia:</b> delirium on top of dementia in up to 49% of admitted patients; new deterioration = delirium until proved otherwise ${r(2)}.</li>
<li><b>ICU:</b> use CAM-ICU or ICDSC; consider non-convulsive status ${r(1)} ${r(2)}.</li>
<li><b>Post-operative / hip fracture:</b> prevention bundle from admission ${r(1)} ${P("perioperative-care", "Perioperative care")}.</li>
<li><b>Younger adults:</b> usually drugs or a life-threatening illness ${r(2)}.</li>
<li><b>End of life:</b> see care of the dying ${r(1)} ${P("palliative-care", "Palliative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Agitated man day 3 after admission, tremor, sweating, tachycardia", "Alcohol withdrawal delirium — benzodiazepines, thiamine " + r(2) + " " + P("alcohol-adult", "Alcohol")],
["Quiet, sleepy woman labelled 'settled'", "Screen for hypoactive delirium (4AT) " + r(1)],
["Lewy body dementia, hallucinating, distressed", "Avoid haloperidol — non-drug measures; specialist advice " + r(1)],
["Positive urine dipstick, no urinary symptoms", "Do not assume UTI — look for other causes " + LB.exp("STANDARD — ASYMPTOMATIC BACTERIURIA") + " " + P("uti-adult", "UTI")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Falls, pressure ulcers, aspiration, dehydration, longer stay, new long-term care, later dementia and higher mortality; cognitive deficits may take weeks–months to clear ${r(1)} ${r(2)} ${P("pressure-ulcer", "Pressure ulcer")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>If delirium does not resolve: re-look for causes; assess for dementia ${r(1)}.</li><li>Record the diagnosis in notes and primary-care record; give family information ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("New confusion", [F.s("ABC, glucose, SpO2, vitals"), F.a, F.s("4AT (CAM-ICU in ICU)"), F.a, F.d("Score ≥4?"), F.a, F.b([["Yes", F.s("Delirium: drugs, infection, fluids, retention, bowels, pain, Na/Ca, withdrawal")], ["1–3", F.s("Possible cognitive impairment — reassess")]]), F.a, F.e("Non-drug care; haloperidol only for distress/risk")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sedating first", "Masks cause, worsens delirium, falls", "Find cause, de-escalate " + r(1)],
["'Just dementia'", "Missed acute illness", "Collateral history of change " + r(2)],
["Missing hypoactive form", "Higher risk, untreated", "Daily observation, 4AT " + r(1)],
["Benzodiazepine for non-withdrawal delirium", "Worsens confusion", "Reserve for withdrawal " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "4AT score suggesting delirium?", "4 or more.")}
${qa("Intern/MO", "Three commonest causes in older patients?", "Medications, dehydration, infection.")}
${qa("Registrar", "Signs suggesting Wernicke encephalopathy?", "Ophthalmoplegia and ataxia with confusion.")}
${qa("Specialist", "When are benzodiazepines first line in delirium?", "Alcohol or benzodiazepine withdrawal.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Delirium: prevention, diagnosis and management in hospital and long-term care (CG103, updated 2023), Recommendations. <a href="https://www.nice.org.uk/guidance/cg103/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional. Delirium. Full review Feb 2025, updated Nov 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">The 4AT — rapid clinical test for delirium (scoring). <a href="https://www.the4at.com/trythe4at" target="_blank" rel="noopener">the4at.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines — Psychiatry: Delirium.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE CG103", "<span class='pass'>Read</span>", "2023 update"], ["Merck delirium", "<span class='pass'>Read</span>", "Nov 2026"], ["4AT scoring", "<span class='pass'>Read</span>", "the4at.com"], ["Bhutan STG", "<span class='pass'>Read</span>", "Psychiatry"], ["Older-adult haloperidol dose", "<span class='unv'>Not in sources</span>", "Marked"]], "qc")}` }
]
});
})();
