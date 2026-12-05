/* Alpha-1 antitrypsin deficiency — lung (adult emphysema) and liver (neonatal cholestasis, cirrhosis) disease.
   NEW page (batch N-47, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Alpha-1 Antitrypsin Deficiency (Wise; Full Review Jul 2026): inherited lack of the main lung antiprotease
   (neutrophil elastase inhibitor); made by hepatocytes and monocytes; codominant alleles, > 140 described by PI* phenotype; misfolded Z
   protein polymerises in hepatocytes → neonatal cholestatic jaundice in 10–15%; ~20% of those develop childhood cirrhosis; ~10% without
   childhood liver disease get adult cirrhosis; cirrhosis in ~1/3 at autopsy; raised liver cancer risk; lungs — unopposed elastase →
   emphysema, worse with smoking; 1–2% of all COPD; early emphysema; lung disease rare < 25 years; bronchiectasis; other associations —
   panniculitis, haemorrhage (mutant form), aneurysms, ulcerative colitis, ANCA vasculitis, glomerular disease; PI*MM normal; > 95% of severe
   deficiency with emphysema are PI*ZZ; prevalence 1/2000–1/10 000, mostly Northern European, Z rare in Asian and African descent; many
   non-smoking ZZ never get emphysema; smoking ZZ have shorter life; non-smoking ZZ still shorter than MM; MZ smokers lose FEV1 faster; rare
   SZ, Z-null, null-null (undetectable level), dysfunctional normal-level variants; table (commercial standard mg/dL / purified µmol/L):
   ZZ 20–45 (2.5–7) high risk; MZ 90–210 (17–33) minimal; SZ 75–120 (8–16) slight; SS 100–200 (15–33) minimal; MM 150–350 (20–48) normal;
   neonate — cholestatic jaundice and hepatomegaly in first week, usually resolves by 2–4 months; cirrhosis and HCC in childhood or adult
   life; adults — progressive dyspnoea, productive cough, wheeze, prolonged expiration; obstruction commoner in males, asthma, recurrent
   infections, occupational dust, family history; panniculitis — indurated tender discoloured plaques/nodules on lower abdomen, buttocks,
   thighs; suspect in — smokers with emphysema before 50; non-smokers without occupational exposure with emphysema at any age; lower-zone
   predominant emphysema on CXR; family history of emphysema, unexplained cirrhosis or AATD; panniculitis; neonatal jaundice or raised
   liver enzymes; unexplained bronchiectasis or liver disease; screening usually by genotyping; confirmed by level < 80 mg/dL (< 15 µmol/L)
   by radial immunodiffusion or < 50 mg/dL (< 9 µmol/L) by nephelometry; treatment — purified human AAT to keep level > 80 mg/dL (35% of
   normal) by RID; halts progression, cannot repair; only for non-smokers with 2 abnormal alleles, mild–moderate impairment, confirmed low
   level; not for severe disease or one/both normal alleles; typical start FEV1 < 65% and > 35% predicted; ZZ with normal lungs — annual
   spirometry; smoking cessation, bronchodilators, early infection treatment; lung transplant for severe disease < 60 years; lung volume
   reduction controversial, worse outcomes; liver — supportive, enzyme replacement does not help, transplant for liver failure; panniculitis
   — dapsone, glucocorticoids, tetracyclines; prognosis — never-smokers with severe deficiency have near-normal life expectancy; deaths from
   emphysema, then cirrhosis/HCC.
   (2) MedlinePlus Genetics — Alpha-1 antitrypsin deficiency: lung symptoms usually start 25–50 years; dyspnoea on mild exertion, reduced
   exercise, wheeze, weight loss, recurrent infections, fatigue, barrel chest; ~10% of infants liver disease (jaundice); ~15% of adults
   cirrhosis; HCC risk; panniculitis rare, any age; ~1/1500–3500 European ancestry, uncommon in Asian descent; often undiagnosed in COPD or
   misdiagnosed as asthma; SERPINA1 gene; autosomal codominant; smoke, chemicals, dust worsen.
   Bhutan STG 2024: no AATD section (grep 6 Dec 2026). NEML 2025: salbutamol, ipratropium, tiotropium inhalers listed; AAT augmentation
   not available. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "alpha-1-antitrypsin-deficiency",
title: "Alpha-1 Antitrypsin Deficiency",
subtitle: "Emphysema before 50 (or in a never-smoker), lower-zone predominant; a jaundiced newborn with cholestasis; unexplained cirrhosis or painful panniculitis — measure the alpha-1 antitrypsin level and genotype",
age: "Child + adult", specs: ["resp", "gi", "medicine", "paeds", "neo"],
keywords: ["alpha-1 antitrypsin deficiency", "AATD", "A1AT", "SERPINA1", "PI*ZZ", "PI ZZ", "PiZ", "emphysema young", "panacinar emphysema", "lower lobe emphysema", "neonatal cholestasis", "cirrhosis genetic", "panniculitis", "augmentation therapy", "COPD non-smoker", "neutrophil elastase"],
related: ["copd-adult", "bronchiectasis-adult", "pulmonary-rehab", "cirrhosis-adult", "hcc-adult", "neojaundice-child", "hepatitis-child", "vasculitis-adult", "uc-adult", "glomerular-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Lungs</h4><p>Early emphysema (symptoms usually 25–50 years), worse and earlier in smokers; lower-zone predominant on CXR; sometimes bronchiectasis ${r(1)} ${r(2)}.</p></div>
<div><h4>Liver</h4><p>Neonatal cholestatic jaundice with hepatomegaly in 10–15% (most resolve by 2–4 months); childhood or adult cirrhosis; hepatocellular carcinoma ${r(1)}.</p></div>
<div><h4>Test</h4><p>Genotype (PI*ZZ in &gt; 95% of severe disease) and serum level &lt; 80 mg/dL by radial immunodiffusion (&lt; 50 mg/dL by nephelometry) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Stop smoking, bronchodilators, vaccinate and treat infections early; augmentation for selected non-smokers (FEV1 35–65%); transplant for end-stage lung/liver ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on AATD ${r(3)}. The Z allele is rare in people of Asian descent, so AATD will be uncommon locally — but it is the explanation to look for in a <b>non-smoker</b> with emphysema (remember indoor wood-smoke and dust exposure too) or in a family with cirrhosis and emphysema ${r(1)} ${r(2)} ${LB.loc()} ${P("copd-adult", "COPD")}. Serum AAT level and genotyping need referral; augmentation therapy is not available ${LB.exp("AAT TESTING ACCESS BHUTAN")}. NEML 2025 inhalers: ${dr("salbutamol")}, ${dr("ipratropium")}, ${dr("tiotropium")} ${r(4)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Phenotype", "Serum AAT (mg/dL / µmol/L)", "Emphysema risk"], [
["PI*MM (normal)", "150–350 / 20–48", "Normal " + r(1)],
["PI*MZ", "90–210 / 17–33", "Minimal (faster FEV1 fall if smoking) " + r(1)],
["PI*SS", "100–200 / 15–33", "Minimal " + r(1)],
["PI*SZ", "75–120 / 8–16", "Slightly increased " + r(1)],
["PI*ZZ", "20–45 / 2.5–7", "High " + r(1)],
["Null-null, Z-null", "Undetectable (null)", "High " + r(1)]
])}
<p>Prevalence 1/2000–1/10 000 overall (1/1500–3500 in European ancestry); uncommon in Asian and African descent; accounts for 1–2% of COPD; often undiagnosed or labelled asthma ${r(1)} ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Alpha-1 antitrypsin, made mostly by the liver, diffuses into the lung and inhibits neutrophil elastase. Too little (or dysfunctional) AAT lets elastase destroy alveolar walls — emphysema, accelerated by cigarette smoke, which itself raises protease activity. Some variant proteins (especially Z) misfold and polymerise inside hepatocytes, causing liver injury — so liver disease comes from accumulation, not deficiency, and replacement therapy does not help the liver. Alleles are codominant ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Augmentation therapy", "Halts progression but cannot repair lung; only for non-smokers with 2 abnormal alleles, confirmed low level, FEV1 roughly 35–65% predicted; not for severe disease or if one/both alleles normal " + r(1)],
["Level cut-off depends on assay", "< 80 mg/dL (< 15 µmol/L) by radial immunodiffusion vs < 50 mg/dL (< 9 µmol/L) by nephelometry " + r(1)],
["Lung volume reduction surgery", "Controversial; outcomes worse than in other emphysema " + r(1)],
["Panniculitis treatment", "Not well defined (dapsone, glucocorticoids, tetracyclines used) " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Age / organ", "Features"], [
["Neonate", "Cholestatic jaundice and hepatomegaly in the first week; usually resolves by 2–4 months; ~20% of these develop childhood cirrhosis " + r(1) + " " + P("neojaundice-child", "Neonatal jaundice")],
["Adult lung", "Progressive dyspnoea on mild exertion, productive cough, wheeze, prolonged expiration, weight loss, recurrent infections, barrel chest " + r(1) + " " + r(2)],
["Adult liver", "Cirrhosis (~10–15%), hepatocellular carcinoma " + r(1) + " " + r(2) + " " + P("cirrhosis-adult", "Cirrhosis") + " " + P("hcc-adult", "HCC")],
["Skin", "Panniculitis — indurated, tender, discoloured plaques/nodules on lower abdomen, buttocks, thighs " + r(1)],
["Associations", "Bronchiectasis, aneurysms, ulcerative colitis, ANCA vasculitis, glomerular disease " + r(1) + " " + P("bronchiectasis-adult", "Bronchiectasis")]
])}
<p>Airflow obstruction is commoner in males and with asthma, recurrent chest infections, occupational dust and a family history ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Smoking-related COPD", "Later onset, upper-zone emphysema " + r(1) + " " + LB.exp("UPPER VS LOWER ZONE EMPHYSEMA") + " " + P("copd-adult", "COPD")],
["Asthma", "Reversible, variable obstruction; AATD often misdiagnosed as asthma " + r(2)],
["Biomass smoke COPD", "Non-smoking women cooking with wood " + LB.exp("BIOMASS COPD")],
["Biliary atresia (neonate)", "Pale stools, persistent conjugated jaundice — urgent surgery " + LB.exp("BILIARY ATRESIA VS AATD") + " " + P("neojaundice-child", "Neonatal jaundice")],
["Other causes of cirrhosis", "Hepatitis B/C, alcohol, Wilson, haemochromatosis " + LB.exp("CIRRHOSIS DIFFERENTIAL") + " " + P("wilson-haemochromatosis", "Wilson/haemochromatosis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h4>Who to test</h4>
<ul>
<li>Smokers with emphysema before 50; non-smokers (no occupational exposure) with emphysema at any age ${r(1)}.</li>
<li>Lower-zone predominant emphysema on CXR ${r(1)}.</li>
<li>Family history of emphysema, unexplained cirrhosis or AATD ${r(1)}.</li>
<li>Panniculitis; neonatal jaundice or raised liver enzymes; unexplained bronchiectasis or liver disease ${r(1)}.</li>
</ul>
<h4>Tests</h4>
<ul>
<li>Genotyping (usual screen) and <b>serum AAT level</b> to confirm — &lt; 80 mg/dL by radial immunodiffusion or &lt; 50 mg/dL by nephelometry ${r(1)}.</li>
<li>Spirometry (FEV1 % predicted), CXR/CT ${r(1)}.</li>
<li>Liver tests; ultrasound for cirrhosis/HCC ${r(1)} ${LB.exp("HCC SURVEILLANCE AATD")}.</li>
</ul>
` },

{ id: "staging", title: "AATD interpretation and augmentation helper", html: `<div class="calc" data-calc="a1atplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Lung</h4>
<ul>
<li><b>Smoking cessation</b> — the single most important step ${r(1)}.</li>
<li>Bronchodilators (${dr("salbutamol")}, ${dr("ipratropium")}, ${dr("tiotropium")}); early treatment of respiratory infections ${r(1)} ${P("copd-adult", "COPD")}.</li>
<li>Pulmonary rehabilitation and vaccination as for COPD ${LB.exp("AATD VACCINES REHAB")} ${P("pulmonary-rehab", "Pulmonary rehabilitation")}.</li>
<li><b>Augmentation</b> with purified human AAT (target &gt; 80 mg/dL, ~35% of normal): non-smokers, 2 abnormal alleles, confirmed low level, FEV1 &lt; 65% and &gt; 35% predicted ${r(1)}.</li>
<li>PI*ZZ with normal lungs: <b>annual spirometry</b> to detect rapid decline ${r(1)}.</li>
<li>Lung transplant for severe disease in people &lt; 60 years ${r(1)}.</li>
</ul>
<h4>Liver</h4>
<ul>
<li>Supportive; augmentation does not help the liver; liver transplant for liver failure ${r(1)} ${P("cirrhosis-adult", "Cirrhosis")}.</li>
<li>Avoid alcohol ${LB.exp("ALCOHOL AVOIDANCE AATD LIVER")}.</li>
</ul>
<h4>Panniculitis</h4>
<ul><li>Dapsone, glucocorticoids (${dr("prednisolone")}) or tetracyclines (${dr("doxycycline")}) have been used ${r(1)}.</li></ul>
<h4>Family</h4>
<ul><li>Offer testing to relatives; genetic counselling (codominant inheritance) ${r(2)} ${LB.exp("AATD FAMILY TESTING")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("salbutamol"), "Reliever " + r(1)],
[dr("ipratropium") + " / " + dr("tiotropium"), "Antimuscarinic bronchodilator " + r(1)],
["Purified human AAT (IV)", "Augmentation in selected patients — not available in Bhutan " + r(1)],
[dr("prednisolone") + " / " + dr("doxycycline") + " / dapsone", "Panniculitis " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates with cholestasis:</b> AATD is one cause; jaundice usually settles by 2–4 months; follow liver ${r(1)}.</li>
<li><b>PI*MZ carriers who smoke:</b> faster FEV1 decline — strong reason to quit ${r(1)}.</li>
<li><b>Never-smokers with ZZ:</b> near-normal life expectancy as a group ${r(1)}.</li>
<li><b>People of Asian descent:</b> Z allele rare ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["38-year-old smoker with severe emphysema, lower zones on CT", "AAT level + genotype; quit smoking; bronchodilators " + r(1)],
["Never-smoker, 50, emphysema, brother with cirrhosis", "Test for AATD; family screening " + r(1)],
["ZZ, non-smoker, FEV1 52%", "Fits augmentation criteria (if available) " + r(1)],
["ZZ, still smoking, FEV1 45%", "Augmentation not indicated while smoking — cessation first " + r(1)],
["3-week-old with conjugated jaundice and big liver", "Exclude biliary atresia urgently; AAT phenotype " + r(1) + " " + LB.exp("BILIARY ATRESIA VS AATD")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Respiratory failure from emphysema (commonest cause of death), then cirrhosis often with HCC ${r(1)}.</li>
<li>Smokers with ZZ have markedly shorter life expectancy ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Spirometry yearly for ZZ (normal lungs) or as disease dictates ${r(1)}.</li>
<li>Liver tests and imaging ${LB.exp("HCC SURVEILLANCE AATD")}.</li>
<li>Smoking status at every visit ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Early or non-smoker emphysema, neonatal cholestasis, unexplained cirrhosis, panniculitis", [F.s("Genotype + serum AAT level"), F.a, F.d("Two abnormal alleles and low level?"), F.a, F.b([["Yes", F.s("AATD: stop smoking, bronchodilators, infections early; liver review")], ["No", F.s("Carrier or normal — usual COPD/liver care; MZ smokers must quit")]]), F.a, F.e("Non-smoker, FEV1 35–65% → augmentation; severe < 60 y → transplant; test relatives")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling young emphysema as asthma", "AATD missed", "Test level + genotype " + r(2)],
["Reading a 'low' level without the assay type", "Wrong cut-off", "RID < 80 vs nephelometry < 50 mg/dL " + r(1)],
["Offering augmentation to a smoker", "Not indicated", "Quit first " + r(1)],
["Expecting augmentation to treat liver disease", "Liver injury is from retained protein", "Supportive/transplant " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two lung clues to AATD?", "Emphysema before 50 (or in a non-smoker) and lower-zone predominance.")}
${qa("Intern/MO", "Which phenotype causes most severe disease?", "PI*ZZ.")}
${qa("Registrar", "Diagnostic level by radial immunodiffusion?", "< 80 mg/dL (< 15 µmol/L).")}
${qa("Registrar", "Why does augmentation not help the liver?", "Liver damage comes from polymerised Z protein retained in hepatocytes, not from deficiency.")}
${qa("Specialist", "Usual FEV1 window for augmentation?", "< 65% and > 35% predicted, non-smoker, two abnormal alleles.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Alpha-1 Antitrypsin Deficiency. Wise RA. Jul 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/chronic-obstructive-pulmonary-disease-and-related-disorders/alpha-1-antitrypsin-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics. Alpha-1 antitrypsin deficiency. <a href="https://medlineplus.gov/genetics/condition/alpha-1-antitrypsin-deficiency/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no AATD section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck AATD", "<span class='pass'>Read</span>", "Jul 2026"],
["MedlinePlus Genetics", "<span class='pass'>Read</span>", ""],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; inhalers listed"],
["HCC surveillance, family testing, differential clues", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
