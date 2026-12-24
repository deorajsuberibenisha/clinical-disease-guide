/* Postcoital bleeding: approach — NEW (batch N-361, 22 Dec 2026). Related: cervical-cancer-adult, cervical-screening-results, sti-adult, pid-adult, aub-adult, postmenopausal-bleeding, endometrial-polyps, hormonal-contraception-problems, genitourinary-syndrome-menopause, vaginal-discharge-approach. Sources (search summaries): NHS Greater Glasgow and Clyde Postcoital bleeding guideline 893 (speculum, bimanual, HVS, STI screen; urgent colposcopy if suspicious within 10 working days; abnormal screening per protocol; persistent PCB < 40 with normal smear/exam → self-swab, treat, routine referral if fails; post-menopause = PMB); CMAJ 2023 195:E1180 (PCB 0.7–9%; CIN 7–18%, cancer 3–5%; ectropion 19–34%, polyps 5–18%; 60% resolve in 6 months; treat infection, remove polyps, change contraception; ablation effective; PCB alone not absolute colposcopy indication); Cancer Council Australia/RANZCOG (co-test HPV + LBC, chlamydia); PMC4086375, PMC10495171; GPnotebook. Calculator: pcbcalc. */
registerPage({
id: "postcoital-bleeding-approach",
title: "Postcoital bleeding: approach",
subtitle: "Affects 0.7–9% of women (via search summary). Findings: Cervical ectropion 19–34%; Polyps 5–18%; Cervicitis (chlamydia, gonorrhoea); CIN 7–18% and cancer 3–5%; postcoital bleeding is the presenting complaint in 11% of cervical cancers; 60% resolve within 6 months when no cause is found; Work-up: speculum and bimanual examination, STI tests, cervical screening (HPV or co-test) if due. Referral: Suspicious cervix: urgent colposcopy (within 10 working days); Abnormal screening: routine colposcopy pathway; Persistent bleeding under 40 with normal screening and a normal cervix: treat infection first; After menopause: manage as postmenopausal bleeding; Treat infection, remove polyps, review contraception; ablation for persistent ectropion bleeding.",
age: "Sexually active women", specs: ["obg","onc"],
keywords: ["postcoital bleeding","bleeding after sex","cervical ectropion","cervicitis","chlamydia bleeding","cervical polyp","cervical cancer symptoms","colposcopy referral","speculum examination","HPV test","cervical ablation","contraceptive bleeding"],
related: ["cervical-cancer-adult","cervical-screening-results","sti-adult","pid-adult","aub-adult","postmenopausal-bleeding","endometrial-polyps","hormonal-contraception-problems","genitourinary-syndrome-menopause","vaginal-discharge-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bleeding after sex is usually from a cervical ectropion, polyp or infection, but cervical cancer must be excluded: always look at the cervix with a speculum, test for chlamydia and gonorrhoea, check that cervical screening is up to date (HPV test), refer urgently for colposcopy if the cervix looks suspicious, treat infection and remove polyps, consider changing hormonal contraception, and treat any bleeding after the menopause as postmenopausal bleeding.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Speculum always.</p></div>
<div><h4>Common</h4><p>Ectropion, polyp.</p></div>
<div><h4>Test</h4><p>Chlamydia, HPV.</p></div>
<div><h4>Suspicious</h4><p>Urgent colposcopy.</p></div>
<div><h4>Cancer</h4><p>3–5%.</p></div>
<div><h4>Postmenopause</h4><p>As PMB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cervical cancer is among the commonest cancers in women and HPV screening is expanding — any woman with postcoital bleeding should have a speculum exam and HPV test at her health centre ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distressing symptom; most causes benign (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Friable columnar epithelium (ectropion; pill, pregnancy), inflammation, neoplasia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Colposcopy thresholds.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spotting after sex, discharge, pain, IMB.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vaginal trauma, atrophy, endometrial pathology, bleeding disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Speculum, NAAT for chlamydia/gonorrhoea, HPV/cytology if due, pregnancy test.</li></ul>
` },

{ id: "staging", title: "PCB tool", html: `
<p>Enter findings: the tool suggests pathway.</p>
<div class="calc" data-calc="pcbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; refer if suspicious.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")} for chlamydia; ${dr("azithromycin")} alternative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ectropion common; still examine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Friable irregular cervix", "Urgent colposcopy"],["Recurrent PCB, normal exam and HPV", "STI tests; consider ablation"],["Age 60, bleeding after sex", "PMB pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cancer; anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if persists > 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postcoital bleeding", [F.s("Speculum, STI tests, screening status"), F.a, F.d("Cervix suspicious?"), F.b([["Yes", F.e("Urgent colposcopy")], ["No", F.e("Treat cause; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No speculum exam", "Missed cancer", "Always look"],["Relying on old smear", "Interval cancer", "Examine cervix"],["Ignoring chlamydia", "PID, infertility", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest benign cause?", "Cervical ectropion.")}
${qa("Intern/MO", "Essential exam?", "Speculum.")}
${qa("Specialist", "Suspicious cervix?", "Urgent colposcopy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS GGC postcoital bleeding guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/ggc-primary-care/womens-health/gynaecology-clinical-guidelines/postcoital-bleeding-893" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-2">CMAJ postcoital bleeding (via search summary). <a href="https://www.cmaj.ca/lookup/volpage/195/E1180" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-3">Cancer Council Australia abnormal vaginal bleeding (via search summary). <a href="https://www.cancer.org.au/clinical-guidelines/cervical-cancer-screening/signs-and-symptoms/investigation-of-abnormal-vaginal-bleeding" target="_blank" rel="noopener">CCA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, referral", "<span class='warn'>Search summary</span>", "NHS/CMAJ"],["—", "<span class='pass'>Sourced</span>", "—"],["Calculator", "<span class='pass'>Tested</span>", "pcbcalc"]], "qc")}
` }
]
});
