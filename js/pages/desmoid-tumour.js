/* Desmoid tumour (aggressive fibromatosis) — NEW (batch N-311, 22 Dec 2026). Related: soft-tissue-sarcoma, colorectal-polyps, colorectal-cancer-adult, lumps-lipoma-cyst, plantar-fibromatosis, dermatofibrosarcoma-protuberans, rare-abdominal-hernias, rhabdomyosarcoma, genetic-counselling, childhood-solid-tumours. Sources (search summaries): Desmoid Tumor Working Group. The management of desmoid tumours: a joint global consensus-based guideline (Eur J Cancer 2020;127:96–107 — active surveillance primary; surgery second line for abdominal wall sporadic; medical therapy second line elsewhere and familial); 2023 update/review 2024 (cryotherapy, nirogacestat); trial table (sorafenib vs placebo, pazopanib, nirogacestat). Clinical types, surveillance intervals, CTNNB1/FAP colonoscopy, other details recalled, marked. Calculator: desmoidcalc. */
registerPage({
id: "desmoid-tumour",
title: "Desmoid tumour (aggressive fibromatosis)",
subtitle: "A locally aggressive, non-metastasising fibroblastic neoplasm. Types (recalled except where marked): Sporadic: CTNNB1 (β-catenin) mutation; abdominal wall in young women (often postpartum), limbs, chest wall; FAP-associated: APC; intra-abdominal/mesenteric, often after colectomy; a leading cause of death in FAP; Natural history is unpredictable (recalled): some regress spontaneously. Management (via search summary; global consensus 2020, updated 2023): Active surveillance is the primary approach for primary or recurrent, sporadic or familial tumours; Surgery is second line only for abdominal-wall sporadic tumours that progress; Medical therapy is second line at other sites and for familial tumours: sorafenib, pazopanib, nirogacestat (γ-secretase inhibitor), low-dose chemotherapy; Cryoablation is emerging; Recalled: MRI surveillance (about 1–2 months, then 3–6 monthly); biopsy with CTNNB1 testing; colonoscopy (FAP) if no CTNNB1 mutation or mesenteric site; NSAIDs/hormonal options historically;",
age: "Young adults (15–60, women more)", specs: ["onc","surg"],
keywords: ["desmoid tumour","aggressive fibromatosis","CTNNB1 beta-catenin mutation","FAP intra-abdominal desmoid","abdominal wall mass postpartum woman","active surveillance desmoid","MRI surveillance soft tissue","sorafenib desmoid","nirogacestat gamma-secretase","mesenteric fibromatosis bowel obstruction","cryoablation desmoid","Gardner syndrome"],
related: ["soft-tissue-sarcoma","colorectal-polyps","colorectal-cancer-adult","lumps-lipoma-cyst","plantar-fibromatosis","dermatofibrosarcoma-protuberans","rare-abdominal-hernias","rhabdomyosarcoma","genetic-counselling","childhood-solid-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, deep mass in the abdominal wall of a young (often postpartum) woman — or an intra-abdominal mass in someone with FAP — may be a desmoid tumour: confirm by core biopsy (β-catenin/CTNNB1), refer to a sarcoma centre, start with active MRI surveillance (many stabilise or regress), and reserve surgery (abdominal wall) or systemic therapy (sorafenib, nirogacestat) for progression or symptoms.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Behaviour</h4><p>Local, no mets.</p></div>
<div><h4>Sporadic</h4><p>CTNNB1.</p></div>
<div><h4>Familial</h4><p>APC/FAP.</p></div>
<div><h4>First</h4><p>Surveillance.</p></div>
<div><h4>Drugs</h4><p>Sorafenib, nirogacestat.</p></div>
<div><h4>Surgery</h4><p>Abdominal wall.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, biopsy and MRI are available at JDWNRH; systemic agents require referral — active surveillance is appropriate and avoids unnecessary surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (2–4 per million/year, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Wnt/β-catenin activation → clonal myofibroblast proliferation; trauma/surgery and oestrogen may trigger.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice and timing of systemic therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless or painful firm mass; obstruction/ischaemia if mesenteric.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sarcoma, scar, nodular fasciitis, endometrioma, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI, core biopsy (β-catenin, CTNNB1), colonoscopy if FAP suspected.</li></ul>
` },

{ id: "staging", title: "Desmoid tool", html: `
<p>Enter course: the tool suggests management.</p>
<div class="calc" data-calc="desmoidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surveillance first; step up if progressing.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sorafenib, nirogacestat (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: may grow; not a contraindication to future pregnancy (recalled).</li><li>FAP: avoid unnecessary surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stable 5 cm abdominal wall desmoid", "Continue surveillance"],["Mesenteric desmoid with obstruction", "Systemic therapy/surgical MDT"],["Rapidly growing limb desmoid", "Medical therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel obstruction, ureteric obstruction, pain, functional loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI 1–2, then 3–6 monthly; longer intervals once stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Desmoid confirmed", [F.s("Active surveillance (MRI)"), F.a, F.d("Progression/symptoms?"), F.b([["Yes", F.e("Abdominal wall: surgery; other: systemic")], ["No", F.e("Continue surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Immediate wide surgery", "Morbidity, recurrence", "Surveillance first"],["No CTNNB1 test", "Missed FAP", "Test; colonoscopy"],["Treating as sarcoma", "Overtreatment", "Sarcoma MDT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Does it metastasise?", "No.")}
${qa("Intern/MO", "First-line approach?", "Active surveillance.")}
${qa("Specialist", "FAP gene?", "APC.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Desmoid Tumor Working Group global consensus 2020 (via search summary). <a href="https://air.unimi.it/bitstream/2434/809127/2/PIIS0959804919308329.pdf" target="_blank" rel="noopener">EJC</a></li>
<li id="ref-2">Current management of desmoid tumours review (via search summary). <a href="https://pure.eur.nl/en/publications/current-management-of-desmoid-tumors-a-review/" target="_blank" rel="noopener">Review</a></li>
<li id="ref-3">Desmoid management (Ann Surg Oncol) (via search summary). <a href="https://link.springer.com/content/pdf/10.1245/s10434-022-12924-z.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surveillance, sequencing", "<span class='warn'>Search summary</span>", "Global consensus"],["Clinical, intervals", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "desmoidcalc"]], "qc")}
` }
]
});
