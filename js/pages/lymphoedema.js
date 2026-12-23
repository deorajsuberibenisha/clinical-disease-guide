/* Lymphoedema (secondary and primary) — NEW (batch N-285, 22 Dec 2026). Related: filariasis-lymphoedema, breast-cancer-adult, oedema-adult, ssti-adult, vte-adult, obesity-adult, cervical-cancer-adult, leg-ulcer-approach, laryngeal-cancer, prostate-cancer-adult. Sources (search summary): International Society of Lymphology. Diagnosis and treatment of peripheral lymphedema: 2023 consensus document (Lymphology 2024;56(4):133–151; latest revision of the 1995 document). Stage descriptions, volume categories, CDT components, cellulitis prophylaxis, surgery and risk-reduction advice recalled (ISL 2020/2016 documents; British Lymphology Society/Lymphoedema Support Network cellulitis consensus; NICE CKS), marked. Calculator: lymphvolcalc. */
registerPage({
id: "lymphoedema",
title: "Lymphoedema (secondary and primary)",
subtitle: "Chronic swelling from impaired lymphatic drainage, with protein-rich fluid that leads to fibrosis and fat deposition. Types: Secondary (most common): cancer treatment (axillary node dissection or radiotherapy for breast cancer, affecting about 20% after dissection and less after sentinel node biopsy; pelvic or inguinal surgery for gynaecological, prostate or melanoma cancers); filariasis (globally a major cause, covered in its own chapter); recurrent cellulitis; obesity; chronic venous disease; immobility (dependency oedema); trauma; Primary: congenital (Milroy), praecox (Meige, at puberty), tarda; ISL staging (the 2023 consensus is the latest revision; stage descriptions recalled): Stage 0: latent, subclinical; Stage I: pitting, reduces with elevation; Stage II: pitting at first, then non-pitting fibrosis; does not reduce with elevation; Stage III: elephantiasis, with skin changes (papillomatosis, hyperkeratosis); Severity by excess limb volume: mild under 20%, moderate 20–40%, severe over 40%. Stemmer's sign (inability to pinch the skin on the dorsum of the second toe or finger) supports the diagnosis. Assessment: exclude recurrent cancer (new rapid swelling, pain, neurological signs, skin nodules), DVT, heart, liver or kidney failure, and drug causes (calcium channel blockers). Measure circumference and volume, and lymphoscintigraphy if unclear. Management (recalled): Complete decongestive therapy (CDT). Phase 1 (intensive): manual lymphatic drainage, multilayer bandaging, exercise, skin care. Phase 2 (maintenance): compression garments (class 2–3), self-massage, exercise, skin care; Skin care and cellulitis prevention: moisturise; treat fungal infection; prompt antibiotics for cellulitis (amoxicillin or flucloxacillin; standby supply); prophylactic penicillin for 2 or more episodes a year; Weight loss; exercise including progressive resistance training is safe after breast cancer; Avoid diuretics (ineffective unless there is another cause of oedema); Surgery for selected cases: lymphovenous anastomosis, vascularised lymph node transfer, liposuction for fat-dominant disease; Breast cancer patients: blood pressure, cannulation and injections in the at-risk arm are probably low risk, but many still advise avoiding them; prefer the sentinel node approach;",
age: "Adults (primary forms in children/adolescents)", specs: ["rehab","onc","derm","medicine"],
keywords: ["lymphoedema","breast cancer related lymphoedema arm swelling","secondary lymphoedema axillary dissection","primary lymphoedema Milroy Meige","ISL staging lymphoedema","Stemmer sign","complete decongestive therapy","manual lymphatic drainage","compression garments bandaging","cellulitis prevention lymphoedema penicillin","lymphovenous anastomosis lymph node transfer","limb volume excess percentage"],
related: ["filariasis-lymphoedema","breast-cancer-adult","oedema-adult","ssti-adult","vte-adult","obesity-adult","cervical-cancer-adult","leg-ulcer-approach","laryngeal-cancer","prostate-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic limb swelling after axillary/pelvic cancer treatment (or filariasis, cellulitis, obesity) with a positive Stemmer sign suggests lymphoedema — exclude recurrent cancer, DVT and systemic oedema, stage it (ISL 0–III) and measure excess volume, then treat with complete decongestive therapy (drainage, bandaging, exercise, skin care, then garments), prevent cellulitis (prompt antibiotics, prophylactic penicillin if recurrent), aid weight loss and avoid diuretics.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Cancer Rx.</p></div>
<div><h4>Sign</h4><p>Stemmer.</p></div>
<div><h4>Stage</h4><p>ISL 0–III.</p></div>
<div><h4>Treat</h4><p>CDT.</p></div>
<div><h4>Prevent</h4><p>Cellulitis.</p></div>
<div><h4>Avoid</h4><p>Diuretics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>After breast and cervical cancer treatment in Bhutan, teach lymphoedema self-care (skin care, exercise, elevation, self-massage) at discharge; physiotherapists at JDWNRH and regional referral hospitals can provide bandaging, and compression garments may need procurement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifelong, manageable condition ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphatic failure → interstitial protein → inflammation, fibrosis, adipose deposition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Arm precautions; surgical selection.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Heaviness, swelling, tightness, skin thickening, recurrent cellulitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DVT, recurrent cancer, lipoedema, venous disease, heart/renal/liver failure, drugs.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Limb volumes, Doppler for DVT, lymphoscintigraphy, imaging for recurrence.</li></ul>
` },

{ id: "staging", title: "Limb volume and stage calculator", html: `
<p>Enter limb volumes: the tool calculates excess volume.</p>
<div class="calc" data-calc="lymphvolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CDT, compression, skin care, exercise, surgery selected.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amoxicillin")} for cellulitis; penicillin V prophylaxis; antifungals for skin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Filarial: see filariasis chapter (hygiene, DEC/albendazole).</li><li>Children: primary lymphoedema genetics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New rapid arm swelling 5 years after breast cancer", "Exclude recurrence/DVT"],["Three cellulitis episodes in a year", "Penicillin prophylaxis"],["Stage II leg lymphoedema", "CDT then garments"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cellulitis, lymphorrhoea, lymphangiosarcoma (rare), disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular volume measurement; garment replacement every 6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limb swelling", [F.s("Exclude DVT, cancer, systemic"), F.a, F.d("Lymphoedema?"), F.b([["Yes", F.e("Stage, CDT, garments, cellulitis prevention")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diuretics", "Ineffective, harm", "Avoid"],["Missing recurrence", "Delayed cancer care", "Investigate new swelling"],["No skin care", "Cellulitis", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest secondary cause in high-income countries?", "Breast cancer treatment.")}
${qa("Intern/MO", "Stemmer sign?", "Can't pinch skin at second toe base.")}
${qa("Specialist", "Phase 1 CDT components?", "MLD, bandaging, exercise, skin care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">International Society of Lymphology. 2023 consensus (via search summary). <a href="https://www.isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noopener">ISL</a></li>
<li id="ref-2">British Lymphology Society. Cellulitis in lymphoedema consensus (recalled). <a href="https://www.thebls.com/" target="_blank" rel="noopener">BLS</a></li>
<li id="ref-3">NICE CKS. Lymphoedema (recalled). <a href="https://cks.nice.org.uk/" target="_blank" rel="noopener">NICE CKS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ISL 2023 document existence", "<span class='warn'>Search summary</span>", "Staging details recalled"],["CDT, cellulitis, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lymphvolcalc"]], "qc")}
` }
]
});
