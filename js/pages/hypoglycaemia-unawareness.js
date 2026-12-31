/* Impaired awareness of hypoglycaemia — NEW (batch N-372, 22 Dec 2026). Related: hypoglycaemia-adult, dm-adult, dm-child, insulin-therapy-adult, cgm-interpretation, hypoglycaemic-agent-overdose, insulinoma, alcohol-adult, perioperative-diabetes, dm-pregnancy. Sources (search summaries): Berry et al. Diabetes Obes Metab 2025 (assessing IAH — Gold/Clarke ≥ 4) and 2025 technology review (CGM vs flash); PMC7617341 / PMC5888121 (strict avoidance 2–3 weeks restores awareness; adrenaline may not); Frontiers Endocrinol 2026 letter (scores in CGM era). Prevalence, risk factors, education, devices, glucagon, driving recalled, marked. Calculator: iahcalc. */
registerPage({
id: "hypoglycaemia-unawareness",
title: "Impaired awareness of hypoglycaemia",
subtitle: "Gold or Clarke score ≥ 4 indicates impaired awareness; strict avoidance of hypoglycaemia for 2–3 weeks restores symptom awareness in many (adrenaline responses may not fully recover); CGM reduces time in hypoglycaemia more than flash monitoring in type 1 diabetes with IAH; alarms complicate measuring awareness (Diabetes Obes Metab 2025; HypoCOMPaSS; via search summary). Recalled: affects ~25% of type 1 and some insulin-treated type 2; risk — long duration, recurrent hypos, tight targets, alcohol, older age, beta-blockers; 3–6-fold higher severe hypoglycaemia risk; raise glucose targets temporarily; structured education (e.g. DAFNE, BGAT); insulin analogues, pumps, hybrid closed loop; glucagon for family; driving rules — must test before driving;",
age: "People with insulin-treated diabetes", specs: ["endo","medicine"],
keywords: ["hypoglycaemia unawareness","impaired awareness of hypoglycaemia","IAH","Gold score","Clarke score","recurrent hypoglycaemia","CGM alarms","hypoglycaemia-associated autonomic failure","severe hypoglycaemia","driving diabetes"],
related: ["hypoglycaemia-adult","dm-adult","dm-child","insulin-therapy-adult","cgm-interpretation","hypoglycaemic-agent-overdose","insulinoma","alcohol-adult","perioperative-diabetes","dm-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">People with long-standing insulin-treated diabetes and frequent lows can lose the warning symptoms of hypoglycaemia (shaking, sweating, hunger) and go straight to confusion or unconsciousness; ask "Do you know when your sugar is low?" (Gold score ≥ 4 means impaired awareness), then strictly avoid all lows for 2–3 weeks by relaxing targets and adjusting insulin, use CGM with alarms or a pump/closed-loop system, provide structured education and glucagon for the family, and advise on driving safety.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Gold score.</p></div>
<div><h4>≥ 4</h4><p>Impaired.</p></div>
<div><h4>Fix</h4><p>Avoid lows 2–3 wk.</p></div>
<div><h4>Tech</h4><p>CGM alarms.</p></div>
<div><h4>Family</h4><p>Glucagon.</p></div>
<div><h4>Driving</h4><p>Test first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CGM is not widely available; rely on more frequent finger-prick checks (bedtime, before driving, 3 am occasionally), relaxed targets, NPH-to-analogue review where supply allows, and teach family to give sugar and glucagon ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 20–25% of type 1 diabetes; less in insulin-treated type 2 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Recurrent hypoglycaemia lowers the glucose threshold for adrenaline and symptom responses (hypoglycaemia-associated autonomic failure).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Interpreting awareness scores when CGM alarms are used.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neuroglycopenia (confusion, odd behaviour, seizures) without warning symptoms.</li><li>Others notice before the patient; nocturnal hypos.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Excess insulin/sulfonylurea, renal impairment, adrenal insufficiency, alcohol, gastroparesis, insulinoma, factitious.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Gold score (1 always aware – 7 never aware); glucose diary or CGM download.</li><li>Creatinine, HbA1c, TSH, morning cortisol if unexplained; review insulin technique and lipohypertrophy.</li></ul>
` },

{ id: "staging", title: "Awareness tool", html: `
<p>Enter Gold score and details: the tool gives the plan.</p>
<div class="calc" data-calc="iahcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Strict hypoglycaemia avoidance 2–3 weeks: raise targets (e.g. avoid &lt; 5 mmol/L), reduce basal/bolus as needed.${r(1,2)}</li><li>Switch to analogue insulins; consider pump or hybrid closed loop.</li><li>CGM with low alerts.</li><li>Structured education; check injection sites; limit alcohol.</li><li>Glucagon kit for family; medical ID.</li><li>Islet/pancreas transplant only for refractory cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("insulin_analogue")}; ${dr("glucagon")}; ${dr("dextrose")} for severe episodes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tight targets increase lows — CGM strongly advised.</li><li>Older adults: relax HbA1c target; avoid sulfonylureas.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Found confused at night, no warning", "Gold score, CGM, reduce basal"],["Lorry driver with IAH", "Stop driving until awareness restored"],["HbA1c 6.2% with frequent lows", "Relax target"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe hypoglycaemia, seizures, injuries, road accidents, arrhythmia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Gold score at every visit; review hypo log every 4–6 weeks during avoidance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Insulin-treated diabetes", [F.s("Ask Gold score"), F.a, F.d("≥ 4?"), F.b([["Yes", F.e("Avoid lows 2–3 wk, CGM, education")], ["No", F.e("Routine review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about awareness", "Severe hypos missed", "Gold score yearly"],["Chasing low HbA1c", "More lows", "Individual target"],["No glucagon at home", "Delayed rescue", "Prescribe, teach family"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gold score cut-off for impaired awareness?", "≥ 4.")}
${qa("Intern/MO", "How to restore awareness?", "Strict avoidance of hypoglycaemia for 2–3 weeks.")}
${qa("Specialist", "Mechanism?", "Hypoglycaemia-associated autonomic failure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Assessing impaired awareness of hypoglycaemia, Diabetes Obes Metab 2025 (via search summary). <a href="https://eprints.whiterose.ac.uk/223941" target="_blank" rel="noopener">White Rose</a></li>
<li id="ref-2">Restoring hypoglycaemia awareness (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7617341/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scores, avoidance, CGM", "<span class='warn'>Search summary</span>", "Reviews"],["Prevalence, education, driving", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iahcalc"]], "qc")}
` }
]
});
