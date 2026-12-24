/* Common symptoms of pregnancy (heartburn, constipation, cramps, oedema, back pain) — NEW (batch N-361, 22 Dec 2026). Related: antenatal-care, hyperemesis-preg, pelvic-girdle-pain-pregnancy, haemorrhoids-adult, carpal-tunnel-adult, gerd-adult, varicose-veins-adult, preeclampsia-preg, cholestasis-pregnancy, prescribing-pregnancy. Sources (search summaries): NICE NG201 Antenatal care (2021, updated; replaces CG62/2003 common symptoms chapter — heartburn, constipation, haemorrhoids, varicose veins); Patient.info Common problems in pregnancy (heartburn 30–50%, lifestyle, antacids, omeprazole if severe; constipation 11–38%, fibre/fluids; haemorrhoids 25–35% second/third trimester); Australian Government fact sheet Common conditions during pregnancy (2025); Queensland Health common discomforts; Cochrane review on haemorrhoids in pregnancy (PMC2907947 — fibre/fluid evidence uncertain). Cramps, pelvic/back pain, carpal tunnel, oedema, red flags recalled, marked. Calculator: pregsxcalc. */
registerPage({
id: "pregnancy-common-symptoms",
title: "Common symptoms of pregnancy (heartburn, constipation, cramps, oedema, back pain)",
subtitle: "Common physiological symptoms (via search summary): Heartburn: 17–50%. Lifestyle (small meals, avoid lying down after eating), then antacids or alginates; a PPI if severe; Constipation: 11–38%. Fibre and fluids; Haemorrhoids: 25–35%, mostly second and third trimesters; avoid straining; Varicose veins; NICE NG201 antenatal care covers these. Recalled: Leg cramps: stretching; magnesium evidence is weak; Back and pelvic girdle pain: physiotherapy; Carpal tunnel: wrist splints; Dependent oedema is common; Pruritus, headache, visual disturbance, RUQ pain and sudden swelling are red flags for cholestasis or pre-eclampsia;",
age: "Pregnant women", specs: ["obg"],
keywords: ["common symptoms of pregnancy","heartburn pregnancy","constipation pregnancy","haemorrhoids pregnancy","leg cramps pregnancy","back pain pregnancy","carpal tunnel pregnancy","oedema pregnancy","varicose veins pregnancy","antacid alginate pregnancy","NICE antenatal care","red flags pregnancy"],
related: ["antenatal-care","hyperemesis-preg","pelvic-girdle-pain-pregnancy","haemorrhoids-adult","carpal-tunnel-adult","gerd-adult","varicose-veins-adult","preeclampsia-preg","cholestasis-pregnancy","prescribing-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Heartburn, constipation, piles, leg cramps, backache, ankle swelling and tingling hands are common, normal parts of pregnancy that respond to simple advice — small frequent meals and antacids or alginates for heartburn, fibre, fluids and lactulose for constipation, stretching for cramps, physiotherapy for back and pelvic pain, wrist splints for carpal tunnel — but sudden swelling of face or hands, headache, visual changes or upper abdominal pain mean pre-eclampsia until proven otherwise, and itching of palms and soles needs bile acids for obstetric cholestasis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Heartburn</h4><p>Antacid/alginate.</p></div>
<div><h4>Constipation</h4><p>Fibre, lactulose.</p></div>
<div><h4>Cramps</h4><p>Stretching.</p></div>
<div><h4>Back/pelvis</h4><p>Physio.</p></div>
<div><h4>Swelling + headache</h4><p>Pre-eclampsia.</p></div>
<div><h4>Itchy palms</h4><p>Bile acids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ANC visits at BHUs are the right time to ask about these symptoms; antacids and lactulose are available, and BP plus urine dipstick should be checked whenever swelling or headache is reported ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hormonal (progesterone) and mechanical effects (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Smooth muscle relaxation, uterine pressure, fluid retention, ligament laxity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Magnesium for cramps; fibre for haemorrhoids.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timing by trimester; relation to meals, posture.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-eclampsia, ICP, DVT (unilateral swelling), UTI, appendicitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP, urine dipstick; bile acids/LFT if itch; Doppler if unilateral swelling.</li></ul>
` },

{ id: "staging", title: "Pregnancy symptom tool", html: `
<p>Enter symptoms: the tool gives advice and flags.</p>
<div class="calc" data-calc="pregsxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance, lifestyle, safe medicines.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("antacid")}; ${dr("famotidine")} or omeprazole if severe; ${dr("lactulose")} or ${dr("ispaghula")}; ${dr("paracetamol")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple pregnancy: symptoms often worse.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache + swelling, 34 weeks", "BP, urine, pre-eclampsia bloods"],["Unilateral calf swelling", "DVT — Doppler"],["Itch palms/soles", "Bile acids, LFT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosed haemorrhoids, sleep loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Routine ANC.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnancy symptom", [F.s("Check red flags"), F.a, F.d("Red flag?"), F.b([["Yes", F.e("Same-day obstetric assessment")], ["No", F.e("Lifestyle + safe medicines")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing headache as normal", "Missed pre-eclampsia", "BP and urine"],["Ignoring itch", "Missed ICP", "Bile acids"],["Avoiding all medicines", "Suffering", "Safe options"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line heartburn?", "Lifestyle, antacid/alginate.")}
${qa("Intern/MO", "Itchy palms?", "Obstetric cholestasis.")}
${qa("Specialist", "Sudden facial oedema?", "Pre-eclampsia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG201 antenatal care (via search summary). <a href="https://nice.org.uk/guidance/ng201/resources/antenatal-care-pdf-66143709695941" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Patient.info common problems in pregnancy (via search summary). <a href="https://patient.info/doctor/common-problems-in-pregnancy-pro" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">Australian Government common conditions in pregnancy (via search summary). <a href="https://www.health.gov.au/sites/default/files/2025-09/fact-sheet-common-conditions-during-pregnancy.pdf" target="_blank" rel="noopener">health.gov.au</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Heartburn, constipation, piles", "<span class='warn'>Search summary</span>", "NICE/Patient"],["Cramps, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pregsxcalc"]], "qc")}
` }
]
});
