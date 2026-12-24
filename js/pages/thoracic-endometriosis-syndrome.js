/* Thoracic endometriosis syndrome (catamenial pneumothorax) — NEW (batch N-320, 22 Dec 2026). Related: pneumothorax-adult, endometriosis-dysmenorrhoea, haemoptysis-adult, pleural-effusion-adult, chronic-pelvic-pain-female, infertility-adult, lymphangioleiomyomatosis, chest-pain-adult-approach, abdominal-pain-pregnancy, menopause-adult. Sources (search summaries): Thoracic endometriosis syndrome review (JSLS 2019; PubMed 31427853 — four forms; medical management first-line; postoperative hormonal suppression); Curr Pulmonol Rep 2021 (s13665-021-00269-z — CP ~80%; MRI for isolated catamenial chest pain; VATS); Frontiers Surg 2023 VATS series (VATS diagnostic and therapeutic; diaphragmatic fenestrations; medical ovarian rest mandatory postoperatively); 2024 JCM review (PMC11678721 — conservative first; surgery for refractory; marker of severe endometriosis). Demographics, timing, right side, specific agents, techniques recalled, marked. Calculator: tescalc. */
registerPage({
id: "thoracic-endometriosis-syndrome",
title: "Thoracic endometriosis syndrome (catamenial pneumothorax)",
subtitle: "Endometrial tissue in the pleura, lung or diaphragm (via search summary). Four forms: catamenial pneumothorax (about 80%), haemothorax, haemoptysis, and lung nodules. A marker of severe endometriosis. Recalled: recurrent, mostly right-sided pneumothorax within 72 hours of menses onset in a woman in her 30s; often has pelvic endometriosis. Diagnosis (via search summary): careful history and imaging; chest MRI for isolated catamenial chest pain; VATS shows implants and diaphragmatic fenestrations. Management (via search summary): medical hormonal therapy first-line; surgery for refractory cases, and VATS also treats; postoperative ovarian suppression is mandatory and continued. Recalled: VATS with resection of diaphragmatic lesions or mesh repair and pleurodesis; GnRH analogue or dienogest after surgery; first pneumothorax managed conventionally.",
age: "Women (30s–40s)", specs: ["resp","obg","surg"],
keywords: ["thoracic endometriosis","catamenial pneumothorax","recurrent right pneumothorax menstruation","catamenial haemoptysis","catamenial haemothorax","diaphragmatic fenestrations","VATS endometriosis","GnRH analogue after surgery","chest pain with periods","pleural endometriosis","dienogest","pleurodesis diaphragm repair"],
related: ["pneumothorax-adult","endometriosis-dysmenorrhoea","haemoptysis-adult","pleural-effusion-adult","chronic-pelvic-pain-female","infertility-adult","lymphangioleiomyomatosis","chest-pain-adult-approach","abdominal-pain-pregnancy","menopause-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent pneumothorax (usually right-sided) or haemoptysis around the time of menstruation in a woman in her 30s suggests thoracic endometriosis — manage the acute pneumothorax normally, then arrange VATS to look for diaphragmatic and pleural implants (resect/repair with pleurodesis), and continue hormonal ovarian suppression afterwards; involve gynaecology for pelvic endometriosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Timing</h4><p>With menses.</p></div>
<div><h4>Side</h4><p>Right.</p></div>
<div><h4>Commonest</h4><p>Pneumothorax.</p></div>
<div><h4>Diagnosis</h4><p>VATS.</p></div>
<div><h4>Surgery</h4><p>Diaphragm repair.</p></div>
<div><h4>After</h4><p>Hormonal suppression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, recurrent pneumothorax is managed with chest drains at regional hospitals; VATS requires JDWNRH or referral — ask every woman with pneumothorax about timing with periods ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed cause of recurrent pneumothorax in women ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Retrograde menstruation through diaphragmatic defects; lymphatic/haematogenous spread.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medical vs surgical first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pleuritic chest pain, dyspnoea, shoulder-tip pain, haemoptysis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary spontaneous pneumothorax, LAM, PE, infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR/CT timed with menses, chest MRI, VATS + histology, pelvic US/MRI.</li></ul>
` },

{ id: "staging", title: "TES tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="tescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>VATS + hormonal suppression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>GnRH analogue + add-back; dienogest/progestogen; combined pill continuous.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Fertility wishes: balance suppression with planning.</li><li>Pregnancy: usually quiescent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third right pneumothorax, all with menses", "VATS + suppression"],["Cyclic haemoptysis", "CT; hormonal therapy"],["Recurrence after VATS", "Check adherence to suppression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, haemothorax, tension pneumothorax.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Respiratory + gynaecology; long-term hormonal therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pneumothorax with menses", [F.s("Treat acutely; history"), F.a, F.d("Recurrent/catamenial?"), F.b([["Yes", F.e("VATS + ovarian suppression")], ["No", F.e("Standard pneumothorax care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about menses", "Missed diagnosis", "Ask"],["Surgery without hormones", "Recurrence", "Continue suppression"],["Ignoring diaphragm", "Recurrence", "Inspect"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest form?", "Catamenial pneumothorax.")}
${qa("Intern/MO", "Usual side?", "Right.")}
${qa("Specialist", "After VATS?", "Hormonal suppression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thoracic endometriosis syndrome review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31427853/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">TES comprehensive review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11678721/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">VATS in TES (via search summary). <a href="https://www.frontiersin.org/journals/surgery/articles/10.3389/fsurg.2023.1156465/full" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Forms, VATS, suppression", "<span class='warn'>Search summary</span>", "Reviews"],["Timing, agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tescalc"]], "qc")}
` }
]
});
