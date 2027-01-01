/* Weaver syndrome — NEW (batch N-447, 22 Dec 2026). Related: sotos-syndrome, tall-stature, devdelay-child, intellectual-disability-adult, genetic-counselling, microdeletion-syndromes, scoliosis, floppy-infant, rubinstein-taybi, coffin-siris-syndrome. Sources (search summaries): GeneReviews EZH2-related overgrowth NBK148820 and the 2018 Tatton-Brown edition (spectrum from classic Weaver syndrome to tall stature; diagnosis by heterozygous germline EZH2 pathogenic variant; value of reviewing younger-childhood photographs because facial features are subtle and change with age; multigene panel where the phenotype fits; variants of uncertain significance neither establishing nor excluding; supportive care with physical therapy and surgery for hand and foot problems, regular follow-up of young children for development, camptodactyly and hypotonia, advance warning that the baby may be large for delivery planning; uncertain prevalence of brain MRI abnormalities; autosomal dominant with 50% risk); Tatton-Brown et al. 2013 (PubMed 24214728 — camptodactyly, soft doughy skin, umbilical hernia and a low hoarse cry guiding testing; overlap with Sotos syndrome resolved by EZH2 testing); NORD; PMC12419298. The hand and voice findings that separate it from Sotos syndrome, the facial gestalt, the growth trajectory and final height, the generally milder developmental outcome, and the higher tumour risk with the practical advice to families recalled, marked. Calculator: weavercalc. */
registerPage({
id: "weaver-syndrome",
title: "Weaver syndrome",
subtitle: "GeneReviews and studies (via search summary): the current framing is EZH2-related overgrowth, which spans classic Weaver syndrome at one end and tall stature at the other, with diagnosis resting on finding a heterozygous germline EZH2 pathogenic variant on molecular genetic testing, and because the facial features are subtle and change with age, review of younger-childhood photographs may help the clinician reach a clinical diagnosis; a 2013 study found that camptodactyly, soft doughy skin, umbilical hernia and a low hoarse cry can help decide who should be tested, and noted considerable phenotypic overlap between Sotos and Weaver syndromes so that EZH2 testing can help tell them apart; a multigene panel is suggested when the phenotype points toward the diagnosis, and a heterozygous EZH2 variant of uncertain significance does not establish or rule out the diagnosis; care is largely supportive, with management of symptoms, physical therapy for the hands and feet and surgery where needed for finger, toe or foot problems, regular follow-up of young children to track development, camptodactyly and hypotonia, and families told that an affected baby may be large so that appropriate delivery plans can be made; brain MRI abnormalities have been reported in a few individuals but the true prevalence is uncertain as baseline scans are not routinely performed; inheritance is autosomal dominant with a 50% risk to each child. Recalled: the bedside combination that distinguishes this from Sotos syndrome is the hands and the voice — fixed flexion of the fingers, especially camptodactyly of the second to fifth fingers, with soft doughy skin and deep-set nails, and a low hoarse cry in infancy, alongside a round face with a broad forehead, large ears, hypertelorism, a long philtrum and a small chin with a dimple, which is quite different from the long narrow face of Sotos syndrome; growth is accelerated before birth so babies are large, with advanced bone age, and as in Sotos syndrome the final adult height is often only modestly increased, which is worth telling families; the development is usually less severely affected than in Sotos syndrome, with many in the mild learning difficulty range and some with normal intelligence, so a confident prognosis should not be given early; the clinically important issue is the tumour risk, which is higher than in Sotos syndrome and includes neuroblastoma and haematological malignancy, so although no surveillance protocol is agreed, parents should be told what symptoms to report and any unexplained mass, bone pain, pallor or bruising warrants prompt investigation rather than watchful waiting.",
age: "Newborns, children and adults", specs: ["paeds","endo"],
keywords: ["weaver syndrome","ezh2-related overgrowth","camptodactyly with overgrowth","soft doughy skin with deep-set nails","low hoarse cry in infancy","large baby with advanced bone age","distinguishing from sotos syndrome","neuroblastoma risk overgrowth"],
related: ["sotos-syndrome","tall-stature","devdelay-child","intellectual-disability-adult","genetic-counselling","microdeletion-syndromes","scoliosis","floppy-infant","rubinstein-taybi","coffin-siris-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A large baby with a round face, broad forehead, large ears and a small dimpled chin, who has fixed flexion of the fingers, soft doughy skin and a low hoarse cry, has Weaver syndrome rather than Sotos syndrome — the hands and the voice are what separate them, development is often less severely affected, and the tumour risk is higher, so unexplained masses, bone pain, pallor or bruising need prompt investigation.${r(1,2)}</p>
<div class="glance">
<div><h4>Fingers</h4><p>Fixed flexion.</p></div>
<div><h4>Skin</h4><p>Soft, doughy.</p></div>
<div><h4>Cry</h4><p>Low, hoarse.</p></div>
<div><h4>Face</h4><p>Round, not long.</p></div>
<div><h4>Gene</h4><p>EZH2.</p></div>
<div><h4>Tumour</h4><p>Higher risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, warn the family in advance that the baby may be large so that delivery can be planned. Do not give a confident developmental prognosis early — many children have only mild learning difficulty. Tell parents which symptoms to report, since the tumour risk is higher than in Sotos syndrome: an unexplained mass, bone pain, pallor or bruising needs prompt investigation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; part of the EZH2-related overgrowth spectrum ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EZH2 is the catalytic subunit of Polycomb repressive complex 2; loss of normal histone methylation deregulates growth and differentiation genes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether tumour surveillance is justified.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Prenatal-onset overgrowth with advanced bone age; large baby.</li><li>Camptodactyly of the second to fifth fingers, soft doughy skin, deep-set nails, umbilical hernia, low hoarse cry.</li><li>Round face with broad forehead, large ears, hypertelorism, long philtrum, small dimpled chin; variable and often mild developmental difficulty.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sotos syndrome", "Long narrow face, more severe learning difficulty; NSD1"],["Beckwith-Wiedemann syndrome", "Macroglossia, omphalocele, hypoglycaemia"],["Malan syndrome", "NFIX; different facies"],["Tatton-Brown-Rahman syndrome", "DNMT3A; overgrowth with intellectual disability"],["Marfan syndrome", "Arachnodactyly, lens dislocation, aortic root dilatation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EZH2 sequencing, or an overgrowth multigene panel; review childhood photographs.</li><li>Bone age; developmental assessment; spine review.</li><li>Prompt imaging for any unexplained mass, bone pain, pallor or bruising.</li></ul>
` },

{ id: "staging", title: "Weaver syndrome tool", html: `
<p>Enter height Z score and age, and note features: the tool separates it from Sotos syndrome and guides care.</p>
<div class="calc" data-calc="weavercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physical therapy for camptodactyly and hypotonia; surgery for finger, toe or foot problems where needed.${r(1,2)}</li><li>Regular follow-up of young children for development, hand contractures and tone.</li><li>Advance warning about a large baby for delivery planning.</li><li>Counsel on autosomal dominant inheritance with a 50% risk to each child, and on what tumour symptoms to report.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment; care is supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: large size and feeding; hoarse cry may prompt airway assessment.</li><li>Children with mild phenotype: may present simply as tall stature.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cannot distinguish from Sotos syndrome", "Look at hands, skin and cry; test EZH2 and NSD1"],["Variant of uncertain significance", "Neither establishes nor excludes the diagnosis"],["Unexplained mass or bone pain", "Investigate promptly rather than watching"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, scoliosis, developmental difficulty; neuroblastoma and haematological malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly in young children, then annual growth, spine and development review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Large child with overgrowth and advanced bone age", [F.s("Examine hands, skin and cry; EZH2 and NSD1 testing"), F.a, F.d("EZH2 pathogenic variant found?"), F.b([["Yes", F.e("Weaver syndrome: supportive care, hand therapy, counselling and tumour awareness")], ["No", F.e("Sotos syndrome or another overgrowth disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming Sotos syndrome", "Wrong gene and tumour risk", "Check hands, skin and cry"],["Giving an early poor prognosis", "Needless distress", "Outcome is often mild"],["Watchful waiting for an unexplained mass", "Delayed cancer diagnosis", "Investigate promptly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "EZH2.")}
${qa("Intern/MO", "Which hand finding is characteristic?", "Camptodactyly with soft doughy skin.")}
${qa("Specialist", "How does it differ from Sotos syndrome?", "Round face, hands and hoarse cry, milder development and a higher tumour risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. EZH2-related overgrowth (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK148820" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Weaver syndrome and EZH2 mutations: clarifying the clinical phenotype (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24214728/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spectrum framing and diagnosis, features guiding testing, supportive management, inheritance", "<span class='warn'>Search summary</span>", "GeneReviews/2013 study"],["Hand and voice distinction from Sotos syndrome, growth trajectory, milder development, tumour advice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "weavercalc"]], "qc")}
` }
]
});
