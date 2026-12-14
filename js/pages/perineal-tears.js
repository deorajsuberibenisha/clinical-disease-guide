/* Perineal tears and episiotomy (including obstetric anal sphincter injury) — NEW (batch N-106, 14 Dec 2026).
   Related: intrapartum-emergencies, pph-preg, puerperal-preg, postnatal-care, faecal-incontinence, prolapse-adult, urinary-incontinence-adult,
   female-sexual-dysfunction.
   Sources read: Bhutan STG 2024 — no perineal repair section (searched). Merck Manual Professional, Management of spontaneous vaginal
   delivery (degrees of laceration: first shallow, second deeper, third into anal sphincter, fourth through sphincter and rectal lining;
   episiotomy not routine, done when third/fourth-degree laceration anticipated or delivery must be expedited; mediolateral less
   extension to sphincter; ~35% dyspareunia after episiotomy) and Postpartum care (NSAIDs/acetaminophen after significant laceration;
   sitz baths; avoid constipation; catheterise over-distended bladder). Marked: 3a/3b/3c sub-classification (RCOG), rectal exam rule,
   repair technique, antibiotics and laxatives after OASI, follow-up, next-birth counselling, prevention (expert). No image used. */
registerPage({
id: "perineal-tears",
title: "Perineal tears and episiotomy",
subtitle: "Most women giving birth vaginally for the first time have some perineal tear. Most are first or second degree and heal well after a good repair. Tears into the anal sphincter (third and fourth degree) are easily missed and cause lasting incontinence unless recognised and repaired properly in theatre.",
age: "Women after vaginal birth", specs: ["obg"],
keywords: ["perineal tear", "perineal laceration", "episiotomy", "third-degree tear", "fourth-degree tear", "OASI", "obstetric anal sphincter injury", "perineal repair", "perineal wound infection", "perineal pain", "mediolateral episiotomy"],
related: ["intrapartum-emergencies", "pph-preg", "puerperal-preg", "postnatal-care", "faecal-incontinence", "prolapse-adult", "urinary-incontinence-adult", "female-sexual-dysfunction"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify every tear after a <b>rectal examination</b>: 1st (skin), 2nd (muscle), 3rd (anal sphincter: 3a/3b/3c), 4th (rectal lining) (Merck; RCOG subtypes ${LB.exp()}).${r(1)} Repair 1st/2nd degree in the labour room; <b>3rd/4th degree in theatre</b> with antibiotics and laxatives ${LB.exp()}. Episiotomy is not routine (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Examine</h4><p>Rectal exam always.</p></div>
<div><h4>1st–2nd</h4><p>Repair in labour room.</p></div>
<div><h4>3rd–4th</h4><p>Theatre repair.</p></div>
<div><h4>After</h4><p>Antibiotic, laxative.</p></div>
<div><h4>Episiotomy</h4><p>Selective, mediolateral.</p></div>
<div><h4>6–12 weeks</h4><p>Ask about continence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers perineal repair ${r(2)}. Most births are in hospitals; health assistants and midwives repair 1st/2nd degree tears and refer sphincter injuries to district or referral hospitals ${LB.loc()}. ${dr("lactulose")}, ${dr("coamoxiclav")}, and ${dr("metronidazole")} are on the NEML; cefuroxime is not listed — use co-amoxiclav or a locally available cephalosporin with metronidazole ${LB.loc()} ${r(2)}. Women rarely report incontinence unless asked — ask at the postnatal visit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Classification", html: `
${tbl(["Degree", "Injury (Merck; RCOG subtypes expert)"], [
["1st", "Perineal skin and/or vaginal mucosa"],
["2nd", "Perineal muscles, sphincter intact"],
["3a", "< 50% of external anal sphincter thickness"],
["3b", "> 50% of external anal sphincter"],
["3c", "External and internal anal sphincter"],
["4th", "Sphincter complex and rectal mucosa"]])}
` },

{ id: "patho", title: "Risk factors", html: `
${F.chart("OASI risk (expert)", [F.b([["Mother", F.e("First vaginal birth, Asian ethnicity")], ["Baby", F.e("Weight > 4 kg, occipito-posterior, shoulder dystocia")], ["Delivery", F.e("Forceps (> vacuum), midline episiotomy, prolonged 2nd stage")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Merck / current", "This guide"], [
["Routine episiotomy", "All first births", "Not routine", "Selective, mediolateral (60°)"],
["Repair of small 2nd-degree tears", "Leave", "Suture if muscle involved", "Suture"],
["Antibiotics after OASI", "—", "Reduce wound infection", "Give " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment after birth", html: `
<ul>
<li>Good light, analgesia, lithotomy; inspect vagina, perineum, cervix if bleeding.</li>
<li>Rectal examination with 'pill-rolling' of sphincter between finger and thumb ${LB.exp()}.</li>
<li>Count swabs/needles; check estimated blood loss.</li>
</ul>
` },

{ id: "ddx", title: "Other causes of perineal pain after birth", html: `
${tbl(["Condition", "Clue"], [
["Vulval/paravaginal haematoma", "Severe pain, swelling, shock"],
["Wound infection/dehiscence", "Fever, discharge, gaping"],
["Haemorrhoids", "Anal lumps (see haemorrhoids-adult)"],
["Urinary retention", "Palpable bladder"]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>Hb after significant blood loss; wound swab if infected; endoanal ultrasound/anorectal manometry for symptoms after OASI where available ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Perineal tear tool", html: `
<p>Select the degree and tick problems: the tool gives repair setting, aftercare and follow-up (Merck; expert).</p>
<div class="calc" data-calc="perineal3"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Repair</h4>
<ul>
<li>1st degree: suture if gaping or bleeding ${LB.exp()}.</li>
<li>2nd degree: lidocaine; continuous absorbable suture for vagina, muscle and subcuticular skin ${LB.exp()}.</li>
<li>3rd/4th degree: theatre, spinal/general anaesthesia, experienced operator; rectal mucosa, internal sphincter, external sphincter (overlap or end-to-end) ${LB.exp()}.</li>
</ul>
<h4>After (Merck; expert)</h4>
<ul>
<li>${dr("paracetamol")} and ${dr("ibuprofen")}; ice packs, sitz baths ${r(1)}.</li>
<li>OASI: ${dr("cefuroxime")} + ${dr("metronidazole")} or ${dr("coamoxiclav")} ${LB.exp()}; ${dr("lactulose")} ~10 days; catheter until mobile.</li>
<li>Pelvic floor exercises; avoid constipation.</li>
</ul>
<h4>Prevention</h4>
<ul><li>Controlled delivery of the head, warm perineal compresses, mediolateral episiotomy when indicated ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Use"], [
["Lidocaine 1%", "Up to 20 mL infiltration", "Repair"],
[dr("cefuroxime") + " + " + dr("metronidazole"), "1.5 g + 500 mg IV, then oral 5–7 days", "OASI " + LB.exp()],
[dr("coamoxiclav"), "625 mg three times daily × 5–7 days", "OASI alternative " + LB.exp()],
[dr("lactulose"), "15 mL twice daily × 10 days", "Soft stools " + LB.exp()],
[dr("paracetamol") + " / " + dr("ibuprofen"), "Standard", "Pain (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Previous OASI", "Counsel next birth; caesarean if symptomatic or abnormal tests " + LB.exp()],
["FGM/scarring", "Not common in Bhutan; anterior episiotomy if needed " + LB.exp()],
["Anaemic women", "Poor healing — treat anaemia (see anaemia-preg)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Health centre birth, 3b tear found", "Cover, analgesia, antibiotics; refer for theatre repair within hours"],
["Day 5: repair broken down, infected", "Antibiotics, wound care; secondary repair later"],
["Faecal urgency at 6 weeks", "Refer; pelvic floor physio"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Pain, dyspareunia (~35% after episiotomy)", "Merck"],
["Faecal/flatus incontinence after OASI", LB.exp()],
["Infection, dehiscence, fistula", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Postnatal check; OASI review at 6–12 weeks ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("After vaginal birth", [F.s("Inspect + rectal exam"), F.a, F.d("Sphincter involved?"), F.a, F.b([["No", F.e("Repair 1st/2nd in labour room")], ["Yes", F.e("Theatre repair; antibiotics; laxatives; 6–12 wk review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No rectal exam", "Missed OASI → incontinence", "Examine every tear"],
["Midline episiotomy", "Extends into sphincter", "Mediolateral 60°"],
["Not asking about continence", "Silent suffering", "Ask at postnatal check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define a third-degree tear.", "Extends into the anal sphincter (Merck).")}
${qa("Intern/MO", "Is episiotomy routine?", "No — selective (Merck).")}
${qa("Specialist", "Aftercare for OASI?", "Antibiotics, laxatives, analgesia, physiotherapy, follow-up " + LB.exp())}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Management of spontaneous vaginal delivery; Postpartum care. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/labor-and-delivery/management-of-spontaneous-vaginal-delivery" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section; drugs listed"],
["Merck vaginal delivery + postpartum care", "<span class='pass'>Read directly</span>", "Degrees, episiotomy, aftercare"],
["3a–c, repair technique, OASI antibiotics/laxatives, next birth", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "perineal3"]], "qc")}` }
]
});
