/* CKD–mineral and bone disorder (CKD-MBD) — NEW (batch N-190, 22 Dec 2026). Related: ckd-adult, dialysis-adult, anaemia-of-ckd, diabetic-kidney-disease, hyperparathyroidism, calciphylaxis, phosphate-disorders, calcium-adult, ckd-child, ckd-electrolytes. Sources (search summaries): KDIGO 2017 CKD-MBD guideline update (Kidney Int Suppl; UCL copy; KU Leuven synopsis; PubMed 28646995; Ketteler KSN 2017 slides; UK Renal Association commentary BMC Nephrol 2018 s12882-018-1037-8, PMC6340919): suggest restricting dose/limiting calcium-based binders in G3a–5D (2B), no longer first line in most adults; binders not started pre-emptively — for progressively rising or persistently raised phosphate; dietary phosphate limitation integral; calcium in normal range (2D), mild asymptomatic hypocalcaemia on calcimimetics tolerated; rising PTH — evaluate modifiable factors (high phosphate intake, hyperphosphataemia, hypocalcaemia, vitamin D deficiency); G5D: calcimimetics, calcitriol, vitamin D analogues acceptable; children — calcium-based binder first line, switch/add sevelamer if calcium high. PTH 2–9× ULN in dialysis, monitoring intervals by stage, parathyroidectomy for severe refractory, avoid routine calcitriol in non-dialysis CKD, cholecalciferol for deficiency, DXA in selected recalled, marked. Calculator: mbdcalc. */
registerPage({
id: "ckd-mineral-bone-disorder",
title: "CKD–mineral and bone disorder (CKD-MBD)",
subtitle: "CKD-mineral and bone disorder is the systemic disturbance of calcium, phosphate, PTH, vitamin D and FGF23 in CKD. It causes renal osteodystrophy, fractures and vascular calcification, and contributes to cardiovascular death. Monitor calcium, phosphate, PTH, ALP and 25-OH vitamin D from CKD G3a. KDIGO 2017 recommends lowering raised phosphate toward normal with diet and binders, started only for persistently raised phosphate, and restricting calcium-based binders in adults. Keep calcium in the normal range. Look for modifiable causes of rising PTH (high phosphate intake, vitamin D deficiency). In dialysis, control PTH with calcimimetics, calcitriol or vitamin D analogues, or parathyroidectomy.",
age: "Adults and children with CKD G3a–5D", specs: ["neph","medicine","endo"],
keywords: ["CKD-MBD","renal osteodystrophy","secondary hyperparathyroidism","hyperphosphataemia","phosphate binder","sevelamer","calcium carbonate binder","calcitriol","cinacalcet","vascular calcification","calciphylaxis","KDIGO 2017 CKD-MBD"],
related: ["ckd-adult","dialysis-adult","anaemia-of-ckd","diabetic-kidney-disease","hyperparathyroidism","calciphylaxis","phosphate-disorders","calcium-adult","ckd-child","ckd-electrolytes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Start binders only for persistently raised phosphate;${r(1)} restrict calcium-based binders in adults;${r(1,2)} dialysis: calcimimetics, calcitriol or analogues for PTH.${r(2)}</p>
<div class="glance">
<div><h4>Check</h4><p>Ca, PO₄, PTH, ALP, vit D.</p></div>
<div><h4>Diet</h4><p>Phosphate limit.</p></div>
<div><h4>Binder</h4><p>Non-calcium preferred.</p></div>
<div><h4>Calcium</h4><p>Normal range.</p></div>
<div><h4>PTH</h4><p>Fix modifiable causes.</p></div>
<div><h4>Dialysis</h4><p>Calcitriol/calcimimetic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dietitian advice on phosphate (processed foods, cola, dairy, additives) and adequate dialysis are the foundations; calcium carbonate is widely available but limit the dose ${LB.loc()}. Check PTH and vitamin D at least at baseline in CKD 4–5 at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Abnormal biochemistry starts from CKD G3; vascular calcification drives cardiovascular risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Falling GFR → phosphate retention, ↑FGF23, ↓calcitriol, hypocalcaemia → secondary hyperparathyroidism → high-turnover bone disease; adynamic bone with oversuppression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PTH targets and when to use calcimimetic vs calcitriol.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually silent; bone pain, fractures, pruritus, proximal myopathy, calciphylaxis (painful necrotic skin lesions), vascular calcification.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary hyperparathyroidism, vitamin D deficiency osteomalacia, myeloma bone disease, osteoporosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, phosphate, PTH, ALP from G3a (frequency rises with stage); 25-OH vitamin D.</li><li>Lateral abdominal X-ray/echo for calcification; DXA if result changes management.</li><li>Bone biopsy rarely.</li></ul>
` },

{ id: "staging", title: "CKD-MBD tool", html: `
<p>Enter values: the tool suggests phosphate/PTH steps.</p>
<div class="calc" data-calc="mbdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dietary phosphate restriction with protein adequacy.${r(1)}</li><li>Binders for persistent hyperphosphataemia: sevelamer/lanthanum preferred; limit calcium carbonate.${r(1,2)}</li><li>Correct vitamin D deficiency (cholecalciferol).</li><li>Dialysis: PTH control with calcitriol/analogues or calcimimetic; parathyroidectomy if refractory.${r(2)}</li><li>Optimise dialysis dose (phosphate removal).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sevelamer")}; ${dr("calcium_carbonate")}; ${dr("calcitriol")}; ${dr("cholecalciferol")}; cinacalcet (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: calcium-based binder first line; growth monitoring.${r(1)}</li><li>Transplant: persistent hyperparathyroidism, bone loss.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HD patient, PO₄ 2.4, PTH 120 pmol/L", "Diet, binder, dialysis adequacy; calcitriol/cinacalcet"],["Calcium 2.7 on calcium carbonate + calcitriol", "Stop calcium binder; reduce calcitriol"],["Painful necrotic thigh lesions on dialysis", "Calciphylaxis — urgent specialist care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, vascular calcification, cardiovascular events, calciphylaxis, tertiary hyperparathyroidism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ca/PO₄ 1–3-monthly in G5D; PTH 3–6-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CKD G3a–5D", [F.s("Ca, PO₄, PTH, ALP, vit D"), F.a, F.d("Phosphate persistently high?"), F.b([["Yes", F.e("Diet + non-calcium binder")], ["PTH rising", F.e("Fix PO₄/vit D; dialysis: calcitriol/calcimimetic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-dose calcium binders", "Calcification", "Limit"],["Treating PTH number alone", "Adynamic bone", "Trend-based"],["Ignoring diet", "Poor control", "Dietitian"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hormone rising earliest?", "FGF23.")}
${qa("Intern/MO", "When to start binders?", "Persistently raised phosphate.")}
${qa("Specialist", "PTH-lowering options in dialysis?", "Calcimimetics, calcitriol/analogues, parathyroidectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2017 CKD-MBD guideline update (UCL copy) (via search summary). <a href="https://discovery-pp.ucl.ac.uk/id/eprint/10026106/1/KDIGO%202017%20CLINICAL%20PRACTICE.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">UK Renal Association commentary on KDIGO 2017 CKD-MBD (BMC Nephrol 2018) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6340919" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Ketteler M. KDIGO 2017 CKD-MBD update slides (via search summary). <a href="https://kdigo.org/wp-content/uploads/2017/06/Ketteler_KSN17_Seoul_KDIGO_Update.pdf" target="_blank" rel="noopener">KDIGO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Binder rules, calcium range, PTH approach, children", "<span class='warn'>Search summary</span>", "KDIGO 2017"],["PTH targets, monitoring intervals", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mbdcalc"]], "qc")}
` }
]
});
