/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 4 (Gastrointestinal system), pages 83 to 105. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "83–85", pdf: 106, t: "Asking and examining: the abdomen",
  one: ["Ask about food, vomit, stool, blood, weight and jaundice. Then look, feel, tap, listen. **Groin, genitals and rectum belong to the abdomen.**"],
  b: [
    ["tb", "Words", ["Word", "Means"], [["Dyspepsia (indigestion)", "Pain, burning or fullness in the upper belly, nausea, belching"], ["Dysphagia", "Hard to swallow"], ["Diarrhoea", "**3 or more** loose stools in 24 hours"], ["Haematemesis", "Vomiting blood"], ["Melaena", "Black, sticky, foul stool: old blood"]]],
    ["s", "Ask also", ["Heartburn, wind, belly pain, swelling, appetite, nausea, vomiting", "Jaundice, weight loss, constipation, blood from the rectum"]],
    ["s", "General", ["Pressure, pulse, pale, yellow, nodes, clubbing, swelling"]],
    ["do", "Examine", [
      "**Look**: swollen? Navel pushed out (hernia, ascites)? Wide veins, also round the navel (caput medusae). Scars, hernias.",
      "**Feel lightly**: start low on the right, go clockwise, end above the pubis. Then **deeply**: liver, spleen (normally not felt), lumps.",
      "**Tap**: hollow over bowel, dull over organs. Upper liver edge: 5th or 6th rib space. Ascites: dull flanks, shifting dullness, fluid thrill.",
      "**Listen** beside the navel for 1 minute or more. Normal here: 2 to 3 sounds a minute. None: peritonitis or paralysed bowel."]]],
  cmp: [["Bowel sounds", "2 to 3 a minute", "Textbooks give a wide range, often 5 to 30 a minute", "Only none, or loud and tinkling, helps you", "diff"]] },

{ id: "gerd", pg: "85–86", pdf: 108, t: "Acid reflux (GERD)",
  one: ["Burning behind the breastbone and sour fluid, soon after eating or on lying down. **Check the heart first if it could be angina.** Change habits, then omeprazole."],
  b: [
    ["s", "Reasons", ["Obesity, pregnancy, smoking, alcohol, medicines, hiatus hernia"]],
    ["s", "Signs", ["Heartburn, sour fluid, cough"]],
    ["dose", "Step by step", [
      ["1. Antacid", [["Dose", "2 tablets, 1 to 3 hours after meals, 3 to 4 times a day"]]],
      ["2. Omeprazole", [["Dose", "20 mg twice a day, 1 month"]]],
      ["or Ranitidine", [["Dose", "150 mg twice a day, 1 month"]]],
      ["Metoclopramide", [["Dose", "10 mg twice a day, 5 days"]]]]],
    ["s", "Teach", ["Lose weight, no smoking, no alcohol", "Small meals. Less fat, coffee, chocolate, citrus, pickles"]],
    ["ref", "Refer", ["Not better"]]],
  cmp: [
    ["Omeprazole", "20 mg **twice** a day, 1 month", "ACG: **once** a day, 30 to 60 minutes **before** a meal, **8 weeks**; then reduce", "Once a day before breakfast is enough for most", "diff", ["acgger22"]],
    ["Ranitidine", "First or second choice", "Taken off the market in many countries since 2020 because of NDMA, a possible cancer risk", "Omeprazole; famotidine if a drug of this kind is needed", "diff", ["fdaran"]],
    ["Metoclopramide", "5 days", "ACG: not for reflux, unless the stomach empties slowly", "Leave it out. It can cause cramps of face and neck, above all in the young", "diff", ["acgger22"]],
    ["Danger signs", "Not listed", "Hard to swallow, weight loss, bleeding, anaemia, vomiting again and again: **endoscopy**", "Ask at every visit", "adds", ["acgger22"]]],
  rel: [["gerd-adult", "Acid reflux"]] },

