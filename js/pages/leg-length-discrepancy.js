/* Leg length discrepancy — NEW (batch N-350, 22 Dec 2026). Related: gait-variants-child, gait-disorder-adult, hip-child, joint-replacement-aftercare, lbp-adult, scoliosis, cerebral-palsy, pelvic-fractures, bonejoint-child, limping-child. Sources (search summaries): Updates in the management of LLD: systematic review 2024 (PMC11257626 — goals equal lengths); Leg length discrepancy — treatment indications and strategies (German review 2020; PubMed 32865491 — prediction within 2 cm; lengthening > 5 cm); PMC7477698 (no national/international guidelines); HSS (lift < 2 cm; epiphysiodesis 2–5 cm); CHOP; AAOS OrthoInfo; Newcastle teaching (lifts rarely long-term; epiphysiodesis > 2 cm; > 8 cm contraindication); historical thresholds 1.5–5 cm; PubMed 18197038. Measurement, imaging, prediction, hemihypertrophy recalled, marked. Calculator: lldcalc. */
registerPage({
id: "leg-length-discrepancy",
title: "Leg length discrepancy",
subtitle: "A difference in leg length, structural (bone) or functional (pelvic tilt, contracture, scoliosis), from congenital, growth-plate, post-fracture, infective, neuromuscular or post-arthroplasty causes (via search summary). Via search summary: No national or international guideline; thresholds vary; Under 2 cm: shoe lift; Predicted 2–5 cm in a growing child: epiphysiodesis; Over 5 cm: lengthening ± contralateral epiphysiodesis; Recalled: Measure with blocks under the short leg (pelvic levelling) or ASIS-to-medial-malleolus; confirm with long-leg X-ray or EOS imaging; Predict final difference with growth charts or the multiplier method; Look for hemihypertrophy (Wilms tumour screening);",
age: "Children (growing) and adults (including after hip replacement)", specs: ["ortho","paeds"],
keywords: ["leg length discrepancy","limb length inequality","shoe lift","epiphysiodesis","limb lengthening","multiplier method","block test pelvis","scanogram","hemihypertrophy","post hip replacement leg length","functional leg length","growth plate injury"],
related: ["gait-variants-child","gait-disorder-adult","hip-child","joint-replacement-aftercare","lbp-adult","scoliosis","cerebral-palsy","pelvic-fractures","bonejoint-child","limping-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For a leg length difference, first decide whether it is true (bone) or apparent (pelvic tilt, contracture, scoliosis) using blocks under the short leg and a long-leg X-ray, then act by size and remaining growth: under 2 cm usually needs only a shoe lift if symptomatic; a predicted 2–5 cm difference in a growing child suits timed epiphysiodesis of the longer leg; over 5 cm needs specialist lengthening — and look for causes such as hemihypertrophy, old fracture, infection or hip disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>True vs apparent.</p></div>
<div><h4>Measure</h4><p>Blocks, X-ray.</p></div>
<div><h4>&lt;2 cm</h4><p>Shoe lift.</p></div>
<div><h4>2–5 cm</h4><p>Epiphysiodesis.</p></div>
<div><h4>&gt;5 cm</h4><p>Lengthening.</p></div>
<div><h4>Cause</h4><p>Hemihypertrophy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a simple inner-sole raise or cobbler-added heel corrects most small discrepancies; growing children with larger differences need referral to orthopaedics at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Small differences (< 1 cm) are common and usually harmless (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Growth plate damage/stimulation, congenital deficiency, neuromuscular asymmetry.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for each treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Limp, toe-walking on short side, back/hip pain, pelvic obliquity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Apparent LLD (contracture, scoliosis), DDH, SCFE, Perthes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Block test; long-leg standing X-ray/EOS; bone age.</li></ul>
` },

{ id: "staging", title: "Leg length tool", html: `
<p>Enter the difference: the tool suggests management.</p>
<div class="calc" data-calc="lldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lift, epiphysiodesis, lengthening by size and growth.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}) for associated back pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After hip replacement: often perceived; wait 3–6 months before lift.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hemihypertrophy", "Abdominal ultrasound screening (Wilms)"],["Progressive in child", "Paediatric orthopaedics"],["Adult with back pain + 1 cm", "Trial heel lift"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gait problems, back pain, scoliosis compensation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 monthly in growing children.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leg length difference", [F.s("True vs apparent; measure"), F.a, F.d("> 2 cm predicted at maturity?"), F.b([["No", F.e("Lift if symptomatic")], ["Yes", F.e("Orthopaedic: epiphysiodesis/lengthening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Tape measure only", "Inaccurate", "Blocks/X-ray"],["Missing apparent LLD", "Wrong treatment", "Check contractures"],["Late referral in child", "Lost growth", "Predict early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Small LLD treatment?", "Shoe lift.")}
${qa("Intern/MO", "Imaging?", "Long-leg X-ray.")}
${qa("Specialist", "2–5 cm growing child?", "Epiphysiodesis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LLD systematic review 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11257626/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">LLD treatment indications (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32865491/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">AAOS limb length discrepancy (via search summary). <a href="https://orthoinfo.aaos.org/en/diseases--conditions/limb-length-discrepancy" target="_blank" rel="noopener">AAOS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds", "<span class='warn'>Search summary</span>", "No guideline"],["Measurement, prediction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lldcalc"]], "qc")}
` }
]
});
