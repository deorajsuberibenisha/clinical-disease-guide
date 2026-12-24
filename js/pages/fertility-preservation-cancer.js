/* Fertility preservation in cancer — NEW (batch N-335, 22 Dec 2026). Related: infertility-adult, male-infertility, premature-ovarian-insufficiency, cancer-survivorship, breast-cancer-adult, hodgkin-lymphoma, testicular-cancer, contraception-adult, acute-lymphoblastic-leukaemia, childhood-cancer-late-effects. Sources (search summaries): Su HI et al. Fertility preservation in people with cancer: ASCO guideline update (J Clin Oncol 2025; JCO-24-02782 — inform all patients before treatment considering gonadotoxicity; sperm cryopreservation; TESE standard for men unable to provide sample; ovarian tissue cryopreservation/transplantation; IVM and uterine displacement emerging; second window after treatment; 166 studies; insurance coverage); ASCO Post 2025; Contemporary OB/GYN FAQs 2026. Gonadotoxic risk list, oocyte/embryo freezing, letrozole, GnRH agonist adjunct, prepubertal options recalled, marked. Calculator: fertprescalc. */
registerPage({
id: "fertility-preservation-cancer",
title: "Fertility preservation in cancer",
subtitle: "Protecting future fertility before gonadotoxic cancer treatment. ASCO 2025 update (via search summary): Discuss infertility risk and options with all patients (adults and children), ideally before treatment, according to gonadotoxic risk; Men: sperm cryopreservation, with testicular sperm extraction if no sample can be produced; Women: ovarian tissue cryopreservation and transplantation are established; in vitro maturation and uterine displacement are emerging; there is a second window after treatment; Recalled: High-risk treatments: alkylating agents (cyclophosphamide), pelvic or total-body radiation, stem cell transplant; Women: oocyte or embryo cryopreservation (about 2 weeks of stimulation, random-start); letrozole protocols for hormone-sensitive breast cancer; GnRH agonist during chemotherapy as an adjunct (not a substitute); Prepubertal: ovarian/testicular tissue (experimental for testis); Refer urgently; do not delay cancer treatment;",
age: "Children, adolescents and adults of reproductive age with cancer", specs: ["onc","obg","uro","paeds"],
keywords: ["fertility preservation cancer","oncofertility","sperm banking before chemotherapy","oocyte cryopreservation","embryo cryopreservation","ovarian tissue cryopreservation","GnRH agonist ovarian protection","alkylating agent infertility","testicular sperm extraction","random start ovarian stimulation","letrozole breast cancer stimulation","premature ovarian insufficiency after chemotherapy"],
related: ["infertility-adult","male-infertility","premature-ovarian-insufficiency","cancer-survivorship","breast-cancer-adult","hodgkin-lymphoma","testicular-cancer","contraception-adult","acute-lymphoblastic-leukaemia","childhood-cancer-late-effects"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Every child, adolescent and adult of reproductive age facing chemotherapy, pelvic radiotherapy or transplant should be told about infertility risk and referred urgently for fertility preservation before treatment starts: sperm banking (or testicular extraction) for males; oocyte, embryo or ovarian tissue freezing for females (with GnRH agonist only as an adjunct) — without delaying cancer care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>Before treatment.</p></div>
<div><h4>Who</h4><p>All ages.</p></div>
<div><h4>Men</h4><p>Sperm bank.</p></div>
<div><h4>Women</h4><p>Oocyte/embryo.</p></div>
<div><h4>Child</h4><p>Tissue freeze.</p></div>
<div><h4>Adjunct</h4><p>GnRH agonist.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sperm banking and oocyte freezing are not routinely available — discuss early and arrange referral abroad (e.g. India) before chemotherapy if feasible; document the discussion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Infertility is a major survivorship concern; discussion is often missed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chemotherapy/radiation deplete oocytes and germ cells; dose-dependent.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>GnRH agonist effectiveness.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Risk assessment: drug, dose, age, baseline reserve (AMH).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — risk-based planning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AMH, antral follicle count, semen analysis, infection screen before banking.</li></ul>
` },

{ id: "staging", title: "Fertility risk tool", html: `
<p>Enter details: the tool estimates gonadotoxic risk.</p>
<div class="calc" data-calc="fertprescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel, refer, preserve, document.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>GnRH agonist (goserelin, specialist); ${dr("letrozole")} in stimulation for breast cancer.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: privacy; masturbation counselling; TESE if needed.</li><li>Urgent leukaemia: may not allow stimulation — tissue options later.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hodgkin, 22-year-old man", "Sperm bank before ABVD/BEACOPP"],["Breast cancer, wants oocytes", "Letrozole random-start stimulation"],["8-year-old girl before transplant", "Ovarian tissue cryopreservation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ovarian hyperstimulation, delay (rare), surgical risks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Survivorship: AMH, semen analysis, reproductive counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New cancer, reproductive age", [F.s("Assess gonadotoxic risk"), F.a, F.d("Time before treatment?"), F.b([["Yes", F.e("Sperm/oocyte/embryo freezing")], ["No", F.e("Tissue freezing; GnRH agonist adjunct")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No discussion", "Lost option", "Discuss always"],["Delaying chemo", "Worse outcome", "Rapid referral"],["GnRH alone as preservation", "False assurance", "Adjunct only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Male option?", "Sperm banking.")}
${qa("Intern/MO", "When to discuss?", "Before treatment.")}
${qa("Specialist", "Prepubertal girl option?", "Ovarian tissue cryopreservation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASCO fertility preservation update 2025 (via search summary). <a href="https://ascopubs.org/doi/10.1200/JCO-24-02782" target="_blank" rel="noopener">JCO</a></li>
<li id="ref-2">ASCO Post summary 2025 (via search summary). <a href="https://ascopost.com/articles/2025/04-april/asco-updates-guideline-for-fertility-preservation-in-people-with-cancer/" target="_blank" rel="noopener">ASCO Post</a></li>
<li id="ref-3">FAQs on ASCO fertility guideline (via search summary). <a href="https://www.contemporaryobgyn.net/view/faqs-asco-guideline-on-fertility-preservation-in-people-with-cancer" target="_blank" rel="noopener">Contemporary OB/GYN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Counselling, options", "<span class='warn'>Search summary</span>", "ASCO 2025"],["Risk list, GnRH", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fertprescalc"]], "qc")}
` }
]
});