{ id: "ulcer", pg: "86–89", pdf: 109, t: "Gastritis and peptic ulcer",
  one: ["Upper belly pain with meals or hunger. **Test the stool for H. pylori and stop painkillers of the ibuprofen type.** Positive: 14 days of antibiotics. Then test again."],
  b: [
    ["tb", "Which one?", ["", "Gastritis", "Ulcer in the duodenum", "Ulcer in the stomach"], [["Pain", "Upper belly", "**90 minutes to 3 hours after food**; food or antacid helps", "**Food brings it on**"], ["Also", "Nausea, no appetite, sometimes bleeding", "May begin with bleeding, a hole or a blocked outlet", "The same"]]],
    ["s", "Reasons", ["**H. pylori**, ibuprofen type painkillers, steroids, alcohol, smoking"]],
    ["s", "Tests", ["Stool: H. pylori antigen, hidden blood", "Blood count, **ECG** (heart pain can feel like an ulcer)", "Endoscopy"]],
    ["dose", "Medicines", [
      ["Omeprazole", [["Gastritis", "20 mg twice a day, 1 month"], ["Ulcer", "20 mg twice a day, 4 to 6 weeks"]]],
      ["or Ranitidine", [["Dose", "150 mg twice a day, the same time"]]],
      ["Antacid", [["Dose", "2 tablets 3 times a day after meals, short time"]]],
      ["Metoclopramide, gastritis", [["Dose", "10 mg twice a day, 1 week"]]]]],
    ["dose", "H. pylori: three together, 14 days", [["Amoxicillin", [["Dose", "1000 mg twice a day"]]], ["Clarithromycin", [["Dose", "500 mg twice a day"]]], ["Omeprazole", [["Dose", "20 mg twice a day"]]]]],
    ["s", "After", ["Less oily food, regular meals", "Test for H. pylori again at 3 months"]],
    ["red", "Hole in the stomach or duodenum", ["Sudden, very strong pain, belly hard as a board", "**X-ray of the chest standing: air under the diaphragm**", "Nothing by mouth, stomach tube, IV fluid, antibiotic, pain relief", "Surgeon now"]],
    ["ref", "Refer", ["Not better: endoscopy"]]],
  cmp: [
    ["Drugs for H. pylori", "Amoxicillin + clarithromycin + omeprazole", "ACG 2024: **four drugs, 14 days**: omeprazole, bismuth, tetracycline, metronidazole. Clarithromycin only when tests show that it works", "Follow Bhutan’s list; if it fails, do not repeat clarithromycin: use the four", "diff", ["acghp24"]],
    ["Test again", "At 3 months", "**4 weeks or more** after the antibiotics, for everybody; omeprazole stopped 2 weeks before", "Any time from 4 weeks. Do not forget it", "diff", ["acghp24"]],
    ["Air under the diaphragm", "Standing chest X-ray", "The same, and CT if the X-ray is normal", "A normal X-ray does not exclude a hole", "adds", ["wsespu"]]],
  flag: ["The text says night pain is **less** common in duodenal and more common in gastric ulcer. Most textbooks say the opposite: pain that wakes at night is typical of the **duodenal** ulcer. Pain alone cannot decide; endoscopy does.", "The antacid is given as “½ hours” after meals here and 1 to 3 hours after meals on page 86."],
  rel: [["perforated-peptic-ulcer", "Perforated ulcer"], ["functional-dyspepsia", "Indigestion without an ulcer"]] },

{ id: "cancer", pg: "89–90", pdf: 112, t: "Stomach cancer",
  one: ["Common in Bhutan. **Upper belly pain with weight loss, vomiting, black stool or anaemia: endoscopy now, not another month of omeprazole.**"],
  b: [
    ["s", "Risk", ["Age 40 to 60, men, blood group A", "Smoked food, smoking, alcohol", "**H. pylori**, pernicious anaemia"]],
    ["s", "Signs", ["Pain that food and antacid do not help; full after a few bites", "Vomiting, blood, black stool, weight loss, weakness", "Pale, thin, lump, nodes, ascites (spread)"]],
    ["s", "Tests", ["Blood count, liver, kidney, stool for hidden blood and H. pylori", "**Endoscopy**, ultrasound, CT"]],
    ["ref", "Refer", ["Every suspicion"]]],
  cmp: [
    ["Prevention", "Not described here", "WHO’s cancer agency: find and treat H. pylori where stomach cancer is common", "Bhutan has its own programme for this", "adds", ["iarchp"]]],
  rel: [["gastric-cancer-adult", "Stomach cancer"]] },

{ id: "bleeding", pg: "91–92", pdf: 114, t: "Bleeding from the stomach or gullet",
  one: ["Blood or “coffee grounds” vomited, or black stool. **Two wide cannulas, fluid, blood group, omeprazole. Liver disease: ceftriaxone + octreotide.** Refer for endoscopy."],
  b: [
    ["s", "Causes", ["Ulcer, varices, stomach cancer, inflamed gullet, tear after vomiting (Mallory-Weiss)"]],
    ["do", "Treat", [
      "Oxygen. **Two 14 or 16 G cannulas.**",
      "Blood count, group and cross-match, urgent.",
      "Saline or Ringer’s lactate: systolic over **100**, pulse under **100**, until blood comes.",
      "Blood: haemoglobin **7 g/dL** or more. Haematocrit again and again.",
      "Pulse and pressure often.",
      "Drowsy (shock or liver coma): tube in the windpipe.",
      "Ultrasound, endoscopy. **Refer.**"]],
    ["dose", "Medicines", [
      ["Omeprazole", [["Dose", "80 mg IV now; better than ranitidine"]]],
      ["or Ranitidine", [["Dose", "50 mg IV every 12 hours"]]],
      ["Varices or cirrhosis: Ceftriaxone", [["Dose", "1 g IV once a day"]]],
      ["Varices: Octreotide", [["Dose", "50 to 100 micrograms IV at once, then 25 to 50 micrograms an hour"]]],
      ["Fresh frozen plasma, platelets", [["Aim", "Platelets over 50,000"]]]]]],
  cmp: [
    ["When to give blood", "Keep 7 g/dL or more", "The same: at 7. Varices: aim 7 to 8. More in heart disease", "Too much blood makes varices bleed again", "same", ["acgub21", "baveno7"]],
    ["Endoscopy", "Refer", "Within **24 hours**; varices within **12 hours**, after the pressure is good", "Phone the hospital at once", "adds", ["acgub21", "baveno7"]],
    ["Who can go home", "Not given", "Glasgow-Blatchford score **0 to 1**", "Use the calculator below", "adds", ["acgub21"]],
    ["Plasma in varices", "“Also given”", "**Not** to correct the clotting test: it does not help and raises the pressure in the veins", "Only on senior advice", "diff", ["baveno7"]],
    ["Octreotide", "50 to 100 micrograms, then 25 to 50 an hour", "50 micrograms, then 50 an hour, or terlipressin; 2 to 5 days", "Start when you suspect varices, before endoscopy", "same", ["baveno7"]],
    ["Tranexamic acid", "Not named", "**No**: no fewer deaths, more clots (HALT-IT)", "Do not give it", "adds", ["haltit"]]],
  rel: [["ugib-adult", "Upper gut bleeding"], ["major-haemorrhage", "Massive bleeding"]] },

