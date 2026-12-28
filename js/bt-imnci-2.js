/* Hospital Based IMNCI, 3rd edition, October 2024 (Ministry of Health, Bhutan). Module 2: the sick young infant. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(window.BT_IMNCI = window.BT_IMNCI || []).push(
{ id: "neocare", pg: "70, 94–97", pdf: 79, t: "Every sick young infant: care, watching, going home",
  one: ["**Warm, glucose, oxygen, drip, vitamin K, antibiotics.** Then watch ten things."],
  b: [
    ["do", "Support", ["Keep warm.", "Drip; no milk while very sick.", "Refill over 3 seconds with a fast weak pulse: treat shock.", "Low glucose: 10% glucose 2 mL/kg.", "Vitamin K 1 mg IM if not given at birth.", "Blue or grunting: oxygen. Watch SpO₂.", "Stops breathing: touch gently. Not enough: bag and mask."]],
    ["tb", "T.A.B.C.F.M.F.M.C.F.", ["Letter", "Look", "Do"], [
      ["T", "Temperature", "Cold: skin to skin or warmer. Hot: fewer clothes, think of sepsis"],
      ["A", "Airway", "Position, clear the nose"],
      ["B", "Breathing", "Oxygen; no breathing: bag and mask"],
      ["C", "Circulation: cold, slow refill, pulse over 180", "10 to 20 mL/kg saline or Ringer’s lactate"],
      ["F", "Fluid", "In and out on a chart"], ["M", "Medicine", "Antibiotics on time"],
      ["F", "Feeds", "How much, how often"], ["M", "Monitor", "Colour, heart, breathing, refill, danger signs"],
      ["C", "Communication", "Parents; phone the next hospital"], ["F", "Follow-up", "Growth, development, vaccines"]]],
    ["s", "Going home", ["Written summary: birth, illness, treatment, state today", "Feeding, medicines, danger signs, date of visit, vaccines", "Tell the health worker near the family", "Back at once: feeds badly, hot or cold, vomits, blood or slime in stool, little urine, fast or hard breathing, sleepy or irritable"]],
    ["s", "Infection from the mother", ["Syphilis, hepatitis B, HIV, TB: use the national guideline for each"]]],
  cmp: [["Speed of the shock fluid", "10 to 20 mL/kg in **5 to 10 minutes**", "WHO 2016 for all children: over 30 to 60 minutes", "Newborns, above all preterm: 10 mL/kg, slower, unless blood or fluid was clearly lost", "diff", ["whoetat16"]]],
  rel: [["newborn-examination", "Examination of the newborn"], ["neoshock-child", "Shock in newborns"]] },

{ id: "asphyxia", pg: "76", pdf: 85, t: "After birth asphyxia",
  one: ["Apgar **under 7 at 1 minute**. Keep warm, glucose, treat seizures. Moderate and severe: **refer**."],
  b: [
    ["tb", "How severe", ["Degree", "At 1 minute"], [["Moderate", "Apgar 4 to 6, slow or gasping"], ["Severe", "Apgar 3 or less, no breathing"]]],
    ["s", "Next 2 to 3 days", ["Irritable or coma, floppy or stiff, seizures", "Pauses in breathing, sucks badly", "Also low glucose, shock, kidney failure"]],
    ["do", "Care", ["Warmer. Check glucose.", "Seizure: phenobarbital, see coma and convulsions. Look again after 72 hours.", "Emergency signs: drip fluid by age.", "No emergency sign: breast, or tube with breast milk 15 to 20 mL/kg a day, 15 to 20 mL/kg more each day."]],
    ["s", "No milk now", ["Unconscious, many seizures, stops breathing, shock, moderate or severe distress", "Blocked bowel, necrotising enterocolitis, vomiting, swollen belly, blood in stool"]],
    ["do", "Stop phenobarbital", ["Nerve examination normal at discharge: stop before home.", "Not normal: 1 month more. Then normal: reduce over 2 weeks, stop.", "Still not normal: refer for EEG."]]],
  cmp: [
    ["Stopping phenobarbital", "Normal examination at discharge", "WHO 2011: no seizure for **72 hours** and normal examination or EEG: stop, no need to reduce slowly if it is the only drug", "Same aim: short treatment", "same", ["whonsz11"]],
    ["Preventive phenobarbital", "Not advised for babies without seizures", "WHO 2011: **do not give**", "Only for seizures", "same", ["whonsz11"]],
    ["Cooling", "Not written", "AHA and AAP: cooling for babies of **36 weeks or more** with moderate or severe brain illness, in a hospital with full newborn care, started within 6 hours", "Phone the referral hospital early. Do not cool on your own and never let the baby get hot", "adds", ["aapnrp25"]]],
  flag: ["The text says “Apgar score of ≤ 3 minute of life”. It means 3 or less at 1 minute."],
  rel: [["asphyxia-child", "Birth asphyxia"]] },

{ id: "neosepsis", pg: "77–80", pdf: 86, t: "Newborn sepsis and meningitis",
  one: ["**Early (under 72 hours)** comes from the mother. **Late** comes from home or hospital. Signs are vague: a baby who feeds badly is septic until shown otherwise."],
  b: [
    ["s", "Risk of early sepsis", ["Mother over 38 °C before or in labour", "Waters broken over **18 hours**, or they smell", "One unclean or more than 3 vaginal examinations", "Labour over 24 hours, instruments", "Apgar 3 or less at 1 minute, hard resuscitation", "Under 2,500 g or preterm"]],
    ["s", "Risk of late sepsis", ["Hospital: preterm, small, ventilator, lines, drip", "Home: poor hygiene and cord care, bottle, other feeds before milk"]],
    ["s", "Signs", ["**Under 35.5 °C or over 37.5 °C**", "Less active, sleepy, weak cry, feeds badly", "Vomits, swollen belly, diarrhoea", "Fast or slow heart, refill slow", "Fast breathing, indrawing, grunting, pauses, blue", "Low or high glucose"]],
    ["red", "Think of meningitis", ["Seizure, coma, floppy, bulging fontanelle, empty stare, high cry, very irritable"]],
    ["red", "Serious infection you can see", ["10 or more pustules, or an abscess", "Red navel spreading to the skin, or pus", "Painful, swollen, still joint"]],
    ["do", "Tests", ["**Blood culture before antibiotics.**", "Sepsis screen, below. Negative but you still suspect: again within 12 hours. Negative twice: sepsis is unlikely.", "Spinal fluid in late sepsis or signs of meningitis.", "Chest X-ray for distress, belly X-ray for a swollen belly."]],
    ["tb", "Sepsis screen: positive when 2 of 5", ["Test", "Bad"], [["White cells", "Under 5,000 or over 20,000 (after 72 hours of age)"], ["Neutrophils", "Under 1,800"], ["ESR", "Over 15 mm in 1 hour"], ["CRP", "Positive"], ["Young to all neutrophils (I/T)", "Over 0.2"]]],
    ["tb", "When to give antibiotics", ["", "Give"], [["Early", "3 risk factors; or 2 + positive screen; or strong suspicion"], ["Late", "Positive screen or strong suspicion"], ["**Never**", "Only because of a drip, meconium aspiration or exchange transfusion"]]],
    ["dose", "Sepsis without meningitis: 7 to 10 days, positive culture 10 to 14 days", [
      ["First: Ampicillin + gentamicin", [["Ampicillin", "50 mg/kg every 12 hours; over 7 days old every 8 hours"], ["Gentamicin", "Once a day. The table gives **no dose**; other pages 4 mg/kg"]]],
      ["Pus, navel or home infection", [["Cloxacillin instead of ampicillin", "50 mg/kg every 12 hours; over 7 days old every 8 hours"]]],
      ["Second line or hospital infection", [["Cefotaxime", "50 mg/kg every 12 hours; over 7 days old every 8 hours"], ["or ciprofloxacin", "10 mg/kg every 12 hours"], ["+ Amikacin", "15 mg/kg once a day"]]]]],
    ["dose", "Meningitis: 21 days", [
      ["First: Ampicillin + gentamicin", [["Ampicillin", "200 mg/kg **a day**, in 2 doses; over 7 days old in 3"], ["Gentamicin", "4 mg/kg once a day (over 1 month 5 to 7.5)"]]],
      ["Second: Cefotaxime + amikacin", [["Cefotaxime", "200 mg/kg **a day**, in 2 doses; over 7 days old in 4"], ["Amikacin", "15 mg/kg once a day"]]]]],
    ["s", "Not better in 2 to 3 days", ["Stronger antibiotics, think of referral"]],
    ["s", "Prevent", ["Treat infection in pregnancy, clean birth", "Antibiotic for the mother when waters are broken over 18 hours", "Dry cord, clean hands, few visitors, only breast milk, vaccines"]]],
  cmp: [
    ["Gentamicin", "No dose in the table; 4 mg/kg elsewhere", "WHO 2024: **5 mg/kg in the first week, 7.5 mg/kg after**, once a day", "Ask your pharmacist which dose the hospital uses. Preterm babies need care", "diff", ["whosbi24"]],
    ["How long", "7 to 10 days", "WHO 2024: at least **10 days** for sepsis, 3 weeks for meningitis", "Ten days for clear sepsis", "diff", ["whosbi24"]],
    ["Diagnosis", "Laboratory screen, 2 of 5", "WHO 2024: signs decide. No laboratory needed: feeds badly, seizure, 60 breaths, deep indrawing, 38 °C or more, under 35.5 °C, moves little", "Never wait for a screen in an ill baby", "adds", ["whosbi24"]],
    ["Fast breathing alone, day 7 to 59", "Pneumonia: admit", "WHO 2024: amoxicillin by mouth 50 mg/kg every 12 hours, 7 days, seen again often", "Under 7 days: hospital. Older and well: home can be safe if the family can return", "adds", ["whosbi24"]],
    ["Referral impossible", "Not written", "WHO 2024: gives simple plans with gentamicin injections + amoxicillin by mouth, or both by injection if critically ill", "See the WHO book, link below", "adds", ["whosbi24"]]],
  flag: ["**The gentamicin dose is missing** in the table on page 79.", "The admission signs say fever over 37.5 °C and cold under 35.5 °C; elsewhere under 36.5 °C is cold. A baby of 36 °C is cold but not by itself septic."],
  rel: [["neosepsis-child", "Newborn sepsis"], ["neolocal-child", "Navel and skin infection"]] },

{ id: "neodiarrhoea", pg: "80–82", pdf: 89, t: "Diarrhoea and blood in the stool, young infant",
  one: ["Loose, frequent yellow stool in a breastfed baby is **normal**. Watery, with blood or slime, or more often than usual: diarrhoea, and perhaps **sepsis**."],
  b: [
    ["tb", "How dry", ["Degree", "Signs", "Do"], [
      ["None", "Active, feeds well, urine and weight good, no fever", "Breast milk, clean hands. See again in 2 to 3 days"],
      ["Some", "Less active or irritable, drinks eagerly, skin pinch slow", "**Admit.** Count, CRP, stool, kidney tests, salts. More breast milk. Ampicillin + gentamicin if signs of sepsis and low weight"],
      ["Severe", "Very sleepy, sunken eyes, pinch very slow, cannot feed", "**Admit.** Ampicillin + gentamicin. Normal saline **30 mL/kg in 1 hour, 70 mL/kg in 5 hours**. Then breast. Refer when stable"]]],
    ["tb", "Blood in the stool", ["Baby", "Think of", "Do"], [
      ["**Well**, first week, perhaps navel bleeds", "Lack of vitamin K", "Vitamin K 1 mg"],
      ["Sick, fever", "Infection, sepsis, necrotising enterocolitis", "Treat, refer"],
      ["Sick, vomits, swollen belly, lump", "**Twisted bowel**, Hirschsprung", "Nothing by mouth, drip, antibiotics, refer **now**"]]],
    ["s", "Harmless causes", ["Mother’s blood swallowed at birth or from a sore nipple", "Small tear of the anus", "Cow’s milk allergy"]]],
  rel: [["nec-child", "Necrotising enterocolitis"]] },

{ id: "tetanus", pg: "82–83", pdf: 91, t: "Newborn tetanus",
  one: ["**Sucked and cried well for 2 days, then cannot**, day 3 to 28, and gets stiff. Dark quiet room, antitoxin, diazepam."],
  b: [
    ["s", "Signs", ["Irritable, cries much, cannot suck", "Jaw locked, spasms, seizures", "Mother not vaccinated, or dirty cutting of the cord"]],
    ["dose", "Treat", [
      ["Tetanus immunoglobulin", [["Dose", "250 to 500 units IM once, now"]]],
      ["Penicillin", [["Dose", "100,000 units/kg a day IV in 4 doses, 10 to 14 days"]]],
      ["or Metronidazole", [["To day 7", "15 mg/kg a day in 2 doses"], ["After day 7", "30 mg/kg a day in 2 doses"]]],
      ["or Erythromycin", [["By mouth", "50 mg/kg a day in 2 to 4 doses"]]],
      ["**Diazepam**", [["Start", "0.25 mg/kg IV every 3 to 6 hours"], ["Spasms go on", "Up to 0.4 to 0.6 mg/kg a dose"], ["Better", "By mouth, 10% less every third day"]]],
      ["Chlorpromazine, added", [["By tube", "1 to 2 mg/kg a day in 4 doses"]]]]],
    ["s", "Care", ["Light, noise and touch start spasms", "Airway ready: bag and mask at the bed", "Warmth, fluid, milk by tube", "**Vaccinate before home.** The illness gives no protection"]]],
  flag: ["Diazepam is forbidden in the first 4 weeks for ordinary seizures (page 34). Tetanus is the exception: a baby on it must be watched for breathing.", "The seizure table and the emergency chapter say day 3 to 14; the tetanus section and WHO say day 3 to 28."],
  rel: [["tetanus-child", "Tetanus"]] },

{ id: "jaundice", pg: "83–86", pdf: 92, t: "Jaundice",
  one: ["**Day 1, palms and soles, or over 14 days: not normal.** Measure bilirubin. **Pale stool: refer now.**"],
  b: [
    ["tb", "Normal or not", ["Normal", "Not normal"], [["Begins after 24 hours", "**In the first 24 hours**"], ["Gone by day 14 (term), 21 (preterm)", "Longer"], ["Face and chest", "**Palms and soles**"]]],
    ["s", "Tests", ["Bilirubin total and direct, blood count", "Blood group of mother and baby, Coombs test", "As needed: sepsis screen, thyroid, urine, ultrasound"]],
    ["tb", "Quick table (mg/dL)", ["Day", "Light: healthy term", "Light: preterm or risk", "Exchange: healthy term", "Exchange: preterm or risk"], [["1", "Any yellow", "Any yellow", "15", "13"], ["2", "15", "13", "25", "15"], ["3", "18", "16", "30", "20"], ["4 on", "20", "17", "30", "20"]]],
    ["s", "Risk", ["Under 37 weeks or 2,500 g", "Blood breakdown (Rh, ABO, G6PD), sepsis, asphyxia", "Very sleepy, unstable temperature, albumin under 3 g/dL"]],
    ["do", "Hour chart (35 weeks and more)", ["Find the age in **hours** and the bilirubin.", "Line: low risk = 38 weeks and well; middle = 38 weeks with risk, or 35 to 37 weeks and well; high = 35 to 37 weeks with risk.", "On or over the line: light. Under: measure again in 12 to 24 hours.", "Fallen under the line: stop."]],
    ["tb", "Read from the hour charts (mg/dL, about)", ["Hours", "Light: low / middle / high", "Exchange: low / middle / high"], [["24", "11½ / 10 / 8", "19 / 16½ / 15"], ["48", "15 / 13 / 11", "22 / 19 / 17"], ["72", "17½ / 15 / 13½", "24 / 21 / 18½"], ["96 and more", "20 to 21 / 17 to 18 / 14½ to 15", "25 / 22½ / 19"]]],
    ["red", "Exchange transfusion centre at once", ["Bilirubin on the exchange line. The manual does not describe exchange", "Signs in the brain: stiff or floppy, arched back, fever, high cry", "5 mg/dL or more over the line"]],
    ["do", "Under the lamp", ["Baby 30 to 45 cm from the lamp, naked, **eyes and genitals covered**.", "Turn every 2 hours. Feed often, 20 mL/kg a day more fluid.", "Weigh every day, watch temperature.", "Tubes: change every 3 months; blue light 420 to 460 nm."]],
    ["red", "Yellow after 14 days (preterm 21)", ["Direct bilirubin", "**Pale stool or dark urine: blocked bile ducts. Refer the same day**"]]],
  cmp: [
    ["When to start light", "Chart of the American Academy of Pediatrics from **2004**", "AAP **2022**: new charts for each week from 35 weeks on. Light starts a little **later** than in 2004", "With the old chart a few more babies get light. That is safe", "diff", ["aapjau22"]],
    ["Before exchange", "Refer at the exchange level", "AAP 2022: act already at **2 mg/dL under** the exchange line: strong light, drip, bilirubin at least every 2 hours, phone the newborn ICU", "Phone earlier than the book says", "diff", ["aapjau22"]],
    ["Strength of the lamp", "4 to 8 microwatts/cm²/nm", "AAP report of 2024: at least **30**, about 460 to 490 nm", "Old tubes are too weak. LED lamps, close to the baby. Measure if you can", "diff", ["aapphoto24"]]],
  flag: ["**The quick table and the chart do not agree.** Healthy term baby on day 3: table 30 for exchange, chart about 24. Use the lower number and phone early."],
  rel: [["neojaundice-child", "Newborn jaundice"], ["neonatal-cholestasis", "Pale stools and jaundice"]] },

{ id: "neoseizure", pg: "86–88", pdf: 95, t: "Newborn seizures",
  one: ["Seizure or only trembling? **Hold the limb: trembling stops, a seizure goes on.** Glucose first, then phenobarbital."],
  b: [
    ["tb", "Kinds", ["Kind", "You see"], [
      ["General", "Jerks of limbs and face, or stiff arms and legs, or no breathing for over 20 seconds"],
      ["One part", "Jerks or a fixed position of one part, baby awake"],
      ["**Subtle**", "Blinks, eyes to one side, stares, smacks, cycles or swims, stops breathing"],
      ["Myoclonic", "Sudden bending of both arms, sometimes legs"]]],
    ["tb", "Not a seizure", ["", "Clue"], [["Trembling", "Fast and fine; starts by touch; stops when held; eyes, heart and breathing normal"], ["Sleep jerks", "Only asleep, stop on waking; healthy baby, birth to 3 months"]]],
    ["tb", "Cause by day", ["Cause", "Day", "Clue"], [
      ["Asphyxia", "1", "Hard birth, resuscitated"],
      ["Low glucose", "1 to 3", "Diabetic mother, very small or very big"],
      ["Bleeding in the brain", "1 to 7", "Preterm, suddenly pale and worse"],
      ["Meningitis, sepsis", "2 on; **first cause after day 3**", "Bulging fontanelle, sleepy"],
      ["Bilirubin", "3 to 7", "Very yellow, back arched"],
      ["Tetanus", "3 to 14", "Spasms, awake, dirty navel"],
      ["Others", "", "Low calcium, sodium low or high, brain defect, metabolic illness, drugs of the mother"]]],
    ["s", "Treat", ["The cause first; without that seizures go on", "Medicines: see coma and convulsions", "One drug if possible: phenobarbital 3 to 5 mg/kg a day"]]],
  cmp: [
    ["When to treat", "Every seizure", "WHO 2011: over **3 minutes**, or short ones again and again", "Glucose and calcium first in every baby", "adds", ["whonsz11"]],
    ["Second drug", "Phenytoin", "WHO 2011: midazolam, phenytoin or lidocaine", "Phenytoin is on hand", "same", ["whonsz11"]]],
  rel: [["neoseizure-child", "Newborn seizures"]] },

{ id: "anomalies", pg: "89–93", pdf: 98, t: "Defects at birth",
  one: ["**Green vomit = twisted bowel until shown otherwise.** Open belly or back: sterile cover, warm, drip, surgeon."],
  b: [
    ["tb", "What to do", ["Defect", "Clue", "Do"], [
      ["Cleft lip, cleft palate", "Milk comes from the nose. Small jaw: airway may close in sleep", "Breast milk by cup and spoon over the back of the tongue. Lip at 6 months, palate at 1 year. Watch hearing and speech"],
      ["**Blocked bowel**", "High: vomits, flat belly. Low: swollen belly, vomits late", "Nothing by mouth, tube, drip, antibiotics, surgeon"],
      ["Tight stomach outlet (pyloric stenosis)", "Week 3 to 6, **not green**, shoots out, hungry again", "Correct salts and fluid, then surgeon"],
      ["Omphalocele", "Bowel in a clear sac, cord on it", "Cover, cling film, tube, drip, antibiotics, surgeon"],
      ["Gastroschisis", "Bowel bare, usually right of the cord", "The same, faster: loses heat and water"],
      ["Open spine", "Sac on the back; two of three get water on the brain", "Sterile cover, ampicillin + gentamicin, neurosurgeon"],
      ["Hip", "Breech, family; clunk; thigh does not open", "Ultrasound. Pavlik harness under 6 months, plaster later. Carrying on the back with hips open helps"],
      ["Clubfoot", "Foot turned in and down, cannot be put straight", "Soft: stretching. Stiff: **Ponseti casts** from birth, new every 1 to 2 weeks, then a brace to 3 to 4 years"]]],
    ["dose", "Bowel defects", [
      ["Shock", [["Saline or Ringer’s lactate", "10 to 20 mL/kg"]]],
      ["Drip", [["Daily fluid + all that is lost", "20 mL saline + 79 mL 10% glucose + 1 mL potassium chloride"]]],
      ["Ampicillin", [["Dose", "50 mg/kg every 12 hours; over 7 days old every 8 hours"]]],
      ["Gentamicin", [["Dose", "4 mg/kg once a day"]]],
      ["Metronidazole", [["First", "15 mg/kg"], ["After 24 hours", "7.5 mg/kg every 12 hours"]]]]],
    ["s", "Prevent open spine", ["**Folic acid 0.4 mg a day** for every woman who can become pregnant, from 3 months before; 50 to 70% fewer", "Risk again: 2 to 3%", "Valproate and carbamazepine raise the risk"]],
    ["s", "Family", ["Show and explain calmly. Many defects can be repaired"]]],
  rel: [["cleft-child", "Cleft lip and palate"], ["abdominal-wall-child", "Defects of the belly wall"], ["hip-child", "Hip dysplasia"], ["clubfoot-child", "Clubfoot"], ["anorectal-child", "Closed anus"], ["oesophageal-atresia-child", "Closed gullet"]] },

{ id: "lbw", pg: "98–105", pdf: 107, t: "Small and early-born babies",
  one: ["Under **1,500 g or 32 weeks: newborn ICU**. Under **1,800 g: hospital**. Milk by weeks: tube, cup, breast. Gain **15 to 20 g/kg a day**."],
  b: [
    ["tb", "Early or thin?", ["Early (preterm)", "Small for date"], [
      ["Soft flat ear, breast bud under 5 mm", "Thin, term features"],
      ["Creases only on front third of the sole, fine hair on the back", "Often meconium in the water"],
      ["Testes not down; small labia not covered", ""],
      ["**Problems**: cold, cannot suck, breathing, pauses, brain bleed, gut (NEC), infection, eyes (ROP), low glucose and calcium", "**Problems**: asphyxia, meconium in the lungs, cold, low glucose, infection"]]],
    ["s", "Before birth", ["Send the **mother**, not the baby: labour under way too early, or a baby who does not grow"]],
    ["tb", "Feeding by weeks", ["Age", "28 to 31 weeks", "32 to 34 weeks", "Over 34 weeks"], [
      ["Day 1", "Tube + drip", "Tube", "Breast; if weak, cup and spoon"],
      ["Day 1 to 3", "Tube", "Cup and spoon", "Breast"],
      ["Week 1 to 3", "Cup and spoon", "Breast", "Breast"],
      ["Week 4 to 6", "Breast", "Breast", "Breast"]]],
    ["tb", "Milk and fluid (mL/kg a day)", ["Day", "Under 1,500 g", "Over 1,500 g"], [["1", "80", "60"], ["2", "95", "80"], ["3", "110", "100"], ["4", "125", "120"], ["5", "140", "140"], ["6", "150", "150"], ["7 on", "**180**, up to 200", "**180**, up to 200"]]],
    ["do", "Milk", ["Express within hours of birth, then every 2 to 3 hours.", "Feed every 2 to 3 hours. To the breast before each feed.", "Sepsis without shock is no reason to stop milk.", "Tube 5 to 8 Fr. Mouth: corner of the mouth, ear, tip of the breastbone. Check with stomach juice. Let milk run by gravity, rinse with 2 mL.", "Then right side, 15 to 20 minutes."]],
    ["red", "Before every tube feed", ["Belly **2 cm bigger**, or over **25%** of the last feed still there: stop milk, look for necrotising enterocolitis"]],
    ["s", "Weight", ["Loses up to 10% in the first week", "Birth weight again: preterm day 10 to 14, small for date day 7 to 10", "Slow gain: too little milk, cold, sepsis"]],
    ["dose", "Extra", [
      ["Vitamin K", [["At birth", "0.5 mg IM"]]],
      ["Vitamin D", [["From week 2", "400 units a day to 1 year"]]],
      ["Iron", [["From week 4", "2 mg/kg a day to 1 year"]]]]],
    ["tb", "Vaccines", ["Vaccine", "When"], [
      ["Hepatitis B, mother negative, over 2 kg", "24 hours"],
      ["Hepatitis B, mother negative, under 2 kg", "At discharge or 1 month, the earlier"],
      ["Hepatitis B, mother **positive or not tested**", "At birth, any weight, **+ immunoglobulin (HBIG)**"],
      ["BCG", "At 2 kg"], ["Others", "By age from birth, like all children"]]],
    ["s", "Home when", ["Breastfeeds, gains for 3 days, warm next to the mother, not ill, mother is sure", "Every week until 2,500 g, then every month"]]],
  cmp: [
    ["Skin to skin", "Encouraged", "WHO 2022: **8 to 24 hours a day, start at once after birth**", "The strongest treatment you have; needs no machine", "adds", ["wholbw22"]],
    ["More milk each day", "“Build up slowly”", "WHO 2022: up to **30 mL/kg** more a day", "Faster is safe when the belly is soft", "adds", ["wholbw22"]],
    ["Mother’s milk not enough", "Not written", "WHO 2022: donor milk; if none, preterm formula", "Help the mother to express first", "adds", ["wholbw22"]]],
  flag: ["The table of sucking skills says “under 34 weeks: mature sucking”. It means **over** 34 weeks.", "Vitamin K 0.5 mg: page 68 for preterm under 1,500 g, page 104 for all under 2,500 g.", "Day 7: 150 mL/kg in the drip table, 180 in this one. 150 is for the drip, 180 for milk."],
  rel: [["preterm-child", "Preterm baby"], ["late-preterm-infant", "Late preterm baby"], ["nec-child", "Necrotising enterocolitis"]] },

{ id: "transport", pg: "106–109", pdf: 115, t: "Transport of a sick newborn",
  one: ["**Stabilise, phone, write, warm, mother along.** Best heater on the road: skin to skin."],
  b: [
    ["s", "Who goes", ["Under 1,500 g or 32 weeks; ventilator; coma or seizures that go on", "Severe asphyxia; swollen belly, green vomit, blood in stool", "Shock in spite of fluid and heart medicine; jaundice for exchange; large defects"]],
    ["do", "Before", ["Temperature, airway, breathing, blood flow, glucose.", "First dose ampicillin + gentamicin if infection is likely.", "Letter: state, treatment, reason. Phone the hospital.", "Parents see and touch the baby. Tell them where and why.", "A trained person goes with the baby."]],
    ["tb", "Warm", ["Way", "How"], [["Transport incubator", "Best"], ["**Skin to skin**", "Cap and nappy, between the breasts, tied with a cloth or kabney. Father or others too"], ["Wrapped", "Head and limbs, next to an adult"], ["Plastic cover", "Preterm"], ["Hot water bottle", "**No: burns**"]]],
    ["do", "On the way", ["Feet warm? Change wet nappies.", "Neck a little back, mouth and nose free.", "Stops breathing: rub the soles, call the health worker.", "Breast or other feed if active."]]],
  rel: [["neonatal-transport", "Transport of a newborn"]] },

{ id: "breast", pg: "112–115", pdf: 121, t: "Breastfeeding and expressed milk",
  one: ["Good attachment: **mouth wide, lower lip out, chin on the breast, more dark skin above than below.**"],
  b: [
    ["s", "Position", ["Body supported", "Head, neck and body in one line", "Whole body turned to the mother", "Belly to belly"]],
    ["s", "Good sucking", ["Slow deep sucks with pauses", "Not good: look for ulcers or white patches in the mouth"]],
    ["s", "Bad attachment causes", ["Sore nipples, full hard breasts", "Hungry baby, poor weight, less milk"]],
    ["do", "Express by hand", ["Wash hands, clean container.", "Thumb above, finger below the dark skin.", "Press a little to the chest wall, then together behind the nipple. Not on the nipple, no rubbing.", "Go round the breast. 3 to 5 minutes, other side, both again.", "20 to 30 minutes, at least 8 times in 24 hours. Must not hurt."]],
    ["tb", "Keep milk", ["Where", "How long"], [["Room", "6 hours"], ["Refrigerator", "24 hours"], ["Freezer, −20 °C", "3 months"]]],
    ["s", "Use", ["Warm in a bowl of warm water, do not boil. Shake gently", "Cup or spoon, no bottle"]]],
  rel: [["breastfeeding", "Breastfeeding"]] },

{ id: "neoskills", pg: "116–128", pdf: 125, t: "Newborn skills and equipment",
  one: ["Touch the feet and the chest: **both warm is good; feet cold, chest warm is cold stress; both cold is hypothermia.**"],
  b: [
    ["tb", "Skills", ["Skill", "Key points"], [
      ["Temperature", "Dry armpit, 3 minutes, arm held down. Own thermometer"],
      ["Kangaroo care", "Nappy and cap, upright between the breasts, shawl, loose shirt on top"],
      ["Refill", "Press breastbone or forehead 3 seconds"],
      ["Umbilical vein", "One large thin vein at 11 to 12 o’clock, two small arteries. 3.5, 5 or 6 Fr. In until blood flows, 1 to 2 cm under the skin"],
      ["Flat nipple", "Pull out with a turned syringe before the feed"],
      ["Suction", "Gently, only while pulling out"],
      ["Cup, spoon", "Boil 15 minutes"]]],
    ["tb", "Warmer: heater by temperature", ["Baby", "Heater"], [["Under 36 °C", "High"], ["36 to 36.5 °C", "Medium"], ["36.5 to 37.5 °C", "Low"], ["Over 37.5 °C", "Off"]]],
    ["p", "Check", "Every 30 minutes for 2 hours, then every 2 hours."],
    ["tb", "Cleaning", ["Thing", "How"], [["Bag and mask", "Soap every day; 2% glutaraldehyde 6 hours every week"], ["Laryngoscope", "70% alcohol"], ["Head box", "Soap"], ["Cot, warmer", "3% phenol or 5% Lysol"], ["Suction bottle", "New every day"]]]] }
);
