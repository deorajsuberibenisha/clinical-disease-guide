/* Difficult airway — NEW (batch N-152, 22 Dec 2026, session fac334e4). Sources (search summaries): Difficult Airway Society 2015 guidelines (Frerk et al., BJA 2015; PMC4650961 — Plan A facemask and intubation with maximum 3 + 1 attempts, optimise position, preoxygenate, adequate neuromuscular block, external laryngeal manipulation, bougie, remove cricoid pressure; Plan B second-generation supraglottic airway; Plan C facemask ventilation and wake up; Plan D emergency front-of-neck access (cricothyroidotomy) on CICO; limit attempts; video/fibre-optic guidance supersedes blind techniques); RCoA DAS flowchart; Canadian J Anesth 2016 (failed airway definition); Tayside eFONA learning programme. Bhutan STG: no section. Marked: LEMON predictor list, scalpel–bougie–tube steps detail, Bhutan equipment (expert/local). */
registerPage({
id: "difficult-airway",
title: "Difficult Airway and Failed Intubation",
subtitle: "Predict difficulty before you start, have a plan B, C and D, and know when to stop trying to intubate. Patients die from lack of oxygen, not from lack of a tube.",
age: "Adults", specs: ["emerg","surg"],
keywords: ["difficult airway","failed intubation","DAS guidelines","can't intubate can't oxygenate","CICO","front of neck access","cricothyroidotomy","supraglottic airway","LMA","bougie","video laryngoscope","LEMON","rapid sequence induction"],
related: ["arrest-adult","anaphylaxis-adult","epiglottitis","hereditary-angioedema","burns-adult","laryngotracheal-stenosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">DAS: <b>Plan A</b> facemask + intubation (best attempt; <b>maximum 3 + 1</b>) → <b>Plan B</b> second-generation supraglottic airway → <b>Plan C</b> facemask, then wake the patient → <b>Plan D</b> front-of-neck access when you <b>cannot intubate, cannot oxygenate (CICO)</b>.${r(1,2)} Declare each failure aloud to the team.${r(2)}</p>
<div class="glance">
<div><h4>Predict</h4><p>LEMON, history.</p></div>
<div><h4>Prepare</h4><p>Preoxygenate, position, bougie.</p></div>
<div><h4>A</h4><p>≤ 3 + 1 attempts.</p></div>
<div><h4>B</h4><p>2nd-gen SAD.</p></div>
<div><h4>C</h4><p>Mask, wake up.</p></div>
<div><h4>D</h4><p>Scalpel cricothyroidotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Every theatre and emergency room that intubates should have a difficult-airway trolley (bougie, supraglottic airways in sizes, scalpel with size 10 blade, size 6.0 cuffed tube, video laryngoscope where available) and should practise CICO drills ${LB.loc()}. In district hospitals without an anaesthetist, oxygenate with bag-mask or supraglottic airway and transfer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Predicting difficulty", html: `
${tbl(["Check", "Look for"], [["Look", "Facial trauma, beard, obesity, short neck, large tongue"],["Evaluate 3-3-2", "Mouth opening, chin–hyoid, hyoid–thyroid distance"],["Mallampati", "Class 3–4"],["Obstruction", "Stridor, swelling, tumour, burns"],["Neck mobility", "Collar, arthritis"]])}
<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Why patients die", html: `
<p>Repeated attempts cause swelling and bleeding; fixation on intubation lets oxygen saturation fall until cardiac arrest.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Cricoid pressure", "Remove if laryngoscopy difficult (DAS)", "Follow DAS"],["FONA technique", "Scalpel–bougie–tube (DAS); cannula in children", "Adults: scalpel technique"]])}
` },

{ id: "presentation", title: "When to expect trouble", html: `
<ul><li>Facial burns, angioedema, epiglottitis, neck haematoma, trauma, obesity, pregnancy ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Causes of failed oxygenation", html: `
${tbl(["Cause", "Action"], [["Oesophageal intubation", "Capnography; 'if in doubt, take it out'"],["Laryngospasm", "Deepen, CPAP, relaxant"],["Bronchospasm/anaphylaxis", "Adrenaline"],["Tube blocked or displaced", "DOPES check"]])}
` },

{ id: "invest", title: "Monitoring", html: `
<p>Waveform capnography confirms tube placement; SpO₂ throughout ${LB.exp()}.</p>
` },

{ id: "staging", title: "Airway plan tool", html: `
<p>Tick predictors and enter the situation: the tool estimates difficulty and shows the DAS step to take.</p>
<div class="calc" data-calc="airwayplan"></div>
` },

{ id: "manage", title: "Management (DAS 2015)", html: `
<ol><li>Preparation: preoxygenate, head-up and 'sniffing' position, check suction, bougie, SAD, scalpel.${r(1)}</li><li>Plan A: laryngoscopy with external laryngeal manipulation and bougie; maximum 3 attempts (+1 by a more experienced person); remove cricoid pressure if difficult.${r(2)}</li><li>Plan B: second-generation supraglottic airway (max 3 attempts); if oxygenating, stop and think — wake, intubate through SAD with fibre-optic guidance, or proceed.${r(1)}</li><li>Plan C: final facemask attempt with full paralysis; if oxygenating, wake the patient.${r(2)}</li><li>Plan D (CICO): declare it; scalpel cricothyroidotomy — stab, twist, bougie, tube ${LB.exp()}.${r(2)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("ketamine"), "Induction preserving airway reflexes " + LB.exp()],[dr("midazolam"), "Sedation"],[dr("adrenaline_im"), "Anaphylaxis/angioedema"],[dr("atropine"), "Bradycardia with hypoxia"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [["Pregnancy", "Obstetric failed-intubation guidance — oxygenate, consider waking " + LB.exp()],["Children", "Needle cricothyroidotomy below ~8 years " + LB.exp()],["Obesity", "Ramp position, high-flow nasal oxygen"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Three failed laryngoscopies, SpO₂ 90%", "Declare failed intubation; insert SAD"],["SAD fails, mask fails, SpO₂ falling", "Declare CICO; scalpel FONA"],["Expected difficult airway for elective surgery", "Awake technique / experienced anaesthetist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic brain injury, cardiac arrest, aspiration, airway trauma, bleeding at FONA site.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Tell the patient, document, give a difficult-airway letter/alert ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used (DAS flowchart is copyright).</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unanticipated difficult intubation", [F.s("Plan A: ≤ 3+1 attempts"), F.a, F.s("Plan B: SAD"), F.a, F.s("Plan C: facemask → wake"), F.a, F.e("Plan D: CICO → FONA")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated attempts", "Swelling, hypoxia", "Limit to 3 + 1"],["Delaying FONA", "Cardiac arrest", "Declare CICO early"],["No capnography", "Unrecognised oesophageal tube", "No trace = wrong place"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Plan B device?", "Second-generation supraglottic airway.")}
${qa("Intern/MO", "Maximum laryngoscopy attempts?", "3, plus 1 by a more experienced operator.")}
${qa("Specialist", "Plan D?", "Emergency front-of-neck access (scalpel cricothyroidotomy).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Frerk C et al. Difficult Airway Society 2015 guidelines. Br J Anaesth 2015;115:827–48 (PMC4650961) — summary.</li>
<li id="ref-2">RCoA/DAS 2015 unanticipated difficult intubation flowchart — summary.</li>
<li id="ref-3">Can J Anesth 2016 commentary — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DAS structure", "<span class='warn'>Search summaries</span>", "Plans A–D"],["Predictors, FONA steps", "<span class='warn'>Expert</span>", "Marked"],["Bhutan", "<span class='warn'>Local adaptation</span>", "Equipment"],["Calculator", "<span class='pass'>Tested</span>", "airwayplan"]], "qc")}
` }
]
});
