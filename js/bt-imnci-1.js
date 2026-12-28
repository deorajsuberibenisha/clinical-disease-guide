/* Hospital Based IMNCI, 3rd edition, October 2024 (Ministry of Health, Bhutan). Module 1: emergency triage and treatment. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(window.BT_IMNCI = window.BT_IMNCI || []).push(
{ id: "triage", pg: "3–13", pdf: 16, t: "Triage: emergency, priority or can wait",
  one: ["Look at **every** child on arrival. **Emergency sign: treat now.** Priority sign: front of the queue. Neither: can wait."],
  b: [
    ["tb", "Emergency signs (ABCD)", ["Letter", "Sign"], [
      ["**A, B** airway, breathing", "Not breathing or gasping; blocked breathing; blue tongue; severe respiratory distress"],
      ["**C** circulation", "Shock: cold hands + capillary refill over 3 seconds + weak fast pulse"],
      ["**C** coma, convulsion", "Does not answer the voice (P or U on AVPU); convulsing now"],
      ["**D** dehydration", "Diarrhoea + any **two**: sleepy, sunken eyes, skin pinch over 2 seconds, cannot drink or drinks badly"]]],
    ["p", "Rule", "Treat a positive sign **before** you go to the next letter. Always ask about an injury of the head or neck, and look for severe malnutrition: both change the treatment."],
    ["tb", "Priority signs: 3 TPR MOB", ["Letters", "Sign"], [
      ["**T T T**", "**T**iny (under 2 months), **T**emperature very high, **T**rauma or urgent surgery"],
      ["**P P P**", "Severe **P**allor (paper-white palms), **P**oisoning, severe **P**ain"],
      ["**R R R**", "**R**espiratory distress, **R**estless or sleepy, urgent **R**eferral"],
      ["**M O B**", "**M**alnutrition (visible wasting), **O**edema of both feet or face, large **B**urn"]]],
    ["do", "Steps", ["Look for emergency signs.", "Ask about head or neck injury.", "Treat every sign you find.", "Call a senior.", "Blood for quick tests: count, glucose, malaria.", "Look for priority signs. Those children go first.", "Next child."]],
    ["s", "High fever", ["38.5 °C or more, over 2 months and distressed: paracetamol 15 mg/kg every 6 hours", "Light clothes, airy room, more to drink", "Sponge with lukewarm water: works only while you do it"]],
    ["tb", "AVPU", ["Letter", "Means"], [["A", "Alert"], ["V", "Answers the voice: lethargic"], ["P", "Answers only pain: **coma**"], ["U", "No answer: **coma**"]]]],
  rel: [["mass-casualty-triage", "Triage of many patients"]] },

{ id: "ward", pg: "3–6", pdf: 12, t: "From the door to going home",
  one: ["Triage → treat → history and examination → tests → list of diagnoses → treat and watch → plan home."],
  b: [
    ["s", "Tests a 10-bed hospital must have", ["Hb or blood count, malaria film, glucose", "Microscope for urine, stool, spinal fluid", "Blood group and cross-match", "Liver and kidney tests", "X-ray, ultrasound", "Culture of blood, urine, spinal fluid"]],
    ["s", "Good care", ["Talk with the parents. The mother stays", "Very ill children near the nurse", "Hand washing", "Warm room for babies and malnourished children", "A written plan and one chart for all signs. Show problems to a senior"]],
    ["do", "Going home", ["Right time, written summary to the health worker.", "Teach treatment and feeding.", "Vaccines up to date.", "Date of the next visit and the signs to come back **at once**.", "Extra help, for example equipment for a disabled child."]],
    ["tb", "Come back at once", ["Young infant (under 2 months)", "Older child"], [
      ["Feeds badly, sicker", "Cannot drink, sicker"],
      ["Fever or cold body", "Fever"],
      ["Fast or hard breathing", "Fast or hard breathing"],
      ["Yellow palms and soles", "Seizure"],
      ["Blood in stool, vomits again and again, swollen belly", "Blood in stool, very sleepy"]]]] },

{ id: "airway", pg: "14–20", pdf: 23, t: "Not breathing: airway, bag and mask, CPR",
  one: ["Open the airway, **give breaths, then feel the pulse for 10 seconds**. No pulse, or under 60 with poor perfusion: press the chest. Two rescuers **15:2**, one **30:2**, newborn **3:1**."],
  b: [
    ["s", "Severe respiratory distress = any one", ["Cannot drink", "Severe lower chest indrawing", "Grunting, head nodding, stridor", "Pauses in breathing", "Over 70 breaths a minute or very laboured", "SpO₂ under 90%"]],
    ["tb", "Open the airway", ["Child", "How"], [["No neck injury", "Head tilt, chin lift. **Infant: neutral, nose up. Older child: sniffing**"], ["Neck injury possible", "**Jaw thrust**, do not move the neck"], ["All", "Take out what you can see. **No blind finger sweep.** Clear mucus. A child who breathes chooses the position"]]],
    ["do", "Bag and mask", ["Bag of at least 450 to 500 mL. Mask size 0, 1 or 2: covers mouth and nose, not the eyes, not over the chin.", "The chest must rise.", "After 2 good breaths: pulse at groin, arm or neck for 10 seconds.", "Pulse but no breathing: one breath every 3 to 5 seconds. Pulse again every 2 minutes."]],
    ["tb", "Pressing the chest", ["Age", "How", "Ratio"], [
      ["Up to 1 month", "Two thumbs, hands round the chest (or two fingers), lower third, one third deep", "**3:1**: 90 presses and 30 breaths a minute"],
      ["Over 1 month", "Heel of one hand, lower half of the breastbone, at least one third deep (4 to 5 cm), 100 to 120 a minute", "**15:2** with two rescuers, **30:2** alone"]]],
    ["s", "Good CPR", ["Let the chest come up fully", "Do not stop", "Not too many breaths", "Change every 2 minutes", "Sudden collapse: defibrillator (AED) at once"]],
    ["dose", "No pulse in spite of good breaths and presses", [["Adrenaline IV or bone", [["Dose", "0.1 mL/kg of **1:10,000** (0.01 mg/kg)"], ["Again", "After 3 to 5 minutes"], ["After 2 doses", "Chance is small. Go on if the cause can be treated: poison, cold, pneumothorax"]]]]],
    ["p", "Breathing again", "Recovery position on the side, but not after an injury. Oxygen, find the cause."]],
  cmp: [
    ["Breaths when there is a pulse", "One every 3 to 5 seconds (12 to 20 a minute); the picture says every 3", "AHA since 2020: one every **2 to 3 seconds** (20 to 30 a minute)", "Give more breaths than the book says", "diff", ["aha25b"]],
    ["Press infants", "Heel of one hand from 1 month on", "AHA 2025: two thumbs round the chest, or heel of one hand. Two fingers are **no longer** advised for infants", "Two thumbs if there are two of you", "adds", ["aha25b"]]],
  flag: ["The depth is “one third to one half” in one line and “at least one third (4 to 5 cm)” in the box. Use one third: about 4 cm in infants, 5 cm in children."],
  rel: [["apnoea-child", "Baby or child who stops breathing"], ["postarrest-child", "After cardiac arrest"]] },

{ id: "choking", pg: "20–21", pdf: 29, t: "Choking",
  one: ["Sudden cough, gagging, stridor, blue: **act now**. Infant: back blows and **chest** thrusts. From 1 year: **belly** thrusts."],
  b: [
    ["do", "Infant under 1 year", ["Lay the baby on your arm or thigh, head down, hold the jaw.", "**5 blows** between the shoulder blades with the heel of the hand.", "Turn over. **5 chest thrusts**, one finger below the nipple line.", "Look in the mouth. Take out only what you see.", "Again until it is out."]],
    ["do", "Child from 1 year", ["Behind the child, arms under the armpits.", "Thumb side of the fist above the navel, below the breastbone. Other hand on top.", "**5 pulls in and up.** Look in the mouth. Again."]],
    ["red", "Unconscious", ["Start CPR. Look in the mouth before each breath"]],
    ["p", "Who", "Coins and peanuts are the classic objects. Ask for choking in every child with sudden distress."]],
  cmp: [
    ["Child from 1 year", "5 belly thrusts", "AHA 2025: **5 back blows first, then 5 belly thrusts**, in turns", "Start with the back", "diff", ["aha25b"]],
    ["Infant chest thrusts", "Two fingers", "AHA 2025: **heel of one hand**. Never belly thrusts in infants", "Use the heel of the hand", "diff", ["aha25b"]]] },

{ id: "oxygen", pg: "21–22", pdf: 30, t: "Oxygen",
  one: ["Severe distress or **SpO₂ under 90%**: oxygen by nasal prongs. Shock, coma, seizure: aim for **over 94%**."],
  b: [
    ["tb", "Flow (L/min)", ["", "Low", "Medium", "High"], [["Nasal prongs", "0.5", "0.5 to 1", "1 to 2"], ["Head box", "3", "3 to 5", "5 to 6"]]],
    ["do", "Prongs", ["Best for small and early-born babies.", "Just inside the nostrils, tape on the cheeks, nose clear of mucus.", "Only adult prongs: cut off the tips and direct the stream into the nose."]],
    ["s", "Blue on high flow", ["Send to a hospital with a ventilator"]],
    ["do", "Stop", ["Stable and better: off for a few minutes.", "Still over 90%: leave it off. **Check again after 30 minutes.**"]],
    ["s", "Calm child", ["Fear uses oxygen. If one way frightens the child, try another"]]],
  cmp: [
    ["When and how much", "Under 90%; shock over 94%", "WHO 2016: only distress, under 90%; **any other emergency sign, under 94%**. Older children by prongs 2 to 4 L/min", "The same rule, more flow for older children", "same", ["whoetat16"]]] },

{ id: "shock", pg: "22–28, 37", pdf: 31, t: "Shock",
  one: ["**Cold hands + refill over 3 seconds + weak fast pulse = shock.** First question: is the child severely malnourished? Then fluid is slow."],
  b: [
    ["do", "Look", ["Hand warm? Then no shock, go on.", "Cold: press the thumb nail (young infant: breastbone or forehead) for 3 seconds, limb a little above the heart. Over 3 seconds is slow. A cold room misleads: feel the pulse.", "Pulse: over 180 under 2 years, over 160 above 2 years is fast.", "Do not wait for blood pressure. It falls late."]],
    ["do", "All at once, as a team", ["Press on bleeding, no tourniquet.", "Oxygen, over 94%. Keep warm.", "Drip, or bone needle, or umbilical vein. Blood tests.", "Fluid."]],
    ["tb", "Fluid, child **not** malnourished: Ringer’s lactate or normal saline", ["Situation", "Give"], [
      ["Low blood pressure", "10 to 20 mL/kg in **5 to 10 minutes**"],
      ["Pressure still normal", "10 to 20 mL/kg in 5 to 20 minutes"],
      ["Fever illness, anaemia", "The same amount over **60 minutes**"],
      ["Not better", "10 mL/kg again, up to 2 more times (20 mL/kg if fluid was lost)"],
      ["Better", "Diarrhoea: 70 mL/kg over 5 hours (infant) or 2½ hours (child)"],
      ["Bleeding or severe anaemia", "Blood 20 mL/kg"]]],
    ["do", "Still in shock after 3 doses", ["Antibiotic.", "**Adrenaline drip 0.1 to 1 microgram/kg a minute**, or dopamine 10 micrograms/kg a minute.", "Hydrocortisone 1 to 2 mg/kg.", "Intensive care."]],
    ["red", "Stop fluid at once", ["Breathing up by 5 **and** pulse up by 15 a minute", "Heart failure: be careful with every dose"]],
    ["do", "Severe malnutrition: only if also sleepy or unconscious", ["10% glucose 5 mL/kg.", "Half saline with 5% glucose, or Ringer’s lactate with 5% glucose: **15 mL/kg over 1 hour**. None: plain Ringer’s lactate.", "Look every 5 to 10 minutes.", "**Better**: 15 mL/kg again, then ORS by tube 10 mL/kg an hour for up to 10 hours, F-75.", "**Not better**: septic shock. 2 to 4 mL/kg an hour, antibiotic, food.", "**Worse**: stop the drip."]],
    ["s", "Malnourished but awake", ["50 mL of 10% glucose by mouth or tube. No drip"]],
    ["tb", "Which shock?", ["Kind", "Clues"], [["Fluid loss", "Watery diarrhoea, cholera nearby"], ["Bleeding", "Injury, blood"], ["Dengue", "Season, high fever, headache, spots"], ["Heart", "Known heart disease, murmur, large liver, respiratory distress"], ["Sepsis", "Fever, very ill, purple spots"]]]],
  cmp: [
    ["Speed of the first dose", "10 to 20 mL/kg in 5 to 20 minutes; 60 minutes with fever", "WHO 2016: 10 to 20 mL/kg over **30 to 60 minutes**, then 10 mL/kg over 30 minutes", "Fast only for diarrhoea, bleeding or low pressure. In a fever illness go slowly", "diff", ["whoetat16"]],
    ["Not all three signs", "Not said", "WHO: one or two signs only: **no fast fluid**, normal daily fluid, look again in 1 hour", "All three signs must be there", "adds", ["whoetat16"]],
    ["No intensive care near, pressure normal", "10 to 20 mL/kg", "Surviving Sepsis 2026: **no bolus**, start daily fluid. Low pressure: 10 to 20 mL/kg a dose, up to 40 mL/kg in the first hour", "Low pressure decides in a district hospital", "diff", ["ssckid26"]],
    ["Severe anaemia with shock", "Blood 20 mL/kg", "Blood **as early as possible**; other fluid only for daily needs", "Cross-match at the door", "same", ["whoetat16"]]],
  flag: ["The book says “two reasons” for not using blood pressure and lists three.", "Pulse limits: 180 “infants and toddlers”, 160 “above 2 years”. The malnutrition chapter uses 180 up to 12 months and 160 from 12 months on."],
  rel: [["shock-child", "Shock in children"]] },

{ id: "coma", pg: "29–35, 38–39", pdf: 38, t: "Coma and convulsions",
  one: ["**Airway, side, oxygen, glucose.** Then diazepam once; again after 10 minutes. Still convulsing: phenobarbital or phenytoin. **First 4 weeks of life: phenobarbital, not diazepam.**"],
  b: [
    ["do", "First", ["Nothing between the teeth. Oxygen.", "Lay on the side, neck a little back, one leg bent. Neck injury: collar or sandbags, log roll with 3 people.", "Glucose: test and treat.", "Under 3 months: calcium too.", "Nothing by mouth. High fever: sponge."]],
    ["do", "Guedel airway (only if unconscious)", ["Size: front teeth to the angle of the jaw.", "Infant: curved side up, with a spatula, no turning.", "Older child: in upside down to the soft palate, turn 180°."]],
    ["tb", "Diazepam 10 mg in 2 mL", ["Age and weight", "Vein (0.05 mL/kg)", "Rectum (0.1 mL/kg)"], [
      ["1 to 2 months, under 4 kg", "0.15 mL", "0.3 mL"],
      ["2 to 4 months, 4 to 6 kg", "0.25 mL", "0.5 mL"],
      ["4 to 12 months, 6 to 10 kg", "0.5 mL", "1 mL"],
      ["1 to 3 years, 10 to 14 kg", "0.6 mL", "1.25 mL"],
      ["3 to 5 years, 14 to 19 kg", "0.75 mL", "1.5 mL"]]],
    ["dose", "Medicines", [
      ["Diazepam", [["Vein", "0.25 mg/kg, slowly over 1 minute or more"], ["Rectum", "0.5 mg/kg, then hold the buttocks together"], ["Most", "5 mg under 5 years, 10 mg over 5 years"], ["Again", "Once after 10 minutes. **Never more than 2 doses**"]]],
      ["or Midazolam", [["Dose", "0.1 to 0.2 mg/kg IV or IM, or 0.2 mg/kg in the nose; most 5 mg"]]],
      ["Still convulsing: Phenobarbital", [["Dose", "15 to 20 mg/kg in 20 mL over 20 minutes"], ["Then", "Infants 5 to 6 mg/kg a day; 1 to 5 years 6 to 8 mg/kg a day"]]],
      ["or Phenytoin", [["Dose", "15 to 20 mg/kg in 20 mL **saline, never glucose**, over 20 minutes"]]],
      ["Newborn, first 4 weeks", [["Glucose under 45", "10% glucose 2 mL/kg"], ["Phenobarbital", "15 to 20 mg/kg over 20 minutes, then 5 to 10 mg/kg more, in all 40 mg/kg; then 3 to 5 mg/kg a day"], ["Next", "Phenytoin 20 mg/kg over 20 minutes"], ["Low calcium", "Calcium gluconate 10% 2 mL/kg slowly"]]]]],
    ["tb", "Why? Child over 2 months", ["Cause", "Clues"], [
      ["Meningitis", "Irritable, stiff neck, bulging fontanelle, purple spots"], ["Cerebral malaria", "Positive film, jaundice, pale"], ["Febrile seizure", "6 months to 5 years, short, with fever, normal spinal fluid"], ["Low glucose or calcium", "Test"], ["Head injury", "Story, wound"], ["Poison", "Story, bottle"], ["Kidney disease with high pressure", "Swelling, blood in urine, little urine"], ["Diabetic ketoacidosis", "Much drinking and urine, deep breathing"]]],
    ["tb", "Why? Under 2 months", ["Cause", "Clues"], [
      ["Birth asphyxia, birth injury", "Hard birth, first 3 days"], ["Meningitis", "Stops breathing, high cry, tense fontanelle"], ["Sepsis", "Fever or cold, shock"], ["Tetanus", "Day 3 to 14, cannot suck, jaw locked, spasms"], ["Bilirubin in the brain", "Yellow on day 1, pale, Rh or ABO"], ["Low glucose or calcium", "Test"]]]],
  cmp: [
    ["When is it status epilepticus?", "Over **30 minutes**", "Today: treat after **5 minutes**. WHO: status = still convulsing after two doses of diazepam or midazolam", "Do not watch the clock for 30 minutes", "diff", ["whoetat16"]],
    ["Next drug", "Phenobarbital or phenytoin", "WHO: **valproate** IV is preferred where available; else phenobarbital or phenytoin", "Same drugs in most hospitals", "adds", ["whoetat16"]],
    ["After a febrile seizure", "Not said", "WHO: no medicine to prevent the next one", "Teach the family", "adds", ["whoetat16"]]],
  flag: ["Diazepam by the rectum: the table goes up to 1.5 mL (7.5 mg), but the text allows only 5 mg under 5 years. Take 5 mg (1 mL) as the limit unless your paediatrician decides otherwise.", "Suction: “100 cm of water” here, “100 mm Hg” in the newborn part. These differ (100 mm Hg = 136 cm of water). Stay at 100 mm Hg or less, and be gentle.", "The first phenobarbital maintenance dose is 5 to 8 mg/kg here and 2.5 to 5 mg/kg in the dose list. Begin low if the child is sleepy."],
  rel: [["statusep-child", "Status epilepticus"], ["febsz-child", "Febrile seizures"], ["hypo-child", "Low glucose"]] },

{ id: "dehydration", pg: "36", pdf: 45, t: "Severe dehydration at the door",
  one: ["Diarrhoea + 2 signs: **100 mL/kg by drip now**. Severe malnutrition: **no drip**, full examination first."],
  b: [
    ["p", "Plan", "Same as Plan C in the diarrhoea section: 30 mL/kg, then 70 mL/kg. ORS by mouth while you set up the drip. Keep the child warm. Cholera likely and 2 years or more: antibiotic by mouth."]],
  rel: [["ge-child", "Gastroenteritis"]] },

{ id: "birth", pg: "45–50", pdf: 55, t: "Care of every newborn at birth",
  one: ["**Dry, warm, skin to skin, cord after 1 to 3 minutes, breast within 1 hour.** Weigh after 90 minutes. No bath for 24 hours."],
  b: [
    ["s", "Three questions", ["Born at term? Breathes or cries? Good tone?", "Three times yes: stay with the mother", "No breathing: resuscitate"]],
    ["do", "Steps", [
      "Time of birth, sex.",
      "On the mother’s chest or belly. Dry with a warm cloth, wipe mouth and nose. **Leave the white vernix.**",
      "**Clamp when the cord stops beating, 1 to 3 minutes**, 2 to 3 cm from the belly, sterile. Nothing on the stump. Look again after 2 to 4 hours for bleeding.",
      "Quick look for defects and injuries; every opening open?",
      "Skin to skin for at least **90 minutes**, cap, warm cover. Separate only for distress of the baby or an emergency of the mother.",
      "Name band for twins.",
      "**Vitamin K 1 mg IM** (0.5 mg if preterm under 1,500 g). **Hepatitis B vaccine.**",
      "Eyes: clean with saline, one swab each; **tetracycline 1% ointment** within 1 hour.",
      "Breast within 1 hour. No water, honey, butter or teat. Caesarean babies too.",
      "Weight, length and head after 90 minutes.",
      "Look every 15 minutes for 2 hours, every 30 minutes for 4 hours.",
      "Write it down, tell the parents, examine again before home."]],
    ["tb", "How a baby loses heat", ["Way", "Prevent"], [["Wet skin", "Dry at once"], ["Cold surface", "Mother’s skin, warm scale"], ["Draught", "Room **25 to 28 °C**, windows closed"], ["Cold walls", "Heat the room"]]]],
  cmp: [
    ["Small babies", "Skin to skin 90 minutes", "WHO 2022: **kangaroo care at once** for every baby under 2.5 kg or preterm, 8 to 24 hours a day, also before the baby is stable where this is possible", "Small babies need it most", "adds", ["wholbw22"]]],
  rel: [["newborn-examination", "Examination of the newborn"], ["breastfeeding", "Breastfeeding"], ["neotherm-child", "Temperature of the newborn"]] },

{ id: "nrp", pg: "50–66", pdf: 59, t: "Resuscitation of the newborn",
  one: ["**Breaths first.** Not breathing, gasping or heart under 100 after 30 seconds of warming and drying: bag and mask, 40 to 60 a minute, with room air at term."],
  b: [
    ["do", "First 30 seconds", ["Warm, dry, rub the back. Never shake.", "Under 32 weeks: do not dry, put in a **plastic bag**, under the warmer.", "Neck a little back, small roll under the shoulders.", "Suction only if mucus blocks: **mouth before nose**, gently. Deep suction slows the heart."]],
    ["tb", "Look at breathing and heart (6 seconds at the cord × 10)", ["Finding", "Do"], [
      ["Breathes, heart over 100", "Mother"],
      ["Breathes, heart over 100, but tongue stays blue or hard breathing", "Oximeter on the **right hand**. Oxygen by tube 10 L/min close to the face. Blue hands and feet alone are normal"],
      ["**No breathing, gasping, or heart under 100**", "**Bag and mask**"]]],
    ["do", "Bag and mask", ["Bag 200 to 750 mL; a term baby needs only 15 to 25 mL each breath.", "Oxygen: **35 weeks and more 21%; under 35 weeks 21 to 30%**. Flow 10 L/min.", "Pressure 20 to 25 cm of water. 40 to 60 a minute: “breathe, two, three”.", "**After 15 seconds**: is the heart rate rising? If not, does the chest move?", "Chest does not move: MR. SOPA, below.", "After 30 seconds of good breaths: count again."]],
    ["tb", "MR. SOPA", ["Letter", "Do"], [["M", "Mask: put on again, lift the jaw, two hands"], ["R", "Reposition the head"], ["", "5 breaths. Chest moves?"], ["S", "Suction mouth, then nose"], ["O", "Open the mouth"], ["", "5 breaths. Chest moves?"], ["P", "Pressure up by 5 to 10; most 40 at term, 30 preterm"], ["", "5 breaths. Chest moves?"], ["A", "Alternative airway: laryngeal mask or tube"]]],
    ["tb", "After 30 seconds of good breaths", ["Heart", "Do"], [["100 or more", "Fewer breaths, then stop"], ["60 to 99", "Go on"], ["**Under 60**", "Tube if you can, **100% oxygen, press the chest**"]]],
    ["do", "Pressing", ["Two thumbs, just above the tip of the breastbone, one third deep, thumbs stay on the skin.", "**3 presses, 1 breath, in 2 seconds**: “one and two and three and breathe”.", "Look after **60 seconds**. Over 60: stop pressing, go on with breaths."]],
    ["dose", "Heart still under 60 after 60 seconds of presses", [
      ["Adrenaline **1:10,000**", [["Umbilical vein", "0.1 to 0.3 mL/kg, then 3 mL saline"], ["Tube, only until there is a vein", "0.3 to 1 mL/kg"], ["Again", "Every 3 to 5 minutes"], ["Make it", "1 mL of 1:1,000 + 9 mL saline"]]],
      ["Pale, blood lost", [["Saline or Ringer’s lactate", "10 mL/kg into the vein, once more if needed"]]]]],
    ["tb", "Tube", ["Weight", "Weeks", "Size"], [["Under 1 kg", "Under 28", "2.5"], ["1 to 2 kg", "28 to 34", "3.0"], ["Over 2 kg", "Over 34", "3.5"]]],
    ["s", "Tube tips", ["Blade 1 at term, 0 preterm. Not longer than 20 seconds", "Depth: middle of the nose to the ear (tragus) + 1 cm", "Right when: both sides rise and sound the same, nothing over the stomach, mist in the tube, **heart rate goes up**"]],
    ["s", "When to stop", ["Talk with the parents at 10 minutes without a heartbeat", "Apgar 0 at **20 minutes**: stop"]],
    ["s", "Bag: not for", ["Diaphragm hernia: put in a tube at once, no mask"]],
    ["s", "Transfer to a newborn ICU", ["Under **1,500 g** or under **32 weeks**", "Needs a ventilator; severe asphyxia; seizures or coma", "Large defects; swollen belly, vomiting or blood in stool", "Jaundice on day 1, on palms and soles, or over 2 weeks", "Ask by phone: diabetic mother, 1,500 to 2,000 g, 32 to 36 weeks, 4 kg or more, growth restriction, cold or hot or shock that does not improve"]]],
  cmp: [
    ["Pressure at the start", "20 to 25 cm of water", "AHA and AAP 2025: up to **30 at term**, 20 to 25 preterm", "The chest must move. A term baby may need more than 25", "diff", ["aapnrp25"]],
    ["Adrenaline when", "Text: after 30 seconds of breaths and 30 of presses", "After at least 30 seconds of breaths **and 60 seconds** of presses with 100% oxygen", "The heart count is at 60 seconds anyway", "diff", ["aapnrp25"]],
    ["Small baby after resuscitation", "Warmer", "WHO 2022: kangaroo care as soon as possible", "Skin to skin", "adds", ["wholbw22"]]],
  flag: ["Page 50 asks for “90 to 100% oxygen” when you prepare the bag. Page 57 says start with **21%**. Page 57 is right.", "Annex page 128 lists thick meconium as a reason not to use bag and mask. That is an old rule: a baby who does not breathe needs breaths, with or without meconium."],
  rel: [["asphyxia-child", "Birth asphyxia"], ["preterm-child", "Preterm baby"], ["neonatal-transport", "Transport of a newborn"]] },

{ id: "postnatal", pg: "67–69", pdf: 76, t: "Days after birth",
  one: ["Mother and baby in one bed, 25 to 28 °C. Meconium in **24 hours**, urine in **48 hours**, weight loss not over **10%**."],
  b: [
    ["tb", "Too late", ["What", "Think of"], [["No meconium after 24 hours", "Hirschsprung, meconium ileus or plug, closed anus, lazy gut in small babies"], ["No urine after 48 hours", "Too little milk, dry, great weight loss"]]],
    ["do", "Examine every day", ["Cry, movement, tone, colour, temperature, fontanelle.", "Breaths for 1 minute, indrawing, heart rate, murmur.", "Eyes, navel, skin for pus. Belly.", "**Hips (Barlow and Ortolani), feet, anus**, birth injuries, defects.", "Breastfeeding, weight."]],
    ["s", "Give", ["Navel clean and dry, nothing on it", "Vitamin K and eye ointment if not yet given", "Hepatitis B in 24 hours, BCG, OPV-0"]],
    ["s", "Normal: no treatment", ["Milia, sweat rash, red spots (erythema toxicum), pearls on the palate, blue-grey spots", "Swollen breasts, white discharge or a little blood in girls", "Loose yellow-green stools, day 3 to 14", "Weight back by day 7 to 10 (term), 10 to 14 (preterm)"]],
    ["s", "Home after 24 hours or more when", ["Meconium and urine passed, feeds well", "No jaundice, no fever, no great weight loss", "Mother knows: warmth, milk, clean hands, danger signs, visits"]],
    ["s", "Visits", ["Day 3 (home birth: as soon as possible), day 7 to 14, 21, 42", "Small babies every week until 2.5 kg", "Then monthly for 1 year, every 3 months to 5 years: growth, development, vaccines"]]],
  rel: [["newborn-examination", "Examination of the newborn"], ["neonatal-rashes", "Rashes of the newborn"]] },

{ id: "neotemp", pg: "70–71", pdf: 79, t: "Cold or hot newborn",
  one: ["Under **36.5 °C is cold**. Skin to skin is the best heater. **Under 32 °C: warmer, glucose, antibiotic, drip.**"],
  b: [
    ["tb", "Cold", ["Degree", "Temperature", "Do"], [
      ["Mild", "36 to 36.5 °C, cold feet", "Skin to skin"],
      ["Moderate", "32 to 36 °C", "Glucose. Skin to skin with mother, father or another adult, room at least 25 °C. Warmer if very ill. Feed more often"],
      ["**Severe**", "Under 32 °C", "Warmer or incubator already warm, dry clothes, cap. Glucose, **treat as sepsis**, drip, oxygen if needed. Temperature every 30 minutes"]]],
    ["p", "Not 36.5 °C after 2 hours", "Look for another illness."],
    ["do", "Hot, over 37.5 °C", ["Away from heater and sun, fewer clothes, room 25 to 28 °C.", "Search for infection and dehydration. Feed.", "Over 39 °C: sponge, lukewarm.", "Glucose under 45: treat. Temperature every hour.", "**No paracetamol in the first month.**"]]],
  rel: [["neotherm-child", "Temperature of the newborn"]] },

{ id: "neofluid", pg: "72", pdf: 81, t: "Drip fluid for newborns",
  one: ["Drip under **1,200 g**, under **30 weeks**, or too ill to feed. First 2 days only 10% glucose."],
  b: [
    ["tb", "mL/kg a day", ["Day", "Under 1,500 g", "1,500 g and over"], [["1", "80", "60"], ["2", "95", "80"], ["3", "110", "100"], ["4", "125", "120"], ["5", "140", "140"], ["6 on", "150", "150"]]],
    ["s", "Ill enough for a drip", ["70 breaths or more, or 60 with severe indrawing or grunting", "Unconscious or very sleepy", "Vomits, swollen belly, green or bloody vomit", "Seizures not controlled"]],
    ["dose", "Fluid", [["Day 1 and 2", [["Give", "10% glucose"]]], ["From day 3", [["For 100 mL", "20 mL normal saline + 79 mL 10% glucose + 1 mL potassium chloride"]]]]],
    ["s", "Watch", ["Drip rate and volume every hour", "Puffy eyes = too much", "Weight every day", "Start breast milk early, take off the same amount of drip. **Stop the drip at two thirds by mouth**"]]],
  cmp: [["Milk for very small babies", "“As soon as it is safe”", "WHO 2022: **from the first day**, also under 1,500 g; up to 30 mL/kg more each day", "Start on day 1 when stable", "adds", ["wholbw22"]]],
  flag: ["Potassium only after the baby has passed urine."],
  rel: [["neonatal-fluids", "Fluid for newborns"]] },

{ id: "neosugar", pg: "73–75", pdf: 82, t: "Low glucose in a newborn",
  one: ["**Signs, or under 25 mg/dL: vein, 10% glucose 2 mL/kg, then a drip.** 25 to 45 and well: feed and test again after 1 hour."],
  b: [
    ["tb", "What to do", ["Glucose (mg/dL)", "Do"], [
      ["Under 25, or any under 45 **with signs**", "10% glucose **2 mL/kg** in 2 to 5 minutes (no vein: the same by tube). Then a drip of 6 mg/kg a minute"],
      ["25 to 45, well", "Feed at once. Test after 1 hour. Still low: drip"],
      ["Still low at 10 mg/kg a minute", "**Hydrocortisone 5 mg/kg once, refer**"]]],
    ["do", "After 30 minutes", ["**Still under 25 or with signs**: 2 mL/kg again, drip 8 mg/kg a minute. Test after 30 minutes.", "Under 45 now: 10 mg/kg a minute. Test after 3 hours.", "**Over 45**: go on, test every 3 hours. Two good tests: 2 mg/kg a minute less each time, more milk.", "Stop the drip when milk is two thirds of the day’s need. Two good tests before feeds on full milk: stop testing."]],
    ["s", "Test in babies of diabetic mothers", ["At 1, 2, 3, 6, 12, 24, 36 and 48 hours"]],
    ["tb", "Mixing 10% and 25% glucose (mL/kg a day)", ["Day (total)", "6 mg/kg/min: D10 + D25", "8 mg/kg/min: D10 + D25", "10 mg/kg/min: D10 + D25"], [["1 (60)", "42 + 18", "24 + 36", "5 + 55"], ["2 (80)", "76 + 4", "57 + 23", "37 + 43"], ["3 (100)", "85 + 0 *", "90 + 10", "71 + 29"], ["4 (120)", "100 + 0 *", "120 + 0", "104 + 16"], ["5 (140)", "120 + 0 *", "—", "137 + 3"]]],
    ["p", "* ", "Add 20 mL/kg a day of normal saline."],
    ["p", "Example", "Day 2, 2 kg, 6 mg/kg a minute: 76 × 2 = 152 mL D10 + 4 × 2 = 8 mL D25 = 160 mL a day = 6.6 mL an hour (6 to 7 micro-drops a minute)."],
    ["red", "Never", ["Stop a glucose drip suddenly", "Over 12.5% glucose into a hand vein: it burns the tissue. Use the umbilical vein"]]],
  flag: ["D25 in the mixes for 10 mg/kg a minute on day 1 makes a very strong solution (about 24%). It needs a central or umbilical vein; the book does not say so."],
  rel: [["neonatal-hypoglycaemia", "Low glucose in newborns"], ["idm-child", "Baby of a diabetic mother"]] }
);
