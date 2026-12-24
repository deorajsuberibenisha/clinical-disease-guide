/* VTE prophylaxis — NEW (batch N-152, 22 Dec 2026, session fac334e4). Sources (search summaries): AHRQ VTE prevention guide Appendix B (order sets: enoxaparin 40 mg SC daily; 30 mg daily if CrCl < 30; UFH 5000 units SC 8- or 12-hourly; mechanical prophylaxis when anticoagulant contraindicated; Padua and Caprini models; risk of over-prophylaxis); UW Health modified Padua appendix (< 4 low risk — no prophylaxis; ≥ 4 high risk; enoxaparin 40 mg SC daily preferred, UFH 5000 units alternative; CrCl < 30 → UFH); MDCalc Padua (score ≥ 4 high risk; contraindications major bleeding, low platelets, CrCl < 30 for LMWH; tool supports, does not replace judgement); Boston Medical Center 2019 VTE guideline (BMI > 40: enoxaparin 40 mg 12-hourly; contraindications severe renal disease, severe liver disease, bleeding disorder); AAFP Choosing Wisely (avoid prophylaxis in low-risk medical patients; objective risk stratification). Padua item weights per Barbar et al. 2010 as reproduced in these calculators. NEML 2025: enoxaparin and heparin 5000 IU/mL supplied to district hospitals with medical specialists. Bhutan STG: no section. Marked: surgical (Caprini) dosing details, extended prophylaxis (expert). */
registerPage({
id: "vte-prophylaxis",
title: "VTE Prophylaxis in Hospital Patients",
subtitle: "Every admitted adult needs a clot-risk and bleeding-risk check on admission. High-risk medical patients get enoxaparin 40 mg daily (or heparin 5000 units 8–12-hourly) unless bleeding risk is high; low-risk patients just walk.",
age: "Adults (hospital inpatients)", specs: ["medicine","surg"],
keywords: ["VTE prophylaxis","thromboprophylaxis","DVT prophylaxis","Padua score","Caprini score","enoxaparin 40 mg","heparin 5000 units","mechanical prophylaxis","compression devices","hospital acquired thrombosis"],
related: ["vte-adult","vte-pregnancy","perioperative-care","stroke-adult","hf-adult","pneumonia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Assess every adult on admission with the <b>Padua score</b> (medical) — <b>≥ 4 = high risk</b>.${r(1,2)} If high risk and bleeding risk is acceptable: <b>enoxaparin 40 mg SC once daily</b> (30 mg if CrCl &lt; 30, or UFH) or <b>heparin 5000 units SC 8–12-hourly</b>.${r(2,3)} Mechanical prophylaxis if anticoagulants are contraindicated; low-risk patients mobilise without drugs.${r(3,4)}</p>
<div class="glance">
<div><h4>Score</h4><p>Padua ≥ 4 = high.</p></div>
<div><h4>Drug</h4><p>Enoxaparin 40 mg daily.</p></div>
<div><h4>Kidneys</h4><p>CrCl &lt; 30 → 30 mg or UFH.</p></div>
<div><h4>Bleeding</h4><p>→ mechanical only.</p></div>
<div><h4>Low risk</h4><p>Walk, no drug.</p></div>
<div><h4>Re-check</h4><p>When condition changes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Enoxaparin and heparin are on the NEML, supplied to hospitals with medical specialists ${LB.loc()}. Where neither is available, early mobilisation and hydration are the minimum, with referral if risk is very high ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Why it matters", html: `
<p>Hospital-acquired VTE is common and preventable; prophylaxis reduces it, but giving it to low-risk patients causes bleeding without benefit.${r(5)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Immobility, inflammation, surgery and cancer combine stasis, vessel injury and hypercoagulability (Virchow's triad).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Risk model", "Padua (medical), Caprini (surgical), NICE tick-box", "Padua for medical; surgical team protocol for surgery"],["Obesity dose", "40 mg 12-hourly if BMI > 40 (one hospital guideline)", "Specialist/pharmacist advice " + LB.exp()]])}
` },

{ id: "presentation", title: "Who to assess", html: `
<ul><li>All adult admissions, within 24 h, and again when the clinical picture changes ${LB.exp()}.</li><li>Pregnant/postpartum women: see vte-pregnancy.</li></ul>
` },

{ id: "ddx", title: "Padua score items", html: `
${tbl(["Item", "Points"], [["Active cancer", "3"],["Previous VTE (not superficial)", "3"],["Reduced mobility (bed rest ≥ 3 days)", "3"],["Known thrombophilia", "3"],["Recent trauma or surgery (≤ 1 month)", "2"],["Age ≥ 70", "1"],["Heart or respiratory failure", "1"],["Acute MI or ischaemic stroke", "1"],["Acute infection or rheumatological disorder", "1"],["Obesity (BMI ≥ 30)", "1"],["Ongoing hormonal treatment", "1"]])}
<p>${r(2,6)}</p>
` },

{ id: "invest", title: "Before starting", html: `
<p>Platelets, creatinine (CrCl), clotting if liver disease; note active bleeding, recent intracranial bleed, spinal/epidural plans.${r(4,6)}</p>
` },

{ id: "staging", title: "Padua score and prophylaxis", html: `
<p>Tick risk factors and bleeding issues, enter CrCl and weight: the tool gives the score and a prophylaxis choice.</p>
<div class="calc" data-calc="padua"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Padua &lt; 4: mobilise, no drug.${r(2)}</li><li>Padua ≥ 4, no contraindication: ${dr("enoxaparin")} 40 mg SC daily, or ${dr("heparin_ufh")} 5000 units SC 8–12-hourly.${r(2,3)}</li><li>CrCl &lt; 30: enoxaparin 30 mg daily or UFH.${r(3)}</li><li>Bleeding/high bleeding risk: mechanical compression (devices or stockings where suitable) until safe to start drug.${r(3)}</li><li>Already on therapeutic anticoagulation: no extra prophylaxis.${r(1)}</li><li>Continue while risk lasts (usually until mobile/discharge) ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Dose", "Note"], [[dr("enoxaparin"), "40 mg SC daily; 30 mg if CrCl < 30", "Check platelets"],[dr("heparin_ufh"), "5000 units SC 8–12-hourly", "Preferred in severe kidney disease"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [["Surgical patients", "Surgical protocol (Caprini); start timing around surgery and neuraxial anaesthesia " + LB.exp()],["Stroke", "Haemorrhage excluded before drug prophylaxis " + LB.exp()],["Pregnancy", "See vte-pregnancy"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["78-year-old with pneumonia and heart failure, bed-bound", "Padua 6 (mobility 3 + age 1 + heart failure 1 + infection 1) — enoxaparin 40 mg"],["GI bleed admission with cancer", "Mechanical first; drug when bleeding controlled"],["CKD with CrCl 20", "UFH 5000 units or enoxaparin 30 mg"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, heparin-induced thrombocytopenia (check platelets), injection-site bruising ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Re-assess when mobility, bleeding or kidney function change; stop when mobile ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult admission", [F.s("Padua score"), F.a, F.b([["< 4", F.e("Mobilise")], ["≥ 4", F.s("Bleeding risk?")]]), F.a, F.b([["High", F.e("Mechanical")], ["Low", F.e("Enoxaparin 40 mg / UFH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Enoxaparin for every admission", "Bleeding without benefit", "Score first"],["Full dose in CrCl < 30", "Accumulation", "Adjust dose or UFH"],["Never re-assessing", "Missed change in risk", "Review on ward rounds"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Padua high-risk threshold?", "≥ 4.")}
${qa("Intern/MO", "Standard enoxaparin prophylaxis?", "40 mg SC once daily.")}
${qa("Specialist", "Prophylaxis when CrCl < 30?", "Enoxaparin 30 mg daily or UFH 5000 units.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AHRQ: Preventing hospital-associated VTE, Appendix B — summary.</li>
<li id="ref-2">UW Health: Modified Padua risk assessment — summary.</li>
<li id="ref-3">AHRQ order-set examples (enoxaparin, UFH, mechanical) — summary.</li>
<li id="ref-4">MDCalc: Padua Prediction Score — summary.</li>
<li id="ref-5">AAFP/Society of Hospital Medicine, Choosing Wisely — summary.</li>
<li id="ref-6">Boston Medical Center VTE prophylaxis guideline 2019 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Padua and doses", "<span class='warn'>Search summaries</span>", "AHRQ, UW, MDCalc"],["Bhutan STG", "<span class='warn'>No section</span>", "NEML checked"],["Surgical details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "padua"]], "qc")}
` }
]
});
