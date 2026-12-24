/* Pyruvate kinase deficiency — NEW (batch N-298, 22 Dec 2026). Related: haemolytic-anaemia, g6pd-deficiency, hereditary-spherocytosis, splenectomy-asplenia, beta-thalassaemia, neojaundice-child, gallstones-adult, wilson-haemochromatosis, transfusion-adult, anaemia-child. Sources (search summaries): International expert guidelines on PK deficiency (Lancet Haematol 2024, PubMed 38330977 — 31 recommendations across diagnosis, complications, anaemia, targeted therapies, special populations); PMC11088755 (enzyme + PKLR genotyping; transfusion confounding; KLF1; management algorithm: transfusion, trials of mitapivat/gene therapy, splenectomy, HSCT); PMC7556504; J Blood Med 2022 review (supportive care, symptoms/growth over Hb thresholds, iron overload, chelation); Boston Children's. Prevalence ranking, 2,3-DPG, echinocytes recalled, marked. Calculator: pkdcalc. */
registerPage({
id: "pyruvate-kinase-deficiency",
title: "Pyruvate kinase deficiency",
subtitle: "An autosomal recessive red cell glycolytic enzyme defect (PKLR gene), and the commonest enzyme cause of chronic non-spherocytic haemolytic anaemia after G6PD deficiency (recalled). The international guideline (Lancet Haematol 2024) has 31 recommendations (via search summary). Clinical: variable, from fetal hydrops and neonatal jaundice needing exchange transfusion to mild compensated anaemia. Also jaundice, splenomegaly, gallstones, iron overload (even without transfusion) and growth delay. Anaemia is often better tolerated than the haemoglobin suggests, because raised 2,3-DPG improves oxygen delivery (recalled). Diagnosis (via search summary): Suspect after excluding commoner causes (spherocytosis, G6PD, haemoglobinopathies). Labs: DAT negative, raised reticulocytes, echinocytes on the film; Confirm with PK enzyme activity plus PKLR sequencing, since each has pitfalls; Transfusion confounds the enzyme assay, so genetics is preferred in transfused patients; Reticulocytosis can mask a low enzyme level; KLF1 variants can mislead; Management (via search summary): Supportive: folic acid; transfusion guided by symptoms and growth rather than fixed Hb thresholds; Monitor and treat iron overload (ferritin, liver MRI; chelation); Splenectomy (with vaccination) reduces transfusion need; cholecystectomy for gallstones (often done together); Mitapivat, an oral PK activator, is approved for adults. Response depends on genotype; patients with 2 non-missense variants rarely respond; Gene therapy and HSCT for selected cases; Pregnancy: increased transfusion needs;",
age: "Children (presents neonatally) and adults", specs: ["paeds","medicine"],
keywords: ["pyruvate kinase deficiency","PKLR gene autosomal recessive","chronic non-spherocytic haemolytic anaemia","red cell enzymopathy","PK enzyme activity assay","mitapivat PK activator","splenectomy transfusion reduction","iron overload without transfusion","neonatal jaundice exchange transfusion haemolysis","echinocytes film","gallstones children haemolysis","2,3-DPG anaemia tolerance"],
related: ["haemolytic-anaemia","g6pd-deficiency","hereditary-spherocytosis","splenectomy-asplenia","beta-thalassaemia","neojaundice-child","gallstones-adult","wilson-haemochromatosis","transfusion-adult","anaemia-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lifelong DAT-negative haemolysis with normal red cell morphology (no spherocytes), normal G6PD and normal haemoglobin studies suggests pyruvate kinase deficiency — confirm with PK enzyme activity and PKLR genotyping (genetics if transfused), treat supportively (folate, symptom-guided transfusion, iron monitoring and chelation, splenectomy with cholecystectomy), and consider mitapivat in adults with responsive genotypes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>PKLR (AR).</p></div>
<div><h4>Haemolysis</h4><p>Non-spherocytic.</p></div>
<div><h4>Confirm</h4><p>Enzyme + genetics.</p></div>
<div><h4>Iron</h4><p>Overload risk.</p></div>
<div><h4>Drug</h4><p>Mitapivat.</p></div>
<div><h4>Surgery</h4><p>Splenectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with unexplained chronic haemolysis after thalassaemia, G6PD and spherocytosis testing need referral for PK enzyme or genetic testing abroad; ferritin monitoring and oral chelation are available locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 20,000 in white populations, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ATP depletion → rigid red cells destroyed in spleen.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Splenectomy timing; transfusion thresholds.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, jaundice, splenomegaly, gallstones, fatigue, growth delay.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hereditary spherocytosis, G6PD, unstable haemoglobins, CDA, other enzymopathies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, retics, film, DAT, bilirubin, LDH, PK activity, PKLR, ferritin, liver MRI.</li></ul>
` },

{ id: "staging", title: "PK deficiency tool", html: `
<p>Enter values: the tool suggests work-up and management.</p>
<div class="calc" data-calc="pkdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, iron management, splenectomy, mitapivat.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")}; deferasirox; mitapivat (adults).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: transfusion support.</li><li>Neonates: phototherapy/exchange transfusion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Transfusion-dependent infant, enzyme uninterpretable", "PKLR genetics"],["Ferritin 1200 without transfusion", "Liver MRI; chelation"],["Adult with two non-missense variants", "Mitapivat unlikely to help"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron overload, gallstones, aplastic crisis (parvovirus), post-splenectomy sepsis/thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual ferritin, growth, gallbladder US.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic DAT-negative haemolysis", [F.s("Film, G6PD, Hb studies, EMA"), F.a, F.d("All normal?"), F.b([["Yes", F.e("PK activity + PKLR")], ["No", F.e("Treat identified cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Enzyme test after transfusion", "False normal", "Genetics"],["Ignoring iron in non-transfused", "Overload", "Monitor ferritin"],["Splenectomy without vaccines", "Sepsis", "Vaccinate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal recessive.")}
${qa("Intern/MO", "Why anaemia well tolerated?", "Raised 2,3-DPG.")}
${qa("Specialist", "Targeted drug?", "Mitapivat.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">International guidelines for PK deficiency (Lancet Haematol 2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38330977/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PK deficiency review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11088755/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PK deficiency: current challenges (J Blood Med 2022) (via search summary). <a href="https://www.dovepress.com/pyruvate-kinase-deficiency-current-challenges-and-future-prospects-peer-reviewed-fulltext-article-JBM" target="_blank" rel="noopener">Dove</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, management, mitapivat", "<span class='warn'>Search summary</span>", "Guideline, reviews"],["Prevalence, 2,3-DPG", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pkdcalc"]], "qc")}
` }
]
});
