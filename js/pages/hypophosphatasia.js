/* Hypophosphatasia — NEW (batch N-413, 22 Dec 2026). Related: raised-alp-approach, rickets-child, osteomalacia-adult, osteoporosis-adult, stress-fractures, cppd-pseudogout, craniosynostosis, dental-caries, neoseizure-child, zinc-deficiency. Sources (search summaries): GeneReviews NBK1150 (drugs to avoid — bisphosphonates, denosumab, excess vitamin D, teriparatide in children); PMC6676257, PMC6161731, PMC8658462 (TNAP mechanism, PPi, PLP, pyridoxine-responsive seizures, adult teeth/joints); Dove DDDT asfotase alfa profile; PMC6958520; IJMS reviews; White Rose eprint. Inheritance, clinical forms, low ALP clue, PLP/PEA testing, X-ray signs, differential, supportive management recalled, marked. Calculator: hppcalc. */
registerPage({
id: "hypophosphatasia",
title: "Hypophosphatasia",
subtitle: "Reviews and GeneReviews (via search summary): reduced tissue-nonspecific alkaline phosphatase (TNAP, ALPL gene) causes accumulation of substrates — inorganic pyrophosphate (inhibits mineralisation) and pyridoxal-5′-phosphate (PLP, active vitamin B6); seizures may respond to pyridoxine; adults lose secondary teeth prematurely and have joint pain/inflammation; asfotase alfa (recombinant TNSALP enzyme replacement) for severe disease; avoid bisphosphonates, denosumab and excess vitamin D; teriparatide contraindicated in children. Recalled: autosomal recessive (severe) or dominant (milder); forms — perinatal (lethal), infantile (< 6 months; hypercalcaemia, craniosynostosis, rickets, respiratory failure, B6-responsive seizures), childhood (premature loss of primary teeth with roots intact before age 5, rickets, short stature, bone pain), adult (metatarsal stress fractures, femoral pseudofractures, chondrocalcinosis/CPPD, early tooth loss), odontohypophosphatasia; key clue persistently LOW ALP for age (often missed as \"normal\"); raised PLP (stop B6 supplements 1 week before) and urine phosphoethanolamine; ALPL genetic testing; X-ray — \"tongues\" of radiolucency, rickets, pseudofractures; differential — osteomalacia/rickets (ALP high), osteoporosis (ALP normal), drugs lowering ALP (bisphosphonates), hypothyroidism, zinc/magnesium deficiency, Wilson disease, malnutrition; management — dental care, orthopaedic fixation (intramedullary rods), NSAIDs for pain, avoid excess calcium; atypical femoral fracture risk with bisphosphonates.",
age: "Neonates to adults", specs: ["endo","paeds","rheum","ortho"],
keywords: ["hypophosphatasia","low alkaline phosphatase","alpl gene","early loss of baby teeth","premature tooth loss child","tnsalp deficiency","asfotase alfa","metatarsal stress fracture low alp","pseudofracture low alp"],
related: ["raised-alp-approach","rickets-child","osteomalacia-adult","osteoporosis-adult","stress-fractures","cppd-pseudogout","craniosynostosis","dental-caries","neoseizure-child","zinc-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistently LOW alkaline phosphatase (ALP) for age — with early loss of baby teeth (roots intact) in a child, rickets-like bones, poor growth, infant seizures, or in adults recurrent metatarsal stress fractures, thigh pseudofractures and chondrocalcinosis — suggests hypophosphatasia; confirm with raised vitamin B6 (PLP) and ALPL gene testing; do NOT give bisphosphonates or denosumab; severe cases may receive asfotase alfa enzyme replacement.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Low ALP.</p></div>
<div><h4>Teeth</h4><p>Early loss.</p></div>
<div><h4>Test</h4><p>PLP high, ALPL.</p></div>
<div><h4>Adults</h4><p>Stress fractures.</p></div>
<div><h4>Avoid</h4><p>Bisphosphonates.</p></div>
<div><h4>Treat</h4><p>Asfotase alfa.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a low ALP on routine LFTs should not be ignored — check it is repeatedly low, ask about early tooth loss and fractures, and avoid starting ${dr("alendronate")} in such patients; PLP and ALPL testing require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe forms ~1 in 100,000–300,000; milder forms more common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of TNAP raises extracellular pyrophosphate (blocks hydroxyapatite formation → rickets/osteomalacia) and PLP (CNS B6 deficiency → seizures); calcium and phosphate accumulate, causing hypercalcaemia in infants.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of enzyme replacement in adults varies by country.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infant: poor feeding, hypercalcaemia, craniosynostosis, rickets, seizures, respiratory failure.</li><li>Child: tooth loss before age 5, bowed legs, short stature, waddling gait.</li><li>Adult: metatarsal fractures, femoral pseudofractures, CPPD, muscle and joint pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Nutritional rickets/osteomalacia", "ALP high, low vitamin D"],["Osteoporosis", "ALP normal"],["Osteogenesis imperfecta", "Blue sclerae, ALP normal"],["Low ALP from drugs/malnutrition", "Bisphosphonates, zinc/magnesium deficiency, hypothyroidism"],["Cleidocranial dysplasia", "Clavicle defects"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeated age-adjusted ALP.</li><li>PLP (off B6 supplements), urine phosphoethanolamine.</li><li>Calcium, phosphate, PTH, vitamin D; X-rays; ALPL genetics.</li></ul>
` },

{ id: "staging", title: "Hypophosphatasia tool", html: `
<p>Enter ALP and PLP: the tool assesses likelihood and safety advice.</p>
<div class="calc" data-calc="hppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asfotase alfa for perinatal/infantile/severe childhood forms.${r(1,2)}</li><li>${dr("pyridoxine")} for B6-responsive seizures.</li><li>Dental care; orthopaedic fixation (intramedullary rods); NSAIDs for pain.</li><li>Avoid bisphosphonates, denosumab, excess vitamin D/calcium.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Asfotase alfa: injection-site reactions, ectopic calcification — eye and kidney checks.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with hypercalcaemia: limit calcium intake.</li><li>Adults labelled osteoporosis: check ALP before antiresorptives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low ALP, osteoporosis treatment planned", "Exclude HPP first"],["Child loses incisors at 3", "Check ALP, dental referral"],["Infant seizures unresponsive", "Pyridoxine trial, ALP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, non-union, respiratory failure, nephrocalcinosis, chronic pain, dental loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endocrine/metabolic bone clinic; dental 6-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low ALP for age", [F.s("Repeat; exclude drugs/malnutrition"), F.a, F.d("PLP high ± symptoms?"), F.b([["Yes", F.e("HPP: ALPL genetics; avoid antiresorptives")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring low ALP", "Missed diagnosis", "Flag low values"],["Bisphosphonate for fractures", "Atypical fractures", "Check ALP first"],["PLP while on B6", "False high", "Stop supplements 1 week"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab clue?", "Low alkaline phosphatase.")}
${qa("Intern/MO", "Dental sign in children?", "Early loss of primary teeth with roots intact.")}
${qa("Specialist", "Drug class to avoid?", "Bisphosphonates (and denosumab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Hypophosphatasia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1150/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Hypophosphatasia review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6676257" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, PLP, teeth, asfotase, drugs to avoid", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Forms, tests, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hppcalc"]], "qc")}
` }
]
});
