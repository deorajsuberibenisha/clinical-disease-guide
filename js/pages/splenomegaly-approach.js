/* Approach to splenomegaly — NEW (batch N-119, 16 Dec 2026).
   Related: malaria-adult, kala-azar, haemolytic-anaemia, cirrhosis-adult, leukaemia-lymphoma, infectious-mononucleosis, hepatomegaly-approach.
   Sources read: Merck Manual Professional, Splenomegaly (Dec 2024): almost always secondary; temperate causes (rheumatic disorders, cirrhosis/
   portal hypertension, haemolytic anaemias, infections — hepatitis, mononucleosis, infiltrative — MASLD, sarcoid, amyloid, Gaucher,
   lymphoproliferative, myeloproliferative, CML); tropics — malaria, visceral leishmaniasis, schistosomiasis; massive (> 8 cm below costal margin)
   — CLL, CML, Gaucher, hairy cell, NHL, polycythaemia vera, myelofibrosis; early satiety, LUQ pain, infarction (sudden pain, rub, shoulder pain),
   rupture after trauma; palpation sensitivity 60–70%, percussion 60–80%; up to 3% of thin healthy people palpable; ultrasound test of choice;
   exclude occult infection first; CBC, smear, LFTs, CT; flow cytometry; smear clues; isolated ALP rise = infiltration; treatment = underlying cause;
   avoid contact sports and weight-lifting; splenectomy for severe hypersplenism or pressure symptoms. Bhutan STG 2024 mentions splenomegaly in
   malaria, kala-azar and haemolytic sections. Marked: Hackett grading, vaccination after splenectomy (expert), local epidemiology. */
