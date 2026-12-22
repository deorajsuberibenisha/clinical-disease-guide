/* Cervical insufficiency and cerclage — NEW (batch N-144, 22 Dec 2026). Related: pretermlabour-preg, miscarriage-preg, antenatal-care, multiple-pregnancy, prescribing-pregnancy, amniotic-fluid-disorders, stillbirth. Sources (search summaries): RCOG Green-top Guideline No. 75, Cervical cerclage (Shennan et al., BJOG 2022): history-indicated cerclage for singleton with ≥ 3 previous preterm births/second-trimester losses; indications by history, ultrasound and examination. RCOG No. 60 (2011): ultrasound-indicated cerclage for shortening, scans usually 14–24 weeks. StatPearls cervical insufficiency/cerclage (NBK525954, NBK560523). 25 mm threshold and progesterone use not in search results — recalled from NICE NG25, marked. Calculator: cxlength. */
registerPage({
id: "cervical-insufficiency",
title: "Cervical insufficiency and cerclage",
subtitle: "Painless opening of the cervix in the second trimester causing miscarriage or very early birth. Prevention depends on history and transvaginal cervical length: a history-indicated stitch, an ultrasound-indicated stitch or vaginal progesterone, and rarely an emergency (rescue) stitch.",
age: "Pregnant women", specs: ["obg"],
keywords: ["cervical insufficiency","cervical incompetence","cerclage","short cervix","cervical stitch","second trimester loss","McDonald suture"],
related:["pretermlabour-preg","miscarriage-preg","antenatal-care","multiple-pregnancy","prescribing-pregnancy","amniotic-fluid-disorders","stillbirth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Three routes to a stitch: <b>history</b> (≥ 3 previous preterm births or second-trimester losses), <b>ultrasound</b> (short cervix in a woman with prior loss) and <b>examination</b> (rescue, dilated cervix).${r(1,2)}</p>
<div class="glance">
<div><h4>History</h4><p>≥ 3 losses.</p></div>
<div><h4>Scan</h4><p>14–24 weeks.</p></div>
<div><h4>Short</h4><p>≤ 25 mm.</p></div>
<div><h4>Options</h4><p>Stitch or progesterone.</p></div>
<div><h4>Twins</h4><p>No routine stitch.</p></div>
<div><h4>Remove</h4><p>36–37 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cerclage and transvaginal cervical scanning are done at JDWNRH and regional referral hospitals; women with previous mid-trimester losses should be referred early in pregnancy for planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Inability of the cervix to hold a pregnancy without contractions or labour, typically painless dilatation in the second trimester ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes and risk factors", html: `
<ul><li>Previous cervical surgery (cone biopsy, LLETZ, repeated dilatation), full-dilatation caesarean.</li><li>Congenital (uterine anomaly, connective tissue disease).</li><li>History of miscarriage and a short cervix in the current pregnancy.${r(3)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ACOG and RCOG both accept history, ultrasound and examination indications;${r(1,3)} thresholds and the role of progesterone versus cerclage differ ${LB.exp()}. Routine cervical scanning for women with only first-trimester losses is not recommended.${r(4)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Painless second-trimester loss or birth, often quick, sometimes with pelvic pressure or watery discharge.</li><li>Membranes bulging through the cervix on speculum examination.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Painful regular contractions", "Preterm labour"],["Fever, tender uterus", "Chorioamnionitis"],["Fluid leak, pooling", "PPROM"],["Bleeding, pain", "Placental abruption"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Transvaginal cervical length, usually 14–24 weeks in women at risk.${r(2)}</li><li>Screen for infection before a stitch (urine culture, vaginal swabs as indicated).</li><li>Exclude labour, bleeding and infection before rescue cerclage.</li></ul>
` },

{ id: "staging", title: "Decision tool", html: `
<p>Enter history and scan: the tool lists the options (RCOG GTG 75 history criterion; 25 mm threshold recalled).</p>
<div class="calc" data-calc="cxlength"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li><b>History-indicated</b> cerclage at 12–14 weeks for ≥ 3 previous preterm births/second-trimester losses (singleton).${r(1)}</li><li><b>Ultrasound-indicated</b>: previous preterm birth or mid-trimester loss and cervix ≤ 25 mm before 24 weeks — offer cerclage or vaginal progesterone ${LB.exp("NICE NG25")}.</li><li>Short cervix with no history: vaginal progesterone ${LB.exp()}.</li><li><b>Rescue</b> cerclage: dilated cervix with exposed membranes, no labour, bleeding or infection — senior decision, case-by-case.</li><li>Remove at 36–37 weeks, or earlier in established labour; consider removal in PPROM.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Vaginal progesterone (micronised, nightly) for short cervix ${LB.exp()}; antenatal steroids (${dr("dexamethasone")}) and ${dr("magnesium_sulfate")} neuroprotection if preterm birth threatens.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins: ultrasound-indicated cerclage is not routinely recommended ${LB.exp()}.</li><li>Previous failed vaginal stitch: consider transabdominal cerclage before or early in pregnancy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Two previous losses at 18 and 20 weeks", "Serial cervical scans from 14 weeks rather than history-indicated stitch"],["Cervix 18 mm at 20 weeks, previous loss at 19 weeks", "Offer cerclage or vaginal progesterone"],["Membranes at the os at 21 weeks, no contractions", "Senior discussion: rescue cerclage vs expectant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Of cerclage: membrane rupture, infection, bleeding, cervical tear in labour with the stitch in, stitch displacement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cervical scans per plan; warn to come if pain, bleeding, fluid loss or fever; plan removal at 36–37 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Previous second-trimester loss", [F.s("History, cervical surgery"), F.a, F.d("≥ 3 losses?"), F.b([["Yes", F.e("History-indicated cerclage 12–14 weeks")], ["No", F.e("Serial cervical length; ≤ 25 mm before 24 weeks → stitch or progesterone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stitch in twins by default", "No benefit, possible harm", "Individualise"],["Leaving stitch in labour", "Cervical tear", "Remove promptly"],["Rescue stitch with infection", "Sepsis", "Exclude chorioamnionitis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical presentation?", "Painless second-trimester dilatation and loss.")}
${qa("Intern/MO", "History-indicated cerclage criterion (RCOG)?", "≥ 3 previous preterm births or second-trimester losses.")}
${qa("Specialist", "When is the stitch removed?", "36–37 weeks, or earlier in labour.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Shennan AH, Story L; RCOG. Cervical cerclage. Green-top Guideline No. 75. BJOG 2022 (via search summary). <a href="https://www.slideshare.net/mooh1231/bjog-2022-shennan-cervical-cerclagepdf" target="_blank" rel="noopener">copy</a></li>
<li id="ref-2">RCOG Green-top Guideline No. 60, Cervical cerclage (2011) (via search summary; superseded by No. 75).</li>
<li id="ref-3">Cervical insufficiency. StatPearls (NBK525954) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK525954/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-4">ACOG bulletin on cervical insufficiency, AAFP summary 2004 (older) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2004/0115/p436.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["RCOG GTG 75", "<span class='warn'>Search summary</span>", "History criterion"],["25 mm / progesterone", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cxlength"]], "qc")}
` }
]
});
