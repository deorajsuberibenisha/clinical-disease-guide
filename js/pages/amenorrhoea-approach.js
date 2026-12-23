/* Amenorrhoea: approach to primary and secondary amenorrhoea — NEW (batch N-217, 22 Dec 2026). Related: pcos-adult, premature-ovarian-insufficiency, hyperprolactinaemia, eating-disorders, pituitary-disorders, hypopituitarism, thyroid-adult, puberty-disorders, osteoporosis-adult, postmenopausal-bleeding. Sources (search summaries): AAFP Amenorrhea evaluation and treatment (2006); GPnotebook amenorrhoea investigations; AMBOSS amenorrhoea; Patient.info Amenorrhoea; Duodecim EBMG (citing Endocrine Society 2017 functional hypothalamic amenorrhoea guideline); Primary Care Notebook: evaluate all for pregnancy; primary amenorrhoea — normal secondary sexual characteristics but no menarche by 16; secondary — no menses 3 months (9 months if previous oligomenorrhoea); tests prolactin, FSH, LH, TFT, testosterone, pelvic ultrasound; high FSH/LH ovarian, low/normal hypothalamic/pituitary; TSH as thyroid disease alters prolactin; progestin challenge 5–10 days, no bleed = hypo-oestrogenism or outflow obstruction; oestrogen-progestogen challenge; most secondary amenorrhoea from PCOS, hypothalamic amenorrhoea, hyperprolactinaemia, POI; PCOS test glucose intolerance. Primary causes, karyotype, MRI, management by cause recalled, marked. Calculator: amencalc. */
registerPage({
id: "amenorrhoea-approach",
title: "Amenorrhoea: approach to primary and secondary amenorrhoea",
subtitle: "Primary amenorrhoea: no menarche by age 15–16 with normal secondary sexual characteristics, or by 13–14 with no breast development. Secondary amenorrhoea: no periods for 3 months in someone who previously had regular cycles (or 6–9 months with previous oligomenorrhoea). Always exclude pregnancy first. Most non-physiological secondary amenorrhoea is from four causes: PCOS, functional hypothalamic amenorrhoea (low weight, excessive exercise, stress, eating disorders), hyperprolactinaemia (prolactinoma, antipsychotics, hypothyroidism) and premature ovarian insufficiency. Others are thyroid disease, Asherman syndrome (after D&C or postpartum curettage), Sheehan syndrome, and post-pill or drug-related causes. Primary amenorrhoea adds Turner syndrome (45,X), Müllerian agenesis (MRKH), imperforate hymen or transverse septum, androgen insensitivity, constitutional delay, Kallmann syndrome and CAH. Assessment: history (weight, exercise, stress, galactorrhoea, hot flushes, hirsutism, headaches or visual change, drugs, surgery, postpartum haemorrhage), BMI, Tanner staging, signs of androgen excess, and a pelvic examination where appropriate. Tests: urine hCG; FSH, LH, oestradiol, prolactin, TSH, testosterone or SHBG; pelvic ultrasound. Karyotype if FSH is high in primary amenorrhoea or the patient is under 30 with ovarian insufficiency. MRI pituitary if prolactin is markedly raised or there are central symptoms. High FSH means ovarian failure (repeat 4–6 weeks apart for POI). Low or normal FSH/LH means hypothalamic or pituitary cause. The progestogen challenge is now used less. Management depends on cause: weight restoration and reduced exercise; dopamine agonists; oestrogen replacement for hypo-oestrogenic states (bone protection, until the natural age of menopause in POI); PCOS management (cycle regulation, endometrial protection, metabolic screening); surgery for outflow obstruction; and fertility referral.",
age: "Adolescent girls and women", specs: ["obg","endo"],
keywords: ["amenorrhoea","amenorrhea","primary amenorrhoea","secondary amenorrhoea","missed periods","absent periods","hypothalamic amenorrhoea","PCOS amenorrhoea","hyperprolactinaemia amenorrhoea","premature ovarian insufficiency","Turner syndrome amenorrhoea","Asherman syndrome"],
related: ["pcos-adult","premature-ovarian-insufficiency","hyperprolactinaemia","eating-disorders","pituitary-disorders","hypopituitarism","thyroid-adult","puberty-disorders","osteoporosis-adult","postmenopausal-bleeding"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude pregnancy first; most secondary amenorrhoea is PCOS, hypothalamic, hyperprolactinaemia or POI; FSH/LH, prolactin, TSH, testosterone and ultrasound localise the cause.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Pregnancy test.</p></div>
<div><h4>Big 4</h4><p>PCOS, FHA, PRL, POI.</p></div>
<div><h4>High FSH</h4><p>Ovarian.</p></div>
<div><h4>Low FSH</h4><p>Central.</p></div>
<div><h4>Primary</h4><p>Karyotype, anatomy.</p></div>
<div><h4>Protect</h4><p>Bone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hormone panels are available at JDWNRH and regional referral hospitals; ask about postpartum haemorrhage (Sheehan) and uterine curettage (Asherman) in women with secondary amenorrhoea ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Amenorrhoea is a symptom, not a diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypothalamus–pituitary–ovary–uterus axis or outflow tract disruption.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age thresholds for primary amenorrhoea; role of progestogen challenge.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Absent periods ± galactorrhoea, hirsutism, acne, flushes, weight change, headache.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pregnancy, PCOS, FHA, hyperprolactinaemia, POI, thyroid, Asherman, Sheehan, Turner, MRKH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>hCG, FSH, LH, oestradiol, prolactin, TSH, testosterone.${r(1)}</li><li>Pelvic USS; karyotype; MRI pituitary as indicated.</li></ul>
` },

{ id: "staging", title: "Amenorrhoea tool", html: `
<p>Enter results: the tool suggests a likely category.</p>
<div class="calc" data-calc="amencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause.</li><li>Oestrogen replacement in hypo-oestrogenism.</li><li>Endometrial protection in PCOS.</li><li>Fertility and bone health counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>medroxyprogesterone, cabergoline (plain text); ${dr("metformin")}; ${dr("calcium_vitd")}; combined oral contraceptive (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: female athlete triad/RED-S.</li><li>Breastfeeding: physiological.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["16-year-old, no breasts, short", "FSH, karyotype (Turner)"],["Amenorrhoea after PPH", "Sheehan — pituitary function"],["Prolactin 3000", "MRI — prolactinoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteoporosis, infertility, endometrial hyperplasia (PCOS), CVD (POI).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Depends on cause; DXA in prolonged hypo-oestrogenism.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Amenorrhoea", [F.s("hCG negative → FSH, PRL, TSH"), F.a, F.d("FSH high?"), F.b([["Yes", F.e("Ovarian insufficiency")], ["No", F.e("PCOS / hypothalamic / pituitary")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No pregnancy test", "Missed pregnancy", "Always test"],["Single high FSH = POI", "Misdiagnosis", "Repeat 4–6 weeks"],["Ignoring bone health", "Osteoporosis", "Oestrogen/DXA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test?", "Pregnancy test.")}
${qa("Intern/MO", "High FSH means?", "Ovarian failure.")}
${qa("Specialist", "Primary amenorrhoea, absent uterus, normal breasts?", "MRKH or androgen insensitivity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. Amenorrhea: evaluation and treatment (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2006/0415/p1374.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Patient.info. Amenorrhoea (via search summary). <a href="https://patient.info/doctor/Amenorrhoea" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-3">GPnotebook. Amenorrhoea investigations (via search summary). <a href="https://gpnotebook.com/pages/gynaecology/amenorrhoea/investigations" target="_blank" rel="noopener">GPnotebook</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, tests, FSH interpretation, big four causes", "<span class='warn'>Search summary</span>", "AAFP/Patient"],["Primary causes, karyotype, management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "amencalc"]], "qc")}
` }
]
});
