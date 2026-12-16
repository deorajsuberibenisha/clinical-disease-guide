/* Acute kidney injury in pregnancy — NEW (batch N-125, 16 Dec 2026).
   Related: aki-adult, preeclampsia-preg, pph-preg, hyperemesis-preg, ttp-hus, sepsis-adult, ckd-adult.
   Sources: reviews via search summaries — PMC12429771 (2025 systematic review: pre-eclampsia, eclampsia, HELLP, APH, PPH), PMC8893985
   (hyperemesis commonest first-trimester cause; bleeding and sepsis commonest overall), Thieme 2021 (HELLP, TMA, lupus, APS), PMC7751749
   (treatment by cause: delivery for severe pre-eclampsia, HELLP, AFLP; plasmapheresis/eculizumab for TMA), PMC7020199 (RIFLE/AKIN; high
   maternal/fetal mortality), PMC8945252 (creatinine > 107 µmol/L threshold). Merck Renal insufficiency in pregnancy (Sept 2023 — creatinine >
   270 µmol/L before pregnancy usually prevents term pregnancy; FGR, stillbirth; furosemide only as needed; dialysis intensified in pregnancy).
   Marked: normal pregnancy creatinine range, fluid/magnesium adjustments (expert). No image used. */
registerPage({
id: "aki-pregnancy",
title: "Acute kidney injury in pregnancy",
subtitle: "Kidney injury in pregnancy is usually caused by bleeding, sepsis, pre-eclampsia/HELLP or severe vomiting. Creatinine is normally lower in pregnancy, so a 'normal-looking' value can already mean damage. Treat the cause — often by delivery — and manage fluids and magnesium carefully.",
age: "Pregnant and postpartum women", specs: ["obg", "neph"],
keywords: ["AKI in pregnancy", "acute kidney injury pregnancy", "pregnancy-related AKI", "oliguria pregnancy", "HELLP kidney", "acute fatty liver of pregnancy", "septic abortion kidney"],
related: ["aki-adult", "preeclampsia-preg", "pph-preg", "hyperemesis-preg", "ttp-hus", "sepsis-adult", "ckd-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest causes: <b>haemorrhage, sepsis, pre-eclampsia/HELLP</b>; hyperemesis in the first trimester (reviews).${r(1)} Treatment by cause: <b>delivery</b> for severe pre-eclampsia, HELLP and acute fatty liver; plasma exchange for TMA (review).${r(1)}</p>
<div class="glance">
<div><h4>Creatinine</h4><p>Lower normal.</p></div>
<div><h4>Bleeding</h4><p>Replace.</p></div>
<div><h4>Sepsis</h4><p>Source control.</p></div>
<div><h4>HELLP</h4><p>Deliver.</p></div>
<div><h4>Fluids</h4><p>Careful.</p></div>
<div><h4>Magnesium</h4><p>Reduce if oliguric.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dialysis is available at JDWNRH and some regional hospitals ${LB.loc()}. PPH and septic abortion remain preventable causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (reviews)", html: `${tbl(["Timing", "Causes"], [["First trimester", "Hyperemesis, septic abortion"],["Late/postpartum", "Pre-eclampsia, HELLP, abruption, PPH, AFLP, TMA, sepsis"]])}` },

{ id: "patho", title: "Mechanisms", html: `<p>Hypovolaemia, endotheliosis, microangiopathy, cortical necrosis ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Definition", html: `<p>No uniform pregnancy-specific AKI definition; RIFLE/AKIN used (review) ${r(1)}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Oliguria, rising creatinine, oedema, hypertension, signs of cause ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Cause", "Clue"], [["HELLP", "Platelets, LFT"],["AFLP", "Hypoglycaemia, jaundice"],["TTP/aHUS", "Schistocytes, neuro, postpartum"],["Lupus nephritis", "Active urine sediment"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Creatinine, K, urine output", "Trend"],["FBC, film, LDH, LFT, glucose, clotting", "HELLP/TMA/AFLP"],["Urinalysis, renal ultrasound", "Cause"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "AKI-pregnancy tool", html: `
<p>Enter values and tick features: the tool suggests cause and plan (reviews).</p>
<div class="calc" data-calc="akipreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Treat cause (reviews).</li><li>Hyperkalaemia as aki-adult.</li><li>${dr("magnesium_sulfate")} — reduce/stop if oliguric ${LB.exp()}.</li><li>${dr("furosemide")} only for fluid overload (Merck).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("magnesium_sulfate"), "Toxicity in AKI"],[dr("gentamicin"), "Avoid / levels"],[dr("ibuprofen"), "Avoid"]])}` },

{ id: "populations", title: "Pre-existing CKD", html: `<p>Creatinine &gt; 270 µmol/L before pregnancy usually prevents term pregnancy; nephrology care (Merck).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["PPH, anuric", "Volume, blood, dialysis if needed"],["Platelets 40, creatinine 180 at 33 weeks", "HELLP — deliver"]])}` },

{ id: "complications", title: "Complications", html: `<p>Maternal and fetal mortality high (review); cortical necrosis, CKD ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Creatinine and BP at 6–12 weeks postpartum ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Rising creatinine in pregnancy", [F.s("Volume, bleeding, sepsis?"), F.a, F.e("Bloods: HELLP, AFLP, TMA"), F.a, F.e("Treat cause; deliver when indicated")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Using non-pregnant normal range", "Missed AKI", "Know lower normal"],["Full magnesium dose in oliguria", "Toxicity", "Adjust"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest first-trimester cause?", "Hyperemesis (review).")}
${qa("Intern/MO", "HELLP with AKI?", "Delivery (review).")}
${qa("Specialist", "TMA treatment?", "Plasma exchange ± eculizumab (review).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Reviews of pregnancy-related AKI: PMC12429771, PMC8893985, PMC7751749, PMC7020199, PMC8945252, Thieme 2021 (via search summaries); Merck Manual Professional, Renal insufficiency in pregnancy.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck renal", "<span class='pass'>Read directly</span>", "CKD"],["AKI reviews", "<span class='warn'>Search summaries</span>", "Causes"],["Calculator", "<span class='pass'>Tested</span>", "akipreg"]], "qc")}` }
]
});
