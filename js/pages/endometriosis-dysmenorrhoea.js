/* Painful periods (dysmenorrhoea) and endometriosis — adolescents and women. NEW page (batch N-26, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Dysmenorrhea' (last updated Jun 2026: primary (no organic cause; starts within a year of
   menarche, ovulatory cycles; prostaglandins) vs secondary (pelvic pathology — endometriosis, adenomyosis, fibroids, cervical stenosis after LEEP/cone;
   usually starts in adulthood); history — disruption, sexual effects, non-menstrual pelvic pain, NSAID response, dyspareunia, infertility; red flags —
   new/sudden pain, unremitting pain, fever, purulent cervical discharge, peritonitis; pelvic exam for secondary causes; treatment — NSAIDs first line,
   start 24–48 h before and continue 1–2 days into menses; no NSAID superior; combined hormonal contraceptives; progestins; rest, sleep, exercise, heat
   pad, massage; supplements low-evidence). 'Endometriosis' (last updated Oct 2026: prevalence 18% reproductive-age, 31% infertile, 42% chronic pelvic
   pain; diagnosis often delayed; triad dysmenorrhoea, dyspareunia, infertility; dysuria, dyschezia, chronic pelvic pain >6 months; scar endometriosis
   after caesarean; transvaginal US/MRI (endometrioma highly suggestive); laparoscopy useful but not required — empirical treatment allowed; NSAIDs;
   continuous combined oestrogen–progestin or progestin; GnRH agonists/antagonists, aromatase inhibitors, danazol if uncontrolled; laparoscopic excision/
   ablation, cystectomy for endometrioma; recurrence within 6–12 months after stopping; hysterectomy ± BSO definitive; medical treatment does not improve
   fertility in minimal/mild disease).
   Bhutan STG 2024: no dysmenorrhoea/endometriosis section found (grep). NEML 2025: mefenamic acid 250/500 mg, medroxyprogesterone, ibuprofen listed;
   combined OCP per contraception page. Mefenamic acid dose not in Merck — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "endometriosis-dysmenorrhoea",
title: "Painful Periods and Endometriosis",
subtitle: "Period pain since the teens that responds to NSAIDs is usually primary; pain that starts later, worsens, or comes with painful sex, bowel/bladder pain or infertility suggests endometriosis",
age: "Adolescent, Adult", specs: ["obg", "paeds"],
keywords: ["dysmenorrhoea", "dysmenorrhea", "painful periods", "period pain", "menstrual cramps", "endometriosis", "endometrioma", "chocolate cyst", "adenomyosis", "dyspareunia", "chronic pelvic pain", "dyschezia", "mefenamic acid", "NSAID period pain", "combined pill for period pain", "infertility endometriosis"],
related: ["adolescent-health", "contraception-adult", "fibroids-adult", "aub-adult", "pid-adult", "infertility-adult", "ovarian-adult", "ibs-adult", "ectopic-preg", "appendicitis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most painful periods are primary — prostaglandin-driven cramps starting soon after menarche. Endometriosis affects about 18% of women of reproductive age and 42% of those with chronic pelvic pain, and is often diagnosed years late ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Primary</h4><p>Starts within a year of menarche; normal exam; responds to NSAIDs ${r(1)}.</p></div>
<div><h4>Think endometriosis</h4><p>Worsening pain, deep dyspareunia, painful bowel/bladder with periods, infertility ${r(2)}.</p></div>
<div><h4>Treat</h4><p>NSAID from 1–2 days before the period; combined pill or progestin ${r(1)} ${r(2)}.</p></div>
<div><h4>Red flags</h4><p>Sudden new pain, constant pain, fever, pus discharge, peritonitis — not dysmenorrhoea ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section was found. Mefenamic acid, ibuprofen and medroxyprogesterone are on the NEML 2025 ${r(3)}. Many girls miss school with period pain — screen at adolescent health visits ${P("adolescent-health", "Adolescent health")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Causes"], [
["Primary", "No pelvic disease; ovulatory cycles; prostaglandins " + r(1)],
["Secondary", "Endometriosis, adenomyosis, fibroids, cervical stenosis (after LEEP/cone), PID " + r(1) + " " + P("fibroids-adult", "Fibroids") + ", " + P("pid-adult", "PID")],
["Endometriosis sites", "Pelvic peritoneum, ovaries (endometrioma), bowel, bladder, caesarean scar " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Pain mechanisms", [F.b([["Primary", F.s("Endometrial prostaglandins → uterine contractions, ischaemia")], ["Endometriosis", F.s("Endometrial-like tissue outside uterus → cyclical bleeding, inflammation, adhesions")]]), F.a, F.e("Dysmenorrhoea, dyspareunia, chronic pain, infertility")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Laparoscopy before treatment", "Not required — empirical medical treatment is acceptable " + r(2)],
["Which NSAID", "No NSAID shown superior; COX-2 not better " + r(1)],
["Fertility", "Hormonal treatment controls pain but does not improve fertility in mild disease " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Cramping lower abdominal pain starting with or just before menses, lasting 1–3 days; nausea, diarrhoea, fatigue ${r(1)} ${LB.exp("DURATION")}.</li>
<li>Endometriosis: progressive dysmenorrhoea, deep dyspareunia, dyschezia, dysuria, chronic pelvic pain &gt;6 months, infertility ${r(2)}.</li>
<li>Examination: often normal in primary; tenderness, nodules, fixed uterus, adnexal mass in endometriosis ${r(1)} ${r(2)} ${LB.exp("SIGNS")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 27-year-old with 2 years of worsening period pain, pain with intercourse and painful bowel movements during periods; ibuprofen no longer helps; trying to conceive for 1 year. → Suspected endometriosis: transvaginal ultrasound, NSAID, discuss hormonal options vs fertility referral ${r(2)} ${P("infertility-adult", "Infertility")}.</p>
` },

{ id: "ddx", title: "Red flags and differentials", html: `
${tbl(["Finding", "Think of"], [
["Sudden severe pain, missed period", P("ectopic-preg", "Ectopic pregnancy")],
["Fever, purulent discharge", P("pid-adult", "PID") + " " + r(1)],
["Constant pain, peritonitis", P("appendicitis-adult", "Appendicitis") + ", ovarian torsion " + P("ovarian-adult", "Ovarian")],
["Heavy periods + enlarged uterus", P("fibroids-adult", "Fibroids") + ", adenomyosis"],
["Pain with bowel habit change, not cyclical", P("ibs-adult", "IBS")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Pregnancy test when relevant; STI tests if discharge ${r(1)} ${LB.exp("TESTS")}.</li>
<li>Transvaginal (or transabdominal) ultrasound: endometrioma, fibroids, adenomyosis; MRI for deep disease ${r(2)}.</li>
<li>Laparoscopy (± biopsy) to confirm and treat when medical treatment fails or for fertility planning ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Dysmenorrhoea sorter", html: `<div class="calc" data-calc="dysmencheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Primary dysmenorrhoea ${r(1)}</h3>
<ul>
<li>NSAID (e.g. ${dr("ibuprofen")} or mefenamic acid) started 24–48 h before and continued 1–2 days into the period ${LB.exp("DOSES NOT IN SOURCE")}.</li>
<li>Combined hormonal contraceptive if NSAIDs insufficient or contraception wanted ${P("contraception-adult", "Contraception")}.</li>
<li>Heat pad (avoid burns), exercise, rest and sleep; reassure.</li>
</ul>
<h3>Endometriosis ${r(2)}</h3>
<ul>
<li>NSAIDs; continuous combined pill or progestin (e.g. medroxyprogesterone) first line.</li>
<li>Uncontrolled: GnRH agonist/antagonist, aromatase inhibitor, danazol (specialist).</li>
<li>Laparoscopic excision/ablation, ovarian cystectomy; recurrence common within 6–12 months unless suppressed afterwards.</li>
<li>Completed family and severe disease: hysterectomy ± bilateral salpingo-oophorectomy.</li>
<li>Infertility: specialist referral ${P("infertility-adult", "Infertility")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025 " + r(3)], [
[dr("ibuprofen"), "First-line NSAID " + r(1), "Listed"],
["Mefenamic acid", "NSAID for dysmenorrhoea " + LB.exp("DOSE"), "250/500 mg listed"],
["Combined oral contraceptive", "Primary and endometriosis pain " + r(1) + " " + r(2), "See contraception page"],
["Medroxyprogesterone", "Progestin for endometriosis " + r(2), "Listed"],
["GnRH analogues, letrozole, danazol", "Specialist second line " + r(2), LB.exp("NOT CHECKED")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> primary dysmenorrhoea common; severe pain unresponsive to NSAID + pill → consider endometriosis or anomaly ${r(1)} ${LB.exp("ADOLESCENT ENDOMETRIOSIS")}.</li>
<li><b>After caesarean:</b> cyclical scar pain/lump = scar endometriosis ${r(2)}.</li>
<li><b>Trying to conceive:</b> avoid hormonal suppression; refer ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Schoolgirl misses 2 days each month", "NSAID started before the period; if not enough, combined pill; school note " + r(1)],
["Pain returns 6 months after laparoscopy", "Expected recurrence — hormonal suppression " + r(2)],
["Cyclical rectal bleeding with periods", "Bowel endometriosis — MRI, specialist " + r(2) + " " + LB.exp("BLEEDING")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic pelvic pain, infertility, endometrioma, adhesions, bowel/bladder involvement, missed school/work ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review response after 3 cycles of treatment ${LB.exp("INTERVAL")}; refer if not controlled or red flags.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Painful periods", [F.d("Red flags (sudden, constant, fever, pus, peritonism)?"), F.a, F.b([["Yes", F.s("Not dysmenorrhoea — urgent assessment")], ["No", F.d("Onset soon after menarche, normal exam?")]]), F.a, F.b([["Yes", F.s("Primary: NSAID ± combined pill")], ["No / not responding", F.s("Secondary: ultrasound, endometriosis treatment/referral")]]), F.a, F.e("Laparoscopy if medical failure or infertility")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["NSAID only once pain is severe", "Less effective", "Start 24–48 h before " + r(1)],
["Waiting for laparoscopy to treat", "Delay of years", "Empirical treatment allowed " + r(2)],
["'Period pain is normal'", "Endometriosis missed", "Ask about dyspareunia, bowel/bladder pain, fertility " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line drug for primary dysmenorrhoea?", "An NSAID, started 24–48 h before the period.")}
${qa("Intern/MO", "Classic triad of endometriosis?", "Dysmenorrhoea, dyspareunia, infertility.")}
${qa("Registrar", "Is laparoscopy required before treating suspected endometriosis?", "No — empirical medical treatment is acceptable.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Dysmenorrhea. Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/menstrual-abnormalities/dysmenorrhea" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Endometriosis. Last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/endometriosis/endometriosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck dysmenorrhoea + endometriosis", "<span class='pass'>Read</span>", "2026"], ["NICE NG73", "<span class='unv'>Not read</span>", "Marked"], ["NSAID doses", "<span class='unv'>Not in source</span>", "Drug cards"]], "qc")}` }
]
});
})();
