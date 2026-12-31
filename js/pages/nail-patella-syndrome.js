/* Nail–patella syndrome — NEW (batch N-400, 22 Dec 2026). Related: alport-syndrome, glaucoma, proteinuria-approach, patellar-dislocation, elbow-injuries, ckd-adult, haematuria-child, nephrotic-child, knee-pain-adult, preeclampsia-preg. Sources (search summaries): GeneReviews Nail-patella syndrome (NBK1132, revised Dec 2023 — LMX1B, iliac horns pathognomonic, tetrad, kidney 30–50%/ESKD ≤15%, glaucoma screening, AD, 5–10% no variant, avoid chronic NSAIDs); MedlinePlus Genetics; Merck Manual Professional. Detailed nail/knee/elbow findings, neurological/psychiatric features, monitoring schedule, pregnancy and ACEi/ARB recalled, marked. Calculator: npscalc. */
registerPage({
id: "nail-patella-syndrome",
title: "Nail–patella syndrome",
subtitle: "GeneReviews NBK1132 (revised 2023) and Merck/MedlinePlus (via search summary): diagnosis by suggestive findings and/or heterozygous LMX1B pathogenic variant; iliac horns pathognomonic; tetrad — nail, knee, elbow changes and iliac horns; nail changes most constant; kidney involvement (proteinuria ± haematuria) in 30–50%, kidney failure in up to 15%; primary open-angle glaucoma and ocular hypertension more frequent and younger — screen from when a child can cooperate; autosomal dominant; 5–10% with clinical features have no detectable LMX1B variant; treat low bone density, hypertension, constipation/IBD, glaucoma, epilepsy, dental issues as usual; avoid chronic NSAIDs (kidney harm). Recalled: nails — absent/hypoplastic, triangular lunulae, thumbs most affected; small or absent patellae, recurrent patellar dislocation, knee pain; elbow — limited extension, radial head dislocation; neuropathic symptoms, ADHD, depression; yearly urine protein and blood pressure; pregnancy — preeclampsia risk higher; ACE inhibitor/ARB for proteinuria.",
age: "All ages (diagnosed in childhood or adulthood)", specs: ["ortho","neph","eye","paeds"],
keywords: ["nail patella syndrome","nail-patella syndrome","iliac horns","lmx1b","absent patella","triangular lunula","hereditary onycho-osteodysplasia","fong disease","small kneecap nail dystrophy"],
related: ["alport-syndrome","glaucoma","proteinuria-approach","patellar-dislocation","elbow-injuries","ckd-adult","haematuria-child","nephrotic-child","knee-pain-adult","preeclampsia-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small or missing thumbnails (often with triangular moons), small or absent kneecaps that dislocate, elbows that will not straighten, and bony "horns" on the pelvis on X-ray point to nail–patella syndrome, a dominant LMX1B disorder; the hidden risks are kidney disease (protein in urine in up to half, kidney failure in up to 15%) and early glaucoma — so check urine and blood pressure every year, screen eye pressure, and avoid regular NSAIDs.${r(1,2)}</p>
<div class="glance">
<div><h4>Nails</h4><p>Thumbs, lunulae.</p></div>
<div><h4>Knees</h4><p>Small patella.</p></div>
<div><h4>X-ray</h4><p>Iliac horns.</p></div>
<div><h4>Kidney</h4><p>Proteinuria.</p></div>
<div><h4>Eye</h4><p>Glaucoma.</p></div>
<div><h4>Avoid</h4><p>Chronic NSAIDs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with recurrent kneecap dislocation and nail dystrophy can be recognised clinically and with a pelvic X-ray; arrange yearly urine dipstick and BP at the BHU and eye pressure checks at the regional hospital; genetic testing is done abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 50,000; variable even within families (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>LMX1B is a transcription factor for dorsal limb patterning, glomerular podocytes and the anterior eye segment; haploinsufficiency causes the skeletal, kidney and eye features.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of kidney involvement varies by series (30–50%).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Nail hypoplasia/dystrophy, worst on thumbs; triangular lunulae.</li><li>Small/absent patellae, dislocation, knee pain.</li><li>Elbow: limited extension, radial head dislocation.</li><li>Iliac horns; proteinuria, haematuria, hypertension; glaucoma; neuropathic pain, constipation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Small patella syndrome", "No nail/kidney features (TBX4)"],["Alport syndrome", "Hearing loss, haematuria, no skeletal signs"],["Isolated patellar instability", "Normal nails"],["Onychodystrophy (fungal/psoriasis)", "Acquired, no skeletal features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pelvic X-ray (iliac horns), knee/elbow X-ray.</li><li>Urine protein/creatinine ratio, creatinine, BP.</li><li>Eye pressure, visual fields; LMX1B testing.</li></ul>
` },

{ id: "staging", title: "NPS tool", html: `
<p>Tick the findings: the tool rates the likelihood and monitoring needs.</p>
<div class="calc" data-calc="npscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Annual urine protein and BP; ACE inhibitor (${dr("enalapril")}) or ARB for proteinuria/hypertension.${r(1,2)}</li><li>Glaucoma screening and treatment (${dr("timolol")} etc.).</li><li>Orthopaedics/physiotherapy for knees and elbows; bone density.</li><li>Avoid chronic NSAIDs; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ACE inhibitors are contraindicated in pregnancy — plan before conception.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: higher preeclampsia risk — monitor BP and urine.</li><li>Children: start glaucoma screening when cooperative.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with recurrent patellar dislocation and odd thumbnails", "Pelvic X-ray, urine, eye pressure"],["Proteinuria rising", "ACEi/ARB, nephrology"],["Knee pain needing regular analgesia", "Paracetamol, avoid chronic NSAIDs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, glaucoma-related vision loss, arthritis, dislocations.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong yearly kidney and eye checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nail dystrophy + small patella", [F.s("Pelvic X-ray, urine, IOP"), F.a, F.d("Iliac horns or LMX1B variant?"), F.b([["Yes", F.e("NPS: yearly urine/BP/eye checks")], ["No", F.e("Consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as orthopaedic only", "Missed kidney/eye disease", "Screen urine and IOP"],["Long-term NSAIDs", "Kidney damage", "Avoid"],["No family screening", "Missed relatives", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pathognomonic sign?", "Iliac horns.")}
${qa("Intern/MO", "Gene?", "LMX1B.")}
${qa("Specialist", "Two key screening areas?", "Kidney (proteinuria) and eye (glaucoma).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Nail-patella syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1132/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Nail-patella syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/nail-patella-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, tetrad, kidney, glaucoma, NSAIDs", "<span class='warn'>Search summary</span>", "GeneReviews"],["Detailed features, monitoring, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "npscalc"]], "qc")}
` }
]
});
