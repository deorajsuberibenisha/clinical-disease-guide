/* Smith–Lemli–Opitz syndrome — NEW (batch N-393, 22 Dec 2026). Related: inborn-errors-metabolism, microcephaly-macrocephaly, cleft-child, hypospadias, chd-child, autism-spectrum-disorder, adrenal-insufficiency, feeding-difficulties-child, floppy-infant, differences-sex-development. Sources (search summaries): GeneReviews Smith–Lemli–Opitz syndrome (NBK1143 — diagnosis, suggestive findings, testing approach, cholesterol supplementation evidence, sibling testing); Nowaczyk/EJHG review (toe syndactyly > 95%); PubMed 40314187 (2025 review — supplementation, simvastatin); MedlinePlus Genetics. Malformations, behaviour, photosensitivity, adrenal issues, maternal oestriol, cholesterol dose recalled, marked. Calculator: sloscalc. */
registerPage({
id: "smith-lemli-opitz-syndrome",
title: "Smith–Lemli–Opitz syndrome",
subtitle: "GeneReviews NBK1143 and reviews (via search summary): diagnosis = suggestive features plus raised 7-dehydrocholesterol (7-DHC) and/or biallelic DHCR7 variants; no formal clinical criteria; suggestive features include typical face and 2–3 toe syndactyly (over 95%); low cholesterol with high 7-DHC are the biochemical hallmarks; routine lab cholesterol may look normal because it measures 7-DHC as cholesterol; cholesterol supplementation may help (no randomised long-term trials); simvastatin under study; test siblings so supplementation can start soon after birth. Recalled: autosomal recessive defect in cholesterol synthesis (7-DHC reductase); microcephaly, ptosis, upturned nose, micrognathia, cleft palate, postaxial polydactyly, ambiguous or undervirilised male genitalia (hypospadias), heart and kidney malformations, pyloric stenosis, Hirschsprung; feeding difficulty, failure to thrive, hypotonia; intellectual disability, autism, self-injury, sleep problems; photosensitivity; adrenal insufficiency in severe cases; low maternal serum unconjugated oestriol in pregnancy; severe forms lethal; dietary cholesterol (egg yolk, cholesterol suspension) 20–40 mg/kg/day.",
age: "Newborns and children (spectrum from lethal to mild)", specs: ["paeds","neo","endo"],
keywords: ["smith lemli opitz","slos","7-dehydrocholesterol","dhcr7","toe syndactyly 2 3","cholesterol synthesis disorder","low cholesterol syndrome child","syndactyly second third toes","rsh syndrome"],
related: ["inborn-errors-metabolism","microcephaly-macrocephaly","cleft-child","hypospadias","chd-child","autism-spectrum-disorder","adrenal-insufficiency","feeding-difficulties-child","floppy-infant","differences-sex-development"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with a small head, droopy eyelids, upturned nose, small jaw, webbing between the 2nd and 3rd toes (in almost all), extra fingers, cleft palate or undervirilised genitals, feeding difficulty and poor growth may have Smith–Lemli–Opitz syndrome — a recessive defect of cholesterol synthesis; ask the lab for 7-dehydrocholesterol (ordinary cholesterol can look normal), confirm with DHCR7 testing, start dietary cholesterol supplements, watch for adrenal insufficiency and test siblings.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>2–3 toe webbing.</p></div>
<div><h4>Face</h4><p>Ptosis, small jaw.</p></div>
<div><h4>Test</h4><p>7-DHC high.</p></div>
<div><h4>Trap</h4><p>Cholesterol "normal".</p></div>
<div><h4>Treat</h4><p>Cholesterol supplement.</p></div>
<div><h4>Watch</h4><p>Adrenals.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, 7-DHC testing and DHCR7 genetics need samples sent abroad through JDWNRH; while awaiting results, dietitians can add cholesterol through egg yolk or cream to feeds; refer to paediatrics for growth, feeding and development support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 20,000–70,000 births in people of European ancestry; less often recognised in Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Deficiency of 7-dehydrocholesterol reductase (DHCR7) blocks the last step of cholesterol synthesis: low cholesterol and toxic 7-DHC accumulation disturb embryonic signalling (Sonic hedgehog), membranes, steroid hormones and myelin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cholesterol supplementation is widely used and may improve growth and behaviour, but no randomised long-term trials exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Microcephaly, ptosis, short upturned nose, micrognathia, cleft palate.</li><li>2–3 toe syndactyly (Y-shaped), postaxial polydactyly.</li><li>Genital anomalies in boys (hypospadias, ambiguous genitalia); heart, kidney, gut malformations (pyloric stenosis, Hirschsprung).</li><li>Feeding difficulty, vomiting, failure to thrive, hypotonia.</li><li>Intellectual disability, autism, self-injury, sleep disturbance, photosensitivity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Trisomy 13/18", "Karyotype abnormal"],["Pallister–Hall / other polydactyly syndromes", "Normal 7-DHC"],["Noonan syndrome", "Short stature, heart, normal sterols"],["Other cholesterol synthesis disorders", "Different sterol profile"],["Isolated syndactyly", "No other features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma 7-DHC (raised) and cholesterol by GC-MS — tell the lab SLOS is suspected.</li><li>DHCR7 gene testing; sibling testing.</li><li>Echocardiogram, renal ultrasound, hearing, eye exam; cortisol (adrenal function) in severe cases.</li></ul>
` },

{ id: "staging", title: "SLOS tool", html: `
<p>Enter weight and features: the tool suggests tests and cholesterol supplement dose.</p>
<div class="calc" data-calc="sloscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dietary cholesterol supplementation (egg yolk, cream, cholesterol suspension), about 20–40 mg/kg/day.${r(1,2)}</li><li>Feeding support (gastrostomy if needed); surgery for malformations (cleft, heart, pyloric stenosis, genital).</li><li>Developmental, behavioural and sleep support; sun protection for photosensitivity.</li><li>Stress-dose steroids if adrenal insufficiency is shown.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Simvastatin is investigational (reduces 7-DHC); melatonin for sleep; avoid drugs that inhibit cholesterol synthesis further without specialist advice (e.g. some antipsychotics affect DHCR7 — specialist review).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy screening: low maternal unconjugated oestriol may prompt testing.</li><li>Mild cases: may present later with autism and subtle features.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby with syndactyly and hypospadias, 'normal' cholesterol", "Request 7-DHC specifically"],["Collapse during infection", "Check cortisol, give stress steroids"],["Severe self-injury", "Behaviour therapy, check pain, sleep"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Failure to thrive, aspiration, adrenal crisis, early death in severe forms, intellectual disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular growth, sterol levels, development, behaviour and endocrine review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Malformations + 2–3 toe syndactyly", [F.s("Plasma 7-DHC (GC-MS)"), F.a, F.d("7-DHC raised?"), F.b([["Yes", F.e("DHCR7 test, cholesterol supplement, MDT")], ["No", F.e("Other syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on routine cholesterol", "Missed SLOS", "Ask for 7-DHC"],["Ignoring toe syndactyly", "Lost clue", "Examine toes"],["No sibling testing", "Late treatment of siblings", "Test siblings"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biochemical hallmark?", "High 7-dehydrocholesterol with low cholesterol.")}
${qa("Intern/MO", "Classic limb sign?", "2–3 toe syndactyly.")}
${qa("Specialist", "Treatment mainstay?", "Dietary cholesterol supplementation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Smith–Lemli–Opitz syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1143/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Smith–Lemli–Opitz syndrome: clinical, biochemical and genetic insights, 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40314187/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, 7-DHC, syndactyly, supplementation", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Malformations, dose, adrenal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sloscalc"]], "qc")}
` }
]
});
