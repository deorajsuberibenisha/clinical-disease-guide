/* Angiosarcoma (cutaneous) — NEW (batch N-402, 22 Dec 2026). Related: soft-tissue-sarcoma, skin-cancer, lymphoedema, breast-cancer-adult, radiation-dermatitis, cardiac-tumours, radiation-therapy-toxicity, vascular-malformations, kaposi-sarcoma, easy-bruising-approach. Sources (search summaries): PMC5840142, PMC3103974, PMC8594530, PMC3798340, PMC6781493 reviews (WLE + RT, scalp worse than face, Stewart–Treves proportion, radiation-associated incidence 0.9/1000 at 15 y, weekly paclitaxel, 5-year OS 9–30%, margins/size); Frontiers Oncol 2018 (fonc.2018.00046); Cancers 2025 (MDPI 17/19/3163); StatPearls; Univ Michigan scalp series (postoperative RT). Clinical appearance, mimics, timing after radiotherapy, immunohistochemistry, staging and MDT recalled, marked. Calculator: angscalc. */
registerPage({
id: "angiosarcoma",
title: "Angiosarcoma (cutaneous)",
subtitle: "Reviews (via search summary): wide local excision with postoperative radiotherapy most accepted for cutaneous angiosarcoma; extensive surgery often not feasible in older patients; scalp angiosarcoma worse survival than face; head and neck form common in elderly (mean age over 60); Stewart–Treves (chronic lymphoedema) about 5–10% of cutaneous cases; radiation-associated breast angiosarcoma 15-year cumulative incidence 0.9 per 1,000, expected to rise; weekly paclitaxel with radiotherapy improves local control/survival in small series; doxorubicin and paclitaxel for advanced disease; 5-year overall survival 9–30%; positive margins and size over 5 cm predict poor prognosis; postoperative radiotherapy associated with lower death in a scalp series; literature mostly case reports and small series. Recalled: presents as bruise-like purple patch or plaque on scalp/face that spreads, bleeds, ulcerates; often mistaken for bruise, rosacea, haematoma; multifocal with ill-defined margins; radiation-associated — in breast skin 5–10 years after radiotherapy; Stewart–Treves after mastectomy lymphoedema arm; biopsy (CD31, ERG positive, MYC amplification in secondary); MRI/CT for extent, staging CT chest (lung metastases); multidisciplinary sarcoma team.",
age: "Older adults (scalp/face); women after breast radiotherapy; chronic lymphoedema", specs: ["onc","derm","surg"],
keywords: ["angiosarcoma","cutaneous angiosarcoma","scalp angiosarcoma","bruise on scalp elderly not healing","stewart treves syndrome","radiation induced angiosarcoma breast","purple plaque scalp","vascular sarcoma skin"],
related: ["soft-tissue-sarcoma","skin-cancer","lymphoedema","breast-cancer-adult","radiation-dermatitis","cardiac-tumours","radiation-therapy-toxicity","vascular-malformations","kaposi-sarcoma","easy-bruising-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An enlarging bruise-like purple patch, plaque or nodule on the scalp or face of an older person, or on breast skin years after radiotherapy, or in a chronically swollen arm, that bleeds or will not fade, may be angiosarcoma — an aggressive vascular cancer; biopsy promptly, stage with CT, and refer to a sarcoma team; treatment is wide excision with radiotherapy where possible, with weekly paclitaxel for advanced disease, but survival remains poor.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Bruise that grows.</p></div>
<div><h4>Where</h4><p>Scalp, face.</p></div>
<div><h4>Also</h4><p>After breast RT.</p></div>
<div><h4>Biopsy</h4><p>CD31/ERG.</p></div>
<div><h4>Treat</h4><p>Excision + RT.</p></div>
<div><h4>Chemo</h4><p>Paclitaxel.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a non-healing "bruise" on an elderly person's scalp should be biopsied at a referral hospital rather than repeatedly treated as trauma or infection; sarcoma surgery and radiotherapy require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–2% of soft-tissue sarcomas; half arise in the head and neck skin (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Malignant endothelial cells form infiltrative anastomosing vascular channels; risk factors include sun-damaged elderly skin, chronic lymphoedema and prior radiotherapy (MYC amplification).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The role of chemotherapy with radiotherapy for localised disease is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bruise-like macule or plaque, violaceous nodules, swelling of scalp/face/eyelids.</li><li>Bleeding, ulceration; satellite lesions beyond visible edge.</li><li>Radiation-associated: breast skin lesions years after treatment.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Bruise/haematoma", "Fades within weeks"],["Rosacea/cellulitis", "Responds to treatment"],["Kaposi sarcoma", "HIV, multiple lesions, HHV-8"],["Pyogenic granuloma", "Single rapidly growing bleeding papule"],["Atypical vascular lesion after RT", "Small papules, benign histology"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Deep incisional/punch biopsy: CD31, CD34, ERG; MYC for secondary.</li><li>MRI of local extent; CT chest/abdomen for metastases.</li></ul>
` },

{ id: "staging", title: "Angiosarcoma tool", html: `
<p>Enter size and findings: the tool highlights prognosis factors and next steps.</p>
<div class="calc" data-calc="angscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sarcoma MDT; wide local excision with clear margins where feasible.${r(1,2)}</li><li>Postoperative radiotherapy with wide fields.</li><li>Unresectable/advanced: weekly paclitaxel (± radiotherapy), doxorubicin; trials.</li><li>Palliative care for bleeding and wound care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Paclitaxel: neuropathy, neutropenia; premedication for hypersensitivity.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breast cancer survivors: report new skin changes on the treated breast.</li><li>Lymphoedema patients: examine the limb regularly.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elderly man with spreading scalp bruise", "Biopsy promptly"],["Frail patient unfit for surgery", "Radiotherapy ± weekly paclitaxel"],["Bleeding fungating lesion", "Haemostatic dressings, palliative radiotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local recurrence, lung metastases, haemorrhage, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Close clinical and imaging follow-up for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Non-healing purple scalp/face lesion", [F.s("Biopsy (CD31/ERG)"), F.a, F.d("Angiosarcoma?"), F.b([["Yes", F.e("Stage, MDT: excision + RT / paclitaxel")], ["No", F.e("Treat alternative diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as bruise for months", "Delayed diagnosis", "Biopsy persistent lesions"],["Narrow excision", "Positive margins", "Sarcoma team planning"],["Missing breast RT history", "Missed secondary disease", "Ask about radiotherapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic appearance?", "Bruise-like purple lesion on scalp of an older person.")}
${qa("Intern/MO", "Stewart–Treves syndrome?", "Angiosarcoma in chronic lymphoedema.")}
${qa("Specialist", "Poor prognostic factors?", "Positive margins, tumour > 5 cm, scalp site.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cutaneous angiosarcoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5840142" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Angiosarcoma of the scalp and face review (via search summary). <a href="https://www.frontiersin.org/journals/oncology/articles/10.3389/fonc.2018.00046/full" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, prognosis, secondary types", "<span class='warn'>Search summary</span>", "Reviews/series"],["Appearance, mimics, pathology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "angscalc"]], "qc")}
` }
]
});
