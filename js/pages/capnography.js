/* Capnography (end-tidal CO2) in clinical practice — NEW (batch N-171, 22 Dec 2026). Related: arrest-adult, postarrest-child, difficult-airway, procedural-sedation, oxygen-therapy, acidbase-adult, asthma-adult, copd-adult, opioid-overdose, vte-adult. Sources (search summaries): LA County EMS capnography policy: most reliable immediate confirmation of advanced airway; sudden rise with organised rhythm = ROSC → pulse check. Mount Sinai summary of AHA: ETCO2 confirmation Class I; no CO2 if ETT in oesophagus; &lt; 10 mmHg during CPR → improve compressions; sudden rise to 35–40 suggests ROSC (IIb). Queensland Ambulance CPP: absent waveform = oesophageal intubation; main-stem intubation still shows waveform; do not vary ventilation rate by EtCO2 during CPR; indications include sedation. PART trial analysis (JAMA Netw Open 2024): rising EtCO2 associated with ROSC. GWU blog: EtCO2 &gt; 20 at 20 min better prognosis, &lt; 10 poor (secondhand). Falls after adrenaline. Normal 35–45 mmHg, shark fin in bronchospasm, PE gap, sedation hypoventilation earlier than SpO2 recalled, marked. Calculator: etco2check. */
registerPage({
id: "capnography",
title: "Capnography (end-tidal CO2) in clinical practice",
subtitle: "Waveform capnography measures exhaled CO2 with every breath. It is the most reliable immediate confirmation of tracheal tube placement: no waveform means the tube may be in the oesophagus. During CPR, EtCO2 below 10 mmHg suggests poor compressions, and a sudden rise to 35–40 mmHg suggests ROSC. It also detects hypoventilation and apnoea during sedation earlier than pulse oximetry, and the waveform shape shows bronchospasm.",
age: "All ages", specs: ["emerg","medicine","picu"],
keywords: ["capnography","end tidal CO2","EtCO2","ETCO2","waveform capnography","tube confirmation","oesophageal intubation","CPR quality EtCO2","ROSC capnography","sedation monitoring capnography","shark fin waveform","hypoventilation monitoring"],
related: ["arrest-adult","postarrest-child","procedural-sedation","oxygen-therapy","acidbase-adult","asthma-adult","copd-adult","opioid-overdose","vte-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Waveform capnography is the most reliable immediate tube confirmation;${r(1,2)} during CPR, EtCO2 &lt; 10 mmHg suggests poor compressions and a sudden rise suggests ROSC.${r(2)}</p>
<div class="glance">
<div><h4>Normal</h4><p>35–45 mmHg.</p></div>
<div><h4>No trace</h4><p>Oesophageal tube?</p></div>
<div><h4>CPR</h4><p>&gt; 10 target.</p></div>
<div><h4>ROSC</h4><p>Sudden rise.</p></div>
<div><h4>Shark fin</h4><p>Bronchospasm.</p></div>
<div><h4>Sedation</h4><p>Early apnoea alert.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Capnography is available in theatres and ICUs at referral hospitals; colourimetric CO2 detectors are a low-cost option for tube confirmation where monitors are lacking ${LB.loc()}. "No trace = wrong place" ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>EtCO2 reflects ventilation, perfusion (cardiac output) and metabolism together ${LB.exp()}.</p>
` },

{ id: "patho", title: "Uses", html: `
<ul><li>Tube confirmation and continuous monitoring (dislodgement).${r(1)}</li><li>CPR quality and ROSC detection.${r(2)}</li><li>Procedural sedation: early hypoventilation/apnoea.</li><li>Ventilated patients: titrating ventilation, head injury (target PaCO2).</li><li>Bronchospasm, PE (dead space), DKA (low EtCO2 with acidosis).</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of EtCO2 thresholds for terminating resuscitation remains debated; not to be used alone.${r(2,4)}</p>
` },

{ id: "presentation", title: "Waveform patterns", html: `
${tbl(["Pattern", "Meaning"], [["Normal square wave, 35–45", "Normal"],["Absent/flat", "Oesophageal tube, disconnection, apnoea, obstruction, arrest without CPR"],["Shark fin (sloping upstroke)", "Bronchospasm — asthma, COPD"],["Gradual rise", "Hypoventilation, fever, rising metabolism"],["Gradual fall", "Hyperventilation, falling cardiac output, hypothermia"],["Sudden fall", "Dislodgement, obstruction, cardiac arrest, massive PE"],["Sudden rise during CPR", "ROSC"],["Elevated baseline", "Rebreathing, exhausted soda lime"]])}
` },

{ id: "ddx", title: "Pitfalls", html: `
<p>Main-stem intubation still shows a waveform;${r(3)} EtCO2 may fall after adrenaline; low output underestimates PaCO2.</p>
` },

{ id: "invest", title: "Differential of low EtCO2", html: `
<p>Hyperventilation, low cardiac output, PE, leak, sampling problem, metabolic acidosis with compensation.</p>
` },

{ id: "staging", title: "EtCO2 interpreter", html: `
<p>Enter values and context: the tool interprets.</p>
<div class="calc" data-calc="etco2check"></div>
` },

{ id: "manage", title: "Management by finding", html: `
<ul><li>No trace after intubation: remove tube unless clearly seen through cords with trace problem — "if in doubt, take it out".</li><li>EtCO2 &lt; 10 in CPR: improve compressions, change compressor.${r(2)}</li><li>Sudden rise in CPR: pulse/rhythm check.${r(1)}</li><li>Rising EtCO2 in sedation: stimulate, airway manoeuvres, reduce sedation, reverse.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("naloxone")} for opioid-induced hypoventilation; ${dr("salbutamol")} for bronchospasm; ${dr("adrenaline_arrest")} (may lower EtCO2 transiently).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates/children: side-stream sampling, small dead space.</li><li>Head injury: maintain normocapnia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Flat trace after 'easy' intubation", "Assume oesophageal — re-laryngoscope/remove"],["EtCO2 5 during CPR", "Improve compressions; consider futility in context"],["Sedated patient, EtCO2 rising 55, SpO2 normal", "Hypoventilation — stimulate, reduce sedation"]])}
` },

{ id: "complications", title: "Complications of not using", html: `
<p>Unrecognised oesophageal intubation — hypoxic brain injury/death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Continuous monitoring for all intubated patients, including transfer.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("After intubation", [F.s("Waveform capnography"), F.a, F.d("Sustained waveform?"), F.b([["Yes", F.e("Tracheal — confirm depth (CXR)")], ["No", F.e("Oesophageal until proven otherwise — remove")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on auscultation", "Missed oesophageal tube", "Capnography"],["Changing ventilation rate to chase EtCO2 in CPR", "Hyperventilation", "Fixed rate"],["Assuming waveform rules out main-stem", "Unilateral ventilation", "Check depth/CXR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal EtCO2?", "35–45 mmHg.")}
${qa("Intern/MO", "EtCO2 suggesting poor CPR?", "&lt; 10 mmHg.")}
${qa("Specialist", "Shark-fin waveform?", "Bronchospasm/obstructive airways.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Los Angeles County EMS. Capnography reference policy 1305 (via search summary). <a href="https://file.lacounty.gov/SDSInter/dhs/1068614_1305-Capnography.pdf" target="_blank" rel="noopener">LA County</a></li>
<li id="ref-2">Mount Sinai. Capnography during cardiac arrest (AHA summary) (via search summary). <a href="https://www.mountsinai.org/files/MSHealth/Assets/HS/About/Coronavirus/Capnography-Measuring-End-Tidal-CO2-LevelsDuringCardiacArrest.pdf" target="_blank" rel="noopener">Mount Sinai</a></li>
<li id="ref-3">Queensland Ambulance Service. Clinical practice procedure: waveform capnography (via search summary). <a href="https://www.ambulance.qld.gov.au/__data/assets/pdf_file/0021/219207/CPP_Capnography-Waveform.pdf" target="_blank" rel="noopener">QAS</a></li>
<li id="ref-4">EtCO2 trajectories and ROSC — PART trial analysis. JAMA Netw Open 2024 (via search summary). <a href="https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2820841" target="_blank" rel="noopener">JAMA Netw Open</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tube confirmation, CPR thresholds, pitfalls", "<span class='warn'>Search summary</span>", "AHA summaries/EMS protocols"],["Waveform patterns, sedation use", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "etco2check"]], "qc")}
` }
]
});
