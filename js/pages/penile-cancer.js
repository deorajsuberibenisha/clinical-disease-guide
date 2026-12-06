/* Penile cancer. NEW disease (batch N-53, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (fluorouracil 50 mg/mL injection; no topical 5-FU or imiquimod; HPV vaccine
   in national schedule). Merck Manual Professional, Penile Cancer (Feb 2025: rare, ~2100 US cases and 500 deaths in 2024, higher rates in
   South America; HPV 16/18, balanitis, no circumcision, STIs especially HIV, poor hygiene, tobacco; premalignant erythroplasia of Queyrat
   and SCC in situ progress in 5–10%; mostly squamous; starts on glans, coronal sulcus or under foreskin; non-healing sore, induration,
   pus-filled or warty growth; pain uncommon; nodes may be inflammatory; biopsy; CT/MRI staging; topical 5-FU or imiquimod and laser for
   small superficial lesions; circumcision for foreskin lesions; partial penectomy if margins allow urination and sexual function; total
   penectomy for large infiltrative; bilateral ilioinguinal lymphadenectomy if high grade or corporal invasion; chemotherapy before
   lymphadenectomy if bulky/bilateral/pelvic nodes; untreated infiltrative cancer usually fatal within 2 years; node status predicts
   survival; prevention: circumcision, hygiene, HPV vaccination). NCI PDQ Penile Cancer Treatment HP (May 2025: < 1 per 100,000 men in
   developed nations; virtually all squamous; CIS progresses in 5–15%; circumcised men lower HPV prevalence OR 0.37; persistent palpable
   nodes ≥ 3 weeks after treating infected primary and antibiotics → bilateral inguinal dissection; dynamic sentinel node biopsy for cN0
   T2–T3; AJCC 8th staging; stage 0 options excision/Mohs, topical fluorouracil, imiquimod 5%, laser, cryosurgery; stages 0–II highly
   curable, curability falls sharply in III–IV; neoadjuvant cisplatin 100 mg/m2 + infusional fluorouracil; VBM; stage IV palliative). */
