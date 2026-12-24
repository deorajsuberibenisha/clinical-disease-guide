/* Benign cervical lesions (ectropion, polyps, Nabothian cysts, cervicitis) — NEW (batch N-288, 22 Dec 2026). Related: postcoital-bleeding, cervical-cancer-adult, cervical-screening-results, sti-adult, postmenopausal-bleeding, aub-adult, bacterial-vaginosis, pid-adult, contraception-adult, hpv-vaccination. Sources: no search run for this topic this batch — content recalled from RCOG/FSRH guidance on postcoital bleeding, BASHH cervicitis/chlamydia guidelines (2015/2018), WHO 2021 cervical cancer screening guidance (visual inspection, colposcopy referral), Am Fam Physician reviews of cervical abnormalities, marked. Calculator: cervixcalc. */
registerPage({
id: "benign-cervical-lesions",
title: "Benign cervical lesions (ectropion, polyps, Nabothian cysts, cervicitis)",
subtitle: "Common findings on speculum examination, often presenting with discharge or postcoital or intermenstrual bleeding. The key task is to exclude cervical cancer and infection. Cervical ectropion (ectopy): columnar epithelium visible on the ectocervix as a red, velvety area around the os. Common in adolescents, in pregnancy and with combined hormonal contraception. It can cause discharge or postcoital bleeding. Treat only if symptomatic, after a normal screening test and STI tests: stop combined pill if appropriate, or cautery or cryotherapy (recalled); Cervical polyps: soft red or pink pedunculated growths from the canal, usually benign (malignancy under 1%). Cause intermenstrual, postcoital or postmenopausal bleeding. Avulse small polyps by twisting in clinic and send for histology. Postmenopausal women with polyps need endometrial assessment (associated endometrial pathology); Nabothian cysts: retention cysts of mucus-secreting glands, yellow-white and smooth. Normal, no treatment; Cervicitis: mucopurulent discharge, friable cervix, contact bleeding. Test (NAAT) for chlamydia and gonorrhoea (also Mycoplasma genitalium and trichomonas). Treat empirically if at risk (doxycycline with or without ceftriaxone); notify partners; Others: cervical stenosis, endometriosis deposits, leiomyoma, condylomata; Red flags for cancer: irregular, ulcerated, friable or hard mass; contact bleeding with an abnormal-looking cervix; overdue or abnormal screening. Refer urgently for colposcopy (do not wait for a screening test result if the cervix looks abnormal). Approach to postcoital bleeding: speculum examination, STI tests, screening if due, and colposcopy if the cervix looks abnormal or bleeding persists.",
age: "Women (adolescent to postmenopausal)", specs: ["obg"],
keywords: ["benign cervical lesions","cervical ectropion ectopy","cervical polyp avulsion","Nabothian cyst","cervicitis mucopurulent discharge","postcoital bleeding causes","intermenstrual bleeding cervix","friable cervix contact bleeding","chlamydia gonorrhoea NAAT cervicitis","cryotherapy cautery ectropion","abnormal-looking cervix colposcopy","postmenopausal polyp endometrium"],
related: ["postcoital-bleeding","cervical-cancer-adult","cervical-screening-results","sti-adult","postmenopausal-bleeding","aub-adult","bacterial-vaginosis","pid-adult","contraception-adult","hpv-vaccination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ectropion (red velvety area, harmless unless symptomatic), polyps (avulse and send for histology; check endometrium after menopause), Nabothian cysts (normal) and cervicitis (NAAT, treat chlamydia/gonorrhoea, notify partners) explain most cervical findings — but any irregular, friable or ulcerated cervix needs urgent colposcopy regardless of screening results.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ectropion</h4><p>Benign.</p></div>
<div><h4>Polyp</h4><p>Remove + histology.</p></div>
<div><h4>Nabothian</h4><p>Normal.</p></div>
<div><h4>Cervicitis</h4><p>NAAT, treat.</p></div>
<div><h4>Abnormal look</h4><p>Colposcopy.</p></div>
<div><h4>Screening</h4><p>Keep up to date.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With Bhutan's HPV-based cervical screening programme, health workers performing speculum examinations should refer any suspicious-looking cervix directly to colposcopy services (JDWNRH, regional referral hospitals) even if a screening result is pending ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common benign findings; exclude cancer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hormonal eversion of columnar epithelium; focal hyperplasia; gland obstruction; infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treating asymptomatic ectropion (not recommended).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discharge, postcoital/intermenstrual bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cervical cancer, CIN, endometrial pathology.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Speculum, NAAT, screening test, histology, colposcopy.</li></ul>
` },

{ id: "staging", title: "Cervical finding triage tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="cervixcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lesion-specific; refer suspicious cervix.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")}; ${dr("ceftriaxone")}; ${dr("azithromycin")} (pregnancy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ectropion common; bleeding needs placental cause excluded.</li><li>Postmenopausal: polyps → endometrial assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Postcoital bleeding, ectropion, screening normal", "STI tests; reassure or cautery"],["Friable irregular cervix", "Urgent colposcopy"],["Polyp after menopause", "Avulse, histology, endometrial assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cancer, PID, anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Histology results; repeat screening as due.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cervical finding", [F.s("Speculum, STI tests"), F.a, F.d("Suspicious?"), F.b([["Yes", F.e("Urgent colposcopy")], ["No", F.e("Treat benign lesion/cervicitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling a cancer as ectropion", "Delay", "Colposcopy if unsure"],["Discarding polyp", "Missed malignancy", "Histology"],["No partner treatment", "Reinfection", "Notify partners"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nabothian cyst treatment?", "None.")}
${qa("Intern/MO", "Polyp management?", "Avulse and send histology.")}
${qa("Specialist", "Abnormal-looking cervix with normal screen?", "Colposcopy anyway.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FSRH/RCOG. Postcoital bleeding guidance (recalled, not searched). <a href="https://www.fsrh.org/" target="_blank" rel="noopener">FSRH</a></li>
<li id="ref-2">BASHH. Chlamydia/cervicitis guidelines (recalled). <a href="https://www.bashh.org/" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-3">WHO. Cervical cancer screening guideline (2021) (recalled). <a href="https://www.who.int/publications/i/item/9789240030824" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cervixcalc"]], "qc")}
` }
]
});
