/* Ovarian sex cord-stromal tumours (granulosa cell, Sertoli-Leydig) — NEW (batch N-320, 22 Dec 2026). Related: ovarian-adult, ovarian-cancer, postmenopausal-bleeding, endometrial-hyperplasia, puberty-disorders, hirsutism, tumour-markers, ovarian-germ-cell-tumours, genetic-counselling, malignant-pleural-effusion. Sources (search summaries): Granulosa cell tumour reviews (PubMed 34027996; J Cancer Sci Clin Ther — FOXL2 97%; inhibin/oestradiol follow-up; hormone receptor rationale); BC Cancer non-epithelial ovarian management (debulking most effective for recurrence; residual worse prognosis); recurrence series (Sci Rep 2024 — surgery best control); J Ovarian Res 2025 (208 patients; median recurrence 4.2 y, range to 32 y); NCCN options (taxane ± carboplatin, anti-VEGF, hormonal); Cochrane CD006912 (limited evidence). Oestrogen effects, SLCT/DICER1, fertility sparing, Meigs recalled, marked. Calculator: scstcalc. */
registerPage({
id: "sex-cord-stromal-tumours",
title: "Ovarian sex cord-stromal tumours (granulosa cell, Sertoli-Leydig)",
subtitle: "Hormonally active non-epithelial ovarian tumours (via search summary). Granulosa cell tumour (GCT): FOXL2 mutation in 97% (via search summary); Recalled: oestrogen excess causes postmenopausal bleeding, endometrial hyperplasia or cancer, and precocious puberty in the juvenile type; Up to 25% recur, often late (median 4.2 years, up to 32 years), so prolonged follow-up with inhibin and oestradiol is needed (via search summary); Recurrence: debulking surgery is the most effective treatment; taxane/carboplatin, hormonal and anti-VEGF options (via search summary); Sertoli-Leydig tumours (recalled): androgen excess (virilisation) in young women; DICER1 syndrome association, so offer genetic testing. Recalled: surgery (fertility-sparing for stage IA in the young); endometrial sampling if uterus retained; Thecomas and fibromas are benign (Meigs syndrome).",
age: "Women (GCT 50s; juvenile and SLCT young)", specs: ["obg","onc"],
keywords: ["granulosa cell tumour","sex cord stromal tumour","inhibin tumour marker","oestrogen-secreting ovarian tumour","postmenopausal bleeding ovarian mass","endometrial hyperplasia granulosa","juvenile granulosa precocious puberty","Sertoli-Leydig virilisation","DICER1 syndrome","FOXL2 mutation","late recurrence ovarian","Meigs syndrome fibroma"],
related: ["ovarian-adult","ovarian-cancer","postmenopausal-bleeding","endometrial-hyperplasia","puberty-disorders","hirsutism","tumour-markers","ovarian-germ-cell-tumours","genetic-counselling","malignant-pleural-effusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An ovarian mass with signs of hormone excess — postmenopausal bleeding or thickened endometrium (oestrogen), precocious puberty in a child, or virilisation in a young woman (androgen) — suggests a sex cord-stromal tumour: check inhibin, oestradiol and testosterone, sample the endometrium, operate (fertility-sparing where appropriate), test for DICER1 with Sertoli-Leydig tumours, and follow granulosa cell tumours long term because recurrence can occur decades later.${r(1,2,3)}</p>
<div class="glance">
<div><h4>GCT</h4><p>Oestrogen.</p></div>
<div><h4>SLCT</h4><p>Androgen.</p></div>
<div><h4>Marker</h4><p>Inhibin.</p></div>
<div><h4>Uterus</h4><p>Sample.</p></div>
<div><h4>Recur</h4><p>Late.</p></div>
<div><h4>Gene</h4><p>DICER1.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, inhibin testing may need referral; postmenopausal bleeding with an adnexal mass should be referred to JDWNRH gynaecology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–8% of ovarian cancers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumours of granulosa, theca, Sertoli or Leydig cells secreting steroids.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for full staging; follow-up length.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mass, PMB, menorrhagia, precocious puberty, hirsutism, rupture with haemoperitoneum.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epithelial cancer, PCOS (androgens), adrenal tumour, germ cell tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US/MRI, inhibin B, oestradiol, testosterone, AMH, endometrial biopsy, CT.</li></ul>
` },

{ id: "staging", title: "SCST tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="scstcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; long follow-up.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("letrozole")} (hormonal option, specialist); carboplatin/paclitaxel.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: juvenile GCT — paediatric oncology.</li><li>Pregnancy: surgery, defer chemo.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PMB + adnexal mass + thick endometrium", "Inhibin; hysterectomy + BSO"],["Virilised 20-year-old", "SLCT — DICER1 test"],["Recurrence 15 years later", "Debulking"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Endometrial cancer, rupture, late recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Inhibin/oestradiol + exam, long term.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ovarian mass + hormone excess", [F.s("Hormones, inhibin, imaging"), F.a, F.d("Oestrogen or androgen?"), F.b([["Oestrogen", F.e("GCT: surgery + endometrial sampling")], ["Androgen", F.e("SLCT: surgery + DICER1")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not sampling endometrium", "Missed cancer", "Biopsy"],["Stopping follow-up at 5 years", "Missed late relapse", "Long-term inhibin"],["Ignoring family", "Missed DICER1", "Genetics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "GCT hormone?", "Oestrogen.")}
${qa("Intern/MO", "GCT marker?", "Inhibin.")}
${qa("Specialist", "SLCT gene?", "DICER1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Granulosa cell tumour management review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34027996/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BC Cancer non-epithelial ovarian management (via search summary). <a href="https://www.bccancer.bc.ca/books/ovary-non-epithelial-carcinoma/management-follow-up" target="_blank" rel="noopener">BC Cancer</a></li>
<li id="ref-3">Adult GCT recurrence study 2025 (via search summary). <a href="https://doaj.org/article/4996f35c6e444ff7880246a524b830c4" target="_blank" rel="noopener">J Ovarian Res</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GCT markers, recurrence", "<span class='warn'>Search summary</span>", "Reviews"],["SLCT, DICER1", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scstcalc"]], "qc")}
` }
]
});