{ id: "abdomen", pg: "92–95", pdf: 115, t: "Sudden belly pain, appendicitis, peritonitis",
  one: ["Pain for less than 1 to 3 days. **Nothing by mouth, IV fluid, stomach tube, antibiotic, pain relief, refer.** Every woman who can be pregnant: pregnancy test."],
  b: [
    ["s", "What it can be", ["Appendicitis, gallbladder, pancreas, gastritis", "Blocked bowel, hole in the bowel, peritonitis, clot in a bowel vessel"]],
    ["tb", "Tell them apart", ["", "Pain", "Signs"], [
      ["Blocked bowel", "Cramps", "Swollen, vomiting, no stool; sounds loud, later none"],
      ["**Appendicitis**", "Navel first, then low right; fever", "Tender at McBurney’s point; pressing left hurts right (Rovsing)"],
      ["**Peritonitis**", "Everywhere, worse on moving and coughing; shoulder", "Fever, tender, guarding, **hard**, no sounds"]]],
    ["p", "McBurney’s point", "On the line from the front hip bone to the navel, **one third** of the way from the bone. Pain when you let go quickly: the inner lining is inflamed, perhaps burst."],
    ["s", "Tests", ["X-ray lying and standing (fluid levels), ultrasound", "Blood count, liver, kidney, salts, amylase or lipase, **glucose**", "Appendix: blood group, urine"]],
    ["do", "Treat all", ["Nothing by mouth.", "Stomach tube, open.", "Saline or Ringer’s lactate.", "Pain relief: it does not hide the diagnosis.", "**Refer.**"]],
    ["dose", "Antibiotic", [["Ampicillin", [["Dose", "1 g IV every 6 hours"]]], ["Appendicitis and peritonitis: add Metronidazole", [["Dose", "500 mg IV every 8 hours"]]]]]],
  cmp: [
    ["Antibiotic", "Ampicillin ± metronidazole", "WHO: ceftriaxone 2 g a day **+ metronidazole**, or co-amoxiclav; more for the very ill", "Ampicillin misses many E. coli. Bhutan’s antibiotic guideline: look there first", "diff", ["aware22"]],
    ["Appendix: operate always?", "Refer", "WSES: operation is the standard. Simple appendicitis: antibiotics alone are possible for chosen patients; it comes back in about 4 of 10 within 5 years", "Useful when no surgeon can be reached; still refer", "adds", ["wsesapp", "appac"]],
    ["Pregnancy test", "Not named", "Every woman of childbearing age", "An ectopic pregnancy kills", "adds", ["wsesapp"]],
    ["Score", "Not given", "Alvarado or AIR score", "Calculator below", "adds", ["wsesapp"]]],
  rel: [["acute-abdomen-adult", "Sudden belly pain"], ["appendicitis-adult", "Appendicitis, adults"], ["appendicitis-child", "Appendicitis, children"], ["bowel-obstruction-adult", "Blocked bowel"]] },

{ id: "gallbladder", pg: "95–96", pdf: 118, t: "Inflamed gallbladder (cholecystitis)",
  one: ["Pain under the right ribs, into the shoulder blade, with fever and vomiting. **Breath stops when you press there: Murphy’s sign.** Ultrasound, antibiotic, surgeon."],
  b: [
    ["s", "Know it", ["Often the same pain before. It can happen **without** stones", "Murphy: hand under the right ribs, deep breath in; pain stops the breath"]],
    ["s", "Tests", ["Ultrasound, blood count, liver tests"]],
    ["do", "Treat", ["Nothing by mouth, saline or Ringer’s lactate.", "**Ampicillin 1 g IV every 6 hours.**", "Pain relief. **Refer.**"]]],
  cmp: [
    ["Antibiotic", "Ampicillin alone", "WHO: ceftriaxone 2 g a day + metronidazole, or co-amoxiclav", "Ampicillin alone is weak against the usual germs", "diff", ["aware22"]],
    ["Operation", "Refer", "Tokyo 2018: early, by keyhole, if the patient is fit", "Do not wait weeks", "adds", ["tg18"]],
    ["Fever **and jaundice**", "Not named", "Infected bile duct (cholangitis): the duct must be **drained**", "Emergency", "adds", ["tg18"]]],
  rel: [["gallstones-adult", "Gallstones, gallbladder, bile duct"], ["acalculous-cholecystitis", "Gallbladder without stones"]] },

