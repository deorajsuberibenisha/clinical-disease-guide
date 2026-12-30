/* Bhutan guidelines: Emergency Medicine booklet 2018. Part 2: chapters 8A to 11 (newborn, child, mother, environment and poison, injury and surgery). */
window.CDG_EMB = (window.CDG_EMB || []).concat([
{ id: "neosick", c: "8A", pg: "2–9", pdf: 2, t: "Sick newborn: first steps, temperature",
  one: ["**T-ABCD:** temperature, airway, breathing, circulation, sugar. Think of infection in every sick newborn."],
  b: [
    ["tb", "T-ABCD", ["", "Problem", "Do"], [["T", "Cold", "Dry, warm, skin to skin"], ["A, B", "Does not breathe", "Head neutral, bag and mask within 1 minute"], ["B", "Breathes hard", "Oxygen, CPAP"], ["C", "Pulse under 60", "Chest presses with 100% oxygen, then adrenaline"], ["C", "Skin refills slowly", "Saline 10 mL/kg slowly"], ["D", "Low sugar", "10% dextrose 2 mL/kg"]]],
    ["s", "Why did this baby collapse? THE MISFITS", ["**T**rauma, also inflicted; **H**eart, low oxygen, low volume; **E**ndocrine (adrenal)", "**M**etabolic salts; **I**nborn error; **S**epsis", "**F**ormula mixed wrongly; **I**ntestine twisted; **T**oxin; **S**eizure"]],
    ["s", "Cold, under 36.5 °C in the armpit", ["Skin to skin or warmer; dry cloth, cap, warm room", "Goal: 0.5 °C more each hour. Measure every 2 hours", "Room was warm? Then look for **infection**"]],
    ["s", "Hot, over 37.5 °C", ["Away from the heater, fewer clothes, breastfeed more; measure every hour", "Over 39 °C: sponge with lukewarm water. Check glucose", "**No fever medicine.** Not the room and not thirst: infection"]]] },

{ id: "neohie", c: "8A", pg: "10–17", pdf: 10, t: "Newborn after asphyxia, and seizures",
  one: ["Cooling must start **within 6 hours**. Phone JDWNRH at once: it is the only place."],
  b: [
    ["tb", "How bad?", ["", "Mild", "Moderate", "Severe"], [["Awake", "Irritable", "Sleepy", "Coma"], ["Tone", "A little floppy", "Floppy", "Very floppy"], ["Seizures", "No", "Yes", "Long"], ["Sucking", "Weak", "None", "Does not breathe alone"]]],
    ["do", "Cooling: whom to phone about", ["**36 weeks or more, 1,800 g or more, under 6 hours old**", "And one of: Apgar 5 or less at 10 minutes, still needs breaths at 10 minutes, pH under 7.0 or base deficit 16 or more in the first hour", "And moderate or severe brain signs", "On the way: heater **off**, measure the temperature, never let the baby get hot"]],
    ["tb", "Seizure or jittery?", ["Seizure", "Jittery"], [["1 to 3 slow jerks a second", "4 to 6 fast, equal ones"], ["Not started by touch", "Started by touch"], ["Goes on when you hold the limb", "**Stops** when you hold it"], ["Eyes turn or stare, pulse changes", "Eyes normal"]]],
    ["dose", "Medicines, after glucose and calcium", [["Phenobarbital", [["First", "20 mg/kg IV in 15–20 minutes"], ["Then", "5 mg/kg by mouth once a day"]], "Can stop the breathing. 200 mg/mL: 0.1 mL + 0.9 mL water = 20 mg/mL"], ["Phenytoin", [["Second", "15–20 mg/kg IV in saline, at most 1 mg/kg a minute"]], "ECG or pulse on"], ["Lorazepam", [["", "0.05 mg/kg IV in 2–5 minutes"]], ""], ["Calcium gluconate 10%", [["Low calcium", "1–2 mL/kg, diluted 1:1, very slowly"]], "Pulse falls: stop. Never beside the vein"], ["Calcium by mouth", [["Per day, in 3 doses", "Calcium 120 mg/kg + phosphorus 60 mg/kg"]], "Suspension with 2 parts calcium to 1 part phosphorus. Count the **elemental** calcium on the label"]]],
    ["tb", "Cause by day", ["Day", "Think of"], [["1", "Asphyxia, low sugar"], ["1–3", "Low sugar, bleeding in a small baby"], ["3–7", "Bilirubin in the brain, meningitis"], ["3–14", "**Tetanus**: spasms when touched, awake"]]]],
  cmp: [["When to treat a seizure", "Every seizure", "Over 3 minutes, or short ones again and again", "Glucose and calcium first in every baby", "diff", ["whonsz11"]],
    ["Cooling", "36 weeks, 1,800 g, within 6 hours, JDWNRH", "36 weeks, moderate or severe signs, within 6 hours, in a hospital with full newborn care", "Phone in the first hour", "same", ["aapnrp25"]]] },

{ id: "neosugar", c: "8A", pg: "18–20", pdf: 18, t: "Newborn: low sugar",
  one: ["Under **45 mg/dL** (2.5 mmol/L) is low. **Signs or under 25: IV at once.**"],
  b: [
    ["s", "Test", ["Under 2 kg, 4 kg or more, mother with diabetes: every 12 hours for 48 to 72 hours", "Every sick, sleepy, jittery, badly feeding baby: now"]],
    ["tb", "What to do", ["Value", "Baby", "Do"], [["25–45", "Well", "Feed at once, test after 1 hour. Stop when 2 values are 45 or more"], ["25–45", "Has signs", "Treat like under 25"], ["**Under 25**", "Any", "**10% dextrose 2 mL/kg** in 5 minutes, then a drip at the daily need. Test after 30 minutes"], ["Still under 45 after 2 boluses", "", "Drip goes on, refer"]]],
    ["s", "Going down", ["45 or more twice: reduce the drip slowly while feeds go up. **Never stop at once**"]]] },

{ id: "neoresp", c: "8A", pg: "21–23", pdf: 21, t: "Newborn: breathing difficulty",
  one: ["60 breaths or more, chest pulling in, grunting or blue: oxygen, warmth, glucose, antibiotic."],
  b: [
    ["tb", "WHO grade", ["", "Breaths a minute", "Grunting or pulling in"], [["Mild", "60–90", "No"], ["Moderate", "60–90", "Yes"], ["Moderate", "Over 90", "No"], ["**Severe**", "Over 90 or **under 30**", "Yes"]]],
    ["tb", "Downes score, for term babies", ["Sign", "0", "1", "2"], [["Breaths a minute", "Under 60", "60–80", "Over 80, or stops"], ["Blue", "No", "In room air", "Also in 40% oxygen"], ["Pulling in", "No", "Mild", "Moderate to severe"], ["Grunting", "No", "Heard with the stethoscope", "Heard without"], ["Air entry", "Normal", "Less", "Hardly any"]]],
    ["tb", "Silverman score, for early babies", ["Sign", "0", "1", "2"], [["Upper chest", "Moves with the belly", "Lags behind", "See-saw"], ["Lower chest pulls in", "No", "A little", "Strongly"], ["Pulling in under the breastbone", "No", "A little", "Strongly"], ["Nostrils flare", "No", "A little", "Strongly"], ["Grunting", "No", "Heard with the stethoscope", "Heard without"]]],
    ["s", "What the points mean", ["Downes: 4 to 7 distress, **over 7 failing**", "Silverman: 0 well, **7 or more failing**, 10 the worst", "Score again after each treatment: the trend helps more than one number"]],
    ["red", "Needs a surgeon or cardiologist", ["Flat belly: diaphragm hernia", "Drools, chokes with the first feed: gullet closed", "**Blue but breathes easily**, oxygen does not help: heart"]],
    ["s", "Pneumothorax", ["Sudden worse, one side bulges. Dark room and torch: that side lights up", "Tension: fine cannula, 2nd or 3rd space, middle of the collarbone, just **above** the lower rib"]]],
  flag: ["The Silverman table prints grunting “with stethoscope” for both 1 and 2 points. For 2 points it must be **without** a stethoscope, as in the Downes table."] },

{ id: "neojaun", c: "8A", pg: "23–24", pdf: 23, t: "Newborn: jaundice",
  one: ["Yellow on **day 1**, yellow palms or soles, or a sleepy yellow baby: measure and start light **now**."],
  b: [
    ["tb", "Bilirubin in mg/dL", ["Age", "Light, healthy", "Light, risk*", "Exchange, healthy", "Exchange, risk*"], [["Day 1", "Any yellow", "Any yellow", "15", "10"], ["Day 2", "15", "10", "25", "15"], ["Day 3 on", "18", "15", "25", "20"]]],
    ["p", "Risk*", "Under 35 weeks, under 2 kg, infection, blood breakdown, asphyxia, ill."],
    ["do", "Light", ["Eyes covered, only a small nappy, as close as the maker allows", "Turn after each feed. Feed often. No routine drip", "Temperature every 4 hours, weight every day, blood every 12 to 24 hours. The eye deceives under the lamp", "Stop when 3 mg/dL under the line"]],
    ["red", "Refer", ["At the exchange line, or limp, arched, fits: go on with light on the way", "Yellow over 3 weeks with **pale stool**, dark urine or conjugated over 2 mg/dL: bile duct closed"]]],
  cmp: [["Limits", "One line for each day", "Charts by **hour of age, weeks and risk**, from 35 weeks", "Look at the chart of the hour, above all in the first 2 days", "diff", ["aapjau22"]],
    ["Before exchange", "Refer at the line", "Act already at 2 mg/dL below it", "Phone earlier", "adds", ["aapjau22"]]] },

{ id: "neosep", c: "8A", pg: "24–29", pdf: 24, t: "Newborn: infection and shock",
  one: ["A newborn does not say “fever”. **Feeds badly, moves little, cold: treat first, prove later.**"],
  b: [
    ["s", "Treat when", ["Breathes over 60 **and** chest pulls in or grunts", "Or two of: over 60 breaths, fits, limp, under 36.5 or over 37.5 °C, no longer feeds, swollen belly or vomits", "Up to day 3: mother had fever, foul water, or waters broken over 18 hours. Look again after 2 days"]],
    ["tb", "Doses, mg/kg each time", ["", "Day 1–7", "Day 8 on"], [["Ampicillin", "50 every 12 h", "50 every 8 h"], ["Ampicillin, meningitis", "100 every 12 h", "100 every 8 h"], ["Gentamicin, 2 kg or more", "4 every 24 h", "4 every 24 h"], ["Gentamicin, under 2 kg", "4 every 48 h", "4 every 36 h"], ["Cloxacillin (pus, navel)", "50 every 8 h", "50 every 8 h"], ["Cefotaxime", "50 every 12 h", "50 every 8 h"], ["Cefotaxime, meningitis", "50 every 8 h", "50 every 6 h"]]],
    ["s", "How long", ["Sepsis 10 days. Not better after 72 hours: culture, or cefotaxime for ampicillin", "Meningitis 14 days or more. Not better after 48 hours: change, refer"]],
    ["do", "Shock: pulse over 180, cold, refill over 3 seconds", ["Warm, oxygen, glucose", "Saline or Ringer’s **10 mL/kg over 10 minutes**, once more after 20 minutes", "Bleeding: 20 mL/kg, then O negative blood, vitamin K 1 mg", "Antibiotic. Day 3 to 4 with weak leg pulses: **heart**, refer"]]],
  cmp: [["Gentamicin, term baby", "4 mg/kg a day", "5 mg/kg in the first week, 7.5 mg/kg after", "Ask your pharmacist which one the hospital uses", "diff", ["whosbi24"]],
    ["Meningitis, how long", "14 days", "3 weeks", "Do not stop at 14 days without the paediatrician", "diff", ["whosbi24"]]] },

{ id: "neofeed", c: "8A", pg: "30–35", pdf: 30, t: "Small baby: transport, kangaroo care, feeding",
  one: ["The best incubator on the road is the **mother’s chest**."],
  b: [
    ["do", "Before the ambulance leaves", ["Stable first. Phone the hospital", "Warm, cap, socks, skin to skin if possible", "Bag, mask, suction, oxygen, light, thermometer", "Glucose, drip, next antibiotic dose; mother’s milk and her blood sample"]],
    ["do", "Which way to feed?", ["Not stable or under 1,000 g: drip", "Can suck: breast", "Cannot suck but swallows: cup, spoon", "Cannot swallow: tube, let it run by itself in 10 to 15 minutes, **never push**"]],
    ["s", "From drip to milk", ["Start 10–15 mL/kg a day, add 10–15 each day", "Stop for vomiting, swollen belly, or over a quarter of the last feed left", "Drip off when two thirds go by mouth"]],
    ["s", "Drip", ["First 24 to 48 hours: 10% dextrose. Then add sodium and potassium", "Micro drip: millilitres per hour = drops per minute"]]] },

{ id: "childresp", c: "8B", pg: "2–7", pdf: 2, t: "Child: cannot breathe well",
  one: ["Noise on breathing **in**: above. Noise on breathing **out**: below. **Quiet and tired: soon stops.**"],
  b: [
    ["tb", "Which one?", ["", "Clue"], [["Croup", "Barks, hoarse, stridor"], ["Foreign body", "Sudden, choked while eating, one side quiet"], ["Abscess behind the throat", "High fever, does not swallow, stiff neck"], ["Diphtheria", "Grey skin in the throat, bull neck, no vaccine"], ["Asthma", "Again and again, wheeze, better with salbutamol"], ["Pneumonia", "Fever, fast breaths, crackles"]]],
    ["s", "Fast breathing", ["Under 2 months 60, 2 to 11 months 50, 1 to 5 years 40"]],
    ["dose", "Severe pneumonia, hospital", [["Ampicillin + gentamicin", [["5 days", "50 mg/kg every 6 h + 7.5 mg/kg once a day"]], "Then amoxicillin"], ["Ceftriaxone", [["Not better after 48 hours", "40 mg/kg every 12 h"]], ""], ["Cloxacillin", [["Boils, air pockets, pus", "50 mg/kg every 6 h, in all 21 days"]], ""]]],
    ["dose", "Severe asthma", [["Salbutamol by nebuliser", [["", "2.5 mg every 20 minutes, 3 times"]], ""], ["Ipratropium", [["Under 12 / over 12 years", "250 / 500 micrograms, 3 times"]], ""], ["Prednisolone", [["", "2 mg/kg a day"]], "Or hydrocortisone IV"], ["Magnesium sulphate", [["Not better", "25–50 mg/kg in 30 minutes"]], ""], ["Adrenaline 1:1,000", [["No air moves, nebuliser impossible", "0.01 mL/kg, most 0.3 mL"]], ""]]],
    ["red", "Asthma that kills", ["Blue, silent chest, tired, confused"]],
    ["dose", "Croup", [["Dexamethasone", [["Once", "0.6 mg/kg"], ["Or", "0.15 mg/kg 4 times a day"]], "Also for mild croup"], ["Adrenaline 1:1,000 by nebuliser", [["Stridor at rest", "0.5 mL/kg, most 5 mL; again after 20 minutes"]], "Then watch at least **3 hours**"]]],
    ["s", "Croup: help", ["Child on the mother’s lap, do not make it cry, do not look into the throat"]]],
  cmp: [["Pneumonia, home", "Co-trimoxazole, or amoxicillin **15 mg/kg** 3 times", "**Amoxicillin at least 40 mg/kg twice a day.** No co-trimoxazole", "The book’s dose is about half", "diff", ["whopd24"]],
    ["Chest pulls in, no danger sign", "Severe: ward", "Amoxicillin at home for 5 days, seen again", "Ward for danger signs, low oxygen, or if the family cannot return", "diff", ["whopd24"]],
    ["When to give oxygen", "Under 94%", "Under 90%; with other emergency signs under 94%", "Higher is no harm where oxygen is enough", "diff", ["whoetat16"]]] },

{ id: "childdry", c: "8B", pg: "7–8, 13–14", pdf: 7, t: "Child: diarrhoea and fluids",
  one: ["Not shocked: **ORS by mouth**. Severe: plan C. Swollen feet or very thin: **another plan**."],
  b: [
    ["tb", "How dry?", ["Two signs or more", "Name", "Give"], [["Sleepy or limp, sunken eyes, cannot drink, fold stays **2 seconds**", "Severe", "Plan C, drip"], ["Restless, sunken eyes, drinks fast, fold goes slowly", "Some", "ORS, then look again"], ["Fewer", "None", "More to drink, food, home"]]],
    ["tb", "Plan C: 100 mL/kg Ringer’s lactate", ["Age", "30 mL/kg in", "then 70 mL/kg in"], [["Under 1 year", "1 hour", "5 hours"], ["Over 1 year", "30 minutes", "2½ hours"]]],
    ["s", "On the way", ["No vein: tube, ORS 20 mL/kg an hour for 6 hours", "Look every 15 to 30 minutes. As soon as the child drinks: ORS 5 mL/kg an hour", "Zinc 10 to 14 days: 10 mg under 6 months, 20 mg over", "Go on with breast and food"]],
    ["tb", "Daily fluid, the 4-2-1 rule", ["Weight", "mL an hour"], [["First 10 kg", "4 for each kg"], ["10–20 kg", "+ 2 for each kg"], ["Over 20 kg", "+ 1 for each kg"], ["Example 15 kg", "40 + 10 = **50**"]]],
    ["s", "Low sugar, under 60 mg/dL", ["Awake: feed. Unconscious: 10% dextrose 5 mL/kg, test after 30 minutes"]]],
  cmp: [["Drip for daily needs", "Half-strength saline with 5% glucose", "**Normal saline or Ringer’s with 5% glucose**: half-strength lowers the sodium", "From 28 days to 18 years; add potassium as needed", "diff", ["aapfluid18"]],
    ["Zinc", "10 or 20 mg", "5 mg also works, with less vomiting", "Bhutan’s dose stays right", "adds", ["whopd24"]]] },

{ id: "childfit", c: "8B", pg: "8–10", pdf: 8, t: "Child: seizures and meningitis",
  one: ["Seizure still there after **5 minutes**: treat. Fever, sleepy, stiff: **antibiotic now**, puncture later."],
  b: [
    ["do", "Seizure", ["On the side, oxygen, **glucose** (low: 10% dextrose 5 mL/kg)", "Diazepam 0.2–0.3 mg/kg IV slowly, or **0.5 mg/kg into the rectum**. Not into the muscle", "Still fits: once more", "Phenytoin 15–20 mg/kg in saline, 1 mg/kg a minute", "Phenobarbital 20 mg/kg; after diazepam it can stop the breathing", "Refer"]],
    ["s", "Into the rectum", ["Dose in a small syringe, thin tube 4 to 5 cm in, push, then air", "Hold the buttocks together for some minutes"]],
    ["s", "Seizure with fever, 6 months to 5 years", ["Short, then awake: look for the cause of the fever", "**Puncture** when 6 to 12 months, already on an antibiotic, stiff, or not awake", "No long-term medicine"]],
    ["dose", "Meningitis over 2 months", [["Ceftriaxone", [["First", "100 mg/kg, then 50 mg/kg every 12 h"]], "Or cefotaxime 50 mg/kg every 6 h"], ["Dexamethasone", [["With the first dose", "0.15 mg/kg every 6 h"]], ""], ["Vancomycin", [["Pneumococcus likely", "Add"]], ""]]],
    ["s", "How long", ["Meningococcus 5 to 7 days, Haemophilus 7 to 10, pneumococcus 10 to 14, gut germs 21"]],
    ["s", "Pressure in the head", ["Head up 30°, mannitol 20% 5 mL/kg, sodium and glucose, refer"]]],
  cmp: [["Diazepam at each fever", "Possible for worried parents", "Not advised: more harm than use", "Teach the family what to do", "diff", ["aapfeb"]],
    ["Next medicine", "Phenytoin", "Levetiracetam, valproate or phenytoin work equally", "Levetiracetam does not harm heart or vein", "adds", ["esett19"]],
    ["Fever medicine to prevent seizures", "Sponge, paracetamol", "They comfort, they do not prevent", "Do not cool a shivering child", "diff", ["aapfeb"]]] },

{ id: "childshock", c: "8B", pg: "10–13", pdf: 10, t: "Child: shock",
  one: ["The pressure falls **last**. Cold hands, slow refill, weak fast pulse: this is already shock."],
  b: [
    ["tb", "Low upper pressure", ["Age", "Under, mmHg"], [["1–12 months", "70"], ["1–10 years", "70 + 2 × age"], ["Over 10 years", "90"]]],
    ["do", "First 15 minutes", ["Oxygen, vein; after 90 seconds **bone**", "Glucose", "Saline or Ringer’s 20 mL/kg; heart 5–10 mL/kg slowly; ketones 10–20 mL/kg in 1 to 2 hours", "Look at liver, lungs, pulse after **each** bolus", "Fever: ceftriaxone 75 mg/kg", "Still shocked: cold skin adrenaline, warm skin noradrenaline"]],
    ["s", "Bleeding", ["Not better after 40 to 60 mL/kg: blood. Better: blood earlier", "Find where: chest, belly, pelvis, thigh, scalp in a baby"]],
    ["dose", "Allergic shock", [["Adrenaline 1:1,000 (1 mg/mL)", [["**Thigh muscle**", "**0.01 mL/kg** (0.01 mg/kg), again after 5 minutes"]], "10 kg: 0.1 mL. 20 kg: 0.2 mL"]]]],
  cmp: [["Allergic shock: route", "Vein or bone first; muscle only if there is no vein", "**Into the thigh muscle first**, every 5 minutes. IV only in an ICU", "Do not look for a vein. Inject the thigh", "diff", ["rcuk21", "wao20"]],
    ["Allergic shock: repeat", "Every 20 minutes", "Every **5 minutes**", "Five", "diff", ["rcuk21"]],
    ["Fluid in fever illness", "20 mL/kg as fast as needed, 3 times", "10 to 20 mL/kg, over 30 to 60 minutes where there is no ICU", "Fast fluid killed more children than it saved where there was no ICU", "diff", ["whoetat16", "ssckid26"]]],
  flag: ["**Dangerous: Table 8B.6** gives adrenaline into the muscle as “0.1 **mg**/kg of 1:10,000”. It is ten times too much. Right: **0.01 mg/kg** = 0.01 mL/kg of 1:1,000."] },

{ id: "childsam", c: "8B", pg: "14–16", pdf: 14, t: "Child: severe malnutrition",
  one: ["**No drip, no furosemide, no iron** at the start. Warmth, sugar, small feeds day and night, antibiotic."],
  b: [
    ["s", "Who", ["Arm under **115 mm**, weight for height under −3 Z, or swelling of **both feet**"]],
    ["tb", "First two days", ["Problem", "Do"], [["Low sugar, under 54 mg/dL: assume it", "F-75 now, or 50 mL of 10% sugar water; unconscious 5 mL/kg IV. Then every 2 to 3 hours, **also at night**"], ["Cold, armpit under 35 °C", "Feed, cover the head, skin to skin"], ["Dry", "**ReSoMal** 5 mL/kg every 30 minutes for 2 hours, then 5–10 mL/kg an hour. Drip only in shock"], ["Infection: assume it", "Well: antibiotic by mouth. Ill: ampicillin 50 mg/kg every 6 h + gentamicin 7.5 mg/kg a day"], ["Salts", "Potassium and magnesium in the food, no salt"]]],
    ["red", "Too much fluid", ["Breaths 5 and pulse 15 a minute higher: **stop**, look after 1 hour"]],
    ["s", "Later", ["Folic acid 5 mg, then 1 mg; zinc. Vitamin A see below", "Iron 3 mg/kg only when the child gains weight, usually week 2", "Cloudy eye: vitamin A days 1, 2 and 14, antibiotic drops, atropine, cover"]]],
  cmp: [["Vitamin A, no eye signs", "High dose for all on day 1", "High dose only if the feeds are **not** already fortified", "Ready-made F-75: no extra high dose", "diff", ["whowast23"]],
    ["Antibiotic by mouth", "Co-trimoxazole", "Amoxicillin", "See Bhutan’s newer <a href=\"#/bt/imnci\">IMNCI book</a>", "diff", ["whowast23"]]] },

{ id: "earlypreg", c: "9", pg: "2–3", pdf: 2, t: "Bleeding in early pregnancy",
  one: ["Pain or bleeding and could be pregnant: think of an **ectopic** until you see the pregnancy in the womb."],
  b: [
    ["tb", "Which one?", ["", "Cervix", "Bleeding", "Do"], [["Threatened", "Closed", "Little", "Ultrasound, wait"], ["Inevitable", "Open", "More, pain", "Empty the womb"], ["Incomplete", "Open, tissue", "Much", "Take out the tissue you see; vacuum (MVA)"], ["Complete", "Closed again", "Stops", "Check"], ["Missed", "Closed", "None", "Refer"], ["Septic", "Any", "Foul, **fever**", "Antibiotic IV, fluid, tetanus, empty the womb, refer"]]],
    ["dose", "Misoprostol instead of vacuum, bleeding not heavy", [["Misoprostol", [["Once", "600 micrograms by mouth or 400 under the tongue"]], ""]]],
    ["red", "At once", ["Shock, stiff belly, shoulder pain: ectopic or torn womb", "Rh negative: anti-D as your hospital does"]]] },

{ id: "eclamp", c: "9", pg: "3–4, 9", pdf: 3, t: "Eclampsia",
  one: ["Seizure after 20 weeks or after birth is **eclampsia**: magnesium, pressure down, baby out."],
  b: [
    ["do", "Now", ["Help, on the left side, oxygen, protect from injury", "**Magnesium sulphate**, below", "Pressure 160/110 or more: hydralazine 5 mg IV, look after 5 to 20 minutes", "Catheter: count the urine. Listen to the baby", "Birth: eclampsia within 12 hours, stable mother first"]],
    ["tb", "Magnesium", ["", "How"], [["Vein", "**4 g** (8 mL of 50%) + 12 mL water, in 5 minutes or more"], ["Muscle", "+ 5 g deep in **each** buttock (10 g)"], ["Every 4 hours", "5 g in one buttock, until 24 hours after the birth or the last seizure"]]],
    ["red", "Before every dose", ["Knee jerk there, breaths over **16**, urine over 30 mL an hour", "Not so: stop; **calcium gluconate 10%, 10 mL slowly IV**, breathe for her"]],
    ["ref", "Referring?", ["Give the full first dose of magnesium **before** the journey"]]],
  cmp: [["When after birth", "Up to 48 hours", "Most start by then, but later ones happen", "Ask every young woman with a seizure about a birth", "adds", ["lpe24"]],
    ["Tablets", "Hydralazine, labetalol", "Nifedipine by mouth is as good", "Useful without a vein", "adds", ["whopre11"]]],
  flag: ["The book starts **dopamine** when the upper pressure falls below 80 after treatment. First stop the pressure drip, turn her on the left side, give fluid and look for **bleeding**."] },

{ id: "labour", c: "9", pg: "4–6", pdf: 4, t: "Labour that does not go on",
  one: ["Use the partograph for every woman. Stuck: **do not give oxytocin**, refer."],
  b: [
    ["tb", "Too long", ["Part", "First birth", "Later births"], [["5 to 10 cm", "Over 12 hours", "Over 10 hours"], ["Pushing", "Over 3 hours", "Over 2 hours"]]],
    ["red", "Obstructed", ["Head stays high, much swelling and overlap of the skull", "Ring across the belly: the womb will tear", "Urine with blood, foul water, mother ill"]],
    ["do", "Then", ["Fluid, antibiotic, oxygen, catheter", "Fully open and head **deep**: vacuum", "All others: caesarean. A health worker with birth and breathing kit goes with her, and the partograph"]]],
  cmp: [["Slow labour", "The same limits", "WHO 2018: active labour from 5 cm; 12 and 10 hours", "No change", "same", ["whoinp18"]]] },

{ id: "ppheb", c: "9", pg: "6–8", pdf: 6, t: "Bleeding and infection after birth",
  one: ["A woman can bleed to death in minutes. **Everything at the same time.**"],
  b: [
    ["do", "All together", ["Call, flat, 2 big veins, blood for cross-match, warm", "**Rub the womb**, empty the bladder", "Oxytocin 10 units IM, then 10–40 units in 500–1,000 mL", "**Tranexamic acid 1 g IV** in 10 minutes, within 3 hours; again after 30 minutes", "Look: placenta complete? tear? blood that does not clot?", "Goes on: misoprostol 800 micrograms under the tongue, ergometrine 0.2 mg IM, carboprost 250 micrograms IM", "Two hands on the womb, balloon, press the aorta, refer"]],
    ["red", "Not for her", ["Ergometrine: high pressure, heart disease", "Carboprost: asthma"]],
    ["s", "Placenta does not come in 30 minutes", ["Empty bladder, oxytocin, steady pull; then by hand with pain relief, or refer"]],
    ["s", "Fever after birth", ["Womb sore, foul flow: ampicillin 2 g every 6 h, gentamicin 5 mg/kg a day, metronidazole 500 mg every 8 h", "Also look at breast, wound, urine, legs, lungs, malaria", "Not better after 72 hours: ultrasound for tissue or pus"]],
    ["ref", "Newer Bhutan guide", ["<a href=\"#/bt/pph\">Bleeding after birth</a> in this section has more"]]],
  cmp: [["When does it start?", "Over 500 mL", "WHO 2025: already **300 mL** with a changed pulse or pressure, or 500 mL", "Measure in a bag, start earlier", "diff", ["whopph25"]],
    ["Misoprostol", "800–1,000 micrograms in the rectum as one way", "800 micrograms under the tongue", "The rectum is slower", "diff", ["whopph25"]]] },

{ id: "coldheat", c: "10", pg: "2–4, 7", pdf: 2, t: "Cold, heat, drowning",
  one: ["Cold: gentle and slow, nobody is dead until **warm and dead**. Heat: **cool first, then drive**."],
  b: [
    ["do", "Frostbite", ["Dry, no tight things, no smoking. **Do not thaw** if it can freeze again", "Water of **40 to 42 °C** until soft and red; strong pain relief", "Ibuprofen 12 mg/kg a day, aloe, loose dressing, tetanus", "No cutting early"]],
    ["do", "Too cold, under 35 °C", ["Move gently: a jolt can start VF, above all **under 30 °C**", "Feel the pulse 30 to 45 seconds; none: CPR", "Wet clothes off, blankets, warm air; warm drip of 40 °C; deeper: warm washing of bladder, chest", "Alcohol: thiamine 100 mg"]],
    ["tb", "Too hot", ["", "Exhaustion", "**Heat stroke**"], [["Temperature", "Normal to 40 °C", "Over 40 °C"], ["Mind", "Clear", "**Confused, fits, coma**"], ["Do", "Shade, fluid, salt. Not better in 30 minutes: cool", "Cool at once to 39 °C, ABC, glucose, sodium, muscle and kidney"]]],
    ["s", "Drowning", ["Lack of oxygen is the problem: **breaths first**", "Salt or sweet water makes no difference for treatment", "Coughs, short of breath or low oxygen afterwards: keep and watch"]]],
  cmp: [["How to cool heat stroke", "“Immediate cooling”, no way named", "**Cold water bath** is the fastest; otherwise wet the skin and fan", "Do not wait for the ambulance", "adds", ["erc25b", "aha25b"]]] },

{ id: "sting", c: "10", pg: "4–7", pdf: 4, t: "Stings and snakebite",
  one: ["Rash with breathing trouble or low pressure: **adrenaline 0.5 mg into the thigh**."],
  b: [
    ["do", "Bee, wasp", ["Sting out at once, wash, ice", "Adrenaline 0.5 mg IM (child 0.01 mg/kg), again after 5 minutes", "Fluid, salbutamol; then antihistamine", "Can come back after 8 to 12 hours: watch", "Many stings: kidney, muscle, blood"]],
    ["do", "Snake", ["Calm, limb still in a splint, rings off", "No cut, no suck, no herb, no ice", "Tight bands: open only in hospital with antivenom ready", "**20-minute clotting test**, eyelids, swelling, urine colour"]],
    ["s", "Antivenom when", ["Bleeds, blood does not clot, platelets under 100", "Drooping lids, weak", "Shock, dark urine, kidney failure", "Swelling over **half the limb** in 48 hours, or fast"]],
    ["s", "How", ["Adrenaline ready in the syringe. **10 vials (100 mL)** in saline over 1 hour. **Child: same dose as an adult**", "Clotting test again after 6 hours; still liquid: the same dose again"]],
    ["ref", "Use the newer guide", ["<a href=\"#/bt/snake\">Snakebite guideline</a> in this section"]]],
  cmp: [["Antihistamine, steroid", "Promethazine and hydrocortisone in the plan", "Not part of emergency treatment", "Only after adrenaline", "diff", ["rcuk21"]]] },

{ id: "mushalt", c: "10", pg: "8–10", pdf: 8, t: "Mushrooms and height",
  one: ["Ill **6 hours or more** after the mushroom: the liver is in danger, even if the patient feels better on day 2."],
  b: [
    ["tb", "Mushroom", ["When, what", "Kind", "Do"], [["Under 2 hours, vomits", "Stomach", "Fluid"], ["**6 to 24 hours**, vomits; liver on day 2–3", "**Amatoxin**", "Refer at once. Fluid, glucose, INR; charcoal"], ["Wet: tears, spit, slow pulse", "Muscarine", "Atropine"], ["Confused, hot, wide pupils", "Nerves", "Quiet, diazepam"], ["Red and fast pulse after **alcohol**", "Like disulfiram", "Fluid, no alcohol for days"]]],
    ["tb", "Height, over 2,440 m", ["", "Signs", "Do"], [["Mild", "Headache, sick, bad sleep", "**Do not climb.** Acetazolamide 125–250 mg twice a day"], ["Moderate", "Worse", "Go down; oxygen; dexamethasone 4 mg every 6 h"], ["**HACE** brain", "Staggers, confused", "**Down now.** Dexamethasone 8 mg, then 4 mg every 6 h, oxygen, bag"], ["**HAPE** lung", "Cough, breathless at rest", "**Down now**, warm, oxygen; nifedipine slow-release 30 mg every 12 h"]]]],
  cmp: [["Penicillin, silymarin for amatoxin", "“Consider”", "Unproven, like acetylcysteine", "Never delay the referral for them", "diff", ["msdmush"]],
    ["Danger time", "6 hours", "Usually over 5 hours", "Treat 5 hours as danger", "diff", ["msdmush"]],
    ["Nifedipine", "30 mg slow-release twice a day", "The same, when descent and oxygen are not possible", "Going down is the treatment", "same", ["wms24"]]],
  flag: ["Page 8 says the poisons are “heat **labile**” and so are not destroyed by cooking. It must be **heat stable: cooking does not make a mushroom safe**."] },

{ id: "poison", c: "10", pg: "10–15", pdf: 10, t: "Poisoning: toxidromes and antidotes",
  one: ["Treat the patient, not the poison: **airway, glucose, naloxone, oxygen.**"],
  b: [
    ["tb", "What the body tells you", ["Picture", "Poison", "Do"], [["**Small** pupils, slow breaths, sleepy", "Opioid", "Bag, naloxone"], ["**Small** pupils, **wet**, slow pulse, twitching", "Pesticide", "Atropine, oxygen, pralidoxime"], ["**Wide** pupils, **dry**, hot, no urine", "Atropine, datura", "Cool, benzodiazepine"], ["**Wide** pupils, **sweating**, fast", "Amphetamine, cocaine", "Cool, benzodiazepine"], ["Stiff, jerky, hot, clonus", "Serotonin", "Cool, benzodiazepine"], ["Neck or eyes pulled", "Haloperidol", "Promethazine, trihexyphenidyl"], ["Fast deep breaths, ringing ears", "Aspirin", "Bicarbonate, dialysis"], ["Sweating, confused", "Insulin, gliclazide", "Glucose, octreotide"]]],
    ["do", "Take it away", ["Clothes off, wash with much water, protect yourself", "Eye: 1 to 2 litres", "**Charcoal 1 g/kg within 1 hour**, only awake or intubated", "Not for acid, alkali, petrol, alcohol, iron, lithium", "Do not make the patient vomit"]],
    ["tb", "Antidotes", ["Poison", "Adult", "Child"], [["Paracetamol", "Acetylcysteine 150 mg/kg in 1 h, 50 in 4 h, 100 in 16 h", "The same"], ["Opioid", "Naloxone 0.4–2 mg", "0.1 mg/kg, most 2 mg"], ["Pesticide", "Atropine 1–3 mg, **double every 5 minutes** until the chest is dry", "0.05 mg/kg, double"], ["Benzodiazepine", "Bag. Flumazenil 0.2 mg rarely", "0.01 mg/kg"], ["Tricyclic, wide QRS", "Bicarbonate 1–2 mEq/kg", "The same"], ["Methanol", "Fomepizole 15 mg/kg, or ethanol 10% 10 mL/kg", "The same"], ["Isoniazid", "Pyridoxine: gram for gram, else 5 g", "70 mg/kg, most 5 g"], ["Heparin", "Protamine 1 mg for 100 units", ""], ["Rat poison (warfarin type)", "Vitamin K 20 mg a day", "1–5 mg a day"], ["Lignocaine, bupivacaine", "Lipid 20%: 100 mL, then 400 mL in 20 min", "1.5 mL/kg"]]],
    ["ref", "Use with", ["<a href=\"#/bt/stg1/poison\">Poisoning in the STG</a>, and the medicine pages of the formulary"]]],
  cmp: [["Atropine for pesticides", "1 mg every 5 minutes; child 0.01–0.02 mg/kg", "**1 to 3 mg, then double** every 3 to 5 minutes; child **0.05 mg/kg**", "The same dose again and again is too slow", "diff", ["edd08", "msdop"]],
    ["Pralidoxime", "Then 500 mg an hour", "8 mg/kg an hour", "Never instead of atropine", "same", ["msdop"]],
    ["Vomiting syrup (ipecac)", "Dose given", "No longer used", "Do not give", "diff", ["msdgen"]]],
  flag: ["Naloxone for a child is printed “0.01 mg” without “per kg”. The table above uses 0.1 mg/kg (MSD Manual).",
    "Antivenom is printed as “4–6 vials” for a child and 10 for an adult. **Children need the adult dose** (page 6 of the same chapter says so).",
    "Flumazenil for an adult is printed “0.2 mg/**kg**”. It means **0.2 mg**; for a child 0.01 mg/kg."] },

{ id: "trauma", c: "11", pg: "2–9, 14–16", pdf: 2, t: "Major injury: chest, belly, pelvis",
  one: ["Find it by **ABCDE**, treat it as you find it. No X-ray for a tension pneumothorax."],
  b: [
    ["tb", "Chest: kills in minutes", ["Injury", "Signs", "Do"], [["Tension pneumothorax", "Shock, one side quiet, full neck veins", "**Needle**, then tube"], ["Open wound", "Sucks air", "Dressing closed on 3 sides, tube at another place"], ["Much blood", "Shock, dull side", "Tube and blood. **1,500 mL at once or 200 mL an hour for 2 to 4 hours: surgeon**"], ["Tamponade", "Low pressure, full neck veins, soft heart sounds", "Ultrasound, needle, open"], ["Flail chest", "Piece moves the wrong way", "Oxygen, pain relief, support breathing; careful with fluid"]]],
    ["do", "Chest tube", ["4th or 5th space, mid-armpit line, arm up", "Numb the skin and the lining. Cut 4 cm along the rib", "Go in **over the top** of the lower rib with a blunt clamp, feel with the finger", "Tube up and back, water seal, stitch, X-ray"]],
    ["s", "Belly", ["Unstable + fluid on ultrasound (FAST), stiff belly, bowel outside or free air: **operate**", "Stable: CT, or look again and again", "Spleen, liver, then bowel. Seat belt mark: bowel and spine"]],
    ["s", "Pelvis", ["Press once. Binder", "Blood at the urine opening: **no catheter**"]],
    ["tb", "How much blood is lost?", ["Class", "Loss", "Signs"], [["1", "Up to 15%", "Almost normal"], ["2", "15–30%", "Fast pulse, narrow pressure"], ["3", "30–40%", "**Pressure falls**, confused"], ["4", "Over 40%", "Dying"]]],
    ["ref", "Transfer", ["Needs a tube, blood or an operation; head, neck, pelvis, open bone, limb without pulse", "First stabilise and splint, phone, send papers and pictures"]]],
  cmp: [["Fluid", "At least 2 litres Ringer’s lactate", "Little fluid, **blood early**, upper pressure 80–90 until it stops (not in head injury)", "2 litres thin the blood", "diff", ["nice39", "eutr23"]],
    ["Tranexamic acid", "Not mentioned", "**1 g IV within 3 hours**, then 1 g in 8 hours", "Give before the journey", "adds", ["nice39", "eutr23"]],
    ["Needle, where", "2nd space", "4th or 5th space in front of the armpit line, or the 2nd", "In a thick chest use the side", "diff", ["atls11"]],
    ["Free fluid in the belly", "Washing (DPL) as one way", "Ultrasound (FAST), CT", "DPL only without ultrasound", "diff", ["atls11"]]] },

{ id: "burnw", c: "11", pg: "10–14", pdf: 10, t: "Burns and wounds",
  one: ["Cool with running water, cover, **fluid by urine**. Ring-shaped deep burn: cut early."],
  b: [
    ["tb", "How deep?", ["", "Looks", "Feels"], [["Shallow", "Red, dry", "Pain. Heals in 3–6 days"], ["Upper middle", "Blisters, wet, turns white when pressed", "Much pain, 1–3 weeks"], ["Deep middle", "Red-white, does not blanch", "Only pressure, over 3 weeks"], ["Full", "White, black, leather", "**No pain**, needs a graft"]]],
    ["do", "Fluid, over 10% (not counting only red skin)", ["Ringer’s lactate **2 mL × kg × %**", "Half in the first 8 hours **from the burn**, half in 16", "Then by urine"]],
    ["s", "Special", ["Chemical: wash long. Alkali goes deeper than acid", "Current: ECG and monitor, small skin mark, much muscle inside, dark urine", "Soot, hoarse, burnt nose hair: tube early. Fire in a room: carbon monoxide", "Ring around limb or chest: **escharotomy**"]],
    ["s", "Wounds", ["Test nerve, tendon, vessel **before** you numb", "Wash with much saline, dead tissue and foreign bodies out", "Up to 12 hours you can close; face longer; bite, dirty: leave open", "Antibiotic: hand, foot, bite, puncture, open joint or bone, weak immunity", "Look after 48 hours. Tetanus"]],
    ["tb", "Stitches", ["Place", "Thread", "Out after"], [["Face", "6-0", "5 days"], ["Neck", "5-0", "5–6 days"], ["Scalp, body", "3-0, 4-0", "7–10 days"], ["Hand, foot, over joints", "4-0", "7–10 days"]]]],
  cmp: [["First fluid", "2 mL/kg/%", "Adults 2 mL, **children 3 mL**, and daily fluid for small children. The STG says 4", "It is only a start: urine 0.5 mL/kg an hour, child 1", "diff", ["atls11", "msdburn"]],
    ["Silver cream", "For most", "Simple non-stick dressing for shallow burns", "None before a transfer: it hides the depth", "diff", ["isbi16", "msdburn"]]],
  flag: ["The degrees in Table 11.1 are shifted: a **deep middle** burn is called 3rd degree and a full one 4th. Write **the depth in words**.", "The heading “Fasciotomy” describes an **escharotomy**: only the burnt skin is cut."] },

{ id: "head", c: "11", pg: "16–23", pdf: 16, t: "Head injury, and injury in pregnancy",
  one: ["The first blow is done. You prevent the second: **no low oxygen, no low pressure**."],
  b: [
    ["tb", "By coma score", ["GCS", "Do"], [["**8 or less**", "Tube, CT, neurosurgeon"], ["9–12", "CT, ward"], ["13–15", "Rule for CT; watch. Ward if drowsy, very old or young, pregnant, drunk, skull broken"]]],
    ["red", "Pressure in the head rises", ["**One wide fixed pupil**, weak on one side, arms or legs stretch", "Headache and vomiting get worse, GCS falls by 2", "Blue behind the ear or around the eyes, clear water from nose or ear"]],
    ["tb", "On the CT", ["", "Shape", "From"], [["Epidural", "**Lens**", "Artery, skull fracture; can wake up, then coma. Operate fast"], ["Subdural", "**Crescent**", "Veins; old, alcohol, blood thinner"], ["Subarachnoid", "In the grooves", "Small vessels"]]],
    ["do", "Treatment", ["Neck still, oxygen, upper pressure 110 or more, saline", "Head up 30°, glucose, no fever, stop seizures", "One pupil wide: mannitol 20% 5 mL/kg fast, breathe a little faster **only** until the operation", "Tetanus; antibiotic for an open skull. **No steroid**"]],
    ["s", "Object sticks in", ["Leave it, pad it, shorten it, operate"]],
    ["s", "Pregnant", ["Save the **mother first**: that saves the baby", "From 20 weeks tilt her to the left", "Rh negative: anti-D", "Hard sore belly, bleeding: placenta torn off. Ask, alone, about violence"]]],
  cmp: [["Fluid", "Limit fluid", "Normal volume; upper pressure at least 100–110", "A dry patient with low pressure loses more brain", "diff", ["btf16"]],
    ["Who gets a CT", "Moderate and severe", "Also mild, by a rule: vomits twice, GCS under 15 after 2 hours, over 65, blood thinner", "PECARN for children", "diff", ["nice232", "pecarn"]],
    ["Tranexamic acid", "Not mentioned", "Within 3 hours, in mild and moderate injury, fewer deaths", "Think of it when GCS is 9 or more", "adds", ["crash3"]]],
  flag: ["Phenytoin speed is printed “under 50 **mg/kg**/minute”. Right: at most **50 mg a minute** in an adult.", "Phenobarbital is printed “10–20 mg/**g**”; it must be mg/**kg**."] },

{ id: "belly", c: "11", pg: "23–29", pdf: 23, t: "Sudden belly pain, urology, women’s emergencies",
  one: ["Pain first, then vomiting, stiff belly: surgeon. **Pregnancy test in every woman** who could be pregnant."],
  b: [
    ["tb", "Which one?", ["Illness", "Clue", "Do"], [
      ["Appendix", "Navel, then right below; no hunger", "Antibiotic IV, refer"],
      ["Gall bladder", "Right above, after fat, fever", "Fluid, antibiotic, ultrasound"],
      ["Pancreas", "Through to the back, alcohol, stones", "Ringer’s, pain relief, lipase or amylase"],
      ["Bowel closed", "Cramps, swollen, no wind, old scar or **hernia**", "Tube, fluid, X-ray; constant pain: operate"],
      ["Hole in the stomach", "Sudden, whole belly like a board, painkillers", "Air under the diaphragm; operate"],
      ["Bowel without blood", "**Pain much worse than the findings**, irregular pulse", "CT with contrast, surgeon"],
      ["Aorta tears", "Old man, back pain, pulsing lump, shock", "Surgeon now, little fluid"]]],
    ["red", "Hours count", ["**Twisted testis:** sudden, high, lies across, no reflex. Saved in 80 to 100% within 6 hours. Do not wait for the ultrasound", "**Ectopic:** missed period, pain, faints, pale. Blood and operation", "**Twisted ovary:** comes and goes on one side, vomits", "Foreskin stuck behind the head: press 5 to 10 minutes, then slit"]],
    ["s", "Cannot pass urine", ["Catheter. Not with blood at the opening after an injury: through the belly wall", "Look for prostate, stricture, constipation, **spinal cord**"]]],
  cmp: [["Pancreatitis: antibiotic", "Broad antibiotic for all", "**None** without infection", "Food again within 24 to 48 hours", "diff", ["acgpan24"]],
    ["Appendicitis", "Antibiotic, refer if not better", "Operation is the standard; antibiotic alone for chosen patients", "Refer all from a place without surgery", "diff", ["wsesapp"]]] }
]);
