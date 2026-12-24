/* Mushroom poisoning (wild mushroom ingestion). NEW disease (batch N-91, 9 Dec 2026). Related: poisoning-adult, poisoning-child,
   acute-liver-failure-adult, aki-adult.
   Sources read: Bhutan STG 2024 §1.4.13 Mushroom poisoning (history of wild mushroom ingestion; toxicity within 2 h usually benign,
   > 6 h more serious; early nausea, vomiting, diarrhoea, dizziness, euphoria; late jaundice, coagulopathy, altered mental status;
   dehydration, anxiety, excessive secretions; activated charcoal if within 1 hour; IV metoclopramide 10 mg; CBC, LFT, RFT, electrolytes,
   RBS; atropine 0.5–1 mg IV adult, 0.02 mg/kg child, repeat for bronchorrhoea, bradycardia, hypotension; amatoxin: N-acetylcysteine,
   Silybum marianum; refer severe). Bhutan STG paracetamol section (NAC 150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h).
   NEML 2025 (acetylcysteine 200 mg/mL inj — V; atropine 0.6 mg/mL — V; metoclopramide; no silibinin). Merck Manual Professional,
   Mushroom poisoning (Mar 2026: identification hard; folklore unreliable; all toxic mushrooms cause vomiting and pain; early (< 2 h)
   less dangerous than late (usually > 5 h) except Amanita smithiana; early GI; psilocybin 15–30 min; muscarinic Inocybe/Clitocybe —
   atropine; delayed GI Amanita phalloides causes 95% of deaths — gastroenteritis 6–12 h, hypoglycaemia, apparent recovery then liver
   and sometimes kidney failure; repeated charcoal possibly; NAC, high-dose penicillin, silibinin, lipid unproved; transplant;
   A. smithiana kidney failure 1–2 weeks; Gyromitra — hypoglycaemia, seizures → pyridoxine 70 mg/kg IV over 4–6 h, max 5 g/day;
   Cortinarius kidney failure 3–20 days; Tricholoma/Russula rhabdomyolysis 24–72 h; Clitocybe erythromelalgia). Wysocki-Kowalska
   et al., Toxins 2026 (PMC13211627: amatoxin review — latency averages 8–10 h, up to 24–36 h; < 6 h latency → functional/GI/neuro
   syndromes, > 6 h → organ-damaging; pooled mortality ≈ 2.9% in meta-analysis of 33 studies). Indian-subcontinent case series (Cureus
   2023, PMC10292043: early hospitalisation, hydration, penicillin and silymarin, hepatorenal support; delay raises death rate). */
