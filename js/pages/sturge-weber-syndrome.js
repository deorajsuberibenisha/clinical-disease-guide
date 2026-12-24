/* Sturge–Weber syndrome — NEW (batch N-302, 22 Dec 2026). Related: vascular-malformations, birthmarks, neurocutaneous-syndromes, epilepsy-child, glaucoma, stroke-child, infantile-haemangioma, developmental-epileptic-encephalopathies, intellectual-disability-adult, headache-child. Sources (search summaries): Sabeti S et al. Consensus statement for the management of port-wine birthmarks in SWS (JAMA Dermatol 2021, PubMed 33175124 — PDL standard for all PWBs; earlier treatment better); Neurology/neuroimaging/ophthalmology consensus 2021 (PMC9107097 — screening MRI sensitivity 25% in 32 high-risk children); Italian multidisciplinary consensus 2025 (Orphanet J Rare Dis, PMC11740666 — GNAQ/GNA11 somatic mutations; glaucoma, epilepsy, neuroimaging, anaesthesia); Sturge-Weber Foundation consensus 2018. Risk figures, aspirin, antiseizure choices, surgery recalled, marked. Calculator: swscalc. */
registerPage({
id: "sturge-weber-syndrome",
title: "Sturge–Weber syndrome",
subtitle: "A sporadic neurocutaneous disorder caused by somatic activating GNAQ (rarely GNA11) mutations (via search summary). Triad: Facial capillary malformation (port-wine birthmark), typically in the forehead or upper eyelid (V1) distribution; Leptomeningeal angiomatosis, causing seizures (often starting in infancy), hemiparesis, stroke-like episodes, headaches and developmental delay; Ocular involvement: glaucoma (congenital or later) and choroidal haemangioma; Risk: forehead or V1, hemifacial or bilateral port-wine birthmarks carry a high risk (recalled about 10–35%); isolated lower-face marks are low risk. Screening (via search summary; 2021 neurology, neuroimaging and ophthalmology consensus): contrast MRI in high-risk infants. Early MRI sensitivity is low (25% in one series), so a normal early scan does not exclude SWS; repeat or follow clinically. Lifelong regular eye pressure checks. Management (recalled except where marked): Seizures: prompt antiseizure medication (levetiracetam, oxcarbazepine), with a seizure action plan and rescue benzodiazepine; Low-dose aspirin is widely used to reduce stroke-like episodes and seizures (observational evidence); Refractory focal epilepsy: hemispherectomy or resection; Glaucoma: topical agents and surgery; Port-wine birthmark: early pulsed dye laser, the standard regardless of size, location or colour, with better outcomes when started young (via search summary); Developmental, educational and psychological support; neurology, ophthalmology and dermatology team; Anaesthesia precautions;",
age: "Infants and children (lifelong)", specs: ["paeds","neuro","derm","eye"],
keywords: ["Sturge-Weber syndrome","port-wine birthmark forehead V1","leptomeningeal angiomatosis","GNAQ somatic mutation","infant seizures facial birthmark","glaucoma port-wine stain","contrast MRI screening infant","low-dose aspirin Sturge-Weber","pulsed dye laser port-wine","hemiparesis stroke-like episodes child","hemispherectomy refractory epilepsy","choroidal haemangioma"],
related: ["vascular-malformations","birthmarks","neurocutaneous-syndromes","epilepsy-child","glaucoma","stroke-child","infantile-haemangioma","developmental-epileptic-encephalopathies","intellectual-disability-adult","headache-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with a port-wine birthmark on the forehead or upper eyelid (V1), hemiface or both sides of the face is at risk of Sturge–Weber syndrome — arrange contrast MRI (a normal early scan does not exclude it) and eye pressure checks for glaucoma, give a seizure action plan, treat seizures promptly (many centres add low-dose aspirin), start pulsed dye laser early for the birthmark, and coordinate neurology, ophthalmology and dermatology care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Skin</h4><p>V1 port-wine.</p></div>
<div><h4>Brain</h4><p>Leptomeningeal angioma.</p></div>
<div><h4>Eye</h4><p>Glaucoma.</p></div>
<div><h4>Gene</h4><p>GNAQ (somatic).</p></div>
<div><h4>Screen</h4><p>MRI + IOP.</p></div>
<div><h4>Laser</h4><p>Early PDL.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with forehead port-wine stains should be referred to JDWNRH paediatrics and ophthalmology for eye pressure checks and MRI; pulsed dye laser may require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 20,000–50,000 births ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Somatic GNAQ mutation in embryonic vascular progenitors → capillary-venous malformations, venous stasis, cortical ischaemia, calcification.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of MRI; aspirin use.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Birthmark, seizures, hemiparesis, headache, visual field loss, glaucoma, learning difficulties.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Isolated port-wine stain, Klippel–Trenaunay, PHACE syndrome, other vascular malformations.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast MRI brain, ophthalmology with IOP, EEG if seizures.</li></ul>
` },

{ id: "staging", title: "SWS risk tool", html: `
<p>Tick findings: the tool estimates risk and actions.</p>
<div class="calc" data-calc="swscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Seizure control, aspirin, glaucoma care, laser, support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("aspirin")} (low dose); ${dr("timolol")} (glaucoma); ${dr("acetazolamide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: highest seizure onset risk in first 2 years.</li><li>Adolescents: headache, mood, glaucoma later.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn with forehead port-wine stain", "IOP check, MRI planning, seizure education"],["Clusters of seizures + hemiparesis", "Admit, antiseizure, aspirin, neurology"],["Refractory epilepsy", "Epilepsy surgery evaluation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Epilepsy, hemiparesis, glaucoma, blindness, intellectual disability, soft tissue hypertrophy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology and ophthalmology lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant facial port-wine birthmark", [F.s("Location"), F.a, F.d("Forehead/V1, hemifacial or bilateral?"), F.b([["Yes", F.e("High risk — MRI, IOP, seizure plan")], ["No", F.e("Low risk — dermatology, laser")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal early MRI = no SWS", "False reassurance", "Repeat/follow"],["No eye checks", "Glaucoma blindness", "Regular IOP"],["Delaying laser", "Thicker lesions", "Early PDL"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "GNAQ (somatic).")}
${qa("Intern/MO", "High-risk birthmark location?", "Forehead/upper eyelid (V1).")}
${qa("Specialist", "Laser of choice?", "Pulsed dye laser.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sabeti S et al. PWB in SWS consensus (JAMA Dermatol 2021) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33175124/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SWS neurology/imaging/ophthalmology consensus (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9107097/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Italian multidisciplinary SWS consensus (2025) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11740666/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, MRI, laser", "<span class='warn'>Search summary</span>", "Consensus"],["Risk figures, aspirin, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "swscalc"]], "qc")}
` }
]
});
