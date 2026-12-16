/* Reduced fetal movements — NEW (batch N-124, 16 Dec 2026).
   Related: antenatal-care, fetal-growth-restriction, stillbirth, preeclampsia-preg, dm-pregnancy, induction-prolonged-pregnancy.
   Sources (search summaries of NHS guidelines citing RCOG Green-top Guideline 57 — NHS GGC Right Decisions, All Wales Altered Fetal Movements,
   Greater Manchester, SESLHD NSW): any change, reduction or cessation → immediate assessment; CTG and ultrasound (liquor, growth, anatomy) after
   28 weeks; separate pathways before 24, 24–26/28 weeks; recurrent RFM → consultant-led care; sleep cycles rarely > 90 min; home Dopplers not
   advised; advice to monitor movements may increase anxiety. Merck Stillbirth for risk factors. RCOG GTG 57 itself not read. Marked: risk-factor
   ultrasound and delivery decisions (expert). No image used. */
registerPage({
id: "reduced-fetal-movements",
title: "Reduced fetal movements",
subtitle: "A baby that moves less can be a baby in trouble — reduced movements often come before stillbirth. Every pregnant woman should know to come in the same day if movements slow down or change, and every clinic should listen for the heart, check growth and, after 28 weeks, do a CTG.",
age: "Pregnant women", specs: ["obg"],
keywords: ["reduced fetal movements", "decreased fetal movements", "baby not moving", "RFM", "fetal kicks", "fetal movement counting", "altered fetal movements"],
related: ["antenatal-care", "fetal-growth-restriction", "stillbirth", "preeclampsia-preg", "dm-pregnancy", "induction-prolonged-pregnancy"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Any reduction, change or stop in movements needs <b>same-day assessment</b>; after 28 weeks CTG plus ultrasound (growth, liquor) when indicated; recurrent episodes need consultant care (NHS guidelines citing RCOG).${r(1)} Sleep cycles rarely last &gt; 90 minutes; do not rely on home Dopplers (via summary).${r(1)}</p>
<div class="glance">
<div><h4>Come</h4><p>Same day.</p></div>
<div><h4>Listen</h4><p>Fetal heart.</p></div>
<div><h4>≥ 28 wk</h4><p>CTG.</p></div>
<div><h4>Scan</h4><p>Risk factors.</p></div>
<div><h4>Recurrent</h4><p>Consultant.</p></div>
<div><h4>Home Doppler</h4><p>No.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CTG is available in hospitals with labour rooms; BHUs can auscultate with Pinard/Doppler and refer ${LB.loc()}. Rural women may wait for the next ANC visit — counsel at every visit to come the same day ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Why it matters", html: `<p>RFM is associated with FGR, placental insufficiency and stillbirth (Merck causes; association expert).</p>` },

{ id: "patho", title: "Mechanism", html: `<p>Hypoxic fetus conserves energy by reducing movement ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["Kick counting (e.g. 10 movements)", "Used", "Not routinely; may raise anxiety (summary)", "Know your baby's pattern " + LB.exp()]])}` },

{ id: "presentation", title: "History", html: `<ul><li>Duration, pattern change, risk factors, bleeding, pain, BP ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Risk factors", html: `${tbl(["Factor", "Note"], [
["FGR / small fundal height", "Scan"],["Hypertension, diabetes", "Scan"],["Previous stillbirth, smoking, age", "Merck"],["Anterior placenta, obesity", "Fewer felt movements " + LB.exp()]])}` },

{ id: "invest", title: "Assessment", html: `${tbl(["Test", "When"], [
["Fetal heart auscultation", "All"],["CTG", "≥ 28 weeks"],["Ultrasound growth/liquor", "Risk factors, recurrent, abnormal CTG"]])}` },

{ id: "staging", title: "RFM tool", html: `
<p>Enter weeks and heart findings and tick risks: the tool gives the pathway (NHS/RCOG via summary).</p>
<div class="calc" data-calc="rfmcheck"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Normal: reassure, return immediately if recurs (summary).</li><li>Abnormal CTG/scan: obstetric decision on delivery ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `<p>No drug treatment; ${dr("aspirin")} in next pregnancy if placental disease ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [["Before 24 weeks", "Auscultate, reassure"],["Twins", "Specialist " + LB.exp()]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["34 weeks, second episode", "CTG, scan, consultant"],["Waited 2 days to report", "Same-day assessment; counsel"],["No heart heard at BHU", "Urgent scan"]])}` },

{ id: "complications", title: "If missed", html: `<p>Stillbirth ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Routine ANC if normal ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Reduced movements", [F.s("Heart heard?"), F.a, F.b([["No", F.e("Urgent scan")], ["Yes", F.d("≥ 28 weeks?")]]), F.a, F.e("CTG ± scan; recurrent → consultant")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Come next week'", "Stillbirth", "Same day"],["Home Doppler reassurance", "False reassurance", "Advise against"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test after 28 weeks?", "CTG.")}
${qa("Intern/MO", "Recurrent RFM?", "Consultant care and ultrasound.")}
${qa("Specialist", "Fetal sleep cycle length?", "Rarely > 90 min.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">NHS Greater Glasgow and Clyde, All Wales, Greater Manchester and SESLHD reduced fetal movement guidelines (citing RCOG Green-top Guideline 57), via search summaries; Merck Manual Professional, Stillbirth.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NHS guidelines", "<span class='warn'>Search summaries</span>", "Pathway"],["RCOG GTG 57", "<span class='warn'>Not read</span>", "Check current"],["Calculator", "<span class='pass'>Tested</span>", "rfmcheck"]], "qc")}` }
]
});
