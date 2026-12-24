/* Legionnaires' disease (Legionella pneumonia) — NEW (batch N-363, 22 Dec 2026). Related: pneumonia-adult, hospital-acquired-pneumonia, mycoplasma-pneumoniae-infection, hyponatraemia-adult, sepsis-adult, fever-returned-traveller, outbreak-notifiable, ntm-infection, chronic-cough-adult, hiv-adult. Sources (search summaries): CDC Legionella clinical guidance (lower respiratory specimen culture/PCR + urinary antigen; UAT detects L. pneumophila serogroup 1 only; first-line pneumonia treatment may not cover Legionella; ~10–15% travel-associated); Infect Dis Ther 2022 "Legionnaires' disease: update on diagnosis and treatment" (PubMed 35505000, PMC9124264 — 20–50% undiagnosed if UAT alone; fluoroquinolone or azithromycin; delay worsens prognosis; risk factors; evidence observational); MSD Manual Legionella infections (hyponatraemia, hypophosphataemia, raised transaminases, CRP). Water sources, clinical clues, duration, notification recalled, marked. Calculator: legcalc. */
registerPage({
id: "legionnaires-disease",
title: "Legionnaires' disease (Legionella pneumonia)",
subtitle: "Diagnosis: lower respiratory culture or PCR plus urinary antigen. Urinary antigen detects only L. pneumophila serogroup 1, so 20–50% of cases are missed if it is the only test (via search summary). Treatment: levofloxacin, moxifloxacin or azithromycin (preferred macrolide). Delayed treatment worsens outcome. Risk factors: older age, male sex, smoking, chronic lung disease, immunosuppression (including anti-TNF), cancer, alcohol. About 10–15% of cases are travel-related. Laboratory: hyponatraemia, hypophosphataemia, raised transaminases and CRP. Recalled: Sources: water systems (cooling towers, hot water, spas); Features: high fever, confusion, diarrhoea, relative bradycardia; Treat 7–10 days (longer if severe or immunosuppressed); Notifiable;",
age: "Adults, especially older smokers and immunosuppressed", specs: ["id","resp","medicine"],
keywords: ["Legionnaires disease","Legionella","atypical pneumonia","urinary antigen","levofloxacin pneumonia","azithromycin pneumonia","hyponatraemia pneumonia","cooling tower","hot tub","travel pneumonia","Pontiac fever","notifiable pneumonia"],
related: ["pneumonia-adult","hospital-acquired-pneumonia","mycoplasma-pneumoniae-infection","hyponatraemia-adult","sepsis-adult","fever-returned-traveller","outbreak-notifiable","ntm-infection","chronic-cough-adult","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe pneumonia with high fever, confusion, diarrhoea, low sodium or deranged liver tests — especially in an older smoker, an immunosuppressed person or someone back from travel or exposed to hot tubs or cooling towers — should prompt a Legionella urine antigen plus a sputum PCR or culture and immediate cover with levofloxacin or azithromycin, because a negative urine test does not exclude it, delays increase deaths, and every case should be notified so the water source can be traced.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clues</h4><p>Confusion, diarrhoea.</p></div>
<div><h4>Lab</h4><p>Low Na, ↑ LFT.</p></div>
<div><h4>Test</h4><p>Urine Ag + PCR.</p></div>
<div><h4>Neg urine</h4><p>Doesn't exclude.</p></div>
<div><h4>Treat</h4><p>Levo or azithro.</p></div>
<div><h4>Notify</h4><p>Find the water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Legionella testing is limited; in severe pneumonia with these clues, include azithromycin or levofloxacin in empirical therapy, and report clusters linked to hotels or hot springs (tshachu) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cause of 2–9% of community pneumonia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inhaled aerosols; intracellular replication in alveolar macrophages.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fluoroquinolone vs macrolide superiority.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever > 39 °C, cough, dyspnoea, confusion, diarrhoea, relative bradycardia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumococcal pneumonia, Mycoplasma, influenza, Q fever, psittacosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine antigen, sputum PCR/culture, U&E, LFT, phosphate, CXR.</li></ul>
` },

{ id: "staging", title: "Legionella tool", html: `
<p>Enter features: the tool gives probability and plan.</p>
<div class="calc" data-calc="legcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early targeted antibiotics; supportive care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levofloxacin")} 750 mg daily or ${dr("azithromycin")} 500 mg daily; ${dr("moxifloxacin")} alternative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant/immunosuppressed: longer course, ID advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe CAP, Na 126, diarrhoea", "Add Legionella cover; send urine Ag"],["Negative urine Ag, strong suspicion", "Sputum PCR; continue cover"],["Two cases from same hotel", "Notify public health"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, AKI, rhabdomyolysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat CXR at 6–8 weeks if smoker/older.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe pneumonia", [F.s("Clues: confusion, diarrhoea, low Na, travel"), F.a, F.d("Legionella possible?"), F.b([["Yes", F.e("Urine Ag + PCR; levo/azithro; notify")], ["No", F.e("Standard CAP regimen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Beta-lactam alone", "No Legionella cover", "Add macrolide/FQ"],["Trusting negative urine Ag", "Missed non-sg1", "PCR"],["Not notifying", "Outbreak continues", "Report"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Electrolyte clue?", "Hyponatraemia.")}
${qa("Intern/MO", "Urine antigen limitation?", "Only serogroup 1.")}
${qa("Specialist", "First-line?", "Levofloxacin or azithromycin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC Legionella clinical guidance (via search summary). <a href="https://www.cdc.gov/legionella/hcp/clinical-guidance/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">Legionnaires' disease update 2022 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35505000/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MSD Manual Legionella (via search summary). <a href="https://www.msdmanuals.com/professional/Infectious-diseases/gram-negative-bacilli/legionella-infections" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment, risks", "<span class='warn'>Search summary</span>", "CDC/review"],["Duration, sources", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "legcalc"]], "qc")}
` }
]
});
