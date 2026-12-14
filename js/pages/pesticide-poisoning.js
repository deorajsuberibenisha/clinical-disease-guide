/* Pesticide and rodenticide poisoning (organophosphates, carbamates, paraquat, phosphides, anticoagulant rat poisons, pyrethroids) — NEW (batch N-104, 14 Dec 2026).
   Related: poisoning-adult, poisoning-child, depression-adult, ards-adult, shock-adult, aki-adult, occupational-health, mushroom-poisoning.
   Sources read: Bhutan STG 2024 — 1.4.3 Cholinergic toxidrome (OP, carbamates, some mushrooms; secretions, pinpoint pupils, bradycardia,
   bronchoconstriction; ABCDE, decontamination, atropine 2–5 mg repeat every 5 min until secretions clear; pralidoxime 1–2 g IV over
   15–30 min then 0.5–1 g/h, children 20–50 mg/kg then 10–20 mg/kg/h) and 1.4.16 Rodenticides (anticoagulants, zinc phosphide, aluminium;
   bleeding, vomiting, chest tightness, tachycardia; supportive, PT/INR, FFP if bleeding; refer). Merck Manual Professional,
   Organophosphate and carbamate poisoning (Apr 2025: muscarinic + nicotinic signs, atropine titrated to bronchorrhoea/bronchospasm not
   pupils, grams may be needed, pralidoxime after atropine, benzodiazepines for seizures, intermediate syndrome at 1–3 days lasting 2–3
   weeks, RBC cholinesterase) and Symptoms and treatment of specific poisons (paraquat: GI pain, respiratory failure within 24 h,
   charcoal/Fuller's earth, limited oxygen; phosphine; anticoagulant rodenticides/superwarfarins: vitamin K1, FFP, PCC). Marked:
   atropine doubling regimen (Eddleston), paraquat SpO₂ target, phosphide supportive measures (bicarbonate, magnesium, intralipid/insulin
   case reports), suxamethonium avoidance, Bhutan context (expert/local). No image used. */
