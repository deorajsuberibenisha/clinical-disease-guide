/* Necrolytic migratory erythema — NEW (batch N-448, 22 Dec 2026). Related: glucagonoma, neuroendocrine-tumours, zinc-deficiency, psoriasis, erythroderma, skin-cancer, nail-disorders, paraneoplastic-syndromes, vitamin-b12-deficiency, scurvy-pellagra. Sources (search summaries): PMC3797362 case report and OncoTargets Ther 2014 10.2147/OTT.S66285 (low amino acid, zinc and essential fatty acid levels in patients with the rash; a patient first treated for zinc deficiency dermatitis before glucagon testing; zinc by any route may clear the erythema but so may hydration or intravenous amino or fatty acids, so zinc deficiency is not the sole cause; amino and fatty acid supplementation beneficial mainly in metastatic disease and not a substitute for tumour removal); MSD/Merck Manuals professional glucagonoma pages, updated 2024-2026 (serum glucagon with computed tomography and endoscopic ultrasound; levels above 1000 pg/mL in most, with moderate elevations in renal insufficiency, pancreatitis, severe stress and fasting; surgical resection for localised disease, chemotherapy for metastatic disease, octreotide or lanreotide to suppress glucagon and reverse anorexia and weight loss, with supplemental pancreatic enzymes; surgical cure when detected early; slow growth with 15-year survival common). The morphology and migratory behaviour of the rash, its flexural and periorificial distribution, the associated tongue, nail, hair, weight, diabetes and thrombosis findings, the common misdiagnoses including stopping at a normal zinc level, the diagnostic rule, and the limits of biopsy recalled, marked. Calculator: nmecalc. */
registerPage({
id: "necrolytic-migratory-erythema",
title: "Necrolytic migratory erythema",
subtitle: "Case reports and manual sources (via search summary): diagnosis rests on checking serum glucagon and using computed tomography and endoscopic ultrasound to localise the tumour, with most patients with glucagonoma having glucagon levels above 1000 pg/mL though moderate elevations occur in renal insufficiency, acute pancreatitis, severe stress and fasting; low amino acid, zinc and essential fatty acid levels are described in patients with the rash, and one case report shows how easily this is missed, a patient first being treated for zinc deficiency dermatitis before glucagon testing led to the diagnosis; treatment comprises surgical resection for localised disease, chemotherapy for metastatic disease, and octreotide or lanreotide to suppress glucagon production, octreotide also helping weight loss since it may quickly reverse the anorexia and weight loss caused by the catabolic effect of glucagon excess, though because it reduces pancreatic enzyme secretion patients using it may also need supplemental pancreatic enzymes; locally applied, oral or parenteral zinc may cause the erythema to disappear, but resolution may occur after simple hydration or intravenous administration of amino or fatty acids, suggesting that the erythema is not solely caused by zinc deficiency, and amino acid and fatty acid supplementation is described as beneficial in some cases, mainly when metastatic disease is present, and is not a substitute for tumour removal; when detected early a glucagonoma is surgically curable, and these tumours are slow-growing with 15-year survival common. Recalled: the rash is the reason the diagnosis is ever made, because it usually precedes any other sign by months or years, and its appearance is characteristic — annular and polycyclic erythematous plaques that begin in the groins, perineum, buttocks and around the mouth and in the skin folds, spread outwards with a crusted, eroded, scaly advancing edge and central clearing or bronzing, and move from site to site over days, blistering superficially before crusting, which is why the word migratory is in the name; the accompanying signs are a beefy red sore tongue with angular cheilitis, brittle nails and hair loss, weight loss, new diabetes that is usually mild, and a venous thrombosis risk that is high enough that unprovoked deep vein thrombosis or pulmonary embolism alongside a rash should raise the question; the commonest clinical errors are to treat it for months as eczema, psoriasis, candidiasis or zinc deficiency, and to stop at a normal zinc level, so the rule is that any migratory annular eroded rash in the flexures with weight loss, a sore red tongue or new diabetes deserves a fasting serum glucagon, and that a raised glucagon needs pancreatic imaging rather than repeat dermatological treatment; the rash often improves dramatically after tumour resection or with a somatostatin analogue, and biopsy is helpful but can be non-specific, so a negative biopsy should not stop the endocrine work-up.",
age: "Adults, usually middle-aged and older", specs: ["derm","onc","endo"],
keywords: ["necrolytic migratory erythema","glucagonoma rash","migratory annular flexural rash","sore red tongue with weight loss","new diabetes with a rash","raised serum glucagon","rash treated as eczema for months","zinc deficiency mimic"],
related: ["glucagonoma","neuroendocrine-tumours","zinc-deficiency","psoriasis","erythroderma","skin-cancer","nail-disorders","paraneoplastic-syndromes","vitamin-b12-deficiency","scurvy-pellagra"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An annular, eroded, crusted rash that starts in the groins, perineum and around the mouth, migrates from site to site with central clearing, alongside weight loss, a beefy red sore tongue or new diabetes, is necrolytic migratory erythema — send a fasting serum glucagon; a normal zinc level does not exclude it, and months of treating it as eczema or candidiasis is the usual error.${r(1,2)}</p>
<div class="glance">
<div><h4>Rash</h4><p>Moves.</p></div>
<div><h4>Edge</h4><p>Eroded, crusted.</p></div>
<div><h4>Tongue</h4><p>Beefy red.</p></div>
<div><h4>Sugar</h4><p>Often new.</p></div>
<div><h4>Test</h4><p>Glucagon.</p></div>
<div><h4>Then</h4><p>Image pancreas.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any migratory annular eroded rash in the flexures with weight loss, a sore red tongue or new diabetes deserves a fasting serum glucagon rather than another course of antifungal or steroid cream. A normal ${dr("zinc")} level does not exclude it, and a non-specific biopsy should not stop the endocrine work-up. A raised glucagon needs pancreatic imaging ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The cutaneous marker of glucagonoma, usually preceding other signs ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glucagon excess drives catabolism with depletion of amino acids, zinc and essential fatty acids, causing epidermal necrolysis; zinc deficiency alone does not explain it, since the rash may clear with hydration or amino acid infusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The relative contribution of zinc, amino acid and fatty acid deficiency.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Annular and polycyclic plaques in the groins, perineum, buttocks, skin folds and around the mouth, with an eroded crusted advancing edge and central clearing or bronzing, migrating over days.</li><li>Beefy red sore tongue, angular cheilitis, brittle nails, hair loss.</li><li>Weight loss, new and usually mild diabetes, and a high risk of venous thrombosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Zinc deficiency (acrodermatitis)", "Low zinc; responds fully to zinc"],["Pellagra", "Photodistributed; niacin deficiency"],["Flexural psoriasis", "Well-demarcated, not migratory"],["Candidal intertrigo", "Satellite pustules; responds to antifungals"],["Pemphigus foliaceus", "Direct immunofluorescence positive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting serum glucagon — most glucagonomas exceed 1000 pg/mL; moderate rises occur in renal insufficiency, pancreatitis, severe stress and fasting.</li><li>Computed tomography and endoscopic ultrasound to localise the tumour.</li><li>Zinc, amino acids, essential fatty acids, glucose, full blood count; skin biopsy, recognising it may be non-specific.</li></ul>
` },

{ id: "staging", title: "Necrolytic migratory erythema tool", html: `
<p>Enter glucagon and note features: the tool separates the mimics and sets the next step.</p>
<div class="calc" data-calc="nmecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical resection for localised disease — early detection means surgical cure.${r(1,2)}</li><li>${dr("octreotide")} or lanreotide to suppress glucagon, which also reverses anorexia and weight loss; add pancreatic enzyme supplements, since pancreatic enzyme secretion falls.</li><li>Chemotherapy for metastatic disease.</li><li>${dr("zinc")}, amino acid and fatty acid supplementation as supportive measures, mainly in metastatic disease, not as a substitute for tumour removal.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical treatment alone does not work; the rash follows the glucagon.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with renal insufficiency or pancreatitis: glucagon may be moderately raised without a tumour.</li><li>Patients with unprovoked venous thrombosis and a rash: consider this diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal zinc level", "Does not exclude it — send glucagon"],["Non-specific biopsy", "Continue the endocrine work-up"],["No tumour found on imaging", "Repeat with endoscopic ultrasound and functional imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Venous thromboembolism, malnutrition and cachexia, secondary skin infection, diabetes, metastatic disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-resection glucagon and imaging surveillance; these tumours are slow-growing with 15-year survival common.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Migratory annular eroded flexural rash with weight loss", [F.s("Fasting serum glucagon; zinc, glucose; skin biopsy"), F.a, F.d("Glucagon markedly raised?"), F.b([["Yes", F.e("Image the pancreas: resection if localised, somatostatin analogue otherwise")], ["No", F.e("Zinc deficiency, pellagra, psoriasis or candidiasis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Months of antifungal or steroid cream", "Curable tumour grows", "Send glucagon early"],["Stopping at a normal zinc level", "Diagnosis missed", "Zinc does not exclude it"],["Accepting a non-specific biopsy", "Work-up abandoned", "Biopsy is often non-specific"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which tumour causes it?", "Glucagonoma.")}
${qa("Intern/MO", "Which test makes the diagnosis?", "Fasting serum glucagon.")}
${qa("Specialist", "Why does zinc not fully explain the rash?", "It can clear with hydration or amino acid infusion alone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Necrolytic migratory erythema case report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3797362" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual Professional. Glucagonoma (via search summary). <a href="https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/glucagonoma" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis by glucagon and imaging, thresholds and confounders, treatment including octreotide and enzymes, role of zinc and amino acids, prognosis", "<span class='warn'>Search summary</span>", "Case reports/MSD"],["Rash morphology and migration, associated tongue, nail, weight, diabetes and thrombosis findings, misdiagnoses and biopsy limits", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nmecalc"]], "qc")}
` }
]
});
