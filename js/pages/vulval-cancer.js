/* Vulval (vulvar) cancer. NEW disease (batch N-53, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (fluorouracil injection; cisplatin not checked in our copy). Merck Manual
   Professional, Vulvar Cancer (Sept 2023: 4th commonest gynaecological cancer in the US, 6% of genital tract cancers; median age ~70;
   HPV, VIN, smoking, lichen sclerosus, immunodeficiency, other lower genital tract neoplasia; ~90% squamous, ~5% melanoma; usually a
   visible or palpable lesion, itch, ulcers not responding to STI treatment; punch biopsy; FIGO 2021 staging with 5-year survival > 90%
   (I), 80% (II), 50–60% (III), 15% (IV), overall ~70%; ≥ 2 cm margin radical excision; node dissection unless invasion ≤ 1 mm;
   lateralised ≤ 2 cm lesions — unilateral sentinel node; midline or > 2 cm — bilateral; no SLN mapping if groin nodes suspicious;
   SLN negative → observe; micrometastasis ≤ 2 mm → groin radiotherapy 50 Gy (GROINSS-V II); macrometastasis > 2 mm → inguinal
   lymphadenectomy; stage III chemoradiation with cisplatin ± fluorouracil; stage IV exenteration, radiation, systemic chemotherapy).
   NCI PDQ Vulvar Cancer Treatment HP (May 2025: ~6% of female genital cancers; 50% labia majora, 15–20% labia minora; > 90% squamous;
   signs lesion, itch, bleeding, pain; VIN may be asymptomatic; radical local excision with ≥ 1 cm margin has replaced radical
   vulvectomy; SLN series 403 patients tumour < 4 cm, unifocal; groin recurrence 2–3% with negative SLN; morbidity SLN alone vs
   lymphadenectomy: wound breakdown 11.7% vs 34%, lymphoedema 1.9% vs 25.2%; groin node metastases 20–35% in clinically node-negative
   vulva-confined tumours; operable disease without nodes 90% survival, with nodes 50–60% 5-year). */
