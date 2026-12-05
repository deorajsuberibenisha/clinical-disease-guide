/* Endometrial (uterine) cancer — adults. NEW page (batch N-30, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Endometrial cancer (Ramirez, Salvo; full review Sept 2023, updated Jun 2026:
   median age 63, most 55–64; ~80% early stage; risk factors unopposed oestrogen, age >45, obesity, tamoxifen >2 y, Lynch syndrome, pelvic
   radiotherapy, PCOS/anovulation, oestrogen without progestogen, nulliparity, early menarche, late menopause, oestrogen-secreting tumours; ~5%
   inherited (half Lynch), 10–20 y earlier; type I endometrioid grade 1–2 (75–80% endometrioid), type II grade 3/serous/clear cell/carcinosarcoma
   (poor prognosis); molecular subtypes POLEmut, MMRd, NSMP, p53abn; >90% present with abnormal bleeding; 6–19% of PMB is cancer; endometrial
   biopsy >90% sensitive; TVUS alternative in average-risk postmenopausal women — biopsy if >4 mm; D&C/hysteroscopy if inconclusive; work-up FBC,
   U&E, LFT, CXR, pelvic MRI, CT for high grade; genetic counselling if <50 or family history/Lynch; FIGO surgical staging; TH + BSO en bloc, no
   morcellation, minimally invasive preferred; lymphadenectomy/SLN for grade 1–2 with >50% invasion, grade 3, high-risk histology; ovarian
   preservation in young stage IA/IB endometrioid; stage II–III pelvic radiotherapy ± chemo; stage IV multimodal; carboplatin + paclitaxel;
   lenvatinib + pembrolizumab; fertility-sparing progestin for grade 1 without myometrial invasion (46–80% response at 3 months, D&C review) or
   LNG-IUD; 5-y survival stage I–II 70–95%, III–IV 10–60%). NICE NG12 §1.5.12–1.5.15 (2026 amendment: ≥55 with unexplained PMB not due to HRT →
   suspected-cancer referral; ≥55 with new/unexplained vaginal discharge with thrombocytosis or haematuria, or visible haematuria with low Hb,
   thrombocytosis or high glucose → consider urgent ultrasound; <55 with PMB → consider referral; unscheduled HRT bleeding — BMS guidance).
   Bhutan STG: no endometrial cancer section. NEML 2025: medroxyprogesterone acetate 10 mg and injection listed; carboplatin/paclitaxel not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "endometrial-cancer",
title: "Endometrial (Uterine) Cancer",
subtitle: "Postmenopausal bleeding is endometrial cancer until shown otherwise: ultrasound thickness or biopsy promptly — most are found early and cured by hysterectomy",
age: "Adult (mainly postmenopausal)", specs: ["obg", "onc"],
keywords: ["endometrial cancer", "uterine cancer", "endometrial carcinoma", "postmenopausal bleeding", "PMB", "endometrial thickness", "endometrial biopsy", "pipelle", "endometrial hyperplasia", "Lynch syndrome", "tamoxifen endometrium", "hysterectomy BSO", "FIGO staging", "serous carcinoma uterus", "fertility-sparing progestin", "LNG-IUD"],
related: ["aub-adult", "menopause-adult", "pcos-adult", "obesity-adult", "breast-cancer-adult", "cervical-cancer-adult", "ovarian-adult", "fibroids-adult", "colorectal-cancer-adult", "cancer-warning-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Endometrial cancer is the commonest gynaecological cancer in high-income countries and is rising with obesity. Median age is 63. Over 90% present with abnormal bleeding — so most are caught early, with 5-year survival of 70–95% in stage I–II ${r(1)}.</p>
<div class="glance">
<div><h4>Refer</h4><p>Age ≥55 with unexplained postmenopausal bleeding (not HRT) → suspected-cancer pathway; consider referral under 55 ${r(2)}.</p></div>
<div><h4>Test</h4><p>Transvaginal ultrasound: biopsy if endometrium &gt;4 mm; outpatient endometrial biopsy (&gt;90% sensitive); hysteroscopy/D&amp;C if unclear ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Total hysterectomy + both tubes/ovaries; nodes for high-risk tumours; radiotherapy/chemotherapy for advanced ${r(1)}.</p></div>
<div><h4>Risk</h4><p>Obesity, unopposed oestrogen, PCOS, tamoxifen, Lynch syndrome, nulliparity, late menopause ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No endometrial cancer section exists in the Bhutan STG. Medroxyprogesterone acetate (10 mg tablet and injection) is on the NEML 2025; carboplatin and paclitaxel were not found ${r(3)}. Gynaecological oncology surgery and radiotherapy may require referral abroad ${LB.exp("LOCAL SERVICE PATHWAY")}. Women may not report postmenopausal bleeding ("old blood") — ask directly at every postmenopausal visit ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and risk factors", html: `
${tbl(["Group", "Features " + r(1)], [
["Type I (≈80%+)", "Endometrioid grade 1–2; oestrogen-driven; preceded by hyperplasia; obese, peri/early postmenopausal; good prognosis"],
["Type II (≤10%)", "Grade 3, serous, clear cell, carcinosarcoma; older women; often spread at diagnosis; poor prognosis"],
["Molecular", "POLE-mutant (good), MMR-deficient (intermediate; Lynch), no specific profile, p53-abnormal (poor)"],
["Risk factors", "Unopposed oestrogen, age &gt;45, obesity, tamoxifen &gt;2 years, Lynch, pelvic radiotherapy, PCOS/anovulation, nulliparity, early menarche, late menopause, oestrogen-secreting tumours"],
["Inherited", "~5%; half are Lynch syndrome; diagnosed 10–20 years earlier; also colorectal/ovarian cancer risk"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Type I pathway", [F.s("Oestrogen without progesterone (obesity, anovulation, HRT without progestogen, tamoxifen)"), F.a, F.s("Endometrial hyperplasia → atypical hyperplasia"), F.a, F.s("Endometrioid adenocarcinoma"), F.a, F.e("Spread: myometrium → cervix → tubes/ovaries/peritoneum; lymph nodes; blood")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Who to refer urgently", "NICE 2026: ≥55 with unexplained PMB (not HRT) → refer; &lt;55 consider " + r(2)],
["First test", "Merck: outpatient endometrial biopsy; TVUS acceptable in average-risk women (biopsy if &gt;4 mm) " + r(1)],
["Lymph nodes", "Sentinel node mapping increasingly replaces full lymphadenectomy if uterus-confined " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Postmenopausal bleeding (6–19% of PMB is cancer, depending on age and risk) ${r(1)}.</li>
<li>Pre/perimenopausal: intermenstrual or heavy irregular bleeding, especially &gt;45 years or with risk factors ${r(1)} ${P("aub-adult", "Abnormal uterine bleeding")}.</li>
<li>Endometrial cells on a postmenopausal Pap smear, or atypical endometrial cells at any age ${r(1)}.</li>
<li>Older women: new vaginal discharge, haematuria with anaemia/high platelets/high glucose → NICE ultrasound criteria ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 61-year-old woman with diabetes and BMI 34, 10 years after menopause, has had spotting for 3 weeks; no HRT. → Suspected-cancer referral; TVUS endometrium 11 mm; pipelle biopsy: endometrioid adenocarcinoma grade 1. MRI pelvis, CXR, bloods; laparoscopic hysterectomy + BSO ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Atrophic vaginitis/endometritis", "Thin endometrium (≤4 mm), dry pale mucosa " + r(1) + " " + LB.exp("ATROPHY STANDARD")],
["Endometrial polyp / hyperplasia", "Focal thickening; hysteroscopy " + r(1)],
["HRT-related bleeding", "Follow HRT bleeding guidance " + r(2) + " " + P("menopause-adult", "Menopause")],
["Cervical cancer", "Contact bleeding, cervical lesion " + P("cervical-cancer-adult", "Cervical cancer")],
["Ovarian tumour (oestrogen-secreting)", "Adnexal mass " + r(1) + " " + P("ovarian-adult", "Ovarian")],
["Bleeding from urinary tract/rectum", "Check source " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Speculum examination (cervix, vagina) and bimanual ${LB.exp("STANDARD")}.</li>
<li>Transvaginal ultrasound: endometrium &gt;4 mm in postmenopausal woman → biopsy ${r(1)}.</li>
<li>Outpatient endometrial biopsy (pipelle); if inconclusive or atypia → hysteroscopy + D&amp;C ${r(1)}.</li>
<li>After diagnosis: FBC, U&amp;E, LFT, CXR (CT if abnormal); pelvic MRI for local extent; CT chest/abdomen/pelvis for high grade; PET-CT if metastasis suspected ${r(1)}.</li>
<li>Genetic counselling/testing if &lt;50 years, strong family history (endometrial, ovarian, colorectal) or Lynch ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Postmenopausal bleeding and endometrial cancer helper", html: `<div class="calc" data-calc="endomet"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Surgery ${r(1)}</h3>
<ul>
<li>Total hysterectomy + bilateral salpingo-oophorectomy, removed en bloc (no morcellation); minimally invasive preferred if uterus-confined (5-year survival ~90%, same as open).</li>
<li>Nodes (pelvic + para-aortic, or bilateral sentinel nodes): grade 1–2 with &gt;50% myometrial invasion, any grade 3, high-risk histology, or enlarged nodes. Grade 1–2 with &lt;50% invasion: node risk &lt;2%.</li>
<li>Young women with stage IA/IB endometrioid cancer: ovarian preservation usually safe.</li>
</ul>
<h3>Adjuvant and advanced ${r(1)}</h3>
<ul>
<li>Stage II–III: pelvic radiotherapy ± chemotherapy. Stage IV: surgery, radiotherapy, chemotherapy, sometimes hormones.</li>
<li>Chemotherapy: carboplatin + paclitaxel; doxorubicin; lenvatinib + pembrolizumab; letrozole-based combinations for recurrence; trastuzumab for HER2+ serous.</li>
</ul>
<h3>Fertility-sparing ${r(1)}</h3>
<ul><li>Grade 1, no myometrial invasion on MRI, wishes fertility: progestin alone (e.g. medroxyprogesterone) or levonorgestrel IUD; 46–80% respond by 3 months; review by D&amp;C ${LB.exp("PROGESTIN DOSE NOT IN SOURCE")}.</li></ul>
<h3>Prevention</h3>
<ul><li>Weight control; progestogen with oestrogen HRT in women with a uterus; regular withdrawal bleeds or progestogen in PCOS ${r(1)} ${P("pcos-adult", "PCOS")} ${LB.exp("PCOS PROTECTION STANDARD")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Medroxyprogesterone acetate", "Fertility-sparing progestin; advanced/recurrent hormonal therapy " + r(1), "Listed (10 mg tab, injection) " + r(3)],
["Levonorgestrel IUD", "Atypical hyperplasia / grade 1 cancer (fertility-sparing) " + r(1), "Not found (IUD)"],
["Carboplatin + paclitaxel", "Advanced / recurrent " + r(1), "Not found"],
[dr("letrozole"), "With everolimus for recurrence " + r(1), LB.exp("CHECK NEML ENTRY")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Tamoxifen users (breast cancer):</b> report any bleeding — risk after &gt;2 years ${r(1)} ${P("breast-cancer-adult", "Breast cancer")}.</li>
<li><b>Lynch syndrome families:</b> earlier cancers; genetic counselling ${r(1)} ${P("colorectal-cancer-adult", "Colorectal cancer")}.</li>
<li><b>Obese, diabetic, PCOS women:</b> low threshold to sample with abnormal bleeding ${r(1)} ${P("obesity-adult", "Obesity")}.</li>
<li><b>Under 55 with PMB:</b> consider suspected-cancer referral ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Single episode of PMB, 'only spotting'", "Still investigate — refer if ≥55 " + r(2)],
["Bleeding on continuous combined HRT", "Follow HRT unscheduled-bleeding guidance; low threshold to scan " + r(2)],
["Pipelle failed (stenotic cervix)", "Hysteroscopy ± D&amp;C " + r(1)],
["35-year-old, grade 1, wants children", "MRI for invasion; progestin/LNG-IUD with D&amp;C at 3 months " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Anaemia from bleeding; spread to cervix, ovaries, peritoneum, nodes, lungs; treatment complications — lymphoedema after node surgery, radiation bowel/bladder effects, surgical menopause ${r(1)} ${LB.exp("TREATMENT COMPLICATIONS STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Oncology follow-up for recurrence (vaginal vault bleeding, pelvic pain, cough) ${LB.exp("SCHEDULE NOT IN SOURCE")}.</li><li>Overall 63% cancer-free at ≥5 years ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Postmenopausal bleeding", [F.s("Exclude HRT cause; speculum exam"), F.a, F.d("Age ≥55?"), F.a, F.b([["Yes", F.s("Suspected-cancer referral")], ["<55", F.s("Consider referral")]]), F.a, F.s("TVUS: >4 mm → biopsy; pipelle; hysteroscopy if unclear"), F.a, F.e("Cancer → MRI/CT → hysterectomy + BSO ± nodes")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling PMB as 'atrophy' without imaging", "Missed cancer", "TVUS or biopsy " + r(1)],
["Unopposed oestrogen HRT with a uterus", "Causes hyperplasia/cancer", "Add progestogen " + r(1)],
["Morcellating a uterus with suspected cancer", "Spreads tumour", "En bloc removal " + r(1)],
["Ignoring young age + family history", "Missed Lynch", "Genetic counselling " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Endometrial thickness that needs biopsy after menopause?", "More than 4 mm.")}
${qa("Intern/MO", "NICE action for a 60-year-old with PMB not on HRT?", "Suspected-cancer pathway referral.")}
${qa("Registrar", "Indications for nodal staging?", "Grade 1–2 with >50% invasion, any grade 3, high-risk histology, enlarged nodes.")}
${qa("Specialist", "Inherited syndrome most linked to endometrial cancer?", "Lynch syndrome (HNPCC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Endometrial cancer. Full review Sept 2023, updated Jun 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/gynecologic-tumors/endometrial-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Suspected cancer: recognition and referral (NG12), recommendations 1.5.12–1.5.15 (amended 2026). <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck endometrial cancer", "<span class='pass'>Read</span>", "Jun 2026 update"], ["NICE NG12 §1.5", "<span class='pass'>Read</span>", "2026 amendment"], ["FIGO 2023 table", "<span class='unv'>Not reproduced</span>", "—"], ["Progestin doses", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
