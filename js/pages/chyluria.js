/* Chyluria (milky urine) — NEW (batch N-421, 22 Dec 2026). Related: filariasis-lymphoedema, haematuria-adult, proteinuria-approach, genitourinary-tuberculosis, chylous-ascites, chylothorax, intestinal-lymphangiectasia, stones-adult, hypoalbuminaemia-approach, uti-adult. Sources (search summaries): Chyluria review (PMC7366404 — conservative > 70%, response predictors); Therapeutic Advances in Urology 2020 "Chyluria: what does the clinician need to know?" (DOAJ/SAGE 1756287220940899 — sclerotherapy agents, references to povidone-iodine and silver nitrate complication); Cleveland Clinic (sclerotherapy description); PMC5652487 (urinary TG 100% sensitive/specific); Urologia 2015 (SAGE uj.5000225 — ether test, IVU, differential, diet + DEC); PMC4493223; Brieflands. Filarial epidemiology, non-filarial causes, symptoms, grading, test thresholds, imaging, ICT, DEC dose, albendazole, MCT, povidone 0.2%, laparoscopic disconnection recalled, marked. Calculator: chycalc. */
registerPage({
id: "chyluria",
title: "Chyluria (milky urine)",
subtitle: "Reviews (via search summary): urinary triglycerides described as 100% sensitive and specific (diagnostic even in clear urine); ether test for chylomicrons; IV urography to locate fistula (poor detection); differential of milky urine — phosphaturia, amorphous urates, pyuria, lipiduria, pseudochylous urine, caseouria; first-line high-protein low-fat diet and diethylcarbamazine; conservative success > 70%; poor response with higher grade, prior treatment, higher urinary cholesterol; renal pelvic instillation sclerotherapy (sodium iodide, potassium bromide, dextrose, hypertonic solutions; povidone-iodine; silver nitrate — reported devastating complication); surgery (lymphatic disconnection) for non-responders (Ther Adv Urol 2020 review). Recalled: commonest cause in endemic South Asia — Wuchereria bancrofti lymphatic filariasis (obstruction → lymphorenal fistula); non-filarial — TB, trauma, tumours, pregnancy, ascariasis; presents with intermittent milky/white urine worse after fatty meals, clots (chylous clots) causing retention/colic, haematochyluria, weight loss, hypoproteinaemia, lymphopenia; grading — mild (intermittent), moderate (clots), severe (weight loss, hypoalbuminaemia); tests — urine TG (> ~5–10 mg/dL), cystoscopy (efflux side), lymphoscintigraphy/lymphangiography, retrograde pyelography, filarial antigen test (ICT) and night blood smear; DEC 6 mg/kg/day 12–21 days (where used), albendazole; MCT oil; high fluid intake; avoid fatty meals; retrograde sclerotherapy with povidone-iodine 0.2% (dilute) common in India; laparoscopic chylolymphatic disconnection with high success.",
age: "Adults (endemic regions)", specs: ["uro","id","neph"],
keywords: ["chyluria","milky urine","white urine","filarial chyluria","chylous urine","lymphourinary fistula","triglycerides in urine","haematochyluria"],
related: ["filariasis-lymphoedema","haematuria-adult","proteinuria-approach","genitourinary-tuberculosis","chylous-ascites","chylothorax","intestinal-lymphangiectasia","stones-adult","hypoalbuminaemia-approach","uti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intermittent milky-white urine, worse after fatty meals and sometimes with clots or blood, is chyluria — usually from a lymph-to-urinary fistula caused by lymphatic filariasis in South Asia; confirm with urinary triglycerides (or an ether test), test for filaria and exclude TB, then treat with a high-protein low-fat diet (MCT oil), plenty of fluids and antifilarial treatment where indicated; refer persistent or severe disease (clots, weight loss, low albumin) for renal pelvic sclerotherapy or surgical lymphatic disconnection.${r(1,2)}</p>
<div class="glance">
<div><h4>Urine</h4><p>Milky.</p></div>
<div><h4>Test</h4><p>Urine TG.</p></div>
<div><h4>Cause</h4><p>Filariasis.</p></div>
<div><h4>Diet</h4><p>Low fat, high protein.</p></div>
<div><h4>Success</h4><p>&gt; 70%.</p></div>
<div><h4>Refractory</h4><p>Sclerotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>WHO's 2024 report does not name Bhutan among the countries with lymphatic filariasis; India, Nepal and Bangladesh are named ${r(3)}. No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone. In chyluria, do a night blood smear, and a filarial antigen test if you can get one. Treat proven filariasis with specialist advice: diethylcarbamazine is not on NEML 2025 ${r(4)}. Advise a low-fat high-protein diet, and refer refractory cases to urology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly filarial in endemic Asia and Africa (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obstruction of retroperitoneal lymphatics raises pressure; dilated lymphatics rupture into the renal pelvicalyceal system, so intestinal chyle (chylomicrons) enters urine, losing fat, protein and lymphocytes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice and safety of sclerosants; when to operate.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Milky urine, worse after fatty meals.</li><li>Chylous clots — colic, retention; haematochyluria.</li><li>Weight loss, oedema (hypoproteinaemia).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Phosphaturia", "Clears with acid"],["Pyuria (UTI)", "Pus cells, culture"],["Lipiduria (nephrotic)", "Proteinuria, oval fat bodies"],["Amorphous urates", "Clears on warming"],["Caseouria (TB)", "AFB, sterile pyuria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine triglycerides, ether test, protein.</li><li>Filarial antigen, night blood smear; urine AFB.</li><li>Albumin, lymphocytes; cystoscopy, imaging/lymphoscintigraphy.</li></ul>
` },

{ id: "staging", title: "Chyluria tool", html: `
<p>Enter albumin and weight change: the tool grades severity.</p>
<div class="calc" data-calc="chycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-protein, low-fat diet; MCT oil; high fluid intake.${r(1,2)}</li><li>Antifilarial treatment (DEC/${dr("albendazole")}) if infection.</li><li>Refractory: retrograde pelvic instillation sclerotherapy (dilute povidone-iodine).</li><li>Severe/failed: laparoscopic chylolymphatic disconnection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid concentrated silver nitrate (severe complications reported).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: can worsen; diet, defer invasive treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clot retention", "Catheter, bladder washout"],["Weight loss, albumin &lt; 30", "Severe — early sclerotherapy/surgery"],["Recurrence after sclerotherapy", "Repeat or surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, clot retention, immune deficiency, sclerotherapy complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urine and weight every 3 months; relapse common.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Milky urine", [F.s("Urine TG/ether test"), F.a, F.d("Chyluria confirmed?"), F.b([["Yes", F.e("Filaria/TB tests, diet ± antifilarial")], ["No", F.e("Other causes: UTI, phosphaturia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it UTI", "Delay", "Urine TG"],["Ignoring weight loss", "Malnutrition", "Check albumin"],["Missing TB", "Wrong treatment", "Urine AFB"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in South Asia?", "Lymphatic filariasis.")}
${qa("Intern/MO", "Confirmatory test?", "Urinary triglycerides.")}
${qa("Specialist", "Second-line treatment?", "Renal pelvic instillation sclerotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chyluria: what does the clinician need to know? (via search summary). <a href="https://doaj.org/article/557fbc8fd26f432b8b71d183a37ccb76" target="_blank" rel="noopener">DOAJ</a></li>
<li id="ref-2">Chyluria review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7366404" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. <i>Wkly Epidemiol Rec</i> 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tests, diet success, sclerotherapy", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, grading, doses, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chycalc"]], "qc")}
` }
]
});
