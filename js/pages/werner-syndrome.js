/* Werner syndrome — NEW (batch N-431, 22 Dec 2026). Related: progeria, diabetes-older-adults, lipids-adult, cataract, leg-ulcer-approach, osteoporosis-adult, thyroid-nodule, bone-tumours, hair-loss, genetic-counselling. Sources (search summaries): GeneReviews Werner syndrome NBK1514 (cardinal and characteristic signs, WRN testing yield >95% by sequencing, universal rapidly progressive cataracts, screening for hyperlipidaemia, breast and colorectal cancer, diabetes and thyroid abnormality, DEXA, symptomatic interdisciplinary care, caution about radical surgery); Ageing Research Reviews PMC5025328 (tenfold risk of epithelial cancers and mesenchymal sarcomas; Japanese national survey criteria); MedlinePlus Genetics Werner syndrome; PMC5237432, NBK507797, PMC12043886. Geography, timeline from failed pubertal growth spurt, voice and facial appearance, ulcer sites and healing, diabetes frequency, median survival, the unusual sarcoma-to-carcinoma ratio and specific tumour types, practical management and differential recalled, marked. Calculator: wrncalc. */
registerPage({
id: "werner-syndrome",
title: "Werner syndrome",
subtitle: "GeneReviews and reviews (via search summary): clinical criteria are built around four cardinal signs plus further characteristic signs, the cardinal four being bilateral ocular cataracts, premature greying or thinning of scalp hair, characteristic skin changes and short stature; a Japanese national survey proposed a set including progeroid hair change, cataracts, scleroderma-like skin, intractable skin ulcers, soft tissue calcification, bird-like facies and an abnormal voice; confirming a clinical diagnosis requires WRN gene testing, with more than 95% of pathogenic variants identified by sequence analysis and fewer than 5% by deletion/duplication analysis; bilateral cataracts are universal and progress rapidly, and type 2 diabetes and skin changes with ulceration are supportive features; a review reports roughly a tenfold higher risk of epithelial cancers and mesenchymal sarcomas compared with the general population; screening is recommended for hyperlipidaemia, breast and colorectal cancer, diabetes and thyroid abnormalities, with DEXA scans to monitor osteoporosis; care is largely symptomatic and interdisciplinary, and one source cautions against radical surgery since it often causes more harm than good. Recalled: autosomal recessive, concentrated in Japan and in Sardinia but described worldwide; growth is normal until the pubertal growth spurt fails, so short stature is noticed in the teens, then from the twenties and thirties comes the progeroid picture — grey and thinning hair, bird-like face with a pinched nose, hoarse high-pitched voice, loss of subcutaneous fat with thin tight shiny skin over the limbs, flat feet and ulcers over the Achilles tendon, malleoli and pressure points that heal very poorly; cataracts typically in the twenties to forties; metabolic — insulin-resistant diabetes in about two-thirds, dyslipidaemia, fatty liver, hypogonadism and infertility; atherosclerosis and myocardial infarction are a leading cause of death along with cancer, with median survival around 54 years; the cancer spectrum is unusual, with a near-equal ratio of sarcomas (osteosarcoma, soft-tissue sarcoma) to carcinomas, and thyroid cancer, melanoma (notably acral and mucosal), meningioma and haematological malignancy over-represented; management — aggressive ulcer care with offloading and avoidance of unnecessary surgery or amputation, cataract surgery (wound healing is poor), metformin and standard diabetes care, statin, smoking cessation, regular cancer and bone surveillance; differential — progeria (childhood onset), mandibuloacral dysplasia, atypical Werner syndrome from LMNA, scleroderma, poorly controlled diabetes with lipodystrophy.",
age: "Adolescents and adults", specs: ["medicine","endo","derm"],
keywords: ["werner syndrome","adult progeria","wrn gene","cataracts and grey hair in twenties","bird like face hoarse voice","non healing ankle ulcer young adult","premature ageing adult","sarcoma and carcinoma syndrome"],
related: ["progeria","diabetes-older-adults","lipids-adult","cataract","leg-ulcer-approach","osteoporosis-adult","thyroid-nodule","bone-tumours","hair-loss","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult who stopped growing at puberty and by their twenties or thirties has grey thinning hair, bilateral cataracts, a hoarse high voice, a pinched bird-like face, tight shiny skin over the shins and a stubborn ulcer over the Achilles tendon has Werner syndrome from biallelic WRN variants; the clinical work is metabolic and oncological — insulin-resistant diabetes in about two-thirds, early atherosclerosis, and a tenfold cancer risk with an unusual near-equal mix of sarcomas and carcinomas — and surgery should be conservative because wounds heal badly.${r(1,2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Teens to 30s.</p></div>
<div><h4>Eyes</h4><p>Cataracts.</p></div>
<div><h4>Voice</h4><p>High, hoarse.</p></div>
<div><h4>Ulcers</h4><p>Ankle, heel.</p></div>
<div><h4>Sugar</h4><p>Diabetes.</p></div>
<div><h4>Cancer</h4><p>Ten-fold.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young adult with early cataracts, grey hair and a non-healing ankle ulcer is often labelled as diabetic foot disease or scleroderma — ask about the pubertal growth spurt and listen to the voice. Local care is offloading and meticulous ulcer dressing (avoid amputation), diabetes control, a statin, and referral for cataract surgery with a warning that wounds heal slowly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; commonest in Japan and Sardinia; median survival around 54 years (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>WRN is a RecQ helicase with exonuclease activity needed for replication and telomere maintenance; its loss accelerates cellular senescence and genomic instability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact cancer risk figures and diagnostic criteria sets.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short stature from a failed pubertal growth spurt; premature greying.</li><li>Bilateral cataracts, bird-like facies, high hoarse voice.</li><li>Scleroderma-like skin, intractable ankle and heel ulcers, soft tissue calcification.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hutchinson–Gilford progeria", "Onset in infancy, death in teens"],["Mandibuloacral dysplasia", "Mandibular and clavicular hypoplasia, LMNA/ZMPSTE24"],["Atypical Werner syndrome", "LMNA variant, earlier and more severe"],["Systemic sclerosis", "Raynaud, autoantibodies, no cataracts or growth failure"],["Lipodystrophic diabetes", "Fat loss pattern, no cataracts or voice change"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>WRN sequencing (over 95% yield).</li><li>HbA1c, lipids, thyroid function, DEXA.</li><li>Ophthalmology; cancer surveillance — breast, colorectal, thyroid, skin.</li></ul>
` },

{ id: "staging", title: "Werner syndrome tool", html: `
<p>Enter age, HbA1c and note features: the tool sets out surveillance and wound care.</p>
<div class="calc" data-calc="wrncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Meticulous ulcer care with offloading; avoid radical surgery and amputation.${r(1,2)}</li><li>Diabetes control, statin for dyslipidaemia, no smoking.</li><li>Cataract surgery with expectation of slow healing.</li><li>Cancer surveillance (breast, colorectal, thyroid, skin) and DEXA.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Metformin is usually effective; standard cardiovascular prevention applies.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults over 40: highest cancer and cardiovascular risk.</li><li>Surgery of any kind: plan for poor wound healing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Non-healing ankle ulcer", "Offload, dress, treat infection; avoid amputation if possible"],["New lump or bone pain", "Image promptly — sarcomas are over-represented"],["Rapid visual loss", "Cataract assessment and surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cancer, myocardial infarction, chronic ulcers, blindness, osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual metabolic, bone and cancer surveillance review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young adult with premature ageing features", [F.s("Cataract check, voice, skin, growth history; WRN testing"), F.a, F.d("Cardinal signs with biallelic WRN variants?"), F.b([["Yes", F.e("Werner syndrome: metabolic, cancer and wound surveillance")], ["No", F.e("Consider LMNA-related atypical forms or scleroderma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as diabetic foot", "Diagnosis missed", "Ask about cataracts and growth spurt"],["Early amputation", "Avoidable loss of limb", "Conservative wound care first"],["No cancer surveillance", "Late sarcoma or carcinoma", "Annual programme"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "WRN.")}
${qa("Intern/MO", "Which eye finding is universal?", "Bilateral cataracts.")}
${qa("Specialist", "What is unusual about the cancer spectrum?", "Sarcomas occur nearly as often as carcinomas.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Werner syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1514/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Werner syndrome review, Ageing Research Reviews (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5025328" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, WRN yield, cancer risk, screening list", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Timeline, ulcers, diabetes frequency, survival, tumour types", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wrncalc"]], "qc")}
` }
]
});
