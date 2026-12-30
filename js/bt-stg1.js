/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 1 (Emergencies), pages 1 to 47. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "abcde", pg: "1–6", pdf: 24, t: "Check a very sick patient: ABCDE",
  one: ["Go through **A, B, C, D, E** in that order, within 5 minutes. **Treat each danger as soon as you find it**, before you move on. Start again whenever the patient changes."],
  b: [
    ["tb", "The five checks", ["Check", "Look for", "Do at once"], [
      ["A: Airway", "Can the patient talk? Stridor, snoring, vomit or an object in the mouth", "Suction, remove what you can see. Not awake and not breathing normally: head tilt and chin lift, or **jaw thrust if injured**. Add an oral or nasal airway"],
      ["B: Breathing", "Too fast, slow or shallow; chest pulling in; wheeze; one side quiet", "Too shallow or abnormal: bag-valve-mask. Wheeze: nebulised salbutamol 5 mg. One side quiet: think of a tension pneumothorax or fluid; decompress if you can, or prepare transfer"],
      ["C: Circulation", "Cold clammy skin, capillary refill over 3 seconds, low pressure, fast or weak pulse", "No pulse: CPR. Poor perfusion: two large cannulas and IV fluid. Press on bleeding, or use a tourniquet. Hidden bleeding: prepare transfer to a centre with blood"],
      ["D: Disability", "AVPU or GCS, glucose, pupils, fits, weakness of limbs", "See the next table"],
      ["E: Exposure", "Whole skin: rash, bites, cuts, bleeding, swelling", "Take off tight clothes and jewellery from swollen limbs. eFAST scan where available"]]],
    ["tb", "D: what you find and what to do", ["Finding", "Action"], [
      ["Glucose under 3.5 mmol/L (60 mg/dL), or confused and no test available", "IV dextrose 25%"],
      ["Small pupils and slow breathing", "Think of opioid overdose"],
      ["Unequal pupils", "Think of brain injury and high pressure in the head. Head of bed up 30°, fast transfer to a place with brain surgery"],
      ["Fit going on", "IV diazepam 10 mg (adult)"],
      ["Weak on one side", "Suspect a stroke, plan fast transfer"],
      ["Not awake, no injury", "Recovery position"]]],
    ["tb", "Airway tools", ["Tool", "Use it when", "How to size it"], [
      ["Oral airway", "Not awake, **no gag reflex**", "Ear lobe to corner of the mouth"],
      ["Nasal airway", "Half awake, gag reflex present", "Nostril to ear lobe; must be thinner than the nostril; lubricate"]]]],
  cmp: [
    ["Order in major injury", "ABCDE: airway first, also in trauma", "**xABCDE**: stop life-threatening outside bleeding first", "In a badly bleeding limb, put the tourniquet on first, then do the airway", "diff", ["atls11"]],
    ["Low glucose", "Treat under 3.5 mmol/L (60 mg/dL)", "Low glucose starts under 3.9 mmol/L (70 mg/dL); under 3.0 (54) is moderate or severe", "Treat any low value with symptoms. Under 3.9 in a patient on insulin or tablets also counts", "diff", ["msdhypo"]]],
  flag: ["Dextrose 25% has **no volume or weight-based dose** here, and diazepam has no child dose. Use the hypoglycaemia and epilepsy chapters for doses."],
  rel: [["hypoglycaemia-adult", "Hypoglycaemia, adults"], ["trauma-adult", "Major trauma, adults"]] },

{ id: "choke", pg: "6", pdf: 29, t: "Choking",
  one: ["If the person can cough hard, **let them cough**. If they cannot, use back blows, abdominal thrusts or chest thrusts that suit the age. If they pass out, **start CPR**."],
  b: [
    ["s", "Recognise it", ["Sudden trouble breathing while eating or drinking", "Cannot speak; may still cough", "Hands to the throat: the universal sign"]],
    ["do", "What to do", ["Strong cough: encourage it and watch closely.", "Weak or no cough: age-appropriate back blows, abdominal thrusts or chest thrusts.", "Becomes unconscious: basic life support."]]],
  cmp: [["Sequence", "Lists back blows, abdominal thrusts and chest thrusts, with no order or number", "Up to **5 back blows, then up to 5 abdominal thrusts**, and repeat", "Use 5 and 5. In a baby under 1 year never give abdominal thrusts: use chest thrusts", "adds", ["erc25b", "aha25b"]]],
  rel: [["arrest-adult", "Cardiac arrest and choking, adults"], ["foreign-body-aspiration", "Object in the airway"]] },

{ id: "arrest", pg: "7–9", pdf: 30, t: "Cardiac arrest in adults",
  one: ["**No pulse in the neck or groin means cardiac arrest.** Start CPR at once: 30 compressions to 2 breaths. Shock early if the rhythm is shockable. Give adrenaline 1 mg every 3 to 5 minutes."],
  b: [
    ["do", "Basic life support", ["Make sure the place is safe. Check response, shout for help, send for the defibrillator.", "Look for breathing and feel for a pulse at the same time, for no more than 10 seconds.", "Pulse but no normal breathing: 1 breath every 6 seconds. Check the pulse every 2 minutes. Give naloxone if you suspect an opioid.", "No pulse: 30 compressions, 2 breaths. At least 5 cm deep, 100 to 120 a minute, full recoil.", "Attach the AED as soon as it comes. Shock if advised, and go straight back to compressions for 2 minutes."]],
    ["tb", "Advanced life support by rhythm", ["", "VF or pulseless VT (shock)", "Asystole or PEA (no shock)"], [
      ["First", "Shock at once, CPR 2 minutes, get IV or IO access", "**Adrenaline as soon as possible**, CPR 2 minutes"],
      ["Then", "Shock again; adrenaline every 3 to 5 minutes", "Adrenaline every 3 to 5 minutes; check the rhythm every 2 minutes"],
      ["Still in arrest", "Shock again; amiodarone or lidocaine", "Look for a cause you can treat"]]],
    ["dose", "Drugs (adult, IV or IO)", [
      ["Adrenaline", [["Dose", "1 mg"], ["Repeat", "every 3 to 5 minutes"]]],
      ["Amiodarone", [["First", "300 mg"], ["Second", "150 mg"]]],
      ["Lidocaine", [["First", "1 to 1.5 mg/kg"], ["Second", "0.5 to 0.75 mg/kg"]], "Instead of amiodarone."],
      ["Shock", [["Biphasic", "as the maker says, for example 120 to 200 J; if unknown, the maximum"], ["Monophasic", "360 J"]]]]],
    ["tb", "Causes you can reverse", ["H", "T"], [["Low blood volume", "Tension pneumothorax"], ["Low oxygen", "Tamponade"], ["Acidosis", "Toxins"], ["Low or high potassium", "Clot in the lungs"], ["Hypothermia", "Clot in the coronary arteries"]]]],
  cmp: [
    ["First adrenaline in VF", "Uses the American 2020 chart: after the second shock", "Europe 2025: after the **third** shock. America 2025: after the first shocks fail", "Either is accepted. Do not delay the shock for the drug", "diff", ["erc25", "aha25"]],
    ["First shock energy", "120 to 200 J, as the maker says; maximum if unknown", "Europe: at least 150 J. America: as the maker says", "Know your machine. If unsure, use the highest setting", "same", ["erc25", "aha25"]],
    ["CPR ratio, depth and rate", "30 to 2, at least 5 cm, 100 to 120 a minute", "The same numbers", "No change", "same", ["aha25b"]],
    ["After the pulse returns", "Not described", "Oxygen 94 to 98%, mean pressure at least 65 mmHg, prevent fever", "Add these three, then arrange transfer", "adds", ["erc25", "aha25"]]],
  flag: ["The charts are the American Heart Association’s **2020** charts. New ones came out in October 2025.", "There is no chart for children here. Use the Emergency medicine booklet, chapter 3C, or the child chapters."],
  rel: [["arrest-adult", "Cardiac arrest, adults"], ["post-cardiac-arrest-care", "Care after cardiac arrest"], ["postarrest-child", "Care after arrest, children"]] },

