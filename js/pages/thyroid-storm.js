/* Thyroid storm — NEW (batch N-196, 22 Dec 2026). Related: thyroid-adult, thyroid-pregnancy, thyroid-function-tests, af-adult, hf-adult, myxoedema-coma, sepsis-adult, delirium-adult, adrenal-insufficiency, subacute-thyroiditis. Sources (search summaries): Satoh T, et al. Guidelines for management of thyroid storm from Japan Thyroid Association and Japan Endocrine Society (1st edn, Endocr J 2016;63:1025–1064; PubMed 27746415; J-STAGE; Twinkle repository; PMC5770119 + table 1): mortality ~11% in 356 Japanese patients; 14–15 recommendations on antithyroid drugs, inorganic iodide, corticosteroids, beta-blockers, organ failure; PTU recommended; beta-1-selective/ultrashort-acting (landiolol, esmolol) favoured; prospective registry (PubMed 38454797; JCEM 2024): 30-day mortality 5.5%; APACHE II ≥ 12 mortality higher when guidelines not followed (50% vs 4.7%); BWPS widely used (PMC10977538 comparative review; PMC11651683). ATA 2016 hyperthyroidism guideline, BWPS ≥ 45 / 25–44 impending, PTU 500–1000 mg load then 250 mg 4-hourly, iodine ≥ 1 h after thionamide, hydrocortisone 100 mg 8-hourly, propranolol 60–80 mg 4-hourly, cholestyramine, plasmapheresis/thyroidectomy refractory, avoid aspirin recalled, marked. Calculator: bwpscalc. */
registerPage({
id: "thyroid-storm",
title: "Thyroid storm",
subtitle: "Thyroid storm is life-threatening decompensated thyrotoxicosis. It is usually triggered in untreated or undertreated Graves' disease by infection, surgery, trauma, childbirth, iodine contrast, amiodarone or stopping antithyroid drugs. Features are fever, tachycardia or AF, heart failure, agitation, delirium or coma, vomiting, diarrhoea and jaundice. Diagnosis is clinical, supported by the Burch-Wartofsky Point Scale (≥ 45 highly suggestive) or the Japan Thyroid Association criteria. Even treated, mortality is about 10%. Treat in HDU/ICU: a beta-blocker (propranolol, or esmolol or landiolol if heart failure), a thionamide (PTU preferred; carbimazole if unavailable), then inorganic iodine at least 1 hour after the thionamide, plus hydrocortisone, cooling (paracetamol, not aspirin), fluids and treatment of the trigger. Plan definitive therapy afterwards.",
age: "Adults (any age)", specs: ["endo","medicine","emerg","picu"],
keywords: ["thyroid storm","thyrotoxic crisis","Burch-Wartofsky","thyrotoxicosis emergency","propylthiouracil","Lugol iodine","propranolol thyrotoxicosis","landiolol","hydrocortisone thyroid storm","Graves decompensated","amiodarone thyrotoxicosis","thyrotoxic heart failure"],
related: ["thyroid-adult","thyroid-pregnancy","thyroid-function-tests","af-adult","hf-adult","myxoedema-coma","sepsis-adult","delirium-adult","adrenal-insufficiency","subacute-thyroiditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mortality ~11% in Japanese series;${r(1)} PTU preferred; landiolol/esmolol favoured in heart failure;${r(1,2)} following guidelines improves survival in severe cases.${r(2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Infection, surgery.</p></div>
<div><h4>Signs</h4><p>Fever, AF, delirium.</p></div>
<div><h4>Score</h4><p>BWPS ≥ 45.</p></div>
<div><h4>Block</h4><p>Beta-blocker.</p></div>
<div><h4>Stop</h4><p>PTU → iodine.</p></div>
<div><h4>Plus</h4><p>Hydrocortisone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Treat on clinical grounds — do not wait for thyroid function results; propranolol, carbimazole and hydrocortisone are available, while PTU and Lugol's iodine may need to be sourced through JDWNRH pharmacy ${LB.loc()}. Consider in febrile patients with AF and a goitre, especially postpartum or after surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in 1–2% of hospitalised thyrotoxic patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rapid rise in free hormone or tissue sensitivity with adrenergic surge; multiorgan decompensation (CNS, cardiovascular, GI-hepatic, thermoregulation).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Scoring systems (BWPS vs JTA); PTU vs methimazole.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hyperpyrexia, tachycardia &gt; 140, AF, heart failure, agitation, psychosis, seizures, coma, vomiting, diarrhoea, jaundice; goitre, eye signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, NMS, serotonin syndrome, malignant hyperthermia, sympathomimetic toxicity, phaeochromocytoma crisis, heat stroke.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FT4, FT3, TSH (do not delay treatment); FBC, U&E, LFT, glucose, calcium, cortisol.</li><li>ECG, CXR, cultures; echo if heart failure.</li><li>Calculate BWPS.</li></ul>
` },

{ id: "staging", title: "Burch-Wartofsky tool", html: `
<p>Select findings: the tool totals the BWPS.</p>
<div class="calc" data-calc="bwpscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>HDU/ICU; oxygen, fluids, cooling, paracetamol (avoid aspirin).</li><li>Beta-blocker: propranolol; esmolol/landiolol if heart failure.${r(1,2)}</li><li>Thionamide: PTU (blocks T4→T3) or carbimazole.${r(1)}</li><li>Inorganic iodine (Lugol's/SSKI) ≥ 1 hour after thionamide.</li><li>Hydrocortisone IV.</li><li>Treat trigger; refractory — plasmapheresis, early thyroidectomy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")}; ${dr("carbimazole")}; ${dr("hydrocortisone_iv")}; ${dr("paracetamol")}; ${dr("dexamethasone")}; propylthiouracil, Lugol's iodine, esmolol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: PTU in first trimester; obstetric ICU.</li><li>Amiodarone-induced: type-specific therapy, steroids for type 2.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Postpartum woman, fever 40°C, AF 160, confused", "Thyroid storm — treat now"],["Asthma + storm", "Esmolol/landiolol or diltiazem"],["Hepatic failure", "Caution PTU; plasmapheresis, surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, arrhythmia, shock, multiorgan failure, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Taper iodine/steroids; definitive therapy (radioiodine or thyroidectomy) once euthyroid.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thyrotoxic, febrile, decompensated", [F.s("BWPS; HDU"), F.a, F.d("BWPS ≥ 45?"), F.b([["Yes", F.e("Beta-blocker, PTU, iodine (1 h later), hydrocortisone")], ["25–44", F.e("Impending — treat aggressively")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iodine before thionamide", "Fuels hormone synthesis", "Thionamide first"],["Waiting for TFTs", "Delay", "Clinical diagnosis"],["Aspirin for fever", "Displaces T4", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest underlying disease?", "Graves' disease.")}
${qa("Intern/MO", "Score?", "Burch-Wartofsky Point Scale.")}
${qa("Specialist", "Why PTU preferred?", "Also blocks peripheral T4 to T3 conversion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Satoh T, et al. JTA/JES guidelines for thyroid storm (Endocr J 2016) (via search summary). <a href="https://www.jstage.jst.go.jp/article/endocrj/63/12/63_EJ16-0336/_article" target="_blank" rel="noopener">J-STAGE</a></li>
<li id="ref-2">Prospective registry: Japanese thyroid storm guidelines are useful (PubMed 38454797) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38454797/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Diagnostic criteria and scoring systems for thyroid storm (PMC10977538) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10977538/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mortality, PTU, beta-blocker choice, guideline benefit", "<span class='warn'>Search summary</span>", "JTA/JES 2016 + registry"],["BWPS cut-offs, doses, iodine timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bwpscalc"]], "qc")}
` }
]
});
