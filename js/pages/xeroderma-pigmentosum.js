/* Xeroderma pigmentosum — NEW (batch N-428, 22 Dec 2026). Related: skin-cancer, photodermatoses, albinism, melanocytic-naevi, lentigo-maligna, ocular-surface-squamous-neoplasia, hearing-loss, vitamin-d-deficiency, genetic-counselling, cataract. Sources (search summaries): GeneReviews xeroderma pigmentosum NBK1397 (Kraemer, DiGiovanna, Tamura — complementation groups, neurological classification); PMC4780618, PMC5379700, PMC4060106 (group-specific sunburn vs cancer risk, mean age 8 years for first skin cancer, ~25% neurological); Mutations in UV-sensitive disorders summary (PubMed 10447254); MedlinePlus Genetics. Inheritance and frequency, early clues, eye and skin findings, cancer risk magnitude, neurological features, DNA repair testing, photoprotection and surveillance programme, retinoids, vitamin D, prognosis recalled, marked. Calculator: xpcalc. */
registerPage({
id: "xeroderma-pigmentosum",
title: "Xeroderma pigmentosum",
subtitle: "Reviews and GeneReviews (via search summary): eight complementation groups (XP-A to XP-G and the variant form); seven involve nucleotide excision repair (NER), while the variant group has a mutation in the gene for DNA polymerase eta; sunburn sensitivity and cancer risk do not track together — groups A, B, D, F and G have severe sunburn reactions from an early age, while XP-C, XP-E and XP-V, generally described as milder, tend to develop more skin cancers, and XP-F and XP-G appear much less susceptible to skin cancer; skin cancer develops at a mean age of 8 years; about one quarter of all patients develop neurological problems, more often in certain groups, classified as XP neurologic disease, XP with trichothiodystrophy and the XP–Cockayne syndrome complex; neurological problems tend to worsen with time; surveillance and photoprotection guidance was not retrieved. Recalled: autosomal recessive, about 1 in a million in Europe/USA but much commoner in Japan, North Africa and consanguineous communities; the first clue is often severe blistering sunburn after minimal sun in infancy (about half), or early freckling on sun-exposed skin before age 2; features — marked freckling (lentigines), dry atrophic skin, telangiectasia, poikiloderma, photophobia, conjunctival injection, corneal clouding and pterygium, eyelid atrophy with loss of lashes, and a greater than 1,000-fold increase in basal cell carcinoma, squamous cell carcinoma and melanoma, plus raised risk of oral and tongue cancer and internal cancers in smokers; neurological XP (especially XP-A, XP-D) — progressive sensorineural deafness, loss of deep tendon reflexes, ataxia, spasticity, microcephaly, developmental regression (De Sanctis–Cacchione syndrome in severe cases); diagnosis — clinical, confirmed by DNA repair studies (unscheduled DNA synthesis) or gene panel; management — rigorous lifelong sun avoidance (UV-protective clothing, wide brim hat, face shield, UV-filtering window film, UV meter), high-factor broad-spectrum sunscreen, vitamin D supplements because of sun avoidance, 3–6-monthly total skin and eye examinations with prompt excision of lesions, oral retinoids to reduce new cancers in selected patients, avoidance of smoking, annual audiometry and neurological review, genetic counselling and carrier testing; prognosis — median survival reduced by around 30 years without neurological disease, worse with it.",
age: "Infants, children and adults", specs: ["derm","paeds","eye"],
keywords: ["xeroderma pigmentosum","severe sunburn in baby","freckles before age two","skin cancer in children","dna repair disorder","sun sensitivity genetic","de sanctis cacchione","uv protection lifelong"],
related: ["skin-cancer","photodermatoses","albinism","melanocytic-naevi","lentigo-maligna","ocular-surface-squamous-neoplasia","hearing-loss","vitamin-d-deficiency","genetic-counselling","cataract"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby who blisters after minutes of sun, or a toddler with dense freckling on sun-exposed skin, should be assessed for xeroderma pigmentosum — a DNA repair disorder in which skin cancer appears around age 8 and the risk of basal cell carcinoma, squamous cell carcinoma and melanoma is over a thousand times normal; treatment is rigorous lifelong ultraviolet avoidance with clothing, shields and window film, vitamin D supplements, and skin and eye examinations every 3–6 months with immediate excision of any new lesion, plus hearing and neurological review since about a quarter develop progressive neurological disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Burns in minutes.</p></div>
<div><h4>Skin</h4><p>Early freckles.</p></div>
<div><h4>Cancer</h4><p>From age 8.</p></div>
<div><h4>Eyes</h4><p>Photophobia.</p></div>
<div><h4>Nerves</h4><p>~25% affected.</p></div>
<div><h4>Care</h4><p>Avoid all UV.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude ultraviolet exposure is intense, so a child with severe sunburn from brief exposure or early freckling needs urgent dermatology referral at JDWNRH. Practical measures matter most: long sleeves, wide-brim hat, sunglasses, staying indoors in the middle of the day, UV film on school and home windows, and ${dr("cholecalciferol")} because of sun avoidance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in a million) but much commoner where consanguinity is frequent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Faulty nucleotide excision repair (or, in the variant form, faulty translesion polymerase eta) leaves ultraviolet-induced DNA damage unrepaired, so mutations accumulate in skin, eye and nervous tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Group-specific cancer risk; role of oral retinoids.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe sunburn on minimal exposure; early lentigines, dry poikilodermatous skin.</li><li>Photophobia, conjunctivitis, corneal clouding, eyelid atrophy.</li><li>Multiple skin cancers from childhood; some develop deafness and ataxia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Erythropoietic protoporphyria", "Burning pain without blisters, raised protoporphyrin"],["Cockayne syndrome", "Growth failure, cachectic appearance, no freckling"],["Trichothiodystrophy", "Brittle hair with tiger-tail banding"],["Albinism", "Pale skin and hair, nystagmus, no freckling"],["Rothmund–Thomson", "Poikiloderma, sparse hair, skeletal changes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; photographs and skin mapping.</li><li>DNA repair assay (unscheduled DNA synthesis) or gene panel.</li><li>Audiometry, neurological assessment, vitamin D level.</li></ul>
` },

{ id: "staging", title: "Xeroderma pigmentosum tool", html: `
<p>Enter age and the number of skin cancers: the tool sets out surveillance and protection.</p>
<div class="calc" data-calc="xpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Total ultraviolet avoidance: clothing, hat, face shield, UV window film, UV meter.${r(1,2)}</li><li>High-factor broad-spectrum sunscreen; sunglasses.</li><li>3–6-monthly skin and eye examination; excise lesions promptly.</li><li>${dr("cholecalciferol")}; no smoking; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral retinoids reduce new cancers in selected patients but are teratogenic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>School-age children: UV-safe classroom, outdoor activity at night or indoors.</li><li>Neurological type: audiology, physiotherapy, developmental support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Multiple simultaneous cancers", "Staged excision, specialist centre"],["Family planning", "Genetic counselling, prenatal options"],["Poor adherence in teenagers", "Practical aids, peer support, counselling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disfiguring surgery, blindness, metastatic skin cancer, progressive neurological decline.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin and eyes every 3–6 months for life; audiometry yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with extreme sun sensitivity or early freckling", [F.s("Examine skin and eyes; family history"), F.a, F.d("Lentigines on sun-exposed skin before age 2?"), F.b([["Yes", F.e("Suspect XP: confirm, start total UV protection")], ["No", F.e("Consider porphyria, albinism, other photodermatosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming careless sun exposure", "Diagnosis delayed years", "Freckling before age 2 is abnormal"],["Sunscreen alone", "Inadequate", "Clothing, shade, window film"],["Forgetting vitamin D", "Deficiency from sun avoidance", "Supplement routinely"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is defective?", "Nucleotide excision repair of UV damage.")}
${qa("Intern/MO", "Typical age of first skin cancer?", "About 8 years.")}
${qa("Specialist", "Which group lacks NER?", "The variant form (XP-V) — polymerase eta instead.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Xeroderma pigmentosum (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1397/pdf/Bookshelf_NBK1397.pdf" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Xeroderma pigmentosum clinical review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4780618" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Complementation groups, cancer age, neurological share", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Protection programme, surveillance interval, prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xpcalc"]], "qc")}
` }
]
});