{ id: "poison", pg: "10–17", pdf: 33, t: "Any poisoning: first steps and the toxic patterns",
  one: ["Treat the **patient before the poison**: ABCDE first. Then remove the poison, and ask if there is an antidote. The pattern of pupils, skin and pulse often tells you the drug group."],
  b: [
    ["s", "Ask", ["What, how much and when", "Every medicine in the house, alcohol, herbal and traditional medicine", "Empty strips or bottles, unusual smell"]],
    ["do", "Steps", ["**A, B, C:** airway, breathing, circulation.", "**D:** level of consciousness, and decontaminate.", "**E:** expose, and think about speeding up removal.", "**F:** focused treatment, that is, the antidote."]],
    ["tb", "Tell the pattern", ["Pattern", "Mind", "Pupils", "Pulse and pressure", "Skin and clue"], [
      ["Stimulants (amphetamine, cocaine)", "Agitated", "Large", "High, hot", "**Wet** and warm"],
      ["Anticholinergic (atropine, chlorpheniramine, promethazine, amitriptyline)", "Agitated, confused", "Large", "High, hot", "**Dry** skin and mouth"],
      ["Cholinergic (organophosphate, carbamate, some mushrooms)", "Confused", "Pinpoint", "Slow pulse", "Wet: sweat, saliva, diarrhoea, wheeze"],
      ["Opioid (morphine, tramadol, codeine, heroin)", "Drowsy, coma", "Pinpoint", "Low; **slow breathing**; cold", "Needle marks"],
      ["Sedative (diazepam, midazolam)", "Drowsy, confused", "**Normal**", "Low", "Dry"]]],
    ["tb", "Smells that help", ["Smell", "Think of"], [["Acetone", "Alcohol, isopropyl alcohol, chloroform, aspirin"], ["Bitter almonds", "Cyanide"], ["Garlic", "Organophosphate, phosphorus"], ["Rotten eggs", "Hydrogen sulphide"]]],
    ["tb", "Remove the poison", ["Where", "How"], [
      ["Skin", "Take off clothes; plenty of water, or soap and water"],
      ["Eyes", "Flush with water or saline for 20 minutes"],
      ["Stomach: charcoal", "1 g/kg, only if the poison binds to charcoal and was taken **within 1 hour**"],
      ["Stomach: lavage", "May be considered when charcoal does not bind the poison"],
      ["Speed up removal", "Repeated charcoal, making the urine alkaline, dialysis. Not routine; needs close monitoring"]]]],
  cmp: [
    ["Charcoal", "1 g/kg within 1 hour", "Most useful within 1 to 2 hours; repeated doses for a few drugs. Useless for acids, alkalis, alcohols, iron and lithium", "Give it early, and only if the airway is safe", "same", ["msdgen"]],
    ["Stomach washout", "May be considered when charcoal does not bind the poison", "Rarely done: early, possibly fatal dose, no other treatment. No proven benefit and a risk of aspiration", "Do not do it routinely", "diff", ["msdgen"]]],
  rel: [["poisoning-adult", "Poisoning, adults"], ["poisoning-child", "Poisoning, children"]] },

{ id: "stim", pg: "12–13", pdf: 35, t: "Stimulant and anticholinergic poisoning",
  one: ["Both make the patient **agitated, hot and fast, with large pupils**. Touch the skin: **wet means a stimulant, dry means anticholinergic**. Treatment is supportive, with diazepam."],
  b: [
    ["tb", "Tell them apart", ["", "Stimulant", "Anticholinergic"], [
      ["Common causes", "Amphetamine, methamphetamine, cocaine", "Atropine, chlorpheniramine, diphenhydramine, promethazine, amitriptyline"],
      ["Skin", "Sweating, warm, flushed", "Warm but dry"],
      ["Both", "Agitation, fits, high pressure, fast pulse, large pupils", "The same, with confusion and fever"]]],
    ["do", "What to do", ["ABCDE.", "Supportive care. The guideline gives no specific antidote.", "Severe agitation or fits: **IV diazepam 10 mg** (adult).", "Amitriptyline or another tricyclic: go to the tricyclic page, because bicarbonate can save the heart."]]],
  cmp: [
    ["Stimulant: first drug", "IV diazepam 10 mg for severe agitation or fits", "IV benzodiazepine first, repeated until agitation, fits, fast pulse and high pressure settle", "One 10 mg dose may not be enough. Repeat with monitoring", "adds", ["msdamp"]],
    ["High temperature", "Not mentioned", "Cool from outside, for example an ice bath or wet skin with a fan", "Measure the temperature and cool early", "adds", ["msdamp"]]],
  rel: [["stimulant-toxicity", "Stimulant poisoning"], ["anticholinergic-toxidrome", "Anticholinergic poisoning"]] },

{ id: "op", pg: "13–14", pdf: 36, t: "Pesticide poisoning (organophosphate, carbamate)",
  one: ["**Wet, small pupils, slow pulse, wheeze** after contact with farm chemicals. Give **atropine and repeat every 5 minutes until the chest is dry**. Remove soaked clothes."],
  b: [
    ["s", "Recognise it", ["Tears, sweat, saliva, vomiting, diarrhoea, urine loss", "Pinpoint pupils and slow pulse", "Wheeze and wet lungs"]],
    ["do", "What to do", ["ABCDE.", "Take off all soaked clothes and wash the skin.", "Atropine now, repeated until the secretions clear.", "Then pralidoxime."]],
    ["dose", "Drugs (IV)", [
      ["Atropine", [["Adult", "2 to 5 mg"], ["Child", "0.05 mg/kg"], ["Repeat", "every 5 minutes until the secretions clear"]], "The dry chest is the target, not the pupils."],
      ["Pralidoxime", [["Adult", "1 to 2 g over 15 to 30 minutes, then 0.5 to 1 g an hour"], ["Child", "20 to 50 mg/kg, then 10 to 20 mg/kg an hour"]]]]]],
  cmp: [
    ["Atropine: how to go up", "The same dose every 5 minutes", "Start 1 to 3 mg and **double it every 3 to 5 minutes**. Some patients need grams", "Double the dose if the chest is still wet after 5 minutes", "diff", ["edd08", "msdop"]],
    ["Atropine: child", "0.05 mg/kg", "0.05 mg/kg", "No change", "same", ["msdop"]],
    ["Pralidoxime infusion, adult", "0.5 to 1 g an hour", "8 mg/kg an hour, which is about 0.5 g an hour at 60 kg", "Use the lower end. It helps weakness and never replaces atropine", "same", ["msdop"]]],
  rel: [["pesticide-poisoning", "Pesticide and rat poison"], ["poisoning-adult", "Poisoning, adults"]] },

{ id: "opioid", pg: "14–16", pdf: 37, t: "Opioid and sedative overdose",
  one: ["**Pinpoint pupils and slow breathing: opioid.** Breathe for the patient, then give naloxone. **Normal pupils and drowsy: sedative.** Support breathing. Flumazenil only if health staff gave the drug."],
  b: [
    ["s", "Both can show", ["Drowsiness to coma, slow breathing", "Low pressure, slow pulse, low temperature"]],
    ["dose", "Drugs (adult)", [
      ["Naloxone (opioid)", [["Dose", "0.4 to 2 mg IV, IM or SC"], ["Repeat", "every 3 minutes"], ["Most", "10 mg in total"]], "The aim is normal breathing, not a fully awake patient."],
      ["Flumazenil (benzodiazepine)", [["Dose", "0.2 mg IV"]], "**Only** when the benzodiazepine was given by health staff."]]],
    ["p", "Low pressure", "Give normal saline or Ringer’s lactate."]],
  cmp: [
    ["Naloxone dose", "0.4 to 2 mg every 3 minutes", "Breathing: 0.4 mg steps every 2 to 3 minutes. **Not breathing: 2 mg at once.** Child under 20 kg: 0.1 mg/kg", "Ventilate first. Use small steps in people who take opioids every day", "adds", ["msdopi"]],
    ["Flumazenil", "Only after benzodiazepine given in care", "The same. It can cause fits if a tricyclic was also taken or the patient is dependent", "Never use it to wake an unknown overdose", "same", ["msdspec"]]],
  flag: ["No naloxone dose for children is given.", "Naloxone wears off sooner than most opioids. The guideline does not give an observation time; see the opioid chapter."],
  rel: [["opioid-overdose", "Opioid overdose"], ["benzodiazepine-overdose", "Benzodiazepine overdose"]] },