registerPage({
id: "penile-cancer",
title: "Penile Cancer",
subtitle: "A rare skin cancer of the penis, mostly squamous cell, linked to HPV, a tight or never-retracted foreskin, poor hygiene, smoking and HIV. It starts as a sore, lump or warty growth on the glans or under the foreskin that does not heal — and men often delay. Caught early it is usually curable with penis-sparing treatment; once groin nodes are involved the outlook falls sharply.",
age: "Adult men, mostly older; uncircumcised", specs: ["surg", "medicine"],
keywords: ["penile cancer", "carcinoma of penis", "penile squamous cell carcinoma", "erythroplasia of Queyrat", "Bowen disease penis", "penile intraepithelial neoplasia", "non-healing sore glans", "phimosis cancer", "penectomy", "inguinal lymph node dissection", "HPV 16", "circumcision"],
related: ["phimosis-child", "lichen-sclerosus", "sti-adult", "hiv-adult", "skin-cancer", "immunisation-schedule"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Penile cancer is uncommon — under 1 per 100,000 men a year in developed countries (NCI) — with higher rates in parts of South America (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Non-healing sore, hard area, warty or pus-filled growth on the glans or under the foreskin; usually painless.</p></div>
<div><h4>Risks</h4><p>HPV 16/18, no circumcision, balanitis, poor hygiene, smoking, HIV (Merck).</p></div>
<div><h4>Diagnose</h4><p>Biopsy every suspicious lesion; examine both groins.</p></div>
<div><h4>Early</h4><p>Stages 0–II highly curable (NCI); topical, laser, circumcision or partial penectomy.</p></div>
<div><h4>Nodes</h4><p>Strongest predictor of survival (Merck).</p></div>
<div><h4>Prevent</h4><p>HPV vaccine, hygiene, circumcision (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no penile cancer section; HPV vaccine is in Bhutan's routine schedule. Many men do not notice or report the lesion promptly (Merck) — ask about and examine the penis in any man with a groin lump. Refer suspected cancer to the urology team at JDWNRH for biopsy and staging. NEML lists fluorouracil injection; topical 5-FU and imiquimod are not listed.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Histology", "Virtually all squamous cell carcinoma; verrucous, warty and basaloid subtypes — warty/basaloid most HPV-linked (NCI)"],
["Precursors", "Erythroplasia of Queyrat (glans), Bowen disease / SCC in situ (shaft) — progress in 5–10% (Merck) or 5–15% (NCI)"],
["Spread", "Inguinofemoral then pelvic nodes; distant spread (lung, liver, bone) late (Merck)"],
["Circumcision", "Circumcised men have lower penile HPV prevalence (OR 0.37) (NCI)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Penile cancer", [F.s("HPV, chronic inflammation under foreskin, smoking"), F.a, F.e("Penile intraepithelial neoplasia"), F.a, F.e("Invasive squamous carcinoma"), F.a, F.e("Inguinal nodes → pelvic nodes → distant")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NCI", "This guide"], [
["CIS progression", "5–10%", "5–15%", "About 1 in 10"],
["Radiotherapy", "Role not established", "Alternative to amputation for selected stage I–II", "Specialist choice"],
["Chemotherapy", "Before lymphadenectomy for bulky/bilateral/pelvic nodes", "Cisplatin + 5-FU or VBM neoadjuvant/adjuvant", "Oncology"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; NCI)"], [
["Site", "Glans, coronal sulcus, inner foreskin"],
["Lesion", "Red patch, ulcer with rolled edge, induration, exophytic warty or fungating mass"],
["Symptoms", "Usually painless; discharge, bleeding, smell under a non-retractile foreskin"],
["Groin", "Enlarged inguinal nodes — may be infection rather than tumour"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Syphilitic chancre, chancroid", "Painless/painful ulcer; serology — but biopsy if not healing"],
["Genital warts", "Multiple, soft; biopsy if atypical or in older men"],
["Balanitis, lichen sclerosus", "Responds to treatment; biopsy persistent lesions"],
["Herpes", "Painful grouped vesicles, recurrent"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose"], [
["Biopsy (punch, incisional, excisional)", "Diagnosis; include tissue beneath the lesion (Merck)"],
["Groin examination", "Palpable nodes, fixity"],
["CT or MRI", "Corporal invasion, nodes, spread (Merck)"],
["Node biopsy / FNA", "Persistent palpable nodes"],
["Dynamic sentinel node biopsy", "cN0 T2–T3 (NCI)"],
["HIV, syphilis serology", "Risk factors, differential"]])}
` },

{ id: "staging", title: "Penile cancer stage helper (AJCC 8th)", html: `
<p>Choose T, N and M; the tool gives the AJCC stage group and the usual treatment approach (NCI).</p>
<div class="calc" data-calc="penilestage"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stage 0 (in situ)</b>: excision or Mohs, topical fluorouracil, imiquimod 5%, laser or cryotherapy (NCI); circumcision for foreskin lesions (Merck).${r(3)}</li>
<li><b>Stage I</b>: wide local excision with circumcision for foreskin lesions; glans tumours — partial penectomy, radiotherapy or microscopically controlled surgery (NCI).</li>
<li><b>Stage II</b>: partial or total penectomy; partial if margins allow urination and sexual function (Merck; NCI).</li>
<li><b>Nodes</b>: palpable nodes persisting ≥ 3 weeks after treating infection → bilateral inguinal dissection (NCI); high grade or corporal invasion → bilateral ilioinguinal lymphadenectomy (Merck).</li>
<li><b>Stage III</b>: penectomy + bilateral ilioinguinal dissection; neoadjuvant chemotherapy for bulky nodes (Merck; NCI).</li>
<li><b>Stage IV</b>: palliative surgery, radiotherapy, chemotherapy in trials (NCI).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Fluorouracil cream", "Carcinoma in situ (NCI; Merck)", "Not on NEML as cream"],
["Imiquimod 5% cream", "Carcinoma in situ (NCI)", "Not on NEML"],
["Cisplatin + fluorouracil", "Neoadjuvant for nodal disease", "Cisplatin 100 mg/m² + infusional 5-FU (NCI)"],
["Vincristine, bleomycin, methotrexate (VBM)", "Neoadjuvant/adjuvant (NCI)", "Oncology"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["HIV", "Higher risk (Merck); HPV-related"],
["Phimosis / never retracted foreskin", "Lesion hidden — examine after retraction or dorsal slit"],
["Older men", "Most cases; delayed presentation"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man, 60, warty growth under tight foreskin for a year", "Biopsy; examine groins; urology"],
["Groin nodes with infected ulcerated primary", "Treat infection; re-examine after 3 weeks (NCI)"],
["Red velvety patch on glans", "Biopsy — erythroplasia of Queyrat; topical or laser"],
["Fixed groin mass, ulcerated", "Stage IV — palliative care and oncology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Death", "Untreated infiltrative cancer — usually within 2 years (Merck)"],
["Groin dissection morbidity", "Infection, skin necrosis, wound breakdown, lymphoedema (NCI)"],
["Urinary and sexual dysfunction", "After penectomy"],
["Fungating groin nodes", "Bleeding, infection"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular examination of the penis and both groins after treatment; no schedule is given in the sources read. Penis-sparing treatment needs reliable follow-up (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Squamous carcinoma of the penis", src: "images/penile-scc-histo.jpg", mod: "Histopathology, H&E, low power", ctx: "Resected penile tumour", loc: "Penile skin and stroma", find: "Thickened squamous epithelium with irregular tongues of tumour invading the underlying stroma, with inflammation", interp: "Invasive squamous cell carcinoma — the type in virtually all penile cancers (NCI)", by: "Nephron", page: "https://commons.wikimedia.org/wiki/File:Squamous_carcinoma_of_the_penis_--_low_mag.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Non-healing penile lesion", [F.e("Retract foreskin, examine groins"), F.a, F.e("Biopsy"), F.a, F.d("Invasive?"), F.a, F.b([["In situ", F.ok("Topical 5-FU/imiquimod, laser, excision")], ["Invasive", F.e("CT/MRI; urology")]]), F.a, F.d("Nodes?"), F.a, F.b([["No", F.ok("Organ-sparing surgery ± sentinel node")], ["Yes", F.e("Inguinal dissection ± chemotherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics/antifungals for a sore", "Delay", "Biopsy if not healed in a few weeks"],
["Not retracting the foreskin", "Tumour missed", "Examine fully"],
["Assuming nodes are cancer", "Often inflammatory", "Re-check after treating infection (NCI)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest histology?", "Squamous cell carcinoma.")}
${qa("Intern/MO", "Main prognostic factor?", "Lymph node status (Merck).")}
${qa("Specialist", "Topical options for penile CIS?", "Fluorouracil cream or imiquimod 5% (NCI).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Penile Cancer. Feb 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/genitourinary-cancer/penile-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">National Cancer Institute. Penile Cancer Treatment (PDQ) — Health Professional Version. Updated May 2025. <a href="https://www.cancer.gov/types/penile/hp/penile-treatment-pdq" target="_blank" rel="noopener">cancer.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Feb 2025"],
["NCI PDQ", "<span class='pass'>Read directly</span>", "May 2025"],
["Staging", "<span class='unv'>1 source</span>", "NCI (AJCC 8th)"],
["Survival by stage", "<span class='unv'>Not read</span>", "No numbers in sources"],
["Calculator", "<span class='pass'>Tested</span>", "penilestage"]], "qc")}` }
]
});
