/* Abdominal paracentesis (diagnostic and large-volume) — NEW (batch N-248, 22 Dec 2026). Related: ascites-approach, cirrhosis-adult, sbp-adult, malignant-ascites, hepatorenal-syndrome, abdominal-tuberculosis, hf-adult, pocus-basics, coagulation-tests, hypoalbuminaemia-approach. Sources: no search run for this topic this batch — content recalled from EASL 2018 decompensated cirrhosis guideline (diagnostic paracentesis indications, SBP ≥ 250, albumin 8 g/L after &gt; 5 L, albumin for SBP), BSG 2020 ascites guideline (Aithal et al., Gut 2021: no routine FFP/platelets), AASLD 2021 ascites guidance (SAAG), marked. Calculator: paracalc. */
registerPage({
id: "abdominal-paracentesis",
title: "Abdominal paracentesis (diagnostic and large-volume)",
subtitle: "Diagnostic paracentesis: for every new ascites and every patient with cirrhosis and ascites who is admitted, or who has fever, abdominal pain, encephalopathy, GI bleeding or AKI (to exclude SBP). Tests: Cell count: neutrophils 250/mm³ or more is SBP. Treat with a third-generation cephalosporin plus albumin 1.5 g/kg day 1 and 1 g/kg day 3; Albumin with same-day serum albumin for the SAAG: 11 g/L or more means portal hypertension (cirrhosis, heart failure, Budd-Chiari); under 11 means peritoneal causes (malignancy, TB: common in South Asia; pancreatitis, nephrotic); Total protein (under 15 g/L: SBP prophylaxis consideration); Culture in blood culture bottles at the bedside; Cytology, ADA (TB), amylase as indicated; Large-volume paracentesis (LVP): tense or refractory ascites. Remove all fluid in one session if needed. Give human albumin solution 8 g per litre removed when more than 5 L is drained (EASL 2018, BSG 2020), to prevent post-paracentesis circulatory dysfunction (AKI, hyponatraemia). Technique: Consent; ultrasound-guided where available; Left lower quadrant, 2 fingerbreadths medial and superior to the ASIS (thinner wall, away from the caecum). Avoid scars, inferior epigastric vessels, distended bowel, a full bladder; Z-track technique; Coagulopathy: routine INR or platelet correction is NOT needed (bleeding risk is low). Exclude in DIC or clinically evident fibrinolysis. Complications: leak (Z-track, positioning), bleeding (inferior epigastric artery, about 1%), bowel perforation (rare), infection, hypotension.",
age: "Adults", specs: ["gi","medicine"],
keywords: ["paracentesis","ascitic tap","diagnostic paracentesis SBP","ascitic neutrophils 250","SAAG 11 g/L","large volume paracentesis albumin 8 g per litre","post-paracentesis circulatory dysfunction","paracentesis site left lower quadrant","Z-track technique","paracentesis coagulopathy INR platelets","tuberculous peritonitis ADA","ascitic fluid culture blood culture bottles"],
related: ["ascites-approach","cirrhosis-adult","sbp-adult","hepatorenal-syndrome","abdominal-tuberculosis","hf-adult","pocus-basics","coagulation-tests","hypoalbuminaemia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tap every new ascites and every admitted cirrhotic with ascites (SBP check); neutrophils ≥ 250 = SBP (cephalosporin + albumin); SAAG ≥ 11 = portal hypertension; large-volume drainage: give 8 g albumin per litre if &gt; 5 L; left lower quadrant, Z-track, ultrasound if available; no routine INR/platelet correction.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Admitted cirrhotic</h4><p>Tap.</p></div>
<div><h4>PMN ≥ 250</h4><p>SBP.</p></div>
<div><h4>SAAG ≥ 11</h4><p>Portal HTN.</p></div>
<div><h4>&gt; 5 L</h4><p>8 g/L albumin.</p></div>
<div><h4>Site</h4><p>LLQ.</p></div>
<div><h4>INR</h4><p>Don't correct.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol-related cirrhosis is common in Bhutan and tuberculous peritonitis remains important — send ADA when SAAG &lt; 11; albumin supply may be limited, so prioritise it for LVP &gt; 5 L and SBP ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diagnostic tap saves lives; LVP relieves symptoms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Portal hypertension and sodium retention; drainage causes vasodilatory circulatory dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Albumin dose and threshold (5 vs 6 L).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Shifting dullness, tense abdomen, fever, pain, encephalopathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cirrhosis, malignancy, TB, HF, nephrotic, pancreatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cell count, albumin, protein, culture.</li><li>Cytology, ADA, amylase.</li></ul>
` },

{ id: "staging", title: "Paracentesis tool", html: `
<p>Enter values: the tool interprets fluid and calculates albumin dose.</p>
<div class="calc" data-calc="paracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SBP treatment; LVP with albumin.${r(1,2)}</li><li>Diuretics, TIPS for refractory.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("albumin")}; ${dr("ceftriaxone")}; ${dr("spironolactone")}; ${dr("furosemide")}; ${dr("ciprofloxacin")} (prophylaxis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Malignant ascites: indwelling drain option.</li><li>Pregnancy: rare, specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cirrhosis, confused, no fever", "Diagnostic tap — SBP?"],["8 L drained", "64 g albumin"],["INR 2.1, platelets 45", "Proceed — no routine correction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Leak, bleeding, perforation, PICD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Diuretic titration; repeat LVP as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ascites", [F.s("Diagnostic tap"), F.a, F.d("PMN ≥ 250?"), F.b([["Yes", F.e("SBP: cephalosporin + albumin")], ["No", F.e("SAAG; LVP with albumin if tense")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not tapping admitted cirrhotics", "Missed SBP", "Tap all"],["No albumin after big LVP", "AKI", "8 g/L"],["Routine FFP", "Volume, delay", "Not needed"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SBP threshold?", "Neutrophils ≥ 250/mm³.")}
${qa("Intern/MO", "Albumin after LVP?", "8 g per litre if &gt; 5 L.")}
${qa("Specialist", "SAAG &lt; 11?", "Peritoneal cause — malignancy, TB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EASL 2018 decompensated cirrhosis guideline (recalled, not searched). <a href="https://easl.eu/publication/easl-clinical-practice-guidelines-for-the-management-of-patients-with-decompensated-cirrhosis/" target="_blank" rel="noopener">EASL</a></li>
<li id="ref-2">Aithal GP, et al. BSG guidelines on ascites (Gut 2021) (recalled). <a href="https://gut.bmj.com/content/70/1/9" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-3">AASLD 2021 guidance on ascites, SBP and HRS (recalled). <a href="https://www.aasld.org/practice-guidelines" target="_blank" rel="noopener">AASLD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, thresholds, albumin, technique", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "paracalc"]], "qc")}
` }
]
});
