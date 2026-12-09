/* Merkel cell carcinoma. NEW disease (batch N-94, 9 Dec 2026). Related: skin-cancer, hiv-adult, leukaemia-lymphoma.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: immunotherapy not checked — specialist oncology.
   Merck Manual Professional, Merkel cell carcinoma (Oct 2026, read directly 9 Dec 2026: rare, aggressive skin cancer; most common > 70
   years; also younger immunosuppressed patients; risk — cumulative UV exposure, Merkel cell polyomavirus, another cancer (myeloma, CLL,
   melanoma); lymphatic spread common; lesions firm, shiny, flesh-coloured or bluish-red nodules; rapid growth and absence of pain and
   tenderness most characteristic; sun-exposed areas (face, upper limbs); diagnosis by biopsy with high suspicion; at diagnosis 20–26%
   local/regional metastases, 8–14% distant; treatment by stage — wide local excision, often radiotherapy, node dissection or both; PD-1/PD-L1
   immunotherapy (avelumab, pembrolizumab, retifanlimab) or chemotherapy for metastatic or recurrent disease; prognosis generally poor;
   prevention — sun avoidance, protective clothing, sunscreen).
   DermNet NZ, Merkel cell carcinoma (read directly: Merkel cell polyomavirus in ~80% of tumours tested; virus thought to cause tumour when
   immune function defective; AEIOU features present in ~90% — Asymptomatic/non-tender, Expanding rapidly, Immune suppressed, Older than 50,
   UV-exposed fair skin; biopsy; CK20 positive in up to 95%, TTF-1 usually negative; staging — sentinel node biopsy, node ultrasound,
   CT/MRI/PET). */