registerPage({
id: "pesticide-poisoning",
title: "Pesticide and rat-poison poisoning",
subtitle: "Organophosphate and carbamate insecticides, paraquat weed killer, aluminium and zinc phosphide tablets, and anticoagulant rat poisons are kept in many Bhutanese farm homes. They are a leading method of self-harm and cause accidental poisoning in children and farmers. Organophosphate poisoning is treatable with enough atropine; paraquat and phosphides have no antidote and kill many.",
age: "Adolescents and adults (self-harm); children (accidental)", specs: ["emerg", "medicine", "picu", "psych"],
keywords: ["pesticide poisoning", "organophosphate poisoning", "OP poisoning", "carbamate", "insecticide poisoning", "chlorpyrifos", "dichlorvos", "malathion", "atropine", "pralidoxime", "intermediate syndrome", "paraquat", "aluminium phosphide", "celphos", "zinc phosphide", "rat poison", "rodenticide", "bromadiolone", "superwarfarin", "cypermethrin", "self-poisoning"],
related: ["poisoning-adult", "poisoning-child", "depression-adult", "ards-adult", "shock-adult", "aki-adult", "occupational-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Organophosphate/carbamate: <b>wet patient + pinpoint pupils + slow pulse</b>. Give ${dr("atropine")} 2–5 mg IV and repeat every 5 min (doubling) until the chest is dry — titrate to secretions, not pupils (Bhutan STG; Merck).${r(1)}${r(2)} Add ${dr("pralidoxime")} for organophosphate weakness (Bhutan STG).${r(1)} Watch for the <b>intermediate syndrome</b> at 1–3 days (Merck).${r(2)} Paraquat and phosphides: no antidote — supportive care and early referral.${r(3)}</p>
<div class="glance">
<div><h4>OP signs</h4><p>Secretions, miosis, bradycardia.</p></div>
<div><h4>Atropine</h4><p>Until chest dry.</p></div>
<div><h4>Pralidoxime</h4><p>For OP weakness.</p></div>
<div><h4>Day 1–3</h4><p>Neck flexion → ventilate.</p></div>
<div><h4>Paraquat</h4><p>Limit oxygen.</p></div>
<div><h4>Rat poison</h4><p>INR → vitamin K.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers the cholinergic toxidrome (1.4.3) and rodenticides (1.4.16) ${r(1)}. ${dr("atropine")}, ${dr("pralidoxime")}, ${dr("vitamin_k")} and ${dr("activated_charcoal")} are on the NEML ${r(4)}. Organophosphates and rodenticides are sold for farm use; pesticide ingestion is a common method of suicide, especially in young people ${LB.loc()}. Safe storage (locked boxes) and the national suicide-prevention programme are key prevention measures ${LB.loc()}. Large atropine stocks are needed — a severe case can use hundreds of milligrams.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Agents", html: `
${tbl(["Agent", "Examples", "Main toxicity (Merck; Bhutan STG)"], [
["Organophosphates", "Chlorpyrifos, dichlorvos, malathion, profenofos", "Cholinesterase inhibition — muscarinic, nicotinic, CNS; intermediate syndrome"],
["Carbamates", "Carbaryl, propoxur", "Same but shorter, reversible"],
["Paraquat", "Weed killer", "Corrosive; multi-organ failure; lung fibrosis over days–weeks"],
["Aluminium/zinc phosphide", "Grain fumigant tablets, rat poison", "Phosphine gas: shock, arrhythmia, acidosis — very high mortality"],
["Anticoagulant rodenticides", "Bromadiolone, brodifacoum", "Coagulopathy after 24–48 h, lasting weeks (superwarfarins)"],
["Pyrethroids", "Cypermethrin, mosquito liquids", "Usually mild; paraesthesia; solvent aspiration"]])}
` },

{ id: "patho", title: "What happens (OP)", html: `
${F.chart("Organophosphate poisoning (Merck)", [F.e("Acetylcholinesterase inhibited"), F.a, F.b([["Muscarinic", F.e("Bronchorrhoea, bronchospasm, bradycardia, miosis, vomiting, diarrhoea, urination, sweating")], ["Nicotinic", F.e("Fasciculations, weakness, paralysis, tachycardia")], ["CNS", F.e("Confusion, seizures, coma")]]), F.a, F.e("Death from respiratory failure")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck / trials", "This guide"], [
["Atropine dosing", "2–5 mg every 5 min until secretions clear", "Titrate; grams may be needed", "Double dose every 5 min to target (dry chest, HR > 80, SBP > 80), then infusion " + LB.exp()],
["Pralidoxime", "1–2 g then 0.5–1 g/h", "After atropine for neuromuscular signs", "Give for OP with weakness; benefit uncertain " + LB.exp()],
["Gastric lavage", "—", "Decontamination after stabilisation", "Not routine; charcoal within 1 h if airway safe " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ask for the container; smell (kerosene-like solvent, garlic in phosphides/OP) ${LB.exp()}.</li>
<li>OP/carbamate: salivation, lacrimation, urination, diarrhoea, vomiting, bronchorrhoea, bronchospasm, bradycardia, pinpoint pupils; fasciculations, weakness; confusion, seizures (Merck; Bhutan STG) ${r(1)}${r(2)}.</li>
<li>Intermediate syndrome (1–3 days): weak neck flexion, cranial nerve palsies, proximal and respiratory weakness (Merck).</li>
<li>Paraquat: burning mouth and throat ulcers, vomiting; kidney and liver failure; breathlessness days later.</li>
<li>Phosphide: vomiting, chest tightness, profound shock, arrhythmia, acidosis within hours (Bhutan STG; Merck).</li>
<li>Anticoagulant rat poison: bleeding gums, haematuria, bruising after 1–2 days (Bhutan STG).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Opioid poisoning", "Miosis but dry, no fasciculations (see poisoning-adult)"],
["Mushroom poisoning", "Some cause cholinergic signs (see mushroom-poisoning)"],
["Pontine haemorrhage", "Pinpoint pupils, no secretions"],
["Sepsis/shock from other causes", "Phosphide mimics cardiogenic shock"],
["Guillain–Barré", "Weakness without exposure (vs intermediate syndrome)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Plasma or RBC cholinesterase", "Confirms OP/carbamate where available (Merck)"],
["Atropine trial 1 mg", "If equivocal, improvement suggests cholinergic poisoning (Merck)"],
["Blood gas, glucose, electrolytes, Mg", "Phosphide acidosis"],
["ECG", "Bradycardia, QT prolongation, arrhythmias"],
["PT/INR at 24–48 h", "Anticoagulant rodenticides (Bhutan STG)"],
["Urea, creatinine, LFT", "Paraquat, phosphide"],
["Chest X-ray", "Aspiration, ARDS"]])}
` },

{ id: "staging", title: "Pesticide poisoning tool", html: `
<p>Choose the product, weight and time, and tick signs: the tool gives antidote doses and key actions (Bhutan STG; Merck). Paediatric atropine dose 0.02–0.05 mg/kg.</p>
<div class="calc" data-calc="pestox"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All</h4>
<ul><li>ABCDE; oxygen (except paraquat); remove clothes and wash skin; staff gloves; IV access; monitor ${r(1)}.</li>
<li>${dr("activated_charcoal")} 1 g/kg within 1 h if airway protected ${LB.exp()}.</li></ul>
<h4>Organophosphate/carbamate (Bhutan STG; Merck)</h4>
<ul>
<li>${dr("atropine")} 2–5 mg IV (child 0.02–0.05 mg/kg); double every 5 min until chest clear on auscultation, HR > 80, SBP > 80, dry axillae; then infusion of 10–20% of the loading dose per hour ${LB.exp("doubling/infusion")}.</li>
<li>Watch for atropine toxicity (confusion, fever, absent bowel sounds, urinary retention) — pause and restart at lower rate.</li>
<li>${dr("pralidoxime")} 1–2 g IV over 15–30 min, then 0.5–1 g/h (child 20–50 mg/kg, then 10–20 mg/kg/h) for organophosphates (Bhutan STG).</li>
<li>${dr("diazepam")} for seizures or agitation (Merck).</li>
<li>Intubate for respiratory failure; avoid suxamethonium ${LB.exp()}.</li>
<li>Observe ≥ 72 h for the intermediate syndrome (neck flexion test 4-hourly) ${LB.exp()}.</li>
</ul>
<h4>Paraquat (Merck)</h4>
<ul><li>Charcoal or Fuller's earth early; avoid supplemental oxygen unless SpO₂ &lt; 88–90% ${LB.exp()}; IV fluids, renal support; palliative discussion when lethal dose.</li></ul>
<h4>Phosphides</h4>
<ul><li>No antidote; do not induce vomiting; protect staff from phosphine; fluids, vasopressors, bicarbonate for severe acidosis, correct potassium and magnesium; ICU; intralipid/high-dose insulin reported only in case reports ${LB.exp()}.</li></ul>
<h4>Anticoagulant rodenticides (Bhutan STG; Merck)</h4>
<ul><li>INR at 24–48 h; bleeding or raised INR → ${dr("vitamin_k")} 10 mg IV/oral (child 0.3 mg/kg), FFP/whole blood; superwarfarins need weeks of oral vitamin K.</li></ul>
<h4>After recovery</h4>
<ul><li>Psychiatric assessment for all intentional ingestions (see depression-adult); safe storage advice to family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("atropine"), "2–5 mg IV, repeat/double every 5 min; child 0.02–0.05 mg/kg", "End-point: dry chest (Merck)"],
[dr("pralidoxime"), "1–2 g IV then 0.5–1 g/h; child 20–50 mg/kg then 10–20 mg/kg/h", "Bhutan STG"],
[dr("diazepam"), "5–10 mg IV", "Seizures"],
[dr("activated_charcoal"), "1 g/kg (max 50 g)", "Within 1 h"],
[dr("vitamin_k"), "10 mg IV/oral; child 0.3 mg/kg", "Anticoagulant rodenticides"],
[dr("sodium_bicarbonate"), "Titrated", "Phosphide acidosis " + LB.exp()],
[dr("magnesium_sulfate"), "2 g IV", "Phosphide arrhythmias " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Accidental; may lack classic signs (more CNS depression) " + LB.exp() + "; weight-based doses"],
["Farmers (spraying)", "Skin/inhalation exposure; protective clothing"],
["Pregnancy", "Treat as usual — atropine and pralidoxime are not withheld " + LB.exp()],
["Young people with self-harm", "Assess and follow up; restrict access"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer, frothing, pupils pinpoint, HR 45", "Atropine doubling, pralidoxime, airway"],
["Day 2: patient can't lift head", "Intermediate syndrome — intubate before respiratory arrest"],
["Ate 'grain tablet', BP 70 systolic", "Phosphide — fluids, pressors, bicarbonate, ICU; prepare family"],
["Child licked rat poison, well", "INR at 48 h; vitamin K if raised"],
["Paraquat with mouth ulcers, SpO₂ 95%", "No oxygen; charcoal; supportive; honest prognosis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Respiratory failure, aspiration", "Merck"],
["Intermediate syndrome", "Merck"],
["Delayed polyneuropathy (2–3 weeks)", LB.exp()],
["Paraquat lung fibrosis, renal failure", "Merck"],
["Phosphide cardiogenic shock", "Merck"],
["Prolonged coagulopathy", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Mental health follow-up within a week of discharge after self-harm ${LB.exp()}.</li><li>Superwarfarin: INR weekly until stable off vitamin K.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pesticide ingestion", [F.s("ABC; decontaminate; identify product"), F.a, F.d("Cholinergic signs?"), F.a, F.b([["Yes", F.e("Atropine to dry chest + pralidoxime; watch day 1–3")], ["No", F.d("Product?")]]), F.a, F.b([["Paraquat", F.e("Charcoal; limit O₂; supportive")], ["Phosphide", F.e("Shock care; ICU")], ["Rat poison", F.e("INR 24–48 h; vitamin K")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Too little atropine", "Death from bronchorrhoea", "Double every 5 min to target"],
["Using pupil size as end-point", "Under-treatment", "Dry chest, HR, BP"],
["Early discharge", "Intermediate syndrome", "Observe ≥ 72 h"],
["High-flow oxygen in paraquat", "Worse lung injury", "Only if hypoxic"],
["No mental health review", "Repeat attempt", "Assess all"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "End-point of atropine in OP poisoning?", "Clear chest (no bronchorrhoea/bronchospasm), adequate HR and BP — not pupil size (Merck).")}
${qa("Student", "What is the intermediate syndrome?", "Proximal, cranial and respiratory weakness 1–3 days after OP poisoning, lasting 2–3 weeks (Merck).")}
${qa("Intern/MO", "Pralidoxime adult dose (Bhutan STG)?", "1–2 g IV over 15–30 min, then 0.5–1 g/h.")}
${qa("Intern/MO", "Why limit oxygen in paraquat poisoning?", "Oxygen increases paraquat-driven lung injury (Merck).")}
${qa("Specialist", "Treatment of superwarfarin ingestion with bleeding?", "Vitamin K1, FFP/PCC; prolonged oral vitamin K (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 1.4.3 Cholinergic toxidrome; 1.4.16 Rodenticides.</li>
<li id="ref-2">Merck Manual Professional Version. Organophosphate poisoning and carbamate poisoning (Apr 2025). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/organophosphate-poisoning-and-carbamate-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional Version. Symptoms and treatment of specific poisons (paraquat, phosphine, anticoagulant rodenticides). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 1.4.3, 1.4.16, NEML", "<span class='pass'>Read</span>", "Atropine, pralidoxime, rodenticides"],
["Merck OP/carbamate + specific poisons table", "<span class='pass'>Read directly</span>", "End-points, intermediate syndrome, paraquat, phosphine"],
["Doubling regimen, paraquat O₂ target, phosphide supportive measures, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pestox"]], "qc")}` }
]
});
