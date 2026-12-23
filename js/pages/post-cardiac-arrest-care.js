/* Post-cardiac arrest care — NEW (batch N-199, 22 Dec 2026). Related: arrest-adult, acs-adult, ventricular-tachycardia, shock-adult, mechanical-ventilation, brain-death, organ-donation, coma-adult, syncope-adult, difficult-airway. Sources (search summaries): Nolan JP, et al. ERC and ESICM guidelines 2025: post-resuscitation care (Resuscitation 2025;215 Suppl 1:110809; Intensive Care Med 2025;51:2213–2288; PubMed 41123621; Resus Council UK node 36441; HealthManagement summary; public comments PDF; Lund records): "temperature control" replaces TTM — active fever prevention ≤ 37.5 °C for ≥ 72 h; routine hypothermia not recommended; SpO2 94–98% (100% initially until reliable); pulse oximetry may overestimate in darker skin; prognostication applies to all unconscious patients with specified indicators/timing for imaging and SSEP; motor GCS &lt; 6 at ≥ 72 h threshold (review). ERC-ESICM 2022 temperature control (PubMed 35089409; fever &gt; 37.7). Frontiers 2026 review: MAP 60–65. MAP ≥ 65, normocapnia PaCO2 4.5–6 kPa, angiography for STEMI, CT for cause, glucose 7.8–10, seizure treatment, multimodal prognostication (bilateral absent pupillary/corneal reflexes, N20 absent, NSE &gt; 60, diffuse anoxic injury, malignant EEG), ICD, rehab recalled, marked. Calculator: roscbundle. */
registerPage({
id: "post-cardiac-arrest-care",
title: "Post-cardiac arrest care",
subtitle: "After return of spontaneous circulation (ROSC), the post-cardiac arrest syndrome combines brain injury, myocardial dysfunction, ischaemia-reperfusion injury and the persisting cause. ERC-ESICM 2025 emphasises an ABCDE bundle. Secure the airway and ventilate to normocapnia. Target SpO2 94–98% after an initial 100% until saturation is reliable. Avoid hypotension (MAP ≥ 65 mmHg) and do a 12-lead ECG. Send for urgent coronary angiography if there is ST elevation or high suspicion of coronary occlusion, and CT head and chest if the cause is unclear. Prevent fever (≤ 37.5 °C) for at least 72 hours in patients who remain comatose, replacing routine targeted hypothermia. Control glucose, seizures and sedation. Do not prognosticate before 72 hours after ROSC, off confounding sedation. Use a multimodal approach (clinical exam, EEG, SSEP, NSE, CT/MRI). Plan rehabilitation, ICD assessment, and organ donation discussions when appropriate.",
age: "Adults (principles apply to children)", specs: ["emerg","medicine","cardio","picu"],
keywords: ["post-cardiac arrest care","ROSC","post-resuscitation care","temperature control after cardiac arrest","fever prevention 72 hours","targeted temperature management","neuroprognostication","coronary angiography after arrest","SpO2 94-98 after arrest","post-cardiac arrest syndrome","hypoxic brain injury","ERC ESICM 2025"],
related: ["arrest-adult","acs-adult","ventricular-tachycardia","shock-adult","mechanical-ventilation","coma-adult","syncope-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Temperature control = active fever prevention ≤ 37.5 °C for ≥ 72 h; routine hypothermia not recommended;${r(1,2)} SpO₂ 94–98%;${r(1)} prognostication framework for all unconscious patients.${r(2)}</p>
<div class="glance">
<div><h4>Airway</h4><p>Normocapnia.</p></div>
<div><h4>O₂</h4><p>SpO₂ 94–98%.</p></div>
<div><h4>BP</h4><p>MAP ≥ 65.</p></div>
<div><h4>Heart</h4><p>ECG, cath.</p></div>
<div><h4>Temp</h4><p>No fever 72 h.</p></div>
<div><h4>Prognosis</h4><p>≥ 72 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ICU beds and coronary angiography are limited to JDWNRH; regional hospitals should stabilise with oxygen titration, MAP support, fever prevention (paracetamol, cooling) and glucose control before transfer ${LB.loc()}. Avoid early withdrawal decisions before 72 hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most deaths after ROSC are from withdrawal of life-sustaining treatment for brain injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Global ischaemia-reperfusion: brain oedema, myocardial stunning, SIRS-like vasoplegia, coagulopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MAP target (≥ 65 vs higher); hypothermia vs normothermia.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Coma, myoclonus/seizures, shock, arrhythmias, fever, hyper/hypoglycaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Causes to identify: ACS, arrhythmia, PE, hypoxia, haemorrhage, electrolyte, toxins, tamponade, tension pneumothorax, intracranial haemorrhage.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG, echo, ABG, lactate, U&E, Mg, glucose, troponin, toxicology.</li><li>CT head ± CTPA/chest; coronary angiography as indicated.</li><li>EEG, SSEP, NSE, MRI for prognostication.</li></ul>
` },

{ id: "staging", title: "ROSC bundle tool", html: `
<p>Enter values: the tool checks targets.</p>
<div class="calc" data-calc="roscbundle"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway/ventilation: intubate if comatose; normocapnia; SpO₂ 94–98%.${r(1)}</li><li>Circulation: MAP ≥ 65, noradrenaline/inotropes; urgent PCI for STEMI.</li><li>Temperature: prevent fever ≥ 72 h.${r(1,2)}</li><li>Glucose 7.8–10 mmol/L; treat seizures; avoid prophylactic anticonvulsants.</li><li>Prognostication ≥ 72 h, multimodal, off sedation.${r(2)}</li><li>Rehab, ICD assessment, family support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("noradrenaline")}; ${dr("paracetamol")}; ${dr("levetiracetam")}; ${dr("midazolam")}; ${dr("amiodarone_iv")}; ${dr("aspirin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: avoid fever; normothermia/hypothermia per PICU protocol.</li><li>Pregnancy: left uterine displacement, obstetric team.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ROSC, STEMI on ECG", "Emergency PCI"],["Day 2, comatose, family asks prognosis", "Too early — reassess ≥ 72 h"],["Myoclonus after arrest", "EEG; distinguish Lance-Adams"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic brain injury, recurrent arrest, multiorgan failure, aspiration pneumonia, cognitive impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cognitive and emotional screening; rehabilitation; secondary prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ROSC", [F.s("ABCDE; ECG"), F.a, F.d("STEMI?"), F.b([["Yes", F.e("PCI; ICU bundle")], ["No", F.e("CT if unclear; ICU; fever prevention; prognosticate ≥ 72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Hyperoxia/hypoxia", "Brain injury", "SpO₂ 94–98%"],["Early prognosis", "Self-fulfilling", "≥ 72 h, multimodal"],["Fever ignored", "Worse outcome", "Active prevention"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SpO₂ target after ROSC?", "94–98%.")}
${qa("Intern/MO", "Temperature goal?", "Prevent fever (≤ 37.5 °C) ≥ 72 h.")}
${qa("Specialist", "Earliest prognostication?", "≥ 72 hours after ROSC.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ERC/ESICM guidelines 2025: post-resuscitation care (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41123621/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Resuscitation Council UK: post-resuscitation care 2025 (via search summary). <a href="https://www.resus.org.uk/node/36441" target="_blank" rel="noopener">RCUK</a></li>
<li id="ref-3">Post-resuscitation care review (Frontiers 2026) (via search summary). <a href="https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2026.1775538/full" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fever prevention 72 h, SpO₂, prognostication scope", "<span class='warn'>Search summary</span>", "ERC-ESICM 2025"],["MAP, PaCO₂, prognostic criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "roscbundle"]], "qc")}
` }
]
});
