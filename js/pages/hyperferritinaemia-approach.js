/* High ferritin (hyperferritinaemia): approach — NEW (batch N-231, 22 Dec 2026). Related: iron-studies-interpretation, wilson-haemochromatosis, masld-adult, alcohol-adult, haemophagocytic-lymphohistiocytosis, adult-onset-still-disease, beta-thalassaemia, transfusion-adult, abnormal-lfts, myelodysplastic-syndromes. Sources (search summaries): EASL Clinical Practice Guidelines on haemochromatosis (J Hepatol 2022; PubMed 35662478; easl.eu PDF): confounders (alcohol, inflammation, metabolic syndrome) make genetics important; hepatic iron overload on MRI/biopsy required for non-diagnostic genotypes; BSG Updates in haemochromatosis (TSAT thresholds differ EASL 2022 vs BSH/BSG 2017; persistent isolated hyperferritinaemia with normal TSAT → screen for alcohol-related liver disease, MASLD, diabetes); Hyperferritinemia — a clinical overview (J Clin Med 2021): non-iron-overload hyperferritinaemia from acute-phase properties (inflammation, obesity, infection, malignancy, hepatocellular injury); Valenti/Tsochatzis 2023 metabolic hyperferritinaemia consensus (Nat Rev Endocrinol; validated non-invasive criteria lacking); PMC10333946, PMC12009596. TSAT 45% cut-off, &gt; 1000 fibrosis, &gt; 10,000 causes, venesection targets recalled, marked. Calculator: ferricalc. */
registerPage({
id: "hyperferritinaemia-approach",
title: "High ferritin (hyperferritinaemia): approach",
subtitle: "Raised serum ferritin is common. Most is not iron overload, because ferritin is an acute-phase reactant: inflammation, infection, malignancy, liver cell injury, alcohol, and metabolic syndrome or steatotic liver disease are the leading causes. Key step: check fasting transferrin saturation (TSAT). Raised ferritin with normal TSAT (under 45%) suggests inflammation, alcohol, MASLD, metabolic syndrome or diabetes, CKD, or rare causes (hereditary hyperferritinaemia–cataract syndrome, Gaucher disease, ferroportin disease type A); Raised ferritin with raised TSAT (≥ 45%) suggests iron overload: HFE haemochromatosis (C282Y homozygous; mostly Northern European ancestry, rare in South Asia), non-HFE haemochromatosis, transfusional overload (thalassaemia, MDS), iron-loading anaemias, chronic liver disease, or excess iron supplementation; Very high ferritin (over 10,000) suggests HLH, adult-onset Still's disease, severe infection (dengue, sepsis), liver necrosis, or transfusional overload. Work-up: Repeat ferritin with TSAT and CRP; LFTs, glucose and HbA1c, lipids, alcohol history, BMI; FBC and film, haemoglobin electrophoresis (thalassaemia); HFE genotype if TSAT is raised; Liver MRI (R2/T2*) to quantify iron when TSAT is raised but the genotype is non-diagnostic (EASL 2022 requires demonstrated hepatic iron overload). Liver fibrosis assessment if ferritin is over 1000; Management: treat the cause; weight loss and alcohol cessation lower ferritin. Venesection for haemochromatosis (target ferritin about 50–100 µg/L). Chelation (desferrioxamine, deferasirox, deferiprone) for transfusional overload.",
age: "Adults (children noted)", specs: ["medicine","gi"],
keywords: ["hyperferritinaemia","high ferritin","raised ferritin approach","transferrin saturation","haemochromatosis HFE","metabolic hyperferritinaemia","ferritin acute phase","iron overload","liver MRI iron","EASL haemochromatosis 2022","ferritin HLH","venesection"],
related: ["iron-studies-interpretation","wilson-haemochromatosis","masld-adult","alcohol-adult","haemophagocytic-lymphohistiocytosis","adult-onset-still-disease","beta-thalassaemia","transfusion-adult","abnormal-lfts","myelodysplastic-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most high ferritin is inflammation, alcohol or metabolic liver disease — not iron overload; check transferrin saturation: normal TSAT → treat the cause; TSAT ≥ 45% → HFE genotype, liver MRI, haematology/hepatology.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Key test</h4><p>TSAT.</p></div>
<div><h4>Normal TSAT</h4><p>Inflammation/MASLD.</p></div>
<div><h4>High TSAT</h4><p>Iron overload.</p></div>
<div><h4>&gt; 1000</h4><p>Assess fibrosis.</p></div>
<div><h4>&gt; 10,000</h4><p>Think HLH.</p></div>
<div><h4>Treat</h4><p>Cause / venesection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high ferritin is most often due to alcohol-related liver disease, fatty liver, infection or transfusion (thalassaemia) — HFE haemochromatosis is rare in South Asians; check TSAT before referring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Avoid over-diagnosing iron overload ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cytokines and hepatocyte damage raise ferritin; hepcidin deficiency causes iron loading.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TSAT thresholds (EASL vs BSH).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Iron overload: fatigue, arthropathy, diabetes, skin pigmentation, cirrhosis, cardiomyopathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Listed by TSAT above.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ferritin, TSAT, CRP, LFTs, glucose, lipids.</li><li>HFE genotype, liver MRI, elastography.</li></ul>
` },

{ id: "staging", title: "Ferritin tool", html: `
<p>Enter ferritin, TSAT and tick features: the tool suggests likely cause and next step.</p>
<div class="calc" data-calc="ferricalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.${r(3)}</li><li>Venesection/chelation if overload.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("desferrioxamine")}; deferasirox, deferiprone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Thalassaemia: chelation by ferritin and MRI.</li><li>Children: very high ferritin — HLH, Kawasaki, sJIA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ferritin 800, TSAT 30, BMI 33", "Metabolic hyperferritinaemia — lifestyle, MASLD work-up"],["Ferritin 1500, TSAT 70", "HFE genotype, MRI, fibrosis assessment"],["Ferritin 25,000, fever, cytopenias", "HLH — urgent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, HCC, diabetes, cardiomyopathy in overload.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat after treating cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised ferritin", [F.s("TSAT, CRP, LFTs, alcohol, BMI"), F.a, F.d("TSAT ≥ 45%?"), F.b([["Yes", F.e("HFE, MRI, refer")], ["No", F.e("Treat inflammation/metabolic cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Venesecting with normal TSAT", "Iron deficiency", "Check TSAT"],["Ignoring alcohol/MASLD", "Missed liver disease", "Assess"],["Missing HLH", "Death", "Think at &gt; 10,000"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Ferritin is an?", "Acute-phase reactant.")}
${qa("Intern/MO", "Key next test?", "Transferrin saturation.")}
${qa("Specialist", "Commonest HFE genotype?", "C282Y homozygosity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EASL Clinical Practice Guidelines on haemochromatosis (2022) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35662478/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BSG. Updates in haemochromatosis (via search summary). <a href="https://www.bsg.org.uk/Web-Education/Updates-in-Haemochromatosis" target="_blank" rel="noopener">BSG</a></li>
<li id="ref-3">Hyperferritinemia — a clinical overview (via search summary). <a href="https://dx.doi.org/10.3390/jcm10092008" target="_blank" rel="noopener">JCM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Confounders, genetics, MRI requirement, normal-TSAT causes", "<span class='warn'>Search summary</span>", "EASL/BSG"],["TSAT cut-off, thresholds, venesection target", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ferricalc"]], "qc")}
` }
]
});
