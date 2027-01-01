/* Branchio-oto-renal spectrum disorder — NEW (batch N-456, 22 Dec 2026). Related: hearing-loss, ckd-child, antenatal-hydronephrosis, townes-brocks-syndrome, craniofacial-microsomia, genetic-counselling, vacterl-association, cleft-child, intellectual-disability-adult, holt-oram-syndrome. Sources (search summaries): GeneReviews branchiootorenal spectrum disorder NBK1380 (PubMed 20301554 — molecular diagnosis on a heterozygous pathogenic EYA1 or SIX1 variant; about 40% attributed to EYA1 in an older edition; SIX5 testing low yield; branchiootic syndrome lacking renal anomalies; excision of branchial cleft cysts and fistulae, aural habilitation, educational programmes, canaloplasty for an atretic canal; medical and surgical treatment of vesicoureteric reflux to prevent end-stage renal disease, which may require transplantation; avoidance of nephrotoxic medicines; semiannual examination for hearing impairment with annual audiometry; renal function monitoring with semiannual or annual nephrology or urology review; screening of at-risk relatives); MedlinePlus Genetics. The source notes the retrieved text comes from an older edition. The distinction between a harmless preauricular pit and a branchial fistula, the family clustering of "a little hole in the neck", ossicular and cochlear anomalies on imaging, the width of the renal spectrum and its effect on life expectancy, and the habit of examining and scanning every child referred for hearing loss recalled, marked. Calculator: borcalc. */
registerPage({
id: "branchio-oto-renal-syndrome",
title: "Branchio-oto-renal spectrum disorder",
subtitle: "GeneReviews and reference sources (via search summary): the molecular diagnosis is established in a proband with suggestive findings and a heterozygous pathogenic variant in EYA1 or SIX1 identified by molecular genetic testing, with approximately 40% of cases attributed to EYA1 in an older edition and SIX5 testing detecting variants in only a small fraction of clinically diagnosed cases without an EYA1 variant, while branchiootic syndrome shares the ear and branchial features but lacks renal anomalies, since the branchio-oto-renal form but not the branchiootic form causes abnormalities of kidney structure and function; treatment includes excision of branchial cleft cysts and fistulae, fitting with appropriate aural habilitation and enrolment in appropriate educational programmes for the hearing impaired, with canaloplasty considered to correct an atretic external auditory canal; medical and surgical treatment for vesicoureteric reflux may prevent progression to end-stage renal disease, which may require renal transplantation, and nephrotoxic medicines should be avoided; surveillance comprises semiannual examination for hearing impairment and annual audiometry to assess progression of hearing loss, monitoring of renal function to prevent progression to end-stage disease, and semiannual or annual examination by a nephrologist or urologist as indicated; at-risk relatives should be screened for hearing loss and renal involvement to allow early diagnosis and treatment. Recalled: the sign that should never be dismissed is a small pit or a tiny opening in front of the ear or low on the side of the NECK — a preauricular pit is common and usually harmless on its own, but a BRANCHIAL cleft fistula at the lower anterior border of sternocleidomastoid, sometimes discharging mucus, combined with hearing loss is close to diagnostic of this syndrome, and the family often has several members with \"a little hole in the neck\" that nobody has connected; the hearing loss affects most patients and may be conductive, sensorineural or mixed, is often progressive, and is associated with middle ear ossicular malformation and a characteristic cochlear anomaly on temporal bone computed tomography, so imaging is worthwhile before any middle ear surgery; the renal spectrum is wide, from mild unilateral hypoplasia to bilateral agenesis causing neonatal death, and it is the part that determines life expectancy, which is why every newly diagnosed patient and every at-risk relative needs a renal ultrasound and renal function regardless of symptoms; the inheritance is autosomal dominant with variable expression, so a parent with nothing but an ear pit may have a child with renal agenesis, and parents should be examined and scanned rather than reassured; and the practical habit worth forming is that any child referred for hearing loss should have their neck and ears inspected for pits and fistulae and, if found, a renal ultrasound arranged the same day.",
age: "Newborns, children and adults", specs: ["ent","neph","paeds"],
keywords: ["branchio-oto-renal syndrome","eya1","branchial fistula in the neck","preauricular pit with hearing loss","renal agenesis or hypoplasia","progressive mixed hearing loss","screen relatives for kidney disease","branchiootic syndrome"],
related: ["hearing-loss","ckd-child","antenatal-hydronephrosis","townes-brocks-syndrome","craniofacial-microsomia","genetic-counselling","vacterl-association","cleft-child","intellectual-disability-adult","holt-oram-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A branchial fistula low on the anterior border of sternocleidomastoid, with preauricular pits and hearing loss, is branchio-oto-renal spectrum disorder — and the renal anomalies, from mild hypoplasia to bilateral agenesis, determine life expectancy. Families often contain several people with "a little hole in the neck" that nobody has connected.${r(1,2)}</p>
<div class="glance">
<div><h4>Neck</h4><p>Fistula.</p></div>
<div><h4>Ears</h4><p>Pits, deaf.</p></div>
<div><h4>Kidneys</h4><p>Anything.</p></div>
<div><h4>Family</h4><p>Check them.</p></div>
<div><h4>Gene</h4><p>EYA1.</p></div>
<div><h4>Scan</h4><p>Same day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, form the habit: every child referred for hearing loss has their ears and neck inspected for pits and fistulae, and if any are found a renal ultrasound is arranged the same day. Examine and scan the parents too — a parent with nothing but an ear pit can have a child with renal agenesis. Avoid nephrotoxic medicines in anyone affected ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant EYA1 or SIX1 disorder with very variable expression ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EYA1 and SIX1 act together in branchial arch, otic and metanephric development, so ear, neck and kidney anomalies occur together.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The retrieved management text comes from an older GeneReviews edition.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Branchial cleft cysts or fistulae at the lower anterior border of sternocleidomastoid, sometimes discharging mucus; preauricular pits and tags; malformed or cup-shaped ears.</li><li>Conductive, sensorineural or mixed hearing loss in most, often progressive, with ossicular malformation and characteristic cochlear anomaly; atresia of the external canal.</li><li>Renal anomalies from mild unilateral hypoplasia to bilateral agenesis; vesicoureteric reflux; end-stage renal disease in some.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Branchiootic syndrome", "Same ear and branchial features, NO renal anomaly"],["Townes-Brocks syndrome", "Anal and thumb anomalies; SALL1"],["Craniofacial microsomia", "Facial asymmetry, epibulbar dermoid"],["CHARGE syndrome", "Coloboma, choanal atresia; CHD7"],["Isolated preauricular pit", "No fistula, hearing loss or renal anomaly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Renal ultrasound and renal function in every patient and every at-risk relative, regardless of symptoms.</li><li>Audiometry at diagnosis and annually, with semiannual clinical examination for hearing impairment; temporal bone computed tomography before middle ear surgery.</li><li>EYA1 and SIX1 testing; micturating cystourethrogram where reflux is suspected.</li></ul>
` },

{ id: "staging", title: "Branchio-oto-renal tool", html: `
<p>Note the features present and enter creatinine: the tool confirms the pattern and drives surveillance.</p>
<div class="calc" data-calc="borcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Excision of branchial cleft cysts and fistulae; canaloplasty for an atretic external auditory canal.${r(1,2)}</li><li>Aural habilitation with hearing aids and educational support for hearing-impaired children.</li><li>Medical and surgical treatment of vesicoureteric reflux to prevent progression to end-stage renal disease, with transplantation where needed; avoid nephrotoxic medicines.</li><li>Screen at-risk relatives for hearing loss and renal involvement; genetic counselling about dominant inheritance with variable expression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; avoid nephrotoxins and manage chronic kidney disease conventionally.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: bilateral renal agenesis causes neonatal death — antenatal detection matters.</li><li>Relatives with only an ear pit: still scan the kidneys.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated preauricular pit", "Usually harmless — but look for a neck fistula and hearing loss"],["Middle ear surgery planned", "Image the temporal bone first"],["Normal kidneys at diagnosis", "Monitor function; progression can occur"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage renal disease, progressive deafness, recurrent infection of branchial fistulae, neonatal death from bilateral agenesis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Semiannual hearing examination with annual audiometry; renal function monitoring with nephrology or urology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with hearing loss and a neck or ear pit", [F.s("Inspect ears and neck; audiometry; renal ultrasound and function; EYA1 and SIX1 testing"), F.a, F.d("Branchial fistula or cyst with hearing loss?"), F.b([["Yes", F.e("Branchio-oto-renal spectrum: renal imaging and lifelong surveillance, screen relatives")], ["No", F.e("Isolated hearing loss or another syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing a neck fistula", "Renal disease missed", "Scan the kidneys the same day"],["Not examining parents", "Affected relatives untreated", "Examine and scan the family"],["Nephrotoxic prescribing", "Accelerated renal decline", "Avoid them"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which three systems are involved?", "Branchial arches, ears and kidneys.")}
${qa("Intern/MO", "Which gene is commonest?", "EYA1.")}
${qa("Specialist", "What distinguishes branchiootic syndrome?", "No renal anomalies.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Branchiootorenal spectrum disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1380/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Branchiootorenal/branchiootic syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/branchiootorenal-branchiootic-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and detection rates, distinction from branchiootic syndrome, surgical and habilitation measures, reflux management, surveillance intervals, relative screening", "<span class='warn'>Search summary</span>", "GeneReviews (older edition)"],["Pit versus fistula distinction, family clustering, imaging before middle ear surgery, width of the renal spectrum, examine-and-scan habit", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "borcalc"]], "qc")}
` }
]
});
