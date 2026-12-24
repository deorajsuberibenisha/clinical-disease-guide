/* Heavy menstrual bleeding in adolescents — NEW (batch N-136, 16 Dec 2026). Related: aub-adult, haemophilia-vwd, anaemia-child, pcos-adult, adolescent-health, thyroid-adult. Sources (search summaries): ACOG Committee Opinion 785 (2019; PubMed 31441825) via AAFP 2020 summary (evaluate anaemia with ferritin, endocrine causes of anovulation, bleeding disorder; ~20% of adolescents with HMB and 33% of hospitalised have a bleeding disorder; anovulation commonest; screening tool 89% sensitivity; acute — high-dose oestrogen OCP 6–8-hourly, tranexamic acid, high-dose progestin; combined TXA + OCP safe; maintenance hormonal therapies incl. LNG-IUS), RCH Melbourne (severe — unstable, symptomatic anaemia, Hb < 100 g/L), Queensland (VWD testing 4–6 weeks after acute episode). Marked: doses, Bhutan context (expert/local). No image used. */
registerPage({
id: "heavy-menstrual-bleeding-adolescent",
title: "Heavy periods in adolescents",
subtitle: "Heavy periods in teenagers are usually from immature, irregular ovulation — but one in five has a bleeding disorder such as von Willebrand disease. Check haemoglobin and ferritin, ask about other bleeding, stop acute bleeding with tranexamic acid or hormones, and treat the iron deficiency.",
age: "Adolescent girls", specs: ["obg","paeds"],
keywords: ["heavy menstrual bleeding adolescent","menorrhagia teenager","von Willebrand adolescent","anovulatory bleeding","heavy periods girl","tranexamic acid periods"],
related: ["aub-adult","haemophilia-vwd","anaemia-child","pcos-adult","adolescent-health","thyroid-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anovulation is the commonest cause; about <b>20% have a bleeding disorder</b> (33% if admitted) (ACOG).${r(1)} Check Hb and ferritin; acute bleeding — tranexamic acid, high-dose combined pill or progestin; admit if unstable or Hb &lt; 100 g/L (ACOG; RCH).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>Anovulation.</p></div>
<div><h4>1 in 5</h4><p>Bleeding disorder.</p></div>
<div><h4>Check</h4><p>Hb, ferritin.</p></div>
<div><h4>Acute</h4><p>TXA, hormones.</p></div>
<div><h4>Admit</h4><p>Hb < 100.</p></div>
<div><h4>Iron</h4><p>For all.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("tranexamic_acid")} and ${dr("coc")} are on the NEML ${LB.loc()}. VWF tests are available only at JDWNRH — send before starting hormones if possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (ACOG)", html: `
${tbl(["Cause", "Note"], [["Anovulation", "Commonest"],["Bleeding disorder", "VWD, platelet disorders"],["Endocrine", "PCOS, thyroid"],["Pregnancy, infection", "If sexually active"]])}
` },

{ id: "patho", title: "Anovulation", html: `
<p>Immature HPO axis → unopposed oestrogen ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "VWD testing timing", html: `
<p>Acute bleeding/oestrogen raise VWF — test 4–6 weeks later (Queensland).</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Flooding, clots, pad changes, bleeding since menarche, other bleeding, family history (ACOG screening tool).</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Feature", "Think"], [["Heavy since menarche", "Bleeding disorder"],["Haemodynamic compromise", "Admit"],["Pregnancy test positive", "Miscarriage/ectopic"]])}
` },

{ id: "invest", title: "Investigations (ACOG)", html: `
<p>FBC, ferritin, pregnancy test, TSH; coagulation and VWF screen if indicated.</p>
` },

{ id: "staging", title: "Adolescent HMB tool", html: `
<p>Enter Hb and tick features: the tool guides acute care and screening (ACOG; RCH).</p>
<div class="calc" data-calc="hmbteen"></div>
` },

{ id: "manage", title: "Management (ACOG)", html: `
<ul><li>${dr("tranexamic_acid")}.</li><li>${dr("coc")} high-dose taper.</li><li>Iron (${dr("ferrous")}).</li><li>Maintenance hormonal therapy.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("tranexamic_acid"), "Can combine with OCP (ACOG via AAFP)"],[dr("ferrous"), "Iron deficiency"]])}
` },

{ id: "populations", title: "Known VWD", html: `
<p>Haematology plan; desmopressin/TXA ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["13-year-old, flooding since first period, Hb 85", "Admit, TXA, bleeding disorder screen"],
["16-year-old, irregular heavy periods, acne", "PCOS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron deficiency, school absence, transfusion ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat Hb/ferritin; review in 3 months ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Teen with heavy periods", [F.s("Hb, stable?"), F.a, F.e("Stop bleeding: TXA/hormones"), F.a, F.e("Screen for bleeding disorder; iron")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Assuming 'normal teenage periods'", "Missed VWD", "Screen"],
["Forgetting iron", "Persistent anaemia", "Ferritin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Anovulation (ACOG).")}
${qa("Intern/MO", "Bleeding disorder proportion?", "~20% (ACOG).")}
${qa("Specialist", "When test VWF?", "4–6 weeks after acute episode.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Committee Opinion 785 (PubMed 31441825) via AAFP 2020; RCH Melbourne adolescent HMB guideline; Queensland paediatric guideline — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["ACOG via AAFP", "<span class='warn'>Search summary</span>", "Core"],
["Doses", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hmbteen"]], "qc")}
` }
]
});
