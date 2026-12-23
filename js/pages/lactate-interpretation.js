/* Lactate: interpretation in sepsis and critical illness — NEW (batch N-231, 22 Dec 2026). Related: sepsis-adult, sepsis-child, shock-adult, metabolic-acidosis, acidbase-adult, metformin-lactic-acidosis, mesenteric-ischaemia, carbon-monoxide, cyanide-poisoning, thiamine-adult. Sources (search summaries): Australian Commission on Safety and Quality in Health Care — Lactate in the deteriorating patient (Sepsis Clinical Care Standard 2022): lactate &gt; 2.0 mmol/L needs review and prompt treatment; ≥ 4.0 mmol/L medical emergency; &lt; 2 does not preclude sepsis (especially children, hypotension, organ dysfunction); prolonged tourniquet elevates; ≥ 4 associated with poor outcomes regardless of cause; NSW CEC lactate information (adrenaline infusions, salbutamol, metformin, antiretrovirals raise lactate); LITFL lactate and lactic acidosis (type A vs B); CCJM 2015 lactate review; Demystifying lactate in the ED (PubMed 31474479); Sepsis-associated hyperlactatemia (Crit Care 2014; PubMed 25394679; endogenous catecholamines, adrenaline); Arch Dis Child education article. SSC 2021 recommendations (re-measure, guide resuscitation, 30 mL/kg), Sepsis-3 septic shock, cause subclassification recalled, marked. Calculator: lactcalc. */
registerPage({
id: "lactate-interpretation",
title: "Lactate: interpretation in sepsis and critical illness",
subtitle: "Blood lactate (venous or arterial; normal under 2 mmol/L) is a marker of physiological stress and hypoperfusion and a strong predictor of mortality. In suspected sepsis, measure lactate. Over 2 mmol/L needs clinician review and prompt treatment; ≥ 4 mmol/L is a medical emergency (30 mL/kg crystalloid in sepsis-induced hypoperfusion, per SSC); Septic shock (Sepsis-3) = vasopressors needed for MAP ≥ 65 and lactate over 2 despite fluids; SSC 2021 suggests guiding resuscitation to decrease lactate (re-measure within 2–4 hours if raised) alongside capillary refill time; A normal lactate does not exclude sepsis, especially in children. Causes: Type A (tissue hypoxia): shock (septic, cardiogenic, hypovolaemic), severe anaemia, hypoxaemia, CO poisoning, mesenteric or limb ischaemia, seizures, extreme exercise; Type B, without hypoperfusion: B1, disease (liver failure, which reduces clearance; malignancy, Warburg effect; DKA; thiamine deficiency). B2, drugs and toxins (adrenaline and salbutamol via β2 stimulation, metformin especially with AKI, propofol, linezolid, NRTIs, toxic alcohols, cyanide, paracetamol overdose). B3, inborn errors; D-lactate (short bowel) is not measured by standard assays; Sampling: avoid a prolonged tourniquet and analyse promptly. Venous lactate correlates well; if venous is high, interpret clinically. Interpret lactate with the anion gap, pH and the clinical picture. Persistently rising lactate means looking for ongoing ischaemia (bowel), inadequate source control, or drugs.",
age: "Adults and children", specs: ["emerg","medicine","picu"],
keywords: ["lactate","hyperlactataemia","lactic acidosis","lactate sepsis 2 mmol","lactate 4 mmol emergency","septic shock definition lactate","type A type B lactic acidosis","lactate clearance","Surviving Sepsis Campaign lactate","adrenaline lactate","metformin lactic acidosis","venous lactate"],
related: ["sepsis-adult","sepsis-child","shock-adult","metabolic-acidosis","acidbase-adult","metformin-lactic-acidosis","mesenteric-ischaemia","carbon-monoxide","cyanide-poisoning","thiamine-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lactate &gt; 2 needs review, ≥ 4 is an emergency; septic shock = vasopressors + lactate &gt; 2; re-measure within 2–4 h; consider type B causes (adrenaline, salbutamol, metformin, liver failure); normal lactate does not exclude sepsis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Normal</h4><p>&lt; 2 mmol/L.</p></div>
<div><h4>Emergency</h4><p>≥ 4.</p></div>
<div><h4>Shock</h4><p>Pressors + &gt; 2.</p></div>
<div><h4>Repeat</h4><p>2–4 h.</p></div>
<div><h4>Type B</h4><p>Drugs, liver.</p></div>
<div><h4>Sampling</h4><p>No long tourniquet.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Point-of-care lactate (blood gas analysers) is available in Bhutanese ICUs and emergency departments; where unavailable, use capillary refill time, urine output and mental state to guide sepsis resuscitation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A key sepsis and shock marker ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pyruvate → lactate when production exceeds hepatic clearance; β2 stimulation increases glycolysis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Lactate-guided vs CRT-guided resuscitation.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Depends on cause: shock, ischaemia, toxin.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Type A vs type B causes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood gas: pH, bicarbonate, anion gap, lactate.</li><li>Glucose, LFTs, CK, toxicology, imaging for ischaemia.</li></ul>
` },

{ id: "staging", title: "Lactate tool", html: `
<p>Enter lactate and tick context: the tool interprets and gives actions.</p>
<div class="calc" data-calc="lactcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; sepsis bundle.${r(1)}</li><li>Re-measure, source control.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Crystalloid fluids; ${dr("noradrenaline")}; ${dr("thiamine")} if deficiency suspected; stop ${dr("metformin")} if MALA.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: normal lactate does not exclude sepsis.</li><li>Liver failure: high lactate from poor clearance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asthma on salbutamol, lactate 5, well perfused", "Type B — reduce salbutamol, monitor"],["Rising lactate despite fluids, abdominal pain", "Mesenteric ischaemia — CT angiography"],["Lactate 9, metformin, AKI", "MALA — dialysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe acidosis, organ failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial lactate until normal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised lactate", [F.s("Hypoperfusion signs?"), F.a, F.d("Shock/sepsis?"), F.b([["Yes", F.e("Resuscitate, re-measure 2–4 h")], ["No", F.e("Look for type B cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring lactate 2–4", "Missed occult shock", "Review, repeat"],["Fluid overload chasing salbutamol lactate", "Harm", "Recognise type B"],["Normal lactate = no sepsis", "Missed sepsis", "Clinical judgement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal lactate?", "&lt; 2 mmol/L.")}
${qa("Intern/MO", "Septic shock definition?", "Vasopressors for MAP ≥ 65 and lactate &gt; 2 after fluids.")}
${qa("Specialist", "Adrenaline raises lactate via?", "β2-driven glycolysis (type B).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACSQHC. Lactate in the deteriorating patient — Sepsis Clinical Care Standard (via search summary). <a href="https://www.safetyandquality.gov.au/sites/default/files/2022-06/lactate_in_the_deteriorating_patient_-_sepsis_clinical_care_standard.pdf" target="_blank" rel="noopener">ACSQHC</a></li>
<li id="ref-2">NSW CEC. Lactate information for clinicians (via search summary). <a href="https://cec.health.nsw.gov.au/safety-essentials/deterioration/education/lactate-information" target="_blank" rel="noopener">CEC</a></li>
<li id="ref-3">LITFL. Lactate and lactic acidosis (via search summary). <a href="https://litfl.com/lactate-and-lactic-acidosis/" target="_blank" rel="noopener">LITFL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, children, sampling, drug causes", "<span class='warn'>Search summary</span>", "ACSQHC/CEC"],["SSC 2021 specifics, Sepsis-3, subtypes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lactcalc"]], "qc")}
` }
]
});
