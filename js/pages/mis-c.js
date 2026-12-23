/* Multisystem inflammatory syndrome in children (MIS-C / PIMS-TS) — NEW (batch N-225, 22 Dec 2026). Related: kawasaki-child, covid-19, sepsis-child, shock-child, myocarditis, haemophagocytic-lymphohistiocytosis, dengue-child, acute-abdomen-child, hf-child, fever-approach. Sources (search summaries): CDC Clinical treatment of MIS-C; CDC/CSTE standardised surveillance case definition (December 2022; UC Davis paediatric clinical guideline Feb 2023); ACR clinical guidance for MIS-C (Henderson et al., June 2020, updated Nov 2020 and Oct 2021; PMC8559788 and tables; PMC9011620; PMC9383407; PMC8806161 table); AAP MIS-C interim guidance; CDC stacks 90767: confirmed (clinical + lab) or probable (clinical + epidemiological link within 60 days); IVIG first-tier 2 g/kg for hospitalised/Kawasaki criteria; glucocorticoids 1–2 mg/kg/day adjunctive for shock or organ-threatening disease; anakinra &gt; 4 mg/kg/day for refractory/MAS features; no routine second IVIG; low-dose aspirin unless platelets &lt; 100,000 or bleeding; methylprednisolone 10–30 mg/kg/day × 3 days in high-risk; anticoagulation variable. Epidemiology, investigations, follow-up, sport restriction recalled, marked. Calculator: miscalc. */
registerPage({
id: "mis-c",
title: "Multisystem inflammatory syndrome in children (MIS-C / PIMS-TS)",
subtitle: "MIS-C is a post-infectious hyperinflammatory syndrome occurring 2–6 weeks after SARS-CoV-2 infection, mainly in school-age children (median about 9 years). It is now less common with vaccination and newer variants, but it still occurs. Case definition (CDC/CSTE 2023): age under 21 with fever, clinically severe illness needing hospitalisation, and elevated CRP, plus: Involvement of ≥ 2 organ systems: cardiac (low ejection fraction, coronary dilatation, raised troponin or BNP), shock, haematological (low platelets or lymphocytes), GI (abdominal pain, vomiting, diarrhoea; may mimic appendicitis), or mucocutaneous (rash, conjunctivitis, oral changes, like Kawasaki); Evidence of SARS-CoV-2 (PCR, antigen or serology), or exposure within 60 days; No more likely alternative diagnosis (bacterial sepsis, toxic shock, Kawasaki, dengue, scrub typhus); Investigations: FBC, CRP, ferritin, D-dimer, fibrinogen, troponin, BNP, LFT, U&E, albumin, ECG, echocardiography, blood cultures, COVID serology. Treatment (ACR guidance): IVIG 2 g/kg (max 100 g) plus methylprednisolone 1–2 mg/kg/day. Pulse 10–30 mg/kg for shock or severe disease; Anakinra for refractory disease; Low-dose aspirin (3–5 mg/kg, max 81 mg) unless platelets are under 80–100 × 10⁹/L or there is bleeding; Anticoagulation if there is thrombosis, a giant aneurysm, or EF under 35%; Supportive PICU care: fluids cautiously, inotropes for cardiogenic or vasoplegic shock; Empirical antibiotics until sepsis is excluded; Taper steroids over 2–3 weeks. Follow-up echo at 2 weeks and 4–6 weeks. Cardiac function usually recovers. Avoid strenuous sport for 3–6 months, pending cardiology clearance.",
age: "Children and adolescents (&lt; 21 years)", specs: ["paeds","picu","cardio"],
keywords: ["MIS-C","PIMS-TS","multisystem inflammatory syndrome in children","post-COVID hyperinflammation","Kawasaki-like illness","IVIG MIS-C","coronary aneurysm child","paediatric shock COVID","anakinra","CDC MIS-C case definition","myocardial dysfunction child","COVID-19 children"],
related: ["kawasaki-child","covid-19","sepsis-child","shock-child","myocarditis","haemophagocytic-lymphohistiocytosis","dengue-child","acute-abdomen-child","hf-child","fever-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, high CRP and ≥ 2 organ systems (heart, shock, GI, skin/mucosa, blood) 2–6 weeks after SARS-CoV-2 → exclude sepsis; treat with IVIG 2 g/kg + steroids, aspirin, echo surveillance (ACR/CDC).${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>2–6 wk post-COVID.</p></div>
<div><h4>Features</h4><p>Fever, shock, GI, rash.</p></div>
<div><h4>Heart</h4><p>EF ↓, coronaries.</p></div>
<div><h4>Treat</h4><p>IVIG + steroids.</p></div>
<div><h4>Aspirin</h4><p>Low dose.</p></div>
<div><h4>Echo</h4><p>2 and 6 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IVIG supply in Bhutan is limited — discuss early with JDWNRH paediatrics; where IVIG is unavailable, methylprednisolone is the mainstay; exclude scrub typhus and dengue, which mimic MIS-C ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A rare but serious post-COVID complication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Post-infectious immune dysregulation; superantigen-like spike activity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid dose; anticoagulation; case definitions (CDC vs WHO).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent fever, abdominal pain, rash, conjunctivitis, shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, toxic shock, Kawasaki, appendicitis, dengue, scrub typhus, HLH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Inflammatory markers, troponin, BNP, D-dimer.</li><li>Echo, ECG, cultures, COVID serology.</li></ul>
` },

{ id: "staging", title: "MIS-C tool", html: `
<p>Tick features: the tool checks criteria and suggests treatment.</p>
<div class="calc" data-calc="miscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IVIG + steroids.${r(2)}</li><li>Aspirin, anticoagulation as indicated.</li><li>PICU support.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; ${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("aspirin")}; ${dr("enoxaparin")}; ${dr("ceftriaxone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: more myocardial involvement.</li><li>Vaccinated children: lower risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever + abdominal pain, 'appendicitis'", "Check CRP, troponin, COVID exposure"],["Shock with low EF", "Inotropes, cautious fluids, PICU"],["Fever persists after IVIG + steroids", "Anakinra; consider HLH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiogenic shock, coronary aneurysms, thrombosis, death (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 2 and 6 weeks; cardiology; sport restriction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Febrile child, high CRP", [F.s("≥ 2 organ systems + COVID link?"), F.a, F.d("Alternative diagnosis excluded?"), F.b([["Yes", F.e("MIS-C: IVIG + steroids, aspirin")], ["No", F.e("Treat sepsis/other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Fluid boluses in cardiogenic shock", "Pulmonary oedema", "Echo, inotropes"],["Missing as appendicitis", "Delayed therapy", "Think MIS-C"],["No echo follow-up", "Missed aneurysm", "Schedule"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Timing after COVID?", "2–6 weeks.")}
${qa("Intern/MO", "First-line treatment?", "IVIG 2 g/kg plus steroids.")}
${qa("Specialist", "Refractory therapy?", "Anakinra.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical treatment of MIS-C (via search summary). <a href="https://cdc.gov/mis/hcp/clinical-care-treatment/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">ACR clinical guidance for MIS-C (PMC8559788) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8559788" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UC Davis MIS-C clinical guideline 2023 (via search summary). <a href="https://health.ucdavis.edu/media-resources/pediatrics/documents/pdfs/clinical-guidelines/pcg- template-mis-c-feb-2023.pdf" target="_blank" rel="noopener">UC Davis</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Case definition, IVIG, steroids, anakinra, aspirin", "<span class='warn'>Search summary</span>", "CDC/ACR"],["Epidemiology, investigations, follow-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "miscalc"]], "qc")}
` }
]
});