{ id: "pancreas", pg: "96–97", pdf: 119, t: "Acute pancreatitis",
  one: ["Very strong upper belly pain **into the back, better on bending forward**, with vomiting. Fluid, strong pain relief, find the cause. No routine antibiotic."],
  b: [
    ["s", "Causes", ["**Alcohol, gallstones**", "Injury, ERCP, steroids and other medicines, infection", "High blood fat, high calcium"]],
    ["s", "Tests", ["Amylase or **lipase**, blood count, liver, kidney, salts, glucose, calcium, fats", "Ultrasound of liver and bile ducts"]],
    ["do", "Treat", ["Nothing by mouth.", "Saline or Ringer’s lactate.", "Pain relief.", "**Refer.**"]]],
  cmp: [
    ["Fluid", "Saline or Ringer’s lactate, no amount", "ACG 2024: **Ringer’s lactate, about 1.5 mL/kg an hour**, first 10 mL/kg if dry. More than this filled the lungs in the WATERFALL trial", "Look again every few hours: urine, breathing", "adds", ["acgpan24", "waterfall"]],
    ["Food", "Nothing by mouth", "**Eat early, within 24 to 48 hours**, as soon as the patient can", "Fast only while vomiting", "diff", ["acgpan24"]],
    ["Diagnosis", "Pain and tests", "**2 of 3**: typical pain, lipase or amylase over 3 times normal, picture", "CT is not needed on day 1", "adds", ["acgpan24"]],
    ["Antibiotic", "None, correct", "None, unless there is infection", "Fever alone is no reason", "same", ["acgpan24"]]],
  rel: [["pancreatitis-adult", "Acute pancreatitis"]] },

{ id: "anus", pg: "97–98", pdf: 120, t: "Piles and anal fissure",
  one: ["**Painless fresh blood: piles. Cutting pain with stool: fissure.** Soft stool heals both. Over 40, or a change of bowel habit: look for cancer."],
  b: [
    ["tb", "Compare", ["", "Piles (haemorrhoids)", "Fissure"], [["What", "Swollen cushions of veins", "A tear in the skin of the anal canal"], ["Pain", "None; strong if outside or clotted", "**With every stool**, worse if hard"], ["Blood", "Fresh, more when constipated", "Streaks on the stool"], ["Signs", "Finger, proctoscope", "See the tear; old: skin tag"], ["More often", "Pregnancy", "Hard stool"]]],
    ["s", "Both", ["Much fibre, much water, laxative such as senna"]],
    ["s", "Piles", ["Pile ointment. Refer"]],
    ["s", "Fissure", ["Lidocaine gel", "Sit in warm water; the book adds potassium permanganate"]]],
  cmp: [
    ["Fissure over 6 weeks", "Not described", "Glyceryl trinitrate 0.2% or diltiazem 2% cream for 6 to 8 weeks; then a small operation", "Refer", "adds", ["bjgpfis"]],
    ["Potassium permanganate", "Preferred", "Plain warm water does the same", "Crystals or strong solution burn the skin", "diff", ["bjgpfis"]]],
  rel: [["haemorrhoids-adult", "Piles"], ["anal-fissure", "Anal fissure"], ["rectal-bleeding-approach", "Blood from the rectum"]] },

{ id: "anaemia", pg: "98–100", pdf: 121, t: "Anaemia",
  one: ["Breathless on effort, tired, pale. **Iron lack is the most common. Give iron and find out why:** periods, worms, ulcer, cancer."],
  b: [
    ["tb", "Three roads", ["Road", "Examples"], [["Too little building material", "**Iron**, B12, folate"], ["Lost or destroyed", "Bleeding, haemolysis"], ["Not made", "Bone marrow failure, or filled by disease"]]],
    ["s", "Signs", ["Breathless, weak, dizzy, heart pounding", "Pale, sore corners of the mouth, spoon nails (iron)"]],
    ["s", "Tests", ["Blood count, blood film, reticulocytes", "Haemolysis: LDH, bilirubin, Coombs"]],
    ["s", "Treat", ["Iron. Blood if needed", "Green leaves and meat. **No tea or milk with iron-rich meals**", "Blood count every month, and a few months after it is normal"]],
    ["ref", "Refer", ["Iron, B12 and folate levels", "Blood where you have none: at least 7 g/dL in patients without other trouble"]]],
  cmp: [
    ["What is anaemia?", "“Below normal”", "WHO 2024: men under **13**, women under **12**, pregnancy under **11** (middle months 10.5). **Higher limits above 500 m**", "Most of Bhutan lies higher: correct for altitude", "adds", ["whohb24"]],
    ["Iron", "“Supplements”, no dose", "One tablet **once a day or every second day**; go on 3 months after the blood is normal", "More tablets give more belly pain, not more blood", "adds", ["bsgida"]],
    ["Man, or woman after the periods end", "Find the cause", "Look into stomach **and** bowel", "Iron lack may be the first sign of cancer", "adds", ["bsgida"]]],
  flag: ["No iron dose is given."],
  rel: [["anaemia-adult", "Anaemia, adults"], ["anaemia-child", "Anaemia, children"], ["anaemia-preg", "Anaemia in pregnancy"]] },

