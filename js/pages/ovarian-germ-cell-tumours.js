/* Malignant ovarian germ cell tumours (dysgerminoma, yolk sac, immature teratoma) — NEW (batch N-320, 22 Dec 2026). Related: ovarian-adult, ovarian-torsion, ovarian-cancer, tumour-markers, differences-sex-development, testicular-cancer, febrile-neutropenia, chemo-symptoms, childhood-solid-tumours, sex-cord-stromal-tumours. Sources (search summaries): Sessa C, Calaminus G et al. ESGO–SIOPE guidelines for AYAs with non-epithelial ovarian cancers (Lancet Oncol 2020; PubMed 32615119 — fertility sparing; reduce toxicity); ESMO 2012 non-epithelial ovarian cancer (Colombo, Ann Oncol — surveillance stage I normal markers); ESO lecture (FSS even advanced; BEP 3–4 cycles, bleomycin limited; optimal cycles not established); BEP toxicity cohort (PMC6522056); reproductive outcomes review (PMC7761340 — menstrual function 85–95%). Markers, presentation, karyotype/gonadectomy, late effects recalled, marked. Calculator: ogctcalc. */
registerPage({
id: "ovarian-germ-cell-tumours",
title: "Malignant ovarian germ cell tumours (dysgerminoma, yolk sac, immature teratoma)",
subtitle: "Non-epithelial ovarian cancers of girls and young women (via search summary; ESGO-SIOPE 2020). Dysgerminoma is the commonest malignant subtype. Recalled: Presentation: rapidly enlarging abdominal mass or pain, sometimes torsion; Markers: AFP (yolk sac), hCG (choriocarcinoma, some dysgerminoma), LDH (dysgerminoma); Mature teratoma (dermoid) is benign and separate; Management (via search summary): Fertility-sparing surgery (unilateral salpingo-oophorectomy, preserving the uterus and contralateral ovary), even in advanced disease if one ovary can be kept; Active surveillance for properly staged stage IA–IB with normal postoperative markers; BEP chemotherapy otherwise: 3 cycles for resected disease, 4 for advanced, with bleomycin limited because of lung toxicity. BEP is toxic, so de-escalation is favoured in the young; Menstrual function is preserved in over 85–95%; Recalled: excellent cure rates; karyotype if dysgerminoma in a young girl (DSD with Y chromosome: gonadectomy); long-term late-effects follow-up.",
age: "Girls and women (10–30)", specs: ["obg","onc","paeds"],
keywords: ["ovarian germ cell tumour","dysgerminoma","yolk sac tumour AFP","immature teratoma","adolescent ovarian mass","hCG LDH tumour markers ovary","fertility-sparing salpingo-oophorectomy","BEP chemotherapy bleomycin","active surveillance stage I","ESGO SIOPE non-epithelial","gonadal dysgenesis Y chromosome","late effects chemotherapy young"],
related: ["ovarian-adult","ovarian-torsion","ovarian-cancer","tumour-markers","differences-sex-development","testicular-cancer","febrile-neutropenia","chemo-symptoms","childhood-solid-tumours","sex-cord-stromal-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rapidly growing pelvic mass in a girl or young woman — check AFP, hCG and LDH — may be a malignant germ cell tumour: refer to gynae-oncology/paediatric oncology for fertility-sparing surgery with staging, observe properly staged stage IA–IB tumours with normal markers, give BEP chemotherapy for higher stages (limit bleomycin), and follow markers and late effects; cure rates are excellent.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Adolescents.</p></div>
<div><h4>Markers</h4><p>AFP, hCG, LDH.</p></div>
<div><h4>Surgery</h4><p>Fertility-sparing.</p></div>
<div><h4>Stage IA</h4><p>Surveillance.</p></div>
<div><h4>Chemo</h4><p>BEP.</p></div>
<div><h4>Outcome</h4><p>Curable.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, AFP and hCG are available at JDWNRH; surgery is possible there, but chemotherapy for young patients may involve referral — preserve fertility ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~70% of ovarian tumours in under-20s are germ cell (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Malignant transformation of primordial germ cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance vs chemo for stage I non-dysgerminoma.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mass, pain, distension, precocious puberty (hCG), torsion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dermoid, sex cord tumour, ovarian cyst, ectopic pregnancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, MRI, CT staging, AFP, hCG, LDH, CA-125, karyotype if dysgerminoma in a child.</li></ul>
` },

{ id: "staging", title: "Germ cell tool", html: `
<p>Enter markers: the tool suggests type and plan.</p>
<div class="calc" data-calc="ogctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; BEP selectively.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>BEP (bleomycin, etoposide, cisplatin — specialist); antiemetics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: hCG unreliable; surgery 2nd trimester.</li><li>DSD with Y: bilateral gonadectomy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old, AFP 5000", "Yolk sac tumour — oncology"],["Stage IA dysgerminoma, normal markers", "Surveillance"],["Bleomycin lung toxicity", "Omit bleomycin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, chemo toxicity (lung, ototoxicity, infertility rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Markers and imaging per schedule; late effects.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent pelvic mass", [F.s("US + AFP/hCG/LDH"), F.a, F.d("Malignant GCT?"), F.b([["Yes", F.e("Fertility-sparing surgery ± BEP")], ["No", F.e("Benign pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Bilateral oophorectomy", "Lost fertility", "Spare ovary"],["No markers pre-op", "Lost baseline", "Check first"],["Full bleomycin courses", "Lung toxicity", "Limit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest malignant type?", "Dysgerminoma.")}
${qa("Intern/MO", "Yolk sac marker?", "AFP.")}
${qa("Specialist", "Chemo regimen?", "BEP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESGO–SIOPE non-epithelial ovarian cancer guidelines (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32615119/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MOGCT BEP toxicity cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6522056/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Reproductive outcomes after FSS (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7761340/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, surveillance, BEP", "<span class='warn'>Search summary</span>", "ESGO-SIOPE"],["Markers, karyotype", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ogctcalc"]], "qc")}
` }
]
});
