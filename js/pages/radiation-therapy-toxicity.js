/* Radiotherapy side effects (acute and late toxicity) — NEW (batch N-181, 22 Dec 2026). Related: radiation-dermatitis, oral-mucositis, proctitis, chemo-symptoms, cancer-survivorship, cancer-related-fatigue, ild-adult, thyroid-adult, filariasis-lymphoedema, palliative-care. Sources (search summaries): MASCC radiation dermatitis guideline Part 1 systematic review and Part 2 Delphi consensus (Lancet Oncol 2023;24:e172–e185; UHasselt document server; PMC10166790; Guideline Central): 42 experts, recommended prevention — photobiomodulation and Mepitel film (breast), Hydrofilm, mometasone, betamethasone, olive oil. Alberta Health Services radiation dermatitis guideline 2025–2026 (prevention chapter). MASCC/ISOO GI mucositis guideline (Cancer 2020, PMC7540329): hyperbaric oxygen for RT-induced proctitis in pelvic malignancy (suggestion). ONS: radiodermatitis, oral mucositis, pneumonitis/fibrosis, brain toxicity. Acute ≤ 90 days vs late definitions, CTCAE/RTOG grading, pneumonitis timing and prednisolone, sucralfate/formalin/APC for bleeding proctitis, osteoradionecrosis dental care, hypothyroidism after neck RT, cardiac late effects, pelvic insufficiency fractures recalled, marked. Calculator: rttoxcheck. */
registerPage({
id: "radiation-therapy-toxicity",
title: "Radiotherapy side effects (acute and late toxicity)",
subtitle: "Radiotherapy toxicity depends on the site, dose and fractionation. Acute effects arise during treatment or within 90 days and usually resolve: fatigue, skin reaction, mucositis, oesophagitis, nausea, diarrhoea or proctitis, and cystitis. Late effects appear months to years later and are often permanent: fibrosis, lymphoedema, xerostomia, radiation pneumonitis (1–6 months), chronic proctitis or bleeding, strictures, hypothyroidism, infertility, cardiovascular disease and second cancers. This chapter gives a site-by-site approach for non-oncologists, with MASCC skin-care evidence.",
age: "Any age receiving radiotherapy; survivors", specs: ["onc","medicine","pall"],
keywords: ["radiotherapy side effects","radiation toxicity","radiation pneumonitis","radiation proctitis","radiation enteritis","radiation cystitis","xerostomia","radiation fibrosis","late effects radiotherapy","osteoradionecrosis","radiation oesophagitis","second cancer after radiotherapy"],
related: ["oral-mucositis","proctitis","chemo-symptoms","cancer-survivorship","ild-adult","thyroid-adult","filariasis-lymphoedema","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MASCC: Mepitel film/photobiomodulation (breast) and topical steroids help prevent radiation dermatitis;${r(1)} hyperbaric oxygen is an option for refractory radiation proctitis.${r(2)}</p>
<div class="glance">
<div><h4>Acute</h4><p>&lt; 90 days, reversible.</p></div>
<div><h4>Late</h4><p>Months–years.</p></div>
<div><h4>Lung</h4><p>Pneumonitis 1–6 mo.</p></div>
<div><h4>Pelvis</h4><p>Proctitis, cystitis.</p></div>
<div><h4>Neck</h4><p>Xerostomia, TSH.</p></div>
<div><h4>Lifelong</h4><p>Second cancers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients often receive radiotherapy abroad and return home for follow-up — ask for the treatment summary (site, dose, dates) and keep it in the record ${LB.loc()}. Check TSH yearly after neck irradiation and ensure dental review before and after head and neck radiotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About half of cancer patients receive radiotherapy; modern techniques (IMRT, SBRT) reduce but do not abolish toxicity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acute: rapidly dividing tissues (skin, mucosa) — cell loss and inflammation. Late: vascular damage, fibrosis, stem cell depletion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for many skin products is weak; consensus lists differ.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Site", "Acute", "Late"], [["Skin", "Erythema, desquamation", "Fibrosis, telangiectasia"],["Head/neck", "Mucositis, taste loss", "Xerostomia, osteoradionecrosis, hypothyroidism, carotid stenosis"],["Thorax", "Oesophagitis", "Pneumonitis (1–6 mo), fibrosis, cardiac disease"],["Abdomen/pelvis", "Nausea, diarrhoea, cystitis", "Chronic proctitis/bleeding, strictures, fistula, infertility, insufficiency fracture"],["Brain", "Fatigue, oedema", "Cognitive decline, necrosis, pituitary failure"]])}
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection, tumour recurrence, drug toxicity (chemo/immunotherapy), PE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pneumonitis: CT (changes conforming to RT field), exclude infection/PE.</li><li>Rectal bleeding: sigmoidoscopy (telangiectasia) — exclude new cancer.</li><li>TSH yearly after neck RT; dental review.</li></ul>
` },

{ id: "staging", title: "Radiotherapy toxicity tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="rttoxcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Skin: gentle washing, moisturiser, topical steroid for itch/erythema; dressings for moist desquamation.${r(1)}</li><li>Mucositis/oesophagitis: oral care, analgesia, nutrition support.</li><li>Diarrhoea: loperamide, low-residue diet; proctitis — sucralfate/steroid enemas; refractory bleeding — APC, formalin, hyperbaric oxygen.${r(2)}</li><li>Pneumonitis (symptomatic): prednisolone ~0.5–1 mg/kg tapered over weeks.</li><li>Xerostomia: saliva substitutes, fluoride, dental care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("loperamide")}; ${dr("prednisolone")}; ${dr("omeprazole")}; ${dr("paracetamol")}; ${dr("thyroxine")} if hypothyroid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth, cognitive and endocrine late effects.</li><li>Concurrent chemotherapy/immunotherapy: more toxicity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dry cough and fever 3 months after lung RT", "Radiation pneumonitis vs infection — CT, steroids if confirmed"],["Rectal bleeding 2 years after prostate RT", "Sigmoidoscopy; sucralfate/APC"],["Tooth extraction needed after jaw RT", "Specialist — osteoradionecrosis risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteoradionecrosis, fistula, bowel obstruction, heart disease, second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Survivorship plan by site: TSH, lipids/BP, cancer screening, dental care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptom after radiotherapy", [F.s("Within RT field? Timing?"), F.a, F.d("Acute (&lt; 90 days) or late?"), F.b([["Acute", F.e("Supportive care, usually resolves")], ["Late", F.e("Exclude recurrence; site-specific management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming bleeding is radiation only", "Missed cancer", "Endoscopy"],["Missing post-RT hypothyroidism", "Fatigue, lipids", "Yearly TSH"],["Dental extraction without planning", "Osteoradionecrosis", "Specialist"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acute vs late cut-off?", "~90 days from start of RT.")}
${qa("Intern/MO", "Timing of radiation pneumonitis?", "1–6 months after RT.")}
${qa("Specialist", "MASCC prevention in breast RT?", "Mepitel film, photobiomodulation; topical steroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MASCC radiation dermatitis guideline Part 2: Delphi consensus (Lancet Oncol 2023) (via search summary). <a href="https://documentserver.uhasselt.be/handle/1942/39872?mode=full" target="_blank" rel="noopener">UHasselt</a></li>
<li id="ref-2">MASCC/ISOO gastrointestinal mucositis guideline (PMC7540329) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7540329/table/cncr33100-tbl-0003" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Alberta Health Services radiation dermatitis guideline (via search summary). <a href="https://www.albertahealthservices.ca/assets/info/hp/cancer/if-hp-cancer-guide-supp025-radiation-dermatitis.pdf" target="_blank" rel="noopener">AHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MASCC skin prevention, HBO proctitis", "<span class='warn'>Search summary</span>", "MASCC"],["Site table, pneumonitis, late effects", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rttoxcheck"]], "qc")}
` }
]
});
