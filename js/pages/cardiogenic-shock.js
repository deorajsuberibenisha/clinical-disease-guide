/* Cardiogenic shock — NEW (batch N-206, 22 Dec 2026). Related: acs-adult, shock-adult, hf-adult, myocarditis, cardiac-tamponade, post-cardiac-arrest-care, vte-adult, arrhythmia-adult, echocardiogram-interpretation, mechanical-ventilation. Sources (search summaries): SCAI SHOCK stage classification and 2022 update (PubMed 35835491; PMC9851990 incl. figure; PMC10965643; PMC8492962; PMC11308837; PMC7665964; PMC9381657 table; Intensive Care Med s00134-024-07618-x; SCAI SHOCK 2026 update draft for public comment): stages A–E; validated in observational studies (166–10,004 patients), higher stages consistently associated with higher mortality; 2022 algorithm incorporates vasoactive-inotropic score; SHOCK trial 1999 early revascularisation improved outcomes; little trial data for MCS devices; scarce evidence for vasopressors/inotropes. Definitions (SBP &lt; 90, lactate), noradrenaline first line (SOAP II subgroup), CULPRIT-SHOCK culprit-only PCI, DanGer Shock microaxial flow pump survival benefit in STEMI-CS, ECLS-SHOCK no benefit of routine VA-ECMO, causes recalled, marked. Calculator: cshock. */
registerPage({
id: "cardiogenic-shock",
title: "Cardiogenic shock",
subtitle: "Cardiogenic shock is tissue hypoperfusion from primary cardiac failure: typically SBP < 90 mmHg for 30 minutes or more, or vasopressors needed, with end-organ hypoperfusion (cold peripheries, oliguria, confusion, lactate > 2 mmol/L) despite adequate filling. Acute MI with LV failure causes most cases (5–10% of STEMI); others include decompensated chronic heart failure, myocarditis, mechanical complications (VSR, papillary muscle rupture), arrhythmia, valve disease, PE and tamponade. Stage severity with the SCAI SHOCK classification: A at risk, B beginning (hypotension or tachycardia without hypoperfusion), C classic, D deteriorating, E extremis. Higher stages carry stepwise higher mortality. Management in a shock centre: urgent echo, ECG and coronary angiography. Early revascularisation of the culprit lesion only (SHOCK, CULPRIT-SHOCK). Noradrenaline is the first-line vasopressor, adding dobutamine for low output. Use cautious fluids only if preload-responsive, ventilation as needed, and correct arrhythmias. Selected AMI shock patients may receive a microaxial flow pump (DanGer Shock). Routine VA-ECMO did not improve survival (ECLS-SHOCK). Treat the cause (pericardiocentesis, surgery for mechanical complications, thrombolysis for PE).",
age: "Adults", specs: ["cardio","emerg","medicine"],
keywords: ["cardiogenic shock","SCAI shock stages","myocardial infarction shock","noradrenaline cardiogenic shock","dobutamine","lactate","mechanical circulatory support","Impella","VA-ECMO","culprit lesion PCI","low cardiac output","ventricular septal rupture"],
related: ["acs-adult","shock-adult","hf-adult","myocarditis","cardiac-tamponade","post-cardiac-arrest-care","vte-adult","arrhythmia-adult","echocardiogram-interpretation","mechanical-ventilation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SCAI stages A–E; higher stages consistently mean higher mortality;${r(1,2)} early revascularisation improves survival (SHOCK trial); evidence for vasopressors, inotropes and devices remains limited.${r(2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>SBP &lt; 90 + hypoperfusion.</p></div>
<div><h4>Stage</h4><p>SCAI A–E.</p></div>
<div><h4>Echo</h4><p>Find cause.</p></div>
<div><h4>AMI</h4><p>Culprit PCI.</p></div>
<div><h4>Drug</h4><p>Noradrenaline.</p></div>
<div><h4>Refractory</h4><p>MCS centre.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Coronary angiography and PCI are now available at JDWNRH; mechanical circulatory support is not — early recognition, thrombolysis for STEMI where PCI is delayed, and noradrenaline/dobutamine infusions are key ${LB.loc()}. Bedside echo helps identify tamponade and mechanical complications ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>In-hospital mortality 30–50% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced contractility → low output → hypotension → coronary hypoperfusion → further ischaemia (spiral); systemic inflammation and vasodilatation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Device selection; staging algorithm vs clinician.${r(2,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hypotension, cold clammy skin, oliguria, confusion, pulmonary oedema, raised JVP; RV shock: clear lungs, high JVP.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Septic, hypovolaemic, obstructive (PE, tamponade, tension pneumothorax) shock; mixed.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, troponin, echo (LV/RV, valves, VSR, tamponade).</li><li>Lactate, ABG, U&E, LFT; CXR.</li><li>Coronary angiography; PA catheter in selected.</li></ul>
` },

{ id: "staging", title: "Shock tool", html: `
<p>Enter findings: the tool estimates the SCAI stage and actions.</p>
<div class="calc" data-calc="cshock"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shock team; ICU/CCU; arterial line.</li><li>AMI: emergency angiography, culprit-lesion PCI (thrombolysis if PCI unavailable).${r(3)}</li><li>Noradrenaline to MAP ≥ 65; dobutamine for low output.</li><li>Fluid only if hypovolaemic/RV infarct and preload responsive.</li><li>Ventilation for respiratory failure; correct arrhythmias, electrolytes.</li><li>MCS (microaxial pump, ECMO) in selected patients at experienced centres.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("noradrenaline")}; ${dr("dobutamine")}; ${dr("adrenaline_inf")}; ${dr("vasopressin")}; ${dr("aspirin")}; ${dr("heparin_ufh")}; ${dr("furosemide")}; ${dr("amiodarone_iv")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>RV infarction: avoid nitrates/diuretics; cautious fluids.</li><li>Peripartum cardiomyopathy: specialist centre.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anterior STEMI, SBP 80, lactate 5", "SCAI C — PCI, noradrenaline"],["New loud murmur after MI", "VSR/papillary rupture — echo, surgery"],["Inferior STEMI, hypotensive after GTN", "RV infarct — fluid bolus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Multi-organ failure, arrhythmia, AKI, limb ischaemia (devices), death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Heart failure care, rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotension + hypoperfusion", [F.s("ECG, echo, lactate"), F.a, F.d("AMI?"), F.b([["Yes", F.e("Culprit PCI, noradrenaline ± dobutamine")], ["No", F.e("Treat cause: tamponade, PE, arrhythmia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Large fluid boluses", "Pulmonary oedema", "Assess preload"],["Delaying angiography", "Higher mortality", "Early transfer"],["Missing mechanical complication", "Death", "Echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Acute MI with LV failure.")}
${qa("Intern/MO", "First-line vasopressor?", "Noradrenaline.")}
${qa("Specialist", "Revascularisation strategy?", "Culprit-lesion-only PCI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Criteria for defining stages of cardiogenic shock severity (PubMed 35835491) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35835491/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SCAI SHOCK classification review (PMC9851990) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9851990/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Cardiogenic shock review (PMC8492962) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8492962" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">SCAI SHOCK 2026 update (public comment draft) (via search summary). <a href="https://www.scai.org/sites/default/files/2026-06/SCAI_SHOCK_2026_Update_for%20public%20comment.pdf" target="_blank" rel="noopener">SCAI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SCAI stages, mortality gradient, SHOCK trial, evidence gaps", "<span class='warn'>Search summary</span>", "SCAI/reviews"],["Noradrenaline, CULPRIT, DanGer, ECLS-SHOCK", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cshock"]], "qc")}
` }
]
});
