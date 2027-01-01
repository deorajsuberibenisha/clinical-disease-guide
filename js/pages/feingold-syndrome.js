/* Feingold syndrome type 1 — NEW (batch N-457, 22 Dec 2026). Related: oesophageal-atresia-child, vacterl-association, congenital-hand-differences, short-stature, genetic-counselling, intellectual-disability-adult, anorectal-child, townes-brocks-syndrome, holt-oram-syndrome, hearing-loss. Sources (search summaries): GeneReviews Feingold syndrome 1 NBK7050 (PubMed 20301770 — suspicion on digital anomalies, microcephaly or short palpebral fissures; gastrointestinal atresias diagnosed by imaging before or after birth; confirmation by a heterozygous pathogenic MYCN variant, with variants of uncertain significance uninformative; multigene panel or comprehensive genomic testing for atypical presentations; chromosomal microarray for large deletions or duplications; microcephaly in 86% with postnatal microcephaly constant in one series; immediate surgical intervention for atresia; learning difficulties treated in the usual manner; autosomal dominant with about 60% having an affected parent; prenatal and preimplantation testing possible); Marcelis et al., Eur J Hum Genet 2010 (three or more core features as criteria: microcephaly, brachymesophalangy of the second and fifth fingers, toe syndactyly, and oesophageal or duodenal atresia); PMC8674716 case report of familial oesophageal atresia with MYCN variants. No cardiac or renal follow-up guidance was retrieved. The readability of the hand and foot signs, the urgency conferred by gastrointestinal atresia and the value of examining parents in the same visit, the usually mild learning difficulty, the postnatal nature of the microcephaly, and its place in the VACTERL differential recalled, marked. Calculator: feingoldcalc. */
registerPage({
id: "feingold-syndrome",
title: "Feingold syndrome type 1",
subtitle: "GeneReviews and a study (via search summary): the syndrome should be suspected when digital anomalies, microcephaly or short palpebral fissures are present, and gastrointestinal atresias, especially oesophageal and duodenal, are diagnosed before or after birth by imaging, usually ultrasound and possibly magnetic resonance imaging; confirmation requires a heterozygous pathogenic MYCN variant found by molecular testing, a variant of uncertain significance neither establishing nor ruling out the diagnosis, and for atypical presentations an intellectual disability multigene panel or comprehensive genomic testing is suggested, while chromosomal microarray can detect large deletions or duplications including MYCN that sequence analysis cannot; a 2010 study used three or more core features as diagnostic criteria, including microcephaly, brachymesophalangy of the second and fifth fingers, toe syndactyly and oesophageal or duodenal atresia, with microcephaly present in 86% of cases in one table, head circumference able to be normal at birth but postnatal microcephaly constant in that series; gastrointestinal atresia is a major concern requiring immediate surgical intervention and learning difficulties are treated in the usual manner, with no detailed guidance retrieved on cardiac or renal follow-up; inheritance is autosomal dominant, about 60% of affected individuals have an affected parent, and prenatal and preimplantation testing are possible once the variant is identified in a family member. Recalled: the hand sign is specific and can be read from a radiograph or even by looking — BRACHYMESOPHALANGY, meaning a short middle phalanx, of the second and fifth fingers, which makes the index and little fingers appear short with clinodactyly, combined with cutaneous SYNDACTYLY of the toes, classically between the second and third and the fourth and fifth toes, and that hand-and-foot combination with a small head is the pattern that should prompt MYCN testing; the reason this matters urgently is the gastrointestinal atresia, because a newborn with oesophageal or duodenal atresia whose head is small and whose toes are webbed has a syndromic diagnosis that changes the counselling entirely, and since 60% have an affected parent, examining the parents' hands, feet and head circumference often makes the diagnosis in the same clinic visit without any test; the learning difficulty is usually mild and intelligence is frequently normal, so families should not be told to expect severe disability, and the microcephaly is POSTNATAL, so a normal head circumference at birth does not exclude the condition and serial measurement is needed; and the condition belongs in the differential of any baby investigated as VACTERL association or oesophageal atresia with other anomalies, where a deliberate look at the middle phalanges and the toes is the step most often omitted.",
age: "Newborns, children and adults", specs: ["paeds","surg","gi"],
keywords: ["feingold syndrome","mycn","microcephaly with oesophageal atresia","brachymesophalangy of second and fifth fingers","toe syndactyly","postnatal microcephaly","examine the parents","vacterl differential"],
related: ["oesophageal-atresia-child","vacterl-association","congenital-hand-differences","short-stature","genetic-counselling","intellectual-disability-adult","anorectal-child","townes-brocks-syndrome","holt-oram-syndrome","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small head with short index and little fingers from brachymesophalangy, webbed toes, and oesophageal or duodenal atresia is Feingold syndrome. Since about 60% have an affected parent, examining the parents' hands, feet and head circumference often makes the diagnosis in the same visit; the microcephaly is POSTNATAL, so a normal head at birth does not exclude it.${r(1,2)}</p>
<div class="glance">
<div><h4>Head</h4><p>Small, later.</p></div>
<div><h4>Fingers</h4><p>Short middles.</p></div>
<div><h4>Toes</h4><p>Webbed.</p></div>
<div><h4>Gut</h4><p>Atresia.</p></div>
<div><h4>Parents</h4><p>Often affected.</p></div>
<div><h4>Learning</h4><p>Usually mild.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, in any newborn with oesophageal or duodenal atresia, look deliberately at the middle phalanges of the index and little fingers and at the webbing between toes, and measure the head. Then examine the parents' hands, feet and head circumference — in most families one parent is affected and the diagnosis is made without a test. Tell families that learning difficulty is usually mild ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant MYCN disorder; about 60% inherited ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MYCN haploinsufficiency disturbs growth and patterning of brain, digits and foregut.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No cardiac or renal follow-up guidance was retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Postnatal microcephaly in about 86%, with a head circumference that may be normal at birth; short palpebral fissures.</li><li>Brachymesophalangy of the second and fifth fingers with clinodactyly; cutaneous syndactyly of toes, classically second-third and fourth-fifth.</li><li>Oesophageal or duodenal atresia; usually mild learning difficulty with frequently normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["VACTERL association", "Vertebral, renal and radial anomalies; no brachymesophalangy"],["Townes-Brocks syndrome", "Anal, ear and thumb anomalies; SALL1"],["CHARGE syndrome", "Coloboma, choanal atresia; CHD7"],["Fanconi anaemia", "Pancytopenia; chromosome breakage"],["Primary microcephaly", "No digital or gastrointestinal features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial head circumference; hand and foot radiographs for brachymesophalangy and syndactyly.</li><li>Imaging for oesophageal or duodenal atresia before or after birth.</li><li>MYCN sequencing, with chromosomal microarray for deletions; examine and measure both parents.</li></ul>
` },

{ id: "staging", title: "Feingold syndrome tool", html: `
<p>Enter head circumference centile and note features: the tool counts the core criteria.</p>
<div class="calc" data-calc="feingoldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immediate surgical repair of gastrointestinal atresia.${r(1,2)}</li><li>Developmental assessment and usual educational support for learning difficulties, which are typically mild.</li><li>Serial head circumference and growth monitoring.</li><li>Genetic counselling: autosomal dominant, about 60% inherited, with prenatal and preimplantation testing possible once the familial variant is known.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; management is surgical and developmental.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns with atresia: look at the fingers and toes before concluding the anomaly is isolated.</li><li>Parents: 60% are affected and may be undiagnosed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal head circumference at birth", "Microcephaly is postnatal; measure serially"],["Investigated as VACTERL", "Check middle phalanges and toe webbing"],["Variant of uncertain significance", "Neither establishes nor rules out the diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Complications of atresia repair, feeding and growth difficulty, learning difficulty, rarely deafness and renal or cardiac anomalies.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surgical and growth review in infancy; developmental review through childhood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with oesophageal or duodenal atresia", [F.s("Examine fingers and toes; measure head; radiographs; MYCN sequencing; examine parents"), F.a, F.d("Brachymesophalangy with toe syndactyly and microcephaly?"), F.b([["Yes", F.e("Feingold syndrome: repair the atresia, developmental support, family testing")], ["No", F.e("VACTERL association or isolated atresia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the parents", "A free diagnosis missed", "Measure and examine them in the same visit"],["Excluding it on a normal newborn head", "Microcephaly appears later", "Measure serially"],["Predicting severe disability", "Usually mild", "Counsel accurately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which digital sign is characteristic?", "Brachymesophalangy of the second and fifth fingers.")}
${qa("Intern/MO", "Which gene?", "MYCN.")}
${qa("Specialist", "What proportion have an affected parent?", "About 60 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Feingold syndrome 1 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK7050/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Feingold syndrome: clinical and molecular study (via search summary). <a href="https://www.nature.com/articles/ejhg2010225" target="_blank" rel="noopener">Eur J Hum Genet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic suspicion and confirmation, core criteria and microcephaly frequency, testing strategy including microarray, surgical urgency, inheritance and family proportion", "<span class='warn'>Search summary</span>", "GeneReviews/2010 study"],["Readability of the hand and foot signs, value of examining parents, usually mild learning difficulty, postnatal microcephaly, place in the VACTERL differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "feingoldcalc"]], "qc")}
` }
]
});
