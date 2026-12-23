/* Cervical screening results: HPV and cytology management — NEW (batch N-236, 22 Dec 2026). Related: cervical-cancer-adult, hpv-vaccination, cancer-screening-adult, postcoital-bleeding, hiv-adult, vaginal-discharge-approach, antenatal-care, aub-adult, anogenital-warts, contraception-adult. Sources (search summaries): WHO guideline for screening and treatment of cervical pre-cancer lesions (2021, 2nd ed; updated 2024 publication 9789240121744; WHO news 6 July 2021; WHO Q&amp;A; PAHO; ASCO Post): HPV DNA first-choice over VIA/cytology; general population from 30 every 5–10 y; women living with HIV screen-triage-treat from 25 every 3–5 y; HPV-positive triage; transition away from VIA screening; NCI DCEG 2021 ASCCP summary: risk-based management considering HPV type and duration; PMC8020523: HPV testing preferred for management. Ablation eligibility, post-treatment test of cure, cytology-specific pathways, pregnancy, stopping age recalled, marked. Calculator: cxcalc. */
registerPage({
id: "cervical-screening-results",
title: "Cervical screening results: HPV and cytology management",
subtitle: "WHO 2021 screening: HPV DNA is the preferred primary test, over VIA or cytology; General population: start at 30, every 5–10 years; Women living with HIV: start at 25, every 3–5 years, using screen–triage–treat; Self-collected samples are acceptable; Approaches: Screen-and-treat: HPV positive, then treat (ablation) if eligible after VIA to assess eligibility; Screen–triage–treat: HPV positive, then triage by HPV16/18 genotyping, VIA, colposcopy or cytology, then treat; Treatment of precancer: thermal ablation or cryotherapy if the lesion is eligible (fully visible transformation zone, under 75% of the cervix, no suspicion of cancer). Otherwise LEEP/LLETZ. Retest HPV at 12 months after treatment. Cytology and colposcopy results (ASCCP 2019 is risk-based; UK pathway similar): HPV negative: return to routine recall; HPV positive with normal cytology: repeat HPV at 12 months (colposcopy if HPV16/18 positive in ASCCP). Persistent HPV for 2–3 years means colposcopy; HPV positive with ASC-US or LSIL (low-grade): colposcopy (UK). ASCCP is risk-based, giving colposcopy if immediate CIN3+ risk is ≥ 4%; HSIL, ASC-H, AGC or suspected cancer: urgent colposcopy (HSIL may go straight to excision in ASCCP if over 25 and not pregnant); Glandular abnormalities (AGC/AIS): colposcopy plus endometrial sampling if over 35 or abnormal bleeding; Pregnancy: colposcopy is safe. Defer treatment unless invasion is suspected, and reassess postpartum. Symptoms (postcoital bleeding, persistent discharge, abnormal-looking cervix) need examination and referral regardless of the screening result. Stopping: at 65 with adequate negative history (country-dependent). HPV vaccination does not remove the need for screening.",
age: "Women 25–65", specs: ["obg","onc"],
keywords: ["cervical screening results","HPV positive result","HPV DNA primary screening WHO 2021","screen and treat cervical","thermal ablation cervix","VIA triage","ASCUS LSIL HSIL","colposcopy referral","ASCCP 2019 risk based","women living with HIV cervical screening 25","self-sampling HPV","LLETZ LEEP"],
related: ["cervical-cancer-adult","hpv-vaccination","postcoital-bleeding","hiv-adult","vaginal-discharge-approach","antenatal-care","aub-adult","anogenital-warts","contraception-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HPV DNA is the preferred screening test (WHO: from 30 every 5–10 y; HIV: from 25 every 3–5 y); HPV-negative = routine recall; HPV-positive → triage (genotype/VIA/cytology); high-grade cytology → urgent colposcopy; eligible lesions → thermal ablation; retest 12 months after treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Test</h4><p>HPV DNA.</p></div>
<div><h4>General</h4><p>30+, 5–10 y.</p></div>
<div><h4>HIV</h4><p>25+, 3–5 y.</p></div>
<div><h4>HPV+</h4><p>Triage.</p></div>
<div><h4>HSIL</h4><p>Colposcopy.</p></div>
<div><h4>Treat</h4><p>Ablation/LEEP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's national cervical cancer screening programme uses HPV testing (including self-sampling) with VIA triage and thermal ablation, following a nationwide HPV-based campaign — refer women with suspicious lesions to JDWNRH for colposcopy and LEEP ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Acting correctly on results prevents cervical cancer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Persistent high-risk HPV → CIN → invasive cancer over years.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WHO screen-and-treat vs ASCCP risk tables.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Screening is for asymptomatic women; symptoms need examination.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cervicitis, ectropion, polyps, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HPV DNA ± genotyping, VIA, cytology.</li><li>Colposcopy and biopsy.</li></ul>
` },

{ id: "staging", title: "Screening result tool", html: `
<p>Enter result and tick features: the tool suggests the next step.</p>
<div class="calc" data-calc="cxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Follow triage pathway.${r(1)}</li><li>Treat CIN2+; test of cure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None; HPV vaccination for eligible girls.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: earlier, more frequent.</li><li>Pregnancy: defer treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HPV16+, VIA negative", "Colposcopy (genotype triage)"],["HPV+, lesion covers 80%", "Not ablation-eligible — LEEP"],["Postcoital bleeding, HPV negative", "Examine, refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cancer; overtreatment (preterm birth after excision).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>HPV at 12 months post-treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HPV screening", [F.s("HPV DNA"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Triage: genotype/VIA/cytology → treat or colposcopy")], ["No", F.e("Routine recall")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring symptoms after negative test", "Missed cancer", "Examine"],["Not retesting after treatment", "Missed residual disease", "12-month HPV"],["Stopping screening after vaccination", "Missed non-vaccine types", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO preferred test?", "HPV DNA.")}
${qa("Intern/MO", "HIV screening start?", "Age 25.")}
${qa("Specialist", "Ablation eligibility?", "Fully visible TZ, &lt; 75% cervix, no cancer suspicion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. New recommendations for screening and treatment to prevent cervical cancer (2021) (via search summary). <a href="https://www.who.int/news/item/06-07-2021-new-recommendations-for-screening-and-treatment-to-prevent-cervical-cancer" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">NCI DCEG. ASCCP risk-based guidelines (via search summary). <a href="https://dceg.cancer.gov/news-events/news/2021/cervix-guidelines" target="_blank" rel="noopener">NCI</a></li>
<li id="ref-3">WHO. Q&amp;A on screening and treatment of cervical pre-cancer (via search summary). <a href="https://www.who.int/news/item/06-07-2021-q-and-a-screening-and-treatment-cervical-pre-cancer-lesions-for-cervical-cancer-prevention" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO intervals, HPV preference, ASCCP risk basis", "<span class='warn'>Search summary</span>", "WHO/NCI"],["Cytology pathways, ablation criteria, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cxcalc"]], "qc")}
` }
]
});
