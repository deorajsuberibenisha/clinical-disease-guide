/* Selenium deficiency (including Keshan disease) — NEW (batch N-406, 22 Dec 2026). Related: kashin-beck-disease, dilated-cardiomyopathy, parenteral-nutrition, bariatric-surgery-aftercare, coeliac-malabsorption, thyroid-adult, iodine-deficiency-disorders, cardiomyopathy-adult, thyroid-eye-disease, zinc-deficiency. Sources (search summaries): MSD Manual Professional — Selenium deficiency (sodium selenite 100 µg/day, PN myopathy, diagnosis by history/exam); PubMed 22705420 (selenium deficiency and Keshan disease, selenite trials); PubMed 8427200 (epidemiology, Kashin-Beck less defined); Antioxid Redox Signal 2011 (ars.2010.3275 — health and disease, toxicity); Biol Trace Elem Res 2021 (s12011-021-03022-4 — arthropathies); PubMed 20812787. Other causes, nail/hair signs, thyroid interaction, tests, selenosis features and upper limit recalled, marked. Calculator: secalc. */
registerPage({
id: "selenium-deficiency",
title: "Selenium deficiency (including Keshan disease)",
subtitle: "MSD Manual, reviews (via search summary): selenium deficiency is the major cause of Keshan disease (endemic cardiomyopathy in low-selenium regions of China) — oral sodium selenite trials significantly reduced incidence; supplements prevent but do not cure established Keshan cardiomyopathy; Kashin-Beck disease less well defined (selenium and iodine deficiency); long-term total parenteral nutrition patients developed deficiency with muscle pain and tenderness responding to selenomethionine (1979); treatment sodium selenite 100 µg/day orally; diagnosis relies on history and examination as tests not readily available. Recalled: other causes — PN without selenium, severe malabsorption (Crohn, short bowel), bariatric surgery, dialysis, severe burns/critical illness, phenylketonuria/metabolic diets; features — skeletal myopathy, cardiomyopathy, white nail beds (leukonychia), macrocytosis, hair/skin pigment loss, impaired immunity and thyroid hormone activation (deiodinases), worsened iodine deficiency hypothyroidism; tests — plasma selenium (falls in inflammation), glutathione peroxidase activity; toxicity (selenosis) — garlic breath, hair and nail loss, neuropathy; upper limit 400 µg/day adults.",
age: "Any age (PN, malabsorption); children/women in endemic areas (Keshan)", specs: ["medicine","cardio","gi"],
keywords: ["selenium deficiency","keshan disease","endemic cardiomyopathy","selenium","parenteral nutrition myopathy","white nail beds selenium","selenite","selenosis","trace element deficiency"],
related: ["kashin-beck-disease","dilated-cardiomyopathy","parenteral-nutrition","bariatric-surgery-aftercare","coeliac-malabsorption","thyroid-adult","iodine-deficiency-disorders","cardiomyopathy-adult","thyroid-eye-disease","zinc-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained muscle pain and weakness, heart failure from dilated cardiomyopathy, or white nail beds in a patient on long-term parenteral nutrition, with severe malabsorption, after bariatric surgery or living in a low-selenium area (Keshan disease) suggests selenium deficiency; check plasma selenium (low in inflammation, so interpret with CRP), give selenium (about 100 µg/day) or add it to PN — it prevents but may not reverse established cardiomyopathy; avoid excess (selenosis).${r(1,2)}</p>
<div class="glance">
<div><h4>Heart</h4><p>Cardiomyopathy.</p></div>
<div><h4>Muscle</h4><p>Myopathy.</p></div>
<div><h4>Risk</h4><p>PN, malabsorption.</p></div>
<div><h4>Test</h4><p>Plasma Se + CRP.</p></div>
<div><h4>Treat</h4><p>~100 µg/day.</p></div>
<div><h4>Excess</h4><p>Selenosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider selenium deficiency in long-term PN patients and severe malnutrition; the related Kashin-Beck disease is described in the Himalayan region; selenium assays require referral labs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Keshan disease affected children and women of childbearing age in China's low-selenium belt (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Selenoproteins (glutathione peroxidases, thioredoxin reductases, deiodinases) protect against oxidative injury and activate thyroid hormone; deficiency plus viral co-factors (Coxsackie) cause myocardial necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of selenium vs iodine in Kashin-Beck disease is debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Myalgia, weakness, raised CK.</li><li>Dilated cardiomyopathy, arrhythmia, heart failure.</li><li>White nail beds, hair depigmentation, macrocytosis.</li><li>Hypothyroidism worsening with iodine deficiency.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Viral myocarditis", "Recent illness, troponin"],["Thiamine deficiency (wet beriberi)", "High-output failure, alcohol"],["Carnitine deficiency", "Metabolic history"],["Inflammatory myopathy", "Rash, antibodies"],["Peripartum cardiomyopathy", "Late pregnancy/postpartum"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma selenium with CRP; glutathione peroxidase.</li><li>CK, ECG, echocardiogram, thyroid function.</li></ul>
` },

{ id: "staging", title: "Selenium tool", html: `
<p>Enter values: the tool suggests interpretation and dose.</p>
<div class="calc" data-calc="secalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral selenium (sodium selenite) about 100 µg/day; add selenium to PN.${r(1,2)}</li><li>Treat heart failure per guidelines.</li><li>Correct iodine and other micronutrients.</li><li>Population supplementation in endemic areas.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not exceed upper limit (400 µg/day adults) long term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm infants and children on PN: weight-based selenium.</li><li>Dialysis and burns: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PN patient with new heart failure", "Selenium, thiamine, carnitine levels"],["Low selenium during sepsis", "Recheck when CRP falls"],["Patient taking high-dose supplements, hair loss", "Selenosis — stop"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, sudden death, chronic myopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat selenium after 3 months; cardiac follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Myopathy/cardiomyopathy with risk", [F.s("Plasma Se + CRP"), F.a, F.d("Se low with normal CRP?"), F.b([["Yes", F.e("Replace selenium")], ["No", F.e("Recheck/other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["PN without trace elements", "Deficiency", "Check formula"],["Reading low Se in acute illness", "False deficiency", "Interpret with CRP"],["Excess supplementation", "Selenosis", "Stay below upper limit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Selenium deficiency cardiomyopathy?", "Keshan disease.")}
${qa("Intern/MO", "Who is at risk?", "Long-term PN, malabsorption, bariatric surgery.")}
${qa("Specialist", "Why interpret with CRP?", "Plasma selenium falls in inflammation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Selenium deficiency (via search summary). <a href="https://www.msdmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/selenium-deficiency" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Selenium deficiency and Keshan disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22705420/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Keshan, PN myopathy, selenite dose", "<span class='warn'>Search summary</span>", "MSD/reviews"],["Other causes, signs, tests, selenosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "secalc"]], "qc")}
` }
]
});
