/* Endometrial polyps — NEW (batch N-319, 22 Dec 2026). Related: aub-adult, postmenopausal-bleeding, endometrial-hyperplasia, endometrial-cancer, fibroids-adult, infertility-adult, benign-cervical-lesions, lynch-syndrome, obesity-adult, menopause-adult. Sources (search summaries): AAGL Practice Report: diagnosis and management of endometrial polyps (J Minim Invasive Gynecol 2012 — hysteroscopic polypectomy mainstay; modality no difference; symptomatic postmenopausal excise; infertility removal improves outcomes); Vitale SG et al. Endometrial polyps: evidence-based diagnosis and management guide (Eur J Obstet Gynecol Reprod Biol 2021; PubMed 33756339 — PMB hysteroscopy; asymptomatic premenopausal with risk factors; > 2 cm postmenopausal; negligible adhesions; routine removal before IVF unproven); StatPearls NBK557824 (~10% autopsy); PMC6501471 (tamoxifen). Risk factors, presentations, imaging, regression recalled, marked. Calculator: epolcalc. */
registerPage({
id: "endometrial-polyps",
title: "Endometrial polyps",
subtitle: "Localised overgrowths of endometrial glands and stroma, found in about 10% of women at autopsy, many asymptomatic (via search summary). Recalled risk factors: age, obesity, tamoxifen, HRT, Lynch syndrome. Tamoxifen raises the rates of polyps, hyperplasia and endometrial cancer (via search summary). Recalled presentations: intermenstrual or postmenopausal bleeding, heavy menstrual bleeding, subfertility. Diagnosis by transvaginal ultrasound, saline sonography or hysteroscopy (recalled). Management (via search summary; AAGL 2012, 2021 guide): Hysteroscopic polypectomy is the mainstay; the removal technique does not change outcomes; Remove symptomatic postmenopausal polyps for histology; Remove asymptomatic postmenopausal polyps if over 2 cm or with cancer risk factors; Remove asymptomatic premenopausal polyps if there are cancer risk factors; Subfertility: removal may improve outcomes, though routine removal before IVF is not proven; Adhesion risk is negligible; Recalled: small asymptomatic premenopausal polyps may regress, so they can be observed.",
age: "Women (peri/postmenopausal most)", specs: ["obg"],
keywords: ["endometrial polyp","intermenstrual bleeding polyp","postmenopausal bleeding polyp","hysteroscopic polypectomy","saline infusion sonography","tamoxifen endometrial polyp","polyp malignancy risk","subfertility polyp IVF","asymptomatic polyp observe","AAGL polyp guideline","thickened endometrium ultrasound","cervical polyp"],
related: ["aub-adult","postmenopausal-bleeding","endometrial-hyperplasia","endometrial-cancer","fibroids-adult","infertility-adult","benign-cervical-lesions","lynch-syndrome","obesity-adult","menopause-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intermenstrual or postmenopausal bleeding with a focal endometrial thickening on ultrasound suggests an endometrial polyp — confirm by saline sonography or hysteroscopy, remove symptomatic and postmenopausal polyps hysteroscopically for histology (higher cancer risk in postmenopausal and tamoxifen users), consider removal in subfertility, and observe small asymptomatic premenopausal polyps.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>IMB, PMB.</p></div>
<div><h4>Imaging</h4><p>TVUS/SIS.</p></div>
<div><h4>Remove</h4><p>Hysteroscopy.</p></div>
<div><h4>Must</h4><p>Postmenopausal.</p></div>
<div><h4>Risk</h4><p>Tamoxifen.</p></div>
<div><h4>Observe</h4><p>Small, premeno.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, transvaginal ultrasound is available at regional hospitals and hysteroscopy at JDWNRH; postmenopausal bleeding always needs evaluation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common cause of abnormal uterine bleeding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oestrogen-driven focal hyperplasia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Removal in asymptomatic women and before IVF.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>IMB, postcoital bleeding, HMB, PMB, subfertility.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Submucous fibroid, hyperplasia, cancer, retained products.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVUS, SIS, hysteroscopy + biopsy.</li></ul>
` },

{ id: "staging", title: "Polyp tool", html: `
<p>Enter details: the tool suggests removal or observation.</p>
<div class="calc" data-calc="epolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hysteroscopic polypectomy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No effective medical therapy; review tamoxifen with oncology if recurrent.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Tamoxifen users: investigate any bleeding.</li><li>Lynch: lower threshold.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PMB, 8 mm polyp", "Hysteroscopic removal"],["Incidental 6 mm, age 35", "Observe"],["IVF with polyp", "Discuss removal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, malignancy (small risk), subfertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Histology review; recurrence possible.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polyp suspected", [F.s("SIS/hysteroscopy"), F.a, F.d("Symptomatic, postmenopausal or risk factors?"), F.b([["Yes", F.e("Hysteroscopic polypectomy")], ["No", F.e("Observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blind D&C", "Misses polyp", "Hysteroscopy"],["Ignoring PMB", "Missed cancer", "Investigate"],["Not sending histology", "Missed malignancy", "Always"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common symptom?", "Intermenstrual bleeding.")}
${qa("Intern/MO", "Drug risk factor?", "Tamoxifen.")}
${qa("Specialist", "Treatment?", "Hysteroscopic polypectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endometrial polyps evidence-based guide 2021 (via search summary). <a href="https://www.pubmed.gov/33756339/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls endometrial polyps (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK557824/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Endometrial polyp review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6501471/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Removal indications", "<span class='warn'>Search summary</span>", "AAGL/2021"],["Risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "epolcalc"]], "qc")}
` }
]
});
