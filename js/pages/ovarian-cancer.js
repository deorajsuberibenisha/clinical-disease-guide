/* Ovarian cancer (epithelial) — NEW (batch N-213, 22 Dec 2026). Related: ovarian-adult, hereditary-breast-ovarian-cancer, malignant-ascites, malignant-bowel-obstruction, endometrial-cancer, colorectal-cancer-adult, endometriosis-dysmenorrhoea, cancer-survivorship, palliative-care, premature-ovarian-insufficiency. Sources (search summaries): NICE CG122 Ovarian cancer: recognition and initial management (guidance chapter; resources PDF; full guideline consultation; research recommendations; DG31 overview; GID-NG10443 draft evidence review January 2026): CA125 ≥ 35 IU/ml → abdominal and pelvic ultrasound (older primary-care text); RMI I ≥ 250 → specialist MDT; under 40s AFP and beta-hCG; MRI not routine; page last reviewed 15 April 2026 — primary care detection section 1.1 removed following NG12 suspected cancer update with new age and CA125 thresholds; early-stage disease often normal CA125; raised CA125 not always cancer. Epidemiology, histology, risk factors, staging, surgery, chemotherapy, BRCA/HRD testing, PARP maintenance recalled, marked. Calculator: ovcacalc. */
registerPage({
id: "ovarian-cancer",
title: "Ovarian cancer (epithelial)",
subtitle: "Ovarian cancer is the most lethal gynaecological cancer, because most women present with advanced (stage III–IV) disease. Epithelial cancers make up about 90%, with high-grade serous cancer (often arising from the fallopian tube) the commonest. The rest are germ cell tumours (young women; AFP, hCG, LDH) and sex cord-stromal tumours. Risk factors: age, BRCA1/2 or Lynch syndrome, family history, nulliparity, endometriosis (clear cell and endometrioid types) and HRT; the oral contraceptive pill, pregnancy, breastfeeding and salpingectomy are protective. Symptoms are vague and persistent: bloating, early satiety, pelvic or abdominal pain, urinary frequency, change in bowel habit and ascites. Assessment (NICE CG122): measure CA125 in women with persistent symptoms; if raised, arrange pelvic and abdominal ultrasound. Calculate the Risk of Malignancy Index (RMI = U × M × CA125); a score of 250 or more means referral to a gynaecological oncology MDT. Do CT chest, abdomen and pelvis for staging, and in women under 40 check AFP and hCG for germ cell tumours. The NICE primary care thresholds were updated in 2026 (see NG12). Note that early-stage cancers often have normal CA125, and CA125 also rises in benign conditions. Treatment: cytoreductive surgery aiming for no residual disease (primary, or interval after neoadjuvant chemotherapy), then carboplatin with paclitaxel. Offer germline and tumour BRCA/HRD testing to all women with epithelial ovarian cancer. Maintenance treatment: PARP inhibitors (olaparib, niraparib) for BRCA-mutated or HRD-positive disease, with or without bevacizumab. Recurrence is common and is grouped by platinum sensitivity. Palliative issues are malignant ascites and bowel obstruction. Offer cascade genetic testing to relatives.",
age: "Adult women", specs: ["onc","obg"],
keywords: ["ovarian cancer","epithelial ovarian cancer","high-grade serous carcinoma","CA125","risk of malignancy index","RMI","pelvic mass","BRCA ovarian cancer","PARP inhibitor","cytoreductive surgery","carboplatin paclitaxel","germ cell tumour ovary"],
related: ["ovarian-adult","hereditary-breast-ovarian-cancer","endometrial-cancer","colorectal-cancer-adult","endometriosis-dysmenorrhoea","cancer-survivorship","palliative-care","premature-ovarian-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">RMI ≥ 250 → gynae-oncology MDT; under 40 check AFP and hCG; primary-care CA125 recommendations moved to NG12 (2026 update); CA125 often normal in early disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>High-grade serous.</p></div>
<div><h4>Symptoms</h4><p>Bloating, satiety.</p></div>
<div><h4>Tests</h4><p>CA125, USS.</p></div>
<div><h4>Refer</h4><p>RMI ≥ 250.</p></div>
<div><h4>Treat</h4><p>Surgery + chemo.</p></div>
<div><h4>Test</h4><p>BRCA/HRD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Women with persistent bloating should have CA125 and ultrasound; gynaecological oncology surgery and chemotherapy are centralised at JDWNRH, with some referrals abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Five-year survival is high in stage I but low in stage IV ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Many high-grade serous cancers arise from tubal STIC lesions; TP53 mutation universal; HRD in about half.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Primary-care CA125 thresholds (NICE 2026 update).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent bloating, early satiety, pelvic pain, urinary symptoms, ascites, pleural effusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Benign ovarian cysts, endometriosis, IBS, GI cancers, tubo-ovarian abscess.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CA125, ultrasound, RMI.${r(1)}</li><li>CT staging; AFP/hCG/LDH if &lt; 40; histology (biopsy or surgery).</li></ul>
` },

{ id: "staging", title: "Ovarian cancer tool", html: `
<p>Enter values: the tool calculates RMI and suggests pathway.</p>
<div class="calc" data-calc="ovcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT; cytoreductive surgery to no residual disease.</li><li>Carboplatin + paclitaxel (adjuvant or neoadjuvant).</li><li>BRCA/HRD testing; PARP inhibitor maintenance ± bevacizumab.</li><li>Palliative care for ascites and obstruction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Carboplatin, paclitaxel, olaparib, niraparib, bevacizumab (plain text); ${dr("ondansetron")}; ${dr("dexamethasone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young women: germ cell tumours — fertility-sparing surgery, BEP.</li><li>BRCA carriers: risk-reducing salpingo-oophorectomy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Postmenopausal, complex mass, CA125 400", "RMI high — gynae-onc MDT"],["Woman 25, solid mass", "AFP, hCG, LDH"],["Recurrent ascites", "Drainage, indwelling catheter"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel obstruction, ascites, pleural effusion, VTE, chemotherapy toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review ± CA125; survivorship and genetics.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent bloating / pelvic mass", [F.s("CA125 + ultrasound"), F.a, F.d("RMI ≥ 250?"), F.b([["Yes", F.e("Gynae-onc MDT, CT")], ["No", F.e("Gynaecology review/surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled IBS in older woman", "Delayed diagnosis", "CA125 if persistent"],["Normal CA125 reassures", "Early cancers missed", "Image"],["No BRCA testing", "Missed PARP and family risk", "Test all"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest histology?", "High-grade serous.")}
${qa("Intern/MO", "RMI referral threshold?", "≥ 250.")}
${qa("Specialist", "Maintenance for BRCA-mutated?", "PARP inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG122. Ovarian cancer: recognition and initial management (via search summary). <a href="https://www.nice.org.uk/guidance/cg122/chapter/1-Guidance" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE DG31 overview (CA125 limitations) (via search summary). <a href="https://nice.org.uk/guidance/dg31/documents/overview" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CA125/US, RMI 250, AFP/hCG &lt; 40, 2026 NG12 change", "<span class='warn'>Search summary</span>", "NICE CG122"],["Histology, surgery, chemo, PARP", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ovcacalc"]], "qc")}
` }
]
});
