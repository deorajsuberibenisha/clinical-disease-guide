/* Obesity in pregnancy — NEW (batch N-125, 16 Dec 2026).
   Related: obesity-adult, dm-pregnancy, preeclampsia-preg, vte-pregnancy, antenatal-care, labour-preg, osa-adult.
   Sources (search summaries): RCOG Green-top Guideline 72, Care of women with obesity in pregnancy (2018; BJOG 2019) via Frimley/Wales NHS
   pathways (folic acid 5 mg and vitamin D daily; BMI ≥ 40 onward referral; obesity is a VTE risk factor — RCOG GTG 37a); FIGO good-practice
   table (IJGO 2020; GDM screening early for BMI ≥ 30; aspirin with other moderate/high risk factors; resources for BMI ≥ 40). Marked: Asian BMI
   cut-off, weight-gain targets, aspirin dose, anaesthetic review details (expert). No image used. */
registerPage({
id: "obesity-pregnancy",
title: "Obesity in pregnancy",
subtitle: "Obesity raises the risk of diabetes, pre-eclampsia, blood clots, stillbirth, difficult birth and caesarean. It is not a reason to blame the woman — it is a reason for extra care: 5 mg folic acid, early diabetes testing, aspirin when other risks exist, clot prevention, and delivery where the right equipment is available.",
age: "Pregnant women", specs: ["obg"],
keywords: ["obesity in pregnancy", "high BMI pregnancy", "maternal obesity", "BMI 40 pregnancy", "folic acid 5 mg obesity", "weight gain pregnancy"],
related: ["obesity-adult", "dm-pregnancy", "preeclampsia-preg", "vte-pregnancy", "antenatal-care", "labour-preg", "osa-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Folic acid <b>5 mg</b> and vitamin D daily; screen for GDM; VTE assessment; BMI ≥ 40 → consultant care and resource planning (RCOG GTG 72 via summary).${r(1)} Aspirin when other pre-eclampsia risk factors are present (FIGO).${r(2)}</p>
<div class="glance">
<div><h4>Folic</h4><p>5 mg.</p></div>
<div><h4>GDM</h4><p>Screen early.</p></div>
<div><h4>Aspirin</h4><p>If risks.</p></div>
<div><h4>VTE</h4><p>Assess.</p></div>
<div><h4>BMI ≥ 40</h4><p>Consultant.</p></div>
<div><h4>Weight</h4><p>Limit gain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Overweight and obesity are rising among Bhutanese women, especially in towns ${LB.loc()}. ${dr("folic_acid")} 5 mg, ${dr("aspirin")} and ${dr("enoxaparin")} are on the NEML ${LB.loc()}. Asian BMI ≥ 27.5 already carries higher risk ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risks", html: `${tbl(["Mother", "Baby"], [["GDM, pre-eclampsia, VTE, caesarean, PPH, infection", "Miscarriage, anomalies, macrosomia, stillbirth"]])}<p>${LB.exp()}</p>` },

{ id: "patho", title: "Why", html: `<p>Insulin resistance, inflammation, endothelial dysfunction ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["BMI cut-off in Asians", "30", "27.5", "Use 30 for pathway; counsel at 27.5 " + LB.exp()]])}` },

{ id: "presentation", title: "Booking", html: `<ul><li>Accurate weight and height; large BP cuff; OSA screen; previous outcomes ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Associated conditions", html: `${tbl(["Condition", "Page"], [["Type 2 diabetes", "dm-pregnancy"],["Sleep apnoea", "osa-adult"],["PCOS", "Infertility history"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [["Glucose / OGTT", "Early and 24–28 weeks (FIGO)"],["Growth scans", "Fundal height unreliable " + LB.exp()]])}` },

{ id: "staging", title: "Obesity-pregnancy tool", html: `
<p>Enter weight and height and tick risks: the tool builds the care checklist (RCOG/FIGO).</p>
<div class="calc" data-calc="obesepreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>${dr("folic_acid")} 5 mg, ${dr("cholecalciferol")} (RCOG).</li>
<li>${dr("aspirin")} 150 mg nightly 12–36 weeks if additional risks (FIGO; dose expert).</li>
<li>VTE prophylaxis per risk (see vte-pregnancy).</li>
<li>Labour: early IV access, anaesthetic plan, active third stage (expert).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("folic_acid"), "5 mg"],[dr("aspirin"), "Pre-eclampsia prevention"],[dr("enoxaparin"), "Weight-based"],[dr("metformin"), "GDM"]])}` },

{ id: "populations", title: "Postpartum", html: `<p>Breastfeeding support, wound care after caesarean, weight management, diabetes test after GDM ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["BMI 42, first pregnancy", "Consultant, aspirin, anaesthetic review"],["BMI 33, wants to diet", "Healthy eating, not weight loss"]])}` },

{ id: "complications", title: "Complications", html: `<p>Stillbirth, shoulder dystocia, wound infection, VTE ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Pre-pregnancy weight loss before next pregnancy ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("BMI ≥ 30 at booking", [F.s("Folic 5 mg, vit D"), F.a, F.e("GDM screen; aspirin if risks; VTE"), F.a, F.e("BMI ≥ 40: consultant + anaesthetist")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal cuff", "False high BP", "Large cuff"],["Fundal height only", "Missed FGR/macrosomia", "Scans"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Folic acid dose in obesity?", "5 mg (RCOG).")}
${qa("Intern/MO", "BMI ≥ 40?", "Consultant care and resource planning.")}
${qa("Specialist", "Aspirin indication?", "Obesity plus other risk factors (FIGO).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Denison FC et al. Care of women with obesity in pregnancy, RCOG Green-top Guideline No. 72. BJOG 2019;126:e62 (via NHS summaries).</li>
<li id="ref-2">FIGO good practice recommendations on obesity in pregnancy, Int J Gynaecol Obstet 2020 (PMC7590083) via search summary.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["RCOG/FIGO", "<span class='warn'>Search summaries</span>", "Core"],["Doses, cut-offs", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "obesepreg"]], "qc")}` }
]
});
