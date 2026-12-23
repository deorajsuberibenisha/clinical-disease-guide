/* Postoperative oliguria — NEW (batch N-220, 22 Dec 2026). Related: aki-adult, iv-fluid-therapy, potassium-adult, shock-adult, sepsis-adult, abdominal-compartment-syndrome, acute-urinary-retention, urinary-catheter-care, perioperative-care, rhabdomyolysis. Sources (search summaries): Klein et al. narrative review J Nephrol 2018 (PMC6244549; Springer s40620-018-0539-6); Intensive Care Med 2022 s00134-022-06909-5; PMC3447626; OpenAnesthesia oliguria and perioperative oliguria; PMC8061957 Perioperative oliguria: adequate physiological response or risk for AKI?; PMC8061965: oliguria &lt; 0.5 mL/kg/h for ≥ 6 h; AKIN/RIFLE staged criteria &lt; 0.5 × 6 h, &lt; 0.5 × 12 h, &lt; 0.3 × 24 h; KDIGO includes UO; intraoperative oliguria 0.5 not associated with AKI in one cohort, association only at &lt; 0.3 mL/kg/h in 3560-patient study; UO low regardless of fluid given (bariatric RCT); inappropriate fluid/diuretics may cause harm, "permissive oliguria"; stepwise approach haemodynamic stabilisation → diuretic response/biomarkers → AKI workup → volume overload management; individualised fluid plans. Causes, catheter check, bladder pressure, management details recalled, marked. Calculator: oligcalc. */
registerPage({
id: "postoperative-oliguria",
title: "Postoperative oliguria",
subtitle: "Oliguria is urine output < 0.5 mL/kg/h. KDIGO AKI urine criteria: stage 1 is < 0.5 mL/kg/h for 6–12 h; stage 2 is < 0.5 for ≥ 12 h; stage 3 is < 0.3 for ≥ 24 h or anuria for ≥ 12 h. It is common after surgery, often from the physiological stress response (ADH, aldosterone, RAAS activation), so brief oliguria alone predicts AKI poorly. Intraoperative output < 0.3 mL/kg/h is more predictive. Over-treating oliguria with fluid causes oedema, ileus, anastomotic problems and worse outcomes (\"permissive oliguria\" in a stable patient). Systematic approach: Check the catheter first (blocked or kinked: flush or replace). In a patient without a catheter, bladder scan for retention; Pre-renal: hypovolaemia (bleeding, third spacing, insufficient fluid, high drain or stoma output), hypotension (vasodilation, epidural, sepsis, cardiac); Renal: AKI from nephrotoxins (NSAIDs, aminoglycosides, contrast, ACEi/ARB), sepsis, rhabdomyolysis, prolonged hypotension; Post-renal: obstruction, ureteric injury after pelvic surgery; Abdominal compartment syndrome: measure bladder pressure if the abdomen is tense; Assess: vital signs, perfusion (capillary refill, lactate), fluid balance, JVP, lungs, abdomen, drains, wound. Bloods: U&E, potassium, Hb, lactate; urine dipstick. Assess fluid responsiveness with a passive leg raise or a 250 mL bolus in a hypovolaemic patient with poor perfusion. Avoid repeated boluses for oliguria alone. Treat the cause: control bleeding; vasopressor if vasodilated despite euvolaemia; hold nephrotoxins and antihypertensives; adjust drug doses. Avoid furosemide to \"make urine\" unless overloaded. Get ultrasound for obstruction. Escalate for hyperkalaemia, acidosis, overload or refractory AKI (renal replacement therapy).",
age: "Adults (postoperative)", specs: ["surg","neph","medicine"],
keywords: ["postoperative oliguria","low urine output after surgery","oliguria 0.5 mL/kg/h","KDIGO urine output","blocked catheter","fluid challenge","permissive oliguria","postoperative AKI","fluid responsiveness","passive leg raise","nephrotoxins surgery","bladder pressure"],
related: ["aki-adult","iv-fluid-therapy","potassium-adult","shock-adult","sepsis-adult","abdominal-compartment-syndrome","acute-urinary-retention","urinary-catheter-care","perioperative-care","rhabdomyolysis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Oliguria &lt; 0.5 mL/kg/h is often physiological after surgery — check the catheter, assess perfusion, give fluid only if hypovolaemic; avoid repeated boluses ("permissive oliguria"); &lt; 0.3 mL/kg/h predicts AKI better.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Check catheter.</p></div>
<div><h4>Assess</h4><p>Perfusion, volume.</p></div>
<div><h4>Fluid</h4><p>Only if responsive.</p></div>
<div><h4>Stop</h4><p>Nephrotoxins.</p></div>
<div><h4>Bloods</h4><p>K⁺, creatinine.</p></div>
<div><h4>Think</h4><p>Bleeding, ACS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>On surgical wards, the common reflex is repeated fluid boluses for low urine output — first flush the catheter and assess the patient; NSAIDs are a frequent avoidable nephrotoxin after surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Oliguria is the commonest postoperative call ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Surgical stress → ADH, aldosterone → water and sodium retention.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds predicting AKI (0.5 vs 0.3).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Low output, possibly tachycardia, hypotension, thirst, oedema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Blocked catheter, hypovolaemia, AKI, obstruction, ACS, SIADH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&E, K⁺, Hb, lactate, CK.</li><li>Bladder scan, renal ultrasound, bladder pressure.</li></ul>
` },

{ id: "staging", title: "Oliguria tool", html: `
<p>Enter values: the tool stages and suggests steps.</p>
<div class="calc" data-calc="oligcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise assessment.${r(2)}</li><li>Targeted fluids, vasopressors.</li><li>Stop nephrotoxins; renal referral for RRT criteria.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")} (only if overloaded); ${dr("noradrenaline")}; ${dr("kcl")} (careful); avoid ${dr("ibuprofen")}/${dr("diclofenac")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/CKD: higher AKI risk.</li><li>Cardiac failure: careful fluids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["UO 15 mL/h, well perfused, day 1", "Check catheter, observe; avoid boluses"],["Tachycardia, falling Hb", "Bleeding — resuscitate, surgeon"],["Tense abdomen, rising airway pressure", "Bladder pressure — ACS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, hyperkalaemia, fluid overload.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily U&E; restart drugs when recovered.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low urine output", [F.s("Check catheter / bladder scan"), F.a, F.d("Hypovolaemic and fluid-responsive?"), F.b([["Yes", F.e("Fluid bolus, treat cause")], ["No", F.e("Stop nephrotoxins, AKI workup")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated boluses", "Overload", "Assess responsiveness"],["Not checking catheter", "Wasted fluids", "Flush first"],["Continuing NSAIDs/ACEi", "AKI", "Hold"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Oliguria definition?", "&lt; 0.5 mL/kg/h.")}
${qa("Intern/MO", "First step?", "Check the catheter.")}
${qa("Specialist", "Permissive oliguria?", "Accepting low UO in stable euvolaemic patients to avoid fluid harm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Klein SJ, et al. Perioperative oliguria review (J Nephrol 2018) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6244549" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Oliguria management in critical illness (Intensive Care Med 2022) (via search summary). <a href="https://link.springer.com/article/10.1007/s00134-022-06909-5" target="_blank" rel="noopener">ICM</a></li>
<li id="ref-3">Perioperative oliguria: physiological response or AKI risk? (PMC8061957) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8061957/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, thresholds, permissive oliguria, stepwise approach", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, catheter, ACS", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "oligcalc"]], "qc")}
` }
]
});