{ id: "cirrhosis", pg: "100–102", pdf: 123, t: "Cirrhosis",
  one: ["Scarred liver, mostly alcohol or hepatitis B and C. **Swollen belly + fever or pain: tap it today.** No ibuprofen, no sleeping tablets."],
  b: [
    ["s", "Causes", ["**Alcohol**, hepatitis B, C, D, medicines", "Bile ducts: primary biliary disease, stones, narrowing"]],
    ["s", "Signs", ["Swollen belly and feet, no appetite, tired, cramps, weight loss", "Yellow eyes, ascites, large spleen, dark skin", "Swollen cheeks, red palms, spider veins, breasts in men, bent fingers (Dupuytren)", "Vomiting blood, black stool"]],
    ["s", "Tests", ["Blood count, liver, INR, hepatitis B and C, ultrasound, endoscopy"]],
    ["dose", "Medicines", [
      ["Ascites: Spironolactone", [["Dose", "70 to 100 mg once a day"]]],
      ["with Furosemide", [["Dose", "40 mg once a day"]]],
      ["Varices: Propranolol", [["Dose", "20 mg twice a day"]]],
      ["Lactulose", [["Dose", "30 mL 3 times a day"]]],
      ["Omeprazole", [["Dose", "20 mg twice a day"]]],
      ["Vitamins K, B, C, D", [["When", "As needed"]]]]],
    ["s", "Also", ["**No alcohol**, stop harmful drugs", "Tap a tight belly", "Food with much energy and protein, little salt; walk"]]],
  cmp: [
    ["First tap", "For ascites, no reason given", "**Every new ascites and every ill patient: tap and count cells.** Neutrophils 250 or more per µL: infected, antibiotic now", "A clotting problem is no reason to wait", "adds", ["easl18"]],
    ["Much fluid taken off", "Not described", "Over 5 L: **albumin 8 g for each litre**", "Without it the kidneys can fail", "adds", ["easl18"]],
    ["Protein", "Much, but not with encephalopathy or ascites", "**Never cut protein**, also not then", "1.2 to 1.5 g/kg a day, late evening snack", "diff", ["easlhe22"]],
    ["Beta blocker", "Propranolol 20 mg twice a day", "**Carvedilol** 6.25 mg, up to 12.5 mg a day; already before varices bleed", "Stop if systolic is under 90", "diff", ["baveno7"]],
    ["Omeprazole", "For all", "Only with a clear reason; more infections", "Stop it if there is none", "diff", ["baveno7"]],
    ["Liver cancer", "Not described", "Ultrasound every 6 months", "Write the next date", "adds", ["easl18"]]],
  flag: ["“Testicular **hypertrophy**” should be **atrophy**: the testicles get smaller.", "Spironolactone “70–100 mg”: tablets are 25, 50 or 100 mg. The usual start is **100 mg**.", "Ultrasound is called the gold standard. It can miss early cirrhosis."],
  rel: [["cirrhosis-adult", "Cirrhosis"], ["ascites-approach", "Ascites"], ["abdominal-paracentesis", "How to tap ascites"]] },

{ id: "hepatitis", pg: "102–103", pdf: 125, t: "Acute viral hepatitis",
  one: ["Tired, no appetite, then yellow eyes. Most rest at home. **Sleepy, confused or INR 1.5 and over = liver failure: refer now.**"],
  b: [
    ["s", "Germs", ["Hepatitis A, B, C, D, E; more rarely CMV, EBV, herpes"]],
    ["s", "Signs", ["Weak, chills, headache, fever, muscle and joint pain", "Nausea, vomiting, diarrhoea, pain under the right ribs", "Yellow eyes, large tender liver"]],
    ["s", "Tests", ["Blood count, liver tests, HBsAg, hepatitis C, ultrasound"]],
    ["s", "Treat", ["Rest and food. Most need no hospital", "No alcohol, no medicine that harms the liver", "The book: avoid paracetamol, ibuprofen if needed"]],
    ["s", "Prevent", ["Hepatitis B vaccine for people at risk, safe sex"]]],
  cmp: [
    ["**Pain and fever**", "No paracetamol; ibuprofen", "Paracetamol **up to 2 g a day** is the safer one. Ibuprofen can cause bleeding and kidney failure", "Paracetamol 500 mg, 4 times a day at most; none in liver failure", "diff", ["easl18"]],
    ["Danger", "Not listed", "**Confused, bleeding, INR 1.5 or more, low glucose**", "Check INR and glucose in every patient", "adds", ["easlalf"]],
    ["Hepatitis E", "Named only", "Dirty water. In **pregnancy** many die", "Admit pregnant women early; test for hepatitis A and E", "adds", ["whohev"]]],
  flag: ["“Hepatitis C antigen”: the usual first test is the **antibody**, then RNA."],
  rel: [["hepatitis-adult", "Hepatitis"], ["hepatitis-e", "Hepatitis E"], ["hepatitis-b-serology", "Reading hepatitis B tests"]] },