registerPage({
id: "splenomegaly-approach",
title: "Approach to an enlarged spleen (splenomegaly)",
subtitle: "An enlarged spleen is a sign, not a diagnosis. In South Asia think first of malaria, kala-azar, thalassaemia and portal hypertension; a massive spleen suggests chronic myeloid leukaemia, myelofibrosis or kala-azar. Find the cause, protect the spleen from injury, and treat what drives it.",
age: "All ages", specs: ["medicine", "paeds", "gi", "id"],
keywords: ["splenomegaly", "enlarged spleen", "massive splenomegaly", "hypersplenism", "spleen palpable", "left upper quadrant mass", "splenic infarction", "tropical splenomegaly", "hyperreactive malarial splenomegaly", "Hackett grade"],
related: ["malaria-adult", "kala-azar", "haemolytic-anaemia", "cirrhosis-adult", "leukaemia-lymphoma", "infectious-mononucleosis", "hepatomegaly-approach"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Splenomegaly is almost always secondary (Merck).${r(1)} In the tropics the commonest causes are <b>infections — malaria, visceral leishmaniasis, schistosomiasis</b>; elsewhere cirrhosis with portal hypertension, haemolytic anaemias, infections, infiltrative and haematological disorders (Merck).${r(1)} A <b>massive spleen</b> (> 8 cm below the costal margin) points to CML, myelofibrosis, polycythaemia vera, CLL, hairy cell leukaemia, lymphoma or Gaucher (Merck).${r(1)} Exclude infection first; ultrasound confirms size (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Ultrasound.</p></div>
<div><h4>First</h4><p>Exclude infection.</p></div>
<div><h4>Tropics</h4><p>Malaria, kala-azar.</p></div>
<div><h4>Massive</h4><p>CML, myelofibrosis.</p></div>
<div><h4>Bloods</h4><p>CBC, smear, LFT.</p></div>
<div><h4>Protect</h4><p>No contact sport.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG mentions splenomegaly under malaria, kala-azar and haemolytic anaemia ${r(2)}. Malaria persists in southern border districts and kala-azar cases are reported, so travel/residence history matters; thalassaemia and HbE trait occur in Bhutanese families ${LB.loc()}. Hepatitis B–related cirrhosis is a common cause of congestive splenomegaly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples (Merck)"], [
["Infection", "Malaria, visceral leishmaniasis, schistosomiasis, typhoid, infectious mononucleosis, hepatitis, endocarditis, brucellosis, miliary TB, histoplasmosis"],
["Congestion", "Cirrhosis with portal hypertension; portal/splenic vein thrombosis"],
["Haemolysis", "Thalassaemias, sickle variants, hereditary spherocytosis, enzymopathies"],
["Myelo/lymphoproliferative", "CML, CLL, hairy cell, lymphoma, myelofibrosis, polycythaemia vera"],
["Inflammatory/infiltrative", "Felty, SLE, sarcoidosis, amyloid, HLH, Gaucher, Niemann–Pick"],
["Structural", "Cysts (old haematoma), hydatid " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanisms", html: `<p>The spleen enlarges by immune hyperplasia (infection, inflammation), work hypertrophy (removing abnormal red cells), congestion (portal hypertension) or infiltration (malignant cells, storage material) ${LB.exp()}. A large spleen pools and destroys cells — <b>hypersplenism</b> — causing cytopenias (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Imaging to confirm", "Always ultrasound", "Clinical if obvious", "Ultrasound when examination equivocal (Merck)"],
["Asymptomatic mild splenomegaly", "Full work-up incl. marrow", "CBC, smear, LFT, CT", "Extent unclear (Merck) — start basic, widen if abnormal"]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Early satiety, LUQ fullness or pain; sudden severe pain = infarction; trauma + pain/shock = rupture (Merck).</li>
<li>Fever, travel to malarial/kala-azar areas, weight loss, night sweats, jaundice, alcohol, hepatitis B/C (expert).</li>
<li>Anaemia, infections, bleeding → hypersplenism/marrow disease (Merck).</li>
<li>Examine: start in right iliac fossa and move up; percussion; lymph nodes, liver, signs of chronic liver disease, rub/bruit (Merck; technique expert).</li>
<li>Up to 3% of thin healthy people have a palpable spleen (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Is it the spleen?", html: `
${tbl(["Left upper quadrant mass", "Clue"], [
["Spleen", "Notch, moves with breathing, cannot get above it, dull to percussion " + LB.exp()],
["Enlarged left kidney", "Ballotable, resonant over it " + LB.exp()],
["Left hepatic lobe", "Merck"],
["Adrenal or gastric mass", "Merck; imaging"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Why (Merck)"], [
["Ultrasound abdomen", "Confirm size; liver, portal flow"],
["CBC + peripheral smear", "Cytopenias, blasts, atypical lymphocytes, target/sickle cells, spherocytes, teardrops"],
["Malaria test (RDT/smear)", "Tropics, fever"],
["rK39 test", "Kala-azar " + LB.exp()],
["LFT, hepatitis B/C", "Cirrhosis; isolated ALP rise = infiltration"],
["Blood cultures", "Endocarditis, typhoid"],
["Hb electrophoresis", "Thalassaemia/HbE " + LB.exp()],
["CT, flow cytometry, bone marrow", "Lymphoma, leukaemia, storage disease"]])}` },

{ id: "staging", title: "Splenomegaly work-up tool", html: `
<p>Enter the spleen size and tick the context: the tool grades size, lists the likely causes and first tests (Merck; Hackett-style grading expert).</p>
<div class="calc" data-calc="spleenwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause: antimalarials, kala-azar therapy, portal hypertension care, haematology referral (Merck).</li>
<li>Asymptomatic enlargement needs no treatment of the spleen itself (Merck).</li>
<li>Avoid contact sports and heavy lifting while enlarged (Merck).</li>
<li>Splenectomy for severe hypersplenism or pressure symptoms (Merck) — vaccinate (pneumococcal, Hib, meningococcal) ≥ 2 weeks before ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug treats splenomegaly itself — treatment depends on the cause (see malaria, kala-azar, CML/leukaemia, cirrhosis chapters) (Merck).${r(1)} After splenectomy: lifelong fever plan and vaccines; antibiotic prophylaxis in children ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Infection, haemolytic anaemia (thalassaemia), storage diseases " + LB.exp()],
["Pregnancy", "Malaria risk; splenic artery aneurysm rupture (rare) " + LB.exp()],
["Travellers/migrants", "Malaria, kala-azar, schistosomiasis (Merck)"],
["Infectious mononucleosis", "Avoid contact sport for weeks " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Massive spleen, high WBC with basophils", "CML — BCR-ABL, haematology"],
["Fever 3 months, weight loss, pancytopenia, from endemic area", "Kala-azar — rK39"],
["Child with anaemia, jaundice, big spleen, family history", "Thalassaemia/spherocytosis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hypersplenism, cytopenias", "Merck"],
["Splenic infarction", "Sudden LUQ pain, rub (Merck)"],
["Rupture", "Trauma, infection (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat examination/ultrasound to confirm regression after treating the cause ${LB.exp()}. Persistent unexplained splenomegaly needs haematology review (Merck).${r(1)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palpable spleen", [F.s("Confirm (ultrasound if unsure)"), F.a, F.d("Fever / endemic area?"), F.a, F.b([["Yes", F.e("Malaria, kala-azar, typhoid, endocarditis")], ["No", F.e("CBC, smear, LFT, CT → haematology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Palpating from the umbilicus up", "Misses huge spleen", "Start in right iliac fossa"],
["Skipping infection tests", "Treatable cause missed", "Infection first (Merck)"],
["Contact sport allowed", "Rupture", "Advise avoidance (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest causes in the tropics?", "Malaria, visceral leishmaniasis, schistosomiasis (Merck).")}
${qa("Intern/MO", "Test to confirm splenomegaly?", "Ultrasound (Merck).")}
${qa("Specialist", "Causes of massive splenomegaly?", "CML, myelofibrosis, PV, CLL, hairy cell, NHL, Gaucher (Merck); kala-azar, malaria in tropics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Splenomegaly (Dec 2024). <a href="https://www.merckmanuals.com/professional/hematology/spleen-disorders/splenomegaly" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — malaria, kala-azar, haemolytic anaemia sections.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck splenomegaly", "<span class='pass'>Read directly</span>", "Causes, testing"],
["Bhutan STG", "<span class='pass'>Read directly</span>", "Mentions only"],
["Calculator", "<span class='pass'>Tested</span>", "spleenwork"]], "qc")}` }
]
});
