/* Pneumocystis jirovecii pneumonia (PJP/PCP). NEW disease (batch N-92, 9 Dec 2026). Related: hiv-adult, pneumonia-adult, cryptococcosis, toxoplasmosis.
   Sources read: Bhutan STG 2024 (no PJP section; co-trimoxazole used for other indications). NEML 2025: cotrimoxazole (sulphamethoxazole +
   trimethoprim) tablet/syrup, dapsone 50 mg, primaquine 7.5 mg listed; pentamidine, atovaquone, clindamycin not confirmed.
   Merck Manual Professional, Pneumocystis jirovecii pneumonia (read directly 9 Dec 2026: risk — HIV with CD4 < 200/µL or < 14%,
   transplant recipients, haematologic cancers, glucocorticoids/immunosuppressants; subacute dyspnoea, dry cough, fever, exertional
   desaturation, pneumothorax; hypoxaemia hallmark; CXR diffuse bilateral perihilar infiltrates, normal in 20–30%; CT ground glass,
   normal CT high NPV; diagnosis by staining induced sputum or BAL; start empirical treatment if suspicion high; first-line TMP/SMX;
   alternatives (21 days) trimethoprim + dapsone, clindamycin + primaquine, pentamidine (nephrotoxic, hypotension, hypoglycaemia),
   atovaquone (mild); glucocorticoids if PaO2 < 70 mmHg or A-a gradient ≥ 35 mmHg or SpO2 < 92% on room air — oral prednisone tapered
   over 21 days; start ART within 2 weeks; prophylaxis with TMP/SMX if previous PJP, CD4 < 100, or 100–200 with detectable viral load;
   stop when CD4 ≥ 200 for ≥ 3 months on ART; non-HIV patients have higher mortality).
   Kim et al. 2026, Korean J Intern Med, PMC13791204 (non-HIV PJP review, read via Europe PMC: risk — haematologic malignancy, solid tumour,
   transplant, autoimmune disease, corticosteroids, rituximab; 14-day mortality 20.6% non-HIV vs 1.4% HIV in one series; hospital
   mortality 30–50%; β-D-glucan adjunct only; TMP 15–20 mg/kg/day + SMX 75–100 mg/kg/day IV or PO in divided doses every 6–8 h for 14–21
   days (21 typical); alternatives IV pentamidine 4 mg/kg/day, primaquine 30 mg base/day + clindamycin 600 mg TDS, atovaquone 750 mg BD with
   food; exclude G6PD deficiency before primaquine; adjunctive steroids selective in non-HIV, high dose ≥ 1 mg/kg harmful in one study). */
