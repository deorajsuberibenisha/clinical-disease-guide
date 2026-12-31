/* Cherubism — NEW (batch N-422, 22 Dec 2026). Related: jaw-tumours-cysts, fibrous-dysplasia, noonan-syndrome, hyperparathyroidism, giant-cell-tumour-of-bone, dental-caries, genetic-counselling, neck-cysts-child, thyroid-eye-disease, cleft-child. Sources (search summaries): Papadaki et al. Orphanet J Rare Dis 2012 (PMC3359956 / Harvard DASH — SH3BP2, presentation, regression, observation, surgery indications); GeneReviews cherubism (NBK1137); Frontiers Endocrinol 2023 pharmacological management systematic review (fendo.2023.1104025, PMC10044089 — calcitonin, immunomodulators, antiresorptives, 18 patients); UFMG systematic literature review. Penetrance, appearance, lymphadenopathy, dental features, histology, grading, differential, investigations, surgical timing, vision monitoring recalled, marked. Calculator: chercalc. */
registerPage({
id: "cherubism",
title: "Cherubism",
subtitle: "Reviews (via search summary): rare autosomal dominant disorder with progressive painless bilateral symmetric osteolysis of the jaws; gain-of-function SH3BP2 variants; swelling begins at 2–7 years; symmetric, multilocular, expansile radiolucencies of mandible and/or maxilla; most regress spontaneously after puberty (some persist in young adults); longitudinal observation initial management in most; surgery for aggressive cases (orbital involvement, tooth eruption problems, nasal obstruction, glossoptosis); drugs — calcitonin (first reported, efficacy unclear), immunomodulators, antiresorptives; 2023 systematic review — only 18 treated patients, no trials, no definitive conclusion. Recalled: incomplete penetrance in females; full cheeks and upturned eyes (\"cherub\" look — scleral show from maxillary/orbital floor involvement); submandibular lymphadenopathy early; dental problems — displaced, missing, unerupted teeth, premature loss of primary teeth; histology — multinucleated giant cells (like central giant cell granuloma); grading by extent (mandible only → maxilla → orbit); differential — central giant cell granuloma, brown tumours of hyperparathyroidism (check calcium/PTH), fibrous dysplasia, Noonan-like with multiple giant cell lesions, odontogenic cysts/ameloblastoma; investigations — OPG, CT, calcium/phosphate/PTH, genetic testing; management — observation, orthodontic/dental care, avoid early surgery (rebound growth), contouring after puberty if residual deformity; vision monitoring with orbital disease.",
age: "Children (2–7 years onset) to young adults", specs: ["paeds","ent","surg"],
keywords: ["cherubism","bilateral jaw swelling child","chubby cheeks jaw lesions","sh3bp2","multilocular jaw radiolucency child","familial jaw swelling","giant cell lesions jaw bilateral","cherub face"],
related: ["jaw-tumours-cysts","fibrous-dysplasia","noonan-syndrome","hyperparathyroidism","giant-cell-tumour-of-bone","dental-caries","genetic-counselling","neck-cysts-child","thyroid-eye-disease","cleft-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young child (2–7 years) with painless, symmetric swelling of both sides of the jaw — full cheeks, sometimes upturned eyes and dental problems — with multilocular "soap-bubble" lucencies in both jaws on X-ray has cherubism (often familial, SH3BP2); check calcium/PTH to exclude hyperparathyroid brown tumours, observe because most lesions regress after puberty, support dental and orthodontic care, watch vision if the orbits are involved, and reserve surgery for aggressive disease or residual deformity after growth.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>2–7 y.</p></div>
<div><h4>Jaws</h4><p>Bilateral.</p></div>
<div><h4>X-ray</h4><p>Multilocular.</p></div>
<div><h4>Gene</h4><p>SH3BP2.</p></div>
<div><h4>Course</h4><p>Regresses.</p></div>
<div><h4>Plan</h4><p>Observe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with bilateral jaw swelling should have an OPG and calcium/PTH at JDWNRH; dental surgeons and paediatricians can observe typical cherubism; orbital involvement or airway problems need maxillofacial referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; autosomal dominant with variable expression (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SH3BP2 gain-of-function increases osteoclast activity and inflammation, replacing jaw bone with giant cell–rich fibrous tissue during growth; activity wanes after puberty.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of calcitonin and other drugs; timing of surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless bilateral jaw swelling; full cheeks.</li><li>Upturned eyes (orbital floor), scleral show.</li><li>Dental displacement/early loss; submandibular nodes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Central giant cell granuloma", "Usually unilateral"],["Brown tumour (hyperparathyroidism)", "High calcium/PTH"],["Fibrous dysplasia", "Ground-glass, unilateral"],["Noonan syndrome with giant cell lesions", "Short stature, heart defect"],["Odontogenic cyst/ameloblastoma", "Unilateral, adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OPG; CT for extent.</li><li>Calcium, phosphate, PTH, ALP.</li><li>SH3BP2 genetic testing; ophthalmology if orbital.</li></ul>
` },

{ id: "staging", title: "Cherubism tool", html: `
<p>Enter age: the tool suggests management.</p>
<div class="calc" data-calc="chercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation through puberty.${r(1,2)}</li><li>Dental/orthodontic care.</li><li>Aggressive (orbit, airway, eruption): curettage/surgery; drugs (calcitonin etc.) specialist only.</li><li>Contouring surgery after puberty if needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No proven drug; experimental use only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Family members: genetic counselling, screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Visual disturbance", "Urgent ophthalmology, CT"],["Airway/tongue displacement", "Maxillofacial surgery"],["Unilateral lesion", "Biopsy — consider other diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dental loss, malocclusion, visual impairment, psychosocial distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly with imaging until after puberty.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with bilateral jaw swelling", [F.s("OPG, Ca/PTH"), F.a, F.d("Symmetric multilocular, normal PTH?"), F.b([["Yes", F.e("Cherubism: observe, dental care")], ["No", F.e("Other causes: biopsy, endocrine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early radical surgery", "Regrowth, deformity", "Observe"],["Missing hyperparathyroidism", "Wrong diagnosis", "Check PTH"],["No eye monitoring", "Vision loss", "Ophthalmology if orbital"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical X-ray?", "Bilateral multilocular jaw radiolucencies.")}
${qa("Intern/MO", "Natural course?", "Regresses after puberty.")}
${qa("Specialist", "Gene?", "SH3BP2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Papadaki ME et al. Cherubism: best clinical practice (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3359956" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pharmacological management of cherubism: systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10044089/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, onset, regression, management, drugs", "<span class='warn'>Search summary</span>", "Reviews"],["Appearance, differential, grading", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chercalc"]], "qc")}
` }
]
});
