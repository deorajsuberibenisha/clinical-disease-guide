/* Townes-Brocks syndrome — NEW (batch N-455, 22 Dec 2026). Related: anorectal-child, vacterl-association, hearing-loss, ckd-child, congenital-hand-differences, antenatal-hydronephrosis, genetic-counselling, septal-child, holt-oram-syndrome, treacher-collins-syndrome. Sources (search summaries): GeneReviews Townes-Brocks syndrome NBK1445 (PubMed 20301618 — autosomal dominant, SALL1; hearing loss mild to severe, sensorineural, conductive or mixed, with the mild form worsening with age in about 65%; annual hearing evaluations with early treatment; regular kidney function monitoring including in those with normal initial results; haemodialysis and possibly transplantation for kidney failure; prenatal cardiac and nephrology evaluation in pregnancy; renal impairment in about 42% including end-stage disease with or without structural anomalies; sequence analysis detecting a variant in about 70% of probands; overlap with VACTERL association and Goldenhar syndrome); PMC11076095 (major criteria of imperforate anus or anal stenosis, dysplastic ears and typical thumb malformations, with hearing, renal, cardiac and genital features as minor; emergency surgery for imperforate anus; surgery for severe hand malformations); MedlinePlus Genetics. The triphalangeal or duplicated thumb as the distinction from VACTERL association, the significance of ear tags with an anal anomaly, lifelong renal follow-up regardless of imaging, progressive hearing loss beyond the newborn screen, and parental examination before calling a case sporadic recalled, marked. Calculator: tbscalc. */
registerPage({
id: "townes-brocks-syndrome",
title: "Townes-Brocks syndrome",
subtitle: "GeneReviews and reviews (via search summary): this is a rare autosomal dominant condition in which SALL1 is the main gene, the core triad being anal, ear and thumb anomalies, with imperforate anus or anal stenosis listed as a major criterion alongside dysplastic ears and typical thumb malformations, while hearing impairment, renal impairment, heart defects and genital malformations are minor features; diagnosis is confirmed by a heterozygous pathogenic SALL1 variant in a person with characteristic findings, sequence analysis finds a pathogenic variant in about 70% of probands, and overlap with VACTERL association, Goldenhar syndrome and other conditions can complicate diagnosis; hearing loss ranges from mild to severe and can be sensorineural, conductive or both, the mild form may worsen with age in about 65% of individuals, and annual hearing evaluations with early treatment of hearing loss are recommended; renal impairment occurs in about 42% of patients, including end-stage renal disease, with or without structural anomalies such as horseshoe kidney, renal hypoplasia or polycystic kidneys, kidney function should be monitored regularly including in people with normal initial results, and management of kidney failure can include haemodialysis and possibly transplantation; imperforate anus may need emergency surgery, severe hand malformations may need surgery such as removing extra thumbs, and prenatal cardiac and nephrology evaluations are suggested for pregnant women with the condition. Recalled: the thumb is the sign that carries the diagnosis in a baby whose imperforate anus has already taken everyone's attention, and what distinguishes it is a TRIPHALANGEAL or duplicated thumb — which separates the syndrome from VACTERL association, where the thumb is typically hypoplastic or absent rather than extra, and that single distinction is the one worth remembering because the two conditions otherwise look alike and are managed differently; the ears are described as satyr or lop ears with preauricular tags or pits and microtia, and the combination of ear tags with an anal anomaly should prompt both hearing assessment and renal imaging rather than being dismissed as cosmetic; the renal disease is the feature that determines long-term outcome and it can progress to end-stage failure even when imaging is normal, so renal function must be followed for life in every patient including those with no structural anomaly, which is forgotten once the anorectal surgery has healed; the hearing loss is often sensorineural and progressive, so a normal newborn screen does not settle the matter and annual audiometry is needed through childhood; and the inheritance is dominant with very variable expression, so a parent with only ear pits and a slightly odd thumb may be the source, which means examining both parents' hands and ears before calling a case sporadic.",
age: "Newborns, children and adults", specs: ["neph","ent","paeds"],
keywords: ["townes-brocks syndrome","sall1","imperforate anus with thumb anomaly","triphalangeal or duplicated thumb","preauricular tags with anal anomaly","progressive sensorineural hearing loss","lifelong renal monitoring","distinguishing it from vacterl"],
related: ["anorectal-child","vacterl-association","hearing-loss","ckd-child","congenital-hand-differences","antenatal-hydronephrosis","genetic-counselling","septal-child","holt-oram-syndrome","treacher-collins-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Imperforate anus with dysplastic ears and a TRIPHALANGEAL or duplicated thumb is Townes-Brocks syndrome — and that extra thumb is what separates it from VACTERL association, where the thumb is hypoplastic or absent. Renal impairment affects about 42% and can reach end-stage disease even with normal imaging, so renal function is followed for life.${r(1,2)}</p>
<div class="glance">
<div><h4>Anus</h4><p>Imperforate.</p></div>
<div><h4>Ears</h4><p>Tags, dysplastic.</p></div>
<div><h4>Thumb</h4><p>Extra, not absent.</p></div>
<div><h4>Kidneys</h4><p>42 per cent.</p></div>
<div><h4>Hearing</h4><p>Progressive.</p></div>
<div><h4>Parents</h4><p>Examine them.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, look at the thumbs of any baby with an imperforate anus: a triphalangeal or duplicated thumb means Townes-Brocks rather than VACTERL, and the two are managed differently. Ear tags with an anal anomaly are not cosmetic — they call for hearing assessment and renal imaging. Keep checking renal function for life even when the ultrasound is normal, and examine both parents' hands and ears ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant SALL1 disorder with highly variable expression ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SALL1 is a zinc-finger transcription factor; its truncating variants act dominant-negatively, disturbing hindgut, ear, limb and kidney development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sequencing finds a variant in only about 70% of probands, and overlap with VACTERL complicates diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Imperforate anus or anal stenosis; dysplastic satyr or lop ears with preauricular tags or pits, microtia.</li><li>Triphalangeal or duplicated thumb; heart defects and genital malformations as minor features.</li><li>Renal impairment in about 42%, with or without horseshoe kidney, renal hypoplasia or cysts; hearing loss that may worsen with age in about 65%.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["VACTERL association", "Thumb hypoplastic or ABSENT; vertebral and tracheo-oesophageal anomalies"],["Goldenhar syndrome", "Hemifacial microsomia, epibulbar dermoid"],["Holt-Oram syndrome", "Radial ray with septal and conduction disease"],["Branchio-oto-renal syndrome", "Branchial fistulae; EYA1"],["Fanconi anaemia", "Pancytopenia; chromosome breakage"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal ultrasound and renal function at diagnosis, then regularly for life even when normal.</li><li>Audiometry at diagnosis and annually; echocardiogram.</li><li>Hand radiographs; SALL1 sequencing; examine both parents' hands and ears.</li></ul>
` },

{ id: "staging", title: "Townes-Brocks tool", html: `
<p>Note the features present and enter creatinine: the tool distinguishes the syndrome and sets surveillance.</p>
<div class="calc" data-calc="tbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency surgery for imperforate anus; surgery for severe hand malformation such as removal of an extra thumb.${r(1,2)}</li><li>Annual hearing evaluation with early treatment of hearing loss.</li><li>Regular kidney function monitoring for life, with haemodialysis and possibly transplantation for failure.</li><li>Prenatal cardiac and nephrology evaluation for affected pregnant women; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; manage chronic kidney disease conventionally.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with normal renal imaging: still monitor function for life.</li><li>Mildly affected parents: ear pits and a subtle thumb anomaly may be the only signs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diagnosis of VACTERL proposed", "Check the thumb — extra favours Townes-Brocks"],["Normal newborn hearing screen", "Repeat annually; loss is often progressive"],["Normal kidney ultrasound", "Function can still decline; keep monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, deafness, complications of anorectal surgery, cardiac lesions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual audiometry and renal function for life; surgical and developmental review as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with imperforate anus and abnormal ears", [F.s("Examine thumbs; renal ultrasound and function; audiometry; echocardiogram; SALL1 sequencing"), F.a, F.d("Triphalangeal or duplicated thumb?"), F.b([["Yes", F.e("Townes-Brocks syndrome: lifelong renal and hearing surveillance")], ["No", F.e("VACTERL association or another condition")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the thumb", "Confused with VACTERL", "Extra thumb points here"],["Discharging after anorectal surgery", "Renal failure later", "Monitor kidneys for life"],["Relying on the newborn screen", "Progressive deafness missed", "Annual audiometry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Anal, ear and thumb anomalies.")}
${qa("Intern/MO", "Which thumb finding distinguishes it from VACTERL?", "A triphalangeal or duplicated thumb.")}
${qa("Specialist", "How common is renal impairment?", "About 42 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Townes-Brocks syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1445/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Townes-Brocks syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11076095" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Major and minor criteria, gene and detection rate, hearing loss behaviour and annual evaluation, renal impairment frequency and monitoring advice, surgical and pregnancy advice", "<span class='warn'>Search summary</span>", "GeneReviews"],["Extra thumb as the distinction from VACTERL, ear tags with anal anomaly prompting renal and hearing work-up, lifelong renal follow-up, progressive hearing loss, parental examination", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbscalc"]], "qc")}
` }
]
});
