/* Stillbirth (intrauterine fetal death) — NEW (batch N-124, 16 Dec 2026).
   Related: miscarriage-preg, aph-preg, preeclampsia-preg, fetal-growth-restriction, reduced-fetal-movements, death-certification, postnatal-care.
   Sources read: Merck Manual Professional, Stillbirth (Nov 2026 — fetal death ≥ 20 weeks (US) or > 28 weeks (WHO); ~2 million/year worldwide;
   previous stillbirth raises risk; causes maternal (pre-eclampsia, trauma, thrombotic disorders, diabetes, thyroid, obesity, tobacco and substance
   use, sepsis, age), placental (abruption, chorioamnionitis, fetomaternal haemorrhage, TTTS, cord accidents, insufficiency, vasa praevia), fetal
   (chromosomal, genetic, malformations, alloimmune, hydrops, multiples, infection); retained for weeks → DIC; tests listed; hereditary
   thrombophilia testing not routine; evacuation with oxytocin/misoprostol or D&E; postdelivery care as live birth; emotional support).
   Marked: misoprostol doses, anti-D, cabergoline, Bhutan registration (expert/local). No image used. */
registerPage({
id: "stillbirth",
title: "Stillbirth (fetal death in the womb)",
subtitle: "When a baby dies before birth, the mother needs safe delivery, checks for dangerous causes such as abruption, infection or clotting problems, a search for the cause, and kind, unhurried support. Most families want to see and hold their baby and to understand why it happened.",
age: "Pregnant women", specs: ["obg"],
keywords: ["stillbirth", "intrauterine fetal death", "IUFD", "fetal demise", "dead baby in womb", "macerated stillbirth", "fresh stillbirth", "perinatal loss"],
related: ["miscarriage-preg", "aph-preg", "preeclampsia-preg", "fetal-growth-restriction", "reduced-fetal-movements", "death-certification", "postnatal-care"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Stillbirth is fetal death ≥ 20 weeks (US) or &gt; 28 weeks (WHO) (Merck).${r(1)} Causes are maternal, placental or fetal; often none is found (Merck). A fetus retained for weeks can cause <b>DIC</b> (Merck). Deliver (oxytocin, misoprostol or D&E), investigate, and support the parents (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Ultrasound.</p></div>
<div><h4>Danger</h4><p>Abruption, sepsis.</p></div>
<div><h4>Clotting</h4><p>Check.</p></div>
<div><h4>Deliver</h4><p>Misoprostol.</p></div>
<div><h4>Cause</h4><p>Tests.</p></div>
<div><h4>Support</h4><p>Grief.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stillbirths are reviewed through the national maternal and perinatal death surveillance ${LB.loc()}. ${dr("misoprostol")} and ${dr("oxytocin")} are on the NEML ${LB.loc()}. Families may wish to perform rites — allow time with the baby and respect religious practice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `${tbl(["Type", "Examples"], [
["Maternal", "Pre-eclampsia, diabetes, thyroid, obesity, smoking, sepsis, trauma, thrombotic disorders"],
["Placental", "Abruption, chorioamnionitis, cord accidents, insufficiency, vasa praevia"],
["Fetal", "Chromosomal, malformations, infection, hydrops, twins"]])}` },

{ id: "patho", title: "DIC", html: `<p>Tissue factor from a retained dead fetus consumes clotting factors (Merck; mechanism expert).</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["Immediate vs delayed induction", "Immediate", "Wait up to 48 h if well", "Her choice if no danger signs " + LB.exp()]])}` },

{ id: "presentation", title: "Presentation", html: `<ul><li>No movements, no fetal heart; may present with bleeding, pain, fever or labour ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Urgent situations", html: `${tbl(["Situation", "Clue"], [
["Abruption", "Pain, bleeding, tense uterus"],["Sepsis", "Fever, offensive liquor"],["Pre-eclampsia/HELLP", "BP"],["Uterine rupture", "Previous caesarean"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations (Merck)", html: `${tbl(["Test", "Purpose"], [
["Baby and placenta examination, autopsy, karyotype", "Cause"],["CBC, Kleihauer", "Anaemia, fetomaternal haemorrhage"],["Antiphospholipid, TSH, HbA1c", "Maternal"],["TORCH, RPR", "Infection"],["Clotting", "DIC"]])}` },

{ id: "staging", title: "Stillbirth tool", html: `
<p>Enter gestation and days, tick features: the tool gives the plan (Merck).</p>
<div class="calc" data-calc="stillcheck"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>Delivery: ${dr("misoprostol")} induction (doses by gestation — FIGO/expert); ${dr("oxytocin")} later; D&E early (Merck).</li>
<li>Correct DIC with blood products (Merck).</li>
<li>${dr("anti_d")} if Rh negative ${LB.exp()}.</li>
<li>Lactation suppression, grief support, follow-up (Merck).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [
[dr("misoprostol"), "Lower doses with previous caesarean " + LB.exp()],[dr("oxytocin"), "Augmentation"],[dr("anti_d"), "Rh negative"]])}` },

{ id: "populations", title: "Next pregnancy", html: `<p>Higher risk of recurrence (Merck) — early booking, aspirin if placental cause, growth scans, delivery planning ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["IUFD 36 weeks, pain and bleeding", "Abruption — clotting, deliver"],["IUFD 4 weeks ago, gum bleeding", "DIC — blood products"],["Previous caesarean, IUFD 30 weeks", "Low-dose misoprostol, senior"]])}` },

{ id: "complications", title: "Complications", html: `<p>DIC, infection, haemorrhage, depression (Merck; depression expert).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>6–8 weeks: results, mental health, contraception, next pregnancy plan ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("No fetal heart", [F.s("Confirm by ultrasound"), F.a, F.e("Exclude abruption, sepsis, DIC"), F.a, F.e("Deliver; investigate; support")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["No clotting check", "DIC missed", "Check"],["Rushing parents", "Trauma", "Time with baby"],["No follow-up", "Cause unexplained", "Review"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO definition?", "Fetal death after 28 weeks (Merck).")}
${qa("Intern/MO", "Complication of retained dead fetus?", "DIC (Merck).")}
${qa("Specialist", "Routine hereditary thrombophilia testing?", "Not recommended (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Stillbirth. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/stillbirth" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],["Doses, Bhutan surveillance", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stillcheck"]], "qc")}` }
]
});
