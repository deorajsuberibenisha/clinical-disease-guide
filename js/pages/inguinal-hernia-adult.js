/* Inguinal and femoral hernia in adults — NEW (batch N-249, 22 Dec 2026). Related: groin-lump-adult, hydrocele-varicocele, bowel-obstruction-adult, acute-abdomen-adult, ventral-hernia-adult, scrotal-swelling-approach, inguinal-hernia-child, surgical-site-infection, general-anaesthesia, chronic-pain. Sources (search summaries): HerniaSurge Group. International guidelines for groin hernia management (Hernia 2018; PubMed 29330835; PMC5809582), endorsed by five continental hernia societies, IEHS and EAES: asymptomatic or minimally symptomatic male inguinal hernia may be managed with watchful waiting (low emergency risk); mesh repair first choice, open or laparo-endoscopic; no single standard technique for all; low-resource settings — high-volume Lichtenstein under local anaesthesia with low-cost mesh; Shouldice first-choice tissue repair; laparo-endoscopic repair suggested for femoral hernias if expertise available; 2023 update (PMC10588975) revised ten chapters. Epidemiology, emergency features, chronic pain rates recalled, marked. Calculator: groinherniacalc. */
registerPage({
id: "inguinal-hernia-adult",
title: "Inguinal and femoral hernia in adults",
subtitle: "Groin hernias are very common: lifetime risk around 27% in men and 3% in women. Indirect inguinal: through the deep ring; can descend into the scrotum; Direct inguinal: through the posterior wall (Hesselbach triangle); Femoral: below and lateral to the pubic tubercle. More common in women. High strangulation risk; Diagnosis is clinical (a cough impulse, reducible lump). Ultrasound is used if uncertain (occult hernia, or groin pain without a lump). MRI is for difficult cases (sportsman's groin). Management (HerniaSurge 2018, updated 2023): Asymptomatic or minimally symptomatic men: watchful waiting is safe (emergency risk is low). Most eventually need surgery for symptoms; Symptomatic: elective repair; Women: repair (femoral hernias are common and often misdiagnosed), preferably laparo-endoscopic; Femoral hernia: timely repair, laparo-endoscopic where expertise allows; emergency if incarcerated; Mesh repair is first choice: open Lichtenstein or laparo-endoscopic (TEP/TAPP). TEP/TAPP is preferred for bilateral, recurrent after open repair, women, or a faster return to activity. Tissue repair (Shouldice) is an option if mesh is declined; Low-resource settings: high-volume Lichtenstein under local anaesthesia with low-cost mesh (including sterilised mosquito-net mesh, shown safe in trials); Emergencies: Incarcerated or obstructed hernia (painful irreducible lump, vomiting, distension); Strangulation (tender, red, systemically unwell, raised lactate); Emergency surgery: do not force reduction if strangulation is suspected (reduction en masse risk); Chronic postoperative inguinal pain affects about 10% (significant in 2–4%). Nerve-sparing technique.",
age: "Adults", specs: ["surg"],
keywords: ["inguinal hernia adult","femoral hernia","groin hernia HerniaSurge","watchful waiting inguinal hernia men","Lichtenstein mesh repair","TEP TAPP laparoscopic hernia","femoral hernia women strangulation","incarcerated strangulated hernia","Shouldice repair","mosquito net mesh low resource","chronic postoperative inguinal pain","occult hernia ultrasound"],
related: ["groin-lump-adult","bowel-obstruction-adult","acute-abdomen-adult","ventral-hernia-adult","scrotal-swelling-approach","inguinal-hernia-child","surgical-site-infection","general-anaesthesia","chronic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Clinical diagnosis (cough impulse); asymptomatic men can watch and wait; symptomatic hernias, women and femoral hernias → repair; mesh first choice (Lichtenstein open, or TEP/TAPP for bilateral/recurrent/women); painful irreducible lump with vomiting or systemic upset = incarceration/strangulation → emergency surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Asymptomatic man</h4><p>Watch.</p></div>
<div><h4>Woman</h4><p>Repair.</p></div>
<div><h4>Femoral</h4><p>Timely repair.</p></div>
<div><h4>Mesh</h4><p>First choice.</p></div>
<div><h4>Bilateral</h4><p>Laparoscopic.</p></div>
<div><h4>Irreducible + pain</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Open Lichtenstein mesh repair under local anaesthesia is performed in district and regional hospitals; laparoscopic repair mainly at JDWNRH — counsel farmers about heavy lifting after repair and emergency signs while waiting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest operations worldwide ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Patent processus vaginalis (indirect) or posterior wall weakness (direct).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Watchful waiting vs early repair in men.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Groin lump, dragging ache, cough impulse.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hydrocele, lymph node, lipoma of cord, saphena varix, femoral aneurysm, undescended testis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound if uncertain.</li><li>Bloods/lactate, CT if obstructed.</li></ul>
` },

{ id: "staging", title: "Hernia tool", html: `
<p>Tick features: the tool suggests urgency and repair approach.</p>
<div class="calc" data-calc="groinherniacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Watch or mesh repair per HerniaSurge.${r(1,2)}</li><li>Emergency repair if complicated.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("bupivacaine")} (local anaesthetic repair); ${dr("cefazolin")} (prophylaxis per local policy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: think femoral.</li><li>Frail/older: local anaesthetic repair.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 70, tender irreducible lump below inguinal ligament, vomiting", "Strangulated femoral — emergency"],["Man 55, small painless hernia", "Watchful waiting option"],["Bilateral hernias", "TEP/TAPP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Strangulation, recurrence, chronic pain, haematoma, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound check; light activity early.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Groin hernia", [F.s("Painful, irreducible, obstructed?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Emergency surgery")], ["No", F.e("Symptomatic/woman/femoral: repair; else watch")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing femoral hernia in women", "Strangulation", "Examine below ligament"],["Forcing reduction of strangulated hernia", "Reduction en masse", "Surgery"],["Watching femoral hernia", "Emergency risk", "Repair"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Femoral hernia lies?", "Below and lateral to pubic tubercle.")}
${qa("Intern/MO", "Asymptomatic man?", "Watchful waiting acceptable.")}
${qa("Specialist", "Low-resource repair?", "Lichtenstein under local, low-cost mesh.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HerniaSurge Group. International guidelines for groin hernia management (Hernia 2018) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29330835/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">HerniaSurge guidelines full text (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5809582" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">HerniaSurge 2023 update (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10588975/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Watchful waiting, mesh, femoral, low-resource", "<span class='warn'>Search summary</span>", "HerniaSurge"],["Epidemiology, emergencies, chronic pain", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "groinherniacalc"]], "qc")}
` }
]
});
