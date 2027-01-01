/* Rothmund–Thomson syndrome — NEW (batch N-430, 22 Dec 2026). Related: xeroderma-pigmentosum, dyskeratosis-congenita, bone-tumours, congenital-cataract, short-stature, skin-cancer, fanconi-anaemia, hair-loss, genetic-counselling, photodermatoses. Sources (search summaries): "Rothmund-Thomson syndrome, a disorder far from solved" Front Aging 2023 10.3389/fragi.2023.1296409 (PMC10676203 — features, RECQL4 in ~60%, ANAPC1/DNA2/CRIPT); Aging in Rothmund-Thomson syndrome and related RECQL4 disorders (PubMed 27287744); Orphanet J Rare Dis 10.1186/1750-1172-5-2 (subtypes RTS I and II, osteosarcoma risk); PMC8701316; Genet Med gim200639; Front Mol Biosci 10.3389/fmolb.2021.791194. Rash evolution and distribution, photosensitivity rate, skeletal and dental features, osteosarcoma age and multifocality, cataract age range, surveillance approach, radiosensitivity caution, differential recalled, marked. Calculator: rtscalc. */
registerPage({
id: "rothmund-thomson-syndrome",
title: "Rothmund–Thomson syndrome",
subtitle: "Reviews (via search summary): a rare autosomal recessive disorder whose features include poikiloderma, juvenile cataracts, short stature, sparse hair, eyebrows and eyelashes, nail dysplasia and skeletal abnormalities; two subtypes — RTS type I with poikiloderma, ectodermal dysplasia and juvenile cataracts, and RTS type II with poikiloderma, congenital bone defects and an increased risk of osteosarcoma in childhood; RECQL4 mutations are found in about 60% of patients, with no variant identified in the other 40%, and newer reports link ANAPC1, DNA2 and CRIPT; a subset of RECQL4 mutations carry high cancer risks, especially osteosarcoma and/or lymphoma at early ages; a 2017 review describes atrophic skin and pigment changes, alopecia, osteopenia, cataracts and increased cancer incidence in people with germline RECQL4 variants; surveillance protocols, skeletal management and cataract timing were not retrieved. Recalled: the rash begins between 3 and 6 months of age as redness and swelling of the cheeks, spreading to the limbs and buttocks, then settling into lifelong poikiloderma — mottled hyperpigmentation and hypopigmentation with telangiectasia and atrophy, sparing the trunk and abdomen; photosensitivity in about a third; other features — sparse or absent eyebrows and lashes, premature greying, small hands with absent or hypoplastic thumbs and radii, absent or abnormal patellae, dental anomalies, hypogonadism, gastrointestinal upset in infancy, normal intelligence; cancers — osteosarcoma in about 30% of type II (median age about 11, much younger than sporadic osteosarcoma, often multifocal) and squamous cell carcinoma of the skin in adults, plus lymphoma and myelodysplasia; juvenile cataracts in type I, typically bilateral, between ages 2 and 7; management — lifelong photoprotection, annual skin examination with biopsy of suspicious lesions, yearly ophthalmology from diagnosis, clinical and radiological vigilance for limb pain or swelling with prompt imaging for osteosarcoma (many centres do not do routine whole-body screening but keep a very low threshold), orthopaedic care for limb anomalies, dental review, bone density monitoring, avoidance or dose reduction of radiotherapy and careful chemotherapy (RECQL4 cells are sensitive), genetic counselling; differential — xeroderma pigmentosum, Bloom syndrome, dyskeratosis congenita, Kindler syndrome, Fanconi anaemia, poikiloderma with neutropenia (USB1).",
age: "Infants, children and adults", specs: ["derm","paeds","onc"],
keywords: ["rothmund thomson syndrome","poikiloderma child","mottled rash cheeks infant","juvenile cataract with rash","osteosarcoma young child syndrome","recql4","absent thumbs poikiloderma","sparse eyebrows child"],
related: ["xeroderma-pigmentosum","dyskeratosis-congenita","bone-tumours","congenital-cataract","short-stature","skin-cancer","fanconi-anaemia","hair-loss","genetic-counselling","photodermatoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby whose cheeks become red and swollen at 3 to 6 months and whose rash settles into lifelong mottled poikiloderma with telangiectasia — often with sparse eyebrows, short stature, absent thumbs or patellae, and juvenile cataracts — has Rothmund–Thomson syndrome, usually from RECQL4 variants; the critical point is cancer risk, since about 30% of the type II group develop osteosarcoma at a median age of around 11, so any limb pain or swelling needs immediate imaging, and radiotherapy must be avoided or reduced because these cells are radiosensitive.${r(1,2)}</p>
<div class="glance">
<div><h4>Rash</h4><p>From 3–6 months.</p></div>
<div><h4>Skin</h4><p>Poikiloderma.</p></div>
<div><h4>Eyes</h4><p>Juvenile cataract.</p></div>
<div><h4>Bones</h4><p>Thumb, patella.</p></div>
<div><h4>Cancer</h4><p>Osteosarcoma.</p></div>
<div><h4>Avoid</h4><p>Radiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any child with this mottled rash who complains of limb pain or has a swelling needs a plain X-ray the same week, not watchful waiting — osteosarcoma at age 10–12 is the main threat. Arrange yearly eye checks for cataract and lifelong sun protection; genetic testing needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; two subtypes with different risks (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RECQL4 is a DNA helicase needed for replication and repair; losing it causes genomic instability, which explains the skin, skeletal and cancer features.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether routine imaging surveillance for osteosarcoma is justified.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Poikiloderma on face, limbs and buttocks, sparing the trunk.</li><li>Sparse eyebrows and lashes, short stature, dental and nail changes.</li><li>Absent or hypoplastic thumbs, radii and patellae; juvenile cataracts.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Xeroderma pigmentosum", "Freckling, early skin cancers, severe burning"],["Bloom syndrome", "Facial telangiectatic erythema, immunodeficiency, small size"],["Dyskeratosis congenita", "Nail dystrophy, leukoplakia, marrow failure"],["Kindler syndrome", "Blistering in infancy, photosensitivity"],["Poikiloderma with neutropenia", "Neutropenia, USB1"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical and photographic assessment; skin biopsy if needed.</li><li>RECQL4 gene testing (panel if negative).</li><li>Ophthalmology, skeletal survey, bone density; prompt X-ray/MRI for limb symptoms.</li></ul>
` },

{ id: "staging", title: "Rothmund–Thomson tool", html: `
<p>Enter age and note features: the tool sets out cancer and eye surveillance.</p>
<div class="calc" data-calc="rtscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifelong photoprotection; annual skin examination.${r(1,2)}</li><li>Yearly ophthalmology from diagnosis.</li><li>Very low threshold for imaging limb pain or swelling.</li><li>Orthopaedic, dental and bone health care; cautious radiotherapy and chemotherapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug treatment; avoid unnecessary radiation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type II (skeletal defects): highest osteosarcoma risk.</li><li>Adults: squamous cell carcinoma surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Persistent knee or arm pain", "Urgent imaging — osteosarcoma"],["Osteosarcoma diagnosed", "Oncology aware of radiosensitivity"],["Poor vision in a young child", "Cataract assessment and surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteosarcoma, skin cancer, blindness from cataract, skeletal disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual skin, eye and growth review; lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant facial rash becoming poikiloderma", [F.s("Examine bones, eyes, hair; RECQL4 testing"), F.a, F.d("Skeletal defects present (type II)?"), F.b([["Yes", F.e("High osteosarcoma risk: very low imaging threshold")], ["No", F.e("Type I: annual cataract and skin surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling the rash eczema", "Diagnosis missed for years", "Poikiloderma spares the trunk"],["Waiting on limb pain", "Advanced osteosarcoma", "Image at once"],["Standard radiotherapy", "Severe toxicity", "Tell oncology about radiosensitivity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Skin finding?", "Poikiloderma.")}
${qa("Intern/MO", "Main cancer?", "Osteosarcoma in childhood.")}
${qa("Specialist", "Gene?", "RECQL4 (about 60% of cases).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rothmund-Thomson syndrome, a disorder far from solved (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10676203/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Rothmund-Thomson syndrome (Orphanet J Rare Dis, via search summary). <a href="https://link.springer.com/article/10.1186/1750-1172-5-2" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, subtypes, RECQL4 proportion, cancer risk", "<span class='warn'>Search summary</span>", "Reviews"],["Rash evolution, osteosarcoma age, surveillance, radiosensitivity", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rtscalc"]], "qc")}
` }
]
});
