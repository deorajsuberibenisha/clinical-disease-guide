/* Acute acalculous cholecystitis (AAC) — NEW (batch N-210, 22 Dec 2026). Related: gallstones-adult, acute-cholangitis, sepsis-adult, burns-adult, trauma-adult, mechanical-ventilation, leptospirosis, hiv-adult, pancreatitis-adult, postoperative-fever. Sources (search summaries): Recent advances in management of acalculous cholecystitis (PMC6194724): bedside examination unreliable, imaging findings insensitive/nonspecific; ultrasound sensitive but abnormal gallbladder findings common in critically ill without disease; surgery mainstay if tolerated; antibiotics alone in selected patients; TG18 &lt; 10% severe AAC qualify for cholecystectomy. EMCrit IBCC acalculous cholecystitis: wall thickening from oedema/volume overload; imaging criteria not validated; percutaneous cholecystostomy preferred for unstable/high-risk, success ~85–90%, avoid with necrosis/perforation/emphysematous change; some drains removed without later cholecystectomy. Abdom Radiol s00261-024-04691-0; Medscape; PMC4458028 protocol; PMC9674906; PMC11084823; AMBOSS. Risk factors, infectious causes, 3.5 mm threshold, mortality, antibiotic choice recalled, marked. Calculator: aaccalc. */
registerPage({
id: "acalculous-cholecystitis",
title: "Acute acalculous cholecystitis (AAC)",
subtitle: "Acute acalculous cholecystitis is gallbladder inflammation without stones. It mainly occurs in critically ill people (major trauma, burns, sepsis, major surgery, prolonged ICU stay, mechanical ventilation, TPN, vasopressors) and with infections such as leptospirosis, typhoid, CMV, HIV and dengue. Bile stasis and gallbladder ischaemia lead to rapid progression to gangrene, perforation and empyema, so mortality is much higher than in calculous cholecystitis. Bedside examination is unreliable in ventilated or sedated patients: suspect AAC in any ICU patient with unexplained fever, sepsis, raised inflammatory markers or LFTs, or RUQ tenderness. Ultrasound findings are wall thickening (≥ 3.5 mm), distension, pericholecystic fluid, sludge, a sonographic Murphy's sign and intramural gas. Ultrasound is sensitive but non-specific in critical illness (oedema, volume overload); CT or HIDA helps when it is unclear. Management: blood cultures and broad-spectrum antibiotics covering Gram-negatives and anaerobes. Percutaneous cholecystostomy is preferred for unstable or high-risk patients (success about 85–90%). Use cholecystectomy if fit, or if there is gangrene, perforation or emphysematous cholecystitis. Many drains can later be removed without interval cholecystectomy.",
age: "Critically ill adults (any age)", specs: ["surg","gi","picu"],
keywords: ["acalculous cholecystitis","acute acalculous cholecystitis","ICU cholecystitis","percutaneous cholecystostomy","gallbladder wall thickening","gangrenous cholecystitis","emphysematous cholecystitis","sepsis unknown source ICU","gallbladder sludge","cholecystitis without stones","leptospirosis gallbladder","typhoid cholecystitis"],
related: ["gallstones-adult","acute-cholangitis","sepsis-adult","burns-adult","trauma-adult","mechanical-ventilation","leptospirosis","hiv-adult","pancreatitis-adult","postoperative-fever"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Critically ill patient with unexplained sepsis: think AAC; ultrasound sensitive but non-specific in ICU;${r(1,2)} percutaneous cholecystostomy preferred if unstable (success ~85–90%); surgery if fit or gangrene/perforation.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>ICU, burns, trauma.</p></div>
<div><h4>Clue</h4><p>Unexplained fever.</p></div>
<div><h4>Image</h4><p>Ultrasound.</p></div>
<div><h4>Treat</h4><p>Antibiotics.</p></div>
<div><h4>Unstable</h4><p>Cholecystostomy.</p></div>
<div><h4>Fit</h4><p>Cholecystectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Leptospirosis and typhoid can cause acalculous cholecystitis in Bhutan; bedside ultrasound is widely available — percutaneous cholecystostomy may need referral to JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Accounts for a minority of cholecystitis but carries high mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bile stasis (fasting, opioids, TPN), concentrated bile, gallbladder ischaemia (shock, vasopressors) → necrosis, secondary infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cholecystostomy vs cholecystectomy; interval surgery need.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, RUQ pain/tenderness (often absent), jaundice, ileus, rising inflammatory markers.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Calculous cholecystitis, cholangitis, hepatitis, liver abscess, pneumonia, pancreatitis, other sepsis sources.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, LFT, lipase, lactate, blood cultures.</li><li>Ultrasound; CT if unclear; HIDA in selected cases.${r(1)}</li></ul>
` },

{ id: "staging", title: "AAC tool", html: `
<p>Tick features: the tool estimates likelihood and plan.</p>
<div class="calc" data-calc="aaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics: piperacillin–tazobactam (or ceftriaxone + metronidazole; carbapenem if resistant).</li><li>Percutaneous cholecystostomy for unstable/high-risk.${r(2)}</li><li>Cholecystectomy if fit, or gangrene/perforation/emphysematous.${r(1,2)}</li><li>Treat underlying cause; early enteral feeding.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("piptazo")}; ${dr("ceftriaxone")}; ${dr("metronidazole")}; ${dr("meropenem")}; ${dr("doxycycline")} (leptospirosis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: viral (EBV, hepatitis A), typhoid.</li><li>HIV: CMV, cryptosporidium.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ventilated burns patient, new fever, thick gallbladder wall", "Antibiotics, cholecystostomy if worsening"],["Gas in gallbladder wall", "Emphysematous — urgent surgery"],["Drain in situ, recovered", "Cholangiogram, remove drain"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gangrene, perforation, empyema, septic shock, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Drain care; decide on interval cholecystectomy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ICU fever, no source", [F.s("Bedside ultrasound gallbladder"), F.a, F.d("AAC features?"), F.b([["Yes", F.e("Antibiotics + cholecystostomy/surgery")], ["No", F.e("Search other sources")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on exam in sedated patients", "Missed", "Ultrasound"],["Over-calling thick wall in fluid overload", "Unneeded drain", "Interpret clinically"],["Antibiotics alone when deteriorating", "Gangrene", "Drain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Who gets AAC?", "Critically ill: trauma, burns, sepsis, ICU.")}
${qa("Intern/MO", "Preferred procedure if unstable?", "Percutaneous cholecystostomy.")}
${qa("Specialist", "Why non-specific ultrasound?", "Wall oedema from fluid overload/hypoalbuminaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Recent advances in management of acalculous cholecystitis (PMC6194724) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6194724" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EMCrit IBCC. Acalculous cholecystitis (via search summary). <a href="https://emcrit.org/?p=443521" target="_blank" rel="noopener">EMCrit</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic difficulty, cholecystostomy success, surgery role", "<span class='warn'>Search summary</span>", "Reviews/IBCC"],["Risk factors, 3.5 mm, antibiotics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aaccalc"]], "qc")}
` }
]
});
