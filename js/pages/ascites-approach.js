/* Ascites: approach and paracentesis interpretation — NEW (batch N-162, 22 Dec 2026). Related: cirrhosis-adult, sbp-adult, hf-adult, hepatomegaly-approach, tb-adult, ovarian-adult, nephrotic-child, alcoholic-hepatitis, acute-liver-failure-adult. Sources (search summaries): AASLD/EASL-type guidance via PMC7788190, MSD Manual ascites, Gut (BSG) guideline, APASL 2023: diagnostic paracentesis for all new-onset ascites; total protein and SAAG; SAAG ≥ 11 g/L (1.1 g/dL) ~97% accurate for portal hypertension; ascitic neutrophils ≥ 250/mm³ = SBP, empirical antibiotics; albumin 8 g per litre removed after &gt; 5 L paracentesis (6–8 g/L in some sources), consider for &lt; 5 L in ACLF/AKI risk. Patient.info ascitic tap. Protein &gt; 25 g/L in cardiac ascites, ADA for TB, cytology yield, sodium restriction 2 g, diuretic ratio recalled, marked. Calculator: saagcalc. */
registerPage({
id: "ascites-approach",
title: "Ascites: approach and paracentesis interpretation",
subtitle: "Ascites is fluid in the peritoneal cavity. Tap every new case and every admitted patient with ascites. The serum-ascites albumin gradient (SAAG) separates portal hypertension (11 g/L or more: cirrhosis, heart failure, Budd-Chiari) from other causes (under 11: TB, cancer, pancreatitis, nephrotic). A neutrophil count of 250/µL or more means spontaneous bacterial peritonitis.",
age: "Adults and children", specs: ["gi","medicine"],
keywords: ["ascites","abdominal fluid","paracentesis","SAAG","serum ascites albumin gradient","ascitic tap","tuberculous peritonitis","malignant ascites","large volume paracentesis","albumin infusion"],
related: ["cirrhosis-adult","sbp-adult","hf-adult","hepatomegaly-approach","tb-adult","ovarian-adult","nephrotic-child","alcoholic-hepatitis","acute-liver-failure-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tap all new ascites; SAAG ≥ 11 g/L → portal hypertension (97% accurate);${r(1,2)} neutrophils ≥ 250/µL → SBP;${r(1)} albumin 8 g per litre removed after &gt; 5 L.${r(1,3)}</p>
<div class="glance">
<div><h4>Tap</h4><p>All new / admitted.</p></div>
<div><h4>SAAG</h4><p>Serum − ascitic albumin.</p></div>
<div><h4>≥ 11</h4><p>Portal hypertension.</p></div>
<div><h4>&lt; 11</h4><p>TB, cancer, pancreas.</p></div>
<div><h4>PMN ≥ 250</h4><p>SBP.</p></div>
<div><h4>LVP</h4><p>Albumin 8 g/L.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol-related cirrhosis is the leading cause of ascites in Bhutan; tuberculous peritonitis must be considered when SAAG is low ${LB.loc()}. Ascitic albumin and cell count are available in district labs; ADA and GeneXpert at referral centres ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cirrhosis causes ~80% of ascites in Western series ${LB.exp()}; in high-TB settings, TB peritonitis and malignancy are important.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Portal hypertension and splanchnic vasodilation cause sodium retention and transudation (high SAAG); peritoneal disease causes exudation (low SAAG, high protein).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Albumin dose 6–8 vs 8 g per litre;${r(1,3)} albumin for &lt; 5 L only in high-risk patients.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Abdominal distension, shifting dullness (≥ 1.5 L), fluid thrill (large), breathlessness, hernias.</li><li>Look for liver stigmata, raised JVP, lymph nodes, pelvic mass.</li></ul>
` },

{ id: "ddx", title: "SAAG interpretation", html: `
${tbl(["SAAG", "Protein", "Causes"], [["≥ 11 g/L", "&lt; 25 g/L", "Cirrhosis, late Budd-Chiari, massive liver metastases"],["≥ 11 g/L", "≥ 25 g/L", "Heart failure, constrictive pericarditis, early Budd-Chiari"],["&lt; 11 g/L", "≥ 25 g/L", "TB peritonitis, peritoneal carcinomatosis, pancreatic ascites"],["&lt; 11 g/L", "&lt; 25 g/L", "Nephrotic syndrome, severe malnutrition"]])}
<p>SAAG cut-off per sources;${r(1,2)} protein subdivision ${LB.exp()}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ascitic: cell count + differential, albumin, protein, Gram stain, culture in blood culture bottles at bedside; cytology, ADA/GeneXpert, amylase as indicated.</li><li>Blood: albumin (same day), LFT, INR, U&amp;E, FBC; ultrasound with Doppler; echo if cardiac.</li></ul>
` },

{ id: "staging", title: "SAAG tool", html: `
<p>Enter serum and ascitic values: the tool calculates SAAG and interprets the tap.</p>
<div class="calc" data-calc="saagcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cirrhotic ascites: sodium restriction (~2 g/day), spironolactone ± furosemide (100:40 ratio), stop NSAIDs.</li><li>Tense/refractory: large-volume paracentesis with albumin 8 g/L removed if &gt; 5 L;${r(1)} consider TIPS/transplant referral.</li><li>SBP: IV antibiotics + albumin (see sbp-adult).</li><li>Non-portal: treat cause (ATT for TB, oncology).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("spironolactone")}; ${dr("furosemide")}; ${dr("albumin")}; ${dr("ceftriaxone")} for SBP; ${dr("norfloxacin")} prophylaxis (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: nephrotic syndrome, liver disease, TB.</li><li>Pregnancy: rare; consider pre-eclampsia/HELLP, OHSS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SAAG 7, protein 45, lymphocytes", "TB peritonitis — ADA, GeneXpert, laparoscopy"],["Cirrhotic, PMN 400", "SBP — ceftriaxone + albumin"],["Tense ascites, 8 L removed", "Albumin 64 g"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SBP, hepatorenal syndrome, hyponatraemia, umbilical hernia rupture, hepatic hydrothorax; paracentesis — bleeding (rare), leak.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weigh daily (aim 0.5 kg/day loss without oedema); U&amp;E weekly on diuretics initially.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New ascites", [F.s("Diagnostic tap: cells, albumin, protein, culture"), F.a, F.d("SAAG ≥ 11 g/L?"), F.b([["Yes", F.e("Portal hypertension: cirrhosis/cardiac/Budd-Chiari")], ["No", F.e("Peritoneal: TB, cancer, pancreatic, nephrotic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not tapping admitted cirrhotic", "Missed SBP", "Tap every admission"],["Serum albumin from different day", "Wrong SAAG", "Same-day samples"],["No albumin after LVP", "Circulatory dysfunction, AKI", "8 g per litre"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SAAG formula?", "Serum albumin − ascitic albumin.")}
${qa("Intern/MO", "SBP threshold?", "Ascitic neutrophils ≥ 250/µL.")}
${qa("Specialist", "High SAAG with high protein suggests?", "Cardiac ascites or early Budd-Chiari.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ascites guideline review (PMC7788190) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7788190" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual Professional. Ascites (via search summary). <a href="https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/ascites" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">APASL guidance on ascites 2023 (via search summary). <a href="https://link.springer.com/article/10.1007/s12072-023-10536-7" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-4">Patient.info. Ascitic tap (via search summary). <a href="https://patient.info/doctor/Ascites-Tapping.htm" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SAAG, SBP, albumin", "<span class='warn'>Search summary</span>", "Guidelines"],["Protein split, diuretics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "saagcalc"]], "qc")}
` }
]
});
