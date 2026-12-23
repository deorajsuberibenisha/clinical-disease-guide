/* Anaemia of chronic kidney disease — NEW (batch N-189, 22 Dec 2026). Related: ckd-adult, diabetic-kidney-disease, dialysis-adult, iron-studies-interpretation, anaemia-adult, ckd-mineral-bone-disorder, transfusion-adult, kidney-transplant-adult, ckd-child. Sources (search summaries): KDIGO 2026 Clinical Practice Guideline for anemia in CKD (Kidney Int Jan 2026, doi 10.1016/j.kint.2025.06.006; KDIGO guideline PDF and executive summary; 2024 public review draft; PubMed 41485807; KDIGO announcement; KDOQI US commentary 2026; NephJC; NEJM Journal Watch): updates 2012; scope diagnosis/evaluation, iron, ESA and HIF-PHI use, transfusion; uncertainties about long-term HIF-PHI risks vs ESA; US higher ferritin practice; PIVOTAL (2141 incident HD): proactive IV iron vs reactive (ferritin &lt; 200 or TSAT &lt; 20%) — less ESA, modest Hb advantage. UK Kidney Association 2025 anaemia update (PubMed 40240983). Hb target 100–115 g/L, avoid &gt; 130 (TREAT/CHOIR/CREATE), iron when ferritin ≤ 500 and TSAT ≤ 30% (2012), oral iron trial 1–3 months non-dialysis, check B12/folate, ESA hyporesponsiveness causes, hypertension/pure red cell aplasia with ESA, avoid transfusion in transplant candidates recalled, marked. Calculator: ckdanaemiacalc. */
registerPage({
id: "anaemia-of-ckd",
title: "Anaemia of chronic kidney disease",
subtitle: "Anaemia is common once eGFR falls below 45 and almost universal in kidney failure. It is caused by relative erythropoietin deficiency, functional and absolute iron deficiency, inflammation (hepcidin), blood loss and shortened red cell survival. It contributes to fatigue, reduced exercise tolerance and LV hypertrophy. Evaluate and treat iron deficiency first (ferritin, TSAT), using oral iron in non-dialysis CKD and IV iron in haemodialysis (proactive IV iron, PIVOTAL). Start an erythropoiesis-stimulating agent (ESA) when Hb stays low despite iron, aiming for about 100–115 g/L and avoiding > 130 g/L (stroke and thrombosis risk). The KDIGO 2026 anaemia guideline updates the 2012 guidance, including HIF-prolyl hydroxylase inhibitors.",
age: "Adults and children with CKD stages 3–5D", specs: ["neph","medicine"],
keywords: ["anaemia of CKD","renal anaemia","erythropoietin deficiency","erythropoiesis-stimulating agent","ESA","epoetin","darbepoetin","IV iron dialysis","ferritin TSAT CKD","HIF-PHI roxadustat","haemoglobin target CKD","KDIGO 2026 anemia"],
related: ["ckd-adult","diabetic-kidney-disease","dialysis-adult","iron-studies-interpretation","anaemia-adult","ckd-mineral-bone-disorder","transfusion-adult","kidney-transplant-adult","ckd-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">KDIGO 2026 updates iron, ESA, HIF-PHI and transfusion guidance;${r(1)} proactive IV iron in haemodialysis reduces ESA needs;${r(2)} long-term HIF-PHI vs ESA risks remain uncertain.${r(1)}</p>
<div class="glance">
<div><h4>When</h4><p>eGFR &lt; 45.</p></div>
<div><h4>Check</h4><p>Ferritin, TSAT.</p></div>
<div><h4>Iron</h4><p>Oral / IV.</p></div>
<div><h4>ESA</h4><p>If Hb low despite iron.</p></div>
<div><h4>Target</h4><p>~100–115 g/L.</p></div>
<div><h4>Avoid</h4><p>Hb &gt; 130.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check Hb at least yearly in CKD 3 and 3-monthly in CKD 4–5/dialysis; treat iron deficiency first (oral ferrous salts, IV iron sucrose at dialysis units) ${LB.loc()}. Epoetin is available at JDWNRH dialysis — monitor BP, as ESAs can worsen hypertension ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence rises from ~15% in CKD 3 to &gt; 50% in CKD 5 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced erythropoietin, hepcidin-mediated iron restriction, inflammation, uraemic marrow suppression, blood loss (dialysis, GI).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ferritin/TSAT thresholds and upper limits; HIF-PHI place.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, dyspnoea, poor exercise tolerance, angina, cognitive slowing, pallor.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GI blood loss, B12/folate deficiency, haemolysis, myeloma, hypothyroidism, hyperparathyroidism-related marrow fibrosis, aluminium toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, reticulocytes, ferritin, TSAT, B12, folate, CRP.</li><li>Stool occult blood/endoscopy if iron deficient without cause.</li><li>PTH; SPEP if unexplained.</li></ul>
` },

{ id: "staging", title: "CKD anaemia tool", html: `
<p>Enter values: the tool suggests iron and ESA steps.</p>
<div class="calc" data-calc="ckdanaemiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Correct iron deficiency: oral iron (non-dialysis) for 1–3 months; IV iron if ineffective or on haemodialysis.${r(2)}</li><li>ESA when Hb persistently &lt; ~100 g/L despite iron, after weighing risks; target ~100–115 g/L, never aim &gt; 130 g/L.</li><li>HIF-PHI (roxadustat, daprodustat) as alternative where approved.${r(1)}</li><li>Transfuse only for symptomatic severe anaemia (avoid sensitisation in transplant candidates).</li><li>ESA hyporesponse: check iron, inflammation, blood loss, hyperparathyroidism, adequacy of dialysis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ferrous")}; ${dr("iron_sucrose")}; ${dr("epoetin")}; ${dr("folic_acid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Malignancy/stroke history: caution with ESA.</li><li>Children: higher Hb targets per age.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HD patient Hb 85, ferritin 150, TSAT 15%", "IV iron, then ESA if still low"],["Hb 128 on epoetin", "Reduce/hold ESA"],["Poor ESA response", "Iron, CRP, blood loss, PTH, dialysis adequacy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>LV hypertrophy, heart failure, transfusion sensitisation; ESA — hypertension, thrombosis, stroke, pure red cell aplasia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb monthly when adjusting ESA, then 3-monthly; iron studies 3-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CKD with Hb low", [F.s("Exclude other causes; ferritin/TSAT"), F.a, F.d("Iron deficient?"), F.b([["Yes", F.e("Oral/IV iron")], ["No / Hb still low", F.e("ESA to Hb ~100–115")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ESA before iron repletion", "Poor response", "Iron first"],["Targeting normal Hb", "Stroke, thrombosis", "Avoid &gt; 130"],["Assuming CKD explains all anaemia", "Missed GI cancer", "Investigate iron loss"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main mechanism?", "Erythropoietin deficiency.")}
${qa("Intern/MO", "First step before ESA?", "Correct iron deficiency.")}
${qa("Specialist", "Why avoid high Hb targets?", "Increased stroke and thrombotic events.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2026 Clinical Practice Guideline for anemia in CKD — executive summary (via search summary). <a href="https://kdigo.org/wp-content/uploads/2026/01/KDIGO-2026-Anemia-in-CKD-Guideline-Executive-Summary.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">NephJC. KDIGO anemia guideline discussion (PIVOTAL) (via search summary). <a href="https://www.nephjc.com/news/kdigo-anemia?rq=kdigo+anemia" target="_blank" rel="noopener">NephJC</a></li>
<li id="ref-3">UK Kidney Association guideline update: anaemia of CKD (PubMed 40240983) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40240983/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["KDIGO 2026 scope, PIVOTAL, HIF-PHI uncertainty", "<span class='warn'>Search summary</span>", "KDIGO 2026"],["Hb target, iron thresholds, ESA risks", "<span class='warn'>Recalled</span>", "Marked — verify against KDIGO 2026"],["Calculator", "<span class='pass'>Tested</span>", "ckdanaemiacalc"]], "qc")}
` }
]
});
