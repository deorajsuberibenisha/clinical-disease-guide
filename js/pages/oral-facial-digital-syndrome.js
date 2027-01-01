/* Oral-facial-digital syndrome type 1 — NEW (batch N-454, 22 Dec 2026). Related: cleft-child, tongue-disorders, dental-caries, ckd-child, genetic-counselling, polycystic-liver-disease, epilepsy-child, intellectual-disability-adult, nephronophthisis, joubert-syndrome. Sources (search summaries): GeneReviews oral-facial-digital syndrome type 1 NBK1188 (PubMed 20301367 — tongue nodules, usually hamartomas or lipomas, in at least one third; surgery for cleft lip or palate, tongue nodules, accessory frenula and syndactyly; polycystic kidney disease in fewer than 50% with unknown exact frequency; kidney ultrasound and function monitoring recommended; screening of relatives even without oral, facial and digital anomalies; careful blood pressure and renal monitoring in pregnancy; X-linked with usual prenatal male lethality; diagnosis by clinical suspicion confirmed by OFD1 testing); MedlinePlus Genetics (renal cystic disease in about 50%); DermNet. No specific renal treatment details were returned. The seconds-long oral examination, the mosaic asymmetry of digital anomalies, the facial and hair findings, the adult polycystic kidney disease requiring lifelong monitoring, the central nervous system malformations with usually normal intelligence, and recurrent male pregnancy loss as a family clue recalled, marked. Calculator: ofdcalc. */
registerPage({
id: "oral-facial-digital-syndrome",
title: "Oral-facial-digital syndrome type 1",
subtitle: "GeneReviews and reference sources (via search summary): tongue nodules, usually hamartomas or lipomas, occur in at least one third of individuals, and surgery is the listed treatment for these nodules alongside cleft lip or palate, accessory frenula and syndactyly; estimates of kidney disease vary, with one source putting renal cystic disease in approximately 50% of individuals while GeneReviews says polycystic kidney disease occurs in fewer than 50% and the exact frequency is unknown; monitoring is the core recommendation, with ultrasound of the kidneys and monitoring of kidney function recommended, and relatives, even in the absence of oral, facial and digital anomalies, may need screening to determine if they are at risk for renal disease; careful monitoring of blood pressure and renal function during pregnancy is warranted; the condition is X-linked and affected males usually die before birth, although a few have lived into early infancy, and diagnosis is usually based on clinical suspicion confirmed by OFD1 molecular genetic testing, available on a clinical basis; the search did not return details on specific kidney treatments such as drugs or transplantation criteria. Recalled: the diagnosis is made in the mouth, and the examination that finds it takes seconds — lift the upper lip and look under the tongue for multiple thick accessory frenula tethering the lip and tongue, count the lobes of a tongue that is clefted or lobulated, look for the small firm nodules on its surface, and note a median pseudocleft of the upper lip, a high arched or cleft palate and missing or malpositioned teeth; the hands and feet show brachydactyly, clinodactyly, syndactyly and sometimes polydactyly, often asymmetrical because X-linked genes act in a mosaic fashion in females, and the face has hypertelorism, a broad nasal root and alar hypoplasia with dry sparse hair and milia in infancy; the part that is forgotten until it is too late is that this is a CILIOPATHY, so the adult problem is polycystic kidney disease indistinguishable in its behaviour from the dominant form, presenting with hypertension and declining function in the third or fourth decade, and a woman diagnosed as a child for her mouth and fingers needs lifelong blood pressure and renal monitoring; central nervous system malformations occur in a substantial minority, with agenesis of the corpus callosum, posterior fossa cysts and porencephaly producing learning difficulty and epilepsy in some while intelligence is normal in most; and the inheritance needs explaining carefully, since an affected woman transmits to half her children but affected male pregnancies usually miscarry, so a history of recurrent male pregnancy loss in the family is a clue.",
age: "Newborns, children and adults", specs: ["derm","neph","dental"],
keywords: ["oral-facial-digital syndrome","ofd1","accessory frenula with a lobulated tongue","tongue hamartoma","median pseudocleft of the upper lip","x-linked with male lethality","polycystic kidney disease in adulthood","recurrent male pregnancy loss"],
related: ["cleft-child","tongue-disorders","dental-caries","ckd-child","genetic-counselling","polycystic-liver-disease","epilepsy-child","intellectual-disability-adult","nephronophthisis","joubert-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lift the upper lip and look under the tongue: multiple thick accessory frenula with a lobulated tongue bearing small nodules, a median pseudocleft of the upper lip and irregular short fingers make this diagnosis in seconds. The part forgotten until too late is that it is a ciliopathy, so polycystic kidney disease arrives in adulthood and needs lifelong blood pressure and renal monitoring.${r(1,2)}</p>
<div class="glance">
<div><h4>Frenula</h4><p>Thick, many.</p></div>
<div><h4>Tongue</h4><p>Lobed, nodular.</p></div>
<div><h4>Lip</h4><p>Pseudocleft.</p></div>
<div><h4>Digits</h4><p>Short, uneven.</p></div>
<div><h4>Adults</h4><p>Cystic kidneys.</p></div>
<div><h4>Males</h4><p>Usually lost.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the mouth of any child with odd short fingers and a cleft palate: accessory frenula with a lobulated tongue settle the diagnosis without a test. Then set up lifelong blood pressure and kidney monitoring, since polycystic kidney disease usually appears in adulthood, and screen female relatives even when they have no mouth or finger findings ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>X-linked dominant OFD1 ciliopathy, usually lethal in males before birth ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>OFD1 is a centriolar and basal body protein; its loss disrupts ciliary signalling in palate, tongue, limb, brain and kidney.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Estimates of renal cystic disease range from about half to fewer than half.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Multiple thick accessory frenula, lobulated or clefted tongue with hamartomatous nodules in at least a third, median pseudocleft of the upper lip, cleft or high arched palate, missing or malpositioned teeth.</li><li>Brachydactyly, clinodactyly, syndactyly and sometimes polydactyly, often asymmetrical; hypertelorism, broad nasal root, alar hypoplasia, dry sparse hair, milia in infancy.</li><li>Polycystic kidney disease presenting in adulthood with hypertension and declining function; central nervous system malformations in a minority, with intelligence normal in most.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other oral-facial-digital syndromes", "Different inheritance and features; genetic testing"],["Ellis-van Creveld syndrome", "Accessory frenula with nail, tooth and heart defects"],["Autosomal dominant polycystic kidney disease", "No oral or digital anomalies"],["Joubert syndrome", "Molar tooth sign; OFD1 can overlap"],["Pallister-Hall syndrome", "Hypothalamic hamartoma; GLI3"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Careful oral examination for frenula, tongue lobulation and nodules; dental assessment.</li><li>Kidney ultrasound and renal function, repeated lifelong; blood pressure at every visit.</li><li>OFD1 molecular testing; brain imaging where there is learning difficulty or epilepsy; screen female relatives.</li></ul>
` },

{ id: "staging", title: "Oral-facial-digital tool", html: `
<p>Note the features present and enter blood pressure: the tool confirms the pattern and sets renal monitoring.</p>
<div class="calc" data-calc="ofdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery for cleft lip or palate, tongue nodules, accessory frenula and syndactyly.${r(1,2)}</li><li>Kidney ultrasound and renal function monitoring lifelong, with blood pressure control.</li><li>Careful blood pressure and renal monitoring during pregnancy.</li><li>Genetic counselling: an affected woman transmits to half her children, and affected male pregnancies usually miscarry.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; manage hypertension and chronic kidney disease conventionally.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnant women: monitor blood pressure and renal function closely.</li><li>Female relatives without oral or digital findings: still screen for renal disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with normal kidneys", "Monitor lifelong; disease appears in adulthood"],["Family with recurrent male pregnancy loss", "A clue to X-linked male lethality"],["Learning difficulty or seizures", "Image the brain for callosal or posterior fossa anomalies"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, hypertension, feeding and speech difficulty from oral anomalies, epilepsy in a minority.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual blood pressure and renal function for life; dental and speech review in childhood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with cleft palate and irregular short fingers", [F.s("Oral examination for frenula and tongue lobulation; OFD1 testing; kidney ultrasound and function"), F.a, F.d("Accessory frenula with a lobulated nodular tongue?"), F.b([["Yes", F.e("Oral-facial-digital syndrome type 1: surgery as needed plus lifelong renal monitoring")], ["No", F.e("Another cleft or limb syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining under the tongue", "Diagnosis missed entirely", "Lift the lip and look"],["Discharging after the surgery", "Kidney disease found in renal failure", "Monitor lifelong"],["Not screening female relatives", "Silent renal disease in the family", "Screen even without oral findings"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which oral findings are characteristic?", "Accessory frenula and a lobulated tongue with nodules.")}
${qa("Intern/MO", "What is the inheritance?", "X-linked, usually lethal in males before birth.")}
${qa("Specialist", "What is the adult complication?", "Polycystic kidney disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Oral-facial-digital syndrome type 1 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1188/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Oral-facial-digital syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/oral-facial-digital-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tongue nodule frequency and surgical treatment, renal disease estimates, monitoring and relative screening advice, pregnancy advice, X-linked male lethality", "<span class='warn'>Search summary</span>", "GeneReviews"],["The oral examination, mosaic asymmetry of digital anomalies, facial and hair findings, adult polycystic kidney disease, central nervous system malformations, male pregnancy loss as a clue", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ofdcalc"]], "qc")}
` }
]
});
