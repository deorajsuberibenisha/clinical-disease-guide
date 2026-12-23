/* Heparin therapy: unfractionated heparin and LMWH dosing and monitoring — NEW (batch N-268, 22 Dec 2026). Related: vte-adult, vte-prophylaxis, heparin-induced-thrombocytopenia, acs-adult, vte-pregnancy, periprocedural-anticoagulation, doac-management, warfarin-inr-management, cancer-associated-thrombosis, coagulation-tests. Sources: no search run for this topic this batch — content recalled from ACCP antithrombotic therapy guidelines (Garcia, Chest 2012: parenteral anticoagulants), Raschke weight-based nomogram (Ann Intern Med 1993), ASH 2018 VTE treatment and HIT guidelines, ESC 2023 ACS (UFH dosing), ASRA 2018 regional anaesthesia in anticoagulated patients, BNF enoxaparin/protamine dosing, marked. Calculator: heparincalc. */
registerPage({
id: "heparin-therapy",
title: "Heparin therapy: unfractionated heparin and LMWH dosing and monitoring",
subtitle: "Heparins potentiate antithrombin (UFH inhibits thrombin and Xa; LMWH mainly Xa). LMWH (enoxaparin, dalteparin, tinzaparin): weight-based, predictable, no routine monitoring; preferred for most VTE treatment and prophylaxis, ACS and pregnancy. Enoxaparin treatment: 1 mg/kg every 12 hours or 1.5 mg/kg once daily; Enoxaparin prophylaxis: 40 mg once daily (20 mg if CrCl under 30; consider higher doses in obesity); Renal impairment (CrCl under 30 mL/min): enoxaparin 1 mg/kg once daily for treatment, or use UFH; Anti-Xa monitoring (peak 3–4 hours after the dose) in pregnancy, severe renal impairment, extremes of weight (under 50 kg or over 120–150 kg) and children; Unfractionated heparin (UFH): short half-life (about 60–90 minutes), fully reversible with protamine, not renally cleared. Preferred if bleeding risk is high, a procedure is imminent, CrCl is under 30, there is haemodynamic instability (massive PE before or with thrombolysis), or on ECMO or bypass. VTE weight-based nomogram (Raschke): bolus 80 units/kg, then 18 units/kg/hour infusion; ACS: bolus 60 units/kg (max 4000), then 12 units/kg/hour (max 1000/hour); Check aPTT (or anti-Xa 0.3–0.7 IU/mL) 6 hours after starting and 6 hours after each change; target aPTT ratio about 1.5–2.5 (local lab-calibrated); once in range on two checks, check daily; Subcutaneous UFH prophylaxis: 5000 units every 8–12 hours; Adverse effects: Bleeding; Heparin-induced thrombocytopenia (HIT): platelet fall over 50% at days 5–10 with thrombosis; risk higher with UFH and after surgery. Use the 4T score; stop all heparin and start a non-heparin anticoagulant (argatroban, fondaparinux or a DOAC); Hyperkalaemia (aldosterone suppression); Osteoporosis with long-term UFH; Monitor platelets in patients on UFH or after cardiac surgery (baseline, then every 2–3 days from day 4 to day 14). Reversal: Protamine 1 mg per 100 units of UFH given in the last 2–3 hours (max 50 mg; slow IV; risk of anaphylaxis with fish allergy, prior protamine insulin, or vasectomy); LMWH: protamine 1 mg per 1 mg enoxaparin within 8 hours (only about 60% reversal of anti-Xa activity); Neuraxial anaesthesia: prophylactic LMWH stop at least 12 hours before (24 hours for treatment doses); UFH infusion stop 4–6 hours before with a normal aPTT (ASRA/ESAIC).",
age: "Adults (children: specialist dosing)", specs: ["medicine","cardio"],
keywords: ["heparin therapy","unfractionated heparin infusion nomogram","heparin bolus 80 units/kg 18 units/kg/hour","aPTT monitoring heparin","anti-Xa monitoring LMWH","enoxaparin dose renal impairment","LMWH obesity dosing","protamine reversal heparin","heparin induced thrombocytopenia 4T","heparin hyperkalaemia","neuraxial anaesthesia LMWH timing","UFH vs LMWH choice"],
related: ["vte-adult","heparin-induced-thrombocytopenia","acs-adult","vte-pregnancy","periprocedural-anticoagulation","doac-management","warfarin-inr-management","coagulation-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">LMWH for most patients (enoxaparin 1 mg/kg bd or 1.5 mg/kg od; reduce if CrCl &lt; 30; anti-Xa in pregnancy, extremes of weight, renal failure); UFH when bleeding risk/procedures/renal failure/instability: 80 U/kg bolus + 18 U/kg/h for VTE (60/12 for ACS), aPTT 6-hourly after changes; watch platelets for HIT; reverse with protamine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>LMWH</h4><p>1 mg/kg bd.</p></div>
<div><h4>Renal</h4><p>Reduce / UFH.</p></div>
<div><h4>UFH VTE</h4><p>80 + 18/h.</p></div>
<div><h4>Monitor</h4><p>aPTT 6 h.</p></div>
<div><h4>HIT</h4><p>Days 5–10.</p></div>
<div><h4>Reverse</h4><p>Protamine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Enoxaparin and unfractionated heparin are available in Bhutanese hospitals; aPTT testing may not be available 24 hours outside JDWNRH and regional referral hospitals — prefer weight-based LMWH where monitoring is limited, and check platelets and creatinine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>High-risk medicines: dosing errors cause bleeding or clotting ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antithrombin potentiation; LMWH shorter chains → anti-Xa predominance, renal clearance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>aPTT vs anti-Xa monitoring; obesity dosing caps.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications: VTE, ACS, AF bridging, prophylaxis, dialysis circuits.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DOACs or warfarin when long-term oral therapy suitable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline FBC, aPTT, PT, creatinine/CrCl, weight; platelets during therapy.</li></ul>
` },

{ id: "staging", title: "Heparin dose calculator", html: `
<p>Enter weight, CrCl and aPTT: the tool gives doses and adjustments.</p>
<div class="calc" data-calc="heparincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Choose agent, dose by weight, monitor, watch for HIT.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>UFH; ${dr("enoxaparin")}; dalteparin; protamine sulfate; fondaparinux/argatroban (HIT).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: LMWH (not warfarin/DOAC); anti-Xa if weight extremes.</li><li>Obesity: weight-based without cap for treatment, anti-Xa monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PE, CrCl 20", "UFH infusion or enoxaparin 1 mg/kg od with anti-Xa"],["Platelets 220 → 90 on day 7 of UFH", "HIT — 4T score, stop heparin, argatroban/fondaparinux"],["aPTT very high, bleeding on UFH", "Stop infusion, protamine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, HIT, hyperkalaemia, osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>aPTT/anti-Xa as above; platelets days 4–14.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Needs parenteral anticoagulation", [F.s("Bleeding risk, procedure, CrCl"), F.a, F.d("High bleed risk / CrCl < 30 / unstable?"), F.b([["Yes", F.e("UFH infusion + aPTT")], ["No", F.e("Weight-based LMWH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Full-dose LMWH in renal failure", "Bleeding", "Adjust/UFH"],["No platelet monitoring on UFH", "Missed HIT", "Check days 4–14"],["Spinal anaesthetic too soon after LMWH", "Spinal haematoma", "Timing rules"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "UFH reversal?", "Protamine.")}
${qa("Intern/MO", "VTE UFH nomogram?", "80 U/kg bolus, 18 U/kg/h.")}
${qa("Specialist", "LMWH monitoring test?", "Anti-Xa (peak 3–4 h).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Garcia DA, et al. Parenteral anticoagulants: ACCP guidelines (2012) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/22315266/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Raschke RA, et al. Weight-based heparin dosing nomogram (1993) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/8239321/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Cuker A, et al. ASH 2018 guidelines on HIT (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30482768/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Doses, monitoring, reversal, neuraxial", "<span class='warn'>Recalled</span>", "Not searched — check local protocol"],["Calculator", "<span class='pass'>Tested</span>", "heparincalc"]], "qc")}
` }
]
});
