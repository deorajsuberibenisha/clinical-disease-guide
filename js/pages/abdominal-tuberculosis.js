/* Abdominal tuberculosis — NEW (batch N-193, 22 Dec 2026). Related: tb-adult, tb-child, crohns-adult, ascites-approach, malignant-ascites, bowel-obstruction-adult, hiv-adult, iris-hiv-tb, genitourinary-tuberculosis, cirrhosis-adult. Sources (search summaries): Reviews on peritoneal/abdominal TB diagnosis (PMC9533650; Frontiers Public Health 2022 10.3389/fpubh.2022.938544 systematic review — very low certainty GRADE; Thieme 2022 s-0042-1757402; PMC10323525; Indian J Gastroenterol 2023 s12664-023-01343-x; PMC3776182; PMC8077663): culture positive 25–36% of ascitic fluid, up to 8 weeks; ADA meta-analysis 100% sensitivity/97% specificity at 36–40 IU/L cut-offs; 93%/94% at 39.9 IU/L; better accuracy without cirrhosis; laparoscopic pathological biopsy and/or culture gold standard; confidence levels — caseating granulomas, high ADA. TB vs Crohn's features (long segment, skip lesions, aphthous/longitudinal ulcers in Crohn's; transverse ulcers, patulous ileocaecal valve, caseating confluent large granulomas, necrotic nodes, ascites in TB), Xpert on tissue, empirical ATT trial with response at 2–3 months (ISG–ITB consensus), 6-month regimen (WHO), steroids not routine, surgery indications, HIV testing recalled, marked. Calculator: abtbcalc. */
registerPage({
id: "abdominal-tuberculosis",
title: "Abdominal tuberculosis",
subtitle: "Abdominal tuberculosis is common in TB-endemic countries. It affects the peritoneum (exudative ascites with high protein, lymphocytes and low SAAG), the gut (especially ileocaecal, with strictures, ulcers and obstruction), lymph nodes, and solid organs. Symptoms are fever, weight loss, abdominal pain, distension and altered bowel habit, and fewer than a third have active pulmonary TB. Diagnosis is difficult: ascitic culture is positive in only 25–36%. Ascitic adenosine deaminase (ADA) > 36–40 IU/L is highly suggestive (less reliable in cirrhosis). Laparoscopic peritoneal biopsy is the reference standard. Distinguishing intestinal TB from Crohn's disease is critical, using colonoscopy with biopsies for histology, AFB, culture and Xpert, and CT enterography. Treat with the standard 6-month regimen (2HRZE/4HR), with surgery for obstruction, perforation or bleeding.",
age: "All ages; young adults in endemic areas", specs: ["id","gi","surg","medicine"],
keywords: ["abdominal tuberculosis","tuberculous peritonitis","intestinal tuberculosis","ileocaecal TB","ascitic ADA","adenosine deaminase","TB vs Crohn disease","laparoscopic peritoneal biopsy","TB ascites","abdominal lymph node TB","exudative ascites lymphocytic","HRZE abdominal TB"],
related: ["tb-adult","tb-child","crohns-adult","ascites-approach","bowel-obstruction-adult","hiv-adult","iris-hiv-tb","genitourinary-tuberculosis","cirrhosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ascitic culture positive in only 25–36%;${r(1)} ascitic ADA ≥ 36–40 IU/L highly suggestive (less reliable in cirrhosis);${r(1,2)} laparoscopic biopsy is the reference standard.${r(2,3)}</p>
<div class="glance">
<div><h4>Sites</h4><p>Peritoneum, ileocaecal.</p></div>
<div><h4>Ascites</h4><p>Lymphocytic exudate.</p></div>
<div><h4>ADA</h4><p>&gt; 36–40 IU/L.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Mimic</h4><p>Crohn's.</p></div>
<div><h4>Treat</h4><p>2HRZE/4HR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lymphocytic exudative ascites with fever and weight loss is TB until proven otherwise — send ascitic ADA, Xpert and culture, and test for HIV ${LB.loc()}. Treat through the National TB Programme; avoid starting steroids or anti-TNF for presumed Crohn's without excluding TB ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Abdominal TB is ~10–12% of extrapulmonary TB ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Swallowed bacilli (sputum), haematogenous spread, contiguous spread or reactivation; Peyer's patches in ileocaecal region; peritoneal tubercles.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ADA cut-offs (30–40 IU/L); role of empirical therapy trial vs tissue diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, night sweats, weight loss, abdominal pain, distension (ascites), doughy abdomen, right iliac fossa mass, subacute obstruction, diarrhoea; perforation rare.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Crohn's disease, peritoneal carcinomatosis, ovarian cancer, lymphoma, cirrhotic ascites, amoebic/Yersinia ileocaecal disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ascitic tap: cell count (lymphocytes), protein, SAAG &lt; 11 g/L, ADA, Xpert, culture, cytology.${r(1)}</li><li>Ultrasound/CT (ascites, nodes with necrosis, omental thickening, ileocaecal thickening).</li><li>Colonoscopy with biopsies (histology, AFB, culture, Xpert); laparoscopy if uncertain.${r(2)}</li><li>Chest X-ray, sputum, HIV test.</li></ul>
` },

{ id: "staging", title: "Abdominal TB tool", html: `
<p>Enter ascitic values and tick features: the tool estimates likelihood and next steps.</p>
<div class="calc" data-calc="abtbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standard 6-month regimen: 2 months HRZE then 4 months HR (with pyridoxine).</li><li>Strictures usually improve; surgery for obstruction not resolving, perforation, abscess, haemorrhage.</li><li>Empirical ATT only after tissue sampling; reassess response at 2–3 months (if no response, reconsider Crohn's).</li><li>HIV co-infection: ART timing per TB guidance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("pyridoxine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cirrhosis: ADA less reliable; hepatotoxicity monitoring.</li><li>Children: nodal and peritoneal forms; weight-based dosing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young woman, ascites, ADA 62, lymphocytes", "Peritoneal TB likely — start ATT after Xpert/culture"],["Ileocaecal ulcers: TB or Crohn's?", "Biopsy for granulomas, AFB, Xpert; CT; HIV"],["Ascites + CA-125 high", "TB can raise CA-125 — consider laparoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intestinal obstruction, perforation, fistula, malabsorption, adhesions, drug hepatotoxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly NTP review; LFTs if symptomatic; symptoms and weight.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever, weight loss, ascites/abdominal pain", [F.s("Ascitic tap (ADA, Xpert), CT, HIV, CXR"), F.a, F.d("TB likely?"), F.b([["Yes", F.e("Tissue if possible → 6-month ATT")], ["Unclear", F.e("Colonoscopy/laparoscopic biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as Crohn's with steroids", "TB dissemination", "Exclude TB"],["Relying on culture", "Low yield", "ADA, histology, Xpert"],["Missing HIV", "Wrong management", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest intestinal site?", "Ileocaecal region.")}
${qa("Intern/MO", "Useful ascitic test?", "Adenosine deaminase (ADA).")}
${qa("Specialist", "Key differential?", "Crohn's disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Peritoneal TB diagnosis review (PMC9533650) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9533650" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Diagnostic accuracy of tests for abdominal TB: systematic review (Front Public Health 2022) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fpubh.2022.938544/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-3">Abdominal tuberculosis review (PMC10323525) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10323525" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Culture yield, ADA cut-offs, biopsy standard", "<span class='warn'>Search summary</span>", "Reviews/systematic review"],["TB vs Crohn's, regimen, surgery", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "abtbcalc"]], "qc")}
` }
]
});
