/* Bloom syndrome — NEW (batch N-431, 22 Dec 2026). Related: fanconi-anaemia, rothmund-thomson-syndrome, xeroderma-pigmentosum, dyskeratosis-congenita, short-stature, skin-cancer, colorectal-cancer-adult, breast-cancer-adult, primary-immunodeficiency, genetic-counselling. Sources (search summaries): GeneReviews Bloom syndrome NBK1398 (PubMed 20301572 — biallelic BLM variants, sister chromatid exchange testing, growth deficiency, immune abnormality, photosensitivity, insulin resistance, cancer risk, skin protection, minimising ionising radiation, calorie-dense feeding, autosomal recessive inheritance and prenatal options); MedlinePlus Genetics BLM and Bloom syndrome. Founder population and height, facial appearance, the butterfly telangiectatic rash and pigment changes, immunoglobulin pattern, diabetes, infertility, cancer ages and types, the chemotherapy and radiotherapy sensitivity warning, surveillance schedule and differential recalled, marked. Calculator: blmcalc. */
registerPage({
id: "bloom-syndrome",
title: "Bloom syndrome",
subtitle: "GeneReviews and MedlinePlus (via search summary): diagnosis rests on biallelic pathogenic or likely pathogenic BLM variants, and an increased frequency of sister chromatid exchanges on specialised cytogenetic studies may help where BLM variant analysis is inconclusive; the condition is marked by severe pre- and postnatal growth deficiency, immune abnormalities, sensitivity to sunlight, insulin resistance and a high risk of many cancers; management points retrieved include skin protection with coverage of exposed skin and sunscreen, minimising exposure to ionising radiation, and increased-calorie-density formulas and foods to promote weight gain with gastroenterology or feeding-specialist consultation and treatment of reflux; inheritance is autosomal recessive, and preimplantation and prenatal diagnosis are possible once the BLM variants are known. Recalled: one of the classic chromosome instability syndromes, greatly over-represented in Ashkenazi Jewish populations (founder variant blmAsh) and also seen with consanguinity; birth length and weight are very low and adult height is typically about 145 cm with normal proportions and a narrow face, prominent nose and ears and a small jaw; the skin sign is a butterfly-shaped telangiectatic erythema over the cheeks and nose that appears in the first years after sun exposure, with sun-induced blistering of the lips and eyelids, and café-au-lait and hypopigmented patches; intelligence is usually normal; immune problems — low IgM and IgA, recurrent otitis media and pneumonia, sometimes bronchiectasis; insulin resistance and diabetes commonly appear in the twenties; subfertility, with almost all males azoospermic and females having early menopause; cancer is the defining risk — roughly half develop a malignancy by their mid-twenties, with acute leukaemia and lymphoma in childhood and young adult life and carcinomas of the colon, breast, skin and upper aerodigestive tract later, often multiple primaries; the crucial treatment warning is profound sensitivity to DNA-damaging treatment — conventional-dose chemotherapy and radiotherapy cause severe toxicity, so doses must be reduced and radiotherapy avoided where possible; surveillance in expert centres includes annual blood counts, colonoscopy from early adulthood, breast MRI from about age 18, skin examination and HbA1c; differential — Fanconi anaemia, Nijmegen breakage syndrome, Rothmund–Thomson syndrome, Dubowitz syndrome, Cockayne syndrome, severe intrauterine growth restriction.",
age: "Newborns, children and adults", specs: ["onc","paeds","derm"],
keywords: ["bloom syndrome","blm gene","sister chromatid exchange","butterfly rash small child short stature","chromosome breakage syndrome","leukaemia young adult syndrome","very short adult with sun rash","ashkenazi founder"],
related: ["fanconi-anaemia","rothmund-thomson-syndrome","xeroderma-pigmentosum","dyskeratosis-congenita","short-stature","skin-cancer","colorectal-cancer-adult","breast-cancer-adult","primary-immunodeficiency","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A very small child — low birth weight, adult height around 145 cm — with a butterfly telangiectatic rash over the cheeks that appeared after early sun exposure, recurrent chest and ear infections and low IgM has Bloom syndrome from biallelic BLM variants; the whole of management is cancer, since about half develop leukaemia, lymphoma or carcinoma by their mid-twenties, and the single most important instruction is that chemotherapy and radiotherapy cause severe toxicity in these patients and must be reduced or avoided.${r(1,2)}</p>
<div class="glance">
<div><h4>Size</h4><p>Very small.</p></div>
<div><h4>Face</h4><p>Butterfly rash.</p></div>
<div><h4>Immune</h4><p>Low IgM, IgA.</p></div>
<div><h4>Sugar</h4><p>Insulin resistant.</p></div>
<div><h4>Cancer</h4><p>Early, multiple.</p></div>
<div><h4>Warning</h4><p>Reduce chemo, no XRT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a strikingly small child with a sun-provoked facial rash and repeated pneumonias should prompt immunoglobulin measurement and referral for genetic testing. If cancer develops, the treating oncologist must be told the diagnosis before the first cycle — standard doses can be lethal. Strict sun protection and calorie-dense feeding can start locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; commonest in Ashkenazi Jewish populations and with consanguinity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BLM is a RecQ helicase that resolves stalled replication forks; without it sister chromatid exchange is greatly increased and mutations accumulate, driving cancer at a young age.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals and starting ages.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe pre- and postnatal growth deficiency with normal proportions.</li><li>Sun-sensitive facial telangiectatic erythema; café-au-lait patches.</li><li>Low IgM and IgA with recurrent infection; insulin resistance; infertility.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Fanconi anaemia", "Marrow failure, radial ray defects, DEB/MMC breakage"],["Nijmegen breakage syndrome", "Microcephaly, NBN, lymphoma"],["Rothmund–Thomson syndrome", "Poikiloderma, osteosarcoma, RECQL4"],["Cockayne syndrome", "Neurodegeneration, deafness, retinopathy"],["Severe growth restriction", "No rash, normal chromosomes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BLM sequencing; sister chromatid exchange study if inconclusive.</li><li>Immunoglobulins, blood counts, HbA1c.</li><li>Surveillance imaging and endoscopy as scheduled.</li></ul>
` },

{ id: "staging", title: "Bloom syndrome tool", html: `
<p>Enter age and height, and note findings: the tool sets out surveillance and treatment cautions.</p>
<div class="calc" data-calc="blmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Strict sun protection; minimise ionising radiation including imaging.${r(1,2)}</li><li>Calorie-dense feeding, reflux treatment, dietetic support.</li><li>Immunoglobulin measurement; prompt antibiotics, consider replacement therapy.</li><li>Annual blood count and HbA1c; colonoscopy and breast MRI in adulthood.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Reduce cytotoxic doses and avoid radiotherapy — these cells are highly sensitive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: diabetes, colorectal and breast surveillance.</li><li>Families: carrier testing and prenatal options.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New cancer diagnosis", "Tell oncology before the first cycle; dose reduction"],["Recurrent pneumonia", "Immunoglobulins, consider replacement, chest imaging"],["Repeated CT requests", "Use ultrasound or MRI where possible"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Early malignancy, treatment toxicity, bronchiectasis, diabetes, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>At least annual specialist review, lifelong, with a written surveillance plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very small child with sun-sensitive facial rash", [F.s("Immunoglobulins, blood count; BLM testing"), F.a, F.d("Biallelic BLM variants or raised sister chromatid exchange?"), F.b([["Yes", F.e("Bloom syndrome: cancer surveillance, sun care, treatment cautions")], ["No", F.e("Consider Fanconi anaemia or other instability syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Standard chemotherapy doses", "Severe, sometimes fatal toxicity", "Flag the diagnosis to oncology"],["Repeated CT scanning", "Adds cancer risk", "Prefer ultrasound or MRI"],["Calling the rash lupus", "Diagnosis delayed", "Growth deficiency from birth is the clue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "BLM.")}
${qa("Intern/MO", "Cytogenetic hallmark?", "Increased sister chromatid exchange.")}
${qa("Specialist", "Key treatment caution?", "Marked sensitivity to chemotherapy and radiotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Bloom syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301572/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MedlinePlus Genetics. Bloom syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/bloom-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BLM diagnosis, SCE testing, feature list, skin and radiation advice", "<span class='warn'>Search summary</span>", "GeneReviews"],["Cancer ages and types, immunology, treatment sensitivity, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blmcalc"]], "qc")}
` }
]
});
