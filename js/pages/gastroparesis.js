/* Gastroparesis and cyclic vomiting syndrome. NEW disease (batch N-37, 5 Dec 2026).
   Sources read directly: UEG/ESNM gastroparesis consensus 2021 (Schol et al., full text: nausea and vomiting cardinal; diabetes,
   upper GI surgery, neurological and connective tissue disease, opioids are risk factors; endoscopy AND an abnormal gastric emptying
   test mandatory; scintigraphy or breath test valid; rule out eating disorder if weight loss; dietary adjustment; small-particle diet
   grade B in diabetic gastroparesis; D2 antagonists and 5-HT4 agonists effective; metoclopramide black box > 12 weeks — tardive
   dyskinesia; domperidone QTc; erythromycin tachyphylaxis; enteral/parenteral nutrition if severe weight loss or intractable vomiting);
   ANMS/CVSA cyclic vomiting guideline 2019 (Venkatesan et al., full text: amitriptyline first-line prophylaxis, titrate 10–25 mg steps,
   mean effective 75–100 mg/day or 1–1.5 mg/kg; topiramate 25 mg → +25 mg weekly → 100 mg/day; aprepitant; ondansetron abortive;
   ED protocol: IV saline bolus if dehydrated, D5NS 100–150% maintenance, ondansetron 8 mg IV, metoclopramide 10 mg IV, lorazepam 1–2 mg IV;
   cannabis 39–81%); Merck Manual Professional — Nausea and vomiting (2026: gastroparesis = vomiting partly digested food hours after
   meals, diabetics/post-surgery; CVS mean onset age 5, remits in adulthood; cannabinoid hyperemesis relieved by hot bath, resolves on
   stopping cannabis; chronic nausea and vomiting syndrome ≥ 6 months; IV fluid 0.9% saline 1 L or 20 mL/kg in children).
   Bhutan: STG 2024 no section. NEML 2025: metoclopramide 10 mg tab and 5 mg/mL inj, erythromycin 250 mg tab, ondansetron,
   amitriptyline. Domperidone, aprepitant, topiramate, sumatriptan NOT in NEML. */
