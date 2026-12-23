/* Endometrial hyperplasia — NEW (batch N-218, 22 Dec 2026). Related: endometrial-cancer, postmenopausal-bleeding, aub-adult, pcos-adult, obesity-adult, menopause-adult, breast-cancer-adult, contraception-adult, colorectal-cancer-adult, hereditary-breast-ovarian-cancer. Sources (search summaries): RCOG/BSGE Green-top Guideline 67 Management of endometrial hyperplasia (2016, BSGE PDF); NHS Scotland Right Decisions adaptation; NNUH guideline G40; Patient.info; Royal Berkshire leaflet; PMC10903889; PubMed 38735237; PMC8200645; PubMed 23151756 LNG-IUS in hyperplasia: without atypia — LNG-IUS and continuous oral progestogens first line; progestogens for failure to regress after observation and symptomatic AUB; hysterectomy not first line; LNG-IUS higher regression, lower recurrence, fewer adverse events; atypical — total hysterectomy because of malignancy risk; fertility-sparing LNG-IUS first, oral progestogen second, hysterectomy when fertility no longer required; insufficient evidence on long-term surveillance without hysterectomy; guideline used WHO 2014 classification. Risk factors, progression rates, biopsy intervals, ultrasound thresholds recalled, marked. Calculator: ehcalc. */
registerPage({
id: "endometrial-hyperplasia",
title: "Endometrial hyperplasia",
subtitle: "Endometrial hyperplasia is irregular proliferation of endometrial glands from unopposed oestrogen. Risk factors: obesity, PCOS, anovulation, unopposed oestrogen HRT, tamoxifen, oestrogen-secreting tumours, diabetes, nulliparity, late menopause and Lynch syndrome. It usually presents with abnormal uterine bleeding: heavy or intermenstrual bleeding, or any postmenopausal bleeding. The WHO 2014 (and 2020) classification has two categories. Hyperplasia without atypia carries a < 5% progression risk to cancer over 20 years. Atypical hyperplasia (EIN) carries a high risk of coexisting or future endometrioid carcinoma (up to 30–40%). Diagnosis: transvaginal ultrasound (postmenopausal endometrium > 4 mm needs sampling), then endometrial biopsy (pipelle) or hysteroscopy with directed biopsy. Management (RCOG/BSGE Green-top 67): Without atypia: address risk factors (weight loss, stop unopposed oestrogen). Observation alone may regress, but progestogens give higher regression. First line is the LNG-IUS (higher regression, fewer side effects, kept for 5 years); continuous oral progestogens (medroxyprogesterone, norethisterone) are the alternative. Treat for at least 6 months, with endometrial biopsy every 6 months until 2 consecutive negative results, then manage according to risk. Hysterectomy if progression, no regression after 12 months, relapse, persistent bleeding, or patient preference; Atypical: total hysterectomy (laparoscopic preferred) with bilateral salpingectomy ± oophorectomy (postmenopausal). If fertility is desired or the patient is unfit for surgery: LNG-IUS first line, oral progestogens second, with 3-monthly biopsies, and hysterectomy once childbearing is complete;",
age: "Women (perimenopausal and postmenopausal)", specs: ["obg","onc"],
keywords: ["endometrial hyperplasia","atypical hyperplasia","EIN","endometrial intraepithelial neoplasia","LNG-IUS hyperplasia","unopposed oestrogen","postmenopausal bleeding thickened endometrium","pipelle biopsy","RCOG green-top 67","progestogen therapy endometrium","tamoxifen endometrium","PCOS endometrium"],
related: ["endometrial-cancer","postmenopausal-bleeding","aub-adult","pcos-adult","obesity-adult","menopause-adult","breast-cancer-adult","contraception-adult","colorectal-cancer-adult","hereditary-breast-ovarian-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Without atypia: LNG-IUS (or oral progestogen) first line, biopsy 6-monthly; atypical: total hysterectomy (LNG-IUS if fertility wanted, then hysterectomy).${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Unopposed oestrogen.</p></div>
<div><h4>Presents</h4><p>AUB, PMB.</p></div>
<div><h4>Diagnose</h4><p>Biopsy.</p></div>
<div><h4>No atypia</h4><p>LNG-IUS.</p></div>
<div><h4>Atypia</h4><p>Hysterectomy.</p></div>
<div><h4>Follow</h4><p>Biopsy 6-monthly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pipelle biopsy can be done in gynaecology OPDs; LNG-IUS availability may be limited — continuous oral progestogens are the practical alternative; refer atypical hyperplasia to JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising obesity increases endometrial hyperplasia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unopposed oestrogen drives glandular proliferation; PTEN loss in atypical.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals without hysterectomy.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Heavy, irregular or postmenopausal bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Endometrial cancer, polyps, fibroids, HRT bleeding.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVUS; pipelle biopsy/hysteroscopy.</li><li>Glucose, BMI; Lynch assessment if young/family history.</li></ul>
` },

{ id: "staging", title: "Hyperplasia tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="ehcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk factor modification.</li><li>No atypia: LNG-IUS/oral progestogen ≥ 6 months.${r(1)}</li><li>Atypia: total hysterectomy.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Levonorgestrel IUS, medroxyprogesterone, norethisterone (plain text); ${dr("metformin")} (adjunct in PCOS, limited evidence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Tamoxifen users: investigate bleeding.</li><li>Young PCOS: cyclical progestogen/COC prevention.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Atypical, wants children", "LNG-IUS, 3-monthly biopsy, refer"],["No regression at 12 months", "Hysterectomy"],["Obese, unfit for surgery, atypia", "LNG-IUS, weight loss"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to endometrial cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Biopsy 6-monthly until 2 negatives (no atypia).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Endometrial hyperplasia on biopsy", [F.s("Classify"), F.a, F.d("Atypia?"), F.b([["Yes", F.e("Hysterectomy (or LNG-IUS if fertility)")], ["No", F.e("LNG-IUS, biopsy 6-monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No follow-up biopsy", "Missed progression", "6-monthly"],["Ignoring obesity", "Recurrence", "Weight loss"],["Endometrial ablation", "Masks cancer", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause?", "Unopposed oestrogen.")}
${qa("Intern/MO", "First line without atypia?", "LNG-IUS.")}
${qa("Specialist", "Atypical hyperplasia management?", "Total hysterectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG/BSGE. Green-top 67 Endometrial hyperplasia (via search summary). <a href="https://www.bsge.org.uk/wp-content/uploads/2016/03/gtg_67_endometrial_hyperplasia.pdf" target="_blank" rel="noopener">RCOG/BSGE</a></li>
<li id="ref-2">NHS Scotland. Endometrial hyperplasia guideline (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/1758/id-124-endometrial-hyperplasia-gynaecology.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["First-line therapies, atypia hysterectomy, fertility-sparing", "<span class='warn'>Search summary</span>", "RCOG/BSGE"],["Progression risk, biopsy intervals", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ehcalc"]], "qc")}
` }
]
});
