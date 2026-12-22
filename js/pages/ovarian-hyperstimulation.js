/* Ovarian hyperstimulation syndrome (OHSS) — NEW (batch N-144, 22 Dec 2026). Related: infertility-adult, pcos-adult, vte-pregnancy, aki-adult, ovarian-adult, ectopic-preg, abdominal-pain-pregnancy. Sources (search summaries): RCOG Green-top Guideline No. 5 (2016) via RCN summary and older copy: mild/moderate/severe/critical classification; severe usually admitted; thromboprophylaxis; paracentesis for tense ascites; avoid NSAIDs. CFAS/RBMO Canadian practice guidance (critical OHSS — hospital and multidisciplinary care; management supportive). Laboratory thresholds per RCOG table — recalled, marked. Calculator: ohssgrade. */
registerPage({
id: "ovarian-hyperstimulation",
title: "Ovarian hyperstimulation syndrome (OHSS)",
subtitle: "An over-response to ovarian stimulation in IVF or ovulation induction: enlarged ovaries and fluid shifting out of vessels into the abdomen and chest. It ranges from bloating to critical illness with clots, kidney failure and breathing difficulty. Treatment is supportive: fluid balance, thromboprophylaxis, drainage of tense ascites, and no NSAIDs.",
age: "Women having fertility treatment", specs: ["obg","emerg","medicine"],
keywords: ["OHSS","ovarian hyperstimulation","IVF complication","ascites after IVF","fertility treatment complication","hCG trigger"],
related:["infertility-adult","pcos-adult","vte-pregnancy","aki-adult","ovarian-adult","ectopic-preg","abdominal-pain-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">OHSS is graded <b>mild, moderate, severe or critical</b> (RCOG); severity can worsen over days, especially if pregnancy occurs.${r(1)} Care is supportive: fluids to thirst, daily weight and girth, thromboprophylaxis, paracentesis for tense ascites, and <b>no NSAIDs</b>.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>hCG after stimulation.</p></div>
<div><h4>Grade</h4><p>Mild → critical.</p></div>
<div><h4>Severe</h4><p>Admit.</p></div>
<div><h4>Clots</h4><p>LMWH.</p></div>
<div><h4>Tense belly</h4><p>Paracentesis.</p></div>
<div><h4>No NSAIDs</h4><p>Kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Assisted reproduction is mainly obtained abroad (India, Thailand); women may come home and present with OHSS to a district hospital. Ask about recent fertility drugs in any woman of reproductive age with ascites or abdominal swelling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition and timing", html: `
<ul><li><b>Early OHSS</b>: within about 9 days of the hCG trigger — from the stimulation itself.</li><li><b>Late OHSS</b>: after about 10 days — driven by hCG from a new pregnancy; usually more severe and prolonged ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>hCG makes the ovaries release VEGF and other factors; capillaries leak, fluid moves into the abdomen and chest, the blood thickens (high haematocrit), kidney blood flow falls and clotting risk rises ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>RCOG manages most cases as outpatients until severe, then admits;${r(1)} outpatient paracentesis is increasingly used. Exact laboratory cut-offs vary between units ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Bloating, abdominal pain, nausea, vomiting, rapid weight gain (&gt; 1 kg/day).</li><li>Ascites, breathlessness (hydrothorax), reduced urine output.</li><li>Leg swelling or unusual limb/neck pain — think thrombosis, including arm and neck veins.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Sudden severe one-sided pain, vomiting", "Ovarian torsion"],["Positive pregnancy test, pain, bleeding", "Ectopic/heterotopic pregnancy"],["Fever, peritonism", "Pelvic infection after egg collection, appendicitis"],["Haemoglobin falling", "Bleeding after egg collection"],["Breathless, tachycardic", "Pulmonary embolism"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (haematocrit, white count), U&amp;E, sodium, potassium, LFT, albumin, coagulation.</li><li>Pelvic/abdominal ultrasound: ovarian size, ascites; chest imaging if breathless.</li><li>hCG (pregnancy changes the course).</li><li>Strict fluid balance, daily weight, abdominal girth.</li></ul>
` },

{ id: "staging", title: "Severity grading", html: `
<p>Enter findings: the tool gives the RCOG grade and the actions for that grade (cut-offs recalled from the RCOG table — check locally).</p>
<div class="calc" data-calc="ohssgrade"></div>
${tbl(["Grade", "Features (RCOG)"], [["Mild", "Bloating, mild pain, ovaries usually &lt; 8 cm"],["Moderate", "Moderate pain, nausea ± vomiting, ascites on ultrasound, ovaries 8–12 cm"],["Severe", "Clinical ascites (± hydrothorax), oliguria, haematocrit &gt; 0.45, Na &lt; 135, K &gt; 5, albumin &lt; 35 g/L, ovaries &gt; 12 cm"],["Critical", "Tense ascites/large hydrothorax, haematocrit &gt; 0.55, WBC &gt; 25, oligo-/anuria, thromboembolism, ARDS"]])}
<p>Thresholds ${LB.exp("RECALLED RCOG TABLE")}.</p>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild/moderate: outpatient, oral fluids to thirst, paracetamol, daily weight, review every 2–3 days, clear return advice.${r(1)}</li><li>Severe: admit; strict input/output; IV crystalloid if dehydrated, then albumin if haemoconcentrated and oliguric despite fluid ${LB.exp()}; avoid diuretics unless overloaded after volume restored.</li><li>Paracentesis (ultrasound-guided) for tense ascites, breathlessness or oliguria.${r(1)}</li><li>Thromboprophylaxis with LMWH for severe OHSS (inpatient or outpatient), continued for weeks if pregnant ${LB.exp()}.${r(1)}</li><li>Critical: HDU/ICU, multidisciplinary care.${r(2)}</li><li>Pregnancy can continue; surgery only for torsion, rupture or bleeding.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")} for pain; ${dr("ondansetron")} for vomiting; ${dr("enoxaparin")} prophylaxis. <b>Avoid NSAIDs</b> (renal harm).${r(1)} Prevention by the fertility team: GnRH-agonist trigger, freeze-all embryos, cabergoline ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>PCOS, young age, low weight, high antral follicle count or high oestradiol: higher risk.</li><li>Pregnant women: late OHSS lasts longer; involve obstetrics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["5 days after egg collection, bloated, eating and passing urine well", "Mild/moderate — outpatient with review in 48 h"],["Tense ascites, urine 200 mL/day, Hct 0.50", "Severe — admit, LMWH, paracentesis"],["Arm swelling 3 weeks after transfer, pregnant", "Upper-limb/neck DVT — Doppler, treatment dose LMWH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thromboembolism (arterial and venous), acute kidney injury, ARDS, pleural effusion, ovarian torsion or rupture, liver dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily contact in severe disease; resolves with menses if not pregnant (7–10 days); in pregnancy may last weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloating/pain after fertility drugs", [F.s("Grade: weight, girth, U&E, Hct, ultrasound"), F.a, F.d("Severe or critical?"), F.b([["Yes", F.e("Admit, fluids, LMWH, paracentesis, HDU if critical")], ["No", F.e("Outpatient, fluids to thirst, review 2–3 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving NSAIDs for pain", "Kidney injury", "Paracetamol"],["Diuretics in a dry patient", "Worse haemoconcentration, clots", "Restore volume first"],["Forgetting LMWH", "Stroke, PE", "Prophylaxis in severe OHSS"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What drives OHSS?", "hCG-triggered VEGF release causing capillary leak.")}
${qa("Intern/MO", "Which analgesic to avoid?", "NSAIDs.")}
${qa("Specialist", "When is paracentesis indicated?", "Tense ascites, breathing difficulty or oliguria.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG. The management of ovarian hyperstimulation syndrome. Green-top Guideline No. 5 (2016), via RCN summary (via search summary). <a href="https://www.rcn.org.uk/clinical-topics/Womens-health/Promoting-menstrual-wellbeing/Ovarian-Hyperstimulation-Syndrome" target="_blank" rel="noopener">RCN</a></li>
<li id="ref-2">CFAS/RBMO clinical practice guidance: OHSS (via search summary). <a href="https://cfas.ca/_Library/Clinical_Practice_Guidance_Documents_/OHSS_RBMO_CFAS_CPG.pdf" target="_blank" rel="noopener">PDF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["RCOG GTG 5", "<span class='warn'>Search summary</span>", "Grades, actions"],["Lab thresholds", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ohssgrade"]], "qc")}
` }
]
});
