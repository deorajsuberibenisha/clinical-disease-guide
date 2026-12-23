/* Medication safety and preventing prescribing errors — NEW (batch N-220, 22 Dec 2026). Related: polypharmacy-deprescribing, prescribing-renal-hepatic, prescribing-pregnancy, penicillin-allergy, insulin-therapy-adult, warfarin-inr-management, doac-management, clinical-handover, potassium-adult, older-people-health. Sources (search summaries): WHO Medication Without Harm initiative pages (high-risk situations); WHO news release 29 March 2017 global launch, goal halve severe avoidable medication-related harm in 5 years (Bonn ministerial summit); PubMed 28463129 (Lancet 2017); PMC5537758; WHO Medication without harm policy brief 9789240062764 — medication harm ~50% of preventable harm in medical care; Australian Commission summary — three areas high-risk situations, polypharmacy, transitions of care; High5s assuring medication accuracy at transitions; most harm from system failures. A PINCH, error types, prescribing rules, KCl, tall-man, 5 Moments recalled, marked. Calculator: medsafecalc. */
registerPage({
id: "medication-safety",
title: "Medication safety and preventing prescribing errors",
subtitle: "Medication errors are a leading cause of avoidable harm. WHO's third Global Patient Safety Challenge, Medication Without Harm (2017), aimed to halve severe avoidable medication harm and targets three areas: high-risk situations, polypharmacy, and transitions of care. Harm from medicines accounts for nearly half of preventable harm in medical care. High-alert medicines (mnemonic \"A PINCH\"): Anticoagulants and anti-infectives; Potassium and other concentrated electrolytes; Insulin; Narcotics (opioids) and sedatives; Chemotherapy; Heparin; Plus methotrexate (weekly, not daily) and neuromuscular blockers. Common error types: wrong dose (decimal points, mg vs µg, \"U\" for units), wrong drug (look-alike/sound-alike names), wrong patient, wrong route (intrathecal vincristine, which is never given intrathecally), allergy overlooked, omission, interactions, renal dosing, and errors at admission, transfer and discharge. Safe prescribing: legible or electronic orders; generic names; no trailing zeros (5 mg not 5.0 mg) and a leading zero (0.5 mg); write \"units\" and \"micrograms\" in full; record allergies with the type of reaction; confirm weight; adjust doses for renal and hepatic function; check interactions; and review indication and duration. Systems: medication reconciliation at every transition (the WHO High5s); independent double checks for high-alert drugs; premixed potassium infusions (remove concentrated KCl from wards); tall-man lettering; barcode administration; pharmacist review; deprescribing in polypharmacy; and incident reporting in a just culture. Patient engagement: the WHO \"5 Moments for Medication Safety\".",
age: "All ages", specs: ["medicine","ph"],
keywords: ["medication safety","medication error","prescribing error","high-alert medicines","look-alike sound-alike","medication reconciliation","Medication Without Harm","WHO patient safety challenge","A PINCH","concentrated potassium","insulin units error","methotrexate weekly"],
related: ["polypharmacy-deprescribing","prescribing-renal-hepatic","prescribing-pregnancy","penicillin-allergy","insulin-therapy-adult","warfarin-inr-management","doac-management","clinical-handover","potassium-adult","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO Medication Without Harm: high-risk situations, polypharmacy, transitions of care; medicine harm ≈ half of preventable harm.${r(1,2,3)} Write "units" in full, reconcile at every transition, double-check high-alert drugs.</p>
<div class="glance">
<div><h4>High-alert</h4><p>A PINCH.</p></div>
<div><h4>Units</h4><p>Never "U".</p></div>
<div><h4>Zeros</h4><p>0.5, not .5 or 5.0.</p></div>
<div><h4>Transitions</h4><p>Reconcile.</p></div>
<div><h4>Polypharmacy</h4><p>Deprescribe.</p></div>
<div><h4>Culture</h4><p>Report errors.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Handwritten charts are still common — print clearly, use generic names from the National Essential Medicines List, keep concentrated KCl out of general wards, and report errors through the hospital incident system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most medication harm arises from system failures ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Swiss cheese model: layered defences fail.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>High-alert lists vary.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Adverse drug events: hypoglycaemia, bleeding, respiratory depression, hyperkalaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Disease progression vs adverse drug event.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Drug levels, INR, glucose, K⁺ as relevant.</li><li>Incident review (root cause analysis).</li></ul>
` },

{ id: "staging", title: "Medication safety tool", html: `
<p>Tick features of a prescription: the tool flags risks.</p>
<div class="calc" data-calc="medsafecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat harm (antidotes).</li><li>Disclose to patient, report incident.${r(1)}</li><li>System fixes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("naloxone")}; ${dr("vitamin_k")}; ${dr("glucagon")}; ${dr("dextrose")}; flumazenil (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based 10-fold errors.</li><li>Older people: polypharmacy, falls.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Insulin '10U' read as 100", "Write 'units'; treat hypoglycaemia"],["Methotrexate daily on discharge", "Weekly only — correct, monitor toxicity"],["Concentrated KCl bolus", "Never — premixed infusions"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, disability, prolonged stay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Learning from incidents; audit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prescribing", [F.s("Right patient, allergy, weight, renal function"), F.a, F.d("High-alert medicine?"), F.b([["Yes", F.e("Double-check, clear units")], ["No", F.e("Standard checks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trailing zero 5.0 mg", "50 mg error", "No trailing zero"],["No reconciliation", "Omitted/duplicated drugs", "Reconcile"],["Blame culture", "Under-reporting", "Just culture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three WHO focus areas?", "High-risk situations, polypharmacy, transitions.")}
${qa("Intern/MO", "Why not write 'U'?", "Misread as 0 — 10-fold errors.")}
${qa("Specialist", "Remove which electrolyte from wards?", "Concentrated potassium chloride.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Medication Without Harm initiative (via search summary). <a href="https://www.who.int/initiatives/medication-without-harm" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Global launch of Medication Without Harm (2017) (via search summary). <a href="https://www.who.int/news/item/29-03-2017-global-launch-of-who's-third-global-patient-safety-challenge---medication-without-harm" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO. Medication without harm: policy brief (via search summary). <a href="https://www.who.int/publications-detail-redirect/9789240062764" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Challenge aim, three areas, ~50% preventable harm", "<span class='warn'>Search summary</span>", "WHO"],["A PINCH, prescribing rules, system fixes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "medsafecalc"]], "qc")}
` }
]
});
