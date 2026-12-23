/* Acute transfusion reactions — NEW (batch N-283, 22 Dec 2026). Related: transfusion-adult, major-haemorrhage, anaphylaxis-adult, haemolytic-anaemia, blood-donation, sickle-cell-disease, acute-heart-failure, ards-adult, dic-adult, aki-adult. Sources (search summaries): BSH Guideline on the investigation and management of acute transfusion reactions (BCSH Blood Transfusion Task Force; last reviewed July 2023): initial treatment directed at presenting problem not classification; SHOT definitions — acute within 24 h, TRALI within 6 h, TACO within 12 h (accepted to 24 h); TRALI vs TACO difficult and may coexist, echo/NT-proBNP (1.5× rise suggests TACO); AHTR features and stop transfusion (NNUH trust guideline, Australian draft ATR guideline, ISBT). Reaction definitions, specific treatments, investigations and prevention recalled, marked. Calculator: atrcalc. */
registerPage({
id: "transfusion-reactions",
title: "Acute transfusion reactions",
subtitle: "Adverse reactions during or after transfusion of blood components. Acute reactions occur within 24 hours (SHOT definition). Initial treatment is directed at the presenting problem and does not depend on knowing the type first (ISBT/BSH). Main types (recalled, with search summary): Febrile non-haemolytic reaction (commonest): temperature rise of 1 °C or more (or 38–39 °C) with chills, otherwise well; caused by cytokines or antibodies to white cells; Allergic reactions: urticaria or itch (mild); anaphylaxis (hypotension, bronchospasm, angioedema), sometimes with IgA deficiency and anti-IgA; Acute haemolytic transfusion reaction (AHTR): usually ABO incompatibility from wrong-patient errors. Fever, rigors, loin or back pain, chest pain, hypotension, dark urine (haemoglobinuria), DIC, AKI; can be fatal after a few millilitres; Transfusion-associated circulatory overload (TACO): within 12 hours (up to 24). Breathlessness, hypertension, raised JVP, pulmonary oedema; risk factors are elderly age, small size, heart failure, renal impairment, positive fluid balance and rapid infusion. NT-proBNP rise (over 1.5 times pre-transfusion) supports it; Transfusion-related acute lung injury (TRALI): within 6 hours. Hypoxia, bilateral infiltrates, often hypotension and fever, without circulatory overload; donor antibodies to leucocytes. TRALI and TACO can be hard to distinguish and may coexist; Bacterial contamination (septic reaction): high fever, rigors, hypotension soon after starting, especially with platelets (stored warm); Delayed haemolytic reaction (5–14 days, falling Hb, jaundice) and transfusion-associated graft-versus-host disease are outside the acute window; Management: STOP the transfusion if there is anything more than mild fever or itch; keep the IV line open with saline (new giving set); Check patient identity against the component label and paperwork (bedside check); call for medical review; ABC and vital signs; Mild (isolated fever under about 39 °C or itch or urticaria only, stable): paracetamol or an antihistamine; may restart slowly with close observation; Moderate to severe: do not restart. Anaphylaxis: IM adrenaline and the anaphylaxis protocol. Suspected AHTR: fluids to maintain urine output over 1 mL/kg/h, treat DIC, inform the transfusion laboratory immediately (another patient may receive the wrong unit). TACO: sit up, oxygen, IV furosemide. TRALI: oxygen and ventilatory support (diuretics may harm). Sepsis: blood cultures from patient and unit, broad-spectrum antibiotics; Investigations: return the unit and giving set to the lab; repeat group and antibody screen, direct antiglobulin test (DAT), FBC, U&E, LFT, bilirubin, LDH, haptoglobin, coagulation, urinalysis for haemoglobin; blood cultures if febrile; chest X-ray if breathless; Report to the hospital transfusion team and haemovigilance system (SHOT/national); Prevention: correct patient identification at sampling and bedside, TACO risk assessment (slow rate, single-unit transfusion, diuretic), restrictive transfusion thresholds;",
age: "All ages", specs: ["medicine","emerg"],
keywords: ["transfusion reaction","acute transfusion reaction","febrile non-haemolytic transfusion reaction","acute haemolytic transfusion reaction ABO incompatibility","TACO transfusion associated circulatory overload","TRALI transfusion related acute lung injury","allergic transfusion reaction anaphylaxis IgA","bacterial contamination platelets","stop transfusion check identity","SHOT haemovigilance","BSH acute transfusion reaction guideline","direct antiglobulin test after transfusion"],
related: ["transfusion-adult","major-haemorrhage","anaphylaxis-adult","haemolytic-anaemia","blood-donation","sickle-cell-disease","acute-heart-failure","ards-adult","dic-adult","aki-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Any reaction beyond mild fever or itch: STOP the transfusion, keep the line open with saline, re-check patient identity against the unit, assess ABC, and treat the problem in front of you — anaphylaxis (IM adrenaline), haemolysis/ABO error (fluids, urine output, DIC care, tell the lab now), TACO (sit up, oxygen, furosemide), TRALI (oxygen/ventilation), sepsis (cultures, antibiotics); send unit and bloods to the lab and report to haemovigilance.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Stop + ID check.</p></div>
<div><h4>Commonest</h4><p>Febrile.</p></div>
<div><h4>Deadliest</h4><p>ABO.</p></div>
<div><h4>TACO</h4><p>≤ 12 h, furosemide.</p></div>
<div><h4>TRALI</h4><p>≤ 6 h, oxygen.</p></div>
<div><h4>Report</h4><p>Haemovigilance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the National Blood Transfusion Service (JDWNRH blood bank and hospital blood banks) handles components — perform a two-person bedside identity check, observe vital signs at 15 minutes, and report every reaction to the blood bank ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Recognise quickly; most serious reactions are preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antibody–antigen reactions, cytokines, volume overload, contamination.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Restarting after mild febrile reactions; premedication (not recommended routinely).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, rigors, urticaria, dyspnoea, hypotension, pain, dark urine.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Underlying sepsis, disease progression, drug reaction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Return unit; group/screen, DAT, FBC, U&amp;E, LFT, LDH, haptoglobin, coagulation, urinalysis, cultures, CXR.</li></ul>
` },

{ id: "staging", title: "Acute transfusion reaction tool", html: `
<p>Tick features: the tool suggests the likely type and actions.</p>
<div class="calc" data-calc="atrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop, check, treat by problem, investigate, report.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("hydrocortisone_iv")}; ${dr("cetirizine")}; ${dr("paracetamol")}; ${dr("furosemide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/heart failure: TACO risk assessment.</li><li>Sickle cell disease: hyperhaemolysis, alloantibodies.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rigors, back pain 10 min into unit", "Stop, ID check, suspect ABO — fluids, lab alert"],["SpO2 falls, BP 180/100 after 3 units in 80-year-old", "TACO — sit up, oxygen, furosemide"],["Temp 38.3, otherwise well", "Paracetamol, observe, restart slowly"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, DIC, AKI, ARDS, alloimmunisation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haemovigilance report; future component modifications (e.g. washed for IgA).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reaction during transfusion", [F.s("Stop, saline, ID check, ABC"), F.a, F.d("Only mild fever/itch?"), F.b([["Yes", F.e("Paracetamol/antihistamine, restart slowly")], ["No", F.e("Do not restart; treat by syndrome; lab + report")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Continuing transfusion", "More harm", "Stop first"],["Not telling the lab", "Second wrong-unit victim", "Immediate call"],["Diuretics for TRALI", "Hypotension", "Distinguish TACO"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest reaction?", "Febrile non-haemolytic.")}
${qa("Intern/MO", "Deadliest cause?", "ABO incompatibility (identification error).")}
${qa("Specialist", "TACO vs TRALI clue?", "Hypertension/raised JVP and NT-proBNP rise favour TACO.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BSH. Guideline on investigation and management of acute transfusion reactions (via search summary). <a href="https://b-s-h.org.uk/guidelines/guidelines/guideline-on-the-investigation-and-management-of-acute-transfusion-reactions" target="_blank" rel="noopener">BSH</a></li>
<li id="ref-2">NNUH Transfusion reaction guideline (via search summary). <a href="https://www.nnuh.nhs.uk/publication/download/transfusion-reaction-guideline-ca4029-v5" target="_blank" rel="noopener">NNUH</a></li>
<li id="ref-3">ISBT. Acute transfusion reaction resources (via search summary). <a href="https://www.isbtweb.org/" target="_blank" rel="noopener">ISBT</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Timing definitions, initial principle, TRALI/TACO", "<span class='warn'>Search summary</span>", "BSH/SHOT"],["Specific treatments, investigations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "atrcalc"]], "qc")}
` }
]
});