registerPage({
id: "pneumocystis-pneumonia",
title: "Pneumocystis Pneumonia (PJP / PCP)",
subtitle: "A fungal lung infection in people with weak immunity — advanced HIV, transplants, blood cancers, or long courses of steroids or other immune-suppressing medicines. Breathlessness and dry cough creep up over days to weeks, and oxygen falls sharply on walking. Co-trimoxazole for 3 weeks treats it, with steroids if oxygen is low; co-trimoxazole prophylaxis prevents it.",
age: "Adults and children with immunosuppression", specs: ["id", "resp", "medicine", "emerg"],
keywords: ["pneumocystis pneumonia", "PCP", "PJP", "pneumocystis jirovecii", "pneumocystis carinii", "HIV pneumonia", "CD4 below 200", "co-trimoxazole prophylaxis", "exertional desaturation", "ground glass opacities immunocompromised"],
related: ["hiv-adult", "pneumonia-adult", "cryptococcosis", "toxoplasmosis", "g6pd-deficiency"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Progressive breathlessness, dry cough and fever over days–weeks, with oxygen falling on exertion, in someone with HIV (CD4 &lt; 200), a transplant, blood cancer or long-term steroids = suspect PJP (Merck).${r(1)} Start co-trimoxazole (trimethoprim 15–20 mg/kg/day) without waiting for proof (Merck; Kim 2026),${r(2)} for 21 days; add prednisone if PaO₂ &lt; 70 mmHg or SpO₂ &lt; 92% on air (Merck).</p>
<div class="glance">
<div><h4>Risk</h4><p>CD4 &lt; 200, transplant, steroids.</p></div>
<div><h4>Clue</h4><p>Desaturation on walking.</p></div>
<div><h4>CXR</h4><p>Bilateral perihilar; normal in 20–30%.</p></div>
<div><h4>Treat</h4><p>TMP-SMX 21 days.</p></div>
<div><h4>Steroid</h4><p>PaO₂ &lt; 70 / SpO₂ &lt; 92%.</p></div>
<div><h4>Non-HIV</h4><p>Mortality 30–50% (Kim 2026).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section for PJP. Co-trimoxazole, dapsone and primaquine are on the NEML; pentamidine and atovaquone were not found. Follow the national HIV programme for prophylaxis. Patients on long-term prednisolone or chemotherapy are also at risk — ask about these when a patient has unexplained breathlessness with low oxygen.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Pneumocystis jirovecii, a fungus (Merck)"],
["HIV risk", "CD4 &lt; 200/µL or &lt; 14% (Merck)"],
["Non-HIV risk", "Transplant, haematologic cancer, solid tumours, autoimmune disease, corticosteroids, rituximab (Merck; Kim 2026)"],
["Course", "Subacute in HIV; faster and more severe without HIV (Kim 2026)"],
["Mortality", "Non-HIV 30–50% in hospital; 14-day 20.6% vs 1.4% HIV in one series (Kim 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("PJP", [F.s("Weak cell-mediated immunity"), F.a, F.e("Pneumocystis multiplies in alveoli"), F.a, F.e("Alveolar inflammation, impaired gas exchange"), F.a, F.e("Hypoxaemia, worse on exertion"), F.a, F.b([["Treated early", F.ok("Good prognosis (Merck)")], ["Late / non-HIV", F.e("Respiratory failure")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Kim 2026", "This guide"], [
["Adjunctive corticosteroids", "If PaO₂ &lt; 70 mmHg / A-a ≥ 35 / SpO₂ &lt; 92%", "Routine in HIV; selective in non-HIV; high dose harmful in one study", "Use in HIV by Merck criteria; senior decision in non-HIV"],
["TMP-SMX dose", "First line (dose not on page)", "TMP 15–20 mg/kg/day; reduced doses studied in non-HIV", "15–20 mg/kg/day"],
["Duration", "21 days (alternatives)", "14–21 days; 21 typical", "21 days"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Breathlessness worsening over days to weeks", "Merck"],
["Dry cough, fever", "Merck"],
["Oxygen drops on exertion", "Merck"],
["Crackles may be heard; chest can sound normal", "Merck"],
["Sudden pain and breathlessness — pneumothorax", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial pneumonia", "Acute, productive, lobar consolidation — see pneumonia-adult"],
["Tuberculosis", "Longer illness, upper lobes, cavities, night sweats"],
["Cryptococcal or other fungal pneumonia", "Nodules; serum cryptococcal antigen"],
["CMV pneumonitis", "Transplant; viral testing"],
["Pulmonary oedema", "Heart failure signs"],
["Drug pneumonitis", "Methotrexate, chemotherapy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Pulse oximetry at rest and after walking", "Exertional desaturation (Merck)"],
["Arterial blood gas", "PaO₂ for steroid decision (Merck)"],
["Chest X-ray", "Bilateral perihilar infiltrates; normal in 20–30% (Merck)"],
["CT chest", "Ground glass; normal CT makes PJP unlikely (Merck)"],
["Induced sputum or BAL staining/PCR", "Confirms (Merck)"],
["Serum β-D-glucan", "Supportive only (Kim 2026)"],
["HIV test, CD4", "All patients"],
["G6PD", "Before primaquine or dapsone"]])}
` },

{ id: "staging", title: "PJP treatment helper", html: `
<p>Enter weight and oxygen values; the tool gives the TMP-SMX dose and the steroid decision (Merck; Kim 2026).</p>
<div class="calc" data-calc="pjpplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Start treatment early</b> when suspicion is high — do not wait for a confirmed diagnosis (Merck).${r(1)}</li>
<li><b>Co-trimoxazole (TMP-SMX)</b>: trimethoprim 15–20 mg/kg/day + sulfamethoxazole 75–100 mg/kg/day, IV or oral, divided every 6–8 h, for 21 days (Kim 2026; first line — Merck).${r(2)}</li>
<li><b>Corticosteroids</b> if PaO₂ &lt; 70 mmHg, A-a gradient ≥ 35 mmHg or SpO₂ &lt; 92% on air: oral prednisone tapered over 21 days (Merck). In non-HIV patients, used selectively (Kim 2026).</li>
<li><b>Alternatives</b> (allergy, intolerance, failure): trimethoprim + dapsone; clindamycin 600 mg TDS + primaquine 30 mg base/day (exclude G6PD deficiency); IV pentamidine 4 mg/kg/day; atovaquone 750 mg BD with food for mild disease (Merck; Kim 2026).</li>
<li><b>HIV</b>: start ART within 2 weeks of diagnosis (Merck).</li>
<li>Oxygen; ICU if respiratory failure.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
["Co-trimoxazole", "TMP 15–20 mg/kg/day + SMX 75–100 mg/kg/day, divided 6–8-hourly × 21 days", "Kim 2026 (1 source for mg/kg); Merck first line"],
["Prednisone / " + dr("prednisolone"), "Tapered over 21 days if hypoxaemic", "Merck"],
["Clindamycin + primaquine", "600 mg TDS + 30 mg base daily", "Kim 2026; Merck"],
["Pentamidine IV", "4 mg/kg/day — kidney injury, hypotension, hypoglycaemia", "Kim 2026; Merck"],
["Atovaquone", "750 mg BD with food (mild)", "Kim 2026; Merck"],
["Trimethoprim + dapsone", "Alternative", "Merck"]])}
<p class="small">Watch for TMP-SMX hyperkalaemia and kidney toxicity, especially with tacrolimus, ciclosporin or RAS blockers; it potentiates methotrexate and warfarin (Kim 2026).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["HIV, CD4 &lt; 100 or 100–200 with detectable viral load", "TMP-SMX prophylaxis; stop when CD4 ≥ 200 for ≥ 3 months on ART (Merck)"],
["Transplant, rituximab, long-term steroids", "High risk; faster course, higher mortality (Kim 2026)"],
["G6PD deficiency", "Avoid primaquine (Kim 2026)"],
["Kidney disease, calcineurin inhibitors", "Monitor potassium and creatinine (Kim 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["New HIV diagnosis, 3 weeks of dry cough, SpO₂ 95% falling to 86% on walking", "PJP likely — TMP-SMX; ABG; steroid if PaO₂ &lt; 70"],
["Kidney transplant on tacrolimus, rapid breathlessness, normal CXR", "CT chest; empirical TMP-SMX; watch potassium and creatinine"],
["Sulfa allergy, G6PD deficient", "Avoid primaquine; pentamidine or atovaquone (mild)"],
["Patient on prednisolone for months, now hypoxic", "Consider PJP; senior decision on steroid dose"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Respiratory failure", "Merck; Kim 2026"],
["Pneumothorax", "Merck"],
["Drug toxicity: hyperkalaemia, kidney injury", "Kim 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After 21 days of treatment, continue TMP-SMX prophylaxis while the risk persists; in HIV stop when CD4 ≥ 200 for ≥ 3 months on ART (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "CT in Pneumocystis pneumonia", src: "images/pcp-ct.jpg", mod: "High-resolution CT chest, axial", ctx: "Subacute phase", loc: "Both upper lungs", find: "Patchy foci of consolidation and fine interlobular septal thickening scattered through both lungs", interp: "Organising inflammatory infiltrate of PJP; CT can be abnormal when the chest X-ray looks normal", by: "Allen CM, AL-Jahdali HH, Irion KL, et al. (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:CT_of_infiltrates_of_pneumocystis_pneumonia.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Immunocompromised + breathless", [F.s("SpO₂ rest and walking; CXR; ABG"), F.a, F.d("PJP suspected?"), F.a, F.e("Start TMP-SMX, send sputum/BAL"), F.a, F.d("PaO₂ &lt; 70 or SpO₂ &lt; 92%?"), F.a, F.b([["Yes", F.e("Add prednisone (HIV)")], ["No", F.ok("TMP-SMX alone, 21 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normal CXR reassures", "20–30% normal (Merck)", "Walk test, CT"],
["Waiting for confirmation", "Deterioration", "Treat empirically (Merck)"],
["Forgetting non-HIV patients", "Highest mortality", "Ask about steroids, chemo, rituximab (Kim 2026)"],
["Primaquine without G6PD test", "Haemolysis", "Test first (Kim 2026)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CD4 threshold for PJP risk in HIV?", "Below 200/µL or 14% (Merck).")}
${qa("Intern/MO", "When are steroids added?", "PaO₂ &lt; 70 mmHg, A-a gradient ≥ 35 mmHg or SpO₂ &lt; 92% on room air (Merck).")}
${qa("Specialist", "TMP-SMX treatment dose?", "Trimethoprim 15–20 mg/kg/day with SMX 75–100 mg/kg/day, divided 6–8-hourly, for 21 days (Kim 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pneumocystis jirovecii pneumonia. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/pneumonia/pneumocystis-jirovecii-pneumonia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Kim J, Yoon C, Kim B, Park SY. Pneumocystis jirovecii pneumonia in non-human immunodeficiency virus patients. Korean J Intern Med 2026. <a href="https://europepmc.org/article/PMC/PMC13791204" target="_blank" rel="noopener">PMC13791204</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML co-trimoxazole, dapsone, primaquine"],
["Merck, Kim 2026", "<span class='pass'>Read directly</span>", ""],
["TMP-SMX mg/kg dose", "<span class='unv'>1 source</span>", "Kim 2026"],
["Steroid thresholds", "<span class='pass'>2 sources</span>", "Merck; Kim 2026 (selective)"],
["Calculator", "<span class='pass'>Tested</span>", "pjpplan"]], "qc")}` }
]
});
