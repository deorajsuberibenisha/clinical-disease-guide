/* Renal and perinephric abscess — NEW (batch N-149, 22 Dec 2026, session fac334e4). Sources (search summaries): Korean series PMC2880271 (mean size 3.6 cm; diabetes 46.9%; fever 83.7%, flank pain 53.1%; small abscesses respond to IV antibiotics; medium 3–5 cm inconsistent); PMC2686968 (size and location guide treatment; <3, 3–5, >5 cm); West China 10-year series PMC4707163; Medscape perinephric abscess (all need prompt treatment; percutaneous drainage plus antibiotics); AMBOSS (correctly diagnosed on presentation in about one-third; CT preferred; antibiotics alone for <3 cm; diabetes 30–45%); Indian series PMC4922397 (fever 97%, CVA tenderness 93%); StatPearls (suspect if febrile after 4–5 days of antibiotics for pyelonephritis; CT with contrast best; empiric cover Gram-negatives and S. aureus); PubMed 27220893 (> 3 cm or not responding → drain). Bhutan STG: no section. Marked: antibiotic durations (expert). */
registerPage({
id: "renal-perinephric-abscess",
title: "Renal and Perinephric Abscess",
subtitle: "A pyelonephritis that is still febrile after 4–5 days of antibiotics may hide pus in or around the kidney. Diabetes is the commonest risk factor. CT confirms it; small abscesses may settle with antibiotics, larger ones need drainage.",
age: "Adults", specs: ["uro","id","neph"],
keywords: ["renal abscess","perinephric abscess","perirenal abscess","kidney abscess","pyelonephritis not improving","flank abscess","renal carbuncle","emphysematous pyelonephritis","percutaneous drainage kidney"],
related: ["uti-adult","dm-adult","sepsis-adult","stones-adult","pyomyositis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect it when <b>pyelonephritis is still febrile after 4–5 days of correct antibiotics</b>, or with a flank mass.${r(1)} Only about one-third are diagnosed at first presentation — image early.${r(2)} <b>CT with contrast</b> is best; abscesses <b>&lt; 3 cm</b> may resolve with IV antibiotics, larger or non-responding ones need <b>percutaneous drainage</b>.${r(2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Fever > 4–5 days on antibiotics.</p></div>
<div><h4>Risk</h4><p>Diabetes (30–47%), stones.</p></div>
<div><h4>Test</h4><p>CT with contrast.</p></div>
<div><h4>&lt; 3 cm</h4><p>IV antibiotics.</p></div>
<div><h4>> 3 cm / failing</h4><p>Drain.</p></div>
<div><h4>Gas</h4><p>Emphysematous — urgent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Diabetes is increasingly common in Bhutan; a diabetic with 'pyelonephritis' not settling needs ultrasound at least, and CT and drainage at JDWNRH or a regional referral hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Usual route", "Organism"], [["Renal cortical abscess (carbuncle)", "Blood-borne from skin infection", "S. aureus"],["Corticomedullary abscess", "Ascending UTI with obstruction/reflux", "E. coli, Klebsiella, Proteus"],["Perinephric abscess", "Rupture of a renal abscess; stones", "Gram-negatives, S. aureus"]])}
<p>${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Obstructed, infected kidney tissue liquefies; pus may break through the capsule into perinephric fat within Gerota's fascia and spread to psoas, subphrenic space or flank.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["3–5 cm abscess", "Antibiotics alone sometimes work; inconsistent", "Drain if not improving in 48–72 h"],["Perinephric abscess", "Medscape: drain nearly all", "Drain unless very small"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever (83–97%), flank pain, costovertebral angle tenderness (93%), sometimes a mass.${r(3,4)}</li><li>Often subacute, weight loss; urine may be normal if the abscess is blood-borne.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Uncomplicated pyelonephritis", "Settles within 72 h"],["Obstructed infected kidney (pyonephrosis)", "Hydronephrosis on ultrasound — emergency drainage"],["Emphysematous pyelonephritis", "Gas on CT, diabetic, very ill"],["Psoas abscess", "Hip flexion pain"],["Renal tumour", "Mass, no fever"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["CT with contrast", "Best — size, extent, gas"],["Ultrasound", "First line where CT absent; hydronephrosis"],["Urine and blood cultures", "Before antibiotics"],["CBC, CRP, creatinine, glucose", "Severity, diabetes"],["Pus culture", "From drainage"]])}
` },

{ id: "staging", title: "Abscess plan tool", html: `
<p>Enter the abscess size and days of antibiotics and tick features: the tool suggests antibiotics alone or drainage.</p>
<div class="calc" data-calc="renalabscess"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Blood and urine cultures; IV antibiotics covering Gram-negatives and S. aureus (e.g. ${dr("ceftriaxone")}; add ${dr("cloxacillin")} for blood-borne staphylococcal abscess) ${LB.exp()}.${r(1)}</li><li>&lt; 3 cm: antibiotics alone with close review.${r(2,5)}</li><li>&gt; 3 cm, perinephric, or not improving: ultrasound/CT-guided percutaneous drainage.${r(5)}</li><li>Relieve obstruction (stent/nephrostomy); control glucose.</li><li>Surgery/nephrectomy for failed drainage or a destroyed kidney.</li><li>Total antibiotic course usually several weeks, guided by imaging ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("ceftriaxone"), "Empirical IV"],[dr("cloxacillin"), "S. aureus"],[dr("piptazo") + " / " + dr("meropenem"), "Severe or resistant organisms"],[dr("ciprofloxacin"), "Oral step-down by culture"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Diabetes: higher risk, emphysematous forms; tight glucose control.${r(2)} Pregnancy: ultrasound first.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Diabetic, day 5 of ceftriaxone for pyelonephritis, still 39 °C", "Imaging — abscess or obstruction"],["4 cm renal abscess, no CT-guided drainage locally", "Ultrasound-guided drainage or transfer"],["Gas in kidney on X-ray", "Emphysematous pyelonephritis — urgent urology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, spread to psoas/subphrenic space, loss of kidney, fistula.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat imaging until resolved (3–14 weeks in one series); look for stones or obstruction.${r(3)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pyelonephritis not settling", [F.s("Cultures, ultrasound/CT"), F.a, F.d("Abscess size"), F.a, F.b([["< 3 cm", F.e("IV antibiotics, review")], ["> 3 cm / perinephric", F.e("Percutaneous drainage")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Changing antibiotics again without imaging", "Pus not drained", "Image at 72 h of no response"],["Trusting a clear urine", "Blood-borne abscess", "Blood cultures, CT"],["Ignoring glucose", "Poor healing", "Control diabetes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest risk factor?", "Diabetes mellitus.")}
${qa("Intern/MO", "When to suspect?", "Fever persisting 4–5 days on antibiotics for pyelonephritis.")}
${qa("Specialist", "Size threshold for drainage?", "Generally > 3 cm or not responding.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls: Perinephric abscess — summary.</li>
<li id="ref-2">AMBOSS: Perinephric abscess; Medscape: Perinephric abscess — summaries.</li>
<li id="ref-3">Renal abscess series, PMC2880271 — summary.</li>
<li id="ref-4">Renal and perinephric infections series, PMC4922397 — summary.</li>
<li id="ref-5">Retroperitoneal abscess review, PubMed 27220893 — abstract.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Series, reviews"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Antibiotic choice/duration", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "renalabscess"]], "qc")}
` }
]
});
