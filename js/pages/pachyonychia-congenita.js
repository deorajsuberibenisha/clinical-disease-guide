/* Pachyonychia congenita — NEW (batch N-429, 22 Dec 2026). Related: nail-disorders, steatocystoma-multiplex, palmoplantar-keratoderma, corns-calluses, hyperhidrosis, ichthyosis, oral-lesions, darier-disease, foot-pain-approach, genetic-counselling. Sources (search summaries): McCarthy et al. Keio J Med 2023 review (jstage kjm 74/1 — features, no cure or specific treatment); treatment of pachyonychia congenita (PubMed 16250205 — callus removal and moisturisers as standard); ClinicalTrials.gov NCT02152007 (topical sirolimus phase 1b) and NCT05643872 (QTORIN rapamycin gel); PMC6814456 (oral rapamycin diabetes risk, early withdrawal); PC Project research agenda 2024 (Dundee — lack of validated outcomes). Prevalence estimate, dominance of plantar pain, nail and oral findings, cysts, natal teeth with KRT17, modern subtype naming, differential, practical foot and nail care, registry recalled, marked. Calculator: pachcalc. */
registerPage({
id: "pachyonychia-congenita",
title: "Pachyonychia congenita",
subtitle: "Reviews and trials (via search summary): rare autosomal dominant disorder whose core features are palmoplantar keratoderma, plantar pain and nail dystrophy; caused by mutations in KRT6A, KRT6B, KRT6C, KRT16 or KRT17; management is mostly palliative, with routine removal of calluses followed by moisturisers the current standard for palmoplantar keratoderma; topical sirolimus has been studied in a phase 1b trial (NCT02152007) for plantar keratoderma in adults, and a QTORIN rapamycin 3.9% gel trial (NCT05643872) examined safety and pharmacokinetics; oral rapamycin may increase the risk of type 2 diabetes and in one study these effects led to early withdrawal of all patients; a 2023 review states there is no cure or specific treatment at present; a 2024 research agenda notes a lack of validated clinical outcomes, which hinders randomised trials; no clinical evidence for botulinum toxin was found, and a patent describes laser-assisted treatment without verified clinical data. Recalled: prevalence unknown, perhaps 5,000–10,000 people worldwide; onset in infancy or early childhood; the dominant symptom is severe plantar pain — patients describe walking on stones or knives and often use crutches or a wheelchair despite normal limbs; features — thickened, wedge-shaped nails that lift from the bed (pincer or \"pinched\" distal thickening), focal plantar keratoderma over pressure points with underlying blisters, oral leukokeratosis (white tongue and buccal plaques often mistaken for candidiasis or dysplasia), follicular keratosis on knees and elbows, cysts (steatocystoma multiplex, vellus hair cysts, pilosebaceous cysts), natal or neonatal teeth (with KRT17), hyperhidrosis, angular cheilitis, hoarseness; subtypes — PC-K6a, PC-K6b, PC-K6c, PC-K16, PC-K17 (the old PC-1/PC-2 split is superseded); differential — pachyonychia from onychomycosis (fungal microscopy negative here), psoriasis, Darier disease, palmoplantar keratoderma, hidradenitis; management — trim and pare calluses regularly, keratolytics (urea, salicylic acid), emollients, well-fitted footwear with cushioned insoles and orthotics, treat hyperhidrosis (aluminium chloride, botulinum toxin in practice), nail care or surgical ablation for troublesome nails, analgesia including neuropathic agents, no oral retinoid in most cases (may increase pain), psychological support; the patient-led PC Project International Registry collects data.",
age: "Infants, children and adults", specs: ["derm"],
keywords: ["pachyonychia congenita","thick nails from birth","severe foot pain walking on stones","plantar keratoderma pain","white tongue plaques nails","keratin 6 16 17","steatocystoma with thick nails","wedge shaped nails"],
related: ["nail-disorders","steatocystoma-multiplex","palmoplantar-keratoderma","corns-calluses","hyperhidrosis","ichthyosis","oral-lesions","darier-disease","foot-pain-approach","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thick, wedge-shaped nails from early childhood with disabling plantar pain — patients say they walk on stones — plus white plaques on the tongue and cysts, is pachyonychia congenita, caused by keratin 6, 16 or 17 mutations; there is no cure, so care is practical: regular paring of calluses, keratolytics and emollients, cushioned orthotic footwear, treating the sweating, good analgesia and psychological support, while topical rapamycin remains in trials and oral retinoids usually make the pain worse.${r(1,2)}</p>
<div class="glance">
<div><h4>Nails</h4><p>Thick, wedged.</p></div>
<div><h4>Soles</h4><p>Painful callus.</p></div>
<div><h4>Mouth</h4><p>White plaques.</p></div>
<div><h4>Genes</h4><p>KRT6/16/17.</p></div>
<div><h4>Care</h4><p>Pare and pad.</p></div>
<div><h4>Avoid</h4><p>Oral retinoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thick nails in a child are usually treated as fungal infection — take scrapings first, because repeated antifungals will not help pachyonychia congenita. The practical priorities are regular paring of plantar callus, urea-based emollients, cushioned footwear suited to walking on rough ground, and pain relief ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; perhaps 5,000–10,000 people worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutant keratins weaken the cytoskeleton of nail bed, palmoplantar and mucosal keratinocytes, so pressure causes blistering, reactive thickening and intense pain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether topical rapamycin helps; the role of laser and botulinum toxin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Thickened nails lifting from the bed, from infancy.</li><li>Focal plantar keratoderma with severe pain and underlying blisters.</li><li>Oral leukokeratosis, cysts, follicular keratoses, hyperhidrosis, natal teeth.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Onychomycosis", "Positive microscopy/culture, later onset"],["Psoriasis", "Pitting, onycholysis, plaques elsewhere"],["Darier disease", "V-nicks, greasy papules, warty plaques"],["Non-syndromic palmoplantar keratoderma", "Nails normal"],["Steatocystoma multiplex alone", "Cysts without nail or sole disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nail clipping microscopy and culture (exclude fungus).</li><li>Keratin gene panel (KRT6A/6B/6C, KRT16, KRT17).</li><li>Photographs and pain scoring; podiatry assessment.</li></ul>
` },

{ id: "staging", title: "Pachyonychia congenita tool", html: `
<p>Enter pain score and note features: the tool prioritises foot, nail and pain care.</p>
<div class="calc" data-calc="pachcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Regular paring of calluses; keratolytics and emollients.${r(1,2)}</li><li>Cushioned insoles, orthotics, well-fitted footwear.</li><li>Treat hyperhidrosis; nail trimming or ablation if needed.</li><li>Analgesia including neuropathic agents; psychological support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral retinoids thin the callus but often increase pain; oral rapamycin risks diabetes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: school and activity adjustments, footwear grants.</li><li>Newborns: natal teeth may need removal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cannot walk because of pain", "Podiatry, orthotics, analgesia, mobility aids"],["Painful infected nail", "Antibiotics, consider nail ablation"],["White oral plaques", "Reassure — not candidiasis or dysplasia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Immobility, secondary infection, chronic pain, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly podiatry and dermatology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thick nails with painful soles", [F.s("Nail microscopy and culture"), F.a, F.d("Fungus found?"), F.b([["Yes", F.e("Treat onychomycosis")], ["No", F.e("Keratin gene panel; pare, pad and relieve pain")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Years of antifungals", "No benefit, diagnosis delayed", "Microscopy first"],["Treating oral plaques as thrush", "Unnecessary drugs", "Recognise leukokeratosis"],["Ignoring the pain", "Immobility, low mood", "Podiatry and analgesia plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main symptom?", "Severe plantar pain.")}
${qa("Intern/MO", "Which keratins?", "Keratin 6A/6B/6C, 16 and 17.")}
${qa("Specialist", "Is there a cure?", "No — management is palliative.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">McCarthy S et al. Pachyonychia congenita review (via search summary). <a href="https://www.jstage.jst.go.jp/article/kjm/74/1/74_2023-0012-IR/_html/-char/en" target="_blank" rel="noopener">Keio J Med</a></li>
<li id="ref-2">Topical sirolimus for pachyonychia congenita (via search summary). <a href="https://clinicaltrials.gov/study/NCT02152007" target="_blank" rel="noopener">ClinicalTrials.gov</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes, core features, callus care, rapamycin trials", "<span class='warn'>Search summary</span>", "Reviews/trials"],["Pain description, oral and cyst features, practical care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pachcalc"]], "qc")}
` }
]
});
