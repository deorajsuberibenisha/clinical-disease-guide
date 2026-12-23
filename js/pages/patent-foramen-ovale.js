/* Patent foramen ovale (PFO) and PFO-associated stroke — NEW (batch N-214, 22 Dec 2026). Related: stroke-adult, transient-ischaemic-attack, septal-child, af-adult, vte-adult, headache-adult, echocardiogram-interpretation, inherited-thrombophilia, left-ventricular-thrombus, stroke-rehab. Sources (search summaries): ESO 2024 PFO guideline and summaries (ESC Cardiopractice "PFO in cryptogenic stroke: to close or not to close"; Region H research ESO guideline record; Bern BORIS 196870; Orbi Liège PFO review; BVS mdl-38752755; PMC11569559; Front Cardiovasc Med 2024 mini-review): age 18–60 with possible/probable PFO-related stroke by PASCAL — PFO closure plus antiplatelet, strong recommendation moderate evidence; against closure when unlikely unless high probability; insufficient evidence &gt; 60 or &lt; 18; PASCAL combines RoPE (≥ 7 high) with large shunt and/or ASA; RoPE 10-point index, age contributes most; DAPT then SAPT after closure; against long-term anticoagulation without other indication; AHA/ASA similar for 18–60; SCAI 2022. Prevalence, bubble study, other PFO associations, complications recalled, marked. Calculator: ropecalc. */
registerPage({
id: "patent-foramen-ovale",
title: "Patent foramen ovale (PFO) and PFO-associated stroke",
subtitle: "A patent foramen ovale is present in about 25% of adults, because the fetal interatrial flap failed to fuse. It is usually harmless, but it can allow paradoxical embolism (venous clot crossing to the systemic circulation). It is linked to cryptogenic (ESUS) stroke in younger adults, decompression illness in divers, migraine with aura and platypnoea–orthodeoxia. Detect it with transthoracic or transoesophageal echo with an agitated saline bubble study and Valsalva, or transcranial Doppler. High-risk anatomy is a large shunt or atrial septal aneurysm. For a young adult with stroke: complete the work-up first (vascular imaging, prolonged rhythm monitoring for AF, thrombophilia where relevant, DVT search). The RoPE score (10 points; younger age and no vascular risk factors score higher) estimates the probability that the PFO is causal. The PASCAL classification combines RoPE (≥ 7 = high) with high-risk anatomy to grade the link as unlikely, possible or probable. ESO 2024 and AHA/ASA 2021: for patients aged 18–60 with possible or probable PFO-related stroke, PFO closure plus antiplatelet therapy is recommended over antiplatelet therapy alone (strong, moderate quality evidence). Closure is not suggested when the link is unlikely. After closure, give DAPT then single antiplatelet therapy. Long-term anticoagulation is not suggested unless there is another indication. Evidence over 60 is insufficient. Closure complications include new AF (usually transient), device erosion or thrombus, and procedural complications. Incidental PFO needs no treatment.",
age: "Adults", specs: ["cardio","neuro"],
keywords: ["patent foramen ovale","PFO","cryptogenic stroke young","PFO closure","paradoxical embolism","RoPE score","PASCAL classification","bubble study","atrial septal aneurysm","ESUS young adult","ESO 2024 PFO guideline","migraine with aura PFO"],
related: ["stroke-adult","transient-ischaemic-attack","septal-child","af-adult","vte-adult","headache-adult","echocardiogram-interpretation","inherited-thrombophilia","left-ventricular-thrombus","stroke-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Age 18–60 with possible/probable PFO-related stroke (PASCAL): closure + antiplatelet (strong); not if unlikely; DAPT then SAPT; no routine anticoagulation; insufficient evidence &gt; 60.${r(1,2)}</p>
<div class="glance">
<div><h4>Prevalence</h4><p>~25%.</p></div>
<div><h4>Detect</h4><p>Bubble study.</p></div>
<div><h4>Score</h4><p>RoPE + anatomy.</p></div>
<div><h4>Close</h4><p>18–60, possible/probable.</p></div>
<div><h4>After</h4><p>DAPT → SAPT.</p></div>
<div><h4>Incidental</h4><p>Leave.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bubble-contrast echo can be done at JDWNRH; device closure requires referral abroad — complete stroke work-up (including Holter) before referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PFO prevalence is higher in young cryptogenic stroke ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Right-to-left shunt during Valsalva allows venous emboli to reach brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age limits and SCAI vs ESO thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stroke/TIA in young adult, often cortical/posterior circulation, sometimes after Valsalva.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AF, dissection, thrombophilia, vasculitis, cardiac tumour, small vessel disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI, vascular imaging, ECG, prolonged monitoring.</li><li>TTE/TOE with bubble study; leg venous Doppler.</li></ul>
` },

{ id: "staging", title: "RoPE tool", html: `
<p>Enter details: the tool calculates RoPE and PASCAL category.</p>
<div class="calc" data-calc="ropecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiplatelet therapy for all.</li><li>Closure for 18–60 possible/probable PASCAL.${r(1)}</li><li>DAPT then SAPT post-closure.${r(1)}</li><li>Anticoagulation only with other indication (e.g. DVT).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("apixaban")} (if DVT/PE).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Over 60: individualise.</li><li>Divers with DCI: consider closure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35-year-old, cortical infarct, large shunt", "PASCAL probable — closure"],["65-year-old, hypertension, small PFO", "Unlikely — antiplatelet"],["PFO + DVT + stroke", "Anticoagulate; discuss closure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent stroke; post-closure AF, device thrombus, erosion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo after closure; antiplatelet continuation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young cryptogenic stroke", [F.s("Full work-up, bubble study"), F.a, F.d("PASCAL possible/probable, 18–60?"), F.b([["Yes", F.e("Closure + antiplatelet")], ["No", F.e("Antiplatelet alone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Closing incidental PFO", "Procedural harm", "Only PFO-related stroke"],["Skipping AF monitoring", "Wrong cause", "Prolonged monitoring"],["Anticoagulating all", "Bleeding", "Antiplatelet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test for PFO?", "Bubble contrast echo.")}
${qa("Intern/MO", "RoPE high score?", "≥ 7.")}
${qa("Specialist", "ESO closure group?", "18–60, possible/probable PFO-related stroke.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC Cardiopractice. PFO in cryptogenic stroke — ESO 2024 summary (via search summary). <a href="https://www.escardio.org/Councils/Council-for-Cardiology-Practice-(CCP)/Cardiopractice/Patent-foramen-ovale-in-patients-with-cryptogenic-stroke-to-close-or-not-to-close" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESO guidelines on PFO (Region H record) (via search summary). <a href="https://research.regionh.dk/da/publications/european-stroke-organisation-eso-guidelines-on-the-diagnosis-and-/" target="_blank" rel="noopener">ESO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Closure recommendation, PASCAL/RoPE, antithrombotics, age limits", "<span class='warn'>Search summary</span>", "ESO 2024"],["Prevalence, bubble study, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ropecalc"]], "qc")}
` }
]
});
