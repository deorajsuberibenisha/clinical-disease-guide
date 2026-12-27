/* Major haemorrhage and massive transfusion (adults) — NEW (batch N-210, 22 Dec 2026). Related: trauma-adult, transfusion-adult, shock-adult, pph-preg, ugib-adult, dic-adult, coagulation-tests, doac-management, warfarin-inr-management, abdominal-trauma. Sources (search summaries): Stanworth SJ, Dowling K, Curry N, et al. A guideline for the haematological management of major haemorrhage: a British Society for Haematology guideline (Br J Haematol 2022;198:654–667; doi 10.1111/bjh.18275; BSH guideline page; Oxford RDM record; Medical Dialogues summary): evidence by components, major haemorrhage protocols and specific clinical settings. Local MHPs (NHS Scotland non-obstetric adult MHP and 2025 template; NNUH major haemorrhage in adults v6; UK Defence CGO major haemorrhage guideline): activation procedures and flowcharts. Numerical targets (fibrinogen 1.5/2 g/L, platelets 50/100, PT/APTT 1.5), TXA within 3 h (CRASH-2) and not for GI bleeding (HALT-IT), permissive hypotension, 1:1 ratio, calcium, reversal agents, lethal triad recalled, marked. Calculator: mhpcalc. */
registerPage({
id: "major-haemorrhage",
title: "Major haemorrhage and massive transfusion (adults)",
subtitle: "Major haemorrhage is life-threatening bleeding needing urgent transfusion, for example more than 1 blood volume in 24 hours, 50% in 3 hours, or bleeding causing shock (HR > 110, SBP < 90). Causes include trauma, GI bleeding, obstetric haemorrhage, surgery and ruptured aneurysm. Activate the local major haemorrhage protocol (MHP) early and stop the bleeding (surgery, endoscopy, interventional radiology, pelvic binder, tourniquet). Give tranexamic acid 1 g IV within 3 hours of trauma (then 1 g over 8 hours); it is not for GI bleeding (HALT-IT). Use permissive hypotension in trauma (SBP about 80–90 mmHg) except with head injury. Minimise crystalloid. Give empirical red cells and plasma at about 1:1 until laboratory results guide therapy. Targets (BSH 2022): fibrinogen > 1.5 g/L (> 2 g/L in obstetrics) using cryoprecipitate or fibrinogen concentrate; platelets > 50 × 10⁹/L (> 100 with head injury); PT/APTT < 1.5 × normal. Check FBC, coagulation, fibrinogen, ionised calcium, gases and lactate every 30–60 minutes or use viscoelastic testing. Reverse anticoagulants (PCC with vitamin K for warfarin; idarucizumab or andexanet/PCC for DOACs). Prevent the lethal triad: keep the patient warm, correct acidosis and maintain ionised calcium > 1.0 mmol/L. Stand down the MHP when bleeding is controlled.",
age: "Adults", specs: ["emerg","surg","medicine"],
keywords: ["major haemorrhage","massive transfusion protocol","major haemorrhage protocol","tranexamic acid trauma","1:1 plasma red cells","fibrinogen cryoprecipitate","permissive hypotension","lethal triad","anticoagulant reversal","PCC","viscoelastic testing","haemorrhagic shock"],
related: ["trauma-adult","transfusion-adult","shock-adult","pph-preg","ugib-adult","dic-adult","coagulation-tests","doac-management","warfarin-inr-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Activate the MHP early, stop the bleeding, TXA within 3 h in trauma, red cells:plasma ~1:1 then lab-guided;${r(1,2)} fibrinogen &gt; 1.5 g/L (&gt; 2 g/L in obstetric bleeding), platelets &gt; 50, keep warm, correct calcium.</p>
<div class="glance">
<div><h4>Activate</h4><p>MHP.</p></div>
<div><h4>Control</h4><p>Source.</p></div>
<div><h4>TXA</h4><p>&lt; 3 h trauma.</p></div>
<div><h4>Blood</h4><p>RBC:FFP 1:1.</p></div>
<div><h4>Targets</h4><p>Fib &gt; 1.5, plt &gt; 50.</p></div>
<div><h4>Avoid</h4><p>Cold, acid, low Ca.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Blood banks at JDWNRH and regional hospitals hold limited stocks; activate early, call donors (walking blood bank), give TXA, and transfer for surgery/IR after damage-control measures ${LB.loc()}. Cryoprecipitate may not be available everywhere — FFP contains fibrinogen ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Haemorrhage is the leading preventable cause of trauma death ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trauma-induced coagulopathy, dilution, hypothermia, acidosis and hypocalcaemia worsen bleeding.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fixed ratios vs viscoelastic-guided therapy.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tachycardia, hypotension, cold peripheries, reduced consciousness, ongoing visible or occult bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other shock causes (tension pneumothorax, tamponade, sepsis, cardiogenic).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Group and crossmatch, FBC, PT/APTT, fibrinogen, ionised calcium, ABG/lactate every 30–60 min.</li><li>Viscoelastic testing if available.</li></ul>
` },

{ id: "staging", title: "MHP tool", html: `
<p>Enter results: the tool suggests components.</p>
<div class="calc" data-calc="mhpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activate MHP; senior help; source control.${r(2)}</li><li>TXA 1 g IV + 1 g over 8 h (trauma &lt; 3 h; obstetrics).</li><li>RBC:FFP 1:1 initially; cryo/fibrinogen if &lt; 1.5 g/L (&lt; 2 g/L in obstetric bleeding); platelets if &lt; 50.</li><li>Calcium gluconate/chloride; warm fluids and patient.</li><li>Reverse anticoagulants; stand down when controlled.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("calcium_gluconate")}; ${dr("vitamin_k")}; ${dr("noradrenaline")} (only after volume); PCC, cryoprecipitate, fibrinogen concentrate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obstetric: fibrinogen &gt; 2 g/L; early TXA.</li><li>Head injury: avoid permissive hypotension; platelets &gt; 100.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Trauma 4 h ago, bleeding", "TXA benefit lost after 3 h"],["Variceal bleed", "No TXA; terlipressin, endoscopy"],["On apixaban, bleeding", "Andexanet or PCC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>TACO, TRALI, hyperkalaemia, hypocalcaemia, hypothermia, infection, ARDS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief; haemovigilance reporting; VTE prophylaxis once haemostasis secure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Life-threatening bleeding", [F.s("Activate MHP, control source"), F.a, F.d("Trauma &lt; 3 h?"), F.b([["Yes", F.e("TXA + 1:1 blood")], ["No", F.e("1:1 blood, lab-guided")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lots of crystalloid", "Dilutional coagulopathy", "Blood early"],["Forgetting calcium", "Coagulopathy, hypotension", "Check iCa"],["TXA in GI bleeding", "VTE, no benefit", "Not for GI bleed"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lethal triad?", "Hypothermia, acidosis, coagulopathy.")}
${qa("Intern/MO", "TXA time window in trauma?", "Within 3 hours.")}
${qa("Specialist", "Fibrinogen target?", "&gt; 1.5 g/L (&gt; 2 in obstetrics).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stanworth SJ, et al. BSH guideline: haematological management of major haemorrhage (2022) (via search summary). <a href="https://b-s-h.org.uk/guidelines/guidelines/haematological-management-of-major-haemorrhage-2022" target="_blank" rel="noopener">BSH</a></li>
<li id="ref-2">NHS Scotland. Major haemorrhage protocol for non-obstetric adults (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/1922/major-haemorrhage-protocol-for-non-obstetric-adult-patients.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BSH guideline scope, MHP activation", "<span class='warn'>Search summary</span>", "BSH/NHS"],["Targets, TXA, ratios, reversal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mhpcalc"]], "qc")}
` }
]
});