registerPage({
id: "gastroparesis",
title: "Gastroparesis and Cyclic Vomiting",
subtitle: "Two causes of long-term vomiting once obstruction is excluded. Gastroparesis: slow stomach emptying (diabetes, surgery, opioids) — endoscopy plus an emptying test, diet, sugar control, prokinetics. Cyclic vomiting: stereotyped attacks with well periods in between — amitriptyline to prevent, ondansetron to abort, and ask about cannabis",
age: "Adults and children", specs: ["gi", "medicine", "paeds"],
keywords: ["gastroparesis", "delayed gastric emptying", "diabetic gastroparesis", "gastric emptying scintigraphy", "cyclic vomiting syndrome", "CVS", "cannabinoid hyperemesis", "chronic vomiting", "recurrent vomiting", "metoclopramide gastroparesis", "erythromycin gastroparesis", "domperidone", "amitriptyline cyclic vomiting", "early satiety", "chronic nausea and vomiting syndrome"],
related: ["dm-adult", "dka-adult", "gerd-adult", "gastric-outlet-obstruction", "gastric-cancer-adult", "eating-disorders", "substance-use-adult", "hyperemesis-preg", "parkinsons-adult", "scleroderma-ctd"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Long-term or repeated vomiting has many causes. Once a blockage, pregnancy and medicines are excluded, two motility disorders are common: <b>gastroparesis</b> (the stomach empties too slowly) and <b>cyclic vomiting syndrome</b> (attacks of vomiting with normal health in between).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Gastroparesis</h4><p>Nausea and vomiting are the cardinal symptoms; also fullness, early satiety, bloating, upper abdominal pain (UEG).</p></div>
<div><h4>Diagnosis</h4><p><b>Upper GI endoscopy</b> (no obstruction) <b>plus an abnormal gastric emptying test</b> — both are needed.</p></div>
<div><h4>Gastroparesis care</h4><p>Small meals, small-particle (soft) food, blood glucose control, stop opioids if possible, metoclopramide short term.</p></div>
<div><h4>Cyclic vomiting</h4><p>Stereotyped attacks lasting under a week, well in between. Mean onset age 5 years; also adults (Merck).</p></div>
<div><h4>CVS treatment</h4><p>Prevent: <b>amitriptyline</b> (ECG first). Abort: <b>ondansetron</b>. Attack: IV fluids with dextrose, antiemetic, sedation.</p></div>
<div><h4>Ask about cannabis</h4><p>Cannabinoid hyperemesis: vomiting relieved by hot baths, cured only by stopping cannabis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on gastroparesis or cyclic vomiting. NEML 2025 has <b>metoclopramide</b> (10 mg tablet, 5 mg/mL injection), <b>erythromycin</b> 250 mg tablet, <b>ondansetron</b> and <b>amitriptyline</b> — enough for most care. Domperidone, aprepitant, topiramate and sumatriptan are not on the NEML. Gastric emptying scintigraphy is not available in Bhutan: refer, or diagnose clinically after a normal endoscopy and say so honestly in the notes. Diabetes is the commonest cause to look for. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definitions and causes", html: `
${tbl(["Condition", "Definition (source)"], [
["Gastroparesis", "Symptoms with delayed gastric emptying and no mechanical obstruction (UEG 2021)"],
["Cyclic vomiting syndrome (Rome IV)", "Stereotyped acute episodes lasting < 1 week; ≥ 3 episodes in the past year and ≥ 2 in the last 6 months, at least 1 week apart; no vomiting between episodes (ANMS 2019)"],
["Cannabinoid hyperemesis syndrome", "Cyclic vomiting in chronic cannabis users; relieved by hot baths; resolves after stopping cannabis (Merck)"],
["Chronic nausea and vomiting syndrome", "Bothersome nausea and/or vomiting at least weekly for ≥ 6 months, the last 3 months active, after normal endoscopy and no other cause (Merck)"]])}
${tbl(["Risk factors for gastroparesis (UEG 2021)", "Examples"], [
["Diabetes", "Type 1 and type 2, especially with poor control and other complications"],
["Upper GI surgery", "Fundoplication, gastric or oesophageal surgery (vagus nerve injury)"],
["Neurological disease", "Parkinson's disease, multiple sclerosis, amyloid neuropathy"],
["Connective tissue disease", "Systemic sclerosis"],
["Drugs", "Opioids (and cannabis — ANMS notes both delay gastric emptying)"],
["Idiopathic", "No cause found — common"]])}
<p>Gastroparesis lowers quality of life and is linked with anxiety and depression (UEG).${r(1)} Cyclic vomiting is most common in childhood and tends to remit in adulthood (Merck).${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Gastroparesis", [F.s("Damage to vagus nerve, enteric nerves or pacemaker cells (diabetes, surgery, drugs)"), F.a, F.e("Weak antral contractions, poor grinding, pylorus does not relax"), F.a, F.e("Food stays in the stomach for hours"), F.a, F.e("Fullness, nausea, vomiting of food eaten hours earlier; erratic glucose in diabetes")])}
${F.chart("Cyclic vomiting", [F.s("Brain–gut interaction disorder, linked to migraine and stress (ANMS)"), F.a, F.e("Trigger: stress, infection, lack of sleep, menstruation, cannabis"), F.a, F.e("Prodrome → intense vomiting for hours to days"), F.a, F.e("Recovery → well until next attack")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "UEG/ESNM 2021", "ANMS 2019 / Merck", "This guide"], [
["Gastric emptying test", "Mandatory for the diagnosis", "Merck: 'sometimes' a scan", "Needed for a firm diagnosis; in Bhutan diagnose provisionally after normal endoscopy and refer if severe"],
["Metoclopramide", "Effective; black box > 12 weeks (tardive dyskinesia)", "Merck: for mild vomiting", "Lowest dose, shortest time; review at 12 weeks"],
["Domperidone", "Effective but QTc prolongation limits use", "—", "Not in NEML; ECG if used"],
["CVS prophylaxis", "—", "Amitriptyline first-line (strong, very low-quality evidence); topiramate or aprepitant second", "Amitriptyline for moderate–severe CVS"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Gastroparesis", "Cyclic vomiting"], [
["Pattern", "Daily or most days, worse after meals", "Discrete attacks; well in between"],
["Vomitus", "Partly digested food eaten hours earlier (Merck)", "Repeated, often bilious after stomach empties"],
["Other", "Early satiety, fullness, bloating, belching, epigastric pain", "Prodrome of nausea, pallor, sweating; abdominal pain; migraine history"],
["Clues", "Diabetes with neuropathy, past surgery, opioids", "Cannabis use, hot-shower relief, anxiety, migraine in family"]])}
<p>Examine for dehydration, succussion splash, weight loss, signs of diabetes complications (neuropathy, retinopathy), and scars of past surgery.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gastric outlet or small bowel obstruction", "Visible peristalsis, distension, bilious vomiting; endoscopy and imaging (UEG: imaging rules out SBO)"],
["Peptic ulcer, gastric cancer", "Alarm features: bleeding, anaemia, weight loss, dysphagia → endoscopy"],
["Pregnancy, hyperemesis", "Always test in women of child-bearing age (Merck)"],
["Diabetic ketoacidosis, uraemia, hypercalcaemia, Addison's", "Blood glucose, ketones, creatinine, calcium"],
["Raised intracranial pressure", "Headache, vomiting without nausea, papilloedema"],
["Eating disorder, rumination", "Weight loss — UEG says rule out an eating disorder"],
["Drugs", "Opioids, GLP-1 agonists, anticholinergics"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Step", "Test", "Why"], [
["1", "Blood: FBC, electrolytes, glucose/HbA1c, creatinine, calcium, TSH; pregnancy test", "Causes and consequences"],
["2", "Upper GI endoscopy", "Mandatory to exclude obstruction or ulcer (UEG)"],
["3", "Plain X-ray / CT if obstruction possible", "Exclude small bowel obstruction"],
["4", "Gastric emptying test: scintigraphy (4-hour solid meal) or breath test", "Abnormal test is mandatory for gastroparesis (UEG)"],
["CVS", "Same work-up in first presentation; ECG before amitriptyline", "Exclude other causes; QT"]])}
<p>Stop opioids and prokinetics before the emptying test where possible, and check glucose on the day — high glucose slows emptying.</p>
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Choose the pattern and tick what applies. The tool gives a stepwise plan from the UEG and ANMS guidance.</p>
<div class="calc" data-calc="vomitplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Gastroparesis</h4>
<ol>
<li><b>Diet</b> (UEG: dietary adjustment useful): small frequent meals; a <b>small-particle (soft, well-cooked, minced) diet</b> reduced symptoms in diabetic gastroparesis in an RCT; low fat and low fibre; liquids if solids fail.${r(1)}</li>
<li><b>Diabetes</b>: improve glucose control; review insulin timing (food arrives late).</li>
<li><b>Stop</b> opioids, cannabis and other drugs that slow the stomach where possible.</li>
<li><b>Prokinetic</b>: metoclopramide (D2 antagonist) — lowest effective dose, review before 12 weeks. Domperidone is an option abroad (ECG for QTc). Erythromycin acts on motilin receptors but loses effect with time.</li>
<li><b>Antiemetic</b> for symptoms (e.g. ondansetron).</li>
<li><b>Nutrition</b>: dietitian; enteral (jejunal) or parenteral nutrition if severe weight loss or intractable vomiting (UEG).</li>
<li>Specialist options: pyloric treatments, gastric electrical stimulation — limited evidence.</li>
</ol>
<h4>Cyclic vomiting (ANMS 2019)</h4>
<ol>
<li><b>Severity</b>: moderate–severe if ≥ 4 attacks a year, attacks > 2 days, ED visits or admissions, or major disruption of life.${r(2)}</li>
<li><b>Prophylaxis</b> for moderate–severe: amitriptyline first-line; topiramate or aprepitant second-line.</li>
<li><b>Abortive</b> at the first warning: ondansetron; sumatriptan (nasal or injection) where available.</li>
<li><b>Attack in hospital</b>: IV saline bolus if dehydrated, then dextrose-saline at 100–150% maintenance; ondansetron 8 mg IV; consider metoclopramide 10 mg IV; lorazepam 1–2 mg IV for sedation; dark quiet room.</li>
<li>Treat linked conditions: anxiety, depression, migraine, sleep; stop cannabis.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose / use (source)", "Notes"], [
[dr("metoclopramide"), "10 mg IV in a CVS attack (ANMS); oral 10 mg tablets on NEML", "Black box: > 12 weeks risks tardive dyskinesia (UEG); acute dystonia in young people"],
[dr("ondansetron"), "8 mg IV, may repeat every 4–6 h (ANMS); abortive at attack onset", "QT prolongation; constipation"],
[dr("amitriptyline"), "Titrate in 10–25 mg steps; mean effective dose 75–100 mg daily or 1–1.5 mg/kg (ANMS)", "ECG at baseline and during titration; sedation, dry mouth, constipation"],
[dr("erythromycin"), "Prokinetic (motilin agonist) — dose: specialist", "Tachyphylaxis and antibiotic resistance (UEG); QT; drug interactions"],
["Domperidone (not NEML)", "Peripheral D2 antagonist", "QTc prolongation restricts use (UEG)"],
["Topiramate (not NEML)", "25 mg daily, increase 25 mg each week to 100 mg daily (ANMS)", "CVS second-line prophylaxis; cognitive slowing, kidney stones, teratogen"],
["Lorazepam", "1–2 mg IV in a CVS attack (ANMS)", "Sedation during attack"]])}
<p>Erythromycin prokinetic dose was not given in the sources read — use the drug card and specialist advice.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "CVS mean onset 5 years and often remits by adulthood (Merck); many have migraine later. Fluids: 0.9% saline 20 mL/kg if dehydrated (Merck)."],
["Diabetes", "Gastroparesis makes glucose unpredictable — hypoglycaemia after insulin before a meal that has not yet emptied"],
["Pregnancy", "Exclude hyperemesis; avoid topiramate"],
["Older adults", "Higher tardive dyskinesia risk with metoclopramide; check drugs"],
["Cannabis users", "Hot-shower relief is a strong clue; only stopping cures it"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Type 1 diabetic with vomiting and swinging glucose", "Check ketones (DKA first); then gastroparesis work-up; adjust insulin timing; small-particle diet"],
["Young man with monthly vomiting attacks, relieved by hot showers", "Ask about cannabis; explain cannabinoid hyperemesis; stopping is the cure"],
["Child with fourth admission this year for vomiting attacks", "Moderate–severe CVS: amitriptyline prophylaxis with ECG; rescue plan with ondansetron"],
["On metoclopramide for 6 months, new lip-smacking", "Tardive dyskinesia — stop metoclopramide, neurology"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Dehydration, low potassium, metabolic alkalosis, acute kidney injury</li><li>Malnutrition and weight loss</li><li>Mallory–Weiss tear, oesophagitis</li><li>Bezoars (gastroparesis)</li><li>Unstable glucose in diabetes</li><li>Tardive dyskinesia from long metoclopramide use</li><li>Anxiety, depression, lost schooling or work</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Gastroparesis: review weight, glucose and symptoms every few weeks at first; reconsider metoclopramide by 12 weeks. CVS: diary of attacks; amitriptyline review with ECG during titration; continue prophylaxis for months once attacks stop, then taper with the patient.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Gastric emptying scintigraphy", src: "images/gastric-emptying.jpg", mod: "Nuclear medicine", ctx: "Radiolabelled meal imaged over time", loc: "Stomach", find: "Activity in the stomach is measured at time points after the meal", interp: "Retention above the laboratory's normal range at 4 hours means delayed emptying", by: "KieranMaher at English Wikibooks", page: "https://commons.wikimedia.org/wiki/File:GastricEmptying.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic or recurrent vomiting", [F.s("Exclude pregnancy, drugs, DKA, uraemia; FBC, electrolytes"), F.a, F.e("Upper GI endoscopy ± imaging (obstruction, ulcer, cancer)"), F.a, F.d("Pattern?"), F.a, F.b([["Daily, after meals", F.e("Gastric emptying test → gastroparesis: diet, glucose, stop opioids, metoclopramide")], ["Attacks, well between", F.e("CVS (ask cannabis): amitriptyline if moderate–severe; ondansetron abortive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing gastroparesis without endoscopy", "Missed obstruction or cancer", "Endoscopy is mandatory (UEG)"],
["Metoclopramide for years", "Tardive dyskinesia can be permanent", "Review by 12 weeks"],
["Not asking about cannabis", "Repeated admissions", "Ask every patient with cyclic vomiting"],
["Amitriptyline without ECG", "Arrhythmia", "ECG at baseline and during titration (ANMS)"],
["Missing an eating disorder", "Wrong treatment", "Screen when weight loss (UEG)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two tests needed to diagnose gastroparesis?", "Upper GI endoscopy (no obstruction) and an abnormal gastric emptying test.")}
${qa("Intern/MO", "Clue to cannabinoid hyperemesis?", "Vomiting attacks relieved by hot showers or baths in a chronic cannabis user.")}
${qa("Intern/MO", "Main risk of long-term metoclopramide?", "Tardive dyskinesia — black box beyond 12 weeks.")}
${qa("Specialist", "First-line prophylaxis for moderate–severe adult CVS?", "Amitriptyline, titrated in 10–25 mg steps to about 75–100 mg/day, with ECG monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Schol J, Wauters L, Dickman R, et al. United European Gastroenterology (UEG) and European Society for Neurogastroenterology and Motility (ESNM) consensus on gastroparesis. United European Gastroenterol J 2021;9(3):287–306. <a href="https://doi.org/10.1002/ueg2.12060" target="_blank" rel="noopener">doi:10.1002/ueg2.12060</a></li>
<li id="ref-2">Venkatesan T, Levinthal DJ, Tarbell SE, et al. Guidelines on management of cyclic vomiting syndrome in adults by the American Neurogastroenterology and Motility Society and the Cyclic Vomiting Syndrome Association. Neurogastroenterol Motil 2019;31(S2):e13604. <a href="https://doi.org/10.1111/nmo.13604" target="_blank" rel="noopener">doi:10.1111/nmo.13604</a></li>
<li id="ref-3">Nausea and vomiting. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/nausea-and-vomiting" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["UEG/ESNM 2021", "<span class='pass'>Read directly</span>", "Full text (PMC8259275): endorsed statements, drugs"],
["ANMS 2019", "<span class='pass'>Read directly</span>", "Full text (PMC6899751): severity, prophylaxis doses, ED protocol"],
["Merck 2026", "<span class='pass'>Read directly</span>", "CVS, cannabinoid hyperemesis, chronic nausea and vomiting"],
["Metoclopramide 10 mg IV, ondansetron 8 mg IV", "<span class='unv'>Not read</span>", "Single source (ANMS ED protocol); NEML confirms only availability"],
["Paediatric fluid 20 mL/kg", "<span class='unv'>Not read</span>", "Single source (Merck)"],
["Amitriptyline, topiramate doses", "<span class='unv'>Not read</span>", "Single source (ANMS) only"],
["Erythromycin prokinetic dose", "<span class='unv'>Not read</span>", "Deliberately not given"],
["Dietary details beyond small-particle diet", "<span class='unv'>Not read</span>", "Low fat/low fibre are common practice, not graded in UEG text read"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "vomitplan"]], "qc")}` }
]
});
