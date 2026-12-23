/* Ventral hernias (umbilical, epigastric, incisional) in adults — NEW (batch N-249, 22 Dec 2026). Related: inguinal-hernia-adult, wound-dehiscence, surgical-site-infection, obesity-adult, cirrhosis-adult, ascites-approach, bowel-obstruction-adult, abdominal-wall-child, abdominal-mass-adult, tobacco-dependence. Sources: no search run for this topic this batch — content recalled from EHS/AHS 2020 guidelines on umbilical and epigastric hernias (Henriksen et al., BJS 2020: mesh for defects ≥ 1 cm), EHS 2015 abdominal wall closure guideline and STITCH trial (small bites), PRIMA trial (prophylactic mesh), EHS incisional hernia guidance (optimisation), marked. Calculator: ventralcalc. */
registerPage({
id: "ventral-hernia-adult",
title: "Ventral hernias (umbilical, epigastric, incisional) in adults",
subtitle: "Ventral hernias: Primary: umbilical, paraumbilical, epigastric (linea alba); Incisional: up to 10–20% after laparotomy. Risk factors: obesity, smoking, wound infection, diabetes, steroids, emergency surgery, midline incision, poor closure technique; Divarication (diastasis) of recti is NOT a hernia: no defect, no strangulation risk; Assessment: defect size, reducibility, skin, previous repairs; CT for large or complex hernias or loss of domain. Management (EHS/AHS guidelines): Small asymptomatic umbilical hernias: watchful waiting acceptable; Symptomatic: repair. Mesh is recommended for umbilical defects 1 cm or more (lower recurrence than suture). Suture repair may be used for very small defects; Incisional hernia: mesh repair (open sublay/retromuscular or laparoscopic IPOM). Optimise first: stop smoking (4 or more weeks), weight loss (BMI under 35 ideally), glycaemic control (HbA1c under 8%); Prevention: small-bites closure (5 mm × 5 mm, 4:1 suture-to-wound length) and prophylactic mesh in high-risk laparotomy (AAA, obesity); Cirrhosis with ascites: umbilical hernia carries a risk of rupture or strangulation. Control ascites and consider elective repair. Pregnancy: defer repair until after childbearing if possible. Emergency: an incarcerated or strangulated hernia (pain, irreducible, skin change, obstruction) needs emergency repair.",
age: "Adults", specs: ["surg"],
keywords: ["ventral hernia","umbilical hernia adult","paraumbilical hernia","epigastric hernia","incisional hernia","divarication of recti not hernia","mesh repair umbilical 1 cm","sublay retromuscular repair","small bites closure prevention","prophylactic mesh laparotomy","umbilical hernia cirrhosis ascites","loss of domain CT"],
related: ["inguinal-hernia-adult","wound-dehiscence","surgical-site-infection","obesity-adult","cirrhosis-adult","ascites-approach","bowel-obstruction-adult","abdominal-wall-child","abdominal-mass-adult","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Umbilical/epigastric: small and asymptomatic → watch; symptomatic → repair (mesh if ≥ 1 cm); incisional: optimise (stop smoking, weight, glucose) then mesh repair; divarication is not a hernia; cirrhotic umbilical hernias need ascites control and early repair; prevent with small-bites closure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Small, no symptoms</h4><p>Watch.</p></div>
<div><h4>≥ 1 cm</h4><p>Mesh.</p></div>
<div><h4>Incisional</h4><p>Optimise first.</p></div>
<div><h4>Divarication</h4><p>Not hernia.</p></div>
<div><h4>Cirrhosis</h4><p>Control ascites.</p></div>
<div><h4>Prevent</h4><p>Small bites.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Umbilical hernias in multiparous women and incisional hernias after caesarean/laparotomy are common — refer symptomatic hernias for elective mesh repair at regional hospitals and counsel on smoking (doma and tobacco) and weight ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, often elective ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Midline weakness; failed fascial healing after laparotomy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mesh position (onlay vs sublay vs IPOM).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bulge on straining, discomfort, skin changes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Divarication, lipoma, Spigelian hernia, rectus sheath haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound/CT for size and complexity.</li></ul>
` },

{ id: "staging", title: "Ventral hernia tool", html: `
<p>Enter defect size and features: the tool suggests management.</p>
<div class="calc" data-calc="ventralcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Watch, optimise, mesh repair.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("spironolactone")}/${dr("furosemide")} (ascites control before repair).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: defer.</li><li>Cirrhosis: specialist timing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incisional hernia, BMI 42, smoker", "Optimise before repair"],["Cirrhotic, tense ascites, thinning skin over hernia", "Control ascites, urgent repair"],["Post-partum bulge, no defect", "Divarication — physiotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Strangulation, recurrence, seroma, mesh infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound review; recurrence check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ventral bulge", [F.s("Defect present?"), F.a, F.d("Symptomatic or complicated?"), F.b([["Yes", F.e("Repair (mesh ≥ 1 cm)")], ["No", F.e("Watchful waiting")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Operating divarication as hernia", "Unnecessary surgery", "Check defect"],["Repairing without optimisation", "Recurrence", "Smoking, weight"],["Ignoring ascites", "Rupture", "Control ascites"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Divarication a hernia?", "No.")}
${qa("Intern/MO", "Mesh for umbilical?", "Defects ≥ 1 cm.")}
${qa("Specialist", "Prevent incisional hernia?", "Small-bites closure; prophylactic mesh in high risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Henriksen NA, et al. EHS/AHS guidelines on umbilical and epigastric hernias (BJS 2020) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/32026466/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Deerenberg EB, et al. STITCH trial: small bites (Lancet 2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26188742/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Jairam AP, et al. PRIMA trial: prophylactic mesh (Lancet 2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28641875/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, mesh, optimisation", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ventralcalc"]], "qc")}
` }
]
});
