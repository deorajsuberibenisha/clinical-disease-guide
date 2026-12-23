/* General anaesthesia: safe practice, monitoring and complications — NEW (batch N-229, 22 Dec 2026). Related: perioperative-care, surgical-safety-checklist, spinal-anaesthesia, difficult-airway, rapid-sequence-intubation, procedural-sedation, malignant-hyperthermia, perioperative-anaphylaxis, ponv, local-anaesthetic-toxicity. Sources (search summaries): WHO-WFSA International Standards for a Safe Practice of Anesthesia (2018; Gelb et al., Can J Anaesth, Springer s12630-018-1111-5; WFSA standards page; eScholarship; Otago archive; APSF SAFE-T Summit articles; 2010 edition PMC2957571/2957572): first published 1992, revised through Safe Surgery Saves Lives, published June 2018; minimum/aspirational standards; continuous presence of trained anaesthesia professional; pulse oximetry mandatory; capnography recommended, continuous waveform capnography to become highly recommended. Fasting intervals, ASA class, phases, agents, complications, mortality recalled (not confirmed), marked. Calculator: gacalc. */
registerPage({
id: "general-anaesthesia",
title: "General anaesthesia: safe practice, monitoring and complications",
subtitle: "General anaesthesia (GA) is drug-induced, reversible unconsciousness. Components: hypnosis, analgesia, often muscle relaxation, and airway management. WHO-WFSA International Standards for a Safe Practice of Anaesthesia (2018): Continuous presence of a trained anaesthesia professional; Pulse oximetry mandatory; continuous waveform capnography recommended (highly recommended for confirming tracheal tube placement); BP, ECG, temperature and inspired oxygen monitoring; The WHO surgical safety checklist; Pre-assessment: ASA physical status (I–VI, E for emergency); Airway assessment (Mallampati, mouth opening, neck movement, previous difficulty); Cardiorespiratory fitness (functional capacity ≥ 4 METs), comorbidities, medicines (anticoagulants, SGLT2 inhibitors, insulin); Allergies, personal or family history of anaesthetic problems (malignant hyperthermia, suxamethonium apnoea), and pregnancy; Fasting (ASA and ESA): 6 hours for food or formula, 4 hours for breast milk, 2 hours for clear fluids (ESAIC paediatric 1 hour). Emergencies need RSI; Phases: Induction: IV agent (propofol, ketamine in shock, thiopental) or inhalational (sevoflurane in children); airway by face mask, supraglottic airway or tracheal tube; Maintenance: volatile agents (sevoflurane, isoflurane) or TIVA; opioid analgesia; neuromuscular blockade monitored with a nerve stimulator; Emergence: reversal (neostigmine with glycopyrronium, or sugammadex); extubation when awake; Recovery: PACU monitoring until discharge criteria are met (Aldrete); Complications: Hypoxia, aspiration, laryngospasm, bronchospasm, hypotension, arrhythmia, anaphylaxis; Malignant hyperthermia, awareness, dental damage, sore throat; PONV, postoperative delirium or cognitive dysfunction in older adults, hypothermia; Mortality attributable to anaesthesia is about 1 in 100,000 in high-income countries but much higher where resources are limited.",
age: "All ages", specs: ["surg","emerg"],
keywords: ["general anaesthesia","WHO-WFSA anaesthesia standards","pulse oximetry anaesthesia","capnography","ASA physical status","preoperative fasting 6 2 hours","propofol induction","sevoflurane","neuromuscular reversal","PACU recovery","anaesthetic complications","Mallampati airway assessment"],
related: ["perioperative-care","surgical-safety-checklist","spinal-anaesthesia","rapid-sequence-intubation","procedural-sedation","malignant-hyperthermia","perioperative-anaphylaxis","ponv","local-anaesthetic-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A trained anaesthetist present throughout, pulse oximetry always and capnography where possible (WHO-WFSA 2018); pre-assess ASA class, airway and fasting (6 h food, 2 h clear); induce, maintain, reverse, recover safely.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Present</h4><p>Trained professional.</p></div>
<div><h4>SpO₂</h4><p>Mandatory.</p></div>
<div><h4>ETCO₂</h4><p>Recommended.</p></div>
<div><h4>Fast</h4><p>6 h / 2 h clear.</p></div>
<div><h4>ASA</h4><p>I–VI.</p></div>
<div><h4>Airway</h4><p>Assess always.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Anaesthesia in Bhutan is delivered by anaesthesiologists at referral hospitals and by trained anaesthesia technologists/nurses at district level — maintain pulse oximeters and capnography, difficult airway kits, dantrolene availability policy and referral pathways ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe anaesthesia is essential for safe surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Agents act on GABA-A, NMDA and other receptors to produce unconsciousness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Capnography status, paediatric clear-fluid fasting (1 vs 2 h).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Depth: haemodynamics, movement, end-tidal agent, processed EEG.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alternatives: regional, local, sedation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Based on comorbidity: Hb, glucose, renal function, ECG, pregnancy test.</p>
` },

{ id: "staging", title: "GA tool", html: `
<p>Enter ASA class and fasting times: the tool checks readiness and risks.</p>
<div class="calc" data-calc="gacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pre-assessment and checklist.${r(1)}</li><li>Monitoring standards.${r(2)}</li><li>Recovery and handover.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Propofol, sevoflurane, rocuronium, sugammadex (plain text); ${dr("ketamine")}; ${dr("neostigmine")}; ${dr("atropine")}; ${dr("ondansetron")}; ${dr("dexamethasone")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: inhalational induction, weight-based doses.</li><li>Older adults: lower doses, delirium prevention.</li><li>Pregnancy: RSI, left tilt.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SpO₂ falling, can't ventilate", "Difficult airway algorithm, call for help"],["Rising ETCO₂, rigidity, fever", "Malignant hyperthermia — stop volatile, dantrolene"],["Hypotension + rash after antibiotic", "Anaphylaxis protocol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>As above; aspiration, awareness, MH, PONV, delirium.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op visit; document problems; alert cards.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Planned GA", [F.s("Pre-assess ASA, airway, fasting"), F.a, F.d("Fasted and optimised?"), F.b([["Yes", F.e("Checklist, monitor, induce")], ["No", F.e("Delay or RSI if urgent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No capnography for intubation", "Missed oesophageal tube", "Waveform ETCO₂"],["Prolonged fasting of clear fluids", "Dehydration, hypoglycaemia", "Clear fluids to 2 h"],["Ignoring family history", "MH", "Ask always"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mandatory monitor in WHO-WFSA?", "Pulse oximetry.")}
${qa("Intern/MO", "Clear fluids fasting?", "2 hours.")}
${qa("Specialist", "Confirm tube placement?", "Waveform capnography.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gelb AW, et al. WHO-WFSA International Standards for a Safe Practice of Anesthesia (2018) (via search summary). <a href="https://link.springer.com/article/10.1007%2Fs12630-018-1111-5" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">WFSA. International standards (via search summary). <a href="https://wfsahq.org/our-work/safety-quality/international-standards/" target="_blank" rel="noopener">WFSA</a></li>
<li id="ref-3">APSF. SAFE-T Summit and International Standards (via search summary). <a href="https://www.apsf.org/article/the-safe-t-summit-and-the-international-standards-for-a-safe-practice-of-anesthesia/" target="_blank" rel="noopener">APSF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Trained professional, pulse oximetry, capnography", "<span class='warn'>Search summary</span>", "WHO-WFSA"],["Fasting, ASA, phases, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gacalc"]], "qc")}
` }
]
});