registerPage({
id: "mushroom-poisoning",
title: "Mushroom Poisoning",
subtitle: "Illness after eating wild mushrooms. The key question is timing: vomiting within 2 hours is usually from a mild irritant species, but symptoms starting 6 hours or more after the meal suggest death-cap (amatoxin) poisoning, which can destroy the liver after a deceptive recovery. Treatment is supportive — charcoal early, fluids, glucose, atropine for sweating and slow pulse — with early referral for liver or kidney failure.",
age: "All ages; family and community clusters", specs: ["emerg", "medicine", "paeds"],
keywords: ["mushroom poisoning", "wild mushroom", "toadstool", "amatoxin", "Amanita phalloides", "death cap", "mycetism", "muscarinic mushroom", "psilocybin", "Gyromitra", "Cortinarius", "orellanine", "mushroom liver failure", "mushroom kidney failure", "shamu", "silibinin", "silymarin"],
related: ["poisoning-adult","poisoning-child","acute-liver-failure-adult","aki-adult","ge-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask: <b>when did symptoms start after eating?</b> Within 2 hours — usually benign; more than 6 hours — serious, think amatoxin (Bhutan STG; Merck).${r(1, 2)} Give ${dr("activated_charcoal", "activated charcoal")} within 1 hour, fluids, glucose checks, and ${dr("atropine")} for muscarinic signs; refer late-onset cases early.</p>
<div class="glance">
<div><h4>Benign</h4><p>Onset < 2 h (STG).</p></div>
<div><h4>Danger</h4><p>Onset ≥ 6 h, jaundice, bleeding.</p></div>
<div><h4>Trap</h4><p>Day 2–3 "recovery" before liver failure.</p></div>
<div><h4>Labs</h4><p>CBC, LFT, RFT, electrolytes, glucose, INR.</p></div>
<div><h4>Antidotes</h4><p>Atropine (muscarinic); NAC for amatoxin (STG).</p></div>
<div><h4>Cluster</h4><p>Find everyone who ate the meal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Wild mushrooms (shamu) are widely gathered in Bhutan, especially in the monsoon, and family clusters of poisoning occur ${LB.loc()}. Bhutan STG §1.4.13 gives the plan used here; acetylcysteine and atropine injections are on the NEML (V); silibinin (Silybum marianum) is named in the STG but is not on the NEML ${r(1, 3)}. Refer severe or late-onset cases to a hospital with ICU (JDWNRH or regional referral hospitals).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Cause", "Toxins differ by species; species identification is hard even for experts; folk tests are unreliable (Merck)"],
["Who", "Foragers and families sharing a meal; children; recreational psilocybin use"],
["Deadliest", "Amanita phalloides group causes about 95% of mushroom deaths (Merck)"],
["Mortality", "Pooled about 3% across studies; much higher in amatoxin liver failure (Toxins 2026)"],
["Principle", "Treat by syndrome and onset time, not by guessing the species (Merck)"],
["South Asia", "Case series stress early admission, hydration and hepatorenal support; delay raises deaths (Cureus 2023) " + r(5) + ""]])}
` },

{ id: "patho", title: "What happens", html: `
${tbl(["Syndrome", "Onset", "Mechanism / species (Merck)"], [
["Gastrointestinal irritant", "< 2 h", "Local irritants (e.g. Chlorophyllum); settles in 24 h"],
["Muscarinic", "< 30 min", "Inocybe, Clitocybe — sweating, salivation, small pupils, slow pulse, wheeze"],
["Hallucinogenic", "15–30 min", "Psilocybin — euphoria, hallucinations, tachycardia"],
["Amatoxin (phalloides)", "6–12 h (up to 24–36 h)", "RNA polymerase II block → hepatocyte death; gut phase → false recovery → liver ± kidney failure (Toxins 2026)"],
["Gyromitra", "Hours", "Hypoglycaemia, seizures (pyridoxine-responsive)"],
["Nephrotoxic", "Kidney injury 1–20 days", "Amanita smithiana; Cortinarius (orellanine)"],
["Myotoxic", "24–72 h", "Tricholoma, Russula — rhabdomyolysis, myocarditis"]])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Amatoxin antidotes", "N-acetylcysteine and Silybum marianum recommended (Bhutan STG)", "NAC, penicillin, silibinin all unproved (Merck)", "Give NAC (available, safe); silibinin if obtainable; never delay referral"],
["Time cut-off for serious course", "> 6 h (Bhutan STG; Toxins 2026)", "Usually > 5 h (Merck)", "≥ 6 h = high risk; 2–6 h observe 24 h"],
["Charcoal", "Within 1 hour (Bhutan STG)", "Possibly repeated doses for amatoxin (Merck)", "Single dose < 1 h; repeated doses only on specialist advice"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Phase / pattern", "Features"], [
["Early (all toxic species)", "Nausea, vomiting, abdominal pain, diarrhoea (sometimes bloody), dizziness (STG; Merck)"],
["Muscarinic", "Sweating, drooling, tears, small pupils, bronchorrhoea, wheeze, bradycardia, hypotension"],
["Amatoxin — phase 1 (6–24 h)", "Severe watery diarrhoea, vomiting, dehydration, hypoglycaemia"],
["Amatoxin — phase 2 (day 2–3)", "Apparent improvement while transaminases rise"],
["Amatoxin — phase 3 (day 3–5)", "Jaundice, bleeding (coagulopathy), confusion, low urine — liver ± kidney failure (STG; Merck)"],
["Neurological", "Hallucinations, agitation; seizures with Gyromitra"],
["Kidney", "Flank pain, oliguria days later (Cortinarius, A. smithiana)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Food-borne gastroenteritis", "No mushroom; others ill from different food"],
["Organophosphate poisoning", "Muscarinic plus nicotinic signs (fasciculation), low cholinesterase"],
["Aconite poisoning", "Tingling, arrhythmia after herbal root (STG §1.4.14)"],
["Paracetamol or viral hepatitis", "History, serology"],
["Contaminated edible mushrooms (bacterial)", "Short incubation, fever"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Note"], [
["Blood glucose — repeatedly", "Hypoglycaemia (amatoxin, Gyromitra)", "Merck"],
["CBC, LFT (ALT/AST, bilirubin), INR", "Liver injury peaks day 2–4", "Bhutan STG; repeat 12–24 hourly"],
["Kidney function, electrolytes", "Dehydration, nephrotoxins", "Bhutan STG"],
["CK, urine colour", "Rhabdomyolysis species", "Merck"],
["Keep mushroom remnants/vomitus", "Identification by botanist/mycologist", "Merck"],
["ECG", "Bradycardia, myocarditis", "—"]])}
` },

{ id: "staging", title: "Risk and first-steps tool", html: `
<p>Enter the hours from eating to first symptoms, time since eating and weight; tick the features. The tool sorts risk by onset time and gives atropine and NAC doses (Bhutan STG; Merck).</p>
<div class="calc" data-calc="mushplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>ABC; IV access; check glucose; treat dehydration with IV fluids (STG; Merck).${r(1, 2)}</li>
<li>${dr("activated_charcoal", "Activated charcoal")} if within 1 hour and airway safe (STG).</li>
<li>Vomiting: IV ${dr("metoclopramide")} 10 mg (adult) (STG).</li>
<li>Muscarinic signs: ${dr("atropine")} 0.5–1 mg IV (child 0.02 mg/kg), repeat until secretions dry (STG).</li>
<li>Agitation/hallucinations: quiet room, ${dr("diazepam")} if needed (Merck).</li>
<li><b>Late onset (≥ 6 h) or rising ALT/INR:</b> admit, treat as amatoxin — ${dr("acetylcysteine")} by the 21-hour regimen (STG); silibinin if available; repeated glucose; early referral to ICU/liver unit; transplant is the definitive option (Merck).${r(4)}</li>
<li>Gyromitra seizures: ${dr("pyridoxine")} 70 mg/kg IV over 4–6 h (max 5 g/day) (Merck).</li>
<li>Kidney failure: fluids, avoid nephrotoxins, dialysis if needed (Merck).</li>
<li>Find, assess and observe everyone who shared the meal.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("activated_charcoal", "Activated charcoal"), "Single dose within 1 h (dose on drug card)", "STG"],
[dr("atropine"), "0.5–1 mg IV adult; 0.02 mg/kg child; repeat", "STG; NEML V"],
[dr("acetylcysteine"), "150 mg/kg/1 h, 50 mg/kg/4 h, 100 mg/kg/16 h", "STG (paracetamol regimen); benefit unproved (Merck)"],
[dr("metoclopramide"), "10 mg IV adult", "STG"],
[dr("pyridoxine"), "70 mg/kg IV over 4–6 h, max 5 g/day", "Gyromitra seizures (Merck)"],
[dr("diazepam"), "Usual seizure/agitation dose", "Merck"],
["Silibinin (Silybum marianum)", "Specialist dosing", "Named in STG; not on NEML; unproved (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Smaller dose kills; hypoglycaemia; atropine 0.02 mg/kg (STG); see poisoning-child"],
["Pregnancy", "Supportive care as for adults; amatoxin crosses placenta " + LB.exp() + ""],
["Elderly", "Dehydration and kidney injury tolerated poorly"],
["Recreational psilocybin users", "Usually benign; hyperpyrexia in children (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Family of five vomiting 10 h after a wild mushroom curry; feel better next day", "Do not discharge — LFT/INR at 24–48 h; NAC; refer (amatoxin)"],
["Farmer drooling, sweating, pulse 44 within 30 min of eating mushrooms", "Atropine 0.5–1 mg IV, repeat (STG)"],
["Child unresponsive after mushrooms", "Glucose first; airway; refer"],
["Remote BHU, late-onset vomiting", "IV fluids, glucose, start NAC if available, transfer early"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Acute liver failure, coagulopathy, encephalopathy", "Merck; STG"],
["Acute kidney injury needing dialysis", "Merck"],
["Hypoglycaemia", "Merck"],
["Rhabdomyolysis, myocarditis", "Merck"],
["Death (≈ 3% pooled; higher in amatoxin)", "Toxins 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After amatoxin exposure: LFT and INR daily until falling; kidney function for 2–3 weeks after nephrotoxic species. Teach the family that no home test separates edible and poisonous mushrooms; eat only species known locally to be safe and never feed unknown mushrooms to children ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Death cap (Amanita phalloides)", src: "images/amanita-phalloides.jpg", mod: "Photograph", ctx: "Most lethal mushroom", loc: "Forest floor", find: "Greenish-olive cap, white gills, white stem with a ring and a cup-like base (volva)", interp: "Causes about 95% of mushroom deaths; symptoms start 6–12 h after eating (Merck). Appearance varies — never use a picture to decide a mushroom is safe", by: "George Chernilevsky", page: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2011_G1.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ill after eating wild mushrooms", [F.e("ABC, glucose, IV fluids; charcoal if < 1 h"), F.a, F.d("Onset ≥ 6 h or jaundice/bleeding?"), F.a, F.b([["Yes", F.e("Admit: amatoxin plan — NAC, LFT/INR, refer ICU")], ["No", F.e("Symptomatic care; atropine if muscarinic; observe")]]), F.a, F.e("Trace everyone who ate the meal")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Discharging when vomiting stops", "Amatoxin 'false recovery'", "Ask onset time; LFT at 24–48 h"],
["Missing hypoglycaemia", "Coma, death", "Glucose every few hours"],
["Trusting folk tests (silver spoon, peeling)", "Unreliable (Merck)", "Avoid unknown species"],
["Treating only the index patient", "Others in the meal deteriorate", "Trace the cluster"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which mushroom causes most deaths?", "Amanita phalloides (death cap) (Merck).")}
${qa("Intern/MO", "Onset time that predicts serious poisoning?", "More than 6 hours after eating (Bhutan STG).")}
${qa("Intern/MO", "Child atropine dose for muscarinic signs?", "0.02 mg/kg IV, repeat as needed (Bhutan STG).")}
${qa("Specialist", "Treatment of Gyromitra seizures?", "Pyridoxine 70 mg/kg IV over 4–6 h, max 5 g/day (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §1.4.13 Mushroom poisoning; paracetamol poisoning (NAC regimen). Thimphu; 2024.</li>
<li id="ref-2">Merck Manual Professional Version. Mushroom poisoning. Updated Mar 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/mushroom-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">Amatoxin intoxication and wild mushroom poisoning: current advances in diagnosis, risk stratification, and clinical management. Toxins (Basel) 2026;18(5):216. doi:10.3390/toxins18050216. PMC13211627. <a href="https://europepmc.org/article/PMC/PMC13211627" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-5">Mushroom poisoning: a case series with a literature review of cases in the Indian subcontinent. Cureus 2023. doi:10.7759/cureus.39550. PMC10292043. <a href="https://europepmc.org/article/PMC/PMC10292043" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "§1.4.13; NAC and atropine on NEML"],
["Merck, Toxins 2026, Cureus 2023", "<span class='pass'>Read directly</span>", "2023–26"],
["Doses", "<span class='pass'>STG + Merck</span>", "Atropine STG; NAC STG regimen; pyridoxine Merck only (marked by source)"],
["Silibinin dose", "<span class='warn'>Not read</span>", "Specialist"],
["Calculator", "<span class='pass'>Tested</span>", "mushplan"]], "qc")}` }
]
});
