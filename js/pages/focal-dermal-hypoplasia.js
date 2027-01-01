/* Focal dermal hypoplasia (Goltz syndrome) — NEW (batch N-448, 22 Dec 2026). Related: incontinentia-pigmenti, ichthyosis, vascular-malformations, skin-cancer, nail-disorders, genetic-counselling, scoliosis, cataract, hearing-loss, microdeletion-syndromes. Sources (search summaries): GeneReviews PORCN-related developmental disorders NBK1543 (PubMed 20301712 — X-linked dominant inheritance, PORCN mutations, about 95% de novo in affected females and 5% inherited; dermatological care for painful and pruritic erosive lesions prone to infection, laser therapy for atrophic areas and granulation tissue, lotion for pruritus, annual dermatology review, monitoring for reflux and swallowing problems; specialist assessment of airway and upper digestive tract papillomas; hand and foot malformations to a therapist and hand surgeon; abdominal wall defects and diaphragmatic hernia by standard protocols); MedlinePlus (skin abnormalities from birth including yellowish-pink subcutaneous fat nodules); NORD (symptom-directed treatment). The Blaschko-line pattern and full skin description, male lethality with mosaicism, the skeletal signature including osteopathia striata, ocular involvement, the papillomas being mistaken for warts or abuse, dental, hair and nail findings, and the generally normal intelligence recalled, marked. Calculator: fdhcalc. */
registerPage({
id: "focal-dermal-hypoplasia",
title: "Focal dermal hypoplasia (Goltz syndrome)",
subtitle: "GeneReviews and reference sources (via search summary): the condition is inherited in an X-linked dominant pattern and is caused by PORCN gene mutations, with about 95% of affected females having a new mutation and about 5% having inherited it; the skin findings are the main feature and almost all affected individuals have skin abnormalities present from birth, including yellowish-pink nodules of fat under the skin; management includes care by a dermatologist for painful and pruritic erosive lesions prone to infection, with laser therapy for atrophic areas and granulation tissue and lotion for pruritic lesions, annual evaluation with a dermatologist, and monitoring for reflux and swallowing problems; papillomas of the airway or upper digestive tract need specialist assessment, hand and foot malformations go to a therapist and hand surgeon, and abdominal wall defects and diaphragmatic hernia follow standard protocols; treatment is directed at the symptoms, and no sources were found on surgical or other treatment of the fat herniations themselves. Recalled: the diagnosis is made by looking at the skin, and the pattern is unmistakable once recognised — linear and whorled streaks of atrophic, thinned skin following the lines of Blaschko, with areas of absent dermis through which subcutaneous fat herniates as soft yellowish-pink nodules, together with telangiectasia, hypopigmented and hyperpigmented streaks and areas where the skin looks like cigarette paper; because it is X-linked dominant and lethal in most affected males, almost all patients are female, and affected males are generally mosaic, which is a useful counselling point; the skeletal signature is as striking as the skin, with ectrodactyly, syndactyly and the classic lobster-claw hand, absent or hypoplastic digits, and osteopathia striata on long bone radiographs, which is a simple and under-used confirmatory test; the eyes are involved in a large minority with colobomas, microphthalmia and anophthalmia, so formal ophthalmological assessment is essential in every infant; the papillomas around the mouth, anus, vulva and larynx can bleed, obstruct the airway and be mistaken for viral warts or for signs of abuse, which causes real harm; dental anomalies with enamel defects and missing teeth, and sparse brittle hair and nail dystrophy, complete the picture, and most patients have normal intelligence, which should be said plainly to families who are often given a gloomy prognosis.",
age: "Newborns, children and adults, almost all female", specs: ["derm","paeds","ortho"],
keywords: ["focal dermal hypoplasia","goltz syndrome","porcn","fat herniation through skin","lines of blaschko atrophic streaks","lobster-claw hand with skin streaks","osteopathia striata","papillomas mistaken for warts"],
related: ["incontinentia-pigmenti","ichthyosis","vascular-malformations","skin-cancer","nail-disorders","genetic-counselling","scoliosis","cataract","hearing-loss","microdeletion-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Linear and whorled streaks of atrophic skin along the lines of Blaschko, with soft yellowish-pink nodules where subcutaneous fat herniates through absent dermis, in a girl with ectrodactyly or syndactyly, is focal dermal hypoplasia; osteopathia striata on a long bone radiograph confirms it cheaply, the eyes must be examined, and intelligence is usually normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Streaks, fat nodules.</p></div>
<div><h4>Lines</h4><p>Of Blaschko.</p></div>
<div><h4>Hands</h4><p>Often split.</p></div>
<div><h4>X-ray</h4><p>Osteopathia striata.</p></div>
<div><h4>Eyes</h4><p>Examine every infant.</p></div>
<div><h4>Mind</h4><p>Usually normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a long bone radiograph showing fine longitudinal striations is a cheap confirmatory test and is under-used. Do not mistake the papillomas around the mouth, anus and vulva for viral warts or for signs of abuse — they belong to the condition. Arrange ophthalmological assessment in every infant, and tell families plainly that intelligence is usually normal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare X-linked dominant PORCN disorder, lethal in most males ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PORCN is required to secrete WNT proteins; mosaic loss of function disturbs ectodermal and mesodermal development along the lines of Blaschko.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to treat the fat herniations themselves; no evidence was found.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Atrophic, linear and whorled skin streaks along the lines of Blaschko with herniated fat nodules, telangiectasia and pigmentary streaks.</li><li>Ectrodactyly, syndactyly, absent or hypoplastic digits; osteopathia striata on radiographs.</li><li>Ocular colobomas, microphthalmia or anophthalmia; periorificial papillomas; dental, hair and nail anomalies; usually normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Incontinentia pigmenti", "Vesicular then verrucous then pigmented stages; IKBKG"],["Microphthalmia with linear skin defects", "HCCS; facial linear defects"],["Aplasia cutis congenita", "Localised, no fat herniation"],["Epidermal naevus syndrome", "Verrucous naevi; different skeletal findings"],["Child syndrome", "Unilateral ichthyosiform erythroderma; NSDHL"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PORCN sequencing, on skin fibroblasts if blood is negative, because of mosaicism.</li><li>Long bone radiographs for osteopathia striata; skeletal survey of hands and feet.</li><li>Ophthalmological assessment; airway and upper digestive tract assessment if papillomas; reflux and swallowing review.</li></ul>
` },

{ id: "staging", title: "Focal dermal hypoplasia tool", html: `
<p>Note the features present: the tool weighs the diagnosis and lists the assessments needed.</p>
<div class="calc" data-calc="fdhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dermatological care for painful, itchy, erosive lesions prone to infection; laser therapy for atrophic areas and granulation tissue; lotion for pruritus; annual dermatology review.${r(1,2)}</li><li>Hand therapy and hand surgery for limb malformations.</li><li>Specialist assessment of airway or upper digestive tract papillomas; standard protocols for abdominal wall defects and diaphragmatic hernia.</li><li>Monitor reflux and swallowing; genetic counselling, noting most cases are new mutations.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; treatment is directed at symptoms.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Affected males: generally mosaic, since the condition is usually lethal in males.</li><li>Infants: eyes, airway and abdominal wall need early assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Papillomas mistaken for warts or abuse", "Recognise them as part of the condition"],["Bleeding or obstructing laryngeal papilloma", "Urgent ear, nose and throat assessment"],["Negative blood genetic test", "Test skin fibroblasts — mosaicism is common"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin infection, airway obstruction from papillomas, visual impairment, hand function loss, scoliosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual dermatology, ophthalmology, dental and orthopaedic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Girl with linear atrophic skin streaks and fat nodules", [F.s("Examine hands and feet; long bone radiographs; ophthalmology; PORCN sequencing"), F.a, F.d("Blaschko-line atrophy with fat herniation and limb defects?"), F.b([["Yes", F.e("Focal dermal hypoplasia: dermatology, hand surgery, eye and airway care")], ["No", F.e("Incontinentia pigmenti or another mosaic skin disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Mistaking papillomas for abuse", "Serious harm to the family", "Recognise the condition"],["Not examining the eyes", "Coloboma and visual loss missed", "Ophthalmology in every infant"],["Assuming intellectual disability", "Needless gloom", "Intelligence is usually normal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "PORCN.")}
${qa("Intern/MO", "What causes the soft yellowish nodules?", "Subcutaneous fat herniating through absent dermis.")}
${qa("Specialist", "Which radiographic sign confirms it?", "Osteopathia striata.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PORCN-related developmental disorders (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1543/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Focal dermal hypoplasia (via search summary). <a href="https://medlineplus.gov/genetics/condition/focal-dermal-hypoplasia" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Inheritance and proportions, skin findings, dermatological and specialist management", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Blaschko pattern, male lethality and mosaicism, osteopathia striata, ocular findings, papilloma misinterpretation, normal intelligence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fdhcalc"]], "qc")}
` }
]
});
