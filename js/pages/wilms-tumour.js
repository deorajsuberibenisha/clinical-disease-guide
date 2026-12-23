/* Wilms tumour (nephroblastoma) — NEW (batch N-180, 22 Dec 2026). Related: childhood-solid-tumours, neuroblastoma, haematuria-child, htn-child, cancer-survivorship, palliative-child, febrile-neutropenia. Sources (search summaries): Pritchard-Jones K, et al. Nature Reviews Disease Primers / Seminars (UCL Discovery); Wilms tumour biology, diagnosis and treatment (Transl Pediatr; PMC4567702, PMC7919941, PMC7970064, PMC4054506): SIOP preoperative chemotherapy for most (except infants &lt; 6 months — direct surgery, UMBRELLA), biopsy only in specific cases; COG/NWTSG primary surgery for histology, molecular analysis, local staging; SIOP gives fewer intraoperative ruptures and lower postoperative stage; SIOP and COG histological subtypes not interchangeable; staging differs at stages II–III; outcomes excellent in both; stage IV/anaplastic poorer and late effects. ~90% survival, predisposition syndromes, ultrasound surveillance in BWS to 7 years, no repeated palpation, vincristine/actinomycin D, doxorubicin cardiotoxicity, lung metastases recalled, marked. Calculator: wilmscheck. */
registerPage({
id: "wilms-tumour",
title: "Wilms tumour (nephroblastoma)",
subtitle: "Wilms tumour is the commonest childhood kidney cancer, usually seen at 2–5 years. It most often presents as a smooth, painless abdominal mass noticed by a parent while bathing the child. It may come with haematuria or hypertension, and some children have predisposition syndromes such as WAGR, Denys–Drash, Beckwith–Wiedemann or hemihypertrophy. SIOP protocols give chemotherapy before nephrectomy, and COG protocols operate first. Both approaches achieve about 90% survival. Never palpate the mass repeatedly, because it can rupture.",
age: "Children 1–5 years (peak 3–4)", specs: ["paeds","onc","uro"],
keywords: ["Wilms tumour","nephroblastoma","abdominal mass child","renal tumour child","SIOP UMBRELLA","COG Wilms","WAGR syndrome","Beckwith-Wiedemann","hemihypertrophy","anaplastic Wilms","vincristine actinomycin","nephrectomy child"],
related: ["childhood-solid-tumours","neuroblastoma","haematuria-child","htn-child","cancer-survivorship","palliative-child","febrile-neutropenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SIOP: preoperative chemotherapy (except &lt; 6 months);${r(1)} COG: upfront nephrectomy;${r(2)} both give excellent outcomes.${r(2)}</p>
<div class="glance">
<div><h4>Age</h4><p>2–5 years.</p></div>
<div><h4>Sign</h4><p>Smooth flank mass.</p></div>
<div><h4>Image</h4><p>Ultrasound, CT/MRI.</p></div>
<div><h4>Chest</h4><p>CT for lung mets.</p></div>
<div><h4>Treat</h4><p>Chemo + nephrectomy.</p></div>
<div><h4>Survival</h4><p>~90%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A child with an abdominal mass needs urgent ultrasound and same-week referral to JDWNRH paediatrics; avoid repeated examination by multiple staff ${LB.loc()}. Families need counselling on the good prognosis to avoid treatment abandonment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~6% of childhood cancers; 5–10% bilateral; ~10% have a predisposition syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embryonal tumour from persistent metanephric blastema (nephrogenic rests); WT1, WTX, 11p15 changes ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>SIOP (preoperative chemotherapy, fewer ruptures) vs COG (upfront surgery, accurate staging/histology).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless smooth flank mass not crossing midline, haematuria, hypertension (renin), abdominal pain, fever, varicocele; associated aniridia, genitourinary anomalies, hemihypertrophy, macroglossia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neuroblastoma (crosses midline, calcified, catecholamines), hydronephrosis, multicystic kidney, mesoblastic nephroma (infants), hepatoblastoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound (renal origin, IVC thrombus), CT/MRI abdomen, CT chest.</li><li>FBC, creatinine, urinalysis, BP, coagulation (acquired vWD); urinary catecholamines to exclude neuroblastoma.</li><li>Biopsy only when atypical (SIOP); histology after nephrectomy.${r(1)}</li></ul>
` },

{ id: "staging", title: "Wilms tumour tool", html: `
<p>Tick features: the tool gives approach and alerts.</p>
<div class="calc" data-calc="wilmscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SIOP: 4 weeks vincristine + actinomycin D (6 weeks + doxorubicin if metastatic), then nephrectomy; postoperative therapy by stage/histology.${r(1)}</li><li>COG: nephrectomy then chemotherapy ± RT.${r(2)}</li><li>Bilateral: nephron-sparing surgery.</li><li>Anaplastic/stage IV: intensified therapy, flank/lung RT.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vincristine, actinomycin D, doxorubicin (specialist, plain text); ${dr("ondansetron")}; antihypertensives (${dr("amlodipine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Beckwith–Wiedemann/hemihypertrophy: abdominal ultrasound every 3 months to age 7 ${LB.exp()}.</li><li>Infants &lt; 6 months: direct surgery.${r(1)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old with flank mass found while bathing", "Ultrasound, no repeated palpation, urgent referral"],["Mass crosses midline, raised VMA", "Neuroblastoma"],["Severe hypertension at diagnosis", "Treat BP; usually renin-mediated"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tumour rupture, IVC thrombus, hypertension, late effects (renal impairment, cardiotoxicity, scoliosis after RT, infertility).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Chest/abdominal imaging schedule; BP, renal function lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abdominal mass in young child", [F.s("Ultrasound — renal origin?"), F.a, F.d("Renal tumour?"), F.b([["Yes", F.e("CT/MRI + chest CT → oncology (SIOP/COG)")], ["No", F.e("Other mass work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated palpation", "Rupture, upstaging", "Examine gently once"],["Skipping BP", "Missed hypertension", "Measure"],["No chest imaging", "Missed lung mets", "CT chest"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic presentation?", "Painless abdominal mass in a 2–5-year-old.")}
${qa("Intern/MO", "Distinguish from neuroblastoma?", "Wilms rarely crosses midline, renal origin, catecholamines normal.")}
${qa("Specialist", "SIOP vs COG?", "SIOP preoperative chemotherapy; COG upfront nephrectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pritchard-Jones K, et al. Wilms tumour review (UCL Discovery) (via search summary). <a href="https://discovery.ucl.ac.uk/id/eprint/1540606/1/Pritchard-Jones_June%205%20Final%20submission%20for%20Seminars.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">Wilms tumor: biology, diagnosis and treatment (Transl Pediatr) (via search summary). <a href="https://tp.amegroups.org/article/view/3228/4100" target="_blank" rel="noopener">AME</a></li>
<li id="ref-3">Wilms tumour review (PMC4567702) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4567702" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SIOP vs COG, infants, outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["Syndromes, drugs, surveillance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "wilmscheck"]], "qc")}
` }
]
});
