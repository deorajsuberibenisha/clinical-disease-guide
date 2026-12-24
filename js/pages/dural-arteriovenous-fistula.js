/* Dural arteriovenous fistula (dAVF) — NEW (batch N-308, 22 Dec 2026). Related: cerebral-avm, intracerebral-haemorrhage, tinnitus, cavernous-sinus-thrombosis, cerebral-venous-thrombosis, thyroid-eye-disease, ocular-motor-palsies, epilepsy-adult, dementia-adult, headache-adult. Sources (search summaries): Borden/Cognard classification reviews (PMC5435465, PubMed 28204584, PubMed 7862961 Cognard 1995 — type III haemorrhage 40%, IV 65%); PMC8985683 (benign Borden I/Cognard I–IIa vs aggressive Borden II–III/Cognard IIb–V; CVD annual haemorrhage 8%, NHND 6–15%); benign may be observed, aggressive treated. Aetiology, clinical presentations, imaging, treatment modalities recalled, marked. Calculator: davfcalc. */
registerPage({
id: "dural-arteriovenous-fistula",
title: "Dural arteriovenous fistula (dAVF)",
subtitle: "An abnormal connection between dural arteries and dural venous sinuses or cortical veins. Usually acquired (e.g. after sinus thrombosis, trauma or surgery), in middle-aged and older adults (recalled). Presentation (recalled): Pulsatile tinnitus (transverse-sigmoid sinus); Red eye, chemosis, proptosis and diplopia (carotid-cavernous fistula); Headache; Haemorrhage, venous hypertension with dementia-like cognitive decline, seizures or myelopathy (spinal dAVF); Classification (via search summary): Borden and Cognard, by venous drainage. Benign: Borden I, Cognard I/IIa (no cortical venous drainage); low haemorrhage risk; may be observed; Aggressive: Borden II–III, Cognard IIb–V (cortical venous drainage); annual haemorrhage about 8% and non-haemorrhagic neurological deficit 6–15%. Should be treated; Diagnosis: MRI/MRA or CTA (dilated cortical veins; recalled), but catheter angiography (DSA) is the gold standard. Treatment (recalled): endovascular embolisation (transarterial with liquid embolics or transvenous), surgical disconnection, or radiosurgery. Follow-up angiography.",
age: "Adults (40–60s typically)", specs: ["neuro","surg"],
keywords: ["dural arteriovenous fistula","pulsatile tinnitus","Borden Cognard classification","cortical venous drainage haemorrhage","carotid-cavernous fistula red eye","venous hypertension dementia reversible","spinal dural AV fistula myelopathy","digital subtraction angiography","endovascular embolisation onyx","transverse sigmoid sinus fistula","after venous sinus thrombosis","intracranial haemorrhage cause"],
related: ["cerebral-avm","intracerebral-haemorrhage","tinnitus","cavernous-sinus-thrombosis","cerebral-venous-thrombosis","thyroid-eye-disease","ocular-motor-palsies","epilepsy-adult","dementia-adult","headache-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pulsatile tinnitus, a red bulging eye, or unexplained haemorrhage, seizures or progressive cognitive decline in an adult can be due to a dural arteriovenous fistula — image with MRI/MRA or CTA and confirm with catheter angiography; fistulas with cortical venous drainage (Borden II–III, Cognard IIb–V) carry about 8% annual haemorrhage risk and need endovascular or surgical treatment, whereas benign types can be observed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Pulsatile tinnitus.</p></div>
<div><h4>Classify</h4><p>Borden/Cognard.</p></div>
<div><h4>Danger</h4><p>Cortical drainage.</p></div>
<div><h4>Risk</h4><p>~8%/yr bleed.</p></div>
<div><h4>Gold test</h4><p>DSA.</p></div>
<div><h4>Treat</h4><p>Embolisation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT/MR angiography is available at JDWNRH; catheter angiography and embolisation require referral abroad — prioritise referral for aggressive (cortical drainage) fistulas ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>10–15% of intracranial vascular malformations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sinus thrombosis/venous hypertension → angiogenesis → AV shunting; cortical venous reflux causes haemorrhage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Natural history estimates.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bruit, tinnitus, eye signs, focal deficits, cognitive decline.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AVM, idiopathic intracranial hypertension (tinnitus), thyroid eye disease, CVT, dementia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI/MRA, CTA, DSA.</li></ul>
` },

{ id: "staging", title: "dAVF tool", html: `
<p>Choose drainage pattern: the tool classifies risk.</p>
<div class="calc" data-calc="davfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe benign; treat aggressive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antiseizure drugs if seizures (${dr("levetiracetam")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal dAVF: progressive myelopathy in older men.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pulsatile tinnitus + normal exam", "MRA/CTA; DSA if suspicious"],["Benign type with intolerable tinnitus", "Consider treatment"],["Rapid dementia + dilated veins on MRI", "Urgent DSA — treat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, venous infarction, visual loss, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging for benign types (change in drainage).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected dAVF", [F.s("MRA/CTA → DSA"), F.a, F.d("Cortical venous drainage?"), F.b([["Yes", F.e("Treat (embolisation/surgery)")], ["No", F.e("Observe; treat if symptoms intolerable")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing pulsatile tinnitus", "Missed fistula", "Image"],["Treating CCF as conjunctivitis", "Visual loss", "Look for chemosis/bruit"],["Labelling dementia", "Missed reversible cause", "Look at MRI veins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom?", "Pulsatile tinnitus.")}
${qa("Intern/MO", "High-risk feature?", "Cortical venous drainage.")}
${qa("Specialist", "Classifications?", "Borden, Cognard.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">dAVF classification review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8985683/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cognard classification (1995) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/7862961/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">dAVF natural history (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28204584/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, risk", "<span class='warn'>Search summary</span>", "Reviews"],["Presentations, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "davfcalc"]], "qc")}
` }
]
});
