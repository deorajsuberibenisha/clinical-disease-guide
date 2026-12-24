/* Hepatic hydrothorax — NEW (batch N-350, 22 Dec 2026). Related: cirrhosis-adult, ascites-approach, pleural-effusion-adult, hepatopulmonary-syndrome, portal-vein-thrombosis, budd-chiari-syndrome, hypoxic-hepatitis, chylous-ascites, nodular-regenerative-hyperplasia, aki-adult. Sources (search summaries): AASLD Liver Fellow Network core series "Diagnosis and management of hepatic hydrothorax" (diagnostic tap; sodium restriction + diuretics; therapeutic thoracentesis, reaccumulation; no routine INR/platelet correction; avoid routine chest tubes; TIPS assessment, early transplant referral; spontaneous bacterial empyema; July 2025 OPTN MELD exception; 2024 meta-analysis TIPS complete response 47.2%, HE 33.2%); PMC6448729, PMC10944768, PMC4632908, PMC9458779 (TIPS contraindications age > 70, HE, PVT; LVP before thoracentesis; transplant definitive). SBEM criteria and antibiotic recalled, marked. Calculator: hhxcalc. */
registerPage({
id: "hepatic-hydrothorax",
title: "Hepatic hydrothorax",
subtitle: "A transudative pleural effusion (usually right-sided) in cirrhosis from ascites crossing diaphragmatic defects, without primary heart or lung disease (via search summary). AASLD: Tap new or unexplained effusions; Sodium restriction and diuretics; therapeutic thoracentesis for symptoms, though fluid reaccumulates; No routine INR or platelet correction before tapping; Avoid routine chest tubes; Refractory: TIPS (complete response ~47%, encephalopathy ~33%) and early transplant referral; Recognise spontaneous bacterial empyema; Large-volume paracentesis can relieve breathlessness. Recalled: Spontaneous bacterial empyema: pleural PMN over 250 with positive culture, or over 500; Treat with ceftriaxone; no chest tube unless frank pus;",
age: "Adults with cirrhosis", specs: ["gi","resp"],
keywords: ["hepatic hydrothorax","cirrhosis pleural effusion","right pleural effusion liver","thoracentesis cirrhosis","avoid chest tube","TIPS refractory hydrothorax","spontaneous bacterial empyema","diuretics sodium restriction","liver transplant referral","transudate pleural","MELD exception","large volume paracentesis"],
related: ["cirrhosis-adult","ascites-approach","pleural-effusion-adult","hepatopulmonary-syndrome","portal-vein-thrombosis","budd-chiari-syndrome","hypoxic-hepatitis","chylous-ascites","nodular-regenerative-hyperplasia","aki-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A right-sided pleural effusion in someone with cirrhosis is usually hepatic hydrothorax, but tap it first to exclude infection (spontaneous bacterial empyema), cancer or TB: treat with salt restriction and diuretics, drain by thoracentesis (or large-volume paracentesis) for breathlessness without routine INR/platelet correction, avoid chest tubes, and refer refractory cases for TIPS assessment and early liver-transplant evaluation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Side</h4><p>Right.</p></div>
<div><h4>Tap</h4><p>Always first.</p></div>
<div><h4>Treat</h4><p>Salt, diuretics.</p></div>
<div><h4>Drain</h4><p>Thoracentesis.</p></div>
<div><h4>Avoid</h4><p>Chest tube.</p></div>
<div><h4>Refractory</h4><p>TIPS, transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol-related cirrhosis is common; TIPS and transplant require referral abroad, so diuretic optimisation, salt restriction and therapeutic taps are the mainstay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in ~5–10% of cirrhosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Negative intrathoracic pressure draws ascites through diaphragmatic defects.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pleurodesis and indwelling catheters.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, cough; may occur without clinical ascites.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parapneumonic effusion, TB, malignancy, heart failure, chylothorax.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pleural cell count, culture, protein, albumin, LDH; SAAG; echo.</li></ul>
` },

{ id: "staging", title: "Hydrothorax tool", html: `
<p>Enter pleural fluid results: the tool interprets them.</p>
<div class="calc" data-calc="hhxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diuretics, taps, TIPS, transplant.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")} + ${dr("furosemide")}; ${dr("ceftriaxone")} for spontaneous bacterial empyema.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Refractory with MELD exception criteria: transplant centre.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, pleural PMN > 250", "Spontaneous bacterial empyema — antibiotics"],["Taps every 2 weeks", "TIPS/transplant referral"],["Chest tube inserted", "Risk of fluid/protein loss, AKI — remove"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Empyema, respiratory failure, AKI after drains.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly weight, electrolytes, renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Effusion in cirrhosis", [F.s("Diagnostic tap"), F.a, F.d("Infection/other cause?"), F.b([["No", F.e("Diuretics, taps → TIPS/transplant")], ["Yes", F.e("Treat cause / antibiotics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Chest tube", "AKI, infection", "Avoid"],["FFP before tap", "Unneeded", "Not routine"],["Not tapping", "Missed empyema", "Diagnostic tap"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual side?", "Right.")}
${qa("Intern/MO", "Avoid?", "Chest tubes.")}
${qa("Specialist", "Refractory?", "TIPS + transplant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AASLD hepatic hydrothorax core series (via search summary). <a href="https://www.aasld.org/liver-fellow-network/core-series/back-basics/diagnosis-and-management-hepatic-hydrothorax" target="_blank" rel="noopener">AASLD</a></li>
<li id="ref-2">Hepatic hydrothorax review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6448729/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Hepatic hydrothorax management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10944768/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Management", "<span class='warn'>Search summary</span>", "AASLD"],["SBEM criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hhxcalc"]], "qc")}
` }
]
});
