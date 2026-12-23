/* Haemoglobin HPLC/electrophoresis: interpreting thalassaemia and variants — NEW (batch N-233, 22 Dec 2026). Related: beta-thalassaemia, thal-child, sickle-cell-disease, anaemia-adult, iron-studies-interpretation, genetic-counselling, preconception-care, antenatal-care, fbc-interpretation, peripheral-blood-film. Sources (search summaries): Omani study (PMC3074904): iron deficiency lowers HbA2; two carriers rose above 3.5% after iron; 3.5% cut-off validated without iron deficiency; north Indian cohorts (PMC4377338, PMC3028946, PMC3086853): HbA2 lower with IDA, some opposite findings; cut-off variation ≥ 3.3, ≥ 3.5, ≥ 4.0%; borderline HbA2 causes (mild β mutations, co-inherited α/δ, IDA); factors affecting HbA2 (PMC10772521, unimi review): δ variants, α-thal, triple-α, variants, IDA, hyperthyroidism — do not label carrier on HbA2 alone; HbE and Hb Lepore co-elute with HbA2; HbA2′ variant may cause underdiagnosis; UK NHS SCT antenatal laboratory handbook: total HbA2 ≥ 3.5% → possible β-thal risk; low MCH with HbA2 &lt; 3.5% → iron deficiency or α+ thal. Normal values, HbS/HbE percentages, HbF causes, Mentzer, transfusion pitfall, prenatal diagnosis recalled, marked. Calculator: hbecalc. */
registerPage({
id: "haemoglobin-electrophoresis",
title: "Haemoglobin HPLC/electrophoresis: interpreting thalassaemia and variants",
subtitle: "Haemoglobin analysis by HPLC or capillary electrophoresis measures HbA, HbA2, HbF and variants (HbS, HbE, HbD, HbC). It is used to screen for thalassaemia and haemoglobinopathies, especially before pregnancy or marriage, and to investigate microcytosis with normal iron. Normal adult values: HbA about 97%, HbA2 2.0–3.3%, HbF under 1%. Key patterns: β-thalassaemia trait: HbA2 raised (≥ 3.5%, some labs ≥ 4.0%) with low MCV and MCH (MCH under 27 pg). Iron deficiency can lower HbA2 and mask the trait, so recheck after iron repletion. Borderline HbA2 (3.3–3.9) can come from mild β mutations, co-inherited α-thalassaemia, or iron deficiency; α-thalassaemia trait: normal HbA2 with low MCV/MCH and normal ferritin. Needs DNA analysis. HbH disease shows HbH inclusions and an HbH peak; HbE trait (common in South and Southeast Asia, including Bhutan's neighbours): HbE about 25–30% (co-elutes with HbA2 on some HPLC). HbE/β-thalassaemia shows high HbE plus HbF with a variable phenotype; Sickle trait (HbAS): HbS 35–40%. Sickle cell disease (HbSS): HbS over 80% with HbF raised; Raised HbF: β-thalassaemia major or intermedia, HPFH, δβ-thalassaemia, pregnancy, and stress erythropoiesis; Mentzer index (MCV/RBC) under 13 favours thalassaemia trait over iron deficiency (a screening aid only). Pitfalls: recent transfusion (wait 3 months), iron deficiency, HbA2′ variants, and infants under 6–12 months (HbF high). If both partners are carriers (β-trait × β-trait, or β × HbE), there is a 1 in 4 risk of a severely affected child. Offer genetic counselling and prenatal diagnosis (CVS at 11–14 weeks).",
age: "All ages (carrier screening in adolescents and adults)", specs: ["medicine","paeds","obg"],
keywords: ["haemoglobin electrophoresis","Hb HPLC","HbA2 raised","beta thalassaemia trait","alpha thalassaemia trait","HbE trait","sickle trait","HbF raised","Mentzer index","iron deficiency masks HbA2","thalassaemia carrier screening","premarital thalassaemia screening"],
related: ["beta-thalassaemia","thal-child","sickle-cell-disease","anaemia-adult","iron-studies-interpretation","genetic-counselling","preconception-care","antenatal-care","fbc-interpretation","peripheral-blood-film"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low MCV/MCH with normal ferritin → Hb HPLC: HbA2 ≥ 3.5% = β-thal trait; normal HbA2 = consider α-thal (DNA); HbE ~25–30% = HbE trait; iron deficiency can mask raised HbA2; screen partners — two carriers mean 1 in 4 risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>β-trait</h4><p>HbA2 ≥ 3.5%.</p></div>
<div><h4>α-trait</h4><p>Normal A2, DNA.</p></div>
<div><h4>HbE trait</h4><p>~25–30%.</p></div>
<div><h4>Sickle trait</h4><p>HbS 35–40%.</p></div>
<div><h4>Iron</h4><p>Masks A2.</p></div>
<div><h4>Couples</h4><p>1 in 4 risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>β-thalassaemia and HbE are present in Bhutan (especially southern districts); Hb HPLC is available at JDWNRH — offer carrier screening to couples and pregnant women with microcytosis and normal ferritin, with genetic counselling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The key test for haemoglobinopathy carriers ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced β-globin → relative ↑δ (HbA2); structural variants alter charge.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HbA2 cut-off 3.3–4.0%.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Carriers asymptomatic; mild microcytic anaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Iron deficiency, anaemia of inflammation, sideroblastic anaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (MCV, MCH, RBC), ferritin, HPLC/CE.</li><li>DNA for α-thal or ambiguous results.</li></ul>
` },

{ id: "staging", title: "HPLC tool", html: `
<p>Enter indices and HPLC fractions: the tool interprets.</p>
<div class="calc" data-calc="hbecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Interpret with iron status.${r(1,3)}</li><li>Partner screening, counselling.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Iron only if deficient (${dr("iron_sucrose")} IV or oral iron); ${dr("folic_acid")} in pregnancy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: HbF high until 6–12 months.</li><li>Pregnancy: urgent partner testing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MCV 64, ferritin 8, HbA2 3.2", "Treat iron, repeat HPLC"],["HbA2 5.2, partner HbE 28%", "1 in 4 HbE/β-thal risk — counselling, PND"],["Recently transfused", "Delay HPLC 3 months or DNA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed carrier couples → affected births.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Record carrier status; cascade family testing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Microcytosis", [F.s("Ferritin"), F.a, F.d("Ferritin normal?"), F.b([["Yes", F.e("Hb HPLC")], ["No", F.e("Treat iron, then HPLC if persists")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron for thalassaemia trait", "Iron overload", "Check ferritin"],["Labelling on HbA2 alone", "Misclassification", "Context, DNA"],["Not testing partner", "Missed risk", "Couple screening"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "β-thal trait marker?", "Raised HbA2.")}
${qa("Intern/MO", "Mentzer &lt; 13 suggests?", "Thalassaemia trait.")}
${qa("Specialist", "Why may HbA2 be normal in β-trait?", "Iron deficiency, co-inherited α/δ.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Iron deficiency and HbA2 (PMC3074904) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3074904" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Factors affecting HbA2 (PMC10772521) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10772521/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UK SCT screening handbook: interpretation of antenatal results (via search summary). <a href="https://gov.uk/government/publications/sct-screening-handbook-for-antenatal-laboratories/interpretation-and-reporting-of-antenatal-screening-results" target="_blank" rel="noopener">GOV.UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HbA2 cut-offs, IDA effect, co-elution, UK rules", "<span class='warn'>Search summary</span>", "Studies/UK SCT"],["Normal values, variants, Mentzer, PND", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hbecalc"]], "qc")}
` }
]
});