registerPage({
id: "merkel-cell-carcinoma",
title: "Merkel Cell Carcinoma",
subtitle: "A rare but aggressive skin cancer that appears as a fast-growing, painless, shiny red-purple or skin-coloured lump, usually on the sun-exposed face or arms of an older person or someone with a weak immune system. Because it grows and spreads quickly, any rapidly enlarging lump like this needs an early biopsy.",
age: "Mostly over 70; younger if immunosuppressed", specs: ["derm", "onc", "surg"],
keywords: ["Merkel cell carcinoma", "neuroendocrine skin cancer", "AEIOU skin", "Merkel cell polyomavirus", "fast growing painless skin nodule", "CK20 skin tumour", "avelumab", "skin cancer elderly"],
related: ["skin-cancer", "hiv-adult", "leukaemia-lymphoma"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, shiny, painless, red-purple or skin-coloured nodule that is growing fast on the sun-exposed skin of an older or immunosuppressed person = think Merkel cell carcinoma and biopsy early (Merck).${r(1)} Remember AEIOU (DermNet).${r(2)} 20–26% have local or regional spread at diagnosis; treatment is wide excision, often radiotherapy and node treatment, with immunotherapy for spread disease (Merck).</p>
<div class="glance">
<div><h4>Who</h4><p>Over 70; immunosuppressed.</p></div>
<div><h4>Look</h4><p>Painless red-blue nodule.</p></div>
<div><h4>Clue</h4><p>Rapid growth.</p></div>
<div><h4>Cause</h4><p>UV; polyomavirus (~80%).</p></div>
<div><h4>Test</h4><p>Biopsy; CK20+.</p></div>
<div><h4>Spread</h4><p>Nodes 20–26%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Staging and immunotherapy need specialist oncology. Immunosuppressed people and those with chronic lymphocytic leukaemia or myeloma are at higher risk (Merck), so biopsy unusual fast-growing skin lumps in these patients.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Nature", "Rare, aggressive skin cancer (Merck)"],
["Age", "Most common over 70 (Merck)"],
["Risk factors", "UV exposure; Merkel cell polyomavirus; immunosuppression; another cancer — myeloma, CLL, melanoma (Merck)"],
["Virus", "Found in ~80% of tumours tested (DermNet)"],
["Spread", "Lymphatic spread common (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Merkel cell carcinoma", [F.b([["UV damage", F.s("Mutations")], ["Polyomavirus + weak immunity", F.s("Viral oncogenesis")]]), F.a, F.e("Neuroendocrine skin tumour"), F.a, F.e("Rapid growth, early node spread")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and DermNet agree. Detailed staging and immunotherapy choice follow specialist (NCCN-based) guidance cited by Merck.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Firm, shiny, flesh-coloured or bluish-red nodule", "Merck"],
["Grows rapidly; not painful or tender", "Merck; DermNet (AEIOU)"],
["Sun-exposed sites — face, arms", "Merck"],
["Enlarged regional lymph nodes", "Merck (lymphatic spread)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Basal or squamous cell carcinoma", "Biopsy — see skin-cancer"],
["Amelanotic melanoma", "Biopsy — see skin-cancer"],
["Other small-cell tumours", "Merkel cell carcinoma is CK20 positive, usually TTF-1 negative (DermNet)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Biopsy", "Diagnosis (Merck; DermNet)"],
["Immunohistochemistry: CK20, TTF-1", "CK20+ in up to 95%; TTF-1 usually negative (DermNet)"],
["Examination of regional nodes", "Spread (DermNet)"],
["Sentinel node biopsy; node ultrasound", "Staging (DermNet)"],
["CT, MRI or PET", "Distant spread (DermNet)"]])}
` },

{ id: "staging", title: "AEIOU helper", html: `
<p>Tick features; the tool counts AEIOU and advises on biopsy and staging (DermNet; Merck).</p>
<div class="calc" data-calc="merkelplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treatment depends on stage (Merck).${r(1)}</li>
<li><b>Wide local excision</b>, often followed by radiotherapy, lymph node dissection or both (Merck).</li>
<li><b>Metastatic or recurrent</b>: PD-1/PD-L1 immunotherapy (avelumab, pembrolizumab, retifanlimab) or chemotherapy (Merck).</li>
<li>Sun protection: avoidance, clothing, sunscreen (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Avelumab, pembrolizumab, retifanlimab", "Metastatic or recurrent disease", "Merck (specialist)"],
["Chemotherapy", "Metastatic or recurrent disease", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Over 70", "Most cases (Merck)"],
["Immunosuppressed people", "Affected at younger ages (Merck)"],
["People with CLL, myeloma, melanoma", "Higher risk (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 90, painless red nodule on the ear growing over weeks", "AEIOU — biopsy early"],
["Immunosuppressed man, new firm bluish-red nodule on forearm", "Biopsy; check nodes"],
["Biopsy CK20 positive, TTF-1 negative", "Merkel cell carcinoma — staging and oncology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Lymph node spread (20–26% at diagnosis)", "Merck"],
["Distant spread (8–14% at diagnosis)", "Merck"],
["Recurrence", "Merck"],
["Poor prognosis overall", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Oncology follow-up for recurrence; skin and node examination; sun protection (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Merkel cell carcinoma on the ear", src: "images/merkel-ear.jpg", mod: "Clinical photograph", ctx: "94-year-old woman", loc: "Ear (concha)", find: "A smooth, shiny, dome-shaped red nodule on the sun-exposed ear of an elderly woman", interp: "Typical Merkel cell carcinoma: firm, shiny, red nodule on sun-exposed skin of an older person (Merck)", by: "Klaus D. Peter, Wiehl, Germany (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Merkel_cell_cancer.jpg", lic: "CC BY 3.0 DE" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fast-growing painless nodule", [F.s("Biopsy (CK20, TTF-1)"), F.a, F.d("Merkel cell carcinoma?"), F.a, F.s("Stage: nodes, sentinel biopsy, imaging"), F.a, F.b([["Local/regional", F.e("Wide excision ± radiotherapy/node surgery")], ["Metastatic", F.e("Immunotherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it a cyst and watching", "Spread while waiting", "Biopsy fast-growing nodules (Merck)"],
["Not examining nodes", "Missed spread", "Check regional nodes (DermNet)"],
["Ignoring immunosuppression", "A known risk factor (Merck)", "Biopsy early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does AEIOU stand for?", "Asymptomatic, Expanding rapidly, Immune suppressed, Older than 50, UV-exposed (DermNet).")}
${qa("Intern/MO", "Which virus?", "Merkel cell polyomavirus (Merck; DermNet).")}
${qa("Specialist", "Stain pattern?", "CK20 positive, TTF-1 negative (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Merkel cell carcinoma (Oct 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cancers-of-the-skin/merkel-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet NZ. Merkel cell carcinoma. <a href="https://dermnetnz.org/topics/merkel-cell-carcinoma" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck + DermNet", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "merkelplan"]], "qc")}` }
]
});
