/* Aluminium and zinc phosphide poisoning ("rice tablet", Celphos, wheat pill) — batch N-463, 1 Jan 2027.
   Sources read in full this session: Turk J Emerg Med 2025 review (PMC12309822); Indian J Crit Care Med 2016 Marashi/Hashemi-Domeneh
   evidence-based review (PMC5225774); Medicine 2024 insulin systematic review (PMC11495704); Indian Heart J 2016 ECMO study
   (PMC4912476); Indian J Crit Care Med 2014 children (PMC3912666); J Toxicol 2026 predictors (PMC13598442); Toxics 2023 zinc
   phosphide A to Z (PMC10386637); Ther Clin Risk Manag 2017 Thai zinc phosphide cohort (PMC5360397); BMC Pharmacol Toxicol 2023
   N-acetylcysteine meta-analysis (PMC10625249); Dialogues Health 2025 India mortality meta-analysis (PMC12550317); CDC MMWR 2012
   veterinary phosphine exposures. Abstracts read: Proudfoot 2009; Mehrpour 2012; Hafez 2024 oil lavage meta-analysis; Adel 2023
   insulin RCT; Bhatia 2026 lipid emulsion RCT and its 2026 correction; Kumar 2025 real-world ECMO; Sudakin 2005 occupational.
   Bhutan: STG 2024 section 1.4.16 Rodenticides and NEML 2025 read directly. */
