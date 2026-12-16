/* Fever in pregnancy and after birth (including maternal sepsis) — NEW (batch N-125, 16 Dec 2026).
   Related: puerperal-preg, sepsis-adult, uti-preg, listeriosis, malaria-pregnancy, mastitis-preg, vte-pregnancy, fever-approach.
   Sources read: Merck Manual Professional, Infectious disease in pregnancy (Jul 2026 — common infections usually uncomplicated but some raise
   maternal/fetal risk; evaluate and treat symptomatic women promptly; congenital infections (syphilis, CMV, rubella, toxoplasmosis, HSV, HBV);
   listeriosis — gastroenteritis in third trimester, intra-amniotic infection, miscarriage/preterm/stillbirth, penicillins; genital infections
   and preterm birth; antivirals for herpes safe; antimicrobials only if indicated and safe). Marked: sepsis criteria, antibiotic regimens,
   fever-neural tube association (expert). No image used. */
registerPage({
id: "fever-pregnancy",
title: "Fever in pregnancy and after birth",
subtitle: "Sepsis is a leading cause of maternal death, and pregnant women can look well until they suddenly collapse. Take every fever seriously: check pulse, breathing and blood pressure, find the source — urine, chest, uterus, breast, wound, malaria, listeria — and give antibiotics within an hour if sepsis is possible.",
age: "Pregnant and postpartum women", specs: ["obg", "id", "emerg"],
keywords: ["fever in pregnancy", "maternal sepsis", "postpartum fever", "puerperal fever", "chorioamnionitis", "pyrexia pregnancy", "endometritis"],
related: ["puerperal-preg", "sepsis-adult", "uti-preg", "listeriosis", "malaria-pregnancy", "mastitis-preg", "vte-pregnancy", "fever-approach"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pregnant women with symptoms of infection should be evaluated and treated promptly (Merck).${r(1)} Think urine, chest, uterus (chorioamnionitis, endometritis), breast, wound, listeria, malaria. Suspected sepsis: antibiotics, cultures, fluids within 1 hour ${LB.exp()}.</p>
<div class="glance">
<div><h4>Obs</h4><p>Pulse, RR, BP.</p></div>
<div><h4>Sepsis</h4><p>1 hour.</p></div>
<div><h4>Uterus</h4><p>Liquor, lochia.</p></div>
<div><h4>Urine</h4><p>Pyelonephritis.</p></div>
<div><h4>Listeria</h4><p>Ampicillin.</p></div>
<div><h4>Fever</h4><p>Paracetamol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Maternal sepsis features in Bhutan's maternal death reviews ${LB.loc()}. ${dr("ampicillin")}, ${dr("gentamicin")}, ${dr("metronidazole")}, ${dr("ceftriaxone")} are available at district hospitals ${LB.loc()}. In southern districts test for malaria; consider scrub typhus and dengue in season ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Sources", html: `${tbl(["Antenatal", "Postpartum"], [["UTI/pyelonephritis, chorioamnionitis, listeria, influenza, malaria", "Endometritis, wound, perineum, mastitis, VTE, UTI"]])}<p>Merck; ${LB.exp()}</p>` },

{ id: "patho", title: "Why dangerous", html: `<p>Physiological tachycardia and vasodilatation mask early sepsis; deterioration is fast ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["Sepsis screen", "qSOFA", "Obstetric early warning score", "Obstetric observations " + LB.exp()]])}` },

{ id: "presentation", title: "Assessment", html: `<ul><li>Full observations, urine, chest, abdomen/uterus, breasts, wounds, legs, fetal heart ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Do not miss", html: `${tbl(["Condition", "Clue"], [["Group A strep sepsis", "Severe pain, rapid collapse " + LB.exp()],["Chorioamnionitis", "Tender uterus, fetal tachycardia"],["Listeriosis", "Gastroenteritis, third trimester (Merck)"],["Malaria", "Travel/south"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Blood cultures, lactate", "Before antibiotics"],["Urine culture", "All"],["Malaria RDT", "Risk areas"],["High vaginal swab", "Uterine source"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "Fever-pregnancy tool", html: `
<p>Enter observations and tick features: the tool flags sepsis and likely source (Merck; expert criteria).</p>
<div class="calc" data-calc="feverpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>Sepsis: ${dr("ampicillin")} + ${dr("gentamicin")} + ${dr("metronidazole")}, or ${dr("ceftriaxone")} + metronidazole ${LB.exp()}.</li>
<li>Listeria: ampicillin (Merck: penicillins).</li>
<li>Source control: deliver for chorioamnionitis, evacuate retained products ${LB.exp()}.</li>
<li>${dr("paracetamol")} for fever ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("ampicillin"), "Listeria, GBS"],[dr("gentamicin"), "Once daily"],[dr("aciclovir"), "Herpes — safe (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [["After caesarean", "Wound, endometritis"],["HIV", "Opportunistic infections"]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Day 3 postpartum, 39 °C, HR 125", "Sepsis bundle"],["32 weeks, diarrhoea and fever after cheese", "Listeria — ampicillin"],["Fever with ruptured membranes", "Chorioamnionitis"]])}` },

{ id: "complications", title: "Complications", html: `<p>Septic shock, preterm labour, fetal death, neonatal sepsis ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Neonatal review if maternal infection near delivery ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Fever in pregnancy/postpartum", [F.s("Observations"), F.a, F.d("Sepsis signs?"), F.a, F.b([["Yes", F.e("Antibiotics within 1 h")], ["No", F.e("Find source, treat")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["'Viral fever' without exam", "Missed sepsis", "Full exam"],["Waiting for cultures", "Delay", "Treat"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Treatment of listeriosis?", "Penicillins/ampicillin (Merck).")}
${qa("Intern/MO", "Sepsis time target?", "Antibiotics within 1 hour.")}
${qa("Specialist", "Are antivirals for herpes safe?", "Yes (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Infectious disease in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/infectious-disease-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["Sepsis criteria, regimens", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "feverpreg"]], "qc")}` }
]
});
