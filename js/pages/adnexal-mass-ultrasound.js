/* Adnexal mass on ultrasound (O-RADS) interpretation — NEW (batch N-358, 22 Dec 2026). Related: ovarian-adult, ovarian-cancer, borderline-ovarian-tumours, ovarian-torsion, ectopic-preg, endometriosis-dysmenorrhoea, pcos-adult, tumour-markers, tubo-ovarian-abscess, chronic-pelvic-pain-female. Sources (search summaries): ACR O-RADS US risk stratification and management (Radiology 2020 consensus; radiol.2019191150 — categories 0–5 with risk bands < 1%, 1–< 10%, 10–< 50%, ≥ 50%; category 5 features; gyn-onc referral); Radiopaedia O-RADS US (simple cyst 3–5 cm no follow-up premenopausal, 1 y postmenopausal; 5–10 cm 1 y); Dartmouth O-RADS 2020 risk stratification sheet; Cancer Care Ontario O-RADS quick reference (adaptation differs from v2022); Cleveland Clinic. Classic lesions, CA-125/RMI, torsion, pregnancy test recalled, marked. Calculator: oradscalc. */
registerPage({
id: "adnexal-mass-ultrasound",
title: "Adnexal mass on ultrasound (O-RADS) interpretation",
subtitle: "O-RADS US categories (via search summary): 0: incomplete; 1: physiological (follicle or corpus luteum under 3 cm); 2: almost certainly benign (under 1%); 3: low risk (1% to under 10%); 4: intermediate (10% to under 50%); 5: high risk (50% or more; ascites, peritoneal nodules, 4 or more papillary projections); refer to gynaecological oncology; Simple cysts: 3–5 cm: no follow-up if premenopausal, 1 year if postmenopausal; 5–10 cm: 1-year follow-up; Recalled: Classic benign lesions (endometrioma, dermoid, haemorrhagic cyst) have pattern-based management; CA-125 is most useful postmenopausally; RMI; Acute pain with an enlarged ovary: torsion; Pregnancy test first;",
age: "Women (pre- and postmenopausal)", specs: ["obg","onc"],
keywords: ["O-RADS","adnexal mass","ovarian cyst ultrasound","simple cyst","haemorrhagic cyst","endometrioma","dermoid cyst","papillary projection","ovarian cancer risk","CA-125","IOTA","gynaecological oncology referral"],
related: ["ovarian-adult","ovarian-cancer","borderline-ovarian-tumours","ovarian-torsion","ectopic-preg","endometriosis-dysmenorrhoea","pcos-adult","tumour-markers","tubo-ovarian-abscess","chronic-pelvic-pain-female"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read the O-RADS ultrasound category as risk plus action: 1 (normal follicle or corpus luteum) and 2 (simple cyst or classic benign lesion, under 1% risk) need little or no follow-up depending on size and menopause, 3 (low risk) needs gynaecology or repeat imaging, 4 (intermediate) needs gynaecology with oncology input, and 5 (high risk — solid components with flow, many papillary projections, ascites or peritoneal nodules) needs gynaecological oncology; always do a pregnancy test and think of torsion when there is acute pain.${r(1,2,3)}</p>
<div class="glance">
<div><h4>1</h4><p>Physiological.</p></div>
<div><h4>2</h4><p>&lt;1% benign.</p></div>
<div><h4>3</h4><p>Low risk.</p></div>
<div><h4>4</h4><p>Intermediate.</p></div>
<div><h4>5</h4><p>Gyn-onc.</p></div>
<div><h4>Pain</h4><p>Torsion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ultrasound reports may not use O-RADS — look for the same features (solid parts, septations, flow, ascites) and refer complex masses to JDWNRH gynaecology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most adnexal masses are benign, especially premenopausal (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Functional cysts, benign neoplasms, endometriosis, malignancy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>O-RADS versions and local adaptations.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, bloating, mass, early satiety, urinary symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ectopic pregnancy, hydrosalpinx, fibroid, TOA, bowel mass.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test, transvaginal ultrasound, CA-125 (± HE4, AFP, hCG, LDH in young), MRI for indeterminate.</li></ul>
` },

{ id: "staging", title: "O-RADS tool", html: `
<p>Enter category and context: the tool suggests next step.</p>
<div class="calc" data-calc="oradscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Category- and menopause-guided.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: most masses benign; surgery if torsion or suspicious.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute pain, enlarged ovary", "Torsion — urgent surgery"],["Postmenopausal, complex mass, CA-125 high", "Gyn-onc"],["Young woman, solid mass", "Tumour markers (germ cell)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Torsion, rupture, missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per O-RADS category.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adnexal mass on ultrasound", [F.s("Pregnancy test; O-RADS"), F.a, F.d("O-RADS 4–5?"), F.b([["Yes", F.e("Gynae-oncology")], ["No", F.e("Follow-up per size/menopause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Over-following simple cysts", "Anxiety, cost", "Use O-RADS"],["Doppler reassures torsion", "Missed torsion", "Clinical decision"],["CA-125 in premenopausal", "False positives", "Interpret cautiously"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "O-RADS 2 risk?", "< 1%.")}
${qa("Intern/MO", "O-RADS 5 action?", "Gynaecological oncology.")}
${qa("Specialist", "Simple cyst 4 cm premenopausal?", "No follow-up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACR O-RADS US risk stratification (via search summary). <a href="https://pubs.rsna.org/radiographics/doi/full/10.1148/radiol.2019191150" target="_blank" rel="noopener">RSNA</a></li>
<li id="ref-2">Radiopaedia O-RADS US (via search summary). <a href="https://radiopaedia.org/articles/ovarian-adnexal-reporting-and-data-system-ultrasound-o-rads-us" target="_blank" rel="noopener">Radiopaedia</a></li>
<li id="ref-3">Cancer Care Ontario O-RADS quick reference (via search summary). <a href="https://www.cancercareontario.ca/sites/ccocancercare/files/assets/rads-risk-categorization-and-anagement-quick-reference.pdf" target="_blank" rel="noopener">CCO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Categories, simple cysts", "<span class='warn'>Search summary</span>", "ACR"],["Classic lesions, markers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "oradscalc"]], "qc")}
` }
]
});