{ id: "apap", pg: "17–18", pdf: 40, t: "Paracetamol poisoning",
  one: ["**150 mg/kg or more is a toxic dose.** The patient can look well for a day or two while the liver is being damaged. **Start acetylcysteine early.** If you do not have it, refer now."],
  b: [
    ["tb", "What happens over time", ["Time", "What you see"], [["0 to 24 hours", "Nausea, vomiting, no appetite"], ["24 to 48 hours", "Feels well, but AST and ALT rise"], ["72 to 96 hours", "Liver damage: jaundice, bleeding, confusion"], ["4 to 14 days", "Recovery or death"]]],
    ["do", "What to do", ["Within 1 hour of a toxic dose: activated charcoal.", "Toxic dose: start acetylcysteine as soon as possible.", "No acetylcysteine at your centre: refer.", "Any sign of liver damage: refer."]],
    ["dose", "Acetylcysteine (IV, in dextrose 5%)", [
      ["Bag 1", [["Dose", "150 mg/kg"], ["In", "200 mL"], ["Over", "1 hour"]]],
      ["Bag 2", [["Dose", "50 mg/kg"], ["In", "500 mL"], ["Over", "4 hours"]]],
      ["Bag 3", [["Dose", "100 mg/kg"], ["In", "500 mL"], ["Over", "16 hours"]], "Total 300 mg/kg in 21 hours."]]]],
  cmp: [
    ["Who to treat", "Ingested 150 mg/kg or more", "Blood level at 4 hours or later against a line: UK 100 mg/L, Australia and US 150 mg/L", "Use the level if your lab has it. If not, or if the time is unknown, treat on the dose", "adds", ["anz20", "msdapap"]],
    ["Regimen", "Three bags over 21 hours", "The same three-bag scheme is still used; newer 12-hour and two-bag schemes cause fewer reactions", "The Bhutan regimen is valid", "same", ["msdapap", "snap14"]],
    ["Bag 3 volume", "500 mL", "The MSD Manual gives 1000 mL", "Less fluid is needed in small children. Follow your hospital’s chart", "diff", ["msdapap"]]],
  flag: ["The bag volumes are for adults. The guideline gives **no smaller volumes for children**; full volumes can overload a small child."],
  rel: [["paracetamol-poisoning", "Paracetamol poisoning"]] },

{ id: "aspirin", pg: "18–19", pdf: 41, t: "Aspirin (salicylate) poisoning",
  one: ["**Over 150 mg/kg is toxic.** Ringing ears, fast breathing and vomiting are the clue. Make the **urine** alkaline with bicarbonate; severe cases need dialysis, so refer early."],
  b: [
    ["s", "Recognise it", ["Ringing in the ears, hearing loss, dizziness", "Nausea, vomiting, unsteady walking", "Fast breathing, sweating, anxiety", "Late: fits, low pressure"]],
    ["do", "What to do", ["ABCDE.", "Within 1 hour: activated charcoal.", "Bicarbonate, then infusion.", "Dialysis when severe.", "Cannot measure pH, or no bicarbonate: refer."]],
    ["dose", "Sodium bicarbonate (IV)", [["Bolus, then infusion", [["Bolus", "1 to 2 mEq/kg"], ["Then", "infusion at twice the maintenance rate"]]]]]],
  cmp: [
    ["pH target", "**Serum** pH above 7.5", "**Urine** pH 7.5 to 8.5", "Aim at the urine pH, and check potassium: low potassium stops the urine becoming alkaline", "diff", ["msdsal"]],
    ["When to dialyse", "Listed, with no criteria", "Severe confusion or fits, kidney or breathing failure, acidosis that persists, or a level over 100 mg/dL (7.25 mmol/L) in acute overdose", "Refer as soon as any of these appears", "adds", ["msdsal"]]],
  flag: ["The target “serum pH above 7.5” looks like a mix-up with urine pH."],
  rel: [["salicylate-poisoning", "Salicylate poisoning"]] },

{ id: "tca", pg: "19", pdf: 42, t: "Tricyclic overdose (amitriptyline)",
  one: ["**Over 10 mg/kg is toxic.** Do an ECG at once. A **wide QRS** or a tall R wave in aVR means the heart is poisoned: give **sodium bicarbonate** and refer."],
  b: [
    ["s", "Recognise it", ["Drowsy or confused, fits", "Fast pulse, low pressure", "ECG: fast rate, wide QRS, R wave at the end of the QRS in aVR"]],
    ["do", "What to do", ["ABCDE.", "ECG if available.", "Bicarbonate for heart signs.", "Fits: IV diazepam 10 mg.", "Refer to a centre that can check sodium and blood gas."]],
    ["dose", "Sodium bicarbonate (IV)", [["Bolus, then infusion", [["Bolus", "1 to 2 mEq/kg"], ["Then", "0.5 to 1 mEq/kg an hour"]]]]]],
  cmp: [
    ["Bicarbonate", "1 to 2 mEq/kg, then infusion", "0.5 to 2 mEq/kg, repeated until the QRS narrows; keep blood pH above 7.45", "Repeat the bolus while the QRS is wide", "same", ["msdspec"]],
    ["Pressure stays low", "Not described", "Noradrenaline; lipid emulsion considered in severe poisoning", "Discuss with the referral hospital", "adds", ["msdspec"]]],
  rel: [["tricyclic-overdose", "Tricyclic overdose"]] },

{ id: "co", pg: "19–20", pdf: 42, t: "Carbon monoxide poisoning",
  one: ["Headache and vomiting in a **closed room with a charcoal fire or bukhari**. Take them out and give **100% oxygen**."],
  b: [
    ["s", "Recognise it", ["Headache, nausea, vomiting", "Confusion, agitation, visual trouble", "Weakness on one side, coma", "Others in the same house are ill too"]],
    ["do", "What to do", ["Get out into fresh air, and keep yourself safe.", "ABCDE.", "100% oxygen."]]],
  cmp: [
    ["Oxygen", "100% oxygen", "100% oxygen through a non-rebreather mask", "Keep going until the symptoms are gone", "same", ["msdco"]],
    ["Pressure chamber", "Not mentioned", "Considered after loss of consciousness, heart signs, or in pregnancy. The benefit is debated", "Discuss it only where a chamber can be reached safely", "adds", ["msdco"]]],
  flag: ["The guideline does not warn that a **normal SpO₂ reading does not exclude** carbon monoxide: most pulse oximeters cannot tell the difference."],
  rel: [["carbon-monoxide", "Carbon monoxide poisoning"]] },

{ id: "methanol", pg: "20–21", pdf: 43, t: "Methanol and antifreeze (ethylene glycol)",
  one: ["**Blurred vision, fast breathing and confusion after home-made or industrial alcohol: think methanol.** Block it with fomepizole or ethanol, correct the acid, and refer for dialysis."],
  b: [
    ["tb", "Tell them apart", ["", "Methanol", "Ethylene glycol"], [
      ["Found in", "Windscreen fluid, solvents, photocopy fluid, antifreeze", "Brake fluid, engine coolant"],
      ["Turns into", "Formic acid", "Glycolic and oxalic acid"],
      ["Clue", "**Visual trouble**, belly pain, unsteady", "**Little urine**, spasms, high pressure"],
      ["Both", "Confusion, fast breathing", "Confusion, breathless"]]],
    ["do", "What to do", ["ABCDE.", "Correct acidosis: IV fluid and IV sodium bicarbonate.", "Block the toxic products with fomepizole, or ethanol by mouth.", "Dialysis."]],
    ["dose", "Fomepizole (IV)", [["Load, then repeat", [["Load", "15 mg/kg over 30 minutes"], ["Then", "10 mg/kg every 12 hours, 4 doses"]]]]]],
  cmp: [
    ["Fomepizole", "15 mg/kg, then 10 mg/kg every 12 hours", "The same", "No change", "same", ["msdspec"]],
    ["Ethanol", "By mouth, **no dose given**", "10% ethanol IV: 10 mL/kg over 1 hour, then 1 to 2 mL/kg an hour, to keep the blood level near 100 mg/dL", "Take expert advice; watch glucose, above all in children", "adds", ["msdspec"]]],
  rel: [["toxic-alcohol-poisoning", "Toxic alcohol poisoning"]] },

{ id: "acid", pg: "22", pdf: 45, t: "Swallowed or splashed acid and alkali",
  one: ["**Do not make them vomit. No charcoal. No washout. Do not neutralise.** Flush the eyes, protect the airway, and refer if the patient drools or cannot swallow."],
  b: [
    ["tb", "Where it is found", ["Acid", "Alkali"], [["Car batteries, rust remover, metal cleaner, disinfectant", "Drain opener, bleach, detergent, industrial cleaner"]]],
    ["do", "What to do", ["ABCDE.", "Eyes: flush with plenty of saline and refer to an eye doctor.", "Swallowed: nothing to neutralise, no charcoal, no stomach tube washout.", "Breathed in, or trouble breathing: refer where intubation and ventilation are possible."]],
    ["ref", "Refer", ["Marked drooling, trouble or pain on swallowing", "Breathing trouble after breathing it in", "Any eye splash"]]],
  cmp: [
    ["Charcoal, vomiting, neutralising", "All forbidden", "All contraindicated", "No change", "same", ["msdcaus"]],
    ["Looking inside", "Not mentioned", "Endoscopy when more than a trivial amount was swallowed. **A clean mouth does not rule out a burnt gullet**", "Refer on the history, not on the look of the mouth", "adds", ["msdcaus"]]],
  rel: [["caustic-ingestion", "Acid or alkali ingestion"]] },

