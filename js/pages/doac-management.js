/* Direct oral anticoagulants (DOACs): dosing, procedures and bleeding — NEW (batch N-147, 22 Dec 2026). Related: af-adult, vte-adult, warfarin-inr-management, bleeding-adult, stroke-adult, perioperative-care, ckd-adult, heparin-induced-thrombocytopenia, prescribing-renal-hepatic. Sources (search summaries): Reviews of DOAC reversal (PMC6913453, PMC6055488, CCJM 2021, Anticoagulation Forum guidance): idarucizumab agent of choice for dabigatran; andexanet for apixaban/rivaroxaban (&gt; 90% anti-Xa reduction; thrombotic/stroke concern; cost); 4F-PCC 50 IU/kg when specific agents unavailable; haemodialysis for dabigatran; evidence for PCC weak. PAUSE perioperative interruption schedule and dose-reduction criteria not retrieved — recalled, marked. Calculator: doacplan. */
registerPage({
id: "doac-management",
title: "Direct oral anticoagulants (DOACs): dosing, procedures and bleeding",
subtitle: "Apixaban, rivaroxaban, edoxaban and dabigatran need dose checks for kidney function, age and weight. For planned procedures stop them for 1–4 days depending on the drug, kidney function and bleeding risk, without heparin bridging. For major bleeding stop the drug, support, give tranexamic acid and a specific reversal agent or prothrombin complex concentrate.",
age: "Adults", specs: ["medicine","cardio","emerg","surg"],
keywords: ["DOAC","NOAC","apixaban","rivaroxaban","edoxaban","dabigatran","anticoagulant bleeding","reversal","idarucizumab","andexanet","perioperative anticoagulation"],
related:["af-adult","vte-adult","warfarin-inr-management","bleeding-adult","stroke-adult","perioperative-care","ckd-adult","heparin-induced-thrombocytopenia","prescribing-renal-hepatic"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Major bleeding: stop, support, tranexamic acid; <b>idarucizumab</b> for dabigatran, <b>andexanet</b> or <b>PCC 50 IU/kg</b> for factor Xa inhibitors.${r(1,2)} Planned surgery: stop 1–2 days (Xa inhibitors) or 1–4 days (dabigatran by kidney function); no bridging ${LB.exp("PAUSE RECALLED")}.</p>
<div class="glance">
<div><h4>Dose</h4><p>Kidney, age, weight.</p></div>
<div><h4>Low risk</h4><p>Stop 1 day.</p></div>
<div><h4>High risk</h4><p>Stop 2 days.</p></div>
<div><h4>Dabigatran</h4><p>Longer if CrCl &lt; 50.</p></div>
<div><h4>No bridge</h4><p>No heparin.</p></div>
<div><h4>Bleed</h4><p>Specific reversal/PCC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Apixaban is the only DOAC on NEML 2025: 2.5 mg tablet, national and regional referral hospitals (5 mg = 2 tablets, 10 mg = 4 tablets). Dabigatran, rivaroxaban and edoxaban are not listed. Supply of idarucizumab, andexanet and PCC is limited and may change; warfarin remains common ${LB.loc()}. Check the current national formulary and blood bank stocks before relying on reversal agents ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Agents and dosing", html: `
${tbl(["Drug", "AF dose", "Reduce when"], [["Apixaban", "5 mg twice daily", "2.5 mg twice daily if 2 of: age ≥ 80, weight ≤ 60 kg, creatinine ≥ 133 µmol/L"],["Rivaroxaban", "20 mg daily with food", "15 mg if CrCl 15–49"],["Edoxaban", "60 mg daily", "30 mg if CrCl 15–50, weight ≤ 60 kg or P-gp inhibitors"],["Dabigatran", "150 mg twice daily", "110 mg if age ≥ 80 or high bleed risk; avoid CrCl &lt; 30"]])}
<p>Doses ${LB.exp("RECALLED LABELS")}. Use Cockcroft-Gault CrCl with actual weight.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Apixaban, rivaroxaban and edoxaban inhibit factor Xa; dabigatran inhibits thrombin. Short half-lives (about 12 h) make timed interruption possible; dabigatran is ~80% renally cleared.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Andexanet reverses anti-Xa activity but carries thrombotic risk and high cost;${r(1)} PCC has weaker evidence but is widely available.${r(2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Bleeding: gastrointestinal, intracranial, urinary, after trauma or surgery.</li><li>Unexpected: missed dose reductions in elderly or kidney impairment.</li></ul>
` },

{ id: "ddx", title: "Contraindications and cautions", html: `
${tbl(["Situation", "Use instead"], [["Mechanical heart valve", "Warfarin"],["Moderate–severe mitral stenosis", "Warfarin"],["Antiphospholipid syndrome (triple positive)", "Warfarin"],["Pregnancy, breastfeeding", "LMWH"],["CrCl &lt; 15", "Warfarin/specialist"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, creatinine (CrCl), LFT before starting and at least yearly (more often if CrCl &lt; 60 or age ≥ 75).</li><li>Bleeding: time of last dose, CrCl, FBC, coagulation; drug-specific anti-Xa or dilute thrombin time if available.</li></ul>
` },

{ id: "staging", title: "Perioperative and bleeding tool", html: `
<p>Enter drug, kidney function and situation: the tool gives the interruption plan or the bleeding steps (PAUSE-based timings recalled).</p>
<div class="calc" data-calc="doacplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Minor bleeding: local measures, delay/omit a dose, review dose and interactions.</li><li>Major bleeding: stop drug, resuscitate, transfuse, ${dr("tranexamic_acid")}; activated charcoal if last dose within 2–4 h ${LB.exp()}; dabigatran — idarucizumab 5 g IV, or dialysis; Xa inhibitors — andexanet or 4F-PCC 50 IU/kg.${r(1,2)}</li><li>Planned procedure: Xa inhibitors stop 1 day before low/moderate and 2 days before high bleeding-risk; dabigatran 1–2 days (CrCl ≥ 50) or 2–4 days (CrCl 30–49); resume 24 h after low-risk and 48–72 h after high-risk ${LB.exp()}.</li><li>No heparin bridging for DOAC interruption ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("apixaban")}, ${dr("dabigatran")}; rivaroxaban and edoxaban (plain text). Interactions: strong CYP3A4/P-gp inhibitors (ketoconazole, ritonavir) and inducers (rifampicin, carbamazepine, phenytoin) — avoid ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: check dose criteria; falls are not a reason to withhold.</li><li>Obesity &gt; 120 kg: apixaban/rivaroxaban acceptable for VTE ${LB.exp()}.</li><li>Cancer-associated VTE: apixaban, rivaroxaban, edoxaban options (avoid GI/GU luminal cancers with some).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["82 y, 55 kg, Cr 120 on apixaban 5 mg bd", "Reduce to 2.5 mg bd (2 criteria)"],["Hip fracture surgery, last apixaban 12 h ago", "Delay surgery ~24–48 h if safe; no reversal routinely"],["Intracranial bleed on rivaroxaban", "Andexanet or PCC 50 IU/kg, neurosurgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding (lower intracranial bleeding than warfarin), GI bleeding (higher with dabigatran/rivaroxaban), thrombosis after interruption or reversal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review adherence, bleeding, CrCl, weight and interactions at least yearly; 3–6-monthly if CrCl &lt; 60 ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient on a DOAC", [F.s("Check drug, dose, CrCl"), F.a, F.d("Bleeding or procedure?"), F.b([["Major bleed", F.e("Stop, TXA, idarucizumab / andexanet or PCC")], ["Procedure", F.e("Stop 1–4 days by drug, CrCl, risk; no bridging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Wrong apixaban reduction (one criterion)", "Stroke", "Need 2 of 3"],["Bridging with heparin", "Bleeding", "Not needed"],["DOAC with mechanical valve", "Valve thrombosis", "Warfarin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Reversal agent for dabigatran?", "Idarucizumab.")}
${qa("Intern/MO", "Apixaban dose-reduction criteria?", "Two of: age ≥ 80, weight ≤ 60 kg, creatinine ≥ 133 µmol/L.")}
${qa("Specialist", "PCC dose for Xa-inhibitor bleeding?", "50 IU/kg when specific agent unavailable.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Reversal of direct oral anticoagulants: review (PMC6913453) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6913453" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Management of DOAC-associated bleeding (PMC6055488) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6055488" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">DOAC reversal update. Cleve Clin J Med 2021;88:98 (via search summary). <a href="https://www.ccjm.org/content/88/2/98" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Reversal agents", "<span class='warn'>Search summary</span>", "Reviews"],["Doses, PAUSE timings", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "doacplan"]], "qc")}
` }
]
});
