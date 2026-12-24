/* Borderline ovarian tumours (BOT) — NEW (batch N-319, 22 Dec 2026). Related: ovarian-adult, ovarian-cancer, ovarian-torsion, hereditary-breast-ovarian-cancer, infertility-adult, premature-ovarian-insufficiency, pregnancy-unknown-location, tubo-ovarian-abscess, endometriosis-dysmenorrhoea, cervical-cancer-adult. Sources (search summaries): 2024 ESGO-ESHRE-ESGE guidelines for fertility-sparing treatment and follow-up in gynaecological cancers and BOTs (Lancet Oncol 2024; ESGO pocket guideline 2025 — preserve uterus and part of one ovary); 2019 ESMO-ESGO ovarian cancer consensus (Ledermann/Colombo, UCL repository — BOT with invasive implants vs LGSOC); BOT pathology review (micropapillary higher recurrence; microinvasion manage as BOT); ESGO Fertility Task Force 2011 (IJGC — conservative treatment no survival impact; acceptable with non-invasive implants); Bianchi et al. 2025 (Gynecol Oncol). Demographics, staging extent, appendicectomy, cystectomy vs oophorectomy, follow-up recalled, marked. Calculator: botcalc. */
registerPage({
id: "borderline-ovarian-tumours",
title: "Borderline ovarian tumours (BOT)",
subtitle: "Epithelial ovarian tumours of low malignant potential, mostly serous or mucinous, often in women under 40 (recalled). Prognosis is excellent (recalled). Recalled: usually found as an adnexal mass on ultrasound (papillary projections); CA-125 may be raised; diagnosis is histological. Management (via search summary; 2024 ESGO-ESHRE-ESGE): Fertility-sparing surgery keeps the uterus and part of at least one ovary; Conservative treatment does not seem to affect survival and can be considered even with non-invasive peritoneal implants; Micropapillary pattern raises recurrence risk; Microinvasion is managed as BOT; Invasive implants are grouped with low-grade serous carcinoma (classification differs between guidelines); Recalled: Staging: peritoneal washings, omentectomy, peritoneal biopsies; lymphadenectomy not needed; Appendicectomy for mucinous tumours; Cystectomy has a higher recurrence than oophorectomy but preserves fertility; Recurrence is usually borderline and treated surgically; Ultrasound follow-up of the remaining ovary; Completion surgery after childbearing is debated;",
age: "Women (often 20–40)", specs: ["obg","onc"],
keywords: ["borderline ovarian tumour","low malignant potential ovarian","serous borderline micropapillary","mucinous borderline appendicectomy","fertility-sparing surgery ovary","cystectomy vs oophorectomy recurrence","peritoneal implants invasive","ovarian mass young woman papillary projections","CA-125 adnexal mass","ESGO ESHRE fertility sparing","low-grade serous carcinoma progression","ultrasound follow-up remaining ovary"],
related: ["ovarian-adult","ovarian-cancer","ovarian-torsion","hereditary-breast-ovarian-cancer","infertility-adult","premature-ovarian-insufficiency","pregnancy-unknown-location","tubo-ovarian-abscess","endometriosis-dysmenorrhoea","cervical-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A complex ovarian cyst with papillary projections in a young woman may be a borderline ovarian tumour — refer to gynaecological oncology, perform fertility-sparing surgery (cystectomy or unilateral salpingo-oophorectomy with peritoneal staging; appendicectomy if mucinous) when fertility is wanted, recognise micropapillary pattern and invasive implants as higher risk, and follow the remaining ovary with ultrasound.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young women.</p></div>
<div><h4>US</h4><p>Papillary projections.</p></div>
<div><h4>Surgery</h4><p>Fertility-sparing.</p></div>
<div><h4>Mucinous</h4><p>Appendicectomy.</p></div>
<div><h4>Higher risk</h4><p>Micropapillary.</p></div>
<div><h4>Prognosis</h4><p>Excellent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ovarian masses are assessed by ultrasound and CA-125; gynaecological oncology surgery at JDWNRH — discuss fertility wishes before surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>10–20% of epithelial ovarian tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>KRAS/BRAF-driven epithelial proliferation without destructive invasion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Invasive implants classification; completion surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Incidental mass, pain, bloating, torsion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Benign cystadenoma, endometrioma, invasive cancer, dermoid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Expert US (IOTA/O-RADS), MRI, CA-125, CEA/CA19-9 if mucinous.</li></ul>
` },

{ id: "staging", title: "BOT tool", html: `
<p>Enter details: the tool suggests surgery and follow-up.</p>
<div class="calc" data-calc="botcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; fertility-sparing where wanted.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No routine chemotherapy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: surgery usually deferred to second trimester if stable.</li><li>Postmenopausal: hysterectomy + BSO + staging.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BOT found after cystectomy", "Review; staging if incomplete"],["Recurrence in remaining ovary", "Repeat conservative surgery"],["Invasive implants", "Manage as LGSOC — MDT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, rare progression to LGSOC, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>US + exam 6-monthly for 2 years, then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Complex ovarian mass, young woman", [F.s("Expert US/MRI; CA-125"), F.a, F.d("Fertility wanted?"), F.b([["Yes", F.e("Fertility-sparing + staging")], ["No", F.e("Hysterectomy + BSO + staging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Radical surgery in young", "Lost fertility", "Fertility-sparing"],["No appendicectomy (mucinous)", "Missed primary", "Do it"],["No follow-up", "Missed recurrence", "Scheduled US"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prognosis?", "Excellent.")}
${qa("Intern/MO", "Mucinous extra step?", "Appendicectomy.")}
${qa("Specialist", "High-risk pattern?", "Micropapillary.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESGO fertility-sparing pocket guidelines (via search summary). <a href="https://www.esgo.org/media/2025/05/Pocket-Guidelines_Fertility-sparing-in-gynae-cancers.pdf" target="_blank" rel="noopener">ESGO</a></li>
<li id="ref-2">ESMO-ESGO ovarian cancer consensus (via search summary). <a href="https://discovery.ucl.ac.uk/id/eprint/10081177/1/Ledermann_AAM_ESMO-ESGO-Ovarian-Cancer-Consensus_IJGC.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-3">ESGO Fertility Task Force 2011 (via search summary). <a href="https://ijgc.bmj.com/content/21/5/951.full.pdf" target="_blank" rel="noopener">IJGC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fertility sparing, risk", "<span class='warn'>Search summary</span>", "ESGO"],["Staging, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "botcalc"]], "qc")}
` }
]
});
