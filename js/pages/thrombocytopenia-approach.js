/* Low platelets (thrombocytopenia) — approach in adults — NEW (batch N-139, 22 Dec 2026). Related: itp, dengue-adult, scrub-adult, malaria-adult, sepsis-adult, dic-adult, ttp-hus, heparin-induced-thrombocytopenia, cirrhosis-adult, pancytopenia-aplastic, leukaemia-lymphoma, preeclampsia-preg. Sources (search summaries): Gauer RL, Whitaker DJ. Thrombocytopenia: evaluation and management. Am Fam Physician 2022;106(3):288–98 (exclude pseudothrombocytopenia with citrate/heparin tube; review prior counts; isolated → ITP or drug-induced; urgent if major bleeding, platelets &lt; 10, haemolysis on smear); AAFP 2012 (&lt; 150 × 10⁹/L). Marked: transfusion thresholds and Bhutan infection priorities (expert/local). Calculator: pltwork. */
registerPage({
id: "thrombocytopenia-approach",
title: "Low platelets (thrombocytopenia) — approach in adults",
subtitle: "A platelet count below 150 × 10⁹/L. First exclude clumping (repeat in a citrate tube) and check old counts; isolated low platelets in a well person are usually immune (ITP) or drug-induced, but in Bhutan dengue, scrub typhus, malaria and sepsis come first in a febrile patient.",
age: "Adults", specs: ["medicine","onc"],
keywords: ["thrombocytopenia","low platelets","platelet count low","pseudothrombocytopenia","EDTA clumping","platelet approach"],
related:["itp","dengue-adult","scrub-adult","malaria-adult","sepsis-adult","dic-adult","ttp-hus","heparin-induced-thrombocytopenia","cirrhosis-adult","pancytopenia-aplastic","leukaemia-lymphoma","preeclampsia-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm it is real (repeat in citrate), decide <b>acute vs chronic</b> with old counts, look at the smear, and act urgently for bleeding, platelets &lt; 10 × 10⁹/L or haemolysis.${r(1)}</p>
<div class="glance">
<div><h4>&lt; 150</h4><p>Definition.</p></div>
<div><h4>Repeat</h4><p>Citrate tube.</p></div>
<div><h4>Smear</h4><p>Schistocytes, blasts.</p></div>
<div><h4>Fever</h4><p>Dengue, scrub, malaria.</p></div>
<div><h4>Drugs</h4><p>Heparin, others.</p></div>
<div><h4>Urgent</h4><p>&lt; 10 or bleeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In a febrile patient in Bhutan, thrombocytopenia most often means dengue (southern districts, monsoon), scrub typhus or malaria — see those pages ${LB.loc()}. Platelet concentrates are available at the national and regional referral hospital blood banks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Mechanism", "Examples"], [["Spurious", "EDTA clumping, clotted sample"],["Reduced production", "Marrow failure, leukaemia, B12/folate deficiency, alcohol, chemotherapy"],["Increased destruction", "ITP, drugs, HIT, DIC, TTP/HUS, infection, pre-eclampsia/HELLP"],["Sequestration", "Hypersplenism (cirrhosis, portal hypertension)"],["Dilution", "Massive transfusion"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Bleeding risk rises sharply below about 20 × 10⁹/L; spontaneous serious bleeding is uncommon above 30 × 10⁹/L unless platelet function is also impaired ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Normal ranges vary with age, sex and ethnicity but no consensus on adjusted thresholds exists.${r(1)} Prophylactic transfusion thresholds (10 × 10⁹/L stable; higher for procedures) are expert consensus ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Bleeding: petechiae, gum bleeding, menorrhagia, melaena.</li><li>Fever, rash, travel, recent viral illness.</li><li>Drugs (heparin, quinine, valproate, linezolid, co-trimoxazole), alcohol, HIV/HCV risk.</li><li>Pregnancy; liver disease; splenomegaly, lymph nodes.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Fever, monsoon, rising haematocrit", "Dengue"],["Eschar, fever", "Scrub typhus"],["Heparin 5–10 days earlier", "HIT"],["Schistocytes, confusion, AKI", "TTP/HUS"],["Bleeding from sites, sepsis", "DIC"],["Isolated, well, otherwise normal count", "ITP"],["Pancytopenia, blasts", "Leukaemia/marrow failure"],["Splenomegaly, liver disease", "Hypersplenism"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC in citrate tube; blood film.${r(1)}</li><li>Previous counts.</li><li>Fever: dengue NS1/IgM, scrub IgM, malaria test, cultures.</li><li>LFT, coagulation (PT, APTT, fibrinogen), LDH, creatinine, HIV, HCV, B12/folate.</li><li>Marrow exam if other cell lines abnormal or atypical features.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter count and features: the tool flags urgency and likely causes (AAFP 2022; thresholds expert).</p>
<div class="calc" data-calc="pltwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause; stop suspect drugs.</li><li>Avoid NSAIDs, IM injections.</li><li>Platelet transfusion for bleeding or prophylaxis below thresholds — but not in TTP or HIT unless life-threatening bleeding ${LB.exp()}.</li><li>ITP: steroids/IVIG if bleeding or very low count (see itp).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")} 1 mg/kg for ITP with bleeding or count &lt; 30 ${LB.exp()}; ${dr("tranexamic_acid")} for mucosal bleeding. Stop ${dr("enoxaparin")}/heparin if HIT suspected and use a non-heparin anticoagulant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: gestational thrombocytopenia (mild, late), pre-eclampsia/HELLP, ITP.</li><li>Cirrhosis: chronic mild-moderate thrombocytopenia from hypersplenism.</li><li>Hospital patients: sepsis, DIC, HIT, drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Well man, platelets 40, normal film otherwise", "Repeat citrate; HIV/HCV; likely ITP"],["Day 5 fever, platelets 30, no bleeding", "Dengue — fluids and monitoring; no prophylactic platelets"],["Post-op day 7 on enoxaparin, platelets fell 50%", "4T score — HIT; stop heparin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intracranial or GI haemorrhage; thrombosis in HIT and TTP.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Mild stable isolated thrombocytopenia (100–150): repeat in 3–6 months ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low platelets", [F.s("Repeat in citrate, blood film, old counts"), F.a, F.d("Bleeding, &lt; 10, schistocytes?"), F.b([["Yes", F.e("Urgent admission")], ["No", F.e("Fever screen, drugs, LFT, HIV/HCV")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating EDTA clumping", "Needless tests", "Citrate tube, film"],["Platelets in TTP", "Thrombosis", "Check film first"],["Prophylactic platelets in dengue", "No benefit, fluid overload", "Follow dengue guideline"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Platelets &lt; 150 × 10⁹/L.")}
${qa("Intern/MO", "Exclude pseudothrombocytopenia how?", "Repeat in citrate or heparin tube; check film.")}
${qa("Specialist", "Urgent features?", "Major bleeding, platelets &lt; 10 × 10⁹/L, haemolysis on smear.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gauer RL, Whitaker DJ. Thrombocytopenia: evaluation and management. Am Fam Physician 2022;106(3):288–98 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2022/0900/thrombocytopenia.html" target="_blank" rel="noopener">aafp.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP 2022", "<span class='warn'>Search summary</span>", "Approach, red flags"],["Transfusion thresholds", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pltwork"]], "qc")}
` }
]
});
