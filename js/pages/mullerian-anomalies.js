/* Müllerian (congenital uterine and vaginal) anomalies — NEW (batch N-318, 22 Dec 2026). Related: amenorrhoea-approach, recurrent-miscarriage, infertility-adult, chronic-pelvic-pain-female, pretermlabour-preg, sex-chromosome-disorders, differences-sex-development, antenatal-hydronephrosis, puberty-disorders, endometriosis-dysmenorrhoea. Sources (search summaries): ASRM Müllerian Anomalies Classification 2021 (Pfeifer SM et al., Fertil Steril 2021; PubMed 34756327; ASRM — replaces AFS 1988; adds cervical/vaginal; overlap acknowledged; 3D-US measurement criteria for septate/bicornuate); Insights Imaging 2024 review comparing ASRM vs ESHRE/ESGE (s13244-024-01879-2 — ESHRE overdiagnoses septate; arcuate redefined). Types, presentations, renal imaging, septum resection, MRKH dilation recalled, marked. Calculator: mullcalc. */
registerPage({
id: "mullerian-anomalies",
title: "Müllerian (congenital uterine and vaginal) anomalies",
subtitle: "Developmental anomalies of the uterus, cervix and vagina, classified by ASRM 2021 (via search summary). That classification updates the 1988 AFS system and adds cervical and vaginal anomalies. Septate and bicornuate uterus are distinguished by 3D ultrasound measurement criteria, and ESHRE/ESGE 2013 tends to overdiagnose septate uterus. Types (recalled): MRKH: uterovaginal agenesis with normal ovaries and 46,XX; Unicornuate, didelphys, bicornuate, septate, arcuate; Obstructive: transverse vaginal septum, obstructed hemivagina with ipsilateral renal agenesis (OHVIRA); Imperforate hymen; Recalled: Presentations: primary amenorrhoea, cyclic pain with haematocolpos, recurrent miscarriage, preterm birth, malpresentation; Always image the kidneys (associated renal anomalies); Septate uterus: hysteroscopic resection is considered after recurrent loss (evidence debated); MRKH: vaginal dilation is first-line before surgery, plus psychological support; uterus transplantation and surrogacy are options;",
age: "Adolescents and women", specs: ["obg","paeds"],
keywords: ["mullerian anomalies","congenital uterine anomaly","MRKH uterovaginal agenesis","primary amenorrhoea normal secondary sex characteristics","septate uterus hysteroscopic resection","bicornuate uterus 3D ultrasound","uterus didelphys","OHVIRA obstructed hemivagina renal agenesis","transverse vaginal septum haematocolpos","imperforate hymen","vaginal dilator therapy","ASRM 2021 classification"],
related: ["amenorrhoea-approach","recurrent-miscarriage","infertility-adult","chronic-pelvic-pain-female","pretermlabour-preg","sex-chromosome-disorders","differences-sex-development","antenatal-hydronephrosis","puberty-disorders","endometriosis-dysmenorrhoea"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Primary amenorrhoea with normal breasts and hair, cyclic pelvic pain without menses, or recurrent miscarriage/malpresentation should prompt a search for a Müllerian anomaly — use pelvic ultrasound (3D) or MRI, always image the kidneys, relieve obstruction (imperforate hymen, transverse septum, OHVIRA) promptly, offer vaginal dilators first for MRKH with psychological support, and consider hysteroscopic septum resection selectively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Amenorrhoea, normal puberty.</p></div>
<div><h4>Pain</h4><p>Obstruction.</p></div>
<div><h4>Imaging</h4><p>3D US/MRI.</p></div>
<div><h4>Always</h4><p>Kidneys.</p></div>
<div><h4>MRKH</h4><p>Dilators first.</p></div>
<div><h4>Septum</h4><p>Selective resection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pelvic ultrasound is widely available; MRI and specialised reconstructive surgery are at JDWNRH or abroad; sensitive counselling for MRKH is essential ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in about 5% of women (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of Müllerian duct formation, fusion or septal resorption.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ASRM vs ESHRE definitions of septate uterus.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Amenorrhoea, cyclic pain, mass, dyspareunia, pregnancy loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Androgen insensitivity, Turner, hypothalamic amenorrhoea, endometriosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Exam, karyotype if no uterus, hormones, 3D US, MRI, renal US.</li></ul>
` },

{ id: "staging", title: "Müllerian tool", html: `
<p>Enter findings: the tool suggests a pathway.</p>
<div class="calc" data-calc="mullcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Relieve obstruction; fertility-focused care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; menstrual suppression for obstructed horns pending surgery.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: avoid hymenotomy errors — confirm diagnosis.</li><li>Pregnancy: cervical length surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["16-year-old, no periods, normal breasts", "US: uterus? karyotype"],["Monthly pain, bulging blue hymen", "Imperforate hymen — hymenotomy"],["Two miscarriages, septate uterus", "Consider resection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endometriosis, infertility, pregnancy loss, preterm birth.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Gynaecology; renal follow-up if anomaly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Primary amenorrhoea, normal puberty", [F.s("Pelvic US"), F.a, F.d("Uterus present?"), F.b([["No", F.e("Karyotype: MRKH vs AIS")], ["Yes", F.e("Look for outflow obstruction")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No renal imaging", "Missed agenesis", "Always US kidneys"],["Surgery first in MRKH", "Unnecessary", "Dilators first"],["Missing OHVIRA", "Endometriosis", "MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MRKH karyotype?", "46,XX.")}
${qa("Intern/MO", "Associated organ to image?", "Kidneys.")}
${qa("Specialist", "First-line in MRKH?", "Vaginal dilation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASRM Müllerian anomalies classification 2021 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34756327/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ASRM MAC2021 (via search summary). <a href="https://asrm.org/practice-guidance/practice-committee-documents/asrm-mullerian-anomalies-classication-2021" target="_blank" rel="noopener">ASRM</a></li>
<li id="ref-3">ASRM vs ESHRE classification review (via search summary). <a href="https://link.springer.com/article/10.1186/s13244-024-01879-2" target="_blank" rel="noopener">Insights Imaging</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification", "<span class='warn'>Search summary</span>", "ASRM 2021"],["Management, MRKH", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mullcalc"]], "qc")}
` }
]
});