{ id: "mushroom", pg: "22–23", pdf: 45, t: "Mushroom poisoning",
  one: ["**Ask when it started.** Sick within 2 hours: usually mild. **Sick after 6 hours: possible liver failure**, so refer even if the patient feels better."],
  b: [
    ["tb", "Time tells the danger", ["Start of illness", "Meaning"], [["Within 2 hours", "Usually mild"], ["After 6 hours", "More serious"]]],
    ["s", "Signs", ["Early: vomiting, diarrhoea, dizziness, euphoria", "Late: jaundice, bleeding, confusion"]],
    ["do", "What to do", ["Within 1 hour: activated charcoal.", "IV fluid. Metoclopramide 10 mg IV for vomiting (adult).", "Blood count, liver, kidney, salts and glucose if you can.", "Wet chest, slow pulse or low pressure: atropine.", "Possible amatoxin: acetylcysteine and silymarin (Silybum marianum).", "Severe: refer."]],
    ["dose", "Atropine for wet, slow patients (IV)", [["Atropine", [["Adult", "0.5 to 1 mg"], ["Child", "0.02 mg/kg"], ["Repeat", "as needed"]]]]]],
  cmp: [
    ["Antidotes for amatoxin", "Acetylcysteine and silymarin", "Acetylcysteine, penicillin and silibinin are all unproven", "Give acetylcysteine: it is available and safe. Never delay referral for it", "diff", ["msdmush"]],
    ["Danger time", "Over 6 hours", "Usually over 5 hours", "Treat 5 hours or more as high risk", "same", ["msdmush"]]],
  flag: ["No dose of acetylcysteine is given for mushrooms. The mushroom chapter uses the paracetamol regimen.", "Between 2 and 6 hours the guideline gives no advice."],
  rel: [["mushroom-poisoning", "Mushroom poisoning"]] },

{ id: "aconite", pg: "23–24", pdf: 46, t: "Aconite (tshendu) and cannabis",
  one: ["**Tingling lips after a wild plant or traditional medicine: aconite.** It kills by heart rhythm, so do an ECG and refer. Cannabis needs calm, supportive care."],
  b: [
    ["s", "Aconite: recognise it", ["Tingling around the mouth and tongue, saliva", "Vomiting, diarrhoea", "Fast pulse, low pressure, irregular rhythm"]],
    ["do", "Aconite: what to do", ["ABCDE.", "ECG. Any abnormal rhythm: refer.", "Treat the rhythm by the American Heart Association charts.", "Within 1 hour: charcoal or washout.", "IV fluid."]],
    ["s", "Cannabis", ["Euphoria or fear, light-headed, dry mouth, red eyes, hungry, confused, pressure may rise", "Treatment: supportive care only"]]],
  flag: ["For aconite, no observation time and no drug of choice are given. The evidence is only case reports; the aconite chapter lists it.", "No international guideline for aconite was found to compare with."],
  rel: [["aconite-poisoning", "Aconite poisoning"], ["cannabis-use", "Cannabis"]] },

{ id: "rat", pg: "25", pdf: 48, t: "Rat poison",
  one: ["**Two different dangers.** Blood thinners cause bleeding days later: check INR. **Zinc or aluminium phosphide** attacks the heart and lungs within hours and has no antidote: refer at once."],
  b: [
    ["s", "Signs", ["Bleeding", "Nausea and vomiting", "Tight chest, breathless, fast pulse"]],
    ["do", "What to do", ["Supportive care.", "PT and INR if available.", "Raised INR **and** bleeding: fresh frozen plasma.", "Bleeding, and no INR or plasma at your centre: refer."]]],
  cmp: [["Bleeding from a blood-thinner rat poison", "Fresh frozen plasma", "**Vitamin K1** until the INR is normal, and plasma if needed", "Give vitamin K as well. Long-acting types can cause bleeding after a single dose", "adds", ["msdspec"]]],
  flag: ["The two types are listed together. Ask for the packet: phosphide needs urgent referral even with a normal INR."],
  rel: [["pesticide-poisoning", "Pesticide and rat poison"], ["warfarin-inr-management", "High INR"]] },

{ id: "snake", pg: "25–26", pdf: 48, t: "Snakebite (short version)",
  one: ["Keep the limb still, do the **20-minute clotting test**, and give **10 vials** of antivenom over 1 hour if there is bleeding, weakness, shock or fast swelling. Use the national snakebite guideline for the full steps."],
  b: [
    ["tb", "Two main patterns", ["Vipers", "Cobra and krait"], [["Bleeding, pain and swelling at the bite", "Drooping eyelids, weakness, trouble breathing"]]],
    ["red", "Give antivenom if any of these", ["Blood does not clot in 20 minutes", "Drooping eyelids or breathing weakness", "Low pressure, fainting, abnormal rhythm", "Dark or bloody urine", "Swelling of more than half the limb within 48 hours (no tourniquet), or spreading fast within hours", "A large tender lymph node draining the limb"]],
    ["dose", "Antivenom", [["Polyvalent antivenom", [["Dose", "10 vials, for adults and children"], ["Mix", "each vial in 10 mL water, then into 200 mL saline"], ["Give", "IV over 1 hour"]], "Watch closely for anaphylaxis, with adrenaline drawn up."]]]],
  cmp: [["First dose", "10 vials", "In a Nepal trial of cobra and krait bites, 2 and 10 vials had similar outcomes", "Follow the national dose of 10 vials", "same", ["nepal17"]]],
  flag: ["This section says to **remove any tourniquet**. The national snakebite guideline says **not** to release it until antivenom and resuscitation are ready. Follow the snakebite guideline.", "It does not say that children get the same dose; the snakebite guideline does."],
  rel: [["snakebite-adult", "Snakebite"]] },

{ id: "ana", pg: "26–28", pdf: 49, t: "Anaphylaxis",
  one: ["Sudden breathing trouble or low pressure after a sting, food or drug, **even without a rash**. Give **adrenaline 0.5 mL of 1 in 1000 into the outer thigh now**. Repeat every 5 minutes if needed."],
  b: [
    ["s", "Diagnose it when", ["Skin signs come on fast **with** breathing trouble, low pressure or severe gut symptoms, or", "Low pressure, wheeze or throat swelling follows a likely trigger, even with no skin signs"]],
    ["do", "What to do", ["Stop the trigger.", "Adrenaline IM, front and outer side of the thigh.", "Airway, breathing, circulation.", "Repeat adrenaline every 5 minutes if not better.", "Then the extra drugs below."]],
    ["dose", "Drugs (adult)", [
      ["Adrenaline 1 in 1000", [["Dose", "0.5 mL (0.5 mg) IM"], ["Repeat", "every 5 minutes"]]],
      ["Salbutamol", [["For", "wheeze"], ["Dose", "5 mg nebulised"]]],
      ["Promethazine", [["For", "skin signs"], ["Dose", "10 mg IV or IM, slowly"]]],
      ["Hydrocortisone", [["Dose", "100 mg IV"]]]]]],
  cmp: [
    ["Adrenaline", "0.5 mg IM, every 5 minutes", "0.5 mg IM (0.01 mg/kg), every 5 minutes", "No change. Never delay it for other drugs", "same", ["wao20", "rcuk21"]],
    ["Children", "No dose here", "0.01 mg/kg. UK bands: 6 to 12 years 0.3 mg; 6 months to 6 years 0.15 mg", "Use weight when you know it", "adds", ["rcuk21", "eaaci21"]],
    ["Steroid", "Hydrocortisone 100 mg to prevent a second reaction", "Not routine; only for resistant cases or asthma", "Do not let it delay adrenaline or fluid", "diff", ["rcuk21"]],
    ["Antihistamine", "Promethazine IV or IM", "Not part of emergency treatment; a non-sedating tablet later for itch", "Injection can lower the pressure. Give it only once stable", "diff", ["rcuk21"]],
    ["Watching time", "Not given", "6 hours after one good response; 12 hours after 2 or more doses or a severe reaction", "Use the UK times", "adds", ["rcuk21"]]],
  flag: ["The two diagnostic boxes are pictures with spelling errors in the original. The wording above follows the World Allergy Organization 2020 source it cites."],
  rel: [["anaphylaxis-adult", "Anaphylaxis, adults"], ["anaphylaxis-child", "Anaphylaxis, children"]] },

