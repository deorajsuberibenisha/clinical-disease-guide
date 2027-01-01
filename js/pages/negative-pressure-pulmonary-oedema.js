/* Negative pressure pulmonary oedema — NEW (batch N-459, 22 Dec 2026). Related: ards-adult, pneumothorax-adult, general-anaesthesia, rapid-sequence-intubation, near-hanging, mechanical-ventilation, difficult-airway, acute-heart-failure, re-expansion-pulmonary-oedema, post-tonsillectomy-haemorrhage. Sources (search summaries): PMC3919040 review (non-cardiogenic oedema from a rapid increase in negative intrathoracic pressure; pleural pressures of minus 50 to minus 100 cm of water; debate over hydrostatic versus protein-rich mechanism); PMC10443067 and PMC8159308 (laryngospasm after extubation as the commonest adult trigger, with an approximate 50% figure from a secondary source; continuous positive airway pressure with 100% oxygen, Larson manoeuvre and propofol 0.5 to 0.8 mg/kg; supportive treatment, oxygen, diuretics and monitoring, chest radiograph to exclude aspiration); PMC10651558 infant case report (incidence roughly 0.05 to 0.1% of intubated general anaesthesia cases; risks of delayed recognition; recovery by the first postoperative day). Outcome data are limited to case reports and small series. The predicted speed of recovery and the harm of treating it as heart failure, the timing and patient signature, the primacy of positive pressure over diuretics and antibiotics, prevention by prompt laryngospasm management, and the groups to watch recalled, marked. Calculator: nppecalc. */
registerPage({
id: "negative-pressure-pulmonary-oedema",
title: "Negative pressure pulmonary oedema",
subtitle: "Case reports and reviews (via search summary): this is a non-cardiogenic pulmonary oedema caused by a rapid increase in negative intrathoracic pressure, in which forceful inspiration against an obstructed airway generates large negative pleural pressures that drive fluid from the pulmonary capillaries into the interstitium and alveoli, with one case report citing pleural pressures in the range of minus 50 to minus 100 cm of water, and authors differing over whether the mechanism is purely hydrostatic or produces a protein-rich oedema; laryngospasm after extubation is the commonest trigger in adults, put at approximately 50% of adult cases in one summary that should be checked against primary literature, and cases are also reported in infants and after procedures such as nasal surgery; laryngospasm care includes continuous positive airway pressure with 100% oxygen to push open the vocal cords, the Larson manoeuvre and a low dose of intravenous propofol of 0.5 to 0.8 mg/kg, and once the obstruction is relieved treatment is largely supportive, focused on improving respiratory function and avoiding further lung damage, including maintaining the airway and providing supplemental oxygen, with diuretics and intensive care monitoring often used and a chest radiograph to exclude aspiration; outcome data are limited to case reports and small series, delayed recognition carrying risk of desaturation, awareness and mortality, while patients often recover promptly with one case improving by the first postoperative day, and published incidence estimates are roughly 0.05 to 0.1% of intubated general anaesthesia cases. Recalled: the reason this diagnosis is worth knowing is the speed of recovery it predicts, because the patient who develops frothy pink sputum and bilateral shadowing minutes after extubation looks exactly like fulminant heart failure or aspiration, is often loaded with diuretics and antibiotics and admitted for days, when in fact the condition is self-limiting and usually resolves within 12 to 48 hours with oxygen and positive pressure alone; the clinical signature is the TIMING AND THE PATIENT — a young, fit, muscular adult, typically a man, who can generate large negative pressures, developing oedema within minutes of an obstructed breath, with no cardiac history and a normal heart; the management that matters is positive pressure, whether continuous positive airway pressure by mask or reintubation with positive end-expiratory pressure, since this splints the alveoli while the fluid reabsorbs, whereas diuretics are of little value because the patient is not fluid overloaded, and antibiotics are not indicated unless aspiration is proved; the prevention lies in recognising and treating laryngospasm promptly with jaw thrust, the Larson manoeuvre, continuous positive airway pressure and deepening anaesthesia, escalating to suxamethonium before the patient generates the damaging pressures; and the group to watch are patients with obstructive sleep apnoea, those having nasal or throat surgery, and children, where even brief obstruction produces the same picture.",
age: "All ages, typically young fit adults", specs: ["resp","emerg","ent"],
keywords: ["negative pressure pulmonary oedema","post-extubation laryngospasm","frothy pink sputum minutes after extubation","young muscular adult","positive pressure not diuretics","self-limiting in 12 to 48 hours","larson manoeuvre","not heart failure"],
related: ["ards-adult","pneumothorax-adult","general-anaesthesia","rapid-sequence-intubation","near-hanging","mechanical-ventilation","difficult-airway","acute-heart-failure","re-expansion-pulmonary-oedema","post-tonsillectomy-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Frothy pink sputum minutes after extubation in a young, fit, muscular adult with a normal heart is not fulminant heart failure. It is self-limiting and usually resolves in 12 to 48 hours. The treatment is POSITIVE PRESSURE — mask continuous positive airway pressure or reintubation with positive end-expiratory pressure — not diuretics, and not antibiotics unless aspiration is proved.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Minutes.</p></div>
<div><h4>Who</h4><p>Young, strong.</p></div>
<div><h4>Cause</h4><p>Laryngospasm.</p></div>
<div><h4>Treat</h4><p>Positive pressure.</p></div>
<div><h4>Not</h4><p>Diuretics.</p></div>
<div><h4>Gone</h4><p>1 to 2 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a patient who obstructs after extubation and then produces pink frothy sputum needs oxygen and positive pressure, not a diuretic-and-antibiotic admission. Treat laryngospasm promptly with jaw thrust, the Larson manoeuvre and continuous positive airway pressure, deepening anaesthesia early rather than letting the patient strain. Expect recovery within 12 to 48 hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Non-cardiogenic oedema from forceful inspiration against a closed airway ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Large negative pleural pressures, reported at minus 50 to minus 100 cm of water, drive fluid from pulmonary capillaries into the interstitium and alveoli.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Authors differ over a purely hydrostatic versus a protein-rich mechanism.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Desaturation, frothy pink sputum and bilateral shadowing within minutes of an obstructed breath, usually after extubation.</li><li>A young, fit, often muscular adult with no cardiac history and a normal heart.</li><li>Rapid improvement with positive pressure, typically resolving within 12 to 48 hours.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Aspiration pneumonitis", "Witnessed aspiration, often unilateral or dependent"],["Cardiogenic pulmonary oedema", "Cardiac history, raised venous pressure, abnormal echocardiogram"],["Transfusion-associated circulatory overload", "Transfusion given, positive balance"],["Anaphylaxis", "Rash, bronchospasm, hypotension"],["Acute respiratory distress syndrome", "Slower onset, identifiable insult"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest radiograph showing bilateral infiltrates; arterial blood gas; oxygen saturation trend.</li><li>Echocardiography or natriuretic peptide where cardiogenic oedema is in question.</li><li>Look for evidence of aspiration before giving antibiotics.</li></ul>
` },

{ id: "staging", title: "Negative pressure oedema tool", html: `
<p>Enter the interval from obstruction, age and oxygen requirement: the tool separates it from cardiogenic oedema and sets treatment.</p>
<div class="calc" data-calc="nppecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>POSITIVE PRESSURE: mask continuous positive airway pressure, or reintubation with positive end-expiratory pressure where oxygenation fails.${r(1,2)}</li><li>Supplemental oxygen and monitoring in a high-dependency setting; the course is self-limiting.</li><li>Diuretics have little value because the patient is not fluid overloaded; antibiotics only if aspiration is proved.</li><li>Prevent by treating laryngospasm promptly: jaw thrust, the Larson manoeuvre, continuous positive airway pressure, deepening anaesthesia, and suxamethonium before damaging pressures are generated.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Low-dose propofol of 0.5 to 0.8 mg/kg is described for laryngospasm; avoid reflex diuresis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obstructive sleep apnoea and nasal or throat surgery: higher risk.</li><li>Children and infants: brief obstruction produces the same picture.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Looks like fulminant heart failure", "Check the timing and the patient's age and heart"],["Not improving in 48 hours", "Reconsider aspiration or another diagnosis"],["Recurrent laryngospasm", "Deepen anaesthesia early; consider suxamethonium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe hypoxaemia, need for reintubation, rarely cardiac arrest from delayed recognition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Confirm radiographic resolution; document the event for future anaesthetic planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Desaturation and pink frothy sputum after extubation", [F.s("Secure the airway, give 100% oxygen and positive pressure; chest radiograph and blood gas"), F.a, F.d("Obstructed breath minutes earlier in a patient with a normal heart?"), F.b([["Yes", F.e("Negative pressure oedema: positive pressure and oxygen, expect resolution in 12 to 48 hours")], ["No", F.e("Consider cardiogenic oedema, aspiration or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as heart failure", "Needless diuresis and admission", "Note the timing and the normal heart"],["Antibiotics reflexively", "No benefit without aspiration", "Prove aspiration first"],["Letting laryngospasm persist", "The damaging pressures are generated", "Act early: Larson, CPAP, deepen, suxamethonium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What generates the oedema?", "Forceful inspiration against an obstructed airway.")}
${qa("Intern/MO", "What is the mainstay of treatment?", "Positive pressure with oxygen.")}
${qa("Specialist", "How long does it take to resolve?", "Usually 12 to 48 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Negative pressure pulmonary oedema after laryngospasm (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3919040/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Negative pressure pulmonary oedema: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10443067" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism and pleural pressure range, laryngospasm as commonest trigger, laryngospasm management steps, supportive treatment, incidence estimates, limited outcome data", "<span class='warn'>Search summary</span>", "Case reports/reviews"],["Predicted speed of recovery and harm of treating it as heart failure, timing and patient signature, primacy of positive pressure, prevention, groups to watch", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nppecalc"]], "qc")}
` }
]
});
