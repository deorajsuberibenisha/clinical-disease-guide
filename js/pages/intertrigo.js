/* Intertrigo — NEW (batch N-282, 22 Dec 2026). Related: fungal-skin, nappy-rash, psoriasis, seb-napkin-dermatitis, obesity-adult, dm-adult, hyperhidrosis, bromhidrosis, eczema, acanthosis-nigricans. Sources: no search run for this topic this batch — content recalled from DermNet NZ Intertrigo, NICE CKS Fungal skin infection (body and groin) and Candida skin infection, Mistiaen P, et al. Prevention and treatment of intertrigo in large skin folds: systematic review (2014), Kalra MG, et al. Intertrigo and secondary skin infections (Am Fam Physician 2014), marked. Calculator: intertrigocalc. */
registerPage({
id: "intertrigo",
title: "Intertrigo",
subtitle: "Inflammation of skin folds (under the breasts, groin, axillae, abdominal pannus, between the buttocks, neck folds in infants, between the toes), caused by friction, moisture, heat and lack of air circulation. Often complicated by secondary infection with Candida, bacteria (Staphylococcus, Streptococcus, Corynebacterium minutissimum causing erythrasma) or dermatophytes. Risk factors: obesity, diabetes, hot humid climate, incontinence, immobility, hyperhidrosis, tight clothing, infancy (neck folds, nappy area), immunosuppression. Features: symmetrical red, moist, macerated patches on opposing skin surfaces, with itch, burning, soreness and odour. Clues to infection: Candida: bright red with satellite papules or pustules; Erythrasma: brown-red patches with coral-red fluorescence under Wood's lamp; Streptococcal: bright red, foul-smelling, well demarcated (especially in children's neck folds or perianal area); Tinea cruris: active scaly edge with central clearing (spares the scrotum, unlike Candida); Differentials: inverse psoriasis (well-demarcated, shiny, no satellites; look for psoriasis elsewhere), seborrhoeic dermatitis, contact dermatitis, Hailey–Hailey disease, extramammary Paget's disease (persistent, unilateral: biopsy). Management (recalled): Keep folds dry and cool: wash gently and dry thoroughly; separate skin with absorbent cotton cloth or moisture-wicking textiles; loose cotton clothing; barrier creams (zinc oxide) for incontinence; weight loss and diabetes control; Inflammation: short course of mild topical steroid (hydrocortisone 1%) combined with an antifungal (e.g. clotrimazole–hydrocortisone) for up to 7 days; Candida: topical azole (clotrimazole, miconazole) or nystatin for 2 weeks; oral fluconazole if extensive or refractory; Erythrasma: topical fusidic acid or clindamycin, or oral erythromycin or clarithromycin if extensive; Streptococcal: oral penicillin or amoxicillin; Avoid strong steroids (skin atrophy and striae in folds) and occlusive ointments; swab or skin scrape if not responding; biopsy if persistent and unilateral;",
age: "All ages (infants, older adults, people with obesity)", specs: ["derm"],
keywords: ["intertrigo","skin fold rash","candidal intertrigo satellite lesions","erythrasma coral red Wood's lamp","inframammary rash","groin rash obesity","streptococcal intertrigo children","inverse psoriasis differential","clotrimazole hydrocortisone","moisture wicking textile skin folds","tinea cruris vs candida","extramammary Paget's disease"],
related: ["fungal-skin","nappy-rash","psoriasis","seb-napkin-dermatitis","obesity-adult","dm-adult","hyperhidrosis","bromhidrosis","eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Red, moist, sore rash in skin folds from friction and moisture — keep folds clean, dry and separated (cotton or wicking textiles), treat inflammation with a short course of mild steroid plus antifungal, identify secondary infection (Candida satellites → azole; erythrasma coral-red on Wood's lamp → fusidic acid/macrolide; streptococcal → penicillin), avoid potent steroids, and biopsy persistent unilateral lesions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Friction, moisture.</p></div>
<div><h4>Risk</h4><p>Obesity, diabetes.</p></div>
<div><h4>Candida</h4><p>Satellites.</p></div>
<div><h4>Erythrasma</h4><p>Wood's lamp.</p></div>
<div><h4>Treat</h4><p>Dry + azole.</p></div>
<div><h4>Avoid</h4><p>Potent steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's warm southern districts and during monsoon, intertrigo is common in people with obesity and diabetes and in infants — advise drying folds and loose cotton clothing; clotrimazole and hydrocortisone creams are on the essential medicines list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common fold dermatosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Skin-on-skin friction + trapped moisture → maceration → barrier breakdown → infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Combination steroid-antifungal use.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Symmetrical red macerated fold patches, itch, odour.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Inverse psoriasis, seborrhoeic dermatitis, tinea, erythrasma, contact dermatitis, Paget's.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wood's lamp, skin scraping, swab, glucose/HbA1c.</li></ul>
` },

{ id: "staging", title: "Intertrigo treatment helper", html: `
<p>Tick features: the tool suggests treatment.</p>
<div class="calc" data-calc="intertrigocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Moisture control + targeted topical therapy.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("clotrimazole")}; ${dr("nystatin")}; hydrocortisone 1% cream; fusidic acid; ${dr("amoxicillin")} (streptococcal).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: neck folds, nappy area.</li><li>Bed-bound elderly: incontinence care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Inframammary rash with satellite pustules", "Topical azole 2 weeks, dry folds"],["Groin brown patches, coral-red Wood's", "Erythrasma — fusidic acid"],["Unilateral persistent groin plaque", "Biopsy — exclude Paget's"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, cellulitis, skin atrophy (steroid misuse).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not improving in 2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fold rash", [F.s("Look for infection clues"), F.a, F.d("Satellites / Wood's +ve / strep signs?"), F.b([["Yes", F.e("Targeted antifungal/antibiotic")], ["No", F.e("Dry, separate, mild steroid + azole ≤ 7 d")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Potent steroids in folds", "Atrophy, striae", "Mild only"],["Missing inverse psoriasis", "Treatment failure", "Look elsewhere"],["Ignoring diabetes", "Recurrence", "Check HbA1c"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign of candida?", "Satellite papules/pustules.")}
${qa("Intern/MO", "Erythrasma test?", "Wood's lamp coral-red fluorescence.")}
${qa("Specialist", "Persistent unilateral groin lesion?", "Biopsy for extramammary Paget's.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kalra MG, et al. Intertrigo and secondary skin infections (Am Fam Physician 2014) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/24695508/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Mistiaen P, et al. Intertrigo in large skin folds: systematic review (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24467751/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">DermNet. Intertrigo (recalled). <a href="https://dermnetnz.org/topics/intertrigo" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, features, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "intertrigocalc"]], "qc")}
` }
]
});
