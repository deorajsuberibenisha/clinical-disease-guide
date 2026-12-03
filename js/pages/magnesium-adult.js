/* Hypomagnesaemia and hypermagnesaemia — adults. NEW disease (batch N-8, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Hypomagnesemia (reviewed Jun 2025, updated Nov 2026) and Hypermagnesemia
   (reviewed Jun 2025, updated Dec 2025), read in browser; Bhutan STG 2024 eclampsia magnesium sulfate protocol (4 g IV loading as 20%,
   10 g IM, 5 g IM 4-hourly; toxicity checks: respiratory rate under 12/min, urine under 100 mL in 4 h); Bhutan NEML 2025 (magnesium
   sulphate 50% injection; magnesium hydroxide 400 mg tablet; 10% calcium gluconate; furosemide; no oral magnesium replacement salt). */
registerPage({
id: "magnesium-adult",
title: "Hypomagnesaemia & Hypermagnesaemia — Adults",
subtitle: "Low magnesium is common in people who drink heavily, have diarrhoea or take diuretics or long-term PPIs, and it keeps potassium and calcium low until it is replaced. High magnesium is rare and almost always means kidney failure plus magnesium-containing medicine — or magnesium sulfate for eclampsia. Know the doses, the warning signs and the antidote",
age: "Adults", specs: ["medicine", "neph", "emerg", "obg"],
keywords: ["hypomagnesaemia", "hypomagnesemia", "low magnesium", "hypermagnesaemia", "hypermagnesemia", "high magnesium", "magnesium sulfate", "magnesium sulphate", "magnesium toxicity", "refractory hypokalaemia", "refractory hypocalcaemia", "tetany", "Trousseau sign", "Chvostek sign", "torsades de pointes", "PPI hypomagnesaemia", "alcohol", "eclampsia magnesium toxicity", "calcium gluconate antidote"],
related: ["potassium-adult", "calcium-adult", "alcohol-adult", "ge-adult", "ckd-adult", "aki-adult", "preeclampsia-preg", "thiamine-adult", "nutrition-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Magnesium is needed for nerves, muscles, heart rhythm and the hormones that control calcium and potassium. Low levels are common in sick and malnourished patients and are easy to miss because they are rarely measured. High levels are rare except in kidney failure or during magnesium sulfate treatment.</p>
<div class="glance">
<div><h4>Low</h4><p>Serum Mg <b>under 0.70 mmol/L</b> (1.8 mg/dL); severe <b>under 0.50 mmol/L</b> (1.25 mg/dL) (Merck).</p></div>
<div><h4>Clues</h4><p>Alcohol, diarrhoea, diuretics, long-term PPI, cisplatin, amphotericin; <b>potassium or calcium that will not correct</b>.</p></div>
<div><h4>Severe or seizures</h4><p>${dr("magnesium_sulfate", "Magnesium sulfate")} <b>2–4 g IV over 5–10 min</b>, then infusion (Merck).</p></div>
<div><h4>Milder</h4><p>1 g/hour IV for up to 10 h, or smaller IV doses over 3–5 days; oral salts if available.</p></div>
<div><h4>High</h4><p>Serum Mg <b>over 1.05 mmol/L</b>; reflexes lost near 5 mmol/L; breathing stops and the heart can arrest above about 6 mmol/L.</p></div>
<div><h4>Antidote</h4><p>${dr("calcium_gluconate", "10% calcium gluconate")} <b>10–20 mL IV</b>; stop magnesium; furosemide or dialysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has no STG chapter on magnesium disorders. Its eclampsia protocol is the main place magnesium is given: 4 g IV loading (as 20%), 10 g IM, then 5 g IM 4-hourly, checking at every dose for <b>respiratory rate under 12/min or urine under 100 mL in 4 hours</b> (STG 2024). NEML 2025 has <b>magnesium sulfate 50% injection</b> (1 g in 2 mL), 10% calcium gluconate and furosemide, but <b>no oral magnesium replacement salt</b> — magnesium hydroxide 400 mg tablets (an antacid/laxative) are the only oral magnesium and cause diarrhoea. Serum magnesium testing is available at JDWNRH and regional referral laboratories; ask locally at district level. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Low magnesium (hypomagnesaemia)", "High magnesium (hypermagnesaemia)"], [
["<b>Alcohol use disorder</b> and malnutrition — poor intake plus kidney loss", "<b>Kidney failure</b> plus magnesium antacids or laxatives (commonest)"],
["Diarrhoea, vomiting, short bowel, malabsorption, fistulas", "<b>Magnesium sulfate</b> for eclampsia or asthma, especially with poor urine output"],
["Loop and thiazide diuretics", "Diabetic ketoacidosis (at presentation)"],
["<b>Long-term proton-pump inhibitors</b> (over 1 year), especially with diuretics", "Hypothyroidism, hyperparathyroidism"],
["Drugs: cisplatin, amphotericin B, aminoglycosides, ciclosporin", "Magnesium enemas or purgatives in overdose"],
["Uncontrolled diabetes; hypercalcaemia; refeeding; pancreatitis", ""]])}
<p>Causes and drug list from Merck.${r(1)}${r(2)}</p>
` },

{ id: "patho", title: "Why it matters", html: `
${F.chart("Low magnesium", [F.s("Kidney cannot hold potassium without magnesium"), F.a, F.e("Hypokalaemia that does not correct with potassium alone"), F.a, F.s("Parathyroid hormone release and action fall"), F.a, F.e("Hypocalcaemia that does not correct with calcium alone"), F.a, F.e("Nerve and muscle irritability: tremor, tetany, seizures; arrhythmias (torsades)")])}
${F.chart("High magnesium", [F.s("Blocks calcium at nerve endings and in the heart"), F.a, F.e("Loss of reflexes → muscle weakness → respiratory depression"), F.a, F.e("Low BP, heart block, cardiac arrest"), F.a, F.ok("Calcium gluconate reverses it for a while")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck (2025)", "Bhutan practice", "This guide"], [
["Threshold to treat low Mg", "Symptoms, or persistently under 0.50 mmol/L; treat people with alcohol use disorder empirically", "Not defined", "Merck; also treat any low Mg with refractory hypokalaemia or hypocalcaemia"],
["Oral replacement", "Magnesium gluconate 500–1000 mg three times daily for 3–4 days", "No oral salt on NEML", "IV magnesium sulfate when oral salts are unavailable; magnesium hydroxide only if nothing else (diarrhoea)"],
["IM magnesium", "50% for IM use", "Used for eclampsia (5 g IM, with lignocaine)", "IV preferred for replacement; IM painful"],
["Toxicity monitoring", "Reflexes, BP, breathing, levels", "RR under 12/min, urine under 100 mL/4 h (eclampsia)", "Reflexes + breathing + urine at every dose"]])}
<p>Merck;${r(1)}${r(2)} Bhutan STG eclampsia protocol.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Low magnesium", "High magnesium"], [
["Often none until severe", "Nausea, flushing, drowsiness"],
["Anorexia, nausea, weakness, lethargy, personality change", "<b>Loss of tendon reflexes</b> (early warning)"],
["Tremor, fasciculation, hyperreflexia", "Muscle weakness, respiratory depression"],
["<b>Tetany</b>: Trousseau and Chvostek signs, carpopedal spasm", "Low BP, slow heart rate, heart block"],
["Seizures (more in children)", "Coma, cardiac arrest"],
["Arrhythmias: torsades de pointes, AF, ventricular ectopics", ""]])}
<p><b>Trousseau sign:</b> BP cuff 20 mmHg above systolic for 3 minutes causes carpal spasm. <b>Chvostek sign:</b> tapping the facial nerve in front of the ear twitches the face (Merck).${r(1)}</p>
<h3>The typical patient</h3>
<p>Pema, 52, drinks ara daily and is admitted with vomiting and a tremor. Potassium is 2.6 mmol/L and stays 2.8 after 80 mmol of potassium chloride; calcium is low; magnesium 0.38 mmol/L. ECG shows a long QT. <b>Severe hypomagnesaemia causing refractory hypokalaemia</b>: magnesium sulfate 2 g IV over 10 minutes on a monitor, then 1 g/hour for 8 hours, with potassium continued, thiamine before glucose, and magnesium rechecked next morning. Potassium corrects within 24 hours once magnesium is replaced.</p>
` },

{ id: "ddx", title: "Linked electrolyte problems", html: `
${tbl(["Finding", "Think"], [
["Hypokalaemia not correcting", "Low magnesium — check and replace"],
["Hypocalcaemia not correcting", "Low magnesium (low PTH effect)"],
["Long QT, torsades", "Low Mg, low K, low Ca; drugs"],
["Weakness, absent reflexes in a woman on MgSO₄", "Magnesium toxicity"],
["Absent reflexes, slow breathing, kidney failure, using antacids or laxatives", "Hypermagnesaemia"],
["Tetany with normal calcium", "Low magnesium or alkalosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Serum magnesium", "Diagnosis — can be normal even when body stores are low (Merck)"],
["Potassium, calcium (albumin-corrected or ionised), phosphate", "Usually also abnormal"],
["Creatinine, urea, urine output", "Kidney function guides dose and safety"],
["ECG", "QT, PR and QRS changes; arrhythmias"],
["Glucose, blood gas", "Diabetes, DKA, alkalosis"],
["Drug history: PPI, diuretics, cisplatin, amphotericin, antacids, laxatives", "Cause"]])}
<p>Suspect magnesium deficiency in unexplained hypocalcaemia or refractory hypokalaemia, unexplained neurological symptoms, alcohol use disorder, chronic diarrhoea, and during cisplatin, amphotericin or aminoglycoside treatment — even when the serum level is normal (Merck).${r(1)}</p>
` },

{ id: "staging", title: "Magnesium calculator", html: `
<p>Enter serum magnesium (mmol/L or mg/dL), symptoms and kidney function. Gives the Merck replacement plan in NEML magnesium sulfate 50% volumes, or the toxicity plan.</p>
<div class="calc" data-calc="magplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>Hypomagnesaemia</h3>
<ol><li>Treat the cause: stop or reduce PPI, review diuretics, treat diarrhoea, address alcohol (with thiamine).</li><li><b>Severe with seizures, arrhythmia or other severe symptoms</b> (usually under 0.50 mmol/L): ${dr("magnesium_sulfate", "magnesium sulfate")} <b>2–4 g IV over 5–10 minutes</b> on a cardiac monitor; repeat if seizures persist, up to 10 g over the next 6 hours; then 10 g in 1 L 5% dextrose over 24 hours, then up to 2.5 g 12-hourly to replete stores (Merck).</li><li><b>Under 0.50 mmol/L with milder symptoms</b>: 1 g/hour IV (in 5% dextrose) for up to 10 hours, or smaller IV doses over 3–5 days.</li><li><b>Mild, asymptomatic</b>: oral magnesium salt where available (magnesium gluconate 500–1000 mg three times daily for 3–4 days); diarrhoea limits oral treatment.</li><li>Correct potassium and calcium too — they will not stay corrected until magnesium is replaced. IV sulfate can lower ionised calcium further.</li><li>Recheck magnesium daily during IV treatment; continue until normal.</li></ol>
<h3>Making up doses from NEML 50% ampoules (1 g in 2 mL)</h3>
<ul><li>2 g = 4 mL of 50%, diluted to 20 mL (20%) or in 100 mL saline/5% dextrose.</li><li>Never give 50% undiluted IV; IM only for the eclampsia protocol.</li></ul>
<h3>Hypermagnesaemia</h3>
<ol><li>Stop all magnesium (antacids, laxatives, infusions).</li><li>Severe (absent reflexes, slow breathing, low BP, ECG changes): support breathing and circulation; ${dr("calcium_gluconate", "10% calcium gluconate")} <b>10–20 mL IV</b> slowly — reverses effects for a while (Merck).</li><li>IV fluids and ${dr("furosemide")} if kidneys work; <b>haemodialysis</b> for severe toxicity with kidney failure (about 70% of plasma magnesium is removable).</li><li>Eclampsia: withhold the next MgSO₄ dose if reflexes are absent, breathing is under 12/min or urine under 100 mL in 4 hours (Bhutan STG); give calcium gluconate if breathing is depressed.</li></ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("magnesium_sulfate", "Magnesium sulfate 50% (1 g/2 mL)"), "Severe: 2–4 g IV over 5–10 min, then 10 g over 24 h; milder: 1 g/h IV up to 10 h", "Dilute; cardiac monitor; reduce in kidney failure"],
["Magnesium gluconate (not on NEML)", "500–1000 mg orally three times daily for 3–4 days", "Merck oral option"],
["Magnesium hydroxide 400 mg (NEML)", "Antacid/laxative — not a good replacement", "Diarrhoea"],
[dr("calcium_gluconate", "10% calcium gluconate"), "10–20 mL IV slowly for toxicity", "Monitor ECG"],
[dr("furosemide"), "20–40 mg IV, repeat as needed with fluids", "Increases magnesium excretion if kidneys work"]])}
<p>All replacement doses from Merck;${r(1)}${r(2)} eclampsia dosing from Bhutan STG.${r(3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Kidney failure</b>", "Halve IV doses, check levels often; avoid magnesium antacids and laxatives"],
["<b>Pregnancy (pre-eclampsia/eclampsia)</b>", "Magnesium sulfate is treatment — monitor reflexes, breathing and urine every dose (STG)"],
["<b>Alcohol use disorder</b>", "Treat empirically; give thiamine; deficits may be 12–24 mg/kg (Merck)"],
["<b>Cancer treatment</b>", "Cisplatin losses can persist after stopping"],
["<b>Children and newborns</b>", "Low magnesium causes seizures — see neonatal seizures and hypocalcaemia pages"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No magnesium test available, refractory low potassium", "Treat empirically with IV magnesium sulfate if kidney function is normal"],
["Long-term omeprazole and recurrent low magnesium", "Stop or reduce the PPI; switch to an H2 blocker if acid suppression is needed"],
["Woman on MgSO₄ with absent reflexes", "Stop MgSO₄; check breathing and urine; calcium gluconate if breathing is depressed"],
["Dialysis patient taking magnesium antacid", "Stop it; check level; dialysis clears it"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Low: seizures, torsades de pointes and other arrhythmias, refractory hypokalaemia and hypocalcaemia.</li><li>High: respiratory arrest, heart block, cardiac arrest.</li><li>Treatment: flushing and hypotension with fast IV doses; diarrhoea with oral salts.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Recheck magnesium, potassium and calcium daily in hospital, then 1–2 weeks after discharge.</li><li>Review PPIs and diuretics; alcohol support.</li><li>Check magnesium during cisplatin and long amphotericin courses.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Torsades de pointes", src: "images/torsades.png", mod: "ECG rhythm strip", ctx: "Polymorphic VT with long QT", loc: "Heart", find: "QRS axis twisting around the baseline", interp: "Give IV magnesium sulfate; correct potassium and magnesium; stop QT-prolonging drugs", by: "Jer5150", page: "https://commons.wikimedia.org/wiki/File:Torsades_de_Pointes_TdP.png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Magnesium result", [F.d("Over 1.05 mmol/L with symptoms?"), F.a, F.b([["Yes", F.e("Stop Mg; calcium gluconate 10–20 mL; fluids/furosemide; dialysis if severe")], ["No", F.d("Under 0.70 mmol/L?")]]), F.a, F.b([["No", F.ok("Normal — but suspect deficiency if K or Ca refractory")], ["Yes", F.d("Seizures, arrhythmia or under 0.50?")]]), F.a, F.b([["Yes", F.e("2–4 g IV over 5–10 min → infusion")], ["No", F.s("Oral salt if available, or slow IV over 3–5 days")]]), F.a, F.ok("Treat cause; correct K and Ca; recheck daily")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving potassium again and again without checking Mg", "Potassium stays low", "Check and replace magnesium"],
["Normal serum Mg so 'no deficiency'", "Body stores can be low", "Treat on clinical grounds in high-risk patients"],
["Full doses in kidney failure", "Toxicity", "Halve dose, check levels"],
["50% MgSO₄ pushed IV undiluted", "Hypotension, arrhythmia", "Dilute to 20% or in a bag"],
["Not checking reflexes during eclampsia treatment", "Respiratory arrest", "Reflexes, RR, urine every dose"],
["Long-term PPI without review", "Recurrent low Mg", "Review indication yearly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does hypokalaemia fail to correct when magnesium is low?", "Magnesium deficiency increases kidney potassium loss; potassium stays low until magnesium is replaced.")}
${qa("Student", "Name two signs of tetany.", "Trousseau sign (carpal spasm with a BP cuff) and Chvostek sign (facial twitch on tapping the facial nerve).")}
${qa("Intern/MO", "Dose of magnesium sulfate for severe hypomagnesaemia with seizures?", "2–4 g IV over 5–10 minutes (4–8 mL of 50%, diluted), repeat up to 10 g over 6 h, then infusion (Merck).")}
${qa("Intern/MO", "What are the Bhutan STG toxicity checks during MgSO₄ for eclampsia?", "Respiratory rate under 12/min or urine under 100 mL in 4 hours (and absent patellar reflexes) — withhold the dose.")}
${qa("Specialist", "Antidote for magnesium toxicity?", "10% calcium gluconate 10–20 mL IV, plus support; furosemide or haemodialysis to remove magnesium.")}
${qa("Specialist", "At what level do tendon reflexes disappear?", "Approaching 5 mmol/L (12 mg/dL); cardiac arrest above about 6 mmol/L (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lewis JL III. Hypomagnesemia. Merck Manual Professional Version. Reviewed June 2025, updated November 2026. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypomagnesemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Lewis JL III. Hypermagnesemia. Merck Manual Professional Version. Reviewed June 2025, updated December 2025. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypermagnesemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: pre-eclampsia/eclampsia magnesium sulfate protocol.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck hypo- and hypermagnesemia", "<span class='pass'>Read directly</span>", "Thresholds, causes, all doses"],
["Bhutan STG eclampsia protocol", "<span class='pass'>Read directly</span>", "Doses and toxicity checks"],
["Two-source doses", "<span class='unv'>Not read</span>", "Replacement doses from Merck only; second source not read. Calcium gluconate antidote agrees with the existing drug card"],
["NEML 2025", "<span class='pass'>Checked</span>", "MgSO₄ 50% and magnesium hydroxide only; no oral replacement salt"],
["Image", "<span class='pass'>Checked</span>", "Existing licensed image in the app"],
["Calculator", "<span class='pass'>Tested</span>", "magplan"]], "qc")}` }
]
});
