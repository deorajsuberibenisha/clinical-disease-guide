/* Pyrethroid poisoning, including mixed organophosphate-pyrethroid products and household mosquito liquids and coils —
   batch N-463, 1 Jan 2027. Read in full this session: Indian J Crit Care Med 2019 invited review (PMC6996658); BMJ Paediatr Open 2024
   systematic review of liquid mosquito repellent vaporiser ingestion in children (PMC10982783); Front Pediatr 2020 toddler transfluthrin
   case (PMC6965312); Indian J Anaesth 2015 transfluthrin status epilepticus (PMC4322102); Indian J Anaesth 2018 prolonged cholinergic
   features after chlorpyrifos-cypermethrin (PMC6236780); Cureus 2023 deltamethrin mimicking organophosphate poisoning (PMC9969900);
   Int J Gen Med 2023 chlorpyrifos-cypermethrin cohort (PMC10614644). Abstracts read: Bradberry 2005; Ray & Forshaw 2000; Yang 2002
   (permethrin/xylene, 48 cases); Iyyadurai 2014 (combination pesticides); Jacob 2022 (type 1 versus type 2); Kim 2015 (hyperglycaemia);
   Giampreti 2013 (type I in a 19-month-old); Reddy 2020 (23 children); Bhaskar 2010 (prallethrin conduction disturbance); Knox 1984
   (fenvalerate paraesthesia). Bhutan STG 2024 and NEML 2025 read. */
