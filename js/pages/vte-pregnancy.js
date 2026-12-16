/* Venous thromboembolism in pregnancy and the puerperium — NEW (batch N-123, 16 Dec 2026).
   Related: vte-adult, cerebral-venous-thrombosis, antiphospholipid-syndrome, postnatal-care, puerperal-preg, prescribing-pregnancy.
   Sources read: Merck Manual Professional, Thromboembolic disorders in pregnancy (Jul 2026 — leading cause of maternal mortality; stasis and
   hypercoagulability; most occur postpartum from delivery trauma; risk for 6 weeks after delivery; caesarean increases risk; calf oedema can
   mimic Homans; septic pelvic thrombophlebitis; D-dimer useful only if negative; Doppler for DVT, helical CT for PE (less radiation than V/Q);
   LMWH treatment, avoid warfarin; thrombolysis indications same; IVC filter for recurrent PE; previous VTE/thrombophilia — prophylactic LMWH e.g.
   enoxaparin 40 mg daily from pregnancy diagnosis to 6 weeks postpartum). Marked: weight-band doses, risk-factor counting, durations (expert,
   based on RCOG GTG 37a — not read). No image used. */
registerPage({
id: "vte-pregnancy",
title: "Blood clots (VTE) in pregnancy and after birth",
subtitle: "Deep vein thrombosis and pulmonary embolism are a leading cause of maternal death, and most happen in the six weeks after birth. Assess risk at booking, admission and delivery, give low-molecular-weight heparin to women at high risk, and scan rather than guess when a pregnant woman has a swollen leg or sudden breathlessness.",
age: "Pregnant and postpartum women", specs: ["obg", "medicine"],
keywords: ["VTE in pregnancy", "DVT in pregnancy", "pulmonary embolism pregnancy", "thromboprophylaxis pregnancy", "enoxaparin pregnancy", "postpartum DVT", "LMWH pregnancy", "septic pelvic thrombophlebitis"],
related: ["vte-adult", "cerebral-venous-thrombosis", "antiphospholipid-syndrome", "postnatal-care", "puerperal-preg", "prescribing-pregnancy"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">VTE is a leading cause of maternal death; <b>most occur postpartum</b>, with risk for 6 weeks (Merck).${r(1)} D-dimer helps only if negative; Doppler for DVT, CT for PE (Merck). Treat with <b>LMWH</b>, never warfarin in pregnancy; previous VTE or thrombophilia → prophylactic LMWH to 6 weeks postpartum (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Peak</h4><p>Postpartum.</p></div>
<div><h4>DVT</h4><p>Doppler.</p></div>
<div><h4>PE</h4><p>CT.</p></div>
<div><h4>Treat</h4><p>LMWH.</p></div>
<div><h4>Warfarin</h4><p>Not in pregnancy.</p></div>
<div><h4>High risk</h4><p>Prophylaxis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("enoxaparin")} and ${dr("heparin_ufh")} are on the NEML ${LB.loc()}. CT pulmonary angiography is available at JDWNRH and regional referral hospitals; Doppler at most hospitals with ultrasound ${LB.loc()}. Long road journeys after caesarean and dehydration at altitude add risk ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `${tbl(["Factor", "Source"], [
["Previous VTE, thrombophilia", "Merck"],["Caesarean", "Merck"],["Obesity, age > 35, immobility, pre-eclampsia, PPH, infection, hyperemesis", LB.exp()]])}` },

{ id: "patho", title: "Why pregnancy (Merck)", html: `<p>Venous stasis, hypercoagulability, vascular trauma at delivery ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["Imaging for PE", "V/Q", "CTPA (Merck)", "CTPA where available"]])}` },

{ id: "presentation", title: "Presentation (Merck)", html: `<ul><li>Leg swelling, pain — but calf oedema and cramp are common normally.</li><li>Breathlessness, chest pain, tachycardia; may be minimal.</li><li>Postpartum fever unresponsive to antibiotics: septic pelvic thrombophlebitis.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [
["Physiological oedema", "Bilateral"],["Cellulitis", "Red, hot"],["Peripartum cardiomyopathy", "Orthopnoea"],["Amniotic fluid embolism", "Collapse in labour " + LB.exp()]])}` },

{ id: "invest", title: "Investigations (Merck)", html: `${tbl(["Test", "Note"], [
["D-dimer", "Useful only if negative"],["Compression Doppler", "DVT"],["CTPA", "PE"],["CT/MRI", "Septic pelvic thrombophlebitis"]])}` },

{ id: "staging", title: "VTE-pregnancy tool", html: `
<p>Choose the question and tick risk factors: the tool advises prophylaxis or work-up and LMWH dose (Merck; weight bands expert).</p>
<div class="calc" data-calc="vtepreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>Treatment: ${dr("enoxaparin")} 1 mg/kg twice daily (expert dose) for pregnancy and ≥ 6 weeks postpartum (Merck: LMWH).</li>
<li>Prophylaxis: enoxaparin 40 mg daily (Merck), adjusted for weight ${LB.exp()}.</li>
<li>Massive PE: thrombolysis as non-pregnant (Merck).</li>
<li>Labour: stop prophylactic LMWH at onset; no neuraxial block within 12 h (prophylactic) / 24 h (treatment) ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [
[dr("enoxaparin"), "Does not cross placenta (Merck)"],[dr("heparin_ufh"), "Near delivery, renal failure " + LB.exp()],[dr("warfarin"), "Avoid in pregnancy; OK breastfeeding (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [
["Mechanical valve", "Specialist (see heart-disease-pregnancy)"],["Antiphospholipid syndrome", "LMWH + aspirin " + LB.exp()]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["Swollen left leg at 30 weeks", "Doppler; LMWH if delay"],["Day 5 after caesarean, breathless", "CTPA"],["Previous DVT on pill", "Prophylaxis whole pregnancy"]])}` },

{ id: "complications", title: "Complications", html: `<p>Maternal death, post-thrombotic syndrome, bleeding on LMWH ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review anticoagulation at 6 weeks postpartum; plan future pregnancies (Merck).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Suspected VTE in pregnancy", [F.s("Start LMWH if delay"), F.a, F.b([["Leg", F.e("Doppler")], ["Chest", F.e("CTPA")]]), F.a, F.e("Confirmed: LMWH to ≥ 6 weeks postpartum")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on D-dimer", "Normally raised", "Scan"],["Stopping prophylaxis at discharge", "Postpartum risk", "6 weeks"],["Warfarin in pregnancy", "Embryopathy", "LMWH"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When is VTE risk highest?", "Postpartum (Merck).")}
${qa("Intern/MO", "Imaging for PE?", "Helical CT (Merck).")}
${qa("Specialist", "Prophylaxis after previous VTE?", "LMWH from pregnancy diagnosis to 6 weeks postpartum (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Thromboembolic disorders in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/thromboembolic-disorders-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],["Weight bands, durations", "<span class='warn'>Expert (RCOG not read)</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vtepreg"]], "qc")}` }
]
});
