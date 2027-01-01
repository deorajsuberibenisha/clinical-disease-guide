/* Sotos syndrome — NEW (batch N-446, 22 Dec 2026). Related: tall-stature, microdeletion-syndromes, devdelay-child, intellectual-disability-adult, epilepsy-child, scoliosis, genetic-counselling, neuroblastoma, sacrococcygeal-teratoma, rubinstein-taybi. Sources (search summaries): GeneReviews Sotos syndrome NBK1479 (PubMed 20301652 and the 2019 Tatton-Brown edition — diagnosis by heterozygous pathogenic or likely pathogenic NSD1 variant or deletion, variants of uncertain significance neither establishing nor excluding it, older clinical triad of facial gestalt, learning disability and overgrowth; slightly increased risk of sacrococcygeal teratoma and neuroblastoma above background; referral for learning disability and speech delay, behavioural findings, cardiac abnormalities, renal anomalies, scoliosis and seizures; over 95% de novo, 50% risk to offspring, prenatal and preimplantation testing available); MedlinePlus Genetics (a small percentage developing cancer, mostly in childhood, with no predominant form); NHS Genomics Education. The facial gestalt detail, the normalisation of final adult height with persisting macrocephaly, the harm of shunting benign ventriculomegaly, neonatal problems, the features needing active management, the modest tumour risk, and the Weaver and Beckwith-Wiedemann differential recalled, marked. Calculator: sotoscalc. */
registerPage({
id: "sotos-syndrome",
title: "Sotos syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the diagnosis is established in a proband with a heterozygous pathogenic or likely pathogenic variant in NSD1 or a deletion encompassing NSD1 identified on molecular genetic testing, while a heterozygous NSD1 variant of uncertain significance does not establish or rule out the diagnosis, and an older edition notes that the clinical diagnosis can be made if an individual has a characteristic facial gestalt, a learning disability and overgrowth; on tumour risk, the older text says the risk of sacrococcygeal teratoma and neuroblastoma is slightly increased above background risk, and a consumer resource adds that a small percentage have developed cancer, most often in childhood, but no single form of cancer occurs most frequently, with no specific surveillance protocol found; management recommends referral to appropriate specialists for learning disability and speech delays, behavioural findings, cardiac abnormalities, renal anomalies, scoliosis and seizures, with multidisciplinary care advised; more than 95% of individuals have a de novo pathogenic variant, the risk to offspring of affected individuals is 50%, and once the variant is known in a family prenatal and preimplantation genetic testing are possible. Recalled: the three features that make the clinical diagnosis are a long narrow face with a high bossed forehead and sparse frontotemporal hair, downslanting palpebral fissures, a long chin and flushed cheeks, together with overgrowth and learning difficulty, and the crucial reassurance for families is that the height excess largely normalises — children are long and heavy at birth with advanced bone age and grow rapidly through early childhood, but final adult height is often within or only slightly above the normal range, so parents worried about gigantism can be reassured, and what persists is the macrocephaly, which is lifelong and benign; the practical pitfalls are that the large head and the ventriculomegaly seen on MRI in most children are not hydrocephalus and do not need shunting, which is a real and repeated harm, and that neonatal problems are common and misleading — jaundice, hypotonia, poor feeding and hypoglycaemia; the features that need active management are feeding difficulty and reflux in infancy, seizures in about a quarter, scoliosis, cardiac and renal anomalies that warrant an echocardiogram and renal ultrasound at diagnosis, and a behavioural profile with anxiety, tantrums and autistic features; the tumour risk is small and does not justify intensive surveillance, which is worth stating clearly to families who have read otherwise; the differential that matters most is Weaver syndrome from EZH2 and Beckwith-Wiedemann syndrome, and a child with overgrowth and a normal NSD1 result should go on to a wider overgrowth panel rather than stopping.",
age: "Newborns, children and adults", specs: ["paeds","neuro","endo"],
keywords: ["sotos syndrome","nsd1","overgrowth with macrocephaly","long narrow face with bossed forehead","advanced bone age childhood overgrowth","ventriculomegaly not hydrocephalus","final adult height normal","cerebral gigantism"],
related: ["tall-stature","microdeletion-syndromes","devdelay-child","intellectual-disability-adult","epilepsy-child","scoliosis","genetic-counselling","neuroblastoma","sacrococcygeal-teratoma","rubinstein-taybi"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A long narrow face with a high bossed forehead and sparse frontotemporal hair, downslanting palpebral fissures and a long chin, in a tall child with learning difficulty and a big head, is Sotos syndrome; the height excess largely normalises by adult life so families can be reassured, the macrocephaly and the ventriculomegaly on MRI are benign and must not be shunted, and the tumour risk is small.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Long, bossed.</p></div>
<div><h4>Growth</h4><p>Fast early.</p></div>
<div><h4>Height</h4><p>Normalises.</p></div>
<div><h4>Head</h4><p>Stays big.</p></div>
<div><h4>MRI</h4><p>Not hydrocephalus.</p></div>
<div><h4>Cancer</h4><p>Small risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the two messages that matter are that a child with this condition and ventriculomegaly on imaging does NOT need a shunt, and that the tall stature settles towards a normal adult height, which is the reassurance families most want. Arrange an echocardiogram and renal ultrasound at diagnosis, and watch for scoliosis and seizures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest overgrowth syndrome; over 95% de novo NSD1 changes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>NSD1 haploinsufficiency disturbs histone methylation and transcriptional control of growth and neurodevelopment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any tumour surveillance is justified.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Long narrow face, high bossed forehead, sparse frontotemporal hair, downslanting palpebral fissures, long chin, flushed cheeks.</li><li>Overgrowth with advanced bone age in childhood; macrocephaly that persists while height normalises.</li><li>Learning difficulty, behavioural and autistic features, seizures in about a quarter, scoliosis, cardiac and renal anomalies; neonatal jaundice, hypotonia and feeding problems.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Weaver syndrome", "EZH2; broad forehead, camptodactyly, hoarse cry"],["Beckwith-Wiedemann syndrome", "Macroglossia, omphalocele, hypoglycaemia, high tumour risk"],["Malan syndrome", "NFIX; overgrowth with different facies"],["Tatton-Brown-Rahman syndrome", "DNMT3A; overgrowth with intellectual disability"],["Familial tall stature", "Normal development and facies"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NSD1 sequencing and deletion analysis; wider overgrowth panel if negative.</li><li>Echocardiogram and renal ultrasound at diagnosis.</li><li>MRI where indicated, recognising that ventriculomegaly is usually benign; spine assessment.</li></ul>
` },

{ id: "staging", title: "Sotos syndrome tool", html: `
<p>Enter height and head circumference Z scores and age: the tool guides counselling and surveillance.</p>
<div class="calc" data-calc="sotoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Developmental, educational, speech and behavioural support.${r(1,2)}</li><li>Specialist care for cardiac, renal, spinal and seizure problems.</li><li>Feeding and reflux management in infancy.</li><li>Counsel that adult height is usually within or only slightly above the normal range and that tumour risk is small.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No growth-limiting treatment is needed; manage seizures and reflux conventionally.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: jaundice, hypotonia, poor feeding and hypoglycaemia are common and misleading.</li><li>Adults: offspring risk is 50%; offer genetic counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ventriculomegaly on MRI", "Usually benign — do NOT shunt on imaging alone"],["Parents fearing gigantism", "Explain that final height largely normalises"],["Overgrowth with a normal NSD1 result", "Proceed to a wider overgrowth panel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scoliosis, seizures, behavioural difficulty; rarely sacrococcygeal teratoma or neuroblastoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual growth, spine, development and behaviour review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tall child with macrocephaly and learning difficulty", [F.s("Assess the facial gestalt; NSD1 sequencing and deletion analysis"), F.a, F.d("NSD1 pathogenic variant or deletion?"), F.b([["Yes", F.e("Sotos syndrome: developmental support, cardiac and renal imaging, reassurance about height")], ["No", F.e("Wider overgrowth panel including EZH2, NFIX and DNMT3A")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Shunting benign ventriculomegaly", "Unnecessary surgery and its complications", "Correlate with clinical findings"],["Warning of permanent gigantism", "Needless family distress", "Explain the growth pattern"],["Intensive cancer surveillance", "Burden without benefit", "Risk is only slightly above background"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "NSD1.")}
${qa("Intern/MO", "What happens to final adult height?", "It is usually within or only slightly above the normal range.")}
${qa("Specialist", "What should follow a normal NSD1 result in a child with overgrowth?", "A wider overgrowth gene panel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Sotos syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1479/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Sotos syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/sotos-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic basis, tumour risk statements, management referrals, inheritance and counselling", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Facial detail, growth trajectory and reassurance, harm of shunting, neonatal problems, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sotoscalc"]], "qc")}
` }
]
});
