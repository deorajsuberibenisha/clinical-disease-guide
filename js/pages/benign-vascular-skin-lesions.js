/* Benign acquired vascular skin lesions (pyogenic granuloma, cherry angioma, spider naevus, venous lake) — NEW (batch N-360, 22 Dec 2026). Related: infantile-haemangioma, vascular-malformations, hht, cirrhosis-adult, pregnancy-dermatoses, lumps-lipoma-cyst, kaposi-sarcoma, skin-cancer, acne-rosacea, easy-bruising-approach. Sources (search summaries): Therapeutic approaches to pyogenic granuloma: an updated review (PubMed 30345507); Treatment options for cutaneous pyogenic granulomas: a review (PubMed 21316320 — excision first for small lesions in non-cosmetic areas; silver nitrate first non-surgical); MDedge What's the best treatment for pyogenic granuloma (single curettage 35/36, scarring 31%; little comparative evidence); NCBI StatPearls (NBK556077); Treatment modalities for cherry angiomas: systematic review (PubMed 33252464); Merck Manual cherry angiomas (treat only if symptomatic/cosmetic; PDL, Nd:YAG, electrosurgery, cryotherapy). Spider naevi, venous lake, histology, HHT recalled, marked. Calculator: vasclesioncalc. */
registerPage({
id: "benign-vascular-skin-lesions",
title: "Benign acquired vascular skin lesions (pyogenic granuloma, cherry angioma, spider naevus, venous lake)",
subtitle: "Via search summary: Pyogenic granuloma (lobular capillary haemangioma): a rapidly growing friable red papule that bleeds easily; common in children, pregnancy and with some drugs. Shave and curettage is about 97% effective with a single treatment; excision for larger lesions; silver nitrate for small ones (recurs more); Cherry angioma: very common with age; treat only for bleeding or cosmesis (laser, electrosurgery, cryotherapy); Recalled: Spider naevi (central arteriole that blanches): normal in children and pregnancy; many suggest liver disease; Venous lake: blue lip papule in older adults; Send pyogenic granuloma for histology to exclude amelanotic melanoma; Many new angiomas: consider rare associations; Telangiectasia on lips and fingers: HHT;",
age: "All ages", specs: ["derm","surg"],
keywords: ["pyogenic granuloma","lobular capillary haemangioma","cherry angioma","Campbell de Morgan spot","spider naevus","spider angioma","venous lake","bleeding skin lump","curettage cautery","amelanotic melanoma","telangiectasia","vascular lesion skin"],
related: ["infantile-haemangioma","vascular-malformations","hht","cirrhosis-adult","pregnancy-dermatoses","lumps-lipoma-cyst","kaposi-sarcoma","skin-cancer","acne-rosacea","easy-bruising-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A fast-growing, bright red lump that bleeds at the slightest touch is usually a pyogenic granuloma — remove it by shave and curettage with cautery (or excision) and always send it for histology because amelanotic melanoma can look identical; small red dome-shaped cherry angiomas and blue venous lakes on the lips are harmless and need treatment only if they bleed or bother the patient, while several spider naevi in an adult (outside pregnancy) should prompt a look for liver disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bleeds easily</h4><p>Pyogenic granuloma.</p></div>
<div><h4>Treat</h4><p>Curettage + cautery.</p></div>
<div><h4>Always</h4><p>Histology.</p></div>
<div><h4>Cherry</h4><p>Harmless.</p></div>
<div><h4>Spiders</h4><p>Liver?</p></div>
<div><h4>Lips</h4><p>Venous lake.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pyogenic granulomas can be curetted under local anaesthetic at district hospitals — send specimens to JDWNRH pathology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cherry angiomas in most adults over 30 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reactive capillary proliferation (PG); capillary ectasia (cherry); oestrogen-related arteriolar dilatation (spider).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best PG treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Size, growth rate, bleeding, blanching, site.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Amelanotic melanoma, Kaposi sarcoma, bacillary angiomatosis, haemangioma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Histology for PG; LFT if multiple spider naevi.</li></ul>
` },

{ id: "staging", title: "Vascular lesion tool", html: `
<p>Enter features: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="vasclesioncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Removal if symptomatic; histology.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pressure and ${dr("silver_sulfadiazine")} dressing for bleeding wounds; topical timolol for small PG in children (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy (granuloma gravidarum): often regresses postpartum.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent PG after cautery", "Excision with histology"],["Purple nodules in HIV", "Kaposi sarcoma — biopsy"],["Many spider naevi, jaundice", "Liver work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, recurrence, scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review histology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red/blue skin papule", [F.s("Growth, bleeding, blanching"), F.a, F.d("Rapid growth or bleeding?"), F.b([["Yes", F.e("Curettage/excision + histology")], ["No", F.e("Reassure; treat if wanted")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discarding PG specimen", "Missed melanoma", "Histology"],["Ignoring many spider naevi", "Missed cirrhosis", "LFT"],["Cautery only for large PG", "Recurrence", "Excise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bleeds at touch, grows fast?", "Pyogenic granuloma.")}
${qa("Intern/MO", "Must do after removal?", "Histology.")}
${qa("Specialist", "Many spider naevi suggest?", "Liver disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pyogenic granuloma treatment review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30345507/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Cherry angioma treatment systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33252464/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">StatPearls pyogenic granuloma (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK556077/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PG, cherry treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Spider, venous lake", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vasclesioncalc"]], "qc")}
` }
]
});