registerPage({
id: "pyrethroid-poisoning",
title: "Pyrethroid poisoning",
subtitle: "Mosquito liquids, coils and crop sprays: usually mild, but dangerous when mixed with an organophosphate",
age: "Adults and children", specs: ["emerg", "medicine", "picu", "paeds"],
keywords: ["pyrethroid poisoning", "pyrethroid", "pyrethrin", "cypermethrin", "deltamethrin", "permethrin", "allethrin", "prallethrin", "transfluthrin", "lambda-cyhalothrin", "fenvalerate", "bifenthrin", "mosquito repellent", "mosquito coil", "liquid vaporiser", "Baygon", "all out", "insecticide poisoning", "paraesthesia", "type I syndrome", "type II syndrome", "organophosphate pyrethroid mixture", "chlorpyrifos cypermethrin", "piperonyl butoxide"],
related: ["pesticide-poisoning","poisoning-adult","poisoning-child","hydrocarbon-poisoning","statusep-child","first-seizure-adult","ards-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pyrethroids are the insecticides in almost every household mosquito product and in much of modern agriculture. They are about 2,250 times more toxic to insects than to mammals, so <b>most poisoned patients do well</b>.${r(2)}${r(1)} Three things turn a mild poisoning into a dangerous one: a <b>large ingestion</b>, a <b>hydrocarbon solvent</b> that gets aspirated, and an <b>organophosphate mixed into the same bottle</b>.</p>
<div class="glance">
<div><h4>Read the label</h4><p>Find the container. You need the pyrethroid, the solvent (kerosene, xylene), and whether it also contains an <b>organophosphate or carbamate</b> and piperonyl butoxide.${r(1)}</p></div>
<div><h4>Type I</h4><p>No cyano group (permethrin, allethrin, prallethrin, bifenthrin): tremor, reflex hyperexcitability, paraesthesia.${r(1)}${r(2)}</p></div>
<div><h4>Type II</h4><p>Cyano group (cypermethrin, deltamethrin, lambda-cyhalothrin, fenvalerate): salivation, choreoathetosis, coarse tremor, <b>seizures</b>.${r(1)}${r(2)}</p></div>
<div><h4>Timing</h4><p>Sore throat, nausea and vomiting within minutes; systemic effects <b>4–48 hours</b> after exposure.${r(2)}</p></div>
<div><h4>No antidote</h4><p>Supportive care. Benzodiazepines for seizures.${r(1)}</p></div>
<div><h4>Atropine</h4><p><b>Not routine.</b> It lowers the seizure threshold and may do harm in pure pyrethroid poisoning — but it is essential if the product also contains an organophosphate.${r(1)}${r(7)}</p></div>
<div><h4>Do not lavage</h4><p>The solvent makes aspiration pneumonitis the real risk, and inducing vomiting has nearly killed a toddler.${r(1)}${r(9)}</p></div>
<div><h4>Children</h4><p>With mosquito liquid vaporisers the main injury is usually <b>hydrocarbon aspiration</b>, not the pyrethroid.${r(8)}${r(11)}</p></div>
</div>
${box("red", "First 30 minutes", `<ol><li>Airway, breathing, circulation. Oxygen if hypoxic. <b>Do not induce vomiting and do not lavage.</b>${r(1)}${r(9)}</li>
<li>Get the container. Decide: pure pyrethroid, pyrethroid plus hydrocarbon solvent, or pyrethroid plus organophosphate or carbamate?</li>
<li>Look for cholinergic signs — wet chest, pinpoint pupils, slow pulse, fasciculations. If present, treat as <a href="#/d/pesticide-poisoning">organophosphate poisoning</a> with ${dr("atropine")} (adult 2–5 mg IV, child 0.05 mg/kg, repeated every 5 minutes) until the chest is dry, whatever the label says.${r(15)}${r(7)}${r(14)}</li>
<li>Seizures: ${dr("diazepam")} or ${dr("midazolam")} first, and expect them to be difficult.${r(1)}${r(10)}</li>
<li>Check glucose (hyperglycaemia predicts complications), chest X-ray if the product contains a solvent, and an ECG.${r(6)}${r(5)}</li>
<li>Wash contaminated skin with soap and water; remove clothing.${r(1)}</li></ol>`)}
${box("bt", "Bhutan note", `<p>The STG 2024 has a section on the cholinergic toxidrome (1.4.3) and on rodenticides (1.4.16) but <b>no section on pyrethroids</b>.${r(15)} Household mosquito liquids, coils and mats are sold everywhere, long-lasting insecticidal nets are treated with pyrethroids, and ${dr("permethrin")} 5% cream is on the NEML and in the IMNCI chart booklet for scabies — normal treatment use, which is not in question here.${r(16)}</p>
<p>Everything needed is on the NEML: ${dr("diazepam")}, ${dr("midazolam")}, ${dr("phenytoin")}, ${dr("phenobarbital")}, ${dr("levetiracetam")}, ${dr("atropine")}, ${dr("pralidoxime")}, oxygen, ${dr("lipid_emulsion")} and ${dr("activated_charcoal")}.${r(16)} What a small hospital most needs is not a drug but the discipline of reading the label and watching a child's breathing for 24 hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What they are, who is poisoned, and why it matters", html: `
<h3>The chemistry that decides the syndrome</h3>
<p>Natural pyrethrins come from the flower heads of <i>Chrysanthemum cinerariifolium</i> and break down in light. Synthetic pyrethroids were built to be stable. Adding an <b>alpha-cyano group</b> at the benzylic carbon made them far better insecticides — and changed the human syndrome.${r(1)}</p>
${tbl(["Group", "Examples", "Human syndrome", "Where you meet them"], [
["<b>Type I</b> (no cyano group)", "Allethrin, bifenthrin, permethrin, phenothrin, prallethrin, resmethrin, tefluthrin, transfluthrin", "<b>T syndrome</b>: severe fine tremor, marked reflex hyperexcitability, sympathetic activation, paraesthesia after skin contact, increased extensor tone", "Mosquito coils and liquid vaporisers, household sprays, scabies and head lice creams, treated bed nets" + r(1) + r(2)],
["<b>Type II</b> (cyano group)", "Cypermethrin, cyfluthrin (Baygon), cyhalothrin and lambda-cyhalothrin, deltamethrin, fenvalerate, fenpropathrin, tralomethrin", "<b>CS syndrome</b>: choreoathetosis, salivation, coarse tremor, moderate reflex hyperexcitability; <b>seizures in severe cases</b>", "Agricultural sprays, some household products" + r(1) + r(2)],
["<b>Mixtures with organophosphates</b>", "Cypermethrin–ethion, deltamethrin–triazophos, deltamethrin–chlorpyrifos, chlorpyrifos–cypermethrin (for example 50% chlorpyrifos with 5% cypermethrin)", "Depends on the proportions: cholinergic features usually dominate, and toxicity is greater than either alone", "Farm shops across South Asia" + r(1) + r(4)],
["With <b>piperonyl butoxide</b>", "Most household products", "Blocks pyrethroid metabolism: dermal absorption rises from about 1.5% to about 8%, and 70% or more of an ingested dose is absorbed instead of 19–50%", "Household insecticides" + r(1)]])}
<h3>Why humans are mostly spared</h3>
<ul><li>Insects have more sensitive sodium channels, a smaller body and a lower body temperature.${r(2)}</li>
<li>In people, dermal absorption is poor and liver metabolism by ester cleavage, hydroxylation and conjugation is rapid.${r(1)}</li>
<li>Published human LD50 values for pyrethroids range from 0.5 to 250 mg/kg, especially for type II compounds — the inherent toxic potential is not low, the protection is pharmacokinetic.${r(1)}</li>
<li><b>Fewer than ten deaths</b> had been reported from ingestion or occupational exposure worldwide when the standard review was written, and in a prospective Indian series of 59 patients every one survived — although two of the 59 patients in a separate Korean series died.${r(2)}${r(5)}${r(1)}</li></ul>
<h3>Who is poisoned</h3>
${tbl(["Group", "Route", "Typical picture"], [
["Farm and spray workers", "Skin, and inhalation in confined spaces", "Facial paraesthesia, itching and burning; systemic effects uncommon" + r(2)],
["Adults who swallow a pesticide deliberately", "Ingestion, often a large volume", "Vomiting, sore throat, dizziness; severe in 'mega-dose' or mixed poisoning" + r(1)],
["<b>Toddlers</b>", "Swallowing liquid mosquito vaporiser refills left in a socket or on the floor", "Cough and respiratory distress from the <b>kerosene</b>, sometimes seizures from the pyrethroid" + r(8) + r(11)],
["Households using coils and mats", "Inhalation", "Irritation, headache; poisoning of two brothers from mosquito coils is reported" + r(8)]])}
<p>In the largest published series, 573 cases of acute pyrethroid poisoning, 229 were occupational and 344 accidental: facial paraesthesia, itching, burning, dizziness, nausea and vomiting were the common complaints, with fasciculations in severe cases and seven deaths.${r(1)}${r(2)} In the United States in 2020 there were over 19,000 reported pyrethroid exposures, about 20% in children under five.${r(8)}</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("How pyrethroids injure nerve and muscle", [
F.s("Pyrethroid binds voltage-gated sodium channels and delays their closure"), F.a,
F.s("Prolonged sodium 'tail current' lowers the action potential threshold → repetitive firing"), F.a,
F.b([["Sensory nerves", F.s("Paraesthesia of face and hands, worse with heat, sunlight, sweating, scratching or water")], ["Motor and central", F.s("Tremor, hyperexcitability, fasciculation")], ["At high concentration", F.e("Tail current so large that no further action potential can form: conduction block — and in the heart, arrhythmia")]]), F.a,
F.d("Type II compounds also block voltage-dependent chloride channels, and at high concentration GABA-gated chloride channels"), F.a,
F.e("Salivation, myotonia, choreoathetosis and seizures"), F.a,
F.ok("Pyrethroids are not directly cytotoxic: recovery is the rule, usually within about 6 days")])}
<p>Two practical consequences follow. First, <b>paraesthesia is a local nerve effect, not a sign of systemic poisoning</b>: it peaks at 3–6 hours and settles by about 24 hours.${r(13)}${r(2)} Second, the seizures of severe type II poisoning are a chloride-channel problem, which is why benzodiazepines — and, in animal studies, pentobarbitone — work better than drugs aimed only at sodium channels.${r(3)}${r(1)}</p>
<h3>What the solvent does</h3>
<p>Most liquid products are pyrethroid dissolved in kerosene, xylene or a similar hydrocarbon with a surfactant. In 48 patients poisoned with a permethrin–xylene–surfactant formulation, the main features were gastrointestinal (73%: sore throat, mouth ulceration, dysphagia, epigastric pain, vomiting); lungs were involved in 29%, with <b>aspiration pneumonitis in eight patients and the single death among them</b>; central nervous system involvement in 33%.${r(4)} In 23 Indian children who drank liquid mosquito repellent, 70% had mild to moderate ARDS from <b>hydrocarbon aspiration</b> rather than neurological effects.${r(11)} See <a href="#/d/hydrocarbon-poisoning">hydrocarbon poisoning</a>.</p>
<h3>Time course</h3>
${tbl(["Time", "Features"], [
["Minutes", "Sore throat, mouth ulceration, increased secretions, dysphagia, nausea, vomiting, abdominal pain" + r(2)],
["1–6 hours", "Facial paraesthesia after skin exposure peaks; dizziness, headache, fatigue" + r(13) + r(2)],
["<b>4–48 hours</b>", "Systemic effects: palpitations, chest tightness, blurred vision, tremor, salivation, choreoathetosis, depressed consciousness, <b>seizures and coma</b>" + r(2)],
["24–72 hours", "Aspiration pneumonitis and ARDS where a hydrocarbon solvent was swallowed" + r(4) + r(9)],
["Up to 6 days", "Most patients have recovered" + r(2)],
["Rare and late", "Cardiac conduction disturbance on day 2; prolonged or recurrent cholinergic features for up to 3–4 weeks after a mixed organophosphate product" + r(12) + r(7)]])}
` },

{ id: "conflicts", title: "Where guidance and evidence disagree", html: `
${tbl(["Question", "One view", "Another view", "This guide"], [
["<b>Atropine</b>", "Widely used for salivation and pulmonary oedema, and used in small doses in published pyrethroid cases; the paediatric systematic review records atropine given for salivation" + r(8) + r(14), "It is 'likely to have detrimental effects because of the potential to lower the seizure threshold' in pyrethroid poisoning" + r(1), "<b>Not routine.</b> Reserve it for genuine cholinergic features — and when those are present, suspect an organophosphate in the product and treat that properly " + r(1) + r(7)],
["<b>The atropine challenge test</b>", "Used to decide whether a patient with an unknown compound needs atropine", "A deltamethrin-poisoned patient gave a <b>positive</b> atropine challenge and looked exactly like organophosphate poisoning" + r(14), "A positive challenge does not prove organophosphate poisoning. Treat the patient in front of you, send cholinesterase, and review the diagnosis"],
["<b>Gastric lavage</b>", "Standard practice in many Indian emergency departments, and used in several published cases" + r(10), "'Best avoided in the case of pyrethroid ingestion as the risk of aspiration pneumonia with the solvent is high'" + r(1), "<b>Do not lavage.</b> Protect the airway instead"],
["<b>Inducing vomiting at home</b>", "Parents often do it", "A 21-month-old given induced emesis at home developed aspiration pneumonitis, ARDS, septic shock, multi-organ failure and a cardiac arrest: 'not only ineffective but also highly dangerous'" + r(9), "<b>Never.</b> Say so explicitly to parents"],
["<b>Activated charcoal</b>", "Recommended within an hour in some protocols", "Evidence limited" + r(1), "Consider only within 1 hour with a protected airway; never at the cost of the airway"],
["<b>Vitamin E for paraesthesia</b>", "Topical dl-alpha-tocopherol acetate may reduce severity" + r(2), "Paraesthesia resolves in 12–24 hours anyway, so specific treatment is usually unnecessary" + r(2) + r(1), "Wash the skin, reassure, explain the time course; topical vitamin E is optional"],
["<b>Lipid emulsion</b>", "Pyrethroids are lipophilic; it improved permethrin-poisoned cats, and a case report describes an 80-year-old treated with it" + r(1), "'Has not been studied in humans and is hence not recommended'" + r(1), "Not routine. Discuss with a poison centre in refractory cardiovascular collapse " + LB.exp()],
["<b>Ivermectin, methocarbamol, lidocaine</b>", "Mechanistically attractive; ivermectin controlled salivation and muscle discharges in poisoned rats", "Ivermectin is largely excluded from the human brain; lidocaine and tetracaine are limited by cardiac toxicity; methocarbamol untested in humans" + r(1), "Not recommended"],
["<b>Do mixtures matter?</b>", "Toxicity is 'extremely low' for pyrethroids, so the organophosphate is all that counts", "Patients with mixed organophosphate–pyrethroid poisoning had significantly <b>fewer ventilator-free days</b> than those poisoned by either alone" + r(4), "Treat a mixed product as the more dangerous poisoning and watch for an unusually long cholinergic course " + r(7)]])}
${box("blue", "How this fits the pesticide chapter", `<p>The <a href="#/d/pesticide-poisoning">pesticide and rat-poison chapter</a> summarises pyrethroids in one line as "usually mild; paraesthesia; solvent aspiration". That remains correct and this page does not contradict it — it adds the type I and type II syndromes, the seizure problem, the reasons not to give atropine routinely or lavage the stomach, and the separate danger of the mixed products and of the hydrocarbon solvent in children.</p>`)}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Ask</h3>
<ul><li><b>Bring me the container.</b> Name of the compound, whether it has a cyano group (the name usually ends in -methrin or -thrin either way, so read the ingredients), the solvent, and any organophosphate or carbamate.</li>
<li>How much, how long ago, swallowed or on the skin, and in a closed room?</li>
<li><b>Was vomiting induced at home?</b> This changes the lungs, not the poisoning.${r(9)}</li>
<li>Deliberate or accidental? A toddler and a mosquito refill is a different story from an adult and 200 mL of crop spray.</li></ul>
<h3>Find</h3>
${tbl(["System", "Type I", "Type II", "Note"], [
["Local", "Paraesthesia, burning and tingling of the face and hands after skin contact; mouth ulceration and sore throat after ingestion", "Same, and paraesthesia is commoner (32.6% versus 6.2%)", "Worse with heat, sun, sweating, scratching or washing with water" + r(5) + r(2)],
["Gut", "Nausea and vomiting in about 81%", "Nausea and vomiting in about 81%", "Identical in both groups" + r(5)],
["Neuromuscular", "<b>Fine tremor</b>, reflex hyperexcitability, increased extensor tone", "<b>Coarse tremor, choreoathetosis</b>", "Tremor in about a third of each group" + r(1) + r(5)],
["Secretions", "Uncommon", "<b>Hypersalivation in about 21%</b>", "A type II marker" + r(5)],
["Consciousness and seizures", "Usually preserved, but coma and seizures are reported in children", "Depressed sensorium in about 19%, seizures about 7%", "Coma and convulsions are the principal life-threatening features" + r(5) + r(2) + r(10)],
["Heart", "Palpitations, chest tightness", "Same; sinus arrest with junctional escape described after prallethrin", "Rare, and usually on day 2" + r(2) + r(12)],
["Lungs", "Cough, tachypnoea, aspiration pneumonitis, pulmonary oedema", "Same", "Mostly the solvent, not the pyrethroid" + r(4) + r(11)],
["Metabolic", "—", "<b>Hyperglycaemia at presentation</b>", "Independently predicted complications in non-diabetic patients" + r(6)]])}
${box("red", "Features that say this is not a mild poisoning", `<ul><li>More than about <b>250 mL</b> ingested, or a serum lactate above <b>3.5 mmol/L</b> — both predicted an atypical course in a Korean series of 59 patients, in which about 40% had atypical features and two died${r(1)}</li>
<li>Hyperglycaemia in someone without diabetes${r(6)}</li>
<li>Seizures, a falling Glasgow coma score, or respiratory distress</li>
<li><b>Cholinergic signs</b> (wet chest, miosis, bradycardia, fasciculations): an organophosphate is in the bottle until proved otherwise${r(7)}${r(14)}</li>
<li>A child who was made to vomit at home${r(9)}</li></ul>`)}
<h3>Two typical patients</h3>
<p><b>A 25-year-old woman weighing 55 kg</b> swallowed two refill bottles of a mosquito liquid vaporiser (90 mL, containing 792 mg of transfluthrin) two hours ago. She arrives vomiting and drowsy with semi-constricted pupils and crackles in both lungs. An hour after arrival she starts convulsing, and the seizures continue despite repeated phenytoin, diazepam, midazolam, propofol and phenobarbitone. She needed paralysis and 48 hours of elective ventilation, and then recovered completely.${r(10)}</p>
<p><b>A 21-month-old boy</b> swallowed 2–4 mL of a transfluthrin mosquito repellent. His parents made him vomit and took him to the nearest hospital, where he was drowsy, breathing hard and had one seizure. Over 72 hours he developed ARDS, needed vasopressors, arrested briefly on arrival at the referral unit, and required high-frequency oscillatory ventilation and prone positioning. He was extubated on day 12 and was neurologically normal at three months.${r(9)} <b>The pyrethroid did not do most of that. The induced vomiting and the kerosene did.</b></p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Diagnosis", "Points towards it", "Points away", "Test"], [
["<b>Organophosphate or carbamate poisoning</b>", "Wet chest, pinpoint pupils, bradycardia, fasciculations, sweating, low cholinesterase, garlic or solvent smell", "Pyrethroid poisoning is usually dry, with tremor and vomiting; but type II compounds salivate, and deltamethrin has mimicked it exactly, including a positive atropine challenge", "Plasma and red cell cholinesterase; response to atropine; read the label. See <a href=\"#/d/pesticide-poisoning\">pesticide poisoning</a> " + r(14) + r(7)],
["<b>A mixture of both</b>", "A farm product; cholinergic features with unexpected seizures, pulmonary oedema, or sensitivity to very small doses of atropine", "—", "Label; treat the cholinergic component" + r(1) + r(7)],
["Hydrocarbon (kerosene) aspiration", "Cough, tachypnoea, fever, infiltrates on the chest X-ray in a child", "Not really a differential — it is usually part of the same poisoning", "Chest X-ray; see <a href=\"#/d/hydrocarbon-poisoning\">hydrocarbon poisoning</a>" + r(11)],
["<b>First seizure from another cause</b>", "No exposure history; focal features; fever; hypoglycaemia; meningism", "An empty bottle", "Glucose, sodium, calcium, lumbar puncture if indicated. See <a href=\"#/d/first-seizure-adult\">first seizure</a> and <a href=\"#/d/statusep-child\">status epilepticus in children</a>"],
["Anticholinergic poisoning (datura and similar)", "Dry, hot, flushed, dilated pupils, retention, delirium", "Pyrethroid patients are not dry and hot", "See <a href=\"#/d/datura-poisoning\">datura poisoning</a>"],
["Ethylene glycol or another co-ingestion", "High anion gap acidosis, osmolar gap", "—", "A fatal ethylene glycol poisoning was hidden behind a pyrethroid ingestion; look for a second poison" + r(17)],
["Contact dermatitis or an allergic reaction", "Rash and itching after spraying", "Pyrethroid paraesthesia is a burning, tingling sensation with <b>no rash</b>, peaking at 3–6 hours", "History; see <a href=\"#/d/contact-dermatitis\">contact dermatitis</a>" + r(13)],
["Scombroid or other food reaction", "Flushing after a meal", "—", "History"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Expected", "Priority"], [
["<b>The container</b>", "The only thing that tells you what you are treating", "Compound, concentration, solvent, any organophosphate or carbamate, piperonyl butoxide", "Essential"],
["<b>Glucose</b>", "Hyperglycaemia at presentation independently predicted complications in non-diabetic patients with type II poisoning", "Raised in severe cases; exclude hypoglycaemia as a cause of the seizure", "Essential" + r(6)],
["<b>Plasma or red cell cholinesterase</b>", "Distinguishes, or confirms, an organophosphate component", "Normal in pure pyrethroid poisoning — it was normal in the child with three weeks of cholinergic symptoms, which is a known limitation", "Essential if any cholinergic sign" + r(7)],
["Chest X-ray", "Aspiration pneumonitis, pulmonary oedema, ARDS", "Bilateral infiltrates if the solvent was aspirated; may lag behind the symptoms", "If the product has a solvent, or any respiratory sign" + r(4) + r(11)],
["ECG", "Conduction disturbance is rare but described", "Usually normal; sinus arrest with junctional escape reported on day 2", "Essential" + r(12)],
["Blood gas and lactate", "Severity", "Lactate above 3.5 mmol/L predicted an atypical course", "If unwell" + r(1)],
["Electrolytes, creatinine, liver enzymes", "Acute kidney injury in about 11% of an atypical series; mild renal and hepatic derangement in 10% and 6% of the permethrin series", "Mild", "Essential" + r(1) + r(4)],
["Full blood count", "Leucocytosis is common and is <b>not</b> infection", "Leucocytosis in a third of the permethrin series; one transfluthrin patient's white count rose to 32,000 with neutrophilia and no sepsis", "Essential — do not chase it with antibiotics alone" + r(4) + r(10)],
["Serum pyrethroid concentration", "Research", "Detected in 24 of 59 patients in one study, 1.1–453 micrograms/mL", "Not clinically available" + r(5)],
["Urine metabolites, gas chromatography–mass spectrometry", "Research and forensic", "—", "Role unclear" + r(1)]])}
` },

{ id: "staging", title: "Severity and decision tool", html: `
<p>Enter the product details and the findings. The tool sorts the patient into the groups that behaved differently in the published series, and prints the decisions that are easy to get wrong: whether atropine is indicated, whether to lavage, and how long to watch.${r(1)}${r(5)}${r(6)}</p>
<div class="calc" data-calc="pyrethsev"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>A. Decontamination — what to do and what not to</h3>
${tbl(["Measure", "Advice", "Why"], [
["<b>Skin and eyes</b>", "Remove clothing; wash skin with soap and water; irrigate eyes", "Removes the reservoir of pyrethroid bound to the epidermis. There is no evidence it reduces systemic toxicity, but it helps the paraesthesia" + r(1) + r(3)],
["<b>Gastric lavage</b>", "<b>Avoid</b>", "High risk of aspirating the hydrocarbon solvent" + r(1)],
["<b>Inducing vomiting</b>", "<b>Never</b>, and tell parents this explicitly", "Ineffective and dangerous: aspiration pneumonitis, ARDS and multi-organ failure in a toddler" + r(9)],
["Activated charcoal", "Only within 1 hour, with a protected airway", "Limited evidence" + r(1)],
["Airway", "Intubate for coma, refractory seizures or respiratory failure — before transfer, not during it", "The referred toddler arrested after a transfer with inadequate support" + r(9)]])}

<h3>B. Supportive treatment</h3>
<ol>
<li><b>Seizures.</b> ${dr("diazepam")} or ${dr("midazolam")} first. Expect them to be hard to control: in type II poisoning the chloride channel is the target, and animal data suggest benzodiazepines work better than phenobarbitone for type II compounds while the reverse may hold for type I.${r(1)}${r(3)} Published patients have needed phenytoin, repeated benzodiazepines, propofol, phenobarbitone and finally <b>muscle relaxation with elective ventilation for 48 hours</b>, with full recovery.${r(10)} Do not let repeated convulsions continue while doses are being titrated — escalate to intubation. Follow the local status epilepticus pathway (<a href="#/d/statusep-child">children</a>, <a href="#/d/epilepsy-adult">adults</a>).</li>
<li><b>Breathing.</b> Oxygen; non-invasive or invasive support for aspiration pneumonitis and ARDS. 73% of children in the systematic review needed respiratory support and 65% intensive care.${r(8)} See <a href="#/d/ards-adult">ARDS</a>.</li>
<li><b>Circulation.</b> Fluids and, rarely, vasopressors. Monitor the ECG for 24 hours.${r(12)}</li>
<li><b>Glucose and electrolytes.</b> Correct hypokalaemia and hyponatraemia, which appeared in published cases; watch glucose.${r(10)}${r(6)}</li>
<li><b>Paraesthesia.</b> Wash the skin, keep it cool, avoid hot water, reassure: it settles in 12–24 hours. Topical vitamin E (dl-alpha-tocopherol acetate) may reduce severity.${r(2)}${r(13)}</li>
<li><b>Antibiotics.</b> Only for proven or strongly suspected infection. A rising white count in the first days is part of the poisoning.${r(10)}${r(4)}</li>
</ol>

<h3>C. Atropine: the decision that matters most</h3>
${box("amber", "When to give atropine, and when not to", `<p><b>Give it</b>, and give it properly, when there are cholinergic features — bronchorrhoea, bronchospasm, miosis, bradycardia, sweating, fasciculations — because the product almost certainly contains an <b>organophosphate or carbamate</b>, and underdosing kills. Titrate to a dry chest, not to pupil size, and add ${dr("pralidoxime")} for organophosphate weakness, exactly as in <a href="#/d/pesticide-poisoning">pesticide poisoning</a>.${r(15)}${r(7)}</p>
<p><b>Do not give it routinely</b> to a patient with tremor, vomiting and a clear chest after swallowing a household pyrethroid: atropine may lower the seizure threshold, and the salivation of type II poisoning is not a reason on its own.${r(1)} Small doses for genuinely troublesome secretions or pulmonary oedema are reasonable and are what published case reports describe.${r(14)}${r(8)}</p>
<p><b>Do not be reassured by a positive atropine challenge</b>: a deltamethrin-poisoned patient with a normal cholinesterase had one.${r(14)}</p>`)}

<h3>D. Mixed organophosphate–pyrethroid products</h3>
<ul><li>Treat the cholinergic poisoning fully: atropine to a dry chest, pralidoxime, ventilation as needed.${r(15)}</li>
<li><b>Expect a longer course.</b> A 13-year-old who swallowed 20 mL of a chlorpyrifos 50% plus cypermethrin 5% product needed atropine restarted on days 10 and 18 for recurring cholinergic features, with a normal cholinesterase, and was discharged after a month.${r(7)}</li>
<li>Expect more ventilator days than with either poison alone.${r(4)}</li>
<li>Seizures and pulmonary oedema in an apparently pure organophosphate poisoning, or unusual sensitivity to small doses of atropine, should make you suspect a pyrethroid in the same bottle.${r(7)}</li>
<li>Watch for the intermediate syndrome at 1–3 days, as in any organophosphate poisoning.${r(15)}</li></ul>

<h3>E. How long to watch</h3>
${tbl(["Patient", "Observation", "Why"], [
["Adult, small household exposure, no symptoms at 6 hours", "Discharge with written advice to return for breathlessness, fits or drowsiness", "Systemic effects appear 4–48 hours after exposure, so the advice matters" + r(2)],
["Any ingestion of a solvent-containing product", "Admit for at least <b>24 hours</b> with observation of breathing and a chest X-ray if symptomatic", "Aspiration pneumonitis develops over hours to days" + r(4) + r(11)],
["<b>Any child who has swallowed a mosquito liquid</b>", "Admit and observe; 31% of reported children stayed asymptomatic, but 73% needed oxygen or airway pressure support", "Two of 61 children in the systematic review died, both presenting 3–5 hours after the event" + r(8)],
["Type II compound, large volume, lactate above 3.5, hyperglycaemia, any seizure", "Intensive care", "These marked the atypical, complicated group" + r(1) + r(6)],
["Mixed organophosphate product", "At least 72 hours, and longer if atropine is needed", "Intermediate syndrome and recurring cholinergic features" + r(15) + r(7)]])}

<h3>F. Working in Bhutan</h3>
${tbl(["Where you are", "What to do"], [
["BHU or PHC", "Keep the container; airway and oxygen; diazepam for seizures; <b>no lavage, no induced vomiting</b>; if there are cholinergic signs give atropine and refer as an organophosphate poisoning; refer any child with respiratory signs"],
["District hospital", "Chest X-ray, glucose, cholinesterase if available, ECG, oxygen or ventilation, benzodiazepines and second-line antiseizure drugs; observe 24–72 hours"],
["Referral hospital", "Intensive care, ventilation including lung-protective strategies for ARDS, prolonged atropine for mixed products " + LB.loc()]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>There is no antidote. These are the supportive drugs, all on the Bhutan NEML.${r(16)}</p>
${tbl(["Drug", "Adult dose", "Child dose", "Notes"], [
[dr("diazepam"), "5–10 mg IV, repeated once after 10 minutes if the seizure continues", "0.1–0.3 mg/kg IV (0.5 mg/kg rectally)", "First line for seizures. A 15 kg child: 1.5–4.5 mg IV. Watch the airway " + LB.exp()],
[dr("midazolam"), "5–10 mg IV or intramuscular; infusion in intensive care", "0.15–0.2 mg/kg IV, or 0.2 mg/kg buccal/intranasal", "Used in the published refractory cases " + r(10) + r(9)],
[dr("phenytoin"), "15–20 mg/kg IV loading dose, no faster than 50 mg/min with ECG monitoring", "15–20 mg/kg IV over 20 minutes", "Second line; a 55 kg adult received 700 mg in the reported case " + r(10)],
[dr("levetiracetam"), "20–60 mg/kg IV loading (commonly 1–3 g in an adult)", "20–60 mg/kg IV", "Alternative second line; used in the poisoned toddler " + r(9) + LB.exp()],
[dr("phenobarbital"), "15–20 mg/kg IV loading", "15–20 mg/kg IV", "Third line; animal data suggest it may suit type I compounds better " + r(1) + r(3)],
[dr("atropine"), "<b>Only for cholinergic features</b>: 2–5 mg IV, repeated every 5 minutes until the chest is dry (STG 1.4.3); doubling each dose until the chest is dry is usual practice " + LB.exp(), "<b>0.05 mg/kg IV</b>, repeated every 5 minutes to the same end-point (STG 1.4.3)", "Means the product contains an organophosphate or carbamate. Not for tremor or vomiting; may lower the seizure threshold " + r(15) + r(1)],
[dr("pralidoxime"), "1–2 g IV over 15–30 minutes, then 0.5–1 g/hour (STG 1.4.3)", "20–50 mg/kg, then 10–20 mg/kg/hour", "For the organophosphate component only " + r(15)],
[dr("activated_charcoal"), "1 g/kg (maximum 50 g) within 1 hour, airway protected", "1 g/kg", "Limited evidence; never at the cost of the airway " + r(1)],
["Topical vitamin E (dl-alpha-tocopherol acetate)", "Apply to the affected skin", "Same", "For paraesthesia, which settles in 12–24 hours anyway " + r(2)],
[dr("ondansetron"), "4–8 mg IV 8-hourly as needed", "0.1 mg/kg (maximum 4 mg)", "Vomiting is early and prominent"],
[dr("lipid_emulsion", "Lipid emulsion 20%"), "Not recommended routinely", "Not recommended", "Studied only in cats and single human case reports; discuss with a poison centre before using " + r(1)]])}
${box("red", "Do not give", `<ul><li>Atropine for tremor, vomiting or salivation alone in a pure pyrethroid poisoning.${r(1)}</li><li>Lavage, emetics or ipecac.${r(1)}${r(9)}</li><li>Ivermectin, methocarbamol or lidocaine for the poisoning.${r(1)}</li><li>Antibiotics for a leucocytosis with no evidence of infection.${r(10)}</li></ul>`)}
` },

{ id: "populations", title: "Children, workers and other groups", html: `
<h3>Children — the liquid mosquito vaporiser problem</h3>
<ul><li>A systematic review of 12 studies and <b>61 children</b> who swallowed liquid mosquito repellent vaporiser found: respiratory involvement 44%, vomiting or nausea 38%, neurological symptoms (altered sensorium or convulsions) 29%, fever 15%, and 31% who stayed asymptomatic. <b>73% needed respiratory support</b>, 65% needed intensive care, 6% needed antiseizure drugs, and <b>two children died</b> — a 9-month-old and a 2-year-old, both presenting 3–5 hours after the event.${r(8)}</li>
<li>In 23 Indian children (median age 24 months), 70% had mild to moderate ARDS needing oxygen or positive airway pressure for about 3 days; the authors concluded the injury was <b>aspiration pneumonitis from the kerosene</b> rather than pyrethroid neurotoxicity. All but one survived.${r(11)}</li>
<li>Type I compounds can still cause severe neurotoxicity in small children: a 19-month-old who swallowed a bifenthrin and esbiothrin product with piperonyl butoxide had tonic–clonic seizures and coma needing thiopental, and recovered fully.${r(18)}</li>
<li>A toddler developed facial paraesthesia after household use of a pyrethroid product, with no rash — a benign but alarming presentation.${r(19)}</li>
<li><b>Prevention</b>: child-resistant containers, refills stored out of reach and never left plugged into a low socket, and clear parental advice never to induce vomiting.${r(11)}${r(9)}</li></ul>
<h3>Spray workers</h3>
<ul><li>The main route is the skin; inhalation matters more in confined spaces.${r(2)}</li>
<li>Facial paraesthesia is the usual complaint: onset about 1 hour, peak 3–6 hours, gone by about 24 hours. Cool the skin, do not use hot water, and reassure.${r(13)}${r(2)}</li>
<li>Protective clothing, gloves and face protection; wash before eating; do not spray in closed rooms. See <a href="#/d/occupational-health">occupational health</a>.</li></ul>
<h3>Pregnancy</h3>
<p>No human treatment data were found. Manage the mother as usual: seizures and hypoxia are the dangers to the fetus ${LB.exp()}.</p>
<h3>People with diabetes</h3>
<p>In the Korean series, patients with diabetes had significantly more complications than those without, although no single predictor emerged in that small subgroup.${r(6)}</p>
<h3>Treatment use of pyrethroids</h3>
<p>Nothing on this page argues against ${dr("permethrin")} 5% cream for scabies or permethrin-treated bed nets, both of which are standard in Bhutan and are used at far lower exposures than the poisonings described here.${r(16)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do", "Why"], [
["Unknown compound, cholinergic picture, positive atropine challenge", "Treat as organophosphate poisoning — atropine to a dry chest and pralidoxime — while sending cholinesterase and hunting for the container", "Deltamethrin has produced exactly this picture with a normal cholinesterase, but underdosing a real organophosphate kills" + r(14) + r(15)],
["Cholinergic features keep coming back on days 10 and 18", "Restart atropine at a low infusion rate and keep the patient in a monitored bed for weeks if needed", "Documented after a chlorpyrifos–cypermethrin mixture, with normal cholinesterase throughout" + r(7)],
["Seizures not controlled by two benzodiazepine doses and phenytoin", "Intubate, deepen sedation, and if needed paralyse and ventilate electively", "A 25-year-old with transfluthrin poisoning recovered uneventfully after 48 hours of elective ventilation" + r(10)],
["Parents made the child vomit before arrival", "Assess the lungs carefully, chest X-ray, admit even if neurologically well", "Aspiration pneumonitis, ARDS and multi-organ failure followed this in a 21-month-old" + r(9)],
["Child is completely well 4 hours after swallowing a mosquito refill", "Still admit and watch the breathing for 24 hours", "31% of reported children were asymptomatic at first, and both deaths presented at 3–5 hours" + r(8)],
["White cell count rising to 20–30,000 with no fever", "Look for infection, but do not assume it", "Leucocytosis without infection is described in pyrethroid poisoning" + r(10) + r(4)],
["Adult with only facial tingling after spraying", "Wash, cool, reassure, no investigation needed", "Resolves in 12–24 hours" + r(13) + r(2)],
["Patient deteriorates in a way the pyrethroid does not explain", "Look for a second poison", "A fatal ethylene glycol poisoning was masked by a pyrethroid ingestion" + r(17)]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "Frequency", "Note"], [
["<b>Aspiration pneumonitis</b>", "8 of 48 in the permethrin–xylene series, including its only death; ARDS in 70% of 23 children", "The commonest serious complication, and usually the solvent's doing" + r(4) + r(11)],
["Seizures, status epilepticus", "About 7% of type II poisonings; 6% of reported children needed antiseizure drugs; several case reports of refractory status", "May need paralysis and ventilation" + r(5) + r(8) + r(10)],
["Coma or depressed sensorium", "About 19% in type II poisoning; 34% in an atypical series", "Usually reversible" + r(5) + r(1)],
["Respiratory failure needing ventilation", "18% in the atypical Korean series; 3 of 61 children", "Usually the lungs, not the brain" + r(1) + r(8)],
["Acute kidney injury", "About 11%", "Usually mild and reversible" + r(1)],
["Hypotension", "About 10%", "—" + r(1)],
["Cardiac conduction disturbance", "Case reports", "Sinus arrest with junctional escape on day 2 after prallethrin, resolving over days" + r(12)],
["Prolonged cholinergic illness (mixed products)", "Case reports", "Up to 3–4 weeks" + r(7)],
["Hyperglycaemia", "Common in severe type II poisoning", "Predicts complications rather than causing them" + r(6)],
["Death", "Rare: under 10 reported worldwide in the standard review; 7 of 573 in the largest series; 1 of 48; 2 of 61 children", "The prognosis is good and should be stated to the family" + r(2) + r(1) + r(4) + r(8)]])}
<h3>Prognosis</h3>
<ul><li><b>Most patients recover within about 6 days</b>, and in a prospective Indian series of 59 patients the median hospital stay was 12 hours and everyone survived.${r(2)}${r(5)}</li>
<li>Worse outcomes follow large ingestions, type II compounds (especially lambda-cyhalothrin), hydrocarbon aspiration, induced vomiting, mixed organophosphate products, hyperglycaemia and delayed presentation.${r(5)}${r(6)}${r(4)}${r(9)}</li>
<li>Survivors of even severe poisoning, including children after cardiac arrest and ARDS, have recovered neurologically intact.${r(9)}${r(10)}</li>
<li>No chronic toxicity from acute poisoning has been demonstrated in humans.${r(1)}</li></ul>
` },

{ id: "followup", title: "Follow-up, counselling and prevention", html: `
<ul><li>Children admitted with aspiration pneumonitis: review at 1–2 weeks; persistent cough or exercise intolerance deserves a repeat chest X-ray.</li>
<li>Anyone who had seizures: review neurologically; a single provoked seizure is not epilepsy and does not usually need long-term treatment. See <a href="#/d/first-seizure-adult">first seizure in adults</a>.</li>
<li>Every deliberate ingestion: mental health assessment before discharge and follow-up within a week (<a href="#/d/suicide-self-harm">suicide and self-harm</a>).</li>
<li>Spray workers: review protective equipment and practice before they return to spraying.</li></ul>
${box("green", "What to tell families", `<ul><li>"This insecticide is far more poisonous to insects than to people. Most patients recover completely within a week."</li><li>"The main danger is the kerosene-like liquid going into the lungs, which is why we watch the breathing."</li><li>"<b>Never make a child vomit</b> after swallowing any insecticide or fuel. It does not help and it can fill the lungs."</li><li>"Keep refills and bottles out of reach, never in a drink bottle, and unplug the vaporiser when it is not in use."</li><li>"Tingling or burning of the face after spraying goes away in a day. Cool water, not hot, and do not scratch."</li></ul>`)}
` },

{ id: "images", title: "Images and what they show", html: `
<div class="pair">
${fig({ title: "A burning mosquito coil", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Burning_mosquito_coil.jpg/960px-Burning_mosquito_coil.jpg", mod: "Photograph", ctx: "Household mosquito control", loc: "—", find: "A spiral coil of pyrethroid-impregnated material smouldering on a stand", interp: "Coils, mats and plug-in liquid vaporisers are the commonest source of domestic pyrethroid exposure. Coil and mat smoke usually causes only irritation, but the liquid refills are swallowed by toddlers and contain a kerosene-like solvent that is the main danger to the lungs", by: "Ant1234567", page: "https://commons.wikimedia.org/wiki/File:Burning_mosquito_coil.jpg", lic: "CC BY-SA 4.0" })}
</div>
<p>No freely licensed clinical or radiological image of pyrethroid poisoning was found with a licence that could be checked.</p>
` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Suspected pyrethroid ingestion", [
F.s("ABC, oxygen, glucose, ECG. Do NOT lavage or induce vomiting"), F.a,
F.s("Read the container: compound, solvent, any organophosphate or carbamate"), F.a,
F.d("Cholinergic signs: wet chest, miosis, bradycardia, fasciculations?"), F.a,
F.b([["Yes", F.e("Treat as organophosphate poisoning: atropine doubled every 5 min to a dry chest, pralidoxime, send cholinesterase, observe ≥72 h")], ["No", F.d("Seizures or depressed consciousness?")]]), F.a,
F.b([["Yes", F.e("Benzodiazepine, then phenytoin or levetiracetam; intubate early; intensive care")], ["No", F.d("Solvent-containing product, or a child?")]]), F.a,
F.b([["Yes", F.s("Admit, watch the breathing, chest X-ray if symptomatic, 24 hours")], ["No", F.ok("Observe 6 hours; discharge with written advice to return for breathlessness, fits or drowsiness")]])])}
${F.chart("2 · Skin exposure with facial tingling", [
F.s("Remove clothing, wash with soap and cool water"), F.a,
F.d("Any systemic feature: tremor, vomiting, drowsiness, breathlessness?"), F.a,
F.b([["Yes", F.s("Manage as an ingestion pathway")], ["No", F.ok("Reassure: peaks at 3–6 hours, gone by about 24 hours. Topical vitamin E optional. Review protective equipment")]])])}
${F.chart("3 · Child who has swallowed a mosquito liquid refill", [
F.e("Do not induce vomiting — say this to the parents"), F.a,
F.s("Airway, oxygen, glucose; nil by mouth; do not lavage"), F.a,
F.s("Admit and observe breathing and consciousness for at least 24 hours"), F.a,
F.d("Cough, tachypnoea, hypoxia or fever?"), F.a,
F.b([["Yes", F.e("Chest X-ray, oxygen or CPAP, PICU if worsening — treat as hydrocarbon aspiration")], ["No", F.ok("Discharge at 24 hours with advice; advise safe storage")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Read the bottle.</b> The whole management turns on whether there is an organophosphate in it.${r(7)}${r(1)}</li>
<li><b>Salivation alone is not a reason for atropine</b> — it is a type II pyrethroid feature.${r(1)}${r(5)}</li>
<li><b>A positive atropine challenge does not prove organophosphate poisoning.</b>${r(14)}</li>
<li>With household liquid vaporisers in children, think lungs before brain.${r(11)}${r(8)}</li>
<li>Systemic effects can appear up to 48 hours later, so written return advice is part of the treatment.${r(2)}</li>
<li>A high white count without fever is part of the poisoning.${r(10)}${r(4)}</li>
<li>Paraesthesia is made worse by heat, sunlight, sweating and water — tell the patient before they try a hot shower.${r(2)}</li></ul>
${tbl(["Mistake", "Why it harms", "Instead"], [
["Routine atropine for a pyrethroid", "May lower the seizure threshold and mislead the team", "Atropine only for cholinergic features — and then treat the organophosphate properly" + r(1)],
["Gastric lavage", "Aspiration of the hydrocarbon solvent", "Protect the airway; charcoal only within an hour if safe" + r(1)],
["Letting parents induce vomiting", "ARDS, multi-organ failure, cardiac arrest in a reported toddler", "Tell every family never to do it" + r(9)],
["Discharging a child who looks well at 4 hours", "Respiratory deterioration comes later; both reported deaths presented at 3–5 hours", "Admit for 24 hours" + r(8)],
["Calling a pure pyrethroid poisoning 'organophosphate poisoning' and giving grams of atropine", "Atropine toxicity and missed diagnosis", "Cholinesterase, the container, and careful examination" + r(14)],
["Assuming a mixed product behaves like an organophosphate alone", "Unexpected seizures, pulmonary oedema and a much longer course", "Expect fewer ventilator-free days and recurring cholinergic features" + r(4) + r(7)],
["Transferring a fitting or hypoxic child without securing the airway", "Cardiac arrest in transit", "Intubate before transfer; send trained staff" + r(9)]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the difference between type I and type II pyrethroids?", "Type II compounds have an alpha-cyano group. Type I causes the T syndrome (fine tremor, reflex hyperexcitability, paraesthesia); type II causes the CS syndrome (choreoathetosis, salivation, coarse tremor) and, in severe cases, seizures." + r(1) + r(2))}
${qa("Student", "Why are pyrethroids so much safer in people than in insects?", "Insects have more sensitive sodium channels, a smaller body and a lower body temperature; people absorb little through skin and metabolise pyrethroids rapidly in the liver — about 2,250-fold less toxic to mammals." + r(2) + r(1))}
${qa("Student", "A sprayer has burning and tingling of the face, no rash. What do you do?", "Wash the skin with soap and cool water, reassure: it peaks at 3–6 hours and settles by about 24 hours. Topical vitamin E may help. Review protective equipment." + r(13) + r(2))}
${qa("Intern/MO", "Why should the stomach not be lavaged after a pyrethroid ingestion?", "The hydrocarbon solvent is the main danger to the lungs and lavage risks aspiration pneumonitis." + r(1))}
${qa("Intern/MO", "A 2-year-old swallowed mosquito liquid and the parents made him vomit. He looks alert. What is your concern?", "Aspiration of the kerosene-like solvent. Admit, watch the breathing, chest X-ray if symptomatic. A 21-month-old treated this way developed ARDS, septic shock, multi-organ failure and a cardiac arrest." + r(9))}
${qa("Intern/MO", "When is atropine indicated in a patient who has swallowed a household insecticide?", "When there are cholinergic features — bronchorrhoea, bronchospasm, miosis, bradycardia, fasciculations — which mean the product contains an organophosphate or carbamate. Then give it properly, doubling every 5 minutes to a dry chest, with pralidoxime. It is not indicated for tremor, vomiting or salivation alone." + r(15) + r(1))}
${qa("Specialist", "Which laboratory finding at presentation predicts complications in type II poisoning?", "Hyperglycaemia in a non-diabetic patient; in 104 patients it independently predicted respiratory failure, acidosis and hypotension. A lactate above 3.5 mmol/L and an ingested volume above 250 mL also predicted an atypical course." + r(6) + r(1))}
${qa("Specialist", "How do mixed organophosphate–pyrethroid products behave?", "The dominant syndrome depends on the proportions, cholinergic features usually lead, toxicity exceeds either compound alone (fewer ventilator-free days), and the cholinergic illness can recur for three to four weeks with a normal cholinesterase." + r(4) + r(7))}
${qa("Specialist", "How would you manage refractory seizures in transfluthrin poisoning?", "Benzodiazepine, then phenytoin or levetiracetam, then escalate: intubation, deep sedation and, if needed, neuromuscular blockade with 48 hours of elective ventilation — a reported patient recovered completely on that approach. Correct potassium, sodium and glucose at the same time." + r(10))}
${qa("Viva", "Why do benzodiazepines suit type II pyrethroid seizures?", "Type II compounds act on voltage-dependent and, at high concentration, GABA-gated chloride channels; drugs that open chloride channels antagonise those effects, and in mice benzodiazepines controlled type II convulsions better than phenobarbitone, with the reverse tendency for type I." + r(1) + r(3))}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ramchandra AM, Chacko B, Victor PJ. Pyrethroid poisoning. <i>Indian J Crit Care Med</i> 2019;23(Suppl 4):S267–S271. <a href="https://europepmc.org/article/PMC/PMC6996658" target="_blank" rel="noopener">PMC6996658</a> (read in full)</li>
<li id="ref-2">Bradberry SM, Cage SA, Proudfoot AT, Vale JA. Poisoning due to pyrethroids. <i>Toxicol Rev</i> 2005;24:93–106. <a href="https://doi.org/10.2165/00139709-200524020-00003" target="_blank" rel="noopener">doi:10.2165/00139709-200524020-00003</a> (abstract)</li>
<li id="ref-3">Ray DE, Forshaw PJ. Pyrethroid insecticides: poisoning syndromes, synergies, and therapy. <i>J Toxicol Clin Toxicol</i> 2000;38:95–101 (abstract)</li>
<li id="ref-4">Yang PY, Lin JL, Hall AH, Tsao TC, Chern MS. Acute ingestion poisoning with insecticide formulations containing the pyrethroid permethrin, xylene and surfactant: a review of 48 cases. <i>J Toxicol Clin Toxicol</i> 2002;40:107–113 (abstract); Iyyadurai R, Peter JV, Immanuel S et al. Organophosphate-pyrethroid combination pesticides may be associated with increased toxicity in human poisoning compared to either pesticide alone. <i>Clin Toxicol (Phila)</i> 2014;52:538–541 (abstract)</li>
<li id="ref-5">Jacob MS, Iyyadurai R, Jose A et al. Clinical presentation of type 1 and type 2 pyrethroid poisoning in humans. <i>Clin Toxicol (Phila)</i> 2022;60:464–471. <a href="https://doi.org/10.1080/15563650.2021.1994145" target="_blank" rel="noopener">doi:10.1080/15563650.2021.1994145</a> (abstract)</li>
<li id="ref-6">Kim D, Moon J, Chun B. The initial hyperglycemia in acute type II pyrethroid poisoning. <i>J Korean Med Sci</i> 2015;30:365–370 (abstract)</li>
<li id="ref-7">Organophosphate-pyrethroid combined poisoning may be associated with prolonged cholinergic symptoms compared to either poison alone. <i>Indian J Anaesth</i> 2018;62:807–809. <a href="https://europepmc.org/article/PMC/PMC6236780" target="_blank" rel="noopener">PMC6236780</a> (read in full)</li>
<li id="ref-8">Systematic review of clinical manifestations, management and outcome following accidental ingestion of liquid mosquito repellent vaporiser in children. <i>BMJ Paediatr Open</i> 2024;8:e002476. <a href="https://europepmc.org/article/PMC/PMC10982783" target="_blank" rel="noopener">PMC10982783</a> (read in full)</li>
<li id="ref-9">Pallavidino M, Arango Uribe D, Baskaran S et al. Accidental pyrethroid ingestion in a toddler: near-fatal atypical presentation and successful recovery. <i>Front Pediatr</i> 2019;7:542. <a href="https://europepmc.org/article/PMC/PMC6965312" target="_blank" rel="noopener">PMC6965312</a> (read in full)</li>
<li id="ref-10">Uncontrolled seizures and unusual rise in leucocyte counts: transfluthrin, liquid mosquito repellent suicidal poisoning. <i>Indian J Anaesth</i> 2015;59:125–127. <a href="https://europepmc.org/article/PMC/PMC4322102" target="_blank" rel="noopener">PMC4322102</a> (read in full)</li>
<li id="ref-11">Reddy MV, Ganesan SL, Narayanan K et al. Liquid mosquito repellent ingestion in children. <i>Indian J Pediatr</i> 2020;87:12–16 (abstract)</li>
<li id="ref-12">Bhaskar EM, Moorthy S, Ganeshwala G, Abraham G. Cardiac conduction disturbance due to prallethrin (pyrethroid) poisoning. <i>J Med Toxicol</i> 2010;6:27–30 (abstract)</li>
<li id="ref-13">Knox JM, Tucker SB, Flannigan SA. Paresthesia from cutaneous exposure to a synthetic pyrethroid insecticide. <i>Arch Dermatol</i> 1984;120:744–746 (abstract)</li>
<li id="ref-14">Deltamethrin poisoning mimicking organophosphate poisoning: a case report. <i>Cureus</i> 2023;15:e34616. <a href="https://europepmc.org/article/PMC/PMC9969900" target="_blank" rel="noopener">PMC9969900</a> (read in full)</li>
<li id="ref-15">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 1.4.3 Cholinergic toxidrome (atropine 2–5 mg repeated every 5 minutes until secretions clear; pralidoxime 1–2 g then 0.5–1 g/hour, children 20–50 mg/kg then 10–20 mg/kg/hour) and section 1.4.16 Rodenticides; no section on pyrethroids.</li>
<li id="ref-16">Ministry of Health, Bhutan. National Essential Medicines List 2025 (diazepam, midazolam, phenytoin, phenobarbital, levetiracetam, atropine, pralidoxime, activated charcoal, 20% lipid emulsion, permethrin 5% cream); IMNCI chart booklet (permethrin 5% for scabies).</li>
<li id="ref-17">An intoxication can hide another one more serious: example of a fatal poisoning with ethylene glycol masked by a pyrethroid intoxication. <i>Pan Afr Med J</i> 2013;14:86 (abstract)</li>
<li id="ref-18">Giampreti A, Lampati L, Chidini G et al. Recurrent tonic-clonic seizures and coma due to ingestion of type I pyrethroids in a 19-month-old patient. <i>Clin Toxicol (Phila)</i> 2013;51:497–500 (abstract)</li>
<li id="ref-19">Home use of a pyrethroid-containing pesticide and facial paresthesia in a toddler: a case report. <i>Int J Environ Res Public Health</i> 2016;13:829 (abstract)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Bhutan STG 2024 and NEML 2025", "<span class='pass'>Read directly</span>", "No pyrethroid section in the STG; atropine and pralidoxime doses quoted from section 1.4.3"],
["Type I and type II syndromes, mechanism", "<span class='pass'>Two sources</span>", "Indian J Crit Care Med 2019 review (full text) and Bradberry 2005 (abstract)"],
["Frequencies of features", "<span class='pass'>Primary studies</span>", "Jacob 2022 (59 patients), Kim 2015 (104), Yang 2002 (48), the 573-case series as quoted in the reviews, BMJ Paediatr Open 2024 (61 children)"],
["Atropine advice and doses", "<span class='pass'>Sourced and marked</span>", "The caution comes from the 2019 review (read in full); the adult 2–5 mg and paediatric 0.05 mg/kg doses are the STG 1.4.3 figures, checked in the STG itself; the case reports that used small doses are cited beside the caution so the reader sees both"],
["Antiseizure drug doses", "<span class='warn'>Standard status epilepticus doses</span>", "Not specific to this poisoning; marked as expert opinion where no poisoning-specific figure exists"],
["Lipid emulsion, ivermectin, methocarbamol", "<span class='pass'>Explicitly not recommended</span>", "Animal or single-case evidence only"],
["Pregnancy", "<span class='flag'>No data found</span>", "Said so rather than extrapolating"],
["Image licence", "<span class='pass'>Checked</span>", "CC BY-SA 4.0, author and file page verified through the Commons API"],
["Calculator", "<span class='pass'>Tested</span>", "pyrethsev: ranges checked; impossible numbers show 'Check values.'"]], "qc")}
` }
]
});
