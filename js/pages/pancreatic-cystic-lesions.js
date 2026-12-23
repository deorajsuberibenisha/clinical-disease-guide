/* Pancreatic cystic lesions (including IPMN) — NEW (batch N-191, 22 Dec 2026). Related: pancreatic-cancer, pancreatic-fluid-collections, pancreatitis-adult, chronic-pancreatitis-adult, igg4-related-disease, von-hippel-lindau, adrenal-incidentaloma, jaundice-adult-approach, tumour-markers. Sources (search summaries): Ohtsuka T, et al. International evidence-based Kyoto guidelines for IPMN 2024 (PubMed 38182527; Pancreatology); European evidence-based guidelines on pancreatic cystic neoplasms 2018 (Gut); Pancreatic Club perspectives (Karger PJG 33:122); WJG 2025 review; Dtsch Arztebl Int 2025; J Dig Cancer Res: Kyoto and European differ in surgical indications/surveillance; European absolute indications — jaundice, enhancing mural nodule ≥ 5 mm, positive cytology; relative — IPMN pancreatitis, CA 19-9 &gt; 37, MPD 5–9.9 mm (also growth ≥ 5 mm/yr, cyst ≥ 40 mm); Kyoto HRS — MPD ≥ 10 mm, enhancing nodule ≥ 5 mm/solid component, suspicious cytology, jaundice; WF — pancreatitis, raised CA 19-9, abrupt duct change with atrophy, lymphadenopathy, MPD 5–9.9 mm (plus cyst ≥ 30 mm, growth ≥ 2.5 mm/yr, nodule &lt; 5 mm, thickened wall); surveillance &lt; 20 mm: 6 months then 18-monthly; 20–30: 6-monthly ×2 then 12-monthly; ≥ 30 mm 6-monthly; may stop for BD-IPMN ≤ 2 cm stable 5 years; Kyoto not yet validated (AUC 0.849 vs 0.780, p 0.06); European most sensitive, AGA most specific. Serous cystadenoma no follow-up if confident, MCN women body/tail resect, fitness for surgery recalled, marked. Calculator: pcncheck. */
registerPage({
id: "pancreatic-cystic-lesions",
title: "Pancreatic cystic lesions (including IPMN)",
subtitle: "Pancreatic cysts are found incidentally in 2–45% of cross-sectional scans, rising with age. They include non-neoplastic pseudocysts and serous cystadenomas (benign), and mucinous lesions with malignant potential: intraductal papillary mucinous neoplasms (IPMN, main-duct or branch-duct) and mucinous cystic neoplasms. Characterise them with MRI/MRCP and EUS ± FNA (cyst CEA, cytology). Resect if there are high-risk stigmata: jaundice, an enhancing mural nodule ≥ 5 mm, main duct ≥ 10 mm, or positive cytology. Worrisome features (cyst ≥ 30 mm, main duct 5–9.9 mm, rapid growth, raised CA 19-9, pancreatitis) need EUS and MDT review. Otherwise follow size-based surveillance (Kyoto 2024 / European 2018).",
age: "Adults, especially > 60", specs: ["gi","surg","onc"],
keywords: ["pancreatic cyst","IPMN","intraductal papillary mucinous neoplasm","mucinous cystic neoplasm","serous cystadenoma","branch duct IPMN","main duct IPMN","worrisome features","high-risk stigmata","EUS FNA cyst","Kyoto guidelines 2024","European pancreatic cyst guideline"],
related: ["pancreatic-cancer","pancreatic-fluid-collections","pancreatitis-adult","chronic-pancreatitis-adult","igg4-related-disease","von-hippel-lindau","adrenal-incidentaloma","jaundice-adult-approach","tumour-markers"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">High-risk stigmata (jaundice, enhancing nodule ≥ 5 mm, MPD ≥ 10 mm, positive cytology) → resection;${r(1,2)} worrisome features → EUS/MDT;${r(1)} small stable BD-IPMN: surveillance may stop after 5 years.${r(1,3)}</p>
<div class="glance">
<div><h4>Found</h4><p>Incidentally.</p></div>
<div><h4>Image</h4><p>MRI/MRCP.</p></div>
<div><h4>Worry</h4><p>Mucinous types.</p></div>
<div><h4>HRS</h4><p>Resect.</p></div>
<div><h4>WF</h4><p>EUS ± FNA.</p></div>
<div><h4>Else</h4><p>Surveillance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Incidental pancreatic cysts on CT/ultrasound need MRI/MRCP (JDWNRH) and specialist review; EUS-FNA is usually by referral ${LB.loc()}. Consider fitness and patient wishes before committing elderly patients to long surveillance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most small cysts never become malignant; main-duct IPMN carries the highest cancer risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucin-producing epithelial neoplasia (KRAS/GNAS) progressing from low-grade to high-grade dysplasia and invasive carcinoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Kyoto vs European vs AGA thresholds and stopping surveillance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; abdominal pain, pancreatitis, jaundice, weight loss, new diabetes (concerning).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudocyst/WON (history of pancreatitis), serous cystadenoma, MCN, solid pseudopapillary neoplasm, cystic neuroendocrine tumour, cystic degeneration of adenocarcinoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI/MRCP (communication with duct, septations, nodules, duct size).</li><li>EUS ± FNA: cyst fluid CEA (&gt; 192 ng/mL mucinous), glucose, cytology, molecular.</li><li>CA 19-9, HbA1c.</li></ul>
` },

{ id: "staging", title: "Pancreatic cyst tool", html: `
<p>Enter size and tick features: the tool classifies and gives surveillance.</p>
<div class="calc" data-calc="pcncheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-risk stigmata in fit patient: surgical resection.${r(1,2)}</li><li>Worrisome features: EUS ± FNA, MDT discussion; shorter surveillance or surgery.${r(1)}</li><li>No WF/HRS: size-based MRI surveillance (Kyoto 2024).${r(1)}</li><li>Main-duct IPMN (MPD ≥ 10 mm) and MCN: resection usually advised.</li><li>Serous cystadenoma, confidently diagnosed and asymptomatic: no follow-up.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific medicines; pancreatic enzyme replacement after resection if insufficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/unfit: surveillance may be inappropriate.</li><li>Familial pancreatic cancer: specialist surveillance programmes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["15 mm BD-IPMN, age 70, no WF", "MRI at 6 months then 18-monthly"],["Main duct 12 mm with nodule", "Resection (fit patient)"],["Cyst after pancreatitis", "Likely pseudocyst — confirm"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malignant transformation, pancreatitis, post-resection diabetes/exocrine insufficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per size category; stop when unfit for surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental pancreatic cyst", [F.s("MRI/MRCP; HRS/WF?"), F.a, F.d("High-risk stigmata?"), F.b([["Yes", F.e("Resection")], ["WF", F.e("EUS ± FNA, MDT")]]), F.e("Neither → size-based surveillance")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surveilling frail patients indefinitely", "Harm without benefit", "Discuss goals"],["Ignoring new diabetes/jaundice", "Missed cancer", "Act on WF/HRS"],["CT only follow-up", "Radiation, less detail", "MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Malignant-potential cyst types?", "IPMN and mucinous cystic neoplasm.")}
${qa("Intern/MO", "Imaging of choice?", "MRI/MRCP.")}
${qa("Specialist", "Two high-risk stigmata?", "Enhancing nodule ≥ 5 mm; MPD ≥ 10 mm (also jaundice, positive cytology).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ohtsuka T, et al. Kyoto guidelines for IPMN 2024 (PubMed 38182527) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38182527/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Differential diagnosis and management of pancreatic cystic neoplasms (Dtsch Arztebl Int 2025) (via search summary). <a href="https://di.aerzteblatt.de/int/archive/article?id=247060" target="_blank" rel="noopener">Ärzteblatt</a></li>
<li id="ref-3">Pancreatic Club perspectives on surgical approach (Karger) (via search summary). <a href="https://karger.com/pjg/article/33/1/122/933663/Pancreatic-Club-Perspectives-on-Surgical-Approach" target="_blank" rel="noopener">Karger</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HRS/WF, surveillance intervals, European indications", "<span class='warn'>Search summary</span>", "Kyoto 2024/European 2018"],["Cyst CEA, serous/MCN handling", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pcncheck"]], "qc")}
` }
]
});
