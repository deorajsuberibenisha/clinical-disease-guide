/* Alagille syndrome — NEW (batch N-404, 22 Dec 2026). Related: neonatal-cholestasis, biliary-atresia, tetralogy-of-fallot, neojaundice-child, short-stature, growth-monitoring, ckd-child, liver-transplant-recipient, vitamin-k-deficiency-bleeding, genetic-counselling. Sources (search summaries): GeneReviews Alagille syndrome (NBK1273 — JAG1/NOTCH2, clinical criteria, IBAT inhibitors maralixibat/odevixibat); MedlinePlus Genetics (>90% JAG1, ~7% deletions); PMC4935120 (vertebral anomalies 33–93%, facial features JAG1 vs NOTCH2); PMC6899717 mutation update; PubMed 34215014, 21934706 reviews; MedGen. Inheritance variability, neonatal features, cardiac/facial/renal/vascular details, nutritional and itch management, biliary diversion, transplant and Kasai caution recalled, marked. Calculator: alagcalc. */
registerPage({
id: "alagille-syndrome",
title: "Alagille syndrome",
subtitle: "GeneReviews NBK1273, MedlinePlus and reviews (via search summary): caused by JAG1 (more than 90%, plus about 7% deletions including JAG1) or NOTCH2 variants; diagnosis by clinical criteria or heterozygous variant; bile duct paucity and liver disease major feature; vertebral anomalies (butterfly vertebrae, hemivertebrae) in 33–93%, more with JAG1; posterior embryotoxon, characteristic facial features (less common with NOTCH2), kidney, growth and vascular problems; IBAT inhibitors maralixibat and odevixibat increase bile acid excretion and reduce cholestatic itch. Recalled: autosomal dominant with highly variable expression (many parents mildly affected); neonatal cholestasis/jaundice, pale stools, severe pruritus, xanthomas, failure to thrive; cardiac — peripheral pulmonary artery stenosis (commonest), tetralogy of Fallot; triangular face, broad forehead, deep-set eyes, pointed chin; intracranial vascular anomalies (bleeding risk); renal dysplasia, renal tubular acidosis; management — fat-soluble vitamins (A, D, E, K), MCT-rich nutrition, ursodeoxycholic acid, rifampicin/cholestyramine for itch, partial biliary diversion, liver transplant for end-stage disease or intractable itch; avoid Kasai portoenterostomy (biliary atresia mimic) — worsens outcome.",
age: "Infants and children (presents neonatal period to early childhood)", specs: ["paeds","gi","cardio","neo"],
keywords: ["alagille syndrome","arteriohepatic dysplasia","bile duct paucity","jag1","butterfly vertebrae","posterior embryotoxon","neonatal cholestasis syndromic","peripheral pulmonary stenosis jaundice","cholestatic itch child"],
related: ["neonatal-cholestasis","biliary-atresia","tetralogy-of-fallot","neojaundice-child","short-stature","growth-monitoring","ckd-child","liver-transplant-recipient","vitamin-k-deficiency-bleeding","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with prolonged jaundice and pale stools who also has a heart murmur (peripheral pulmonary stenosis), a distinctive triangular face, butterfly vertebrae on X-ray and a posterior embryotoxon on eye exam likely has Alagille syndrome (JAG1/NOTCH2) rather than biliary atresia — avoiding an unnecessary Kasai operation; management centres on nutrition with fat-soluble vitamins, treating severe itch (ursodeoxycholic acid, rifampicin, IBAT inhibitors), heart and kidney care, and liver transplant for end-stage disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Liver</h4><p>Cholestasis.</p></div>
<div><h4>Heart</h4><p>PPS murmur.</p></div>
<div><h4>Spine</h4><p>Butterfly vertebrae.</p></div>
<div><h4>Eye</h4><p>Embryotoxon.</p></div>
<div><h4>Gene</h4><p>JAG1.</p></div>
<div><h4>Itch</h4><p>IBAT inhibitors.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, all infants jaundiced beyond 2 weeks need a split bilirubin and stool colour check; cholestatic infants with murmurs or dysmorphic features should be referred via JDWNRH paediatrics for echo, spine X-ray, eye exam and genetics abroad; give ${dr("vitamin_k")} and fat-soluble vitamins ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 30,000–70,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective Notch signalling (JAG1 ligand or NOTCH2 receptor) disturbs development of bile ducts, heart, vessels, vertebrae, eyes and kidneys.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term benefit of IBAT inhibitors on transplant-free survival is still being studied.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cholestatic jaundice, pale stools, severe itch, xanthomas, poor growth.</li><li>Heart: peripheral pulmonary stenosis, tetralogy of Fallot.</li><li>Face: broad forehead, deep-set eyes, pointed chin.</li><li>Butterfly vertebrae, posterior embryotoxon, kidney anomalies, intracranial vascular anomalies.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Biliary atresia", "Acholic stools, no syndromic features — urgent Kasai"],["PFIC", "Normal/low GGT, no syndromic features"],["Alpha-1 antitrypsin deficiency", "Low A1AT level"],["Congenital infection", "TORCH features"],["Choledochal cyst", "Cyst on ultrasound"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Split bilirubin, GGT (high), bile acids, cholesterol, liver tests.</li><li>Echocardiogram, spine X-ray, slit-lamp eye exam, renal ultrasound.</li><li>JAG1/NOTCH2 genetic testing; liver biopsy (duct paucity) if unclear.</li></ul>
` },

{ id: "staging", title: "Alagille tool", html: `
<p>Tick the features: the tool counts criteria and suggests actions.</p>
<div class="calc" data-calc="alagcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nutrition: high calorie, MCT formula; vitamins A, D (${dr("cholecalciferol")}), E, K (${dr("vitamin_k")}).${r(1,2)}</li><li>Itch: ursodeoxycholic acid, ${dr("rifampicin")}, cholestyramine, IBAT inhibitors (maralixibat, odevixibat); biliary diversion.</li><li>Cardiology and nephrology care; neuroimaging before procedures if vascular anomaly suspected.</li><li>Liver transplant for liver failure, intractable itch or growth failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rifampicin: monitor liver tests; vitamin K levels with cholestyramine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parents: often mildly affected — examine and offer testing.</li><li>Adolescents: stroke/bleeding risk from vasculopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cholestatic infant with murmur and pale stools", "Exclude Alagille before Kasai"],["Unbearable itch disturbing sleep", "IBAT inhibitor, biliary diversion, transplant evaluation"],["Bruising with cholestasis", "Vitamin K deficiency — give vitamin K"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, cardiac complications, intracranial bleeding, kidney disease, growth failure, fractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multidisciplinary: hepatology, cardiology, nephrology, nutrition, growth monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cholestatic infant", [F.s("Split bilirubin, GGT, US; echo, spine X-ray, eye"), F.a, F.d("Syndromic features (≥3)?"), F.b([["Yes", F.e("Alagille: genetics, nutrition, itch care")], ["No", F.e("Biliary atresia/other pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Kasai for Alagille", "Worse outcome", "Look for syndromic features"],["Missing vitamin deficiencies", "Rickets, bleeding", "Supplement and monitor"],["Not examining parents", "Missed family diagnosis", "Family assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main gene?", "JAG1.")}
${qa("Intern/MO", "Commonest heart lesion?", "Peripheral pulmonary artery stenosis.")}
${qa("Specialist", "Newer itch drugs?", "IBAT inhibitors (maralixibat, odevixibat).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Alagille syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1273/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Alagille syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/alagille-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes, features, IBAT inhibitors", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Clinical detail, management, Kasai caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "alagcalc"]], "qc")}
` }
]
});