{ id: "nodes", pg: "103–104", pdf: 126, t: "Swollen lymph nodes",
  one: ["One place or everywhere? **Over 2 cm, hard, above the collarbone, or longer than 4 to 6 weeks: needle or biopsy.** In Bhutan always think of TB."],
  b: [
    ["tb", "Causes", ["Group", "Examples"], [["Infection", "Bacteria, virus, fungus, **TB**"], ["Cancer", "Leukaemia, lymphoma, spread"], ["Immune", "Lupus, Felty (rheumatoid)"], ["Granuloma", "Sarcoidosis"]]],
    ["s", "Tests", ["Blood count, film, CRP, ESR, liver, rheumatoid factor", "Chest X-ray, ultrasound of the belly, Mantoux, virus tests", "Fine needle or biopsy"]],
    ["s", "Treat", ["Antibiotic if there are signs of infection", "Refer"]]],
  cmp: [
    ["HIV test", "“Viral markers”", "HIV test for all with nodes in many places", "Offer it", "adds", ["msdnode"]],
    ["Steroids", "Not named", "Not before the biopsy: they hide lymphoma", "Never “try” prednisolone", "adds", ["msdnode"]]],
  rel: [["tb-lymphadenitis", "TB of the nodes"], ["lymphadenopathy-child", "Swollen nodes in children"]] },

