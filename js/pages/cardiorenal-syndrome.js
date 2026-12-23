/* Cardiorenal syndrome — NEW (batch N-257, 22 Dec 2026). Related: hf-adult, acute-heart-failure, aki-adult, ckd-adult, hfpef-adult, natriuretic-peptide-interpretation, ckd-electrolytes, hepatorenal-syndrome, cardiac-amyloidosis, sepsis-adult. Sources: no search run for this topic this batch — content recalled from Ronco classification (ADQI 2010), HFA position statement on diuretics in HF with congestion (Mullens et al., EJHF 2019: urine sodium &lt; 50–70 at 2 h / output &lt; 100–150 mL/h), ESC 2021 HF guideline and 2023 update, ADVOR (acetazolamide, NEJM 2022), AHA scientific statement on CRS (Rangaswami 2019), marked. Calculator: crscalc. */
registerPage({
id: "cardiorenal-syndrome",
title: "Cardiorenal syndrome",
subtitle: "Cardiorenal syndrome (CRS) is dysfunction of heart or kidney leading to dysfunction of the other. Classification (Ronco): Type 1: acute HF causing AKI (commonest); Type 2: chronic HF causing CKD; Type 3: AKI causing acute cardiac dysfunction; Type 4: CKD causing cardiac disease; Type 5: systemic disease (sepsis, amyloid, SLE) affecting both; Mechanisms: venous congestion (raised renal venous pressure is the main driver, more than low output), neurohormonal activation, inflammation. Key practical points in acute decompensated HF (ESC 2021/2023, AHA 2022, HFA 2019 diuretic statement): A modest creatinine rise (up to about 30%) during effective decongestion is usually NOT true kidney injury (\"permissive\" or haemoconcentration). Do NOT stop diuretics if the patient is still congested and improving. Worsening renal function with successful decongestion has a good prognosis; Assess congestion: JVP, oedema, lung ultrasound, natriuretic peptides, IVC; Diuretic response: spot urine sodium over 50–70 mmol/L at 2 hours after loop diuretic, or urine output over 100–150 mL/h in the first 6 hours. If inadequate, double the loop dose; then sequential nephron blockade (add a thiazide such as metolazone; acetazolamide: ADVOR; SGLT2 inhibitor); Watch potassium, sodium and magnesium; Continue GDMT where possible (ACEi, ARB or ARNI, MRA, SGLT2i). Temporary hold only for hyperkalaemia over 6, symptomatic hypotension or true AKI. A creatinine rise after starting RAAS inhibitors or SGLT2i is expected (accept up to 30% or so); Refractory congestion: ultrafiltration or dialysis; inotropes if low output (cold, hypoperfused); consider advanced HF therapies or palliation; Avoid NSAIDs and nephrotoxins;",
age: "Adults", specs: ["cardio","neph"],
keywords: ["cardiorenal syndrome","worsening renal function heart failure","Ronco classification","venous congestion kidney","decongestion creatinine rise acceptable","urine sodium diuretic response","sequential nephron blockade metolazone","acetazolamide ADVOR","SGLT2 inhibitor creatinine dip","ultrafiltration heart failure","GDMT continue AKI","HFA diuretic statement"],
related: ["hf-adult","acute-heart-failure","aki-adult","ckd-adult","hfpef-adult","natriuretic-peptide-interpretation","ckd-electrolytes","hepatorenal-syndrome","cardiac-amyloidosis","sepsis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In acute HF a creatinine rise during effective decongestion is usually acceptable — keep diuresing while congested; check diuretic response (urine Na &gt; 50–70 mmol/L at 2 h or &gt; 100–150 mL/h); escalate loop dose, then add thiazide/acetazolamide; continue GDMT unless K &gt; 6, hypotension or true AKI; ultrafiltration if refractory.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Driver</h4><p>Congestion.</p></div>
<div><h4>Creatinine ↑</h4><p>Often OK.</p></div>
<div><h4>Response</h4><p>Urine Na.</p></div>
<div><h4>Escalate</h4><p>Double loop.</p></div>
<div><h4>Add</h4><p>Thiazide/ACZ.</p></div>
<div><h4>Keep</h4><p>GDMT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Spot urine sodium is available in most hospital labs in Bhutan; furosemide, metolazone (where stocked) and spironolactone allow stepwise decongestion — avoid stopping diuretics for a small creatinine rise in a still-oedematous patient ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, often mismanaged by premature diuretic withdrawal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Renal venous congestion, low perfusion, RAAS/SNS activation, inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold creatinine rise; role of ultrafiltration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oedema, raised JVP, oliguria, rising creatinine.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-renal hypovolaemia (over-diuresis), ATN, obstruction, contrast AKI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E daily, urine Na, NT-proBNP, echo, lung ultrasound.</li></ul>
` },

{ id: "staging", title: "Cardiorenal tool", html: `
<p>Enter values: the tool interprets creatinine change and diuretic response.</p>
<div class="calc" data-calc="crscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Decongest; continue GDMT.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; metolazone; acetazolamide; ${dr("dapagliflozin")}; ${dr("spironolactone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD 4–5: higher loop doses.</li><li>Amyloid: low BP, careful.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Creatinine 120 → 145, still oedematous", "Continue diuresis"],["Urine Na 30 at 2 h", "Double loop dose"],["Cold, hypotensive, oliguric", "Low output — inotrope/specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Electrolyte disorders, AKI, readmission.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>U&amp;E 1–2 weeks after discharge; GDMT titration.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("AHF + rising creatinine", [F.s("Still congested?"), F.a, F.d("Diuretic response adequate?"), F.b([["Yes", F.e("Continue; accept creatinine rise")], ["No", F.e("Double loop → add thiazide/ACZ → UF")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping diuretic for creatinine rise", "Persistent congestion", "Assess congestion"],["Stopping SGLT2i for eGFR dip", "Lost benefit", "Expected dip"],["Ignoring electrolytes", "Arrhythmia", "Daily U&E"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest CRS type?", "Type 1.")}
${qa("Intern/MO", "Adequate response?", "Urine Na &gt; 50–70 mmol/L at 2 h.")}
${qa("Specialist", "ADVOR drug?", "Acetazolamide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mullens W, et al. HFA diuretics position statement (EJHF 2019) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/30600580/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Rangaswami J, et al. AHA statement on cardiorenal syndrome (2019) (recalled). <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000000664" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">Mullens W, et al. ADVOR trial (NEJM 2022) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2203094" target="_blank" rel="noopener">NEJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, diuretic strategy", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "crscalc"]], "qc")}
` }
]
});