{ id: "trauma", pg: "28–33", pdf: 51, t: "Major injury: the first survey",
  one: ["Find and fix what kills first, **within 5 minutes**: airway with the neck held still, breathing, bleeding, brain, then expose and keep warm. **Tranexamic acid 1 g within 3 hours** if bleeding."],
  b: [
    ["tb", "Survey and act", ["Step", "Find", "Do"], [
      ["Airway and neck", "Not talking, stridor, gurgling, broken face or neck", "Clear the mouth, **jaw thrust**, airway tube. Hold the neck still: hands, collar, or sandbags and tape"],
      ["Breathing", "Count the rate. Flail chest, open wound, quiet side, shifted windpipe, full neck veins", "Oxygen, bag-valve-mask. **Decompress a tension pneumothorax at once.** Three-sided dressing on a sucking wound"],
      ["Circulation", "Fast pulse, slow capillary refill, pale, cold, confused, little urine", "Two wide cannulas (14 to 16 G), cross-match, saline or Ringer’s lactate, press or tourniquet. Blood if still in shock after fluid"],
      ["Disability", "AVPU, GCS, pupils, glucose", "GCS under 8: transfer for airway care. Unequal pupils: transfer for scan. Low glucose: dextrose 25%"],
      ["Exposure", "Undress, log-roll, look at the back", "Take off wet clothes and cover: prevent cold"]]],
    ["dose", "Tranexamic acid (adult)", [["Tranexamic acid", [["Dose", "1 g IV"], ["When", "within 3 hours of the injury"]]]]],
    ["tb", "SAMPLE history", ["Letter", "Ask"], [["S", "Signs and symptoms"], ["A", "Allergies"], ["M", "Medicines"], ["P", "Past illness"], ["L", "Last meal or drink"], ["E", "Events around the injury"]]],
    ["tb", "Glasgow Coma Scale", ["Score", "Eyes", "Speech", "Movement"], [["6", "", "", "Obeys"], ["5", "", "Orientated", "Localises pain"], ["4", "Open by themselves", "Confused", "Pulls away"], ["3", "To speech", "Wrong words", "Bends abnormally"], ["2", "To pain", "Sounds only", "Straightens"], ["1", "None", "None", "None"]]]],
  cmp: [
    ["First step", "Airway", "Stop massive outside bleeding first (xABCDE)", "Tourniquet first for a spurting limb", "diff", ["atls11"]],
    ["Fluid while bleeding", "Saline or Ringer’s lactate, then blood", "As little clear fluid as possible; **blood early**. UK: no clear fluid in hospital for active bleeding", "Small boluses only until blood arrives", "diff", ["nice39", "eutr23"]],
    ["Pressure target", "Not given", "Systolic 80 to 90 until bleeding stops. **Not if the head is injured**: keep it higher", "Do not chase a normal pressure before bleeding is controlled", "adds", ["eutr23"]],
    ["Tranexamic acid", "1 g within 3 hours", "1 g over 10 minutes, then 1 g over 8 hours; start within 3 hours", "Add the second gram. Child: 15 mg/kg (most 1 g)", "adds", ["eutr23", "rcpchtxa"]]],
  flag: ["It lists “**decreased** capillary refill time” as a sign of shock. It should say **prolonged**: over 3 seconds in its own ABCDE section.", "The table of coma scores is wrongly titled “Features suggestive of shock”."],
  rel: [["trauma-adult", "Major trauma, adults"], ["trauma-child", "Major trauma, children"]] },

{ id: "second", pg: "33–35", pdf: 56, t: "Major injury: head-to-toe check",
  one: ["Only **after** the first survey is safe. Go from the scalp to the toes, front and back, and match each finding to a test."],
  b: [["tb", "Head to toe", ["Area", "Look for", "Tests if available"], [
      ["Skull and brain", "Wounds, dents, GCS, pupils", "CT head"],
      ["Spine", "Deformity, tenderness, movement and feeling in the limbs", "X-ray, CT or MRI of the spine"],
      ["Face", "Bite does not fit, grating, loose teeth", "X-ray or CT of the face"],
      ["Neck", "Wound, swelling, a noise over the artery, air under the skin", "Laryngoscopy, endoscopy, angiography"],
      ["Chest", "Bruise, tender ribs, one side moving badly, quiet lung, muffled heart", "X-ray, ultrasound, CT, bronchoscopy"],
      ["Belly", "Bruise, tender", "Ultrasound, CT"],
      ["Pelvis", "Tender or unstable; look at the perineum", "X-ray, CT of kidneys and bladder"],
      ["Limbs", "Swelling, wrong shape, tense muscle, **pulse and nerves beyond the injury**", "X-ray, Doppler"]]]],
  flag: ["It advises feeling the pelvis for stability. Do it **once and gently** at most, because repeated pressing can restart bleeding; if you suspect a fracture, put the binder on first."],
  rel: [["trauma-adult", "Major trauma, adults"]] },

{ id: "head", pg: "35–36", pdf: 58, t: "Head injury",
  one: ["The second hit is what you can prevent: **no low oxygen, no low pressure**. Head up 30°. **GCS 12 or less: refer** for a scan."],
  b: [
    ["red", "Danger signs", ["Getting sleepier, vomiting, a fit", "Unequal pupils", "Bleeding from ear or nose, bruises around the eyes or behind the ear", "Loss of consciousness"]],
    ["tb", "By GCS", ["GCS", "Group", "Do"], [["13 to 15", "Mild", "Observe"], ["9 to 12", "Moderate", "Refer for scan and care"], ["8 or less", "Severe", "Protect the airway and refer"]]],
    ["do", "What to do", ["ABCDE. Record GCS and pupils, and repeat.", "Head of bed up 30°.", "Oxygen if SpO₂ is under 90%.", "Keep systolic pressure over 100, with 0.9% saline.", "Pain relief. Stitch bleeding wounds.", "Glucose, blood count, salts, kidney tests. CT if indicated."]]],
  cmp: [
    ["Oxygen", "Give under 90%", "Keep 94 to 98%", "Start oxygen earlier than the guideline says", "diff", ["nice232"]],
    ["Lowest pressure", "Systolic over 100", "At least 100 at 50 to 69 years; at least **110** at 15 to 49 and over 70", "Use 110 for young adults and the old", "diff", ["btf16"]],
    ["Who needs a CT", "“If indicated”", "Rules: UK or Canadian for adults, PECARN for children", "A mild head injury can still need a scan. Use a rule", "adds", ["nice232", "pecarn"]],
    ["Tranexamic acid", "Not mentioned", "In CRASH-3, given within 3 hours, it lowered head-injury deaths in mild and moderate cases", "Consider 1 g if it is under 3 hours and GCS is 9 or more", "adds", ["crash3"]]],
  flag: ["Severe is written as “below 8” and moderate as 9 to 12, so **8 falls in no group**. GCS 8 is severe."],
  rel: [["headinjury-adult", "Head injury, adults"], ["headinjury-child", "Head injury, children"]] },

{ id: "chest", pg: "37–38", pdf: 60, t: "Chest injury",
  one: ["**Tension pneumothorax is a bedside diagnosis: decompress before any X-ray.** Refer every chest injury to a centre with airway and ventilator support."],
  b: [
    ["red", "Danger signs", ["Quiet lung on one side with low pressure and full neck veins", "Sucking wound", "Part of the chest moving the wrong way (flail)", "Air under the skin"]],
    ["do", "What to do", ["ABCDE, oxygen.", "Tension: needle decompression now.", "Sucking wound: dressing taped on three sides.", "Good pain relief, so that the patient can breathe and cough.", "X-ray, blood count, cross-match. CT if needed.", "Transfer."]]],
  cmp: [["Tension pneumothorax", "Needle", "If you are trained, open with a finger (thoracostomy). Needle otherwise", "Needle at the 4th or 5th space, front of the mid-armpit line, or the 2nd space in the mid-collarbone line; then a chest drain", "adds", ["nice39", "atls11"]]],
  rel: [["thoracic-trauma", "Chest trauma"], ["rib-fractures", "Rib fractures"]] },

{ id: "belly", pg: "38–40", pdf: 61, t: "Belly and pelvic injury",
  one: ["Nothing by mouth, IV fluid, eFAST. **Never pull out an object and never push bowel back in.** Think of a broken pelvis in every case."],
  b: [
    ["do", "What to do", ["ABCDE. Nothing by mouth. Pain relief.", "IV fluid if the pressure is low. Cross-match.", "eFAST; CT if indicated.", "**Bowel outside:** cover with gauze wet with saline. Do not push it in.", "**Object in place:** leave it, hold it still, give tetanus toxoid.", "**Pelvis:** X-ray if available, and a binder at the level of the hip bones (greater trochanters)."]],
    ["ref", "Refer to a place that can operate", ["Blunt injury and unstable, or free fluid on eFAST", "**Every** stab or gunshot wound of the belly"]]],
  rel: [["abdominal-trauma", "Abdominal trauma"]] },

