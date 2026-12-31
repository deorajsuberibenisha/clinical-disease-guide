/* Asherman syndrome (intrauterine adhesions) — NEW (batch N-382, 22 Dec 2026). Related: amenorrhoea-approach, infertility-adult, recurrent-miscarriage, miscarriage-preg, placenta-accreta-spectrum, genitourinary-tuberculosis, endometriosis-dysmenorrhoea, pid-adult, endometrial-polyps, pph-preg. Sources (search summaries): Asherman syndrome systematic reviews (PMC6430995, PMC5440524, RBE 2013 — causes, devices, barriers, no electrocautery, ultrasound guidance, comprehensive management); centralised Asherman surgery cohort 2003–2013 (PubMed 26428306 — 95% restored, 28.7% recurrence); low-resource setting review (PubMed 38326846). Risk factors incl. TB, symptoms, obstetric risks, diagnostic tests, oestrogen, second-look recalled, marked. Calculator: ashcalc. */
registerPage({
id: "asherman-syndrome",
title: "Asherman syndrome (intrauterine adhesions)",
subtitle: "Reviews and cohorts (via search summary): adhesions are primary after curettage of a pregnant uterus or hysteroscopic surgery, or secondary when recurring after adhesiolysis; evidence for prevention and ideal treatment is limited; intrauterine devices (balloon catheters, IUDs) are preferred to prevent re-adhesion after treatment; barriers such as hyaluronic acid gel after hysteroscopic surgery; avoid electrocautery; ultrasound guidance during adhesiolysis reduces uterine injury; centralised cohort of 638 women — hysteroscopic adhesiolysis restored a healthy cavity in 95% within 1–3 procedures, recurrence 28.7%, higher with severe grades; comprehensive management (adhesiolysis plus recurrence prevention) gives best outcomes. Recalled: risk — postpartum or post-miscarriage D&amp;C (especially repeat, 2–4 weeks after delivery), retained products, endometritis, genital tuberculosis (important in South Asia), myomectomy, caesarean; symptoms — hypomenorrhoea/amenorrhoea after uterine procedure, cyclic pain (haematometra), infertility, recurrent miscarriage; later placenta accreta, preterm birth; diagnosis — hysteroscopy (gold standard), saline sonography/HSG, normal hormones with negative progesterone/oestrogen–progestogen withdrawal; post-op oestrogen often given (evidence limited); second-look hysteroscopy; high-risk pregnancy care;",
age: "Women of reproductive age", specs: ["obg"],
keywords: ["Asherman syndrome","intrauterine adhesions","uterine synechiae","amenorrhoea after D&C","hypomenorrhoea after miscarriage","hysteroscopic adhesiolysis","genital tuberculosis uterus","secondary amenorrhoea uterine","infertility adhesions","scanty periods after curettage"],
related: ["amenorrhoea-approach","infertility-adult","recurrent-miscarriage","miscarriage-preg","placenta-accreta-spectrum","genitourinary-tuberculosis","endometriosis-dysmenorrhoea","pid-adult","endometrial-polyps","pph-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Scanty or absent periods, cyclic pain, infertility or repeated miscarriage after a D&amp;C (especially after a delivery or miscarriage), uterine surgery or genital tuberculosis suggest scarring inside the womb — Asherman syndrome; confirm with hysteroscopy (or saline scan), divide the adhesions hysteroscopically (under ultrasound guidance, avoiding cautery), place a balloon or IUD to stop them reforming, often add oestrogen, recheck the cavity, and plan any pregnancy as high risk.${r(1,2)}</p>
<div class="glance">
<div><h4>After</h4><p>D&amp;C, surgery, TB.</p></div>
<div><h4>Symptoms</h4><p>Scanty periods.</p></div>
<div><h4>Diagnose</h4><p>Hysteroscopy.</p></div>
<div><h4>Treat</h4><p>Adhesiolysis.</p></div>
<div><h4>Prevent</h4><p>Balloon/IUD.</p></div>
<div><h4>Recur</h4><p>≈ 30%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, genital tuberculosis and post-abortion/postpartum curettage are important causes; use manual vacuum aspiration or medical management for retained products where possible, and refer women with amenorrhoea after a uterine procedure for hysteroscopy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in a significant minority of women after repeat curettage (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trauma to the basal endometrium causes fibrous bridges that obliterate the cavity and impair implantation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best method to prevent recurrence; role of oestrogen.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypomenorrhoea/amenorrhoea, cyclic pelvic pain.</li><li>Infertility, recurrent miscarriage.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pregnancy, PCOS, hypothalamic amenorrhoea, premature ovarian insufficiency, hyperprolactinaemia, cervical stenosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test, FSH, LH, prolactin, TSH (normal).</li><li>Saline infusion sonography/HSG; hysteroscopy.</li><li>TB work-up where relevant (endometrial biopsy).</li></ul>
` },

{ id: "staging", title: "Adhesion tool", html: `
<p>Enter details: the tool assesses likelihood and plan.</p>
<div class="calc" data-calc="ashcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hysteroscopic adhesiolysis (scissors, ultrasound guidance).${r(1,2)}</li><li>Anti-adhesion: balloon catheter/IUD, hyaluronic gel.</li><li>Oestrogen therapy after surgery (common practice).</li><li>Second-look hysteroscopy.</li><li>Treat TB if present.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("conjugated_oestrogen")} after adhesiolysis (specialist regimen); antituberculous therapy if genital TB.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy after treatment: high risk — accreta, preterm birth.</li><li>Genital TB: poor prognosis for fertility.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Amenorrhoea after postpartum D&C", "Hysteroscopy"],["Severe adhesions with TB", "Treat TB, guarded fertility counselling"],["Pregnant after adhesiolysis", "Screen for accreta"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility, miscarriage, accreta, uterine perforation at surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cavity check after surgery; fertility review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scanty periods after uterine procedure", [F.s("Exclude pregnancy, hormones"), F.a, F.d("Normal hormones?"), F.b([["Yes", F.e("Hysteroscopy — adhesiolysis")], ["No", F.e("Endocrine cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated sharp curettage", "Causes adhesions", "MVA/medical"],["Hormone tests only", "Missed uterine cause", "Ask about procedures"],["Cautery adhesiolysis", "More scarring", "Cold scissors"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Curettage of a pregnant uterus.")}
${qa("Intern/MO", "Gold-standard test?", "Hysteroscopy.")}
${qa("Specialist", "Obstetric risk after treatment?", "Placenta accreta.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Asherman syndrome: systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6430995/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Results of centralized Asherman surgery (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26428306/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, devices, outcomes", "<span class='warn'>Search summary</span>", "Reviews, cohort"],["TB, symptoms, oestrogen", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ashcalc"]], "qc")}
` }
]
});
