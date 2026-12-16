/* Beta-blocker and calcium-channel blocker overdose — NEW (batch N-126, 16 Dec 2026).
   Related: poisoning-adult, poisoning-child, arrhythmia-adult, htn-adult, digoxin-toxicity, antipsychotic-overdose.
   Sources read: Merck Manual Professional, Symptoms and treatment of specific poisons (table rows: beta-blockers — hypotension, bradycardia,
   seizures, arrhythmias, hypoglycaemia, altered mental status; airway; dopamine/adrenaline/vasopressors, glucagon 3–5 mg IV then infusion,
   calcium chloride, IV insulin and glucose, pacing, balloon pump, lipid emulsion. Calcium channel blockers — nausea, vomiting, confusion,
   bradycardia, hypotension, cardiovascular collapse, hyperglycaemia; whole-bowel irrigation for sustained-release; glucagon 5–10 mg IV; calcium
   chloride 1 g or three times as much gluconate; insulin 10–100 units IV with dextrose; lipid emulsion). Marked: observation periods,
   weight-based insulin bolus, charcoal timing, propranolol QRS (expert). No image used. */
registerPage({
id: "beta-blocker-ccb-overdose",
title: "Beta-blocker and calcium-channel blocker overdose",
subtitle: "Amlodipine, nifedipine and propranolol are common in Bhutanese homes, and in overdose they can cause profound shock and slow heart rate hours later. Treat early with calcium, high-dose insulin with glucose, vasopressors and glucagon, and watch sustained-release tablets for a full day.",
age: "All ages", specs: ["emerg", "medicine"],
keywords: ["beta blocker overdose", "calcium channel blocker overdose", "amlodipine overdose", "propranolol overdose", "verapamil poisoning", "high-dose insulin euglycaemia", "HIET", "glucagon overdose"],
related: ["poisoning-adult", "poisoning-child", "arrhythmia-adult", "htn-adult", "digoxin-toxicity", "antipsychotic-overdose"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Both cause bradycardia, hypotension and collapse; beta-blockers cause <b>hypoglycaemia</b>, CCBs <b>hyperglycaemia</b> (Merck).${r(1)} Treatment: calcium, <b>high-dose insulin with dextrose</b>, glucagon, vasopressors, pacing, lipid emulsion; whole-bowel irrigation for sustained-release CCB (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Look</h4><p>Slow, low BP.</p></div>
<div><h4>Glucose</h4><p>Check.</p></div>
<div><h4>Calcium</h4><p>IV.</p></div>
<div><h4>Insulin</h4><p>High dose.</p></div>
<div><h4>Pressors</h4><p>Adrenaline.</p></div>
<div><h4>SR tabs</h4><p>24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("calcium_gluconate")}, ${dr("insulin_glucose")}, ${dr("glucagon")}, ${dr("adrenaline_inf")} and ${dr("lipid_emulsion")} — check availability in your emergency stock ${LB.loc()}. Amlodipine and propranolol (also used for anxiety and migraine) are common overdose drugs in young people ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `${tbl(["Beta-blocker", "CCB"], [["Bradycardia, hypotension, seizures (propranolol), hypoglycaemia", "Bradycardia (verapamil/diltiazem), vasodilatory shock (dihydropyridines), hyperglycaemia"]])}` },

{ id: "patho", title: "Mechanism", html: `<p>Reduced intracellular calcium in heart and vessels; myocardium shifts to glucose dependence — hence insulin therapy ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["First-line agent", "Glucagon", "High-dose insulin", "Calcium + insulin early; glucagon if available " + LB.exp()]])}` },

{ id: "presentation", title: "Assessment", html: `<ul><li>Drug, amount, release type, time; ECG, BP, glucose, K, lactate ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Digoxin toxicity", "Hyperkalaemia, GI (see digoxin-toxicity)"],["Organophosphate", "Secretions, miosis"],["Sepsis, MI", "History"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["ECG continuous", "Block, QRS"],["Glucose hourly", "Insulin therapy"],["K", "Insulin shifts K"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "BB/CCB overdose tool", html: `
<p>Choose drug, enter observations: the tool gives the treatment ladder (Merck).</p>
<div class="calc" data-calc="bbccbtox"></div>
` },

{ id: "manage", title: "Treatment ladder (Merck)", html: `<ol>
<li>Airway, IV fluids, ${dr("atropine")} for bradycardia.</li>
<li>${dr("calcium_gluconate")} 10% 30 mL IV, repeat.</li>
<li>${dr("insulin_glucose")}: high-dose insulin with ${dr("dextrose")}.</li>
<li>${dr("glucagon")} 3–5 mg (BB) or 5–10 mg (CCB) IV, then infusion.</li>
<li>${dr("adrenaline_inf")} / ${dr("noradrenaline")}; pacing.</li>
<li>${dr("lipid_emulsion")} if refractory.</li></ol>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Dose"], [[dr("calcium_gluconate"), "30 mL of 10% (adult) " + LB.exp()],[dr("glucagon"), "Merck"],[dr("sodium_bicarbonate"), "Broad QRS (propranolol) " + LB.exp()]])}` },

{ id: "populations", title: "Children", html: `<p>One or two tablets of verapamil/diltiazem or propranolol can be dangerous in toddlers — admit ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["30 amlodipine tablets, BP 70/40", "Calcium, insulin–dextrose, noradrenaline"],["Propranolol, seizure, broad QRS", "Benzodiazepine, bicarbonate"]])}` },

{ id: "complications", title: "Complications", html: `<p>Cardiogenic/vasodilatory shock, non-cardiogenic pulmonary oedema (CCB), hypoglycaemia/hypokalaemia from treatment ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Psychiatric review after deliberate overdose ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("BB/CCB overdose", [F.s("ECG, BP, glucose"), F.a, F.d("Shock?"), F.a, F.b([["Yes", F.e("Calcium → insulin → pressors")], ["No", F.e("Observe 6–24 h")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging early with SR tablets", "Delayed collapse", "24 h"],["Fearing insulin", "Undertreatment", "With dextrose"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Glucose in CCB overdose?", "Often high (Merck).")}
${qa("Intern/MO", "Glucagon dose for BB?", "3–5 mg IV then infusion (Merck).")}
${qa("Specialist", "Sustained-release CCB decontamination?", "Whole-bowel irrigation (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Symptoms and treatment of specific poisons (beta-blockers; calcium channel blockers). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck table", "<span class='pass'>Read directly</span>", "Treatments"],["Doses by weight, timings", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bbccbtox"]], "qc")}` }
]
});
