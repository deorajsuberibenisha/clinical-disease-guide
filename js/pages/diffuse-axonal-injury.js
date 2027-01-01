/* Diffuse axonal injury, all ages. Batch 467, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "diffuse-axonal-injury",
title: "Diffuse Axonal Injury (Traumatic Axonal Injury)",
subtitle: "Deep coma after a violent injury with a CT that looks too good",
age: "All ages", specs: ["nsurg", "neuro", "emerg", "paeds", "rehab"],
keywords: ["diffuse axonal injury", "DAI", "traumatic axonal injury", "TAI", "shearing injury of brain", "shear injury", "coma with normal CT after trauma", "severe head injury", "traumatic brain injury", "TBI", "Adams grade", "paroxysmal sympathetic hyperactivity", "PSH", "sympathetic storming", "autonomic storm", "dysautonomia after head injury", "disorder of consciousness", "vegetative state after accident", "abusive head trauma", "shaken baby", "corpus callosum injury", "road traffic accident coma"],
related: ["headinjury-adult","headinjury-child","raised-icp-adult","icp-child","coma-adult","ct-head-interpretation","child-abuse","fat-embolism-syndrome","brain-death","tracheostomy-care","diabetes-insipidus","post-concussion-syndrome","skull-base-fracture"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The brain was twisted hard and its long nerve fibres were stretched or torn. The patient is in coma from the moment of injury, yet the first CT may show little or nothing. No drug repairs the fibres. What saves brain is steady oxygen, blood pressure, CO₂, temperature and sodium, done well for days, and not giving up too early.</p>
<div class="glance">
<div><h4>Suspect it when</h4><p>Coma began at once after a fast, twisting injury, lasts 6 hours or more, and the CT does not explain it.${r(6)}</p></div>
<div><h4>First targets, adult</h4><ul><li>SpO₂ above 94%</li><li>Systolic above 110 mmHg</li><li>PaCO₂ 35–38 mmHg</li><li>Sodium 140–145 mmol/L</li><li>Temperature 37.5 °C or less</li></ul><p>${r(3)}</p></div>
<div><h4>Pressure inside the head</h4><p>If measured: treat above 22 mmHg, keep perfusion pressure 60–70 mmHg.${r(1, 2)} Child: below 20, and 40–50 mmHg.${r(12)}</p></div>
<div><h4>Do not give</h4><ul><li>Steroids: more deaths</li><li>Mannitol if systolic is below 90</li><li>Routine deep hyperventilation</li></ul></div>
<div><h4>Best scan</h4><p>MRI with a blood-sensitive sequence (SWI), once stable. It does not change the first hours of care.</p></div>
<div><h4>Attacks of sweating, fast heart and stiff limbs</h4><p>After ruling out infection and fits, think of sympathetic storms: ${dr("propranolol")}, ${dr("morphine")}, ${dr("gabapentin")}.</p></div>
<div><h4>Outlook</h4><p>Serious but not hopeless. Do not predict in the first 3 days; wait 1–2 weeks if you can.${r(7)}</p></div>
</div>
${box("red", "Act now", `<ul><li>One pupil becomes large, the limbs extend, or GCS falls by 2: this is brain shift until proved otherwise. Airway, head up, 3% saline or mannitol, call the neurosurgeon.</li><li>A coma patient with a clean CT can still have raised pressure. Keep looking, hour by hour.</li><li>Search for other reasons for coma: low sugar, low oxygen, shock, fits, drugs, alcohol, neck artery tear.</li></ul>`)}
${box("bt", "Bhutan note", `<p>The STG does not name this injury. It asks you to record GCS and pupils, raise the head 30°, keep systolic above 100 mmHg, give oxygen if SpO₂ is below 90%, and refer GCS 12 or less for a scan.${r(8)} The targets here are a little higher because newer head injury guidance asks for them. Phone the referral hospital early and send the CT pictures if you have them.</p>`)}
` },

{ id: "overview", title: "What it is and how common", html: `
<p>Diffuse axonal injury (DAI) means damage scattered through the white matter: the cables that join one part of the brain to another. Many authors now say <b>traumatic axonal injury</b>, because the damage has a pattern and is not truly everywhere.${r(5)}</p>
<p>The older bedside definition is coma for 6 hours or more after injury with no mass on CT to explain it.${r(6)}</p>
<h3>How often</h3>
<ul>
<li>A 2025 pooled analysis found it in about 60% of severe brain injuries, with about 16% dying (range across studies 7–30%).${r(16)}</li>
<li>In a Norwegian MRI study, lesions were seen in 6% of mild, 70% of moderate and 95% of severe injuries.${r(9)}</li>
<li>Children: 89% of severe and 72% of moderate injuries.${r(18)}</li>
<li>No Bhutan figure was found.</li></ul>
${tbl(["Mechanism", "Why it twists the brain"], [
["Car, motorbike or truck crash at speed", "The head stops and turns while the brain keeps moving"],
["Fall from a height (trees, roofs, cliffs, buildings)", "Sudden stop, often with rotation"],
["Baby shaken or thrown", "Heavy head, weak neck, repeated swinging"],
["Simple fall from standing", "Rarely enough: look for a clot, fit, stroke or drug"]])}
<p>Practical teaching, not a counted study.</p>
` },

{ id: "patho", title: "How it happens", html: `
${F.chart("From twist to coma", [
F.s("Sudden speeding up, slowing down or rotation of the head"), F.a,
F.s("Layers of brain of different stiffness slide over each other"), F.a,
F.b([["At once", F.s("A few fibres tear; small vessels tear beside them"), F.e("Tiny bleeds that SWI can show")], ["Over hours", F.s("Stretched fibres leak, calcium enters, transport stops, the fibre swells and parts"), F.e("Damage grows after arrival: this is the part good care can limit")]]), F.a,
F.s("The links between the two halves, the thalamus and the brainstem fail"), F.a,
F.e("Coma")])}
<ul>
<li><b>Most fibres are not cut at the scene.</b> They come apart over the following hours.${r(5)} Low oxygen and low blood pressure in that time add to the loss.</li>
<li><b>Why the CT looks clean:</b> CT sees blood and swelling. Most broken fibres do not bleed.${r(5)}</li>
<li><b>Pressure can still rise.</b> In a Swedish series of 31 severe cases on MRI, 16 (52%) had raised pressure and 4 of those needed surgery or barbiturate.${r(11)}</li></ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "Positions", "What this page does"], [
["Lowest safe blood pressure", "STG: systolic above 100.<br>Brain Trauma Foundation: at least 110 at age 15–49 and over 70; at least 100 at age 50–69.<br>World emergency surgery group: above 110, or mean above 80, during transfer.", "Aim above 110 in every adult with coma. It satisfies all three."],
["When to give oxygen", "STG: below 90%.<br>Newer: keep above 94%.", "Keep 94–98%. Below 90% is an emergency."],
["Preventing fits", "Brain Trauma Foundation: phenytoin lowers early fits (first 7 days), not late ones.<br>Neurocritical Care Society 2024: giving or not giving are both acceptable; if given, levetiracetam, for 7 days at most.<br>Transfer group: no agreement.<br>Children: the Foundation suggests giving it, to cut fits in the first 7 days.", "Adult: optional. Child under 16: give it unless there is a reason not to. Levetiracetam, stop at day 7 unless there has been a fit."],
["Mannitol or 3% saline", "No proof that one saves more lives. Saline is better if the patient is short of fluid.", "3% saline if blood pressure is low or borderline; either one otherwise."],
["Pressure monitor with a normal CT", "Brain Trauma Foundation: consider when GCS is 3–8 with a normal CT and two of: age over 40, posturing, systolic below 90.", "Neurosurgeon decides. Without a monitor, treat by signs and repeat CT."],
["Does the MRI grade predict the future?", "Higher grade goes with worse results, but in one children's study it added nothing once GCS and pupils were known.", "Use MRI to explain coma, not to stop treatment."]])}
<p>Sources: ${r(1, 2, 3, 4, 8, 9, 12, 13)}. Our ${P("headinjury-adult", "adult head injury")} and ${P("headinjury-child", "child head injury")} pages use the same blood pressure and osmotic doses.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<h3>The typical story</h3>
<p>Unconscious at the scene and never properly woke.</p>
${tbl(["What you find", "What it means"], [
["Coma from the first minute", "Fits axonal injury. Coma that came later suggests a growing clot, swelling or a fit"],
["Limbs extend or bend stiffly to pain", "Deep or brainstem damage, or brain shift. Look at the pupils now"],
["Eyes not moving together, pinpoint or uneven pupils", "Brainstem injury, a pressed nerve, or drugs such as opioids"],
["Attacks of fast heart, fast breathing, high pressure, fever, sweating, stiff posture", "Sympathetic storm (see staging). First exclude sepsis, fits, pain and low oxygen"]])}
<p><b>Older ladder:</b> mild, coma 6–24 hours; moderate, over 24 hours without posturing; severe, over 24 hours with brainstem signs.${r(6)}</p>
<h3>Check every time</h3>
<ol><li>GCS, scored before sedation if it is safe, with the motor score written separately.</li>
<li>Both pupils: size and light reaction.</li>
<li>Movement of all four limbs. One side or both legs still: think of spine or a clot.</li>
<li>Neck collar on until the spine is cleared: ${P("spinal-injury-adult", "spinal injury")}.</li>
<li>Low blood pressure is bleeding elsewhere until proved otherwise.</li></ol>
` },

{ id: "ddx", title: "Other causes of coma with a near-normal CT", html: `
${tbl(["Cause", "Clue", "Quick check"], [
["Low blood sugar", "Diabetic, drinker, small child, long delay", "Bedside glucose now"],
["Low oxygen or cardiac arrest at the scene", "Long extrication, blue, drowned, hanged", "Story; MRI pattern is different"],
["Fit still going on, or after a fit", "Small twitches of eyelid or hand, tongue bite", "EEG if available; treat on suspicion: " + P("coma-adult", "coma")],
["Alcohol, opioid, pesticide", "Smell, pinpoint pupils", "Do not assume"],
["Growing clot or swelling", "GCS fell after arrival", "Repeat CT"],
["Torn neck artery and stroke", "Neck pain, one-sided weakness, neck fracture", "CT angiography"],
["Fat embolism", "Broken long bone, well at first, then confused and breathless at 1–3 days", P("fat-embolism-syndrome", "fat embolism")],
["Meningitis or encephalitis that caused the fall", "Fever before the injury", P("meningitis-adult", "meningitis")],
["Brain shut off by pressure", "No brainstem reflexes", P("brain-death", "brain death tests") + ", only after drugs and cold are excluded"]])}
<p>Bedside reasoning, not from one source.</p>
` },

{ id: "invest", title: "Tests", html: `
${tbl(["Test", "When", "What to look for"], [
["Glucose, SpO₂, blood pressure", "On arrival, then hourly", "The three things you can fix in minutes"],
["CT head and neck", "As soon as airway and bleeding are controlled", "Clots that need surgery come first. Hints of axonal injury: blood inside the ventricles, thin blood in the midline, blood in front of the midbrain" + r(6)],
["CBC, clotting, electrolytes, kidney tests, group and hold", "On arrival", "Platelets above 75,000, PT and aPTT under 1.5 times normal, haemoglobin above 7 g/dL, sodium 140–145. Reverse blood thinners early" + r(3)],
["Blood gas", "If ventilated", "PaCO₂ 35–38 mmHg" + r(3)],
["Repeat CT", "Any fall in GCS, new pupil change, or rising pressure. In a stable child, not as a routine after 24 hours" + r(12), "New clot, swelling"],
["MRI with SWI and diffusion", "When stable enough to lie still and travel, often in the first weeks", "Small bleeds in white matter, corpus callosum, brainstem"],
["EEG", "Coma deeper than the scan explains, or odd movements", "Hidden fits"]])}
<h3>How much CT misses</h3>
<ul>
<li>About 3 in 4 people with the clinical picture and a normal early CT have lesions on MRI. MRI may find up to three times more lesions.${r(6)}</li>
<li>In a comatose child, a normal CT in the first 6 hours does not rule out raised pressure.${r(12)}</li>
</ul>
<p>Reading help: ${P("ct-head-interpretation", "how to read a head CT")}.</p>
` },

{ id: "staging", title: "Grades, and scoring a sympathetic storm", html: `
<h3>Adams grades (made from post-mortem brains, now used on MRI)</h3>
${tbl(["Grade", "Where the damage is"], [
["1", "White matter of the two halves of the brain"],
["2", "Grade 1 plus the corpus callosum"],
["3", "Grade 2 plus the upper back part of the brainstem"]])}
<p>These grades were never properly tested on MRI.${r(5)} A newer Norwegian scheme puts damage on both sides of the midbrain or thalamus (grade 4) and both sides of the pons (grade 5) as worst; it still needs testing elsewhere.${r(9)}</p>
<h3>Paroxysmal sympathetic hyperactivity (PSH) score, adults</h3>
${tbl(["Sign", "0", "1", "2", "3"], [
["Heart rate per minute", "Below 100", "100–119", "120–139", "140 or more"],
["Breaths per minute", "Below 18", "18–23", "24–29", "30 or more"],
["Systolic pressure, mmHg", "Below 140", "140–159", "160–179", "180 or more"],
["Temperature, °C", "Below 37", "37–37.9", "38–38.9", "39 or more"],
["Sweating", "None", "Mild", "Moderate", "Severe"],
["Stiff posturing", "None", "Mild", "Moderate", "Severe"]])}
<p>Then add 1 point for each that is true (11 points):</p>
<ul>
<li>the signs come together; they come in attacks; harmless touch sets them off</li>
<li>seen on 3 days in a row or more; still there 2 weeks or more after the injury; 2 or more attacks a day</li>
<li>they go on although other causes are treated; drugs are being given to calm them</li>
<li>no slow-heart or other opposite (parasympathetic) signs in the attack; no other cause found; a brain injury came first</li></ul>
<p>Total below 8: unlikely. 8 to 16: possible. 17 or more: probable.${r(14)} Early on the total is held down because some points need days to earn, so a low score in week 1 does not exclude it. Children need other cut-offs: see the Vanderbilt guide.${r(23)}</p>
<div class="calc" data-calc="daicare"></div>
` },

{ id: "manage", title: "Treatment step by step", html: `
<h3>First hour, any hospital</h3>
<ol>
<li><b>Airway and neck together.</b> GCS 8 or less, or unable to protect the airway: intubate if a skilled person is there. If not, jaw thrust, oral airway, suction, bag-mask. No tube through the nose until a base of skull break is excluded: ${P("skull-base-fracture", "skull base fracture")}.</li>
<li><b>Oxygen.</b> Start high, then aim for 94–98%. Below 90% is linked with worse results.${r(3)}</li>
<li><b>Blood pressure.</b> Stop bleeding, give 0.9% saline or blood. Aim systolic above 110 or mean above 80 mmHg.${r(3)} No plain dextrose and no low-salt fluid. ${dr("noradrenaline")} if fluid is not enough.</li>
<li><b>Head</b> up 30°, straight, collar not tight.</li>
<li><b>Glucose</b> now. Treat low sugar. Avoid high sugar.</li>
<li><b>Tranexamic acid</b> within 3 hours has its own rules by GCS and CT: see ${P("headinjury-adult", "head injury in adults")} or ${P("headinjury-child", "children")}.</li>
<li><b>Call</b> the referral hospital. Move once safe; do not wait for an MRI.</li></ol>
<h3>Steady care for the next days</h3>
${tbl(["Target", "Adult", "Child"], [
["SpO₂", "Above 94%" + r(3), "94–98%" + r(13)],
["Blood pressure", "Systolic above 110, mean above 80 mmHg" + r(3), "Lowest mean: first month 40; 1 month–1 year 45; 1–6 years 50; 6–13 years 60; over 13 years 65 mmHg (one hospital's pathway)" + r(13)],
["Pressure in the head, if measured", "Treat above 22 mmHg" + r(1), "Treat at 20 mmHg or more" + r(12)],
["Perfusion pressure = mean pressure − head pressure", "60–70 mmHg. Do not force it above 70 with fluid and pressors" + r(1), "40–50 mmHg, never below 40. Teenagers belong at the top of this or above it" + r(12) + "; one hospital uses 50–60 over 6 years" + r(13)],
["PaCO₂", "35–38 mmHg" + r(2, 3), "Not below 30 in the first 48 hours" + r(12)],
["Temperature", "37.5 °C or less" + r(3), "Prevent fever. Cooling does not improve results" + r(12)],
["Sodium", "140–145 mmol/L" + r(3), "Avoid staying above 160" + r(12)],
["Feeding", "Full basic calories by day 5–7" + r(1), "Start within 72 hours" + r(12)]])}
<h3>If pressure is high or signs of shift appear</h3>
${tbl(["Step", "What to do"], [
["1. Basics, in 2 minutes", "Head up and straight, loosen the collar and tube tie, oxygen, check CO₂, treat fever, pain, fits and a full bladder. Deepen sedation if ventilated"],
["2. Salt or mannitol", "3% saline: adult 3–5 mL/kg, up to 250 mL, over 10–20 minutes. Child 2–5 mL/kg, up to 250 mL, over 10–20 minutes.<br>Or mannitol 0.25–1 g/kg over 15–20 minutes, only if systolic is 90 or more.<br>Stop when sodium passes 155 mmol/L or osmolality 320 mOsm/L" + r(1, 2, 12, 15, 20)],
["3. CT again, neurosurgeon", "Drain fluid or remove a clot if found"],
["4. Short, mild hyperventilation", "Only as a bridge while going to theatre or CT. PaCO₂ 32–35 in a monitored unit" + r(2)],
["5. Last resorts, intensive care only", "Paralysis trial, barbiturate coma, large one-sided skull opening (at least 12 × 15 cm), cooling to 35–36 °C. Opening both sides at the front is not advised for diffuse injury" + r(1, 2)]])}
<p><b>Worked sum, adult 60 kg:</b> 3% saline 4 mL/kg × 60 = 240 mL over 15 minutes. Mannitol 20% (20 g in 100 mL) 0.5 g/kg × 60 = 30 g = 150 mL. Mannitol needs a filter in the line, and warming if crystals are seen.</p>
<p><b>Worked sum, child 12 kg:</b> 3% saline 3 mL/kg × 12 = 36 mL over 10–20 minutes. Mannitol 0.5 g/kg × 12 = 6 g = 30 mL of 20%.</p>
<p>The National Formulary gives mannitol over 30–60 minutes and lists active bleeding in the head as a reason not to use it.${r(20)} In brain shift, doctors still use it fast as a bridge to surgery; if a clot is known, prefer 3% saline and ask the neurosurgeon.</p>
${box("red", "Do not", `<ul>
<li><b>Steroids.</b> In the CRASH trial of 10,008 adults, 25.7% died with steroid and 22.3% without.${r(17)}</li>
<li>Mannitol drip, clock-based mannitol, or ${dr("furosemide", "furosemide")} as routine pressure treatment.${r(2)}</li>
<li>PaCO₂ of 25 mmHg or less for prevention, or any deep hyperventilation in the first 24 hours.${r(1)}</li>
<li>Long high-dose propofol, above all in a child.${r(1, 12)}</li>
<li>In a child in a pressure crisis, a bolus of midazolam or fentanyl: it can drop blood pressure and perfusion.${r(12)}</li></ul>`)}
<h3>Preventing fits (7 days at most)</h3>
<p>Optional in adults,${r(4)} suggested in children with severe injury.${r(12)} ${dr("levetiracetam")} is preferred over ${dr("phenytoin")} by the 2024 guideline because of fewer harms.${r(4)} Doses are in the medicines table. Any real fit is treated as usual: ${P("statusep-child", "status epilepticus in a child")}, ${P("epilepsy-adult", "epilepsy in adults")}.</p>
<h3>Storms (PSH): what to do</h3>
<ol>
<li>During an attack, check oxygen, tube, chest, temperature, glucose, bladder, bowel, drip sites and skin. Send cultures if fever is new. EEG if fits are possible.</li>
<li>Remove triggers: suction only when needed, slow turning, treat pain, constipation and a blocked catheter.${r(19)}</li>
<li>Stop the attack: ${dr("morphine")} small IV doses, or ${dr("midazolam")}.</li>
<li>Prevent the next: regular ${dr("propranolol")}, then add ${dr("gabapentin")}. ${dr("baclofen")} for stiffness.</li>
<li>Raise feeds. Energy need can go up by 100–200%.${r(19)}</li>
<li>Cut drugs down one at a time once calm for some days.</li></ol>
<h3>Bhutan levels</h3>
${tbl(["Place", "Job"], [
["PHC", "Airway, oxygen, neck still, stop bleeding, 0.9% saline, glucose, phone, send with an escort. Record GCS and pupils every 15–30 minutes"],
["10-bedded and district hospital", "As above, plus intubation if skilled, blood, fit control. CT only if it does not delay. 3% saline and mannitol are listed only for referral hospitals, so ask what is on the shelf before you need it"],
["Regional referral hospital", "CT, ventilation, osmotic treatment, talk to the neurosurgeon"],
["JDWNRH", "Neurosurgery, intensive care, MRI, long rehabilitation"]])}
<p>Before leaving: tube tied, two drips, oxygen for twice the road time, sedation drawn up, one dose of 3% saline or mannitol, CT pictures sent. This is practical advice; local practice may differ.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<h3>Brain pressure and fits</h3>
${tbl(["Drug", "Adult", "Child", "How fast, and limits"], [
[dr("hypertonic_saline", "3% saline"), "3–5 mL/kg, max 250 mL a dose", "2–5 mL/kg, max 250 mL a dose", "Over 10–20 minutes. Large vein, central if possible. Stop at sodium 155 or osmolality 320" + r(2, 12, 13, 15, 20)],
[dr("mannitol", "Mannitol 20%"), "0.25–1 g/kg (1.25–5 mL/kg)", "0.5 g/kg in one children's pathway; the National Formulary allows 0.25–1.5 g/kg", "Over 15–20 minutes. Max 1 g/kg a dose. No daily limit printed: stop at osmolality 320. Not in shock, no urine, lung oedema" + r(1, 2, 13, 15, 20)],
[dr("levetiracetam"), "500 mg twice daily; up to 1500 mg twice daily (max 3000 mg a day). For a loading dose see " + P("headinjury-adult", "head injury"), "Start, twice daily: 1–5 months 7 mg/kg; 6 months–15 years 10 mg/kg. Most, twice daily: 1–5 months 21 mg/kg; 6 months–3 years 25 mg/kg; 4–15 years 30 mg/kg, never over 1500 mg a dose (3000 mg a day)", "Dilute in 100 mL, give over 15 minutes. In small children no stronger than 15 mg/mL. Lower dose in kidney disease" + r(21)],
[dr("phenytoin"), "Load 15 mg/kg, max 2 g; then 100 mg every 6–8 hours", "Load 15 mg/kg, max 2 g; then 2.5–5 mg/kg every 12 hours. From 12 years as for an adult", "Not above 1 mg/kg a minute, and never above 50 mg a minute. In saline only, with a filter. ECG and blood pressure during the dose" + r(20, 22)]])}
<p>Levetiracetam example: child 20 kg, 10 mg/kg = 200 mg twice daily. 200 mg is 2 mL of 100 mg/mL; add saline to at least 14 mL (15 mg/mL or weaker); run over 15 minutes.</p>
<h3>Sympathetic storms</h3>
${tbl(["Drug", "Adult", "Child", "Warnings"], [
[dr("propranolol"), "20 mg by mouth or tube every 6 hours to start. Range 20–60 mg every 4–6 hours, so at most 360 mg a day" + r(15), "1 mg/kg a day in 3 doses. Max 4 mg/kg a day" + r(23), "Not in asthma, slow heart, heart block, shock. Hold if pulse or pressure is low. Regular, not as needed"],
[dr("morphine"), "1–10 mg IV, may repeat every 1–2 hours" + r(15), "0.025–0.05 mg/kg IV every 2–4 hours, first doses not over 2–4 mg. Max 0.1 mg/kg (8 mg) a dose" + r(23), "Over at least 5 minutes. Breathing watch. Naloxone ready. Causes constipation, which can trigger attacks"],
[dr("gabapentin"), "100–300 mg every 8 hours. Max 3600 mg a day" + r(15), "Under 12 years 5 mg/kg three times a day, max 50 mg/kg a day. Over 12 years 300 mg three times a day, max 3600 mg" + r(23), "Sleepy. Lower dose in kidney disease. Do not stop suddenly"],
[dr("midazolam"), "1–2 mg IV every 4 hours" + r(15), "Specialist only", "No faster than 2 mg a minute. Stops breathing, above all with morphine"],
[dr("diazepam"), "5–10 mg by mouth or tube every 8 hours" + r(15), "0.1–0.2 mg/kg every 6–8 hours. Max 10 mg a dose, and 0.8 mg/kg or 40 mg a day" + r(23), "If IV, no faster than 5 mg a minute. Clouds the GCS"],
[dr("baclofen"), "5–25 mg every 8 hours, max 75 mg a day" + r(15), "2.5 mg three times a day under 8 years; 5 mg over 8 years. Max 40 mg a day under 2 years, 60 mg a day older" + r(23), "Stopping suddenly can cause fits"],
[dr("labetalol"), "10–20 mg IV every 1–2 hours" + r(15), "Specialist only", "Over 2 minutes, lying flat. Total 300 mg at most. Not in asthma or heart block"]])}
<p>Child of 15 kg: propranolol 15 mg a day = 5 mg three times a day (one eighth of a 40 mg tablet: pharmacy must prepare it). Most it may reach: 60 mg a day.</p>
<p><b>In the Bhutan list:</b> propranolol 40 mg tablet, morphine, gabapentin 300 mg, midazolam, diazepam, baclofen and labetalol reach district hospitals.${r(24)} <b>Not in the Bhutan 2025 list:</b> clonidine, bromocriptine, dexmedetomidine, dantrolene, amantadine and IV propranolol. Do not wait for them. <b>Avoid</b> haloperidol and chlorpromazine in storms.${r(15)}</p>
<p><b>Amantadine</b> made recovery faster during 4 weeks of treatment in 184 people still poorly conscious 4–16 weeks after injury. Two weeks after stopping, the two groups were the same.${r(25)} Its dose was not checked here, so none is printed.</p>
` },

{ id: "populations", title: "Children, pregnancy and older people", html: `
<h3>Children</h3>
<ul>
<li>Recovery continues for years. In one American group of 56 children with severe axonal injury, 2 died. Just over half had a poor state at discharge; of the 35 followed for 10 years, 25 (71%) had done well.${r(26)} Over a third were lost to follow-up, so the true figure may be lower.</li>
<li>Higher grade on MRI goes with more disability at 1 and 5 years.${r(18)}</li>
<li>Call the rehabilitation team within 48 hours of admission (expert advice).${r(27)}</li></ul>
<h3>Inflicted injury (shaken or struck baby)</h3>
${box("red", "Think of it in every child under 2 with a head injury", `<ul>
<li>It is the leading cause of death from head injury under 2 years.${r(28)} The STG also names it as a common cause in infants.${r(8)}</li>
<li>Clues: the story does not fit, changes, or comes late; blood under the dura; bleeding at the back of the eyes; broken ribs or other fractures.${r(28)}</li>
<li>A baby may just be floppy, vomiting, fitting or not feeding, with no bruise.</li>
<li>Treat first. Then: full skin check, eye exam, bone X-ray survey, clotting tests, clear notes in the carer's own words, and call the child protection team. Do not accuse. Check brothers and sisters. See ${P("child-abuse", "child abuse")}.</li>
<li>No single sign proves it. A team decides after looking for diseases that copy it.${r(28)}</li></ul>`)}
<h3>Pregnancy</h3>
<ul><li>Same pressure targets as other adults: head pressure below 22, perfusion 60–70, systolic at least 110 mmHg.${r(29)}</li>
<li>From mid-pregnancy tilt to the left or push the womb to the left by hand. Keep the spine straight.${r(29)}</li>
</ul>
<h3>Older people</h3>
<ul><li>Age alone must not be used to predict a bad result.${r(7)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the boy who would not wake</h3>
<p>A 19-year-old is thrown from a motorbike on a bend. Friends say he never spoke. At the district hospital: GCS 5 (eyes 1, voice 1, movement 3), pupils equal and reacting, pulse 124, blood pressure 92/50, SpO₂ 88% in air, 60 kg. Belly is tense. CT head at the referral hospital shows only a little blood in one ventricle.</p>
<ol>
<li><b>First problem?</b> Not the brain: oxygen and blood loss. Oxygen, airway, two drips, blood, surgeon for the belly. A brain with torn fibres cannot survive low pressure as well.</li>
<li><b>Mannitol now?</b> No. Systolic is 92 and he is bleeding. Pupils are equal. If shift signs came, 3% saline would be the choice: 4 × 60 = 240 mL.</li>
<li><b>Does the scan explain GCS 5?</b> No. Blood in the ventricle hints at axonal injury. Check glucose, alcohol, neck arteries and EEG too.</li>
<li><b>After surgery, ventilated.</b> Mean pressure 84, head pressure 18: perfusion is 66. On target. CO₂ 36, sodium 142, temperature 37.2.</li>
<li><b>Day 6.</b> MRI: lesions in the corpus callosum and both frontal lobes. No brainstem lesion. Grade 2.</li>
<li><b>Day 12.</b> Four times a day, when turned: pulse 145, breaths 32, pressure 182, temperature 38.6, soaked in sweat, arms stiff. Cultures negative, EEG clean. Score is 3+3+3+2+3+2 = 16, plus 8 of the other 11 points = 24: probable storm. Morphine 2 mg slowly before turning, propranolol 20 mg by tube every 6 hours, laxative, more feed.</li>
<li><b>Father asks on day 2, "Will he live?"</b> "He is very seriously hurt. We cannot tell yet, and anyone who gives you a number today is guessing. We will meet again on day 4 and each week."</li></ol>
<h3>Other traps</h3>
${tbl(["Situation", "What to do"], [
["No ICU bed, road closed", "Keep the basic targets, head up, mouth tube feeds, 2-hourly turning. Call the neurosurgeon daily"],
["Passing 5 litres of urine a day", "Measure sodium: " + P("diabetes-insipidus", "diabetes insipidus") + ", or the effect of mannitol"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["When", "Problem", "Watch for"], [
["First week", "Raised pressure, fits, low pressure, lung infection", "Hourly signs, chest care, head up"],
["First weeks", "Storms, clots in the leg, sodium trouble, bed sores", "Daily skin and calf check. Foot pumps early; heparin when the scan is stable and the neurosurgeon agrees"],
["Weeks to months", "Tight joints, stiffness, poor swallow, weight loss, tube in the neck", "Splints, stretching, swallow test, " + P("tracheostomy-care", "tracheostomy care")],
["Months", "Late fits, water on the brain, hormone lack", "Any step back in progress: scan; check hormones: " + P("hypopituitarism", "pituitary failure")],
["Years", "Memory, temper, low mood, work loss; in a child, school and puberty", "Ask the family too"]])}
<h3>What the numbers say</h3>
<ul>
<li>Pooled deaths in severe injury with DAI: about 16%.${r(16)}</li>
<li>Karachi, 133 patients, moderate and severe together: 25.6% dead and 48.1% in a satisfactory state at 3 months. Grade 3 did worst.${r(10)}</li>
</ul>
${box("amber", "How to be honest about the future", `<ul>
<li>Do not give a forecast from the first 3 days. Full care for at least 3 days, and 1 to 2 weeks if possible, before any talk of limits. Even then it is uncertain.${r(7)}</li>
<li>No single finding decides: not the scan, not the grade, not age. Two pupils that do not react on arrival are a moderately reliable warning of death in hospital, if drugs and eye injury are excluded.${r(7)}</li>
<li>About 80% of deaths follow a decision to stop treatment, many in the first two weeks.${r(7)} A gloomy guess can make itself come true.</li></ul>`)}
` },

{ id: "followup", title: "Family talk, rehabilitation and prevention", html: `
<h3>Talking to the family</h3>
<ol>
<li>Say what it is: "The wiring of the brain has been stretched. The scan may look normal because the damage is too small to see."</li>
<li>Say what you do not know, and when you will talk next.</li>
<li>Explain: "He may open his eyes before he knows you." "The sweating and stiffness look awful, but do not mean he is dying."</li>
<li>Give them a job: voice, hand, music, stretching.</li></ol>
<h3>Rehabilitation</h3>
<ul>
<li>Starts in intensive care: turning, splints, chest care, sitting up when pressure is stable. Studies found this safe.${r(27)}</li>
<li>Test awareness on different days. Following with the eyes or obeying once counts.</li>
<li>Before home: swallow test, skin, continence, walking aid, who will care, which drugs to stop.</li></ul>
${tbl(["Review", "Check"], [
["2 weeks after going home", "Feeding, skin, tube, fits, stop the preventive fit drug if it was forgotten"],
["6 weeks", "Walking, hands, speech, mood, sleep, carer"],
["3, 6 and 12 months", "School or work plan, memory, temper, driving, hormones if tired or thin"]])}
<p>Dates are practical advice. The STG asks for follow-up of headaches and school in children.${r(8)}</p>
<h3>Prevention</h3>
<p>Helmets, seat belts, child seats, no drink-driving. Tell every new parent: put a crying baby down safely; never shake a baby.</p>
${box("red", "Come back at once if", `<ul><li>Harder to wake, a fit, repeated vomiting, new weakness, fever, or clear fluid from nose or ear.</li></ul>`)}
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Coma after injury, CT does not explain it", [
F.s("Airway, neck, oxygen 94–98%, systolic above 110, glucose"), F.a,
F.d("Clot on CT, or pupil change?"), F.a,
F.b([["Yes", F.e("3% saline or mannitol, neurosurgeon, theatre")], ["No", F.s("Look for fits, drugs, torn neck artery"), F.ok("None found: treat as axonal injury")]]), F.a,
F.s("Head up 30°, CO₂ 35–38, sodium 140–145, temperature 37.5 or less, feed. No steroids"), F.a,
F.d("GCS falls or head pressure above 22 (child 20)?"), F.a,
F.b([["Yes", F.s("Basics, then 3% saline or mannitol"), F.e("Repeat CT, next step up")], ["No", F.s("MRI when stable"), F.s("Watch for storms")]]), F.a,
F.ok("Early therapy, weekly family talk, no forecast before 1–2 weeks")])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["\"CT is normal, so he will wake up\"", "CT misses most torn fibres", "Treat the patient, not the picture"],
["Dexamethasone for swelling", "More deaths", "None, at any dose"],
["Bagging too fast", "Low CO₂ shuts brain vessels", "About one breath every 5–6 seconds in an adult, then set by blood gas"],
["Chasing perfusion above 70", "Lung injury", "60–70"]])}
<p>A talker who then falls into coma does not have DAI as the main problem: find the clot. The bagging rate is practical advice.</p>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why can the CT be normal in deep coma from axonal injury?", "CT shows blood and swelling. Most stretched or torn fibres do not bleed, so they are not seen.")}
${qa("Student", "Mean pressure 80, head pressure 25. Perfusion pressure?", "80 − 25 = 55 mmHg. Too low for an adult: aim for 60–70.")}
${qa("Intern / MO", "Adult, GCS 6, systolic 84, one pupil just became large. Mannitol?", "No: systolic is below 90. Give 3% saline 3–5 mL/kg (max 250 mL) over 10–20 minutes, treat the bleeding, call the neurosurgeon.")}
${qa("Intern / MO", "Day 10, attacks of sweating, fast pulse and stiffness on turning. Three checks before you call it a storm?", "Infection, fits, and pain or low oxygen. Then score it and treat triggers.")}
${qa("Intern / MO", "A relative asks for steroids to bring the brain swelling down. What do you say?", "No. In the CRASH trial of 10,008 adults, 25.7% died with the steroid and 22.3% without it.")}
${qa("Intern / MO", "Which two calming drugs do you avoid in a sympathetic storm?", "Haloperidol and chlorpromazine.")}
${qa("Specialist", "When would you place a pressure monitor with a normal CT?", "GCS 3–8 with two of: age over 40, posturing, systolic below 90. In a comatose child a normal first CT does not exclude raised pressure.")}
${qa("Specialist", "Which skull opening is not advised for diffuse injury with early raised pressure?", "Opening both sides at the front. If done for late refractory pressure, a large one-sided flap of at least 12 × 15 cm is preferred.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Carney N, et al. Guidelines for the management of severe traumatic brain injury, 4th ed. Neurosurgery 2017;80:6–15. <a href="https://doi.org/10.1227/NEU.0000000000001432" target="_blank" rel="noopener">doi</a>; recommendations read at <a href="https://braintrauma.org/coma/guidelines/severe-tbi" target="_blank" rel="noopener">braintrauma.org</a></li>
<li id="ref-2">Hawryluk GWJ, et al. A management algorithm for patients with intracranial pressure monitoring (SIBICC). Intensive Care Med 2019;45:1783–94. <a href="https://doi.org/10.1007/s00134-019-05805-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Picetti E, et al. Early management of isolated severe traumatic brain injury in a hospital without neurosurgical capabilities. World J Emerg Surg 2023;18:5. <a href="https://doi.org/10.1186/s13017-022-00468-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Frontera JA, et al. Guidelines for seizure prophylaxis in adults hospitalized with moderate–severe traumatic brain injury. Neurocrit Care 2024;40:819–44. <a href="https://doi.org/10.1007/s12028-023-01907-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Bruggeman GF, et al. Traumatic axonal injury: definitions, pathophysiology and imaging. Acta Neurochir 2021;163:31–44. <a href="https://doi.org/10.1007/s00701-020-04594-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Vieira GFR, Correa JFG. Early computed tomography for acute post-traumatic diffuse axonal injury. Neuroradiology 2020;62:653–60. <a href="https://doi.org/10.1007/s00234-020-02383-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Muehlschlegel S, et al. Guidelines for neuroprognostication in critically ill adults with moderate–severe traumatic brain injury. Neurocrit Care 2024;40:448–76. <a href="https://doi.org/10.1007/s12028-023-01902-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: §1.5.1 Head injury; §12.1.4 Acute brain injury in children.</li>
<li id="ref-9">Moen KG, et al. The prognostic importance of traumatic axonal injury on early MRI: the Trondheim TAI-MRI grading. Eur Radiol 2024;34:8015–29. <a href="https://doi.org/10.1007/s00330-024-10841-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Javeed F, et al. Outcome of diffuse axonal injury in moderate and severe traumatic brain injury. Surg Neurol Int 2021;12:384. <a href="https://doi.org/10.25259/SNI_573_2020" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Westerberg G, et al. Increased intracranial pressure in severe traumatic axonal injury patients. Brain Spine 2026;6:105945. <a href="https://doi.org/10.1016/j.bas.2026.105945" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Kochanek PM, et al. Guidelines for the management of pediatric severe traumatic brain injury, 3rd ed. Pediatr Crit Care Med 2019;20(3S):S1–82. <a href="https://doi.org/10.1097/PCC.0000000000001735" target="_blank" rel="noopener">doi</a>; recommendations read at <a href="https://braintrauma.org/coma/guidelines/pediatric" target="_blank" rel="noopener">braintrauma.org</a></li>
<li id="ref-13">Hasbro Children's Hospital and Brown University. Severe traumatic brain injury pathway for children, 2025 (blood pressure, oxygen, perfusion, 3% saline and mannitol). <a href="https://www.brownhealth.org/sites/default/files/2026-03/Pediatric-TBI-Protocol-De.pdf" target="_blank" rel="noopener">brownhealth.org (PDF)</a>. MRI grade in children: Janas AM, et al. Neurocrit Care 2022;36:492–503. <a href="https://doi.org/10.1007/s12028-021-01336-8" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Yin P, et al. Diagnosis and management of paroxysmal sympathetic hyperactivity. Eur J Med Res 2025;30:349. <a href="https://doi.org/10.1186/s40001-025-02564-w" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Orlando Regional Medical Center, Department of Surgical Education. Paroxysmal sympathetic hyperactivity guideline, 2026. <a href="https://surgicalcriticalcare.net/Guidelines/Paroxysmal%20Sympathetic%20Hyperactivity%202026.pdf" target="_blank" rel="noopener">PDF</a>. Sodium 155 and osmolality 320 limits: <a href="https://med.uth.edu/surgery/management-of-severe-traumatic-brain-injury-2" target="_blank" rel="noopener">UTHealth Houston severe brain injury guide, 2026</a>, and reference 29.</li>
<li id="ref-16">Sanker V, et al. Diffuse axonal injury in severe traumatic brain injury: meta-analysis. J Neurotrauma 2025;42:1243–55. <a href="https://doi.org/10.1089/neu.2024.0469" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">CRASH trial collaborators. Final results of MRC CRASH, corticosteroid in adults with head injury: outcomes at 6 months. Lancet 2005;365:1957–9. <a href="https://doi.org/10.1016/S0140-6736(05)66552-X" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Flusund AH, et al. Traumatic axonal injury on MRI in children and outcome at 1 and 5 years. J Neurotrauma 2026;43:1211–25. <a href="https://doi.org/10.1177/08977151261424701" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">University of Alabama at Birmingham, trauma service. Paroxysmal sympathetic hyperactivity guideline, 2021. <a href="https://www.uab.edu/medicine/surgery/images/Trauma_and_Acute_Care_Surgery/Protocols/neuro-storming.pdf" target="_blank" rel="noopener">uab.edu (PDF)</a></li>
<li id="ref-20">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: mannitol, hypertonic saline, phenytoin, morphine, midazolam.</li>
<li id="ref-21">US product label: levetiracetam injection and tablets. <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-22">US product labels: phenytoin, diazepam and labetalol injections; propranolol; mannitol. <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
<li id="ref-23">Vanderbilt University Medical Center, children's trauma service. Paroxysmal sympathetic hyperactivity guideline, 2021. <a href="https://www.vumc.org/childrens-quality-safety/sites/default/files/public_files/CPG_PSH_070221.pdf" target="_blank" rel="noopener">vumc.org (PDF)</a></li>
<li id="ref-24">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-25">Giacino JT, et al. Placebo-controlled trial of amantadine for severe traumatic brain injury. N Engl J Med 2012;366:819–26. <a href="https://doi.org/10.1056/NEJMoa1102609" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Lang SS, et al. Trajectory of long-term outcome in severe pediatric diffuse axonal injury. Front Neurol 2021;12:704576. <a href="https://doi.org/10.3389/fneur.2021.704576" target="_blank" rel="noopener">doi</a></li>
<li id="ref-27">Niedzwecki CM, et al. Early initiation of rehabilitation therapies in children with severe traumatic brain injury. J Trauma Acute Care Surg 2025;98:824–9. <a href="https://doi.org/10.1097/TA.0000000000004490" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Choudhary AK, et al. Consensus statement on abusive head trauma in infants and young children. Pediatr Radiol 2018;48:1048–65. <a href="https://doi.org/10.1007/s00247-018-4149-1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-29">Prabhakar H, et al. Consensus guidelines for pregnant women with moderate to severe traumatic brain injury in countries with limited resources. Brain Spine 2027;7:107763. <a href="https://doi.org/10.1016/j.bas.2026.107763" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Check", "Result", "Note"], [
["Read in full, or the needed part", "<span class='pass'>Yes</span>", "1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 19–24, 26, 27, 29. For 1 and 12, the recommendation pages of the Foundation"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "4, 11, 16, 17, 18, 25, 28, and the children's MRI study in 13"],
["Storm drug doses", "<span class='flag'>Few sources</span>", "Adult doses come mainly from one American hospital guide, child doses from another. Drug choice agrees with a 2025 review. There are no good trials"],
["Lowest mean pressure in children", "<span class='flag'>One source</span>", "One American children's hospital pathway"],
["Not found", "<span class='flag'>Gap</span>", "Bhutan case numbers; a checked amantadine dose; proof that any storm drug improves recovery"],
["Stop limits for salt and mannitol", "<span class='flag'>Sources differ</span>", "Sodium 155 and osmolality 320 is the careful choice. The children's pathway accepts 160 and 360"],
["Calculator", "<span class='pass'>Tested</span>", "daicare"]], "qc")}
` }
]
});
})();