{ id: "coma", pg: "104–105", pdf: 127, t: "Hepatic encephalopathy",
  one: ["Liver patient, day and night turned round, confused, flapping hands. **Look for the trigger, lactulose until 2 to 3 soft stools a day.**"],
  b: [
    ["s", "Signs", ["Sleep turned round, mood and behaviour change, poor memory", "Slurred speech, **flapping hands**, confused, coma"]],
    ["s", "Tests", ["**Glucose**, blood count, INR, kidney, liver", "Urine, chest X-ray, ultrasound: search infection"]],
    ["dose", "Treat", [
      ["Lactulose", [["Mouth", "30 mL every 8 hours; aim **2 to 3 soft stools** in 24 hours"], ["Cannot swallow", "Enema"]]],
      ["Metronidazole", [["Dose", "500 mg IV every 8 hours"]]],
      ["Saline or Ringer’s lactate", [["Dose", "By need"]]],
      ["Stop", [["What", "Sedatives, diuretics"]]]]],
    ["ref", "Refer", ["Everyone"]]],
  cmp: [
    ["Triggers", "“Correct the cause”", "**Bleeding, infection, constipation, low potassium, too much diuretic, sedatives**", "Go through all six", "adds", ["easlhe22"]],
    ["Second medicine", "Metronidazole IV", "**Rifaximin** added after a second attack; metronidazole harms nerves if long", "Metronidazole for a few days only", "diff", ["easlhe22"]],
    ["Too much lactulose", "Aim 2 to 3 stools", "The same. More dries out and makes it worse", "Diarrhoea: reduce", "same", ["easlhe22"]]],
  rel: [["hepatic-encephalopathy", "Hepatic encephalopathy"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg4", title: "Stomach, bowel and liver: STG 2024, chapter 4", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Reflux, ulcer, bleeding, sudden belly pain, gallbladder, pancreas, piles, anaemia, cirrhosis, hepatitis, nodes and liver coma, compared with ACG, EASL, Baveno and WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["ugib-adult", "acute-abdomen-adult", "cirrhosis-adult", "anaemia-adult", "pancreatitis-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Burning after meals</h4><p>Omeprazole before breakfast. Danger signs: endoscopy.</p></div>
<div><h4>Ulcer pain</h4><p>H. pylori test, 14 days, test again.</p></div>
<div><h4>Blood vomited, black stool</h4><p>Two cannulas, blood at 7, omeprazole 80 mg.</p></div>
<div><h4>Bleeding + liver disease</h4><p>Ceftriaxone 1 g + octreotide.</p></div>
<div><h4>Hard belly</h4><p>Nothing by mouth, antibiotic, surgeon.</p></div>
<div><h4>Pain into the back</h4><p>Pancreas: lipase, Ringer’s lactate 1.5 mL/kg an hour.</p></div>
<div><h4>Ascites + fever or pain</h4><p>Tap today.</p></div>
<div><h4>Liver patient confused</h4><p>Glucose, trigger, lactulose.</p></div>
</div>
${chart("Pain in the upper belly", [d("Shock, hard belly, blood, or like a heart attack?"), a, b([
 ["Any of these", e("ABC, ECG, IV line, nothing by mouth, standing chest X-ray, refer")],
 ["None of these", d("Danger signs: weight loss, trouble swallowing, vomiting, anaemia, lump, or new pain at an older age?"), b([
   ["Danger signs", e("Endoscopy")],
   ["No danger signs", d("What fits?"), b([["Burning, sour, lying down", s("Reflux")], ["Hunger or meal pain", s("H. pylori test")], ["Right ribs, after fat", s("Ultrasound: gallstones")], ["Into the back", s("Lipase")]])]])]])])}` },
top("exam"),
top("gerd", "", drugs(["antacid", "antacid"], ["omeprazole", "omeprazole"], ["famotidine", "famotidine"], ["metoclopramide", "metoclopramide"])),
top("ulcer", chart("Ulcer pain", [s("Stop ibuprofen type drugs. Stool test for H. pylori"), a, b([
 ["Positive", s("Three drugs, 14 days"), a, s("Test again 4 weeks or more after the antibiotics"), a, b([["Gone", ok("Done")], ["Still there", e("Four drugs: bismuth, tetracycline, metronidazole, omeprazole")]])],
 ["Negative", s("Omeprazole 4 to 6 weeks"), a, b([["Better", ok("Stop")], ["Not better", e("Endoscopy")]])]])]),
 drugs(["omeprazole", "omeprazole"], ["amoxicillin", "amoxicillin"], ["clarithromycin", "clarithromycin"], ["bismuth", "bismuth"], ["tetracycline", "tetracycline"], ["metronidazole", "metronidazole"])),
top("cancer"),
top("bleeding", chart("Vomits blood or passes black stool", [e("Oxygen, two wide cannulas, blood count, cross-match"), a, d("Shock?"), a, b([["Pulse over 100 or systolic under 100", e("Saline or Ringer’s lactate fast, then blood")], ["Stable", s("Score: Glasgow-Blatchford")]]), a, d("Known liver disease, ascites, spider veins?"), a, b([
 ["Varices likely", e("Ceftriaxone 1 g + octreotide"), a, s("Blood to 7 to 8 only"), a, s("Endoscopy within 12 hours")],
 ["Ulcer likely", s("Omeprazole 80 mg IV"), a, s("Endoscopy within 24 hours")],
 ["Score 0 to 1", ok("Can go home, endoscopy soon")]])]),
 drugs(["omeprazole", "omeprazole"], ["ceftriaxone", "ceftriaxone"], ["octreotide", "octreotide"], ["terlipressin", "terlipressin"], ["blood_products", "blood products"]) + calc("gbs", "Calculator: Glasgow-Blatchford")),
top("abdomen", chart("Sudden belly pain", [e("ABC, IV line, glucose, pregnancy test, pain relief"), a, d("Hard belly, no sounds, or shock?"), a, b([
 ["Peritonitis", e("Nothing by mouth, tube, fluid, antibiotics, surgeon now")],
 ["No peritonitis", d("Where?"), b([["Low right", s("Appendix. Woman: ectopic, ovary")], ["Right ribs", s("Gallbladder")], ["Middle, into the back", s("Pancreas; over 60: aorta")], ["Cramps, vomiting, swollen", s("Blocked bowel: X-ray, look at hernias")], ["Terrible pain, soft belly", e("Clot in a bowel vessel: CT, surgeon")]])]])]),
 drugs(["ampicillin", "ampicillin"], ["ceftriaxone", "ceftriaxone"], ["metronidazole", "metronidazole"], ["morphine", "morphine"]) + calc("alvarado", "Calculator: Alvarado score")),
top("gallbladder"),
top("pancreas", "", calc("bisap", "Calculator: BISAP, how severe?")),
top("anus"),
top("anaemia", chart("Low haemoglobin", [s("Correct for altitude"), a, d("Shock, chest pain, breathless at rest, or under 7?"), a, b([["Any of these", e("Refer, blood")], ["None of these", d("Size of the red cells (MCV)?"), b([["Small", s("Iron lack; no answer to iron: thalassaemia")], ["Normal", s("Bleeding, kidney, long illness, haemolysis")], ["Large", s("B12, folate, alcohol, thyroid")]]), a, s("Find the cause"), a, ok("Iron once a day, blood count every month")]])]),
 drugs(["folic_acid", "folic acid"], ["vitamin_b12", "vitamin B12"], ["iron_sucrose", "iron sucrose"], ["albendazole", "albendazole"])),
top("cirrhosis", chart("Cirrhosis with ascites", [s("Tap: cells, protein, albumin, culture"), a, d("Neutrophils 250 or more per µL?"), a, b([["250 or more", e("Infected: ceftriaxone, albumin, refer")], ["Under 250", s("No alcohol, little salt, spironolactone 100 mg ± furosemide 40 mg"), a, s("Weight, potassium, creatinine every 1 to 2 weeks"), a, b([["Goes down", ok("Lowest dose that works")], ["Stays or tight", s("Tap; over 5 L give albumin")]])]])]),
 drugs(["spironolactone", "spironolactone"], ["furosemide", "furosemide"], ["propranolol", "propranolol"], ["carvedilol", "carvedilol"], ["lactulose", "lactulose"]) + calc("childpugh", "Calculator: Child-Pugh")),
top("hepatitis"),
top("nodes"),
top("coma", chart("Liver patient, confused", [e("Airway, glucose"), a, s("Search: bleeding, infection (tap ascites), constipation, low potassium, sedatives, dry"), a, s("Treat what you find. Stop sedatives and diuretics"), a, d("Can swallow safely?"), a, b([["Swallows", s("Lactulose 30 mL every 8 hours")], ["Cannot swallow", e("Lactulose enema or tube, protect the airway")]]), a, ok("2 to 3 soft stools a day; keep lactulose at home")]),
 drugs(["lactulose", "lactulose"], ["rifaximin", "rifaximin"], ["metronidazole", "metronidazole"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Most international guidelines here were read as summaries. WHO AWaRe was read in the original.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Pain 2 hours after food, better with food. Where is the ulcer?", "Duodenum.")}
${qa("Student", "Where is McBurney’s point?", "One third of the way from the right front hip bone to the navel.")}
${qa("Student", "Murphy’s and Rovsing’s sign?", "Murphy: breath stops on pressing under the right ribs (gallbladder). Rovsing: pressing low left hurts low right (appendix).")}
${qa("Student", "Four signs of chronic liver disease on the skin and hands?", "Spider veins, red palms, bent fingers, jaundice.")}
${qa("Student", "Two most common causes of pancreatitis?", "Alcohol and gallstones.")}
${qa("Intern", "Bleeding, haemoglobin 7.8, stable. Blood?", "No, not yet. Under 7, or earlier with heart disease or shock. In fast bleeding the number falls late: look at the patient.")}
${qa("Intern", "Variceal bleeding, INR 1.9. Plasma?", "Not to correct the INR. Octreotide, ceftriaxone, endoscopy.")}
${qa("Intern", "Belly pain, waiting for the surgeon. Can I give morphine?", "Yes. It does not hide the diagnosis.")}
${qa("Intern", "Hepatitis A with fever: paracetamol or ibuprofen?", "Paracetamol, 2 g a day at most. The book says the opposite, but ibuprofen is the more dangerous one.")}
${qa("Intern", "On lactulose, 7 watery stools a day, more confused?", "Too much lactulose: dry and low potassium. Reduce, give fluid, check salts.")}
${qa("Doctor", "H. pylori still there after the three drugs?", "Do not repeat clarithromycin. Bismuth, tetracycline, metronidazole and omeprazole for 14 days.")}
${qa("Doctor", "Pancreatitis, 60 kg, not dry. Fluid?", "Ringer’s lactate about 90 mL an hour (1.5 mL/kg). Look again every few hours.")}
${qa("Doctor", "7 L of ascites taken off. Albumin?", "8 g for each litre: 56 g.")}
${qa("Doctor", "Man of 60, iron lack, no complaints?", "Stomach and bowel endoscopy. Iron alone can hide a cancer.")}
${qa("Case", "Man of 48 drinks much, vomits a basin of blood. 85/50, pulse 125, ascites.", O(["Oxygen, two wide cannulas, cross-match.", "Fluid until systolic about 100, then blood to 7 to 8.", "Octreotide 50 micrograms IV, then 50 an hour.", "Ceftriaxone 1 g IV.", "Drowsy: protect the airway.", "Endoscopy within 12 hours: refer now.", "Later: lactulose, carvedilol or propranolol, thiamine, no alcohol."]))}
${qa("Case", "Woman of 22, pain from navel to low right, 38 °C, last period 7 weeks ago.", O(["<b>Pregnancy test first.</b> Ectopic pregnancy looks the same.", "Positive: ultrasound, two cannulas, gynaecologist.", "Negative: Alvarado score, ultrasound, urine.", "Nothing by mouth, fluid, pain relief.", "Antibiotic with metronidazole, surgeon."]))}
${qa("Case", "Known cirrhosis, two days sleepy, flapping hands, belly pain, 37.9 °C.", O(["Glucose now.", "Tap the ascites: count cells.", "Look for blood in the stool, constipation, potassium, new tablets.", "Lactulose to 2 to 3 stools.", "250 neutrophils or more: ceftriaxone and albumin.", "No sedative. Do not cut protein. Refer."]))}
${qa("Case", "Man of 52, burning for 3 months, two courses of omeprazole, 6 kg lighter, haemoglobin 9.", O(["Danger signs: no third course.", "Endoscopy with biopsies this week.", "H. pylori test, blood count, ultrasound.", "Feel for a lump and a node above the left collarbone."]))}` },
refs("stg4", ["acgger22", "acghp24", "fdaran", "wsespu", "iarchp", "acgub21", "baveno7", "haltit", "aware22", "wsesapp", "appac", "tg18", "acgpan24", "waterfall", "bjgpfis", "whohb24", "bsgida", "easl18", "easlhe22", "easlalf", "whohev", "msdnode"])
]});
})();
