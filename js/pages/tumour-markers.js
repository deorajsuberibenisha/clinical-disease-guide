/* Tumour markers: when to use and how to interpret — NEW (batch N-159, 22 Dec 2026). Related: cancer-screening-adult, cancer-warning-adult, colorectal-cancer-adult, ovarian-adult, pancreatic-cancer, hcc-adult, testicular-cancer, prostate-cancer-adult, biliary-tract-cancer, cancer-survivorship. Sources (search summaries): AAFP serum tumor markers 2003: apart from PSA, markers lack sensitivity/specificity for screening; CA-125 useful for postmenopausal pelvic mass, monitoring and recurrence of ovarian cancer; AFP and beta-hCG essential in non-seminomatous germ cell tumours. HSE Ireland lab testing for tumour markers: CEA not for screening, main use monitoring advanced colorectal cancer; CA 19-9 for pancreatic differential diagnosis and monitoring, raised in pancreatitis, cirrhosis, IBD; AFP slightly raised in smokers. Review (PMC9990734/CCLM 2022): false-positive causes, serial measurement, preanalytical errors. Specific benign causes and half-lives recalled, marked. Calculator: tmcheck. */
registerPage({
id: "tumour-markers",
title: "Tumour markers: when to use and how to interpret",
subtitle: "Serum tumour markers such as CEA, CA-125, CA 19-9, AFP, beta-hCG and PSA help with diagnosis in selected settings and, above all, with monitoring a known cancer. Apart from PSA they are not screening tests. Many benign conditions raise them, so a single raised value needs context and a repeat, not panic.",
age: "Adults", specs: ["onc","medicine"],
keywords: ["tumour markers","tumor markers","CEA","CA-125","CA 19-9","AFP","alpha-fetoprotein","beta-hCG","PSA","cancer blood test","raised CA125"],
related: ["cancer-warning-adult","colorectal-cancer-adult","ovarian-adult","pancreatic-cancer","hcc-adult","testicular-cancer","prostate-cancer-adult","biliary-tract-cancer","cancer-survivorship"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Except PSA, tumour markers are not screening tests;${r(1)} their main use is monitoring known cancer.${r(1,2)} False positives are common — repeat and trend.${r(3)}</p>
<div class="glance">
<div><h4>CEA</h4><p>Colorectal follow-up.</p></div>
<div><h4>CA-125</h4><p>Ovarian, pelvic mass.</p></div>
<div><h4>CA 19-9</h4><p>Pancreas, biliary.</p></div>
<div><h4>AFP</h4><p>Liver, germ cell.</p></div>
<div><h4>β-hCG</h4><p>Germ cell, GTD.</p></div>
<div><h4>PSA</h4><p>Prostate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CEA, CA-125, AFP, β-hCG and PSA are done at JDWNRH; other districts send samples ${LB.loc()}. Ordering 'tumour marker panels' for vague symptoms creates anxiety and unnecessary referral — order only with a clear question ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Uses", html: `
${tbl(["Marker", "Main use", "Benign causes of rise"], [["CEA", "Monitoring colorectal cancer after surgery/during therapy", "Smoking, IBD, cirrhosis, pancreatitis, renal failure"],["CA-125", "Postmenopausal pelvic mass (RMI), ovarian cancer monitoring", "Menstruation, endometriosis, pregnancy, ascites, pleural/peritoneal inflammation, liver disease"],["CA 19-9", "Pancreatic/biliary differential and monitoring", "Cholangitis, biliary obstruction, pancreatitis, cirrhosis, IBD"],["AFP", "HCC surveillance in cirrhosis (with ultrasound), germ cell tumours", "Hepatitis, cirrhosis, pregnancy, smoking (slight)"],["β-hCG", "Germ cell tumours, gestational trophoblastic disease", "Pregnancy, marijuana, hypogonadism (low level)"],["PSA", "Prostate cancer detection (shared decision) and monitoring", "BPH, prostatitis, UTI, retention, catheter, ejaculation"]])}
<p>Uses per AAFP/HSE;${r(1,2)} benign causes ${LB.exp("COMPILED")}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Markers are proteins made by tumour and normal tissue; levels reflect tumour burden, production and clearance (liver, kidney).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PSA screening benefit is debated;${r(3)} CA-125 screening of average-risk women is not recommended.${r(3)}</p>
` },

{ id: "presentation", title: "When to order", html: `
<ul><li>A specific question: known cancer (baseline before treatment, monitoring), defined high-risk groups (HCC surveillance), testicular mass, postmenopausal pelvic mass.</li><li>Not for 'cancer screening' in well people or unexplained weight loss panels.</li></ul>
` },

{ id: "ddx", title: "Interpreting a raised value", html: `
<ul><li>Check for benign causes and timing (e.g. PSA after UTI, CA-125 during menses).</li><li>Repeat in 4–6 weeks; trend matters more than a single value.${r(3)}</li><li>Image the relevant organ when clinically indicated.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pelvic mass: ultrasound + CA-125 → RMI.</li><li>Testicular mass: ultrasound, AFP, β-hCG, LDH before orchidectomy.</li><li>Raised AFP in cirrhosis: multiphase CT/MRI.</li></ul>
` },

{ id: "staging", title: "Marker check tool", html: `
<p>Choose the marker and context: the tool gives whether testing is appropriate and benign causes to exclude.</p>
<div class="calc" data-calc="tmcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Discuss the purpose before testing; explain false positives.</li><li>Rising marker after curative treatment: image for recurrence; specialist review.</li><li>Do not treat a marker without a diagnosis.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Finasteride/dutasteride halve PSA — double the value when interpreting ${LB.exp()}; ${dr("finasteride")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: AFP, β-hCG, CA-125 physiologically high.</li><li>Kidney failure: CEA and others accumulate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CA-125 of 60 in premenopausal woman with pain", "Endometriosis/menses likely; ultrasound, repeat"],["CEA 8 in smoker, no symptoms", "Do not chase without indication; stop smoking"],["Rising AFP + β-hCG, testicular lump", "Urgent urology"]])}
` },

{ id: "complications", title: "Harms", html: `
<p>Anxiety, invasive tests after false positives, false reassurance from normal values (many cancers do not secrete markers).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitoring intervals follow cancer-specific guidance (e.g. CEA every 3–6 months for 3 years after colorectal resection) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Considering a tumour marker", [F.d("Specific indication?"), F.b([["Yes", F.s("Order; exclude benign causes")], ["No", F.e("Do not order — investigate symptoms directly")]]), F.a, F.e("Raised: repeat, trend, image if indicated")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Marker panel for vague symptoms", "False positives, anxiety", "Order to answer a question"],["Normal marker excludes cancer", "Missed cancer", "Investigate symptoms"],["PSA during UTI", "False high", "Wait 6 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which marker has a screening role?", "PSA (shared decision).")}
${qa("Intern/MO", "Main use of CEA?", "Monitoring colorectal cancer after treatment.")}
${qa("Specialist", "Markers for non-seminomatous germ cell tumour?", "AFP, β-hCG, LDH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Serum tumor markers. Am Fam Physician 2003 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2003/0915/p1075.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">HSE Ireland. Laboratory testing for tumour markers (via search summary). <a href="https://hse.ie/eng/about/who/cspd/lsr/resources/lab-testing-for-tumour-markers1.pdf" target="_blank" rel="noopener">HSE</a></li>
<li id="ref-3">Tumour markers false positives review (PMC9990734) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/9990734/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Patient.info. Tumour markers (via search summary). <a href="https://patient.info/doctor/tumour-markers" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Uses, screening", "<span class='warn'>Search summary</span>", "AAFP/HSE"],["Benign causes, intervals", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tmcheck"]], "qc")}
` }
]
});
