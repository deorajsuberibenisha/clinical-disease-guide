/* CHARGE syndrome — NEW (batch N-417, 22 Dec 2026). Related: choanal-atresia, cleft-child, hearing-loss, newborn-hearing-screening, chd-child, feeding-difficulties-child, puberty-disorders, genetic-counselling, oesophageal-atresia-child, neonatal-hypocalcaemia. Sources (search summaries): Hale 2016 (PMC5102387 and table T4 — Verloes criteria categories, CHD7 70–90%/> 90%, CHD7 major criterion proposal); Blake 1998 criteria (PMC2563221); PMC4604214 (17% CHD7-positive not meeting criteria); PMC9432272 table; PMC3919485, PMC4325366; Eur J Hum Genet 2007 CHARGE update (PubMed 17299439). Acronym, incidence, inheritance, ear/smell/cranial nerve features, cardiac/genital/airway features, overlaps, anaesthesia, behaviour, differential, multidisciplinary workup recalled, marked. Calculator: chargecalc. */
registerPage({
id: "charge-syndrome",
title: "CHARGE syndrome",
subtitle: "Reviews (via search summary): Verloes 2005 criteria — major: coloboma, choanal atresia, semicircular canal hypoplasia; minor include hypothalamic-pituitary dysfunction (gonadotropin/GH deficiency) and others; typical = 3 major or 2 major + 2 minor; partial = 2 major + 1 minor; atypical = 2 major + 0 minor or 1 major + 3 minor; Blake 1998 — four major (coloboma, choanal atresia, characteristic ear anomalies, cranial nerve dysfunction), typical ≥ 3 of 4 or 3 major + 3 minor; Hale 2016 proposal — pathogenic CHD7 variant as major criterion; CHD7 variants in 70–90% of suspected and > 90% meeting strict criteria; up to 17% CHD7-positive don't meet criteria. Recalled: acronym — Coloboma, Heart defects, Atresia choanae, Retarded growth/development, Genital hypoplasia, Ear anomalies/deafness; ~1 in 10,000; mostly de novo autosomal dominant CHD7; cup-shaped/lop ears, mixed hearing loss, absent smell (arhinencephaly — Kallmann-like), facial palsy, swallowing problems (cranial nerves IX/X — aspiration), cleft lip/palate, tracheo-oesophageal fistula; heart defects (conotruncal, ASD/VSD, PDA) ~75%; micropenis/cryptorchidism; hypocalcaemia/immune issues overlap 22q11; balance problems — delayed walking; anaesthesia risk (airway, aspiration); behaviour (autism-like, OCD), sleep apnoea; differential 22q11 deletion, VACTERL, Kabuki; management — multidisciplinary; temporal bone CT, MRI, echo, hearing/vision tests, renal ultrasound, endocrine (puberty induction), feeding (gastrostomy).",
age: "Neonates and children", specs: ["paeds","neo","ent","eye"],
keywords: ["charge syndrome","chd7","coloboma choanal atresia","charge association","semicircular canal hypoplasia","coloboma heart defect deafness","choanal atresia syndrome","newborn coloboma and heart defect"],
related: ["choanal-atresia","cleft-child","hearing-loss","newborn-hearing-screening","chd-child","feeding-difficulties-child","puberty-disorders","genetic-counselling","oesophageal-atresia-child","neonatal-hypocalcaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with an eye coloboma plus any of choanal atresia, unusual cup-shaped ears with deafness, a heart defect, facial palsy, swallowing difficulty or small genitalia may have CHARGE syndrome (usually a new CHD7 variant); check the airway and feeding first (aspiration is common), then echo, hearing, vision, temporal bone imaging (absent semicircular canals), kidneys and hormones, and coordinate long-term multidisciplinary care including puberty induction.${r(1,2)}</p>
<div class="glance">
<div><h4>Eye</h4><p>Coloboma.</p></div>
<div><h4>Nose</h4><p>Choanal atresia.</p></div>
<div><h4>Ear</h4><p>Canals absent.</p></div>
<div><h4>Heart</h4><p>~75%.</p></div>
<div><h4>Gene</h4><p>CHD7.</p></div>
<div><h4>Risk</h4><p>Aspiration.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a newborn with coloboma and choanal atresia or heart defect should be assessed at JDWNRH NICU (echo, hearing screen, ENT); CHD7 testing and complex surgery may need referral; early hearing aids and feeding support are vital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CHD7 encodes a chromatin remodeller active in neural crest and placodes; haploinsufficiency disrupts eye, ear, heart, cranial nerve, olfactory and genital development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Blake vs Verloes criteria; whether CHD7 should be a major criterion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Coloboma, microphthalmia.</li><li>Choanal atresia/stenosis; cleft lip/palate.</li><li>Ear anomalies, mixed hearing loss, vestibular areflexia.</li><li>Heart defects; growth and developmental delay; genital hypoplasia.</li><li>Cranial nerve palsies (I, VII, VIII, IX/X).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["22q11 deletion", "Hypocalcaemia, thymic hypoplasia, FISH/microarray"],["VACTERL", "Vertebral/limb/anal anomalies, no coloboma"],["Kabuki syndrome", "Long palpebral fissures, fetal pads"],["Kallmann syndrome", "Anosmia + hypogonadism alone"],["Treacher Collins", "Malar hypoplasia, no coloboma"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiogram; hearing (ABR); ophthalmology.</li><li>Temporal bone CT/MRI (semicircular canals, olfactory bulbs).</li><li>Renal ultrasound; calcium, immune screen; endocrine.</li><li>CHD7 testing (microarray to exclude 22q11).</li></ul>
` },

{ id: "staging", title: "CHARGE tool", html: `
<p>Tick features: the tool applies Verloes criteria.</p>
<div class="calc" data-calc="chargecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway: choanal atresia repair, assess aspiration.${r(1,2)}</li><li>Feeding: thickened feeds, NG/gastrostomy.</li><li>Cardiac surgery as indicated.</li><li>Hearing aids/cochlear implant; vision support; physiotherapy for balance.</li><li>Endocrine: GH, puberty induction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sex hormones for puberty; GH if deficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anaesthesia: difficult airway, post-op aspiration risk.</li><li>Adolescents: behavioural support, sleep apnoea.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cyclic cyanosis relieved by crying", "Bilateral choanal atresia — oral airway"],["Recurrent aspiration pneumonia", "Swallow study, gastrostomy"],["Delayed walking", "Vestibular areflexia — physio"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, airway obstruction, hearing/vision loss, delayed puberty, anaesthetic complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multidisciplinary clinic; hearing and vision regularly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn coloboma + other anomaly", [F.s("Airway, feeding, echo, hearing"), F.a, F.d("Verloes criteria met?"), F.b([["Yes", F.e("CHARGE: CHD7, MDT care")], ["No", F.e("Microarray; other syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing aspiration", "Pneumonia", "Swallow assessment"],["No imaging of canals", "Missed major criterion", "Temporal bone CT"],["Delayed hearing aids", "Language delay", "Early ABR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does CHARGE stand for?", "Coloboma, Heart, Atresia choanae, Retarded growth, Genital, Ear.")}
${qa("Intern/MO", "Gene?", "CHD7.")}
${qa("Specialist", "Verloes major criteria?", "Coloboma, choanal atresia, semicircular canal hypoplasia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CHARGE syndrome diagnostic criteria review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5102387" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CHARGE syndrome: an update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17299439/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, CHD7 yield", "<span class='warn'>Search summary</span>", "Reviews"],["Clinical features, management, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chargecalc"]], "qc")}
` }
]
});
