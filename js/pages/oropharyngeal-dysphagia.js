/* Oropharyngeal dysphagia and swallow screening — NEW (batch N-266, 22 Dec 2026). Related: achalasia-dysphagia, aspiration-pneumonia, stroke-adult, parkinsons-adult, mnd-adult, dementia-adult, enteral-tube-feeding, malnutrition-older, oral-cancer, aphasia-dysarthria. Sources (search summaries): ESSD white paper on screening and non-instrumental assessment for dysphagia in adults (Dysphagia 2021): any failed item = positive screen → referral; ESSD/EUGMS white paper — oropharyngeal dysphagia as a geriatric syndrome (2016); ESSD bolus viscosity white paper (2016): increasing viscosity reduces airway invasion, needs standardised terminology; ESSD head and neck cancer white paper (2020). VFSS/FEES, IDDSI levels, stroke NBM-until-screen, PEG in dementia (NICE NG97, AGS 2014) and risk feeding recalled, marked. Calculator: dysphagiascreencalc. */
registerPage({
id: "oropharyngeal-dysphagia",
title: "Oropharyngeal dysphagia and swallow screening",
subtitle: "Difficulty starting a swallow or moving food from the mouth into the oesophagus. Common after stroke (up to 50%), in Parkinson's, MND, dementia, head and neck cancer, frailty and older age (ESSD/EUGMS: a geriatric syndrome). It leads to aspiration pneumonia, malnutrition, dehydration and death. Features: coughing or choking during or after swallowing, wet or gurgly voice, nasal regurgitation, food sticking in the throat, prolonged meals, drooling, weight loss, recurrent chest infections. Silent aspiration (no cough) is common. Versus oesophageal dysphagia: food sticks lower (retrosternal) after swallowing. Progressive dysphagia for solids suggests a stricture or cancer (urgent endoscopy). Screening (ESSD 2021 white paper): Screen everyone at risk (e.g. all stroke patients before ANY oral intake, including medicines) with a validated bedside screen (e.g. water swallow test, volume-viscosity swallow test V-VST, GUSS); Any failed item is a positive screen: nil by mouth for food, fluids and oral medicines, and refer for SLT assessment; Check level of consciousness and posture first; Instrumental assessment: videofluoroscopy (VFSS) or fibreoptic endoscopic evaluation of swallowing (FEES) to see aspiration and test strategies. Management (SLT-led, multidisciplinary): Texture modification using IDDSI levels (thickened fluids, levels 1–4; modified diets, levels 3–7). ESSD: increasing bolus viscosity reduces airway invasion; Postural strategies (chin tuck, head turn), small sips, upright 90° for meals and 30 minutes after; Swallowing exercises and rehabilitation; Oral hygiene (reduces aspiration pneumonia); Medicines review: liquid forms or alternatives; don't crush modified-release tablets; review sedatives and anticholinergics; Nutrition: dietitian; NG tube if unsafe for over a few days (e.g. acute stroke); PEG for long-term needs (not recommended in advanced dementia; careful feeding is preferred); Treat the cause (e.g. myasthenia, Parkinson's medicine timing); Risk feeding (eating and drinking with acknowledged risks): a shared decision in palliative or end-of-life care;",
age: "Adults (especially older adults)", specs: ["gi","rehab","neuro"],
keywords: ["oropharyngeal dysphagia","swallow screen","bedside water swallow test","volume viscosity swallow test","silent aspiration","videofluoroscopy FEES","IDDSI levels texture modified diet","thickened fluids","stroke dysphagia nil by mouth","dysphagia older adults geriatric syndrome","PEG dementia not recommended","risk feeding eating with acknowledged risk"],
related: ["achalasia-dysphagia","aspiration-pneumonia","stroke-adult","parkinsons-adult","mnd-adult","dementia-adult","enteral-tube-feeding","oral-cancer","aphasia-dysarthria"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Screen at-risk patients (all stroke patients) before any oral intake; a failed screen = nil by mouth including tablets + SLT referral; watch for silent aspiration; confirm with VFSS/FEES; manage with IDDSI texture modification, posture, oral care, medicine review and nutrition support (NG short term, PEG long term — not in advanced dementia).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Before intake.</p></div>
<div><h4>Fail</h4><p>NBM + SLT.</p></div>
<div><h4>Silent</h4><p>No cough.</p></div>
<div><h4>Texture</h4><p>IDDSI.</p></div>
<div><h4>Mouth</h4><p>Oral care.</p></div>
<div><h4>Dementia</h4><p>No PEG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thickened fluids can be made with local foods (thick porridge, mashed rice, ezay-free soft foods); train nurses and families in simple water swallow screens on stroke wards and in oral hygiene to cut aspiration pneumonia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, under-recognised, preventable harm ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired oral bolus control, delayed swallow reflex, reduced laryngeal elevation and closure, weak pharyngeal clearance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening tools; thickened fluid evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough/choke, wet voice, recurrent pneumonia, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Oesophageal dysphagia, globus, odynophagia, xerostomia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bedside screen, SLT clinical assessment, VFSS/FEES; endoscopy if oesophageal features.</li></ul>
` },

{ id: "staging", title: "Swallow screen tool", html: `
<p>Enter screen findings: the tool advises next steps.</p>
<div class="calc" data-calc="dysphagiascreencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SLT-led texture, posture, rehabilitation, nutrition.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review all oral medicines (liquids, patches, alternatives); avoid crushing MR tablets.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parkinson's: time levodopa doses to meals; dispersible forms.</li><li>Head and neck cancer: pre-radiotherapy swallow exercises.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stroke patient asks for tea before screen", "NBM until screened"],["Advanced dementia, coughing with meals", "Careful hand feeding, risk feeding discussion — not PEG"],["Wet voice after water test", "Failed — SLT assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, malnutrition, dehydration, choking.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>SLT review; weight; chest infections.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("At-risk patient", [F.s("Alert and upright?"), F.a, F.d("Pass bedside screen?"), F.b([["Yes", F.e("Oral intake, monitor")], ["No", F.e("NBM incl. meds → SLT ± VFSS/FEES")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Oral tablets before swallow screen", "Aspiration", "Screen first"],["Relying on cough reflex", "Silent aspiration missed", "Formal assessment"],["Ignoring oral hygiene", "More pneumonia", "Twice-daily mouth care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Silent aspiration?", "Aspiration without cough.")}
${qa("Intern/MO", "Failed screen?", "NBM incl. meds, SLT referral.")}
${qa("Specialist", "Instrumental tests?", "VFSS and FEES.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESSD white paper: screening and non-instrumental assessment for dysphagia in adults (2021) (via search summary). <a href="https://link.springer.com/article/10.1007/s00455-021-10283-7" target="_blank" rel="noopener">Dysphagia</a></li>
<li id="ref-2">Baijens LW, et al. ESSD/EUGMS: oropharyngeal dysphagia as a geriatric syndrome (2016) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27785002/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Newman R, et al. ESSD white paper: bolus viscosity (2016) (via search summary). <a href="https://link.springer.com/doi/10.1007/s00455-016-9696-8" target="_blank" rel="noopener">Dysphagia</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, viscosity, geriatric syndrome", "<span class='warn'>Search summary</span>", "ESSD papers"],["VFSS/FEES, IDDSI, PEG, risk feeding", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dysphagiascreencalc"]], "qc")}
` }
]
});
