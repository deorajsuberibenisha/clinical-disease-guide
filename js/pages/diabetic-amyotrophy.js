/* Diabetic amyotrophy (diabetic lumbosacral radiculoplexus neuropathy) — NEW (batch N-386, 22 Dec 2026). Related: diabetic-neuropathy, dm-adult, neuropathy-adult, sciatica-radiculopathy, cidp, brachial-plexopathy, meralgia-paresthetica, diabetes-older-adults, small-fibre-neuropathy, falls-older-adults. Sources (search summaries): StatPearls diabetic amyotrophy (NBK560491); Cochrane immunotherapy review (PMC6483238 — single IVMP trial n = 75 unpublished); Can J Neurol Sci open trial of methylprednisolone in LSRPN; MedLink diabetic amyotrophy; PMC3132276; population-based mortality study (AAN abstract). Pathology, demographics, clinical course, investigations, pain management, steroid use and recovery recalled, marked. Calculator: damcalc. */
registerPage({
id: "diabetic-amyotrophy",
title: "Diabetic amyotrophy (diabetic lumbosacral radiculoplexus neuropathy)",
subtitle: "Reviews (via search summary): subacute painful asymmetric lower-limb neuropathy associated with weight loss and type 2 diabetes; begins focally with pain (thigh) and evolves to widespread, often bilateral weakness; can be painless; increased mortality in population study relates to comorbidities, not the neuropathy; Cochrane — only one completed placebo-controlled IV methylprednisolone trial (n = 75), not fully published; open trial in non-diabetic LSRPN showed improvement — evidence weak. Recalled: microvasculitis of nerves; often older men with relatively well-controlled or newly diagnosed diabetes; severe thigh/hip/back pain, then proximal weakness (quadriceps, hip flexors), wasting, absent knee jerk, falls; weight loss often > 10 kg; may spread to other leg and arms; investigations — exclude lumbar radiculopathy (MRI spine), malignancy (weight loss), CIDP; NCS/EMG; CSF protein raised; management — pain control (gabapentin/pregabalin, amitriptyline, opioids short term), physiotherapy, walking aids, glucose control (avoid rapid tightening debates), steroids/IVMP considered in severe pain/progressive cases (raise glucose — insulin); recovery over months to 2 years, often incomplete; recurrence uncommon;",
age: "Adults with type 2 diabetes (often over 50)", specs: ["neuro","endo","medicine"],
keywords: ["diabetic amyotrophy","diabetic lumbosacral radiculoplexus neuropathy","DLRPN","Bruns-Garland syndrome","proximal diabetic neuropathy","thigh pain weakness diabetes","diabetic femoral neuropathy","weight loss leg weakness diabetes","diabetic plexopathy"],
related: ["diabetic-neuropathy","dm-adult","neuropathy-adult","sciatica-radiculopathy","cidp","brachial-plexopathy","meralgia-paresthetica","diabetes-older-adults","small-fibre-neuropathy","falls-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older person with type 2 diabetes develops severe pain in the hip or thigh, then wasting and weakness of the thigh muscles (difficulty climbing stairs, falls), often with marked weight loss — this is diabetic amyotrophy, an inflammation of the nerve roots and lumbosacral plexus; exclude a spinal cause and cancer, control pain (gabapentin or amitriptyline), start physiotherapy and walking aids, and reassure that most improve over months to two years, though often not completely.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Type 2 DM, &gt; 50.</p></div>
<div><h4>Start</h4><p>Thigh pain.</p></div>
<div><h4>Then</h4><p>Proximal weakness.</p></div>
<div><h4>Clue</h4><p>Weight loss.</p></div>
<div><h4>Exclude</h4><p>Spine, cancer.</p></div>
<div><h4>Course</h4><p>Slow recovery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, diabetes is increasingly common; a diabetic patient with thigh pain, weight loss and leg weakness should be referred to the physician at the regional or national referral hospital to exclude spine disease and cancer, while starting pain relief and physiotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 1% of people with diabetes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune-mediated microvasculitis causing ischaemic injury of lumbosacral roots, plexus and nerves.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit of IV methylprednisolone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe pain hip/thigh/back, often worse at night.</li><li>Quadriceps/hip flexor weakness, wasting, absent knee reflex.</li><li>Weight loss; may spread to other side.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lumbar radiculopathy/stenosis, malignant infiltration, CIDP, femoral neuropathy, hip disease, myopathy (statin, steroid).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c; ESR/CRP; screening for malignancy.</li><li>MRI lumbar spine ± plexus.</li><li>NCS/EMG; CSF if atypical.</li></ul>
` },

{ id: "staging", title: "Amyotrophy tool", html: `
<p>Enter features: the tool assesses likelihood and plan.</p>
<div class="calc" data-calc="damcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Neuropathic pain treatment; short-term opioids if needed.${r(1,2)}</li><li>Physiotherapy, walking aids, falls prevention.</li><li>Glycaemic control.</li><li>IV methylprednisolone in selected severe cases (specialist; monitor glucose).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gabapentin")}; ${dr("amitriptyline")}; ${dr("methylprednisolone")} (selected); ${dr("insulin_soluble")} for steroid hyperglycaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: falls, sedation from neuropathic agents.</li><li>Renal impairment: reduce gabapentin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thigh pain, 12 kg weight loss", "Exclude cancer, MRI, NCS"],["Severe pain despite gabapentin", "Add amitriptyline; specialist for steroids"],["Second leg involved", "Expected; continue rehab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, persistent weakness, chronic pain, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly early; rehabilitation progress.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetic with thigh pain/weakness", [F.s("Exclude spine, cancer"), F.a, F.d("NCS/EMG plexus pattern?"), F.b([["Yes", F.e("Pain control, rehab ± IVMP")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as sciatica", "Wrong treatment", "Check pattern"],["Missing cancer", "Delay", "Weight loss work-up"],["No falls plan", "Injury", "Walking aids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical muscles affected?", "Quadriceps and hip flexors.")}
${qa("Intern/MO", "Key associated symptom?", "Weight loss.")}
${qa("Specialist", "Pathology?", "Microvasculitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Diabetic amyotrophy (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560491/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cochrane — immunotherapy for diabetic amyotrophy (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6483238/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Clinical picture, steroid evidence", "<span class='warn'>Search summary</span>", "Reviews, Cochrane"],["Pathology, management detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "damcalc"]], "qc")}
` }
]
});