registerPage({
id: "vulval-cancer",
title: "Vulval Cancer",
subtitle: "Cancer of the outer female genitals, mostly in older women and mostly squamous cell carcinoma. It grows from long-standing itchy white patches (lichen sclerosus) or HPV-related pre-cancer (VIN). Any vulval lump, ulcer or itchy patch that does not settle with treatment needs a biopsy. Early disease is cured by surgery in over 90%; groin node spread is the key prognostic factor.",
age: "Mostly women over 60; HPV-related type in younger women", specs: ["obg", "surg"],
keywords: ["vulval cancer", "vulvar cancer", "vulvar squamous cell carcinoma", "VIN", "vulval intraepithelial neoplasia", "lichen sclerosus cancer", "vulval itch lump", "vulval ulcer", "sentinel node vulva", "radical vulvectomy", "inguinofemoral lymphadenectomy", "FIGO vulva"],
related: ["lichen-sclerosus", "cervical-cancer-adult", "sti-adult", "hiv-adult", "bartholin-cyst", "menopause-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Vulval cancer makes up about 6% of female genital tract cancers; median age at diagnosis is about 70 (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Lump, ulcer, itch, bleeding or pain; usually on the labia majora (NCI).</p></div>
<div><h4>Risks</h4><p>HPV/VIN, lichen sclerosus, smoking, immunosuppression (Merck).</p></div>
<div><h4>Diagnose</h4><p>Punch biopsy under local anaesthetic (Merck).</p></div>
<div><h4>Type</h4><p>~90% squamous; ~5% melanoma (Merck).</p></div>
<div><h4>Treat</h4><p>Radical local excision + sentinel node or groin node dissection.</p></div>
<div><h4>Survival</h4><p>Stage I &gt; 90%, stage IV 15% at 5 years (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Older women may not mention vulval symptoms — ask, and examine the vulva in any woman with chronic vulval itch or a groin lump. Women with lichen sclerosus need regular examination and biopsy of any new lump or ulcer. Refer to the gynae-oncology service at JDWNRH. Cervical screening and HPV vaccination (in Bhutan's schedule) also protect the vulva.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Pathway", "Detail (Merck; NCI)"], [
["HPV-associated", "Usual-type VIN (HSIL); younger women; basaloid and warty carcinomas"],
["HPV-independent", "Differentiated VIN on lichen sclerosus; older women"],
["Site", "Labia majora ~50%, labia minora 15–20%; multifocal ~5%"],
["Spread", "Local, then inguinofemoral nodes, then pelvic nodes; blood spread uncommon"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Vulval cancer", [F.s("HPV infection or lichen sclerosus"), F.a, F.e("VIN (pre-cancer) — years"), F.a, F.e("Invasive squamous carcinoma"), F.a, F.e("Groin nodes → pelvic nodes")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NCI", "This guide"], [
["Excision margin", "≥ 2 cm", "≥ 1 cm radical local excision", "Gynae-oncologist decides"],
["Sentinel node eligibility", "Lateral ≤ 2 cm unilateral; midline or > 2 cm bilateral", "Series used tumours < 4 cm, unifocal, clinically negative groins", "Unifocal < 4 cm, clinically negative nodes"],
["Radical vulvectomy", "Mainly Bartholin adenocarcinoma", "Largely replaced by local excision", "Rarely needed"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Lesion", "Lump, ulcer, white or red patch, warty growth (Merck)"],
["Symptoms", "Itch, bleeding, pain, discharge (NCI); VIN may be silent"],
["Red flag", "Lesion not responding to STI or steroid treatment (Merck)"],
["Groin", "Enlarged, fixed or ulcerated nodes in advanced disease"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Lichen sclerosus", "White, itchy, fragile skin — biopsy any thickened area"],
["Bartholin cyst/abscess", "In Merck differential; biopsy if solid or persistent"],
["Genital warts, chancroid, syphilis", "Biopsy if persistent"],
["Vulval Paget disease, melanoma", "Red eczematous plaque; pigmented lesion"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose"], [
["Punch biopsy", "Diagnosis (Merck)"],
["Colposcopy of vulva, vagina, cervix", "Multifocal HPV disease (NCI)"],
["Cervical screening, HPV test", "Associated neoplasia"],
["MRI/CT/PET-CT", "Nodes and spread (NCI)"],
["Cystoscopy, proctoscopy", "Suspected bladder or rectal involvement (NCI)"]])}
` },

{ id: "staging", title: "FIGO stage and survival tool", html: `
<p>Choose the features; the tool gives the FIGO 2021 stage, Merck's 5-year survival and the sentinel node pathway.</p>
<div class="calc" data-calc="vulvastage"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>VIN</b>: excision, laser or imiquimod 5% (NCI).${r(3)}</li>
<li><b>Stage IA (≤ 2 cm, invasion ≤ 1 mm)</b>: wide local excision; no node dissection (Merck).${r(2)}</li>
<li><b>Stage IB–II</b>: radical local excision plus sentinel node biopsy or inguinofemoral lymphadenectomy (Merck; NCI).</li>
<li>SLN negative → observe; micrometastasis ≤ 2 mm → groin radiotherapy 50 Gy; macrometastasis &gt; 2 mm → lymphadenectomy (Merck).</li>
<li><b>Stage III</b>: node dissection and chemoradiation (cisplatin ± fluorouracil) (Merck).</li>
<li><b>Stage IV</b>: exenteration, radiotherapy, chemotherapy (cisplatin/carboplatin ± paclitaxel) (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Imiquimod 5% cream", "VIN — complete response 36/62 vs 0/42 placebo (NCI)", "Not on NEML"],
["Cisplatin ± fluorouracil", "Chemoradiation (Merck)", "Oncology; DPYD variants raise 5-FU toxicity (NCI)"],
["Carboplatin/paclitaxel", "Advanced disease (Merck)", "Oncology"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Lichen sclerosus", "Risk factor (Merck); biopsy new lumps"],
["HIV, transplant", "Multifocal HPV disease (Merck: immunodeficiency)"],
["Elderly, frail", "Surgery adapted; radiotherapy options"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 72, itchy white vulva for years, now a raised ulcer", "Biopsy — likely squamous carcinoma on lichen sclerosus"],
["Vulval 'wart' not responding in a 65-year-old", "Biopsy"],
["2.5 cm midline tumour, normal groins", "Radical local excision + bilateral SLN (Merck)"],
["Fixed ulcerated groin nodes", "Stage IVA — multidisciplinary"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Groin wound breakdown", "34% after lymphadenectomy vs 11.7% SLN alone (NCI)"],
["Lymphoedema", "25.2% vs 1.9% (NCI)"],
["Recurrence", "Local, groin"],
["Sexual and urinary problems", "After surgery"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular vulval and groin examination for recurrence and new HPV disease (NCI); no schedule given in sources read.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Stage 3A vulval cancer (diagram)", src: "images/vulval-stage3a.svg", mod: "Medical illustration", ctx: "Staging diagram", loc: "Vulva and groin nodes", find: "A small tumour on the vulva with one affected groin lymph node", interp: "Nodal spread moves the cancer to stage III, where 5-year survival falls to 50–60% (Merck)", by: "Cancer Research UK", page: "https://commons.wikimedia.org/wiki/File:Diagram_1_of_2_showing_stage_3A_vulval_cancer_CRUK_496.svg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent vulval lesion", [F.e("Biopsy"), F.a, F.d("Invasive?"), F.a, F.b([["VIN", F.ok("Excision, laser or imiquimod")], ["Cancer", F.e("Stage: exam, imaging")]]), F.a, F.d("Unifocal < 4 cm, groins clinically negative?"), F.a, F.b([["Yes", F.e("Radical local excision + SLN")], ["No", F.e("Lymphadenectomy / chemoradiation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating itch for years without examining", "Cancer missed", "Examine and biopsy"],
["Repeated STI treatment for an ulcer", "Delay", "Biopsy if no response (Merck)"],
["Losing lichen sclerosus patients to follow-up", "Late cancer", "Regular review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest histology?", "Squamous cell carcinoma (~90%).")}
${qa("Intern/MO", "Which chronic skin disease predisposes?", "Lichen sclerosus.")}
${qa("Specialist", "When is node dissection unnecessary?", "Stromal invasion ≤ 1 mm (stage IA) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Vulvar Cancer. Sept 2023. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/gynecologic-tumors/vulvar-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">National Cancer Institute. Vulvar Cancer Treatment (PDQ) — Health Professional Version. Updated May 2025. <a href="https://www.cancer.gov/types/vulvar/hp/vulvar-treatment-pdq" target="_blank" rel="noopener">cancer.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Sept 2023 (old)"],
["NCI PDQ", "<span class='pass'>Read directly</span>", "First part verbatim; rest summarised"],
["Stage survival", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "vulvastage"]], "qc")}` }
]
});