registerPage({
id: "aluminium-phosphide-poisoning",
title: "Aluminium and zinc phosphide poisoning",
subtitle: "The grain fumigant tablet that kills about half the people who swallow it: shock, acidosis and no antidote",
age: "Adults and children", specs: ["emerg", "medicine", "picu", "psych"],
keywords: ["aluminium phosphide", "aluminum phosphide", "AlP", "Celphos", "celphos", "rice tablet", "wheat pill", "grain tablet", "phosphine", "PH3", "zinc phosphide", "rodenticide", "rat poison", "fumigant", "quickphos", "refractory shock", "metabolic acidosis", "self-poisoning", "suicide by pesticide", "ECMO", "insulin euglycaemia"],
related: ["pesticide-poisoning","poisoning-adult","poisoning-child","cardiogenic-shock","metabolic-acidosis","arrhythmia-adult","suicide-self-harm"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A phosphide tablet is not an ordinary poison. Swallowed, it meets stomach acid and turns into <b>phosphine gas</b>, which poisons the mitochondria of every organ at once. There is <b>no antidote</b>. Pooled mortality across 42 Indian studies from 1982 to 2025 was <b>54%</b>.${r(15)} The work of the first hour decides almost everything: stop more gas forming, fill and support the circulation, and protect yourself and your staff from the gas coming out of the patient.</p>
<div class="glance">
<div><h4>What it is</h4><p>A 3 g tablet, about 56% aluminium phosphide, which releases roughly <b>1 g of phosphine</b> on contact with moisture.${r(3)} Zinc phosphide is the grey rat-poison powder.</p></div>
<div><h4>Lethal amount</h4><p>Adults: <b>150–500 mg</b> of aluminium phosphide is quoted as the lethal dose, with 70–100% mortality; 500 mg or more, 30–100%.${r(3)} Zinc phosphide is less deadly.${r(19)}</p></div>
<div><h4>First sign</h4><p>Vomiting, epigastric pain and restlessness within minutes, then <b>shock that does not respond to fluids</b> and severe metabolic acidosis within hours.${r(2)}${r(5)}</p></div>
<div><h4>Do not</h4><p>Do <b>not</b> lavage with water, and do not stand over an open bowl of vomit in a closed room.${r(5)}${r(16)}</p></div>
<div><h4>Do</h4><p>Oil down the tube (paraffin or coconut oil), fluids, vasoactive support, ECG and blood gas, ICU.${r(8)}${r(3)}</p></div>
<div><h4>Adjuncts with trial evidence</h4><p>Paraffin-oil lavage, high-dose insulin with glucose, N-acetylcysteine, and (in one pilot trial) lipid emulsion.${r(8)}${r(6)}${r(9)}${r(13)}</p></div>
<div><h4>Prognosis signals</h4><p>Bicarbonate below about <b>16.75 mmol/L</b> and base excess below <b>−9</b> separated those who died from those who lived.${r(14)}</p></div>
<div><h4>Staff safety</h4><p>Phosphine comes off vomit and gastric washings. Ventilate the room; ordinary surgical masks do not protect.${r(3)}${r(16)}</p></div>
</div>
${box("red", "The first ten minutes", `<ol><li>Move the patient to a <b>well-ventilated</b> area or a room with an open window and a fan pulling air away. Phosphine is heavier than air, so stay upwind and above the patient when they vomit.${r(16)}</li>
<li>Gloves and a gown for everyone; a full-face mask with the right canister if you have one. Bag the clothes.${r(3)}${r(19)}</li>
<li>Two large cannulae; ${dr("ringer_lactate", "Ringer's lactate")} or 0.9% saline; continuous ECG, blood pressure every 5 minutes, blood gas, glucose, potassium.</li>
<li>Pass a nasogastric tube and give <b>oil, not water</b> (see Management).</li>
<li>Telephone the referral hospital now: the patients who live are those who reach intensive care early.${r(11)}${r(12)}</li></ol>`)}
${box("bt", "Bhutan note", `<p>The STG 2024 covers rodenticides in one short section (1.4.16): it names anticoagulants, zinc phosphide and aluminium, lists bleeding, nausea and vomiting, chest tightness, breathlessness and tachycardia, and advises supportive care, PT/INR, fresh frozen plasma if the INR is raised with bleeding, and referral when the centre has no PT/INR or FFP.${r(1)} That section is written around the anticoagulant rat poisons. <b>A phosphide patient is a different emergency</b>: the danger is shock and acidosis in the first day, not bleeding, and FFP does nothing for it.</p>
<p>Everything that has trial evidence behind it is on the NEML 2025: ${dr("magnesium_sulfate", "magnesium sulphate")} 50% injection, ${dr("insulin_soluble", "soluble insulin")} 40 IU/mL, ${dr("dextrose", "dextrose")}, ${dr("acetylcysteine", "acetylcysteine")} injection, ${dr("lipid_emulsion", "20% lipid emulsion")}, ${dr("sodium_bicarbonate", "sodium bicarbonate")} 7.5% injection, ${dr("noradrenaline")}, ${dr("dobutamine")} and ${dr("dopamine")}.${r(17)} Cooking oil for the lavage comes from the kitchen. ECMO is not available in Bhutan; for a patient in refractory shock, honest communication with the family matters more than another drug ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<h3>The products</h3>
${tbl(["Product", "Looks like", "Local names", "Use", "Danger"], [
["<b>Aluminium phosphide</b>", "Dark grey tablet, usually 3 g, in a foil tube or plastic matrix with ammonium carbonate to stop it catching fire", "Celphos, Quickphos, 'rice tablet', 'wheat pill', 'grain tablet'", "Fumigating stored grain; sometimes rodent burrows", "<b>Highest</b>: one tablet can kill an adult" + r(3)],
["<b>Zinc phosphide</b>", "Grey-black crystalline powder or bait pellets, often 20–25% in a bait", "Rat poison, grain bait", "Household and farm rodent control", "Lower but real: slower progression, lower death rate" + r(3) + r(19)],
["Magnesium phosphide", "Plates or pellets", "Fumigant", "Container and grain fumigation", "Same gas, same problems"]])}
<p>All three work through the same final pathway. When the salt meets water, sweat, or stomach acid it hydrolyses and gives off <b>phosphine (PH₃)</b>. Pure phosphine is odourless; the commercial product smells of garlic or rotting fish, but the odour threshold of about 0.15 ppm is not a reliable warning of dangerous concentrations.${r(3)}</p>
<h3>How much matters</h3>
<ul><li>A 3 g tablet containing 56% aluminium phosphide liberates about <b>1 g of phosphine</b>.${r(3)}</li>
<li>Reported lethal dose: <b>150–500 mg</b> of aluminium phosphide, mortality 70–100%; 500 mg or more, mortality 30–100%.${r(3)} Survival has still been described after very large ingestions, so never treat anyone as hopeless on the history alone.${r(3)}</li>
<li>Zinc phosphide: less toxic weight for weight, and the reported case fatality is far lower (7% in 455 Thai patients), but it kills by the same gas.${r(18)}</li>
<li><b>An old or exposed tablet is much less dangerous.</b> A tablet left open to air has already given off its gas; blood phosphine concentrations are lower in these patients.${r(5)}${r(3)} This is why the ingested number of tablets predicts outcome poorly in some series.${r(14)}</li></ul>
<h3>Who is poisoned</h3>
<ul><li><b>Deliberate self-poisoning in young adults</b> is the commonest picture across South Asia, Iran and Egypt. In the Egyptian cohort the mean age was 22.7 years and 69% were women.${r(14)}</li>
<li><b>Children</b>: usually accidental, and in one northern Indian series <b>homicidal in 77%</b> — the tablet was given to the whole family, with parents poisoned in 60% and siblings in 47% of cases.${r(12)} If a child arrives with phosphide poisoning, ask where the rest of the family is.</li>
<li><b>Occupational and bystander</b>: fumigation of grain stores, ships and containers; people sleeping near a treated room. Applicators and neighbours have both been poisoned by the gas.${r(20)} Deaths have followed illegal indoor use against bed bugs.${r(3)}</li></ul>
<h3>Scale</h3>
<p>About 15,000 poisonings a year are attributed to aluminium phosphide in India, with a mortality around 67% in that estimate;${r(3)} a 2025 meta-analysis of 42 Indian studies covering 3,449 patients found a pooled mortality of <b>54%</b> and hypotension in <b>78%</b>.${r(15)} Where sale is restricted, poisoning is rare. Bhutan has no published national figure ${LB.loc()}.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From tablet to cardiovascular collapse", [
F.s("Phosphide salt meets water or gastric acid"), F.a,
F.e("Phosphine gas released in the stomach — and into the room"), F.a,
F.s("Absorbed across mucosa within minutes; distributed to heart, lung, liver, kidney, adrenal"), F.a,
F.b([["Mitochondria", F.s("Cytochrome c oxidase inhibited and mitochondrial membrane potential lost; oxidative phosphorylation falls by up to about 70%")], ["Free radicals", F.s("Reactive oxygen species, lipid peroxidation, protein denaturation, glutathione consumed")], ["Vessels and cells", F.s("Loss of vascular wall integrity with fluid leaking out of the circulation; direct injury to myocytes; corrosive injury to gut mucosa")]]), F.a,
F.d("Myocardial depression + relative hypovolaemia + tissue hypoperfusion"), F.a,
F.e("Refractory hypotension and lactic acidosis — 'metabolic starvation'"), F.a,
F.b([["First 24 hours", F.e("Arrhythmia and circulatory collapse: most deaths")], ["After 24 hours", F.e("Acidosis, ARDS, liver and kidney failure")]]), F.a,
F.ok("Survivors: the heart usually recovers completely. Ejection fraction was normal again at six months in ECMO and conventional survivors alike" + r(10))])}
<h3>Two competing explanations, and why it matters at the bedside</h3>
<p>The textbook mechanism is inhibition of cytochrome c oxidase. In human studies the fall in enzyme activity was about 45% and did not differ between those who died and those who lived — a similar fall is seen in haemorrhagic and septic shock — so some authors argue that enzyme inhibition is not the whole story and that <b>loss of vascular wall integrity with massive fluid leak</b> is the driving problem.${r(5)} The practical consequences of that second view are:</p>
<ul><li>Pouring in crystalloid does not hold the blood pressure up; it leaks into the chest, abdomen and lungs. Give fluid with a clear end-point and watch for overload.${r(5)}${r(19)}</li>
<li>Bicarbonate treats a number, not the problem: the acidosis is mostly tissue hypoperfusion, and bicarbonate can worsen intracellular acidosis. Reserve it for a pH below about 7.${r(5)}</li>
<li>Vasopressors alone give poor results; the trials that improved survival worked on the failing cell's metabolism (insulin with glucose) or kept gas from forming (oil).${r(6)}${r(8)}</li></ul>
<h3>Time course</h3>
${tbl(["Time", "What happens", "What to do"], [
["0–15 minutes", "Vomiting, epigastric burning, garlic smell on the breath, restlessness", "Oil by tube, IV access, monitor"],
["1–6 hours", "Tachycardia, falling blood pressure, acidosis, ECG changes", "Fluids with an end-point, vasoactive support, insulin–glucose, ICU"],
["6–24 hours", "<b>Refractory shock, arrhythmia — most deaths occur here</b>", "Maximal support; ECMO only where it exists"],
["24–72 hours", "ARDS, acute kidney injury, liver injury (transaminases rise at 48–72 h), pulmonary oedema", "Organ support; do not relax the monitoring"],
["Days 10–25", "In survivors the ECG returns to normal", "Echocardiogram before discharge; mental health review" + r(3)]])}
<h3>Zinc phosphide is not the same disease</h3>
<p>It produces the same gas but more slowly and usually in a smaller amount. In a Thai series of 455 patients, most had nothing worse than nausea and vomiting and the mortality was <b>7%</b>; of those who died, three-quarters developed systemic symptoms within 24 hours, and all who developed them died within 48 hours of their onset. Hypoglycaemia, acidosis, hypernatraemia, hyperkalaemia and acute kidney injury marked the severe cases. The authors advise observing every patient in hospital for <b>two days</b>.${r(18)} Acute liver failure has been reported after zinc phosphide in India, which is uncommon with aluminium phosphide.${r(18)}</p>
` },

{ id: "conflicts", title: "Where guidance and evidence disagree", html: `
<p>There is no international guideline for this poisoning, and practice varies widely even between poison centres in the same country.${r(3)} These are the live disagreements, with what the evidence actually shows.</p>
${tbl(["Question", "One view", "The other view", "What this guide advises"], [
["<b>Gastric lavage with what?</b>", "Classical Indian and Iranian practice: potassium permanganate 1:10,000, which is said to oxidise phosphine to phosphate; plus sodium bicarbonate and charcoal" + r(4), "Water-soluble fluids make <b>more</b> gas, permanganate is a strong oxidant that has caused haemolysis and methaemoglobinaemia, and charcoal cannot adsorb a molecule this small" + r(5), "<b>Oil, not water.</b> Paraffin (liquid) oil or coconut oil through the tube. This is the only decontamination with randomised evidence of benefit " + r(8)],
["<b>Does oil really help?</b>", "Small single-centre trials", "Meta-analysis of 7 randomised trials: paraffin oil lowered mortality (RR 0.59, 95% CI 0.45–0.76), intubation (RR 0.59, 95% CI 0.46–0.76) and vasopressor need (RR 0.71, 95% CI 0.56–0.91), and lengthened survival time; coconut oil lowered intubation (RR 0.78, 95% CI 0.62–0.99) and lengthened survival" + r(8), "Give it, early, to anyone who has swallowed a phosphide and has a protected airway"],
["<b>Sodium bicarbonate</b>", "Correct the acidosis aggressively, guided by base excess", "Full correction did not change outcome, and bicarbonate worsens intracellular acidosis; the acidosis reflects hypoperfusion" + r(5), "Use it only for a pH below about 7, while working on perfusion " + LB.exp()],
["<b>Magnesium sulphate</b>", "Chugh's work suggested higher survival and it terminates arrhythmias in case reports; in 30 poisoned children its use was associated with survival (odds ratio 0.11, 95% CI 0.02–0.66)" + r(12), "Siwach found no hypomagnesaemia and no benefit; the paediatric finding comes from a small retrospective chart review" + r(5) + r(12), "Reasonable, cheap and on the NEML: give it, correct measured magnesium and potassium, but do not expect it to rescue a shocked patient"],
["<b>High-dose insulin with glucose</b>", "Once only case reports", "A randomised trial of 108 patients: mortality 64.8% with insulin versus 96.3% with standard care; less intubation (61.1% versus 81.5%); a systematic review of four studies found a consistent survival signal" + r(6) + r(7), "<b>Use it in a monitored bed</b> where glucose and potassium can be checked hourly"],
["<b>Lipid emulsion</b>", "Case reports only", "A 2026 open-label pilot randomised trial in 98 adults: mortality 22.9% versus 62.0%, corrected relative risk 0.37 (95% CI 0.21–0.65)" + r(13), "A single unblinded pilot trial. Reasonable as an adjunct in a severe case; not a reason to delay anything else " + LB.exp()],
["<b>N-acetylcysteine</b>", "Antioxidant rationale", "Meta-analysis of 4 randomised trials (177 patients): mortality risk ratio 0.50 (95% CI 0.32–0.77); less ventilation but not significantly" + r(9), "Reasonable adjunct; small trials, wide confidence intervals"],
["<b>Vasopressors</b>", "Standard of care; noradrenaline used by 91% of Egyptian physicians" + r(3), "Animal data do not support them and a vasopressor-only strategy had very poor results in the insulin trial" + r(6), "Use them — but as a bridge, alongside the metabolic treatments, not as the whole plan"],
["<b>ECMO</b>", "Expensive and unavailable in most of the world", "In high-risk patients (ejection fraction ≤35% with pH ≤7.0 or systolic pressure under 80), in-hospital mortality was 33.3% with ECMO versus 86.7% without" + r(10) + "; a 2025 real-world series of 78 patients had 67.9% survival" + r(11), "Refer early where it exists. It is the single intervention with the largest effect, because the heart failure is reversible"],
["<b>Bhutan STG 1.4.16</b>", "Supportive care, PT/INR, FFP if bleeding, refer" + r(1), "That advice fits anticoagulant rodenticides", "For a phosphide: shock and acidosis care, oil lavage, ICU, early referral. INR and FFP are not the issue " + LB.loc()]])}
${box("amber", "Where this page differs from the pesticide poisoning chapter", `<p>The <a href="#/d/pesticide-poisoning">pesticide and rat-poison chapter</a> (Dec 2026) says that intralipid and high-dose insulin in phosphide poisoning are "reported only in case reports". That was true when it was written. Randomised trials of insulin–euglycaemia (2023) and of lipid emulsion (2026), and meta-analyses of oil lavage and N-acetylcysteine, have been published since.${r(6)}${r(13)}${r(8)}${r(9)} Everything else in that chapter — no antidote, staff protection, fluids, vasopressors, bicarbonate for severe acidosis, magnesium, ICU — still stands.</p>`)}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Ask</h3>
<ul><li><b>What did the tablet look like, and where did it come from?</b> A foil tube of dark grey tablets from a grain store is aluminium phosphide. Grey powder bait is zinc phosphide.</li>
<li><b>Was the tablet fresh or an old opened packet?</b> An exposed tablet has already lost its gas.${r(5)}</li>
<li>How many, how long ago, with alcohol? Did they vomit afterwards? (Vomiting early may help.)${r(3)}</li>
<li>Who else is in the house, and is anyone else unwell? Children are often poisoned with the rest of the family.${r(12)}</li></ul>
<h3>Find</h3>
${tbl(["System", "Features", "Note"], [
["General", "Garlic or rotting-fish smell on the breath and in the vomit; restlessness and a feeling of doom", "The smell is a clue, not a measure of dose" + r(3)],
["<b>Gut</b>", "Vomiting, retrosternal and epigastric pain within minutes; haematemesis; corrosive lesions of oesophagus and stomach on endoscopy, with late strictures in survivors", "Swallowing problems weeks later belong to this poison" + r(3)],
["<b>Circulation</b>", "Tachycardia, then hypotension unresponsive to fluid; cold, mottled, poorly perfused skin; pulmonary oedema", "Hypotension was present in 78% of Indian cases" + r(15)],
["Breathing", "Tachypnoea (compensating for acidosis), then ARDS and pulmonary oedema; may appear up to 72 hours after inhalation exposure", "Do not be reassured by an early normal chest X-ray" + r(3)],
["Brain", "Agitation, confusion, drowsiness, seizures, coma", "Usually a consequence of shock and acidosis"],
["Metabolic", "Severe metabolic acidosis, often with respiratory alkalosis; hyper- or hypoglycaemia; low potassium, magnesium or calcium", "Hypoglycaemia can be persistent, especially with zinc phosphide" + r(18)],
["Blood", "Methaemoglobinaemia; intravascular haemolysis, particularly with G6PD deficiency or after permanganate lavage", "Cyanosis that does not improve with oxygen: measure methaemoglobin" + r(5) + r(19)],
["Kidney and liver", "Acute kidney injury; transaminases rise at 48–72 hours; adrenal haemorrhage and low cortisol have been described", "Liver injury is usually mild in aluminium phosphide; acute liver failure is described with zinc phosphide" + r(3) + r(18)]])}
${box("red", "Signs that the next hours will be bad", `<ul><li>Systolic pressure below 90 mmHg despite fluid, or a shock index (heart rate divided by systolic pressure) above about <b>1.14</b>${r(3)}</li>
<li>Bicarbonate below about <b>16.75 mmol/L</b>, base excess below <b>−9.15 mmol/L</b>, or pH below <b>7.34</b>${r(14)}</li>
<li>Any abnormal ECG — ischaemic ST and T changes, heart block, wide QRS or ventricular arrhythmia. Only 19% of poisoned patients had a normal trace, and abnormal traces were far commoner in those who died${r(14)}</li>
<li>Low Glasgow coma score, no vomiting after the ingestion, need for ventilation, or a fresh (unexposed) tablet${r(3)}</li></ul>`)}
<h3>The typical patient</h3>
<p>A 19-year-old man is brought in two hours after swallowing one tablet from his father's grain store after a family quarrel. He has vomited three times, smells of garlic, is restless and says he feels he is going to die. Pulse 126, blood pressure 86/50, respiratory rate 30, oxygen saturation 96%. The chest is clear. Blood gas: pH 7.19, bicarbonate 11, base excess −14, lactate 6.5. The ECG shows ST depression in the lateral leads. He looks, at first glance, better than his numbers. <b>This is a critically poisoned patient</b>, and the next six hours will decide whether he lives.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
<p>Most cases are obvious from the history. The trap is the patient brought in collapsed with no story, or the fumigation worker who is simply "unwell".</p>
${tbl(["Diagnosis", "Points towards it", "Points away", "Test"], [
["<b>Other pesticide poisoning</b>", "Container, smell of solvent", "Phosphide has no cholinergic signs", "See <a href=\"#/d/pesticide-poisoning\">pesticide poisoning</a>; cholinesterase"],
["Organophosphate poisoning", "Wet patient, pinpoint pupils, slow pulse, fasciculations", "Phosphide patients are dry and tachycardic", "Trial of atropine improves cholinergic poisoning"],
["<b>Acute coronary syndrome or myocarditis</b>", "ST elevation, raised troponin, young person with cardiogenic shock", "History of swallowing a tablet; profound early acidosis", "ECG and echocardiogram; ask again about tablets"],
["Septic shock", "Fever, source of infection", "Explosive onset minutes after an ingestion", "Lactate, cultures — and treat both if unsure"],
["Diabetic ketoacidosis or other high-anion-gap acidosis", "Glucose, ketones, thirst", "Garlic smell, vomiting in minutes", "See <a href=\"#/d/metabolic-acidosis\">metabolic acidosis</a> and <a href=\"#/d/blood-gas-interpretation\">blood gas interpretation</a>"],
["Toxic alcohol poisoning", "Large osmolar gap, visual symptoms", "—", "See <a href=\"#/d/toxic-alcohol-poisoning\">toxic alcohol poisoning</a>"],
["Cyanide poisoning", "Sudden collapse, lactate very high, fire or industrial source", "Garlic smell and tablet", "See <a href=\"#/d/cyanide-poisoning\">cyanide poisoning</a>"],
["<b>Methaemoglobinaemia from another cause</b>", "Cyanosis with normal oxygen tension", "—", "See <a href=\"#/d/methaemoglobinaemia\">methaemoglobinaemia</a>"],
["Zinc phosphide rather than aluminium phosphide", "Grey powder rat poison; slower course; hypoglycaemia; later liver injury", "—", "Same management, better prognosis" + r(18)]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "What to expect", "Priority"], [
["<b>Arterial or venous blood gas with lactate</b>", "The single most useful prognostic test", "Metabolic acidosis; bicarbonate under 16.75 and base excess under −9.15 predicted death (areas under the curve 0.89 and 0.86)" + r(14), "Essential, repeat 2–4 hourly"],
["<b>12-lead ECG, then continuous monitoring</b>", "Arrhythmia is the commonest cause of early death", "Sinus tachycardia, ST and T changes, right bundle branch block, complete block, wide QRS, ventricular tachycardia or fibrillation. Normal in only 19% of cases" + r(14), "Essential"],
["Glucose (bedside, hourly if on insulin)", "Both hyperglycaemia and hypoglycaemia occur and both are dangerous", "Hyperglycaemia predicts a poor outcome" + r(3), "Essential"],
["Potassium, magnesium, calcium, sodium", "Arrhythmia risk; guides replacement", "Any direction", "Essential"],
["Urea, creatinine, liver enzymes", "Kidney and liver injury", "Transaminases rise at 48–72 hours" + r(3), "Essential"],
["Full blood count", "Leucocytosis; anaemia from haemolysis", "—", "Essential"],
["Methaemoglobin / co-oximetry", "Cyanosis not corrected by oxygen", "Raised methaemoglobin is linked to mortality" + r(5), "If cyanosed"],
["Echocardiogram", "Measures the thing that kills: left ventricular function", "Ejection fraction ≤35% marks the high-risk group" + r(10), "As soon as available"],
["Chest X-ray", "Pulmonary oedema, ARDS, aspiration", "May be normal early" + r(18), "Early and repeat"],
["Silver nitrate paper test on gastric aspirate or breath", "Confirms phosphine", "Paper blackens. Rarely available and never delays treatment" + r(3), "Where available"],
["Blood phosphine concentration, gas chromatography", "Research and forensic", "Higher concentrations predict death" + r(3), "Not clinically available"],
["Troponin", "Tempting, but", "A single early troponin did <b>not</b> separate survivors from non-survivors; do not use it to reassure yourself" + r(14), "Low value"]])}
<p><b>There is no bedside test that rules this poisoning out.</b> Diagnosis rests on the history, the smell, and a sick patient with an unexplained metabolic acidosis.${r(3)}</p>
` },

{ id: "staging", title: "Risk assessment tool", html: `
<p>Enter what you have. The tool converts the numbers into the risk groups used in the published cohorts and prints the weight-based doses for the treatments that have trial evidence, so you do not have to calculate them during a resuscitation.${r(14)}${r(10)}${r(6)}${r(12)}</p>
<div class="calc" data-calc="alpsev"></div>
${box("amber", "Read the output as a prompt, not a prophecy", `<p>These cut-offs come from single-centre cohorts of a few dozen to a few hundred patients, mostly from Egypt, Iran and India. A "low risk" printout in a patient who has swallowed a fresh tablet three hours ago means <b>watch closely in hospital</b>, not send home. Deterioration at 6 to 12 hours is typical.${r(18)}</p>`)}
` },

{ id: "manage", title: "Management", html: `
<h3>A. Protect the room and the staff first</h3>
<ul><li>Phosphine comes off the patient's vomit and gastric washings. In four veterinary hospitals in the United States, <b>eight staff</b> were poisoned by gas coming off dogs that had eaten zinc phosphide; two of the events happened after vomiting was induced in a poorly ventilated examination room, and one technician became unwell simply after sniffing the vomit. Symptoms — breathlessness, chest tightness, headache, dizziness, nausea — settled once the room was ventilated.${r(16)}</li>
<li>Open windows, use a fan or an extractor, or work in a side room with an extraction hood. Phosphine is <b>heavier than air</b>, so stay upwind and above the patient; evacuate the room if a large amount is brought up indoors.${r(16)}</li>
<li>Gloves, gown and eye protection for everyone handling the patient or the washings. An ordinary surgical mask does not protect against phosphine; a full-face mask with an appropriate canister, or air-supplied breathing apparatus, is what the occupational guidance requires at higher concentrations.${r(3)}${r(19)}</li>
<li>Seal the vomit and washings in a covered container, and bag the clothes.${r(3)}</li>
<li>Staff who become symptomatic: out into fresh air, and seek medical attention rather than carrying on.${r(16)}</li></ul>

<h3>B. Resuscitation</h3>
<ol><li><b>Airway and breathing.</b> Intubate early for coma, exhaustion, or a patient whose course is clearly going to be severe; do not wait for a respiratory arrest. Oxygen for hypoxia and early positive pressure ventilation help limit pulmonary oedema.${r(3)}</li>
<li><b>Fluids with an end-point.</b> Crystalloid boluses of 10–20 mL/kg while watching perfusion, lung sounds and (where available) bedside echocardiography. Massive unmonitored crystalloid leaks into the chest and abdomen without raising the pressure.${r(5)}${r(19)}</li>
<li><b>Vasoactive support.</b> ${dr("noradrenaline")} is the usual first choice, titrated to a mean arterial pressure of about 65 mmHg; ${dr("dobutamine")} may be added for a poorly contracting heart. ${dr("dopamine")} and high-dose adrenaline are more arrhythmogenic.${r(19)} Expect a poor response — that is the disease, not a dosing error.${r(6)}</li>
<li><b>Correct potassium, magnesium and calcium</b> as measured; they independently worsen myocardial function.${r(5)}${r(7)}</li></ol>

<h3>C. Decontamination — oil, not water</h3>
${box("red", "Never lavage a phosphide ingestion with water", `<p>Water and other water-soluble solutions liberate more phosphine from the tablet still sitting in the stomach.${r(5)}</p>`)}
${tbl(["What", "How", "Evidence"], [
["<b>Liquid paraffin</b> (the preferred agent)", "<b>200 mL</b> of paraffin, coconut or almond oil through a nasogastric tube, repeated every 2 hours until diarrhoea occurs — the protocol used in the Egyptian cohort", "Meta-analysis of 7 randomised trials: with paraffin oil, mortality RR 0.59 (0.45–0.76), intubation RR 0.59 (0.46–0.76), vasopressor need RR 0.71 (0.56–0.91) " + r(8) + r(14)],
["<b>Coconut oil</b> (if no paraffin)", "200 mL, often with 50 mL of sodium bicarbonate solution, through the tube", "Benefits for intubation and survival time in the same meta-analysis; widely used in Indian and Egyptian centres " + r(8) + r(19)],
["Potassium permanganate 1:10,000", "Traditional; oxidises phosphine to phosphate <i>in theory</i>", "Disputed chemistry, and it has caused haemolysis and methaemoglobinaemia. <b>This guide does not recommend it</b> " + r(5) + r(19)],
["Activated charcoal", "1 g/kg if the airway is protected and the patient presents within an hour", "Probably useless: the molecule is too small to be adsorbed. Harmless if the airway is safe " + r(5) + r(19)],
["Inducing vomiting", "—", "<b>Never.</b> It fills the room with gas and risks aspiration " + r(16)]])}

<h3>D. Treatments with randomised evidence</h3>
<p>Start these alongside resuscitation, not after it. None is an antidote.</p>
<ol>
<li><b>High-dose insulin with glucose (insulin–euglycaemia therapy).</b> The strongest single-drug evidence. In a randomised trial of 108 patients mortality was 64.8% with insulin versus 96.3% with standard care, with less need for intubation and far less vasopressor.${r(6)} Regimen used in the trials: <b>${dr("insulin_soluble", "soluble insulin")} 1 IU/kg intravenous bolus, then 0.2–0.5 IU/kg/hour</b>, increased (up to 3 IU/kg/hour, and higher in some protocols) while the systolic pressure stays under 90 mmHg, with ${dr("dextrose", "dextrose")} titrated to keep the glucose between about 5.5 and 14 mmol/L (100–250 mg/dL) — the published figure is a glucose supply of about 0.5 g/kg alongside the insulin bolus, then hourly glucose measurement and 4–6 hourly potassium.${r(6)}${r(7)}${r(19)} Do not start it where glucose cannot be measured hourly.</li>
<li><b>N-acetylcysteine.</b> Meta-analysis of 4 randomised trials: mortality risk ratio 0.50 (95% CI 0.32–0.77).${r(9)} Regimen reported in the positive trial: ${dr("acetylcysteine")} <b>150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours</b>.${r(19)}</li>
<li><b>Magnesium sulphate.</b> ${dr("magnesium_sulfate")}: adults, regimens in the literature include 1 g intravenously then 1 g/hour for 24 hours and 1 g 6-hourly thereafter, or 3 g over 3 hours then 6 g over 24 hours for 3–5 days.${r(19)} Children: <b>200 mg/kg over 0–2 hours, then 40 mg/kg/hour</b> — the regimen of the one paediatric series, which does not state how long the infusion was continued.${r(12)} Monitor the magnesium concentration, the tendon reflexes and the respiratory rate, and stop the infusion if reflexes are lost ${LB.exp()}. Evidence conflicts (see "Where guidance disagrees"), but it is cheap, available and plausible.</li>
<li><b>Lipid emulsion 20%.</b> One open-label pilot trial of 98 patients: mortality 22.9% versus 62.0%, corrected relative risk 0.37 (0.21–0.65), with bigger falls in lactate.${r(13)} Regimens: ${dr("lipid_emulsion")} 250 mL bolus then 250 mL over 20 minutes (that trial), or 1.5 mL/kg bolus then about 10 mL/hour with triglyceride monitoring.${r(13)}${r(19)}</li>
<li><b>Sodium bicarbonate</b> only for pH below about 7, and never instead of fixing perfusion.${r(5)}</li>
</ol>

<h3>E. When the heart fails anyway</h3>
<ul><li><b>Veno-arterial ECMO</b> is the only treatment that has turned around the high-risk group. Criteria used: ejection fraction ≤35% <b>and</b> pH ≤7.0 or systolic pressure under 80 mmHg despite conventional treatment; in-hospital mortality was 33.3% with ECMO versus 86.7% without.${r(10)} A 2025 series of 78 patients cannulated a median of 1 hour after arrival reported 67.9% survival, but complications in 81%.${r(11)} Survivors' hearts recovered completely by six months.${r(10)}</li>
<li>Intra-aortic balloon pump, digoxin and trimetazidine have supported individual patients.${r(4)}${r(19)}</li>
<li>Kidney replacement therapy for renal failure and fluid overload; it removes little phosphine.${r(3)}</li>
<li>Hydrocortisone only if adrenal insufficiency is documented — not routinely.${r(19)}</li>
<li><b>Methaemoglobinaemia</b> above about 20–30% with symptoms: methylene blue 1% solution 2 mg/kg intravenously over 5 minutes.${r(19)} See <a href="#/d/methaemoglobinaemia">methaemoglobinaemia</a>.</li></ul>

<h3>F. Working in Bhutan</h3>
${tbl(["Where you are", "What is realistic", "Do this"], [
["BHU or PHC", "No gas, no ICU, long road", "Oil by tube, IV fluids, oxygen, ECG if available, first dose of magnesium; ventilate the room; telephone ahead and send with a health worker and suction"],
["District hospital", "Blood gas sometimes, ECG, monitor, ventilator sometimes", "Full resuscitation, oil, insulin–glucose only if hourly glucose can be done, magnesium, acidosis care; refer early while the patient still has a pressure"],
["JDWNRH or regional referral hospital", "ICU, ventilation, dialysis, echocardiography", "Everything above plus echocardiography, intensive monitoring, lipid emulsion and N-acetylcysteine as adjuncts"],
["Any facility", "The gas is a hazard to you", "Ventilate the room, gloves and gowns, contain the vomit " + r(16)]])}
<h3>G. When treatment is not going to work</h3>
<p>A young person with a pH of 6.9, no response to vasopressors, an ejection fraction of 15% and no ECMO service will usually die, and they and their family deserve honesty, pain relief and company rather than a silent sequence of procedures. Say plainly what is happening, let the family in, and keep treating until it is clear the treatment is not working ${LB.exp()}.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Drug", "Adult dose", "Child dose", "Notes and source"], [
["<b>Liquid paraffin or coconut oil</b> (nasogastric)", "200 mL through the tube, repeated every 2 hours until diarrhoea", "No validated paediatric volume found " + LB.exp(), "The only decontamination with randomised benefit " + r(8) + r(14)],
[dr("magnesium_sulfate", "Magnesium sulphate"), "1 g IV, then 1 g/hour for 24 hours, then 1 g 6-hourly for about 5 days (one published regimen); alternatives 3 g over 3 h then 6 g/24 h", "<b>200 mg/kg over 0–2 hours, then 40 mg/kg/hour</b> (no duration given in the source; stop if reflexes are lost)", "NEML: 50% injection = 500 mg/mL. A 20 kg child needs 4 g (8 mL of 50%) over 2 hours, then 0.8 g (1.6 mL)/hour. Check magnesium, reflexes and breathing " + r(12) + r(19)],
[dr("insulin_soluble", "Soluble insulin") + " with " + dr("dextrose"), "<b>1 IU/kg IV bolus, then 0.2–0.5 IU/kg/hour</b>, escalating while systolic pressure is under 90 mmHg; dextrose titrated (about 0.5 g/kg with the bolus, then by hourly glucose) to keep glucose 5.5–14 mmol/L (100–250 mg/dL) and potassium 2.8–4.5 mmol/L", "No separate paediatric regimen published for this poisoning " + LB.exp(), "A 60 kg adult: 60 IU bolus, then 12–30 IU/hour, with about 30 g of glucose (60 mL of 50% dextrose) to start, then titrated through a large vein. Hourly glucose " + r(6) + r(7) + r(19)],
[dr("acetylcysteine", "N-acetylcysteine"), "150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours", "Same weight-based regimen " + LB.exp(), "A 60 kg adult: 9 g, then 3 g, then 6 g " + r(9) + r(19)],
[dr("lipid_emulsion", "Lipid emulsion 20%"), "250 mL bolus then 250 mL over 20 minutes (pilot trial); or 1.5 mL/kg then about 10 mL/hour", "No paediatric dose for this indication " + LB.exp(), "Watch triglycerides, lipaemia, pancreatitis " + r(13) + r(19)],
[dr("noradrenaline"), "Infusion titrated to mean arterial pressure about 65 mmHg", "Titrated", "First-line vasopressor; expect a poor response " + r(3) + r(6)],
[dr("dobutamine"), "Infusion titrated to perfusion", "Titrated", "For documented poor contractility; arrhythmogenic " + r(19)],
[dr("sodium_bicarbonate"), "Only for pH below about 7, titrated", "Same principle", "Worsens intracellular acidosis; not a substitute for perfusion " + r(5)],
["Methylene blue 1%", "2 mg/kg IV over 5 minutes", "2 mg/kg", "Only for symptomatic methaemoglobinaemia " + r(19)],
[dr("activated_charcoal"), "1 g/kg (maximum 50 g) within 1 hour, airway protected", "1 g/kg", "Probably ineffective for this molecule " + r(5)],
["Vitamin E (alpha-tocopherol)", "400 mg intramuscularly twice daily in one small randomised study (ventilation 30% versus 62%, mortality 15% versus 50%)", "Not studied", "Low-certainty single small trial " + r(3)],
[dr("diazepam"), "5–10 mg IV for agitation or seizures", "0.1–0.3 mg/kg IV", "Symptom control"],
[dr("ondansetron"), "4–8 mg IV", "0.1 mg/kg (maximum 4 mg)", "Vomiting is profuse"]], "")}
${box("amber", "Do not give", `<ul><li>Water or any water-based lavage fluid.${r(5)}</li><li>Potassium permanganate (haemolysis, methaemoglobinaemia, disputed chemistry).${r(5)}${r(19)}</li><li>Routine steroids.${r(19)}</li><li>Fresh frozen plasma for the poisoning itself — that belongs to anticoagulant rat poisons.${r(1)}</li></ul>`)}
` },

{ id: "populations", title: "Children, pregnancy and other groups", html: `
<h3>Children</h3>
<ul><li>In a five-year northern Indian PICU series of 30 children (mean age 8.6 years), <b>47% died</b>. Most ingestions were homicidal (77%), with parents poisoned in 60% and siblings in 47% — whole families.${r(12)}</li>
<li>Predictors of death were the amount swallowed, the <b>delay in reaching the PICU</b>, an abnormal chest X-ray and a higher PRISM III score at admission. Use of magnesium sulphate was associated with survival (odds ratio 0.11).${r(12)}</li>
<li>A child with multi-organ failure from aluminium phosphide has made a full recovery with intensive supportive care, so do not give up early.${r(3)}</li>
<li><b>Safeguarding</b>: a poisoned child is a child protection emergency until proved otherwise. Ask where the rest of the family is, and tell the authorities as local rules require ${LB.loc()}.</li>
<li>Children are also more vulnerable to inhaled phosphine when a room or grain store is fumigated; fatal inhalation poisoning of children is documented.${r(3)}</li></ul>
<h3>Pregnancy</h3>
<p>Treat the mother exactly as any other patient: there is no treatment here to withhold and the fetus does not survive maternal shock. Zinc phosphide poisoning in pregnancy has been reported from Nepal.${r(18)} Involve obstetrics early ${LB.exp()}.</p>
<h3>G6PD deficiency</h3>
<p>Haemolysis and methaemoglobinaemia are more likely. Paradoxically, two survivors with G6PD deficiency and extensive haemolysis have been reported, and the authors suggested the haemolysis may have limited systemic toxicity; this is speculation, not a reason for comfort.${r(5)}</p>
<h3>Fumigation and grain-store workers</h3>
${tbl(["Exposure limit", "Value", "Source"], [
["NIOSH recommended limit (time-weighted average)", "0.3 ppm (0.4 mg/m³)", "Occupational limits table" + r(3)],
["Short-term exposure limit (15 minutes)", "1 ppm", "Same" + r(3)],
["Immediately dangerous to life or health", "50 ppm", "Same" + r(3)],
["Lethal exposures", "30 minutes at 500 ppm, or brief exposure to 1000 ppm", "Same" + r(3)]])}
<p>Workers should have annual lung, liver and kidney function checks, never rely on smell, and never re-enter a fumigated store before it has been fully ventilated.${r(3)} See <a href="#/d/occupational-health">occupational health</a>.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do", "Why"], [
["Patient looks well two hours after swallowing a tablet", "Admit, monitor, oil, serial gases and ECG for at least 48–72 hours", "Deterioration at 6–24 hours is the rule; the Thai zinc phosphide series advises 2 days of observation for the milder poison" + r(18)],
["The tablet came from an opened, old packet", "Treat fully anyway, but take heart", "Exposed tablets have lost much of their gas and these patients do better" + r(5)],
["Blood pressure will not come up on two vasopressors", "Add or start insulin–euglycaemia therapy if not already running; recheck potassium, magnesium, calcium and glucose; reassess volume with ultrasound; consider lipid emulsion; ECMO if it exists", "Vasopressor-only care had 96% mortality in the randomised trial" + r(6)],
["Glucose keeps falling", "This is part of the poisoning as well as of insulin treatment; run dextrose, measure hourly, do not stop the insulin for a single low reading without reassessing", "Hypoglycaemia marks severe poisoning, especially with zinc phosphide" + r(18)],
["Patient vomits a large amount in a closed ward", "Evacuate the bay, open windows, ventilate, move the patient, contain the vomit", "Eight veterinary staff were poisoned this way" + r(16)],
["Whole family brought in together", "Triage all of them, including those who feel well; involve the police and child protection", "Homicidal family poisoning is well described" + r(12)],
["Patient arrives in cardiac arrest", "Standard resuscitation. Where ECMO exists, extracorporeal CPR has produced survivors", "The myocardial failure is reversible " + r(11)],
["Survivor cannot swallow at 3 weeks", "Endoscopy: corrosive stricture", "Late oesophageal strictures and fistulas are described" + r(3)]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "When", "Note"], [
["<b>Refractory shock</b>", "Hours", "The commonest cause of death" + r(5)],
["Ventricular arrhythmia, heart block, ST changes", "First 24 hours", "Normal ECG in only 19% of cases; abnormalities predict death" + r(14)],
["Severe metabolic acidosis", "Hours", "Bicarbonate and base excess are the best simple predictors" + r(14)],
["ARDS and pulmonary oedema", "Up to 72 hours", "See <a href=\"#/d/ards-adult\">ARDS</a>" + r(3)],
["Acute kidney injury", "Day 1–3", "See <a href=\"#/d/aki-adult\">acute kidney injury</a>"],
["Liver injury; acute liver failure (zinc phosphide)", "48–72 hours", "See <a href=\"#/d/acute-liver-failure-adult\">acute liver failure</a>" + r(3) + r(18)],
["Methaemoglobinaemia, intravascular haemolysis", "Hours to days", "More likely with G6PD deficiency or permanganate lavage" + r(5)],
["Disseminated intravascular coagulation", "Days", "Late marker of severity" + r(2)],
["Corrosive oesophageal and gastric injury, later stricture", "Weeks", "Endoscopy in survivors with dysphagia" + r(3)],
["Adrenal haemorrhage, low cortisol", "Days", "Steroids only if documented" + r(5) + r(19)]])}
<h3>Prognosis</h3>
<ul><li>Pooled mortality in Indian studies 1982–2025: <b>54%</b>.${r(15)} Iranian, Egyptian and Turkish reviews quote ranges of 30–100% depending on dose and on how quickly care began.${r(3)}${r(14)}</li>
<li>Worse: larger dose, fresh tablet, no vomiting after ingestion, delay to hospital, low Glasgow coma score, hypotension, acidosis, methaemoglobinaemia, hyperglycaemia, abnormal ECG, need for ventilation and vasoactive drugs, high SAPS II score, acute kidney injury.${r(3)}${r(14)}</li>
<li>Better: old or exposed tablet, small ingestion, early vomiting, early and aggressive supportive care, access to intensive care.${r(3)}</li>
<li><b>Survivors usually recover completely.</b> Ejection fraction returned to normal by six months in both ECMO and conventional survivors; the ECG normalises in 10–25 days.${r(10)}${r(3)}</li></ul>
` },

{ id: "followup", title: "Follow-up, counselling and prevention", html: `
<h3>Before discharge</h3>
<ul><li>Echocardiogram and ECG; explain that the heart recovers.${r(10)}${r(3)}</li>
<li>Kidney and liver function rechecked; a plan for any residual abnormality.</li>
<li><b>Mental health assessment for every intentional ingestion</b>, with a named follow-up appointment within a week. See <a href="#/d/suicide-self-harm">suicide and self-harm</a> and <a href="#/d/depression-adult">depression</a>.</li>
<li>Ask about swallowing; warn about dysphagia appearing later.${r(3)}</li>
<li>Advise against alcohol while recovering, and against returning to fumigation work for at least 48 hours after an occupational exposure.${r(3)}</li></ul>
<h3>Prevention — the part that actually saves lives</h3>
<ul><li><b>Restricting sale</b> works. Deaths are common where tablets are sold freely in grain markets and rare where sale is limited to licensed professionals.${r(3)}</li>
<li>Licensed applicators only, warning notices, a 250 m notification radius around fumigation, gas monitoring instead of smell, and full ventilation before re-entry.${r(3)}</li>
<li>Locked storage at home; never store pesticide in a kitchen or in a food or drink container.</li>
<li>Train first responders and emergency staff: recognition, decontamination, and their own protection.${r(3)}${r(16)}</li>
<li>Report clusters and any occupational poisoning as local rules require — see <a href="#/d/outbreak-notifiable">notifiable conditions and outbreaks</a> ${LB.loc()}.</li></ul>
${box("green", "What to tell the family", `<ul><li>"This poison has no antidote. We support the heart and circulation while the body clears the gas. The next day decides a great deal."</li><li>"Everything that might help is being given."</li><li>"If he comes through the first two days, the heart usually recovers completely."</li><li>"Please do not lean over the basin: the gas comes out with the vomit."</li></ul>`)}
` },

{ id: "images", title: "Images and what they show", html: `
<div class="pair">
${fig({ title: "Aluminium phosphide tablets ('rice tablet')", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Aluminum_Phosphide.jpg/960px-Aluminum_Phosphide.jpg", mod: "Photograph of the product", ctx: "Tablets bought from a pharmacy in Qaemshahr, Iran", loc: "—", find: "Dark grey tablets in a foil tube. Each tablet of this type weighs about 3 g and contains roughly 56% aluminium phosphide", interp: "One tablet releases about 1 gram of phosphine gas on contact with moisture — enough to kill an adult. Recognising the packet in a relative's hand makes the diagnosis before any test", by: "هَمان (Commons user)", page: "https://commons.wikimedia.org/wiki/File:Aluminum_Phosphide.jpg", lic: "CC BY-SA 3.0" })}
</div>
<p>No freely licensed clinical photograph or ECG of a phosphide-poisoned patient was found with a licence that could be checked.</p>
` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Suspected phosphide ingestion, first hour", [
F.s("Ventilate the room. Gloves, gown, eye protection. Contain the vomit"), F.a,
F.s("ABC, oxygen, two cannulae, continuous ECG, blood gas, glucose, potassium"), F.a,
F.d("Airway protected?"), F.a,
F.b([["Yes", F.s("Nasogastric tube: paraffin or coconut oil. NEVER water")], ["No", F.s("Intubate first, then the oil")]]), F.a,
F.s("Fluid boluses 10–20 mL/kg with a clear end-point; magnesium sulphate; N-acetylcysteine"), F.a,
F.d("Systolic under 90 after fluid?"), F.a,
F.b([["Yes", F.e("Noradrenaline + insulin 1 IU/kg then 0.2–0.5 IU/kg/h with dextrose and hourly glucose; ICU; consider lipid emulsion; ECMO where available")], ["No", F.s("Admit, monitor, serial gases and ECG for at least 48–72 hours")]])])}
${F.chart("2 · Reading the blood gas", [
F.d("Bicarbonate and base excess"), F.a,
F.b([["HCO₃ under 16.75 or base excess under −9.15", F.e("High risk of death: intensive care, escalate now")], ["Above those values", F.s("Still admit; repeat in 2–4 hours — the picture changes fast")]]), F.a,
F.d("pH under 7.0?"), F.a,
F.b([["Yes", F.s("Bicarbonate may be given, while the real work is restoring perfusion")], ["No", F.s("No bicarbonate")]])])}
${F.chart("3 · At a BHU or PHC with no ICU", [
F.s("Ventilate the room; protect yourself"), F.a,
F.s("Oil by tube, IV fluids, oxygen, magnesium sulphate"), F.a,
F.s("Telephone the referral hospital and speak to the doctor who will receive the patient"), F.a,
F.e("Transfer with suction, oxygen, IV fluids and a health worker; write down the times, amount, tablet type and every dose given")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Water is the enemy.</b> Every water-based lavage makes more gas.${r(5)}</li>
<li><b>The patient who looks better than the blood gas is the one who dies.</b> Believe the bicarbonate.${r(14)}</li>
<li><b>Ask whether the tablet was fresh.</b> It changes the prognosis more than the number of tablets.${r(5)}</li>
<li>A single normal troponin means nothing here.${r(14)}</li>
<li>If a child is poisoned, look for the rest of the family.${r(12)}</li>
<li>Protect yourself: this is one of the few poisonings that can make the treating team ill.${r(16)}</li></ul>
${tbl(["Mistake", "Why it harms", "Instead"], [
["Gastric lavage with water or potassium permanganate", "More phosphine; haemolysis and methaemoglobinaemia", "Paraffin or coconut oil" + r(5) + r(8)],
["Litres of crystalloid chasing a blood pressure", "Leaks into the chest and abdomen; pulmonary oedema", "Measured boluses with an end-point, then vasoactive and metabolic support" + r(5)],
["Correcting the pH with bicarbonate and feeling reassured", "Worsens intracellular acidosis; the number improves and the patient does not", "Bicarbonate only below pH 7; treat perfusion" + r(5)],
["Waiting to refer until the patient is hypotensive", "The window for transfer and for ECMO closes", "Telephone early, transfer early" + r(11) + r(12)],
["Treating with a mask and no ventilation in a small room", "Staff poisoning", "Open the room, protect the team" + r(16)],
["Discharging a well-looking patient at 6 hours", "Deterioration at 6–24 hours is typical", "Observe at least 48 hours" + r(18)],
["Giving FFP because the STG rodenticide section says so", "Wrong poison: that advice is for anticoagulant rat poisons", "Shock and acidosis care" + r(1)]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What actually poisons the patient after a phosphide tablet is swallowed?", "Phosphine gas, released when the salt meets water or stomach acid. It poisons mitochondria throughout the body, above all in the heart." + r(2) + r(3))}
${qa("Student", "Why must gastric lavage not be done with water?", "Water liberates more phosphine from the tablet still in the stomach. Use liquid paraffin or coconut oil." + r(5) + r(8))}
${qa("Student", "Which two blood-gas numbers predict death best?", "Bicarbonate below about 16.75 mmol/L and base excess below about −9.15 mmol/L; areas under the curve 0.89 and 0.86 in a prospective cohort." + r(14))}
${qa("Intern/MO", "A 25-year-old swallowed one Celphos tablet 2 hours ago. Blood pressure 80/50 after 2 litres of saline. What next?", "Stop pouring crystalloid: start noradrenaline, start insulin–euglycaemia therapy (1 IU/kg bolus then 0.2–0.5 IU/kg/hour with dextrose and hourly glucose), give oil by tube if not yet given, correct potassium, magnesium and calcium, move to intensive care." + r(6) + r(7))}
${qa("Intern/MO", "What dose of magnesium sulphate is described for children?", "200 mg/kg over the first two hours, then 40 mg/kg/hour. In a 20 kg child, 4 g (8 mL of the 50% injection) over 2 hours, then 0.8 g (1.6 mL) an hour." + r(12))}
${qa("Intern/MO", "Why is a surgical mask not enough when a phosphide-poisoned patient is vomiting?", "Phosphine passes through it. The gas given off by vomit and gastric washings has poisoned hospital staff; ventilate the room, stay upwind, use a full-face mask with the right canister where one is available." + r(16) + r(3))}
${qa("Specialist", "What is the evidence for high-dose insulin?", "A randomised trial of 108 patients: mortality 64.8% with insulin–euglycaemia versus 96.3% with standard care, less intubation and much lower vasopressor requirement; a systematic review of four studies found the same direction of effect, with hyperglycaemia, hypoglycaemia and hypokalaemia as the main adverse events." + r(6) + r(7))}
${qa("Specialist", "Which patients benefit most from veno-arterial ECMO, and why does it work?", "Those with an ejection fraction of 35% or less plus pH 7.0 or lower or a systolic pressure under 80 mmHg despite conventional care: mortality 33.3% versus 86.7%. It works because the myocardial depression is reversible — survivors' ejection fractions were normal at six months." + r(10))}
${qa("Specialist", "How does zinc phosphide poisoning differ in practice?", "Same gas, slower and usually milder: in 455 Thai patients the mortality was 7%, most had only gastrointestinal symptoms, hypoglycaemia and acidosis marked the severe cases, and two days of hospital observation is advised. Acute liver failure is reported with zinc but rarely with aluminium phosphide." + r(18))}
${qa("Viva", "Why does bicarbonate disappoint in this poisoning?", "The acidosis is mainly lactic acidosis from tissue hypoperfusion. Bicarbonate raises extracellular pH but generates carbon dioxide that crosses the cell membrane and can worsen intracellular acidosis; full correction guided by base excess did not separate survivors from non-survivors." + r(5))}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 1.4.16 Rodenticides (read in full).</li>
<li id="ref-2">Proudfoot AT. Aluminium and zinc phosphide poisoning. <i>Clin Toxicol (Phila)</i> 2009;47:89–100. <a href="https://doi.org/10.1080/15563650802520675" target="_blank" rel="noopener">doi:10.1080/15563650802520675</a> (abstract)</li>
<li id="ref-3">Yıldız Gülhan P et al. Aluminum phosphide: toxicological profiles, health risks, environmental impact, and management protocols: a review. <i>Turk J Emerg Med</i> 2025;25:133–148. <a href="https://europepmc.org/article/PMC/PMC12309822" target="_blank" rel="noopener">PMC12309822</a> (read in full)</li>
<li id="ref-4">Mehrpour O, Jafarzadeh M, Abdollahi M. A systematic review of aluminium phosphide poisoning. <i>Arh Hig Rada Toksikol</i> 2012;63:61–73. <a href="https://doi.org/10.2478/10004-1254-63-2012-2182" target="_blank" rel="noopener">doi:10.2478/10004-1254-63-2012-2182</a> (abstract)</li>
<li id="ref-5">Hashemi-Domeneh B, Zamani N, Hassanian-Moghaddam H et al. Thoughts on the current management of acute aluminum phosphide toxicity and proposals for therapy: an evidence-based review. <i>Indian J Crit Care Med</i> 2016;20:724–730. <a href="https://europepmc.org/article/PMC/PMC5225774" target="_blank" rel="noopener">PMC5225774</a> (read in full)</li>
<li id="ref-6">Adel B, Elgharbawy NM, Shahin MM et al. Insulin-euglycemia therapy in acute aluminum phosphide poisoning: a randomized clinical trial. <i>Clin Toxicol (Phila)</i> 2023;61:1032–1039. <a href="https://doi.org/10.1080/15563650.2023.2279495" target="_blank" rel="noopener">doi:10.1080/15563650.2023.2279495</a> (abstract)</li>
<li id="ref-7">Shukla R, Lamichhane K, Pandey D et al. Insulin in aluminum phosphide poisoning: a systematic review of the current literature. <i>Medicine (Baltimore)</i> 2024;103:e40066. <a href="https://europepmc.org/article/PMC/PMC11495704" target="_blank" rel="noopener">PMC11495704</a> (read in full)</li>
<li id="ref-8">Hafez ASAF, Elgazzar FM, Sobh ZK, El-Ebiary AA. Gastrointestinal decontamination using oil-based solutions in patients with acute aluminum phosphide poisoning: a systematic review and meta-analysis. <i>Crit Rev Toxicol</i> 2024;54:235–251. <a href="https://doi.org/10.1080/10408444.2024.2329624" target="_blank" rel="noopener">doi:10.1080/10408444.2024.2329624</a> (abstract)</li>
<li id="ref-9">Efficacy of intravenous N-acetylcysteine as an adjuvant therapy in the treatment of acute aluminum phosphide poisoning: a systematic review and meta-analysis. <i>BMC Pharmacol Toxicol</i> 2023;24:62. <a href="https://europepmc.org/article/PMC/PMC10625249" target="_blank" rel="noopener">PMC10625249</a> (read in full)</li>
<li id="ref-10">Mohan B, Gupta V, Ralhan S et al. Outcome of patients supported by extracorporeal membrane oxygenation for aluminum phosphide poisoning: an observational study. <i>Indian Heart J</i> 2016;68:295–301. <a href="https://europepmc.org/article/PMC/PMC4912476" target="_blank" rel="noopener">PMC4912476</a> (read in full)</li>
<li id="ref-11">Kumar A, Prakash J, Berwal K et al. Real-world experience of veno-arterial extracorporeal membrane oxygenation in severe aluminium phosphide poisoning. <i>Clin Toxicol (Phila)</i> 2025;63:878–886. <a href="https://doi.org/10.1080/15563650.2025.2544948" target="_blank" rel="noopener">doi:10.1080/15563650.2025.2544948</a> (abstract)</li>
<li id="ref-12">Sharma A, Dishant, Gupta V, Kaushik JS, Mittal K. Aluminum phosphide (celphos) poisoning in children: a 5-year experience in a tertiary care hospital from northern India. <i>Indian J Crit Care Med</i> 2014;18:33–36. <a href="https://europepmc.org/article/PMC/PMC3912666" target="_blank" rel="noopener">PMC3912666</a> (read in full)</li>
<li id="ref-13">Singh Bhatia M, Attri R, Saroch A et al. Efficacy of intravenous lipid emulsion as an adjunctive therapy for acute aluminum phosphide poisoning: a randomized, open-label pilot clinical trial. <i>Eur Rev Med Pharmacol Sci</i> 2026;30:27–36, and Author Correction, 2026;30:128 (corrected relative risk for mortality 0.370, 95% CI 0.211–0.649). <a href="https://doi.org/10.26355/eurrev_202601_37646" target="_blank" rel="noopener">doi:10.26355/eurrev_202601_37646</a> (abstracts)</li>
<li id="ref-14">Clinical, biochemical, and electrocardiographic predictors of mortality in acute aluminum phosphide poisoning. <i>J Toxicol</i> 2026. <a href="https://europepmc.org/article/PMC/PMC13598442" target="_blank" rel="noopener">PMC13598442</a> (read in full)</li>
<li id="ref-15">Meta-analysis of mortality burden due to aluminum phosphide poisoning in India: a call for strong policy and decision making. <i>Dialogues Health</i> 2025. <a href="https://europepmc.org/article/PMC/PMC12550317" target="_blank" rel="noopener">PMC12550317</a> (read in full)</li>
<li id="ref-16">Centers for Disease Control and Prevention. Occupational phosphine gas poisoning at veterinary hospitals from dogs that ate zinc phosphide — Michigan, Iowa, and Washington, 2006–2011. <i>MMWR</i> 2012;61:286–288. <a href="https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6116a3.htm" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-17">Ministry of Health, Bhutan. National Essential Medicines List 2025 (magnesium sulphate 50%, soluble insulin, dextrose, acetylcysteine, 20% lipid emulsion, sodium bicarbonate 7.5%, noradrenaline, dobutamine, dopamine, activated charcoal).</li>
<li id="ref-18">Trakulsrichai S, Kosanyawat N, Atiksawedparit P et al. Clinical characteristics of zinc phosphide poisoning in Thailand. <i>Ther Clin Risk Manag</i> 2017;13:335–340. <a href="https://europepmc.org/article/PMC/PMC5360397" target="_blank" rel="noopener">PMC5360397</a> (read in full)</li>
<li id="ref-19">Martínez-Aguilar J del C, Jiménez-Mendoza A, Rodríguez-Torres YP et al. Zinc phosphide poisoning: from A to Z. <i>Toxics</i> 2023;11:614. <a href="https://europepmc.org/article/PMC/PMC10386637" target="_blank" rel="noopener">PMC10386637</a> (read in full)</li>
<li id="ref-20">Sudakin DL. Occupational exposure to aluminium phosphide and phosphine gas? A suspected case report and review of the literature. <i>Hum Exp Toxicol</i> 2005;24:27–33. <a href="https://doi.org/10.1191/0960327105ht496oa" target="_blank" rel="noopener">doi:10.1191/0960327105ht496oa</a> (abstract)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Bhutan STG 1.4.16 and NEML 2025", "<span class='pass'>Read directly</span>", "STG rodenticide section is written for anticoagulants; this is said plainly on the page"],
["Doses: magnesium, insulin, N-acetylcysteine, lipid emulsion", "<span class='pass'>Checked against the source papers</span>", "Paediatric magnesium from the Indian PICU series only, which gives no duration for the infusion — said so on the page; adult magnesium, insulin, N-acetylcysteine and lipid-emulsion regimens read in the trials and in the zinc phosphide review. The hourly dextrose rate is not stated in any source read, so the page says to titrate it"],
["Mortality and prognostic cut-offs", "<span class='pass'>Primary studies read</span>", "Indian meta-analysis (54%), Egyptian prospective cohort (bicarbonate, base excess, SAPS II), ECMO studies"],
["Staff protection figures", "<span class='pass'>Read in full</span>", "MMWR 2012 report and the occupational limits table in the Turkish review"],
["Paediatric doses for insulin, lipid emulsion, oil", "<span class='flag'>Not found</span>", "Said so on the page rather than extrapolating"],
["Bhutan incidence and local practice", "<span class='flag'>No data</span>", "Marked as local adaptation or expert opinion"],
["Image licence", "<span class='pass'>Checked</span>", "CC BY-SA 3.0, author and file page verified through the Commons API"],
["Calculator", "<span class='pass'>Tested</span>", "alpsev: ranges checked; impossible numbers show 'Check values.'"]], "qc")}
` }
]
});
