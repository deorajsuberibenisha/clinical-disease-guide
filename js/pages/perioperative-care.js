/* Perioperative care — preoperative assessment, cardiac risk (RCRI), tests, postoperative orders and common problems — adults. NEW page (batch N-25, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Preoperative evaluation' (last updated Nov 2026: review records for allergies, anticoagulants,
   bleeding disorders, prior anaesthetic reactions; routine tests not done in healthy patients — individualise; pregnancy test for women of reproductive
   age; CBC usually, especially >65 or expected blood loss; urinalysis; electrolytes, creatinine, glucose unless very healthy <50 y and very-low-risk
   procedure without nephrotoxins; LFTs if suspected; chest x-ray only with cardiopulmonary symptoms/risk; Revised Cardiac Risk Index — CAD, heart failure,
   cerebrovascular disease, insulin-treated diabetes, creatinine >2.0 mg/dL, plus high-risk surgery (vascular, open intrathoracic/intraperitoneal); risk
   0 factors 0.4%, 1 → 1.0%, 2 → 2.4%, ≥3 → 5.4%; active cardiac symptoms high risk; optimise HF, diabetes; avoid tachycardia, consider continuing
   beta-blockers; treat incidental infections; resolve respiratory infection before inhalational anaesthesia; correct dehydration with IV fluids before
   induction; nutritional support for severe undernutrition; older age less reserve; obesity → VTE prophylaxis).
   Merck 'Postoperative care' (last updated Jun 2026: airway protection before leaving recovery; incentive spirometry; hypoxic vs non-hypoxic dyspnoea —
   oximetry, ABG, CXR (atelectasis vs overload); oximetry/capnometry if sedated; individualised fluids aiming euvolaemia; VTE prophylaxis from theatre or
   soon after, early ambulation; multimodal analgesia, opioids shortest/lowest, NSAIDs if no renal disease/GI bleed; delirium — older adults/dementia,
   avoid anticholinergics, check oxygen, stop non-essential drugs, mobilise, correct electrolytes; urinary retention — catheterise if distended or not
   voided 6–8 h; constipation — reduce opioids, mobilise, stimulant laxatives if no GI surgery; diabetes glucose every 1–4 h until eating; dressing left
   24–48 h unless infection; postoperative fever often inflammatory).
   Fasting times (ASA/ESAIC) NOT found in the sources read — marked. Antibiotic prophylaxis: cefazolin on NEML (DH with surgeon); timing marked.
   Bhutan STG: nil per oral used in several surgical conditions; no perioperative protocol. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "perioperative-care",
title: "Perioperative Care — Before and After Surgery",
subtitle: "Assess risk (RCRI), test only what changes management, optimise heart, lungs, glucose and fluids before surgery; afterwards protect the airway, prevent clots, control pain, watch for delirium, retention and infection",
age: "Adult", specs: ["surg", "medicine", "emerg"],
keywords: ["perioperative care", "preoperative assessment", "pre-op evaluation", "Revised Cardiac Risk Index", "RCRI", "preoperative tests", "fasting before surgery", "nil by mouth", "postoperative orders", "postoperative care", "postoperative delirium", "urinary retention after surgery", "postoperative fever", "VTE prophylaxis surgery", "surgical antibiotic prophylaxis", "incentive spirometry"],
related: ["vte-adult", "dm-adult", "hf-adult", "angina-adult", "copd-adult", "aki-adult", "dementia-adult", "fracture-rehab", "transfusion-adult", "wounds", "sepsis-adult", "obesity-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Good perioperative care finds and fixes problems before surgery and prevents the common complications after it ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Before</h4><p>History (allergies, anticoagulants, bleeding, anaesthetic problems), RCRI, targeted tests, optimise disease ${r(1)}.</p></div>
<div><h4>Tests</h4><p>Not routine in healthy patients; pregnancy test in women of reproductive age ${r(1)}.</p></div>
<div><h4>After</h4><p>Airway, oxygenation, fluids, VTE prophylaxis, early walking, multimodal analgesia ${r(2)}.</p></div>
<div><h4>Watch</h4><p>Delirium, urinary retention (no void 6–8 h), constipation, glucose, wound ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No national perioperative protocol was found; the STG uses "nil per oral" in several surgical emergencies ${r(3)}. Cefazolin is on the NEML for district hospitals with a surgeon ${r(4)}. Many patients travel far — confirm transport, escort and follow-up before discharge ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Preoperative checklist", html: `
${tbl(["Area", "Check " + r(1)], [
["History", "Allergies, anticoagulants/antiplatelets, bleeding disorder, previous anaesthetic reactions, medications"],
["Heart", "RCRI factors, active symptoms (unstable angina, decompensated HF)"],
["Lungs", "Active respiratory infection — treat and resolve first; smoking"],
["Metabolic", "Diabetes control, kidney function, dehydration (correct before induction)"],
["Nutrition", "Severe undernutrition — dietitian/support"],
["Women of reproductive age", "Pregnancy test"],
["Obesity", "VTE prophylaxis; extra cardiac evaluation if BMI ≥40 with risk factors"]
])}
` },

{ id: "patho", title: "Why complications happen", html: `${F.chart("Surgery stress", [F.s("Anaesthesia + tissue injury + immobility"), F.a, F.s("Hypercoagulability, atelectasis, fluid shifts, catecholamine surge"), F.a, F.e("DVT/PE, pneumonia, MI, AKI, delirium, retention, infection")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Routine pre-op tests", "Not cost-effective in healthy patients; individualise " + r(1)],
["Fasting times", "Commonly 2 h clear fluids, 4 h breast milk, 6 h light meal/milk, 8 h fatty meal " + LB.exp("ASA/ESAIC NOT READ")],
["Antibiotic prophylaxis", "Single dose before incision for clean-contaminated surgery " + LB.exp("TIMING NOT IN SOURCE") + "; cefazolin on NEML " + r(4)],
["Beta-blockers", "Continue if already taking; avoid tachycardia " + r(1)]
])}
` },

{ id: "presentation", title: "Postoperative problems", html: `
<ul>
<li>Breathlessness: pain (non-hypoxic) vs hypoxaemia (atelectasis, overload) — oximetry ± ABG, CXR ${r(2)}.</li>
<li>Confusion: delirium (older, dementia, opioids, anticholinergics, hypoxia) ${r(2)}.</li>
<li>No urine for 6–8 h or distended bladder: catheterise ${r(2)}.</li>
<li>Fever early: usually inflammatory; later — wound, chest, urine, line, DVT ${r(2)} ${LB.exp("LATER CAUSES")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 70-year-old man with insulin-treated diabetes and previous MI is booked for open colectomy. → RCRI 3 (CAD, insulin, intraperitoneal surgery) → ~5.4% cardiac risk; optimise BP, glucose, continue beta-blocker; after surgery: glucose 1–4-hourly until eating, VTE prophylaxis, incentive spirometry, multimodal analgesia, delirium checks ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Postoperative fever and dyspnoea — think of", html: `
${tbl(["Problem", "Possible cause"], [
["Hypoxic dyspnoea", "Atelectasis, fluid overload, PE " + r(2) + " " + P("vte-adult", "VTE")],
["Fever + wound redness/discharge", "Wound infection — explore/drain " + r(2) + " " + P("wounds", "Wounds")],
["Fever + abdominal pain after bowel surgery", "Anastomotic leak/abscess " + LB.exp("NOT IN SOURCE")],
["Low urine output", "Hypovolaemia, retention, AKI " + P("aki-adult", "AKI")]
])}
` },

{ id: "invest", title: "Preoperative tests (targeted)", html: `
<ul>
<li>CBC: most patients, especially &gt;65 or expected blood loss ${r(1)}.</li>
<li>Electrolytes, creatinine, glucose: unless very healthy &lt;50 y, very low-risk procedure, no nephrotoxins ${r(1)}.</li>
<li>Urinalysis; LFTs if suspected disease; coagulation if bleeding history/anticoagulants ${r(1)}.</li>
<li>Chest x-ray only with cardiopulmonary symptoms or risk; ECG per cardiac risk ${r(1)} ${LB.exp("ECG CRITERIA")}.</li>
</ul>
` },

{ id: "staging", title: "RCRI and post-op order check", html: `<div class="calc" data-calc="periopcheck"></div>` },

{ id: "manage", title: "Postoperative orders", html: `
<ul>
<li>Airway and oxygen; incentive spirometry for smokers/lung disease; oximetry if sedated ${r(2)}.</li>
<li>Fluids: individualised to euvolaemia; record intake/output ${r(2)}.</li>
<li>VTE: prophylaxis from theatre or soon after (heparin when bleeding risk falls); walk early ${r(2)} ${P("vte-adult", "VTE")}.</li>
<li>Pain: multimodal — ${dr("paracetamol")}, NSAID if no kidney disease/GI bleed, opioid lowest dose shortest time ${r(2)}.</li>
<li>Delirium prevention: avoid anticholinergics, orientate, mobilise, correct electrolytes ${r(2)}.</li>
<li>Bladder/bowel: catheterise if not voided in 6–8 h; stimulant laxative (not after GI surgery) ${r(2)}.</li>
<li>Diabetes: capillary glucose every 1–4 h until eating ${r(2)} ${P("dm-adult", "Diabetes")}.</li>
<li>Wound: leave theatre dressing 24–48 h unless signs of infection ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("cefazolin"), "Surgical prophylaxis " + LB.exp("DOSE/TIMING"), "500 mg; DH with surgeon " + r(4)],
[dr("paracetamol"), "Base analgesia " + r(2), "Listed"],
["Heparin (prophylactic)", "VTE prevention " + r(2), "See VTE page"],
["Stimulant laxatives (bisacodyl, senna)", "Opioid constipation " + r(2), LB.exp("CHECK")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> less reserve; delirium risk — frequent mental-status checks ${r(1)} ${r(2)} ${P("older-people-health", "Older people")}.</li>
<li><b>Obesity:</b> VTE prophylaxis; cardiac evaluation if BMI ≥40 with risk factors ${r(1)}.</li>
<li><b>Pregnancy:</b> confirm before elective surgery ${r(1)}.</li>
<li><b>Anticoagulated patients:</b> plan interruption/bridging ${r(1)} ${LB.exp("PLAN NOT IN EXTRACT")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Cough and fever the day before elective surgery", "Treat and postpone until resolved " + r(1)],
["Emergency laparotomy in a dehydrated patient", "IV fluids before induction " + r(1)],
["Night 1: confused, pulling lines", "Check oxygen, glucose, pain, bladder, drugs; non-drug measures first " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Cardiac events, atelectasis/pneumonia, DVT/PE, AKI, delirium, urinary retention, ileus/constipation, wound infection/dehiscence, PONV ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Discharge", html: `<ul><li>Clear instructions: wound care, pain plan, VTE prophylaxis if extended, warning signs, follow-up date ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Surgical patient", [F.s("History, exam, RCRI, targeted tests"), F.a, F.d("Active cardiac/respiratory problem or uncontrolled disease?"), F.a, F.b([["Yes", F.s("Optimise/postpone if elective")], ["No", F.s("Proceed; prophylaxis plan")]]), F.a, F.s("Post-op: airway, fluids, VTE, analgesia, mobilise"), F.a, F.e("Watch delirium, retention, fever, glucose, wound")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Routine CXR/ECG for every young patient", "False positives, delay", "Test by indication " + r(1)],
["No oximetry on a sedated patient", "Silent hypoxaemia", "Monitor " + r(2)],
["Anticholinergics in older adults", "Delirium", "Avoid " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Name the RCRI risk factors.", "High-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes, creatinine &gt;2.0 mg/dL.")}
${qa("Intern/MO", "When to catheterise for postoperative retention?", "Distended uncomfortable bladder or no urine for 6–8 hours.")}
${qa("Registrar", "Cardiac risk with ≥3 RCRI factors?", "About 5.4%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Preoperative evaluation. Last updated Nov 2026. <a href="https://www.merckmanuals.com/professional/special-subjects/care-of-the-surgical-patient/preoperative-evaluation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Postoperative care. Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/special-subjects/care-of-the-surgical-patient/postoperative-care" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (surgical emergencies: nil per oral).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pre- and postoperative care", "<span class='pass'>Read</span>", "2026"], ["Fasting times (ASA/ESAIC)", "<span class='unv'>Not read</span>", "Marked"], ["Antibiotic prophylaxis timing/dose", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