{ id: "special", pg: "40–41", pdf: 63, t: "Injury in children and in pregnancy",
  one: ["The steps are the same as in adults. **Children crash late and fast.** In late pregnancy, **move the womb to the left** and treat the mother first."],
  b: [
    ["s", "Children", ["Large head and small airway: head injury is common, and the airway is harder", "Little blood volume: small losses cause shock", "May not be able to tell you what hurts", "Call a surgeon, a children’s surgeon if possible, from the start"]],
    ["s", "Pregnancy", ["The growing womb is easily hurt", "Injury can start early labour", "A blow to the belly can separate the placenta", "Lying flat presses on the main vein: tilt the bed to the left or push the womb over by hand"]]],
  cmp: [
    ["Tranexamic acid in children", "No dose", "15 mg/kg (most 1 g) over 10 minutes, then 2 mg/kg an hour; within 3 hours", "Give it in a bleeding child", "adds", ["rcpchtxa"]],
    ["Scanning children", "Not described", "No routine whole-body CT; scan what the examination points to", "Fewer scans, chosen well", "adds", ["nice39"]]],
  flag: ["Nothing is said about **anti-D** for a Rh-negative mother, or about watching the baby’s heart after a blow to the belly. Ask the obstetric team about both."],
  rel: [["trauma-child", "Major trauma, children"]] },

{ id: "altitude", pg: "41–42", pdf: 64, t: "High altitude illness",
  one: ["Above 2400 m, **headache plus feeling ill is mountain sickness until proven otherwise**: stop going up. **Confused, unsteady, or breathless at rest: go down now.**"],
  b: [
    ["tb", "Three illnesses", ["Illness", "Recognise it", "Treat (adult)"], [
      ["Acute mountain sickness (AMS)", "Headache **and** one of: poor appetite, vomiting, poor sleep, dizziness, tiredness", "Stop, rest. Acetazolamide 250 mg twice a day. Severe: dexamethasone 4 mg 4 times a day. Go down"],
      ["Lung oedema (HAPE)", "Breathless **at rest**, cough, tight chest, fast pulse, fever, low oxygen", "**Go down at once.** Oxygen. Nifedipine 20 mg 3 times a day"],
      ["Brain oedema (HACE)", "AMS **plus** confusion, unsteady walking or a fit", "**Go down at once.** Dexamethasone 8 mg, then 4 mg 4 times a day. Oxygen. Pressure bag if they cannot go down"]]]],
  cmp: [
    ["Nifedipine for HAPE", "20 mg 3 times a day", "30 mg slow-release twice a day, only if descent and oxygen are not possible", "Descent and oxygen come first. Never use quick-release capsules under the tongue", "diff", ["wms24"]],
    ["Dexamethasone", "HACE 8 mg, then 4 mg 4 times a day", "The same", "No change", "same", ["wms24"]],
    ["Prevention", "Not given here", "Go up slowly. Acetazolamide 125 mg twice a day from the day before", "Offer it to people going high fast", "adds", ["wms24"]],
    ["Height", "From 2400 m (8000 ft)", "Usually from 2500 m; sometimes lower", "No real difference", "same", ["wms24"]]],
  flag: ["No doses for children. The altitude chapter gives them."],
  rel: [["altitude-adult", "High altitude illness"]] },

