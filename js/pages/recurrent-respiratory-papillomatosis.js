/* Recurrent respiratory papillomatosis (RRP) — NEW (batch N-315, 22 Dec 2026). Related: hoarseness-laryngeal, stridor-approach-child, croup-child, anogenital-warts, hpv-vaccination, laryngeal-cancer, vocal-fold-nodules-polyps, laryngotracheal-stenosis, asthma-child, laryngomalacia. Sources (search summaries): RRP reviews (PMC5824106 Laryngoscope IO 2018 — surgical excision standard with adjuvants; juvenile < 12 more aggressive; 4.4 procedures/year; KTP over CO2 for office); Benedict & Derkay 2021 (PMC8035938); bevacizumab and HPV vaccination review 2025 (PMC11867566 — systemic bevacizumab most promising; local injection with KTP effective; Gardasil 6/11/16/18); Frontiers Pediatr 2019. Presentation, transmission, tracheostomy, malignancy recalled, marked. Calculator: rrpcalc. */
registerPage({
id: "recurrent-respiratory-papillomatosis",
title: "Recurrent respiratory papillomatosis (RRP)",
subtitle: "Benign but recurrent HPV 6/11 papillomas of the larynx and airway. Forms (via search summary): juvenile-onset (before 12) is more aggressive, needing about 4.4 procedures per year and sometimes debulking every 4–6 weeks; adult-onset disease also occurs. Presentation (recalled): progressive hoarseness, then stridor and airway obstruction in a young child, often misdiagnosed as asthma or croup. Transmission is usually vertical, from maternal genital warts. Treatment (via search summary): Surgical debulking is standard (microdebrider or laser, preserving normal tissue); KTP laser favoured for office treatment; Adjuvants: bevacizumab (systemic or intralesional) is the most promising; HPV vaccination (Gardasil covers 6/11) may help disease control and is key for prevention; Recalled: avoid tracheostomy if possible (distal spread); rare malignant transformation (HPV 11, smoking); population HPV vaccination is reducing juvenile cases.",
age: "Children (2–5 years) and adults", specs: ["ent","paeds"],
keywords: ["recurrent respiratory papillomatosis","laryngeal papilloma HPV 6 11","progressive hoarseness child stridor","juvenile-onset RRP","microdebrider laser debulking","bevacizumab papillomatosis","HPV vaccine Gardasil RRP","maternal genital warts vertical transmission","misdiagnosed asthma croup hoarse child","tracheostomy distal spread","KTP laser office","airway obstruction child papilloma"],
related: ["hoarseness-laryngeal","stridor-approach-child","croup-child","anogenital-warts","hpv-vaccination","laryngeal-cancer","vocal-fold-nodules-polyps","laryngotracheal-stenosis","asthma-child","laryngomalacia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young child with progressive hoarseness and later stridor — often treated as asthma or croup — may have recurrent respiratory papillomatosis (HPV 6/11): refer for laryngoscopy, plan repeated airway-preserving debulking (microdebrider/laser), add bevacizumab for frequent recurrence, avoid tracheostomy where possible, and promote HPV vaccination.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>HPV 6/11.</p></div>
<div><h4>Child</h4><p>Hoarse → stridor.</p></div>
<div><h4>Course</h4><p>Recurrent.</p></div>
<div><h4>Surgery</h4><p>Debulking.</p></div>
<div><h4>Adjuvant</h4><p>Bevacizumab.</p></div>
<div><h4>Prevent</h4><p>HPV vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HPV vaccination is part of the national programme; children with persistent hoarseness should have laryngoscopy at JDWNRH ENT; laser and bevacizumab may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest benign laryngeal tumour of childhood ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HPV infects basal epithelial cells; latent virus in normal mucosa causes recurrence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adjuvant choice; vaccine efficacy as treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hoarseness, weak cry, stridor, dyspnoea, recurrent 'croup'.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vocal nodules, croup, asthma, subglottic stenosis, laryngeal web.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Flexible laryngoscopy, microlaryngoscopy + biopsy (HPV typing), chest CT if distal.</li></ul>
` },

{ id: "staging", title: "RRP tool", html: `
<p>Enter course: the tool suggests adjuvant need.</p>
<div class="calc" data-calc="rrpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Debulking + adjuvants.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Bevacizumab (specialist); HPV vaccine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy with warts: caesarean not routinely protective (recalled).</li><li>Adults: smoking cessation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old 'asthma' with hoarse voice", "Laryngoscopy"],["Surgery every 6 weeks", "Bevacizumab"],["Lung nodules", "Distal spread — oncology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, voice damage, distal spread, malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular laryngoscopy; voice therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent hoarseness in child", [F.s("Laryngoscopy"), F.a, F.d("Papillomas?"), F.b([["Yes", F.e("Debulking; adjuvant if frequent")], ["No", F.e("Nodules/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as asthma", "Airway crisis", "Hoarseness = scope"],["Aggressive laser", "Webbing/stenosis", "Preserve tissue"],["Early tracheostomy", "Distal spread", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Virus types?", "HPV 6 and 11.")}
${qa("Intern/MO", "Child presentation?", "Hoarseness then stridor.")}
${qa("Specialist", "Promising adjuvant?", "Bevacizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RRP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5824106/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">RRP bevacizumab and HPV vaccine review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11867566/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Benedict & Derkay RRP perspective (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8035938/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, adjuvants", "<span class='warn'>Search summary</span>", "Reviews"],["Transmission, tracheostomy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rrpcalc"]], "qc")}
` }
]
});
