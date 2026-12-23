/* Low albumin (hypoalbuminaemia): approach — NEW (batch N-240, 22 Dec 2026). Related: nephrotic-child, glomerular-adult, membranous-nephropathy, cirrhosis-adult, protein-losing-enteropathy, malnutrition-older, oedema-adult, ascites-approach, sepsis-adult, calcium-adult. Sources: no search run this batch for this topic — recalled from standard references (KDIGO 2021 glomerular disease: nephrotic definition, membranous anticoagulation; EASL 2018 decompensated cirrhosis: albumin after paracentesis &gt; 5 L 8 g/L, SBP 1.5 then 1 g/kg, HRS; ASPEN/GLIM: albumin not a malnutrition criterion), marked. Calculator: albcalc. */
registerPage({
id: "hypoalbuminaemia-approach",
title: "Low albumin (hypoalbuminaemia): approach",
subtitle: "Hypoalbuminaemia means serum albumin under 35 g/L (severe under 25). It is very common in hospital. It is usually a marker of illness rather than a disease to be treated with albumin. Causes: Inflammation or acute illness (negative acute-phase reactant; the commonest): sepsis, surgery, trauma, cancer; Reduced synthesis: cirrhosis or chronic liver disease; Losses: kidney (nephrotic syndrome: urine protein over 3.5 g/day or PCR over 300 mg/mmol, with oedema and high lipids), gut (protein-losing enteropathy), skin (burns), drains or ascites removal; Poor intake or malnutrition: a late and unreliable marker. Use clinical nutrition assessment, not albumin, to diagnose malnutrition; Dilution (fluids, pregnancy); Approach: check urine dipstick or PCR (nephrotic syndrome: refer, may need biopsy), LFT and INR (cirrhosis), CRP (inflammation), diet and weight history, GI symptoms (diarrhoea suggests PLE: stool alpha-1 antitrypsin). Consequences: oedema, ascites, altered drug binding (phenytoin: correct or measure free level), lower total calcium (use ionised calcium), poor prognosis. Treat the cause: Diuretics, ACEi or ARB for nephrotic syndrome; steroids or immunosuppression by histology; anticoagulation if albumin under 20–25 in membranous nephropathy; Nutrition support; IV albumin only for specific indications: large-volume paracentesis (8 g per litre removed if over 5 L), SBP (1.5 g/kg day 1, 1 g/kg day 3), hepatorenal syndrome with terlipressin. Not for correcting a low number in general.",
age: "Adults", specs: ["medicine","neph","gi"],
keywords: ["low albumin","hypoalbuminaemia","serum albumin below 35","negative acute phase reactant","nephrotic syndrome albumin","cirrhosis low albumin","protein-losing enteropathy","albumin not malnutrition marker","corrected calcium albumin","phenytoin low albumin","IV albumin indications","albumin paracentesis 8 g per litre"],
related: ["nephrotic-child","glomerular-adult","membranous-nephropathy","cirrhosis-adult","protein-losing-enteropathy","oedema-adult","ascites-approach","sepsis-adult","calcium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low albumin is mostly a marker of inflammation or illness; check urine protein (nephrotic), LFT/INR (cirrhosis), CRP, diet and gut losses; correct interpretation of calcium and phenytoin; treat the cause — IV albumin only for paracentesis, SBP and hepatorenal syndrome.${r(1,2,3)}</p>
<div class="glance">
<div><h4>&lt; 35</h4><p>Low.</p></div>
<div><h4>Commonest</h4><p>Inflammation.</p></div>
<div><h4>Urine</h4><p>Nephrotic?</p></div>
<div><h4>Liver</h4><p>Cirrhosis?</p></div>
<div><h4>Calcium</h4><p>Use ionised.</p></div>
<div><h4>IV albumin</h4><p>Specific uses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cirrhosis (alcohol, hepatitis B) and nephrotic syndrome are major causes in Bhutan; IV albumin is costly and limited — reserve for paracentesis, SBP and hepatorenal syndrome ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A prognostic marker more than a treatment target ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced hepatic synthesis, redistribution with capillary leak, or losses.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Albumin use in sepsis resuscitation.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oedema, ascites, features of cause.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Inflammation, cirrhosis, nephrotic, PLE, malnutrition, dilution.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine PCR, LFT, INR, CRP.</li><li>Stool alpha-1 antitrypsin if PLE suspected.</li></ul>
` },

{ id: "staging", title: "Albumin tool", html: `
<p>Enter values: the tool suggests the likely cause.</p>
<div class="calc" data-calc="albcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.${r(1)}</li><li>IV albumin by indication.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("albumin")} (specific indications); ${dr("furosemide")}; ${dr("spironolactone")}; ${dr("enalapril")} (proteinuria).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: physiological fall.</li><li>Older adults: illness and malnutrition overlap.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Albumin 18, PCR 600, oedema", "Nephrotic — renal referral"],["Albumin 24 post-op, CRP 220", "Inflammation — treat illness"],["Ca 1.95 with albumin 22", "Check ionised calcium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Oedema, thrombosis (nephrotic), drug toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat with cause-directed monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Albumin < 35", [F.s("Urine PCR, LFT, CRP"), F.a, F.d("Proteinuria > 300 mg/mmol?"), F.b([["Yes", F.e("Nephrotic: renal")], ["No", F.e("Liver, inflammation, gut, nutrition")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["IV albumin to correct number", "Cost, no benefit", "Indications only"],["Albumin = malnutrition", "Misdiagnosis", "Clinical assessment"],["Missing urine protein", "Missed nephrotic", "Dipstick"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in hospital?", "Inflammation/acute illness.")}
${qa("Intern/MO", "Paracentesis albumin?", "8 g per litre if &gt; 5 L.")}
${qa("Specialist", "Phenytoin issue?", "Free level higher.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2021 Glomerular diseases guideline (recalled, not searched this batch). <a href="https://kdigo.org/guidelines/gd/" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">EASL 2018 decompensated cirrhosis guideline (recalled). <a href="https://easl.eu/publication/easl-clinical-practice-guidelines-for-the-management-of-patients-with-decompensated-cirrhosis/" target="_blank" rel="noopener">EASL</a></li>
<li id="ref-3">GLIM criteria for malnutrition (recalled). <a href="https://www.espen.org/files/ESPEN-guidelines/GLIM_criteria_for_the_diagnosis_of_malnutrition.pdf" target="_blank" rel="noopener">ESPEN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, nephrotic thresholds, albumin indications", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "albcalc"]], "qc")}
` }
]
});
