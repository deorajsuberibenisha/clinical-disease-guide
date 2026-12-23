/* Asymptomatic hyperuricaemia — NEW (batch N-232, 22 Dec 2026). Related: gout-adult, ckd-adult, stones-adult, htn-adult, oncology-emergencies, mpn-polycythaemia, cppd-pseudogout, lipids-adult, dm-adult, alcohol-adult. Sources (search summaries): ACR 2020 gout guideline: conditionally recommends against initiating pharmacological ULT for asymptomatic hyperuricaemia (Circ J 2021 review CJ-20-0406; JPMA; Medical Review); Nature Reviews Nephrology 2019 perspective (s41581-019-0174-z): KDIGO, ACR, EULAR recommend against pharmacologic treatment including CKD; ULT benefit mainly where controls progressed — consider ULT with deteriorating renal function; Japanese Guideline for Management of Hyperuricemia and Gout 3rd ed: pharmacological treatment in CKD; consider ULA at SUA ≥ 9 mg/dL, target ≤ 6; FEATHER trial: incident gout 0.9% vs 5.9% with febuxostat; no GFR improvement in stage 3 CKD; African J Nephrology review. Saturation point, causes, gout risk by level, CKD-FIX/PERL, lifestyle, losartan/SGLT2 recalled, marked. Calculator: uratecalc. */
registerPage({
id: "asymptomatic-hyperuricaemia",
title: "Asymptomatic hyperuricaemia",
subtitle: "Hyperuricaemia is serum urate above about 6.8 mg/dL (405 µmol/L), the saturation point. Above this, crystals can form. Most people with hyperuricaemia never develop gout (5-year gout risk rises with level: under 10% below 9 mg/dL, about 20–30% at ≥ 10). Causes: Underexcretion (CKD, diuretics, low-dose aspirin, ciclosporin, alcohol, ketoacidosis, lead, metabolic syndrome or insulin resistance); Overproduction (purine-rich diet and fructose, alcohol especially beer, tumour lysis, myeloproliferative disease, psoriasis, haemolysis); Genetics; It is associated with hypertension, CKD, CVD, diabetes and metabolic syndrome, but causality is unproven. Guidelines: ACR 2020 conditionally recommends against urate-lowering therapy (ULT) for asymptomatic hyperuricaemia. EULAR and KDIGO also advise against drug treatment, including in CKD (CKD-FIX and PERL trials showed no slowing of CKD progression with allopurinol; FEATHER showed no GFR benefit in stage 3 CKD); The Japanese guideline differs: consider ULT at urate ≥ 9 mg/dL in asymptomatic patients with complications, and ≥ 8 with CKD, hypertension or diabetes (FEATHER reduced incident gout, 0.9% vs 5.9%); Management: Address causes: review diuretics, consider losartan for hypertension (uricosuric), SGLT2 inhibitors lower urate; Lifestyle: weight loss, reduce alcohol (beer and spirits) and sugar-sweetened drinks, limit red meat and seafood; dairy and coffee may help; hydration; Screen for cardiovascular risk factors; Special situations: tumour lysis prophylaxis (allopurinol or rasburicase) is a separate indication. Recurrent urate stones with hyperuricosuria warrant treatment. Do not measure urate routinely without a clinical reason.",
age: "Adults", specs: ["rheum","medicine","neph"],
keywords: ["asymptomatic hyperuricaemia","high uric acid","serum urate 6.8","urate-lowering therapy asymptomatic","ACR 2020 hyperuricaemia","Japanese hyperuricaemia guideline","FEATHER trial","allopurinol CKD progression","losartan uric acid","uric acid diet","gout risk urate level","metabolic syndrome uric acid"],
related: ["gout-adult","ckd-adult","stones-adult","htn-adult","oncology-emergencies","mpn-polycythaemia","cppd-pseudogout","lipids-adult","dm-adult","alcohol-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most hyperuricaemia never causes gout; ACR, EULAR and KDIGO advise against urate-lowering drugs when asymptomatic (Japan differs at high levels); find and fix causes (diuretics, alcohol, fructose, obesity) and assess cardiovascular risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Saturation</h4><p>6.8 mg/dL.</p></div>
<div><h4>Drugs</h4><p>Not routine.</p></div>
<div><h4>CKD</h4><p>No benefit shown.</p></div>
<div><h4>Japan</h4><p>Consider ≥ 9.</p></div>
<div><h4>Fix</h4><p>Causes, lifestyle.</p></div>
<div><h4>CV risk</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High uric acid on routine tests is common in Bhutan (alcohol, ara, red meat, obesity); avoid starting allopurinol for a number alone — counsel on alcohol, weight and diet, and review thiazide use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A biochemical finding, not a disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Humans lack uricase; urate balance by renal excretion (URAT1/GLUT9).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Western vs Japanese guidelines.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>None by definition.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gout, CPPD, tumour lysis, lead nephropathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urate, creatinine, glucose/HbA1c, lipids, BP, FBC.</li><li>24-h urine urate if stones.</li></ul>
` },

{ id: "staging", title: "Urate tool", html: `
<p>Enter urate and tick features: the tool advises management.</p>
<div class="calc" data-calc="uratecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No ULT routinely.${r(1)}</li><li>Lifestyle and causes.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")} only for specific indications (gout, stones, tumour lysis); review diuretics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chemotherapy: tumour lysis prophylaxis.</li><li>Pregnancy: urate rises in pre-eclampsia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Urate 9.5, no gout, CKD 3", "No ULT (Western guidelines); lifestyle, monitor"],["Urate 11, recurrent urate stones", "Treat — allopurinol, hydration"],["On thiazide, urate 8", "Consider switching (losartan/CCB)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gout, urate nephrolithiasis; ULT side effects (allopurinol hypersensitivity, HLA-B*58:01).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck with CV risk review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High urate, no symptoms", [F.s("Look for causes"), F.a, F.d("Gout, stones or TLS risk?"), F.b([["Yes", F.e("Specific treatment")], ["No", F.e("Lifestyle, no ULT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Allopurinol for a number", "SJS/DRESS risk", "Indication only"],["Ignoring diuretics", "Persistent rise", "Review meds"],["Missing CV risk", "Lost opportunity", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Urate saturation point?", "~6.8 mg/dL.")}
${qa("Intern/MO", "ACR stance?", "Against ULT for asymptomatic hyperuricaemia.")}
${qa("Specialist", "FEATHER finding?", "Less gout, no GFR benefit.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Circulation Journal 2021: hyperuricaemia guideline comparison (via search summary). <a href="https://www.jstage.jst.go.jp/article/circj/85/2/85_CJ-20-0406/_html/-char/en" target="_blank" rel="noopener">Circ J</a></li>
<li id="ref-2">Nature Reviews Nephrology: uric acid and CKD (via search summary). <a href="https://www.nature.com/articles/s41581-019-0174-z" target="_blank" rel="noopener">Nature</a></li>
<li id="ref-3">Medical Review: asymptomatic hyperuricaemia (via search summary). <a href="https://academic.oup.com/mr/article/34/1/245/6993426" target="_blank" rel="noopener">OUP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ACR, KDIGO/EULAR, Japan, FEATHER", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, gout risk, CKD-FIX/PERL, lifestyle", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "uratecalc"]], "qc")}
` }
]
});
