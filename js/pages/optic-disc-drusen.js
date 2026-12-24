/* Optic disc drusen (pseudopapilloedema) — NEW (batch N-305, 22 Dec 2026). Related: idiopathic-intracranial-hypertension, visual-field-defects, ischaemic-optic-neuropathy, optic-neuritis, headache-child, headache-adult, sudden-vision-loss, glaucoma, retinal-vein-occlusion, low-vision. Sources (search summaries): Malmqvist L et al. The Optic Disc Drusen Studies Consortium recommendations for diagnosis of ODD using OCT (J Neuroophthalmol 2018;38:299–307 — scan protocol, nomenclature; EDI-OCT improved deep ODD visualisation; follow slowly progressive field defects); review PMC7946029 (fundoscopy unreliable; field defects up to 87% in adults). Prevalence, B-scan, FAF, CT, complications, IOP drops recalled, marked. Calculator: oddcalc. */
registerPage({
id: "optic-disc-drusen",
title: "Optic disc drusen (pseudopapilloedema)",
subtitle: "Calcified acellular deposits in the optic nerve head. Common (recalled about 1–2% of people; often bilateral; familial). They cause an elevated, lumpy disc (pseudopapilloedema) that may be mistaken for true papilloedema; fundoscopy cannot reliably tell them apart (via search summary). Imaging (via search summary; ODDS Consortium 2018 recommendations): EDI-OCT of the optic nerve head is the most sensitive test: signal-poor cores with hyperreflective margins; Recalled: B-scan ultrasound (hyperechoic, persists at low gain); fundus autofluorescence for superficial drusen; CT shows calcification; Visual field defects (enlarged blind spot, arcuate or nasal defects) occur in up to 87% of adults and progress slowly, so follow-up perimetry is needed (via search summary). Complications (recalled): non-arteritic anterior ischaemic optic neuropathy, peripapillary choroidal neovascularisation, retinal vascular occlusions. No proven treatment; IOP-lowering drops are sometimes used for progressive field loss (recalled). Key action: if there is ANY doubt between drusen and papilloedema with headache or other features, investigate for raised intracranial pressure (MRI or MRV, lumbar puncture).",
age: "Children and adults", specs: ["eye","neuro"],
keywords: ["optic disc drusen","pseudopapilloedema","EDI-OCT optic nerve head","ODDS consortium","B-scan ultrasound drusen","fundus autofluorescence drusen","enlarged blind spot visual field","papilloedema versus pseudopapilloedema","NAION drusen","peripapillary choroidal neovascularisation","buried drusen children","headache disc swelling child"],
related: ["idiopathic-intracranial-hypertension","visual-field-defects","ischaemic-optic-neuropathy","optic-neuritis","headache-child","headache-adult","sudden-vision-loss","glaucoma","retinal-vein-occlusion","low-vision"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A lumpy, elevated optic disc may be drusen rather than papilloedema — confirm with EDI-OCT (or B-scan ultrasound/autofluorescence), check visual fields because most adults develop slowly progressive defects, and if there is headache, visual obscurations, or any doubt, investigate for raised intracranial pressure first.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>~1–2%.</p></div>
<div><h4>Mimics</h4><p>Papilloedema.</p></div>
<div><h4>Best test</h4><p>EDI-OCT.</p></div>
<div><h4>Fields</h4><p>Defects ≤ 87%.</p></div>
<div><h4>Risk</h4><p>NAION.</p></div>
<div><h4>Doubt</h4><p>Exclude raised ICP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, OCT and B-scan are available at JDWNRH eye department; a child with swollen-looking discs and headache should still be assessed for raised intracranial pressure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common benign finding with field risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired axonal transport in small scleral canals → calcified deposits.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of IOP-lowering for field loss.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; transient obscurations; field loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Papilloedema, optic disc oedema (NAION, optic neuritis), tilted disc, myelinated fibres.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EDI-OCT, B-scan, autofluorescence, perimetry; MRI/LP if papilloedema possible.</li></ul>
` },

{ id: "staging", title: "ODD tool", html: `
<p>Tick findings: the tool suggests next steps.</p>
<div class="calc" data-calc="oddcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm, monitor fields, manage complications.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("timolol")} sometimes for progressive field loss (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: buried drusen — frequent papilloedema mimic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child, headache, elevated discs", "OCT; if unclear MRI/LP"],["Drusen + sudden altitudinal loss", "NAION"],["Progressive field loss", "Specialist review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Field loss, NAION, CNV, vascular occlusion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Perimetry and OCT every 1–2 years (recalled).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elevated optic discs", [F.s("Symptoms of raised ICP?"), F.a, F.d("Yes or uncertain?"), F.b([["Yes", F.e("MRI/MRV ± LP")], ["No", F.e("EDI-OCT/B-scan: drusen? fields")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming drusen with headache", "Missed raised ICP", "Investigate"],["Unneeded LP for obvious drusen", "Harm", "OCT first"],["No field follow-up", "Missed loss", "Perimetry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mimic of?", "Papilloedema.")}
${qa("Intern/MO", "Best imaging?", "EDI-OCT.")}
${qa("Specialist", "Ischaemic complication?", "NAION.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ODDS Consortium recommendations (2018) (via search summary). <a href="https://discovery.ucl.ac.uk/10043997/" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">ODD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7946029/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ODD imaging review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7813448/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["OCT diagnosis, fields", "<span class='warn'>Search summary</span>", "ODDS"],["Prevalence, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "oddcalc"]], "qc")}
` }
]
});