{ id: "burns", pg: "43–47", pdf: 66, t: "Burns",
  one: ["Cool with running water, cover, treat pain. Work out the **burnt area**. Deep burns need Ringer’s lactate: **4 mL × kg × % burn in 24 hours, half in the first 8 hours**. Know who to refer."],
  b: [
    ["tb", "How deep?", ["Depth", "Looks like"], [["Top layer only", "Red, dry, painful, no blisters"], ["Part of the lower layer", "Red, moist, blisters, **very painful**"], ["Whole skin", "White, waxy or black, dry"], ["Below the skin", "Reaches muscle or bone"]]],
    ["p", "How large?", "Use the rule of nines, with the child version for children. For scattered burns, the patient’s own palm is about 1%. **Do not count plain redness.**"],
    ["tb", "Rule of nines, % of the skin", ["Part", "Adult", "Child"], [["Head and neck", "9", "**18**"], ["Each arm", "9", "9"], ["Chest and belly, front", "18", "18"], ["Back", "18", "18"], ["Each leg", "18", "**14**"], ["Between the legs", "1", "–"]]],
    ["s", "Tests", ["Top layer only: none. Blisters: usually none", "Large blistered burn, or whole skin and deeper: blood count, kidney, salts"]],
    ["do", "First care", ["Take off clothes and jewellery. Running water on the burn for pain.", "Look for burnt nose hair, soot in the throat or swollen lips: the **airway** may close.", "Pain relief from the table below.", "Tetanus protection.", "Leave intact blisters. Dress with silver sulfadiazine. Raise the limb.", "Food, and support for the mind."]],
    ["p", "Fluid (Parkland)", "4 mL × weight (kg) × % burn = Ringer’s lactate for 24 hours. Half in the first 8 hours, the rest in the next 16. **Example:** 60 kg with 20% burn = 4800 mL; 2400 mL in the first 8 hours, that is 300 mL an hour. Count the 8 hours **from the burn**, not from arrival."],
    ["dose", "Pain relief", [
      ["Paracetamol", [["Adult", "1 g by mouth, every 8 hours"], ["Child", "15 mg/kg, every 8 hours"]]],
      ["Ibuprofen", [["Adult", "400 mg by mouth, every 8 hours"], ["Child over 6 months", "5 mg/kg, every 8 hours"]]],
      ["Diclofenac", [["Adult", "75 mg IM, every 8 hours"], ["Over 12 years", "25 mg IM, every 8 hours"]]],
      ["Morphine", [["Adult", "0.1 mg/kg IV, every 4 to 6 hours"], ["Child", "0.1 mg/kg IV, every 6 hours"]]],
      ["Pethidine", [["Adult", "50 mg IM, every 8 hours"]]]]],
    ["ref", "Refer", ["Child over 10%, adult over 15%", "Any full-thickness burn", "Face, hands, feet, genitals, perineum or a large joint", "All the way round a limb or the chest", "Smoke breathed in", "With other injuries, diabetes or kidney failure", "Infected burn"]]],
  cmp: [
    ["Starting fluid", "4 mL/kg/% for everyone", "America: 2 mL/kg/% in adults, 3 in children, then adjust", "The formula is only a start. **Adjust to urine**: 0.5 mL/kg an hour in adults, 1 in children under 30 kg", "diff", ["atls11", "msdburn"]],
    ["Measuring scattered burns", "The patient’s palm is about 1%", "The **whole open hand**, with the fingers, is about 1%", "Use palm **and** fingers. The palm alone counts too little per hand, so you would overestimate the burn", "diff", ["msdburn"]],
    ["Children: maintenance", "Not mentioned", "Add normal maintenance fluid, because small children become hypoglycaemic", "Add it, with glucose, in small children", "adds", ["msdburn"]],
    ["Antibiotics", "One antibiotic to prevent infection (cloxacillin or metronidazole)", "**No** routine antibiotic; treat proven infection", "Do not give one just because there is a burn", "diff", ["isbi16"]],
    ["Dressing", "Silver sulfadiazine", "Simple non-stick dressing for shallow burns; silver for deep ones. Clean and dry only, if the patient is about to be transferred", "Keep silver cream off before transfer: it hides the depth", "diff", ["isbi16", "msdburn"]]],
  flag: [
    "**The two rule-of-nines drawings have their titles swapped** (page 45): “for children” stands over the adult, and the other way round. Our table has the right numbers: a child has a large head and short legs.",
    "**Metronidazole for children is printed as “7.5 mg”**, by vein and by mouth. The unit “/kg” is missing: Bhutan’s formulary gives 7.5 mg/kg every 8 hours. Do not use it as printed.",
    "**Cloxacillin for children is printed as “50–100 mg/kg, 6 hourly”**, unclear if per dose or per day. Bhutan’s formulary (2022) gives 50 mg/kg every 6 hours for severe staphylococcal infection.",
    "The depth table calls a burn through the **whole** skin “deep partial thickness”, and keeps “full thickness” for burns into muscle. Most guidelines call both full thickness. The referral rule applies to both."],
  rel: [["burns-adult", "Burns, adults"], ["burns-child", "Burns, children"]] }
];
// comparisons added when the chapter became one page
const more = (id, l) => { const t = topics.find(x => x.id === id); t.cmp = (t.cmp || []).concat(l); };
more("aconite", [["Heart rhythm", "By the American Heart Association charts", "Case reports: **amiodarone or flecainide**; shocks often fail; keep up CPR for long, heart-lung machine where it exists", "Watch the ECG for at least 24 hours. Raw or badly boiled root is the usual reason", "adds", []]]);
more("second", [["When to look again", "Once, after the first survey", "A **third look within 24 hours**, awake and calm: hands, feet and spine are missed most", "Write it as a task in the notes", "adds", ["atls11"]]]);
more("belly", [["Pelvic binder", "At the greater trochanters", "The same; do not roll the patient before it is on", "Too high (at the waist) it does not close the pelvis", "same", ["nice39"]], ["Stab wound of the belly", "Refer all", "Stable, no pain, no bowel outside: a CT and repeated examination can save an operation", "Only where a surgeon can operate at any hour", "diff", ["atls11"]], ["Free fluid and shock", "Refer", "**Straight to the operating room, no CT**", "Phone while the patient is still being treated", "adds", ["nice39"]]]);
more("snake", [["Test does not clot after antivenom", "Not in this short version", "Test again **after 6 hours**; still no clot: a second dose", "The snakebite chapter gives every step", "adds", []]]);
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg1", title: "Emergencies: STG 2024, chapter 1", pdf: "pdf/bt/stg.pdf", topics, old: { "1-1": "abcde", "1-2": "choke", "1-3": "arrest", "1-4": "poison", "1-4-1": "stim", "1-4-3": "op", "1-4-4": "opioid", "1-4-6": "apap", "1-4-7": "aspirin", "1-4-8": "tca", "1-4-9": "co", "1-4-10": "methanol", "1-4-12": "acid", "1-4-13": "mushroom", "1-4-14": "aconite", "1-4-16": "rat", "1-4-17": "snake", "1-4-18": "ana", "1-5": "trauma", "1-5b": "second", "1-5-1": "head", "1-5-2": "chest", "1-5-3": "belly", "1-6": "special", "1-8": "altitude", "1-9": "burns" },
subtitle: "ABCDE, cardiac arrest, poisoning, anaphylaxis, injury, high altitude and burns, compared with the 2025 resuscitation, trauma and poison guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["arrest-adult", "anaphylaxis-adult", "poisoning-adult", "trauma-adult", "burns-adult", "altitude-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>No pulse</h4><p>30 to 2, defibrillator, adrenaline 1 mg.</p></div>
<div><h4>Bad breathing after a sting or drug</h4><p>Adrenaline 0.5 mg into the thigh.</p></div>
<div><h4>Spurting limb</h4><p>Tourniquet before everything.</p></div>
<div><h4>Wet, small pupils, slow pulse</h4><p>Pesticide: atropine until the chest is dry.</p></div>
<div><h4>Small pupils, slow breathing</h4><p>Opioid: breathe for them, naloxone.</p></div>
<div><h4>Paracetamol 150 mg/kg or more</h4><p>Acetylcysteine early.</p></div>
<div><h4>High up and unsteady or confused</h4><p>Go down now.</p></div>
<div><h4>Burn</h4><p>Cool water, area, Ringer’s lactate by the hour.</p></div>
</div>
${chart("Any very sick patient", [e("Safe? Call for help. Spurting blood: tourniquet"), a, d("Answers? Breathes normally? Pulse?"), a, b([
 ["No pulse", e("CPR 30 to 2, defibrillator")],
 ["Pulse, not breathing well", e("Bag and mask, 1 breath every 6 seconds; small pupils: naloxone")],
 ["Pulse and breathing", s("A: talks? suction, jaw thrust"), a, s("B: rate, both sides, saturation: oxygen, wheeze: salbutamol, tension: needle"), a, s("C: pulse, pressure, capillary refill: 2 lines, fluid, blood"), a, s("D: AVPU, pupils, sugar"), a, s("E: undress, temperature, skin; keep warm")]]), a, d("What was found?"), a, b([["Sting, food, drug + breath or pressure", e("Anaphylaxis: adrenaline")], ["Injury", e("Trauma survey")], ["Poison", s("Which pattern?")], ["Fever", e("Sepsis chapter")]]), a, s("Every change: start again at A")])}` },
top("abcde", "", calc("news2calc", "Tool: NEWS2")),
top("choke"),
top("arrest", chart("Cardiac arrest, adult", [e("CPR 30 to 2 at once, at least 5 cm, 100 to 120 a minute"), a, d("Rhythm?"), a, b([
 ["VF or VT without pulse", e("Shock, CPR 2 minutes"), a, e("Shock, CPR 2 minutes, adrenaline 1 mg every 3 to 5 minutes"), a, e("Shock, amiodarone 300 mg, later 150 mg")],
 ["Flat line or PEA", e("Adrenaline 1 mg at once, every 3 to 5 minutes"), a, s("CPR 2 minutes, look at the rhythm")]]), a, d("A cause you can treat? 5 H, 5 T"), a, b([["Pulse back", ok("Oxygen 94 to 98%, mean pressure 65 or more, no fever, ECG, transfer")], ["No pulse", s("Go on, change the person who presses every 2 minutes")]])]), drugs(["adrenaline_im", "adrenaline"]) + calc("arrestadult", "Calculator: cardiac arrest, adults")),
top("poison", chart("Poisoning: which pattern?", [e("ABCDE, sugar, ECG. Ask: what, how much, when?"), a, d("Pupils?"), a, b([
 ["Very small", d("Skin?"), b([["Wet, wheeze, slow pulse", e("Pesticide: atropine")], ["Dry, slow breathing", e("Opioid: bag and mask, naloxone")]])],
 ["Large", d("Skin?"), b([["Wet", s("Stimulant: diazepam, cool")], ["Dry", d("QRS wide?"), b([["Wide", e("Tricyclic: bicarbonate")], ["Normal", s("Anticholinergic: diazepam, cool, catheter")]])]])],
 ["Normal", d("Drowsy?"), b([["Drowsy", s("Sedative or alcohol: airway, sugar")], ["Awake", s("Paracetamol? Aspirin (ears ring, fast breath)? Iron? Take levels")]])]]), a, d("Swallowed within 1 hour, awake, no acid, alkali, petrol or alcohol?"), a, b([["Yes", s("Charcoal 1 g/kg")], ["No", s("No charcoal")]]), a, s("Self-harm? Do not leave alone; see the mental health chapter")]), drugs(["activated_charcoal", "charcoal"], ["naloxone", "naloxone"], ["atropine", "atropine"], ["acetylcysteine", "acetylcysteine"])),
top("stim", "", drugs(["diazepam", "diazepam"])),
top("op", "", drugs(["atropine", "atropine"], ["pralidoxime", "pralidoxime"]) + calc("opatropine", "Calculator: atropine in pesticide poisoning")),
top("opioid", "", drugs(["naloxone", "naloxone"]) + calc("naloxonecalc", "Calculator: naloxone")),
top("apap", "", drugs(["acetylcysteine", "acetylcysteine"], ["activated_charcoal", "charcoal"]) + calc("paracetamolcalc", "Calculator: paracetamol poisoning")),
top("aspirin", "", drugs(["sodium_bicarbonate", "sodium bicarbonate"])),
top("tca", "", drugs(["sodium_bicarbonate", "sodium bicarbonate"], ["diazepam", "diazepam"]) + calc("tcacalc", "Calculator: tricyclic overdose")),
top("co"),
top("methanol"),
top("acid", "", calc("caustictri", "Calculator: acid or alkali")),
top("mushroom", "", drugs(["acetylcysteine", "acetylcysteine"], ["atropine", "atropine"], ["metoclopramide", "metoclopramide"])),
top("aconite"),
top("rat", "", drugs(["vitamin_k", "vitamin K"], ["blood_products", "plasma"])),
top("snake", "", `<p><a class="btn primary" href="#/bt/snake">Open the full snakebite chapter</a></p>`),
top("ana", chart("Anaphylaxis", [e("Sudden: airway, breathing or pressure bad, with or without rash"), a, e("Adrenaline 0.5 mg IM, outer thigh (child 0.01 mg/kg). Lie flat, legs up; breathless: sit"), a, s("Stop the trigger, oxygen, line, fluid 500 to 1000 mL (child 10 mL/kg)"), a, d("After 5 minutes?"), a, b([["Better", s("Watch 6 to 12 hours, tablet against itch, explain, plan")], ["Not better", e("Adrenaline again + fluid"), a, d("Still not after 2 doses?"), b([["Still bad", e("Adrenaline infusion, airway expert, intensive care")], ["Better", s("Watch at least 12 hours")]])]])]), drugs(["adrenaline_im", "adrenaline"], ["salbutamol", "salbutamol"], ["hydrocortisone_iv", "hydrocortisone"], ["promethazine", "promethazine"])),
top("trauma", chart("Major injury, the first 5 minutes", [d("Massive bleeding outside?"), a, b([["Yes", e("Press, tourniquet, pack")], ["No", s("Go on")]]), a, s("A: airway with the neck held still"), a, d("B: one side quiet and shock?"), a, b([["Yes", e("Tension: decompress now")], ["No", s("Oxygen, close a sucking wound on 3 sides")]]), a, d("C: shock?"), a, b([["Yes", e("Find it: outside, chest, belly, pelvis, thigh. Binder, blood, tranexamic acid 1 g, surgeon")], ["No", s("2 lines, cross-match")]]), a, s("D: GCS, pupils, sugar. 8 or less: airway"), a, s("E: undress, roll, keep warm"), a, d("Can you operate here?"), a, b([["Cannot", e("Call and transfer now, not after every test")], ["Can", s("Head-to-toe check, scans")]])]), drugs(["tranexamic_acid", "tranexamic acid"], ["blood_products", "blood products"]) + calc("traumableed", "Calculator: bleeding after an injury")),
top("second"),
top("head", "", drugs(["tranexamic_acid", "tranexamic acid"], ["mannitol", "mannitol"]) + calc("gcs", "Calculator: Glasgow Coma Scale") + calc("pecarn", "Calculator: head injury in children (PECARN)")),
top("chest", "", calc("chesttrauma", "Calculator: chest injury")),
top("belly", "", calc("abdtrauma", "Calculator: belly injury")),
top("special"),
top("altitude", chart("Ill above 2400 m", [d("Confused, unsteady, or breathless at rest?"), a, b([
 ["Confused or unsteady", e("HACE: down now, oxygen, dexamethasone 8 mg, then 4 mg 4 times a day")],
 ["Breathless at rest, cough", e("HAPE: down now, oxygen, keep warm, no effort; nifedipine when neither is possible")],
 ["None", d("Headache and feels ill?"), b([["Yes", s("Mountain sickness: do not go higher, rest, paracetamol, acetazolamide 250 mg twice a day"), a, d("Better in 24 hours?"), b([["Better", ok("Go on slowly")], ["Not better", e("Go down")]])], ["No", s("Look for another reason")]])]]), a, e("Cannot go down: pressure bag, oxygen, dexamethasone, nifedipine")]), drugs(["acetazolamide", "acetazolamide"], ["dexamethasone", "dexamethasone"], ["nifedipine", "nifedipine"]) + calc("lakelouise", "Calculator: Lake Louise score")),
top("burns", chart("Burn, first hours", [s("Stop the burning. Running water 20 minutes, useful up to 3 hours; keep the person warm"), a, d("Soot, hoarse, burnt nose hair, closed room?"), a, b([["Yes", e("Airway now, 100% oxygen: it swells shut")], ["No", s("Go on")]]), a, s("Area by the rule of nines, without plain redness"), a, d("Over 10% (child) or 15% (adult)?"), a, b([["Yes", e("Ringer’s lactate, first half within 8 hours of the burn; catheter, urine 0.5 mL/kg an hour (child 1)")], ["No", s("Drink, pain relief, dressing")]]), a, d("All the way round a limb or chest?"), a, b([["Yes", e("Cut the crust: surgeon")], ["No", s("Tetanus, clean dressing, refer by the list")]])]), drugs(["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"], ["morphine", "morphine"], ["diclofenac", "diclofenac"], ["tetanus_ig", "tetanus immunoglobulin"]) + calc("burnfluid", "Calculator: fluid for burns")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Each card names its source. Cards without a source rest on general teaching or case reports.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "The order in every emergency?", "A, B, C, D, E. In a badly bleeding injury, stop the bleeding first (xABCDE).")}
${qa("Student", "The 4 H and 4 T, here 5 and 5?", "Low volume, oxygen, acid, potassium, cold; tension, tamponade, toxins, clot in lung, clot in heart.")}
${qa("Student", "Agitated, hot, large pupils: stimulant or anticholinergic?", "Touch the skin. Wet: stimulant. Dry: anticholinergic.")}
${qa("Student", "Oral or nasal airway?", "Oral only without a gag reflex. Nasal also half awake; not with a suspected break of the skull base.")}
${qa("Student", "How is mountain sickness different from HACE?", "HACE: also confused or unsteady. Test: walk heel to toe.")}
${qa("Intern", "Anaphylaxis with no rash?", "It exists. Low pressure or closed airway after a trigger is enough: adrenaline.")}
${qa("Intern", "Atropine: when is it enough?", "Chest dry, pulse over 80, systolic over 80. Not by the pupils.")}
${qa("Intern", "Naloxone worked, the patient wants to go home?", "Watch on: naloxone wears off sooner than most opioids.")}
${qa("Intern", "Paracetamol 12 g yesterday, feels well?", "The quiet phase. Acetylcysteine now, INR, liver test.")}
${qa("Intern", "Bukhari in the room, headache, saturation 99%?", "Does not exclude carbon monoxide. 100% oxygen; look at the others in the house.")}
${qa("Doctor", "Amitriptyline, QRS 140 ms, pressure 75?", "Bicarbonate 1 to 2 mEq/kg, again until the QRS is narrow; fluid, noradrenaline. No flumazenil.")}
${qa("Doctor", "GCS 7 after a fall, systolic 92?", "Both are dangerous. Airway, pressure up to at least 110, find the bleeding: a head injury alone rarely causes shock.")}
${qa("Doctor", "Drank home-made alcohol, sees “snow”, breathes deep?", "Methanol. Fomepizole or ethanol now, bicarbonate, folate, dialysis; who else drank?")}
${qa("Doctor", "Rat poison packet says aluminium phosphide, patient still well?", "Transfer to intensive care at once. No antidote; staff need fresh air and gloves.")}
${qa("Case", "Farmer of 34, found in the field, wet, pupils like pins, pulse 44, wheeze.", O(["Gloves, gown; oxygen, suction.", "Atropine 2 to 3 mg IV, double every 5 minutes until the chest is dry.", "Clothes off, soap and water.", "Pralidoxime; diazepam when seizing.", "Atropine infusion, watch the neck and breathing muscles on days 1 to 4.", "Accident or self-harm? Ask."]))}
${qa("Case", "Woman of 60 kg, burn of 30%, happened 2 hours ago.", O(["Airway: soot, voice?", "4 × 60 × 30 = 7200 mL in 24 hours (American start: 2 mL = 3600 mL).", "First half 3600 mL in the 6 hours that remain: 600 mL an hour; adjust each hour to 30 mL urine.", "Morphine 0.1 mg/kg IV in small steps.", "Clean dry cover, warm, tetanus.", "Refer: over 15%."]))}
${qa("Case", "Trekker of 27 at 4200 m, headache since yesterday, now stumbles and talks nonsense.", O(["HACE: descend now, also at night, at least 1000 m; carry.", "Dexamethasone 8 mg, then 4 mg 4 times a day.", "Oxygen or pressure bag.", "Look for HAPE too: breath, saturation.", "Sugar, temperature, head injury.", "Not up again on this trip."]))}
${qa("Case", "Driver of 41, 86/50, pulse 134, belly tight, pelvis hurts, shin bent.", O(["Bleeding outside: press.", "Airway with neck still, oxygen.", "Binder at the trochanters before rolling.", "Tranexamic acid 1 g, blood early, little clear fluid.", "eFAST: free fluid and shock = operating room.", "Call the surgeon and the transfer in the first 10 minutes; keep warm."]))}
${qa("Case", "Child of 4 (16 kg), peanut, lips swell, wheeze, pale.", O(["Adrenaline 0.16 mg IM (0.16 mL of 1 in 1000).", "Lay down, or on the lap when breathing is hard.", "Oxygen, salbutamol for wheeze.", "After 5 minutes again if needed, fluid 160 mL.", "Watch 6 to 12 hours; plan and referral."]))}` },
refs("stg1", ["atls11", "msdhypo", "erc25b", "aha25b", "erc25", "aha25", "msdgen", "msdamp", "edd08", "msdop", "msdopi", "msdspec", "anz20", "msdapap", "snap14", "msdsal", "msdco", "msdcaus", "msdmush", "nepal17", "wao20", "rcuk21", "eaaci21", "nice39", "eutr23", "rcpchtxa", "nice232", "btf16", "pecarn", "crash3", "wms24", "msdburn", "isbi16"])
]});

})();
