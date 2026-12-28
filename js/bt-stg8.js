/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 8 (Infectious diseases), pages 144 to 183. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "typhoid", pg: "144–145", pdf: 167, t: "Typhoid (enteric) fever",
  one: ["Fever that climbs for days, headache, belly pain, **slow pulse for the fever**, coated tongue. **Blood culture.** The book gives ciprofloxacin; today it often fails."],
  b: [
    ["s", "How it spreads", ["Salmonella typhi and paratyphi in food and water; also from healthy carriers", "Begins after 10 to 14 days"]],
    ["s", "Signs", ["Headache, limb pain, constipation then diarrhoea, confusion", "Rose spots on the belly, large liver and spleen"]],
    ["s", "Tests", ["Blood count, liver, kidney; **blood and stool culture**; Widal"]],
    ["dose", "Treat (adult)", [["Ciprofloxacin", [["Dose", "500 mg every 12 hours, 7 to 14 days"]]], ["Paracetamol", [["Dose", "500 mg 3 times a day"]]], ["Also", [["Give", "Fluid, medicine for vomiting"]]]]],
    ["s", "Prevent", ["Clean water, well cooked food, clean hands and toilets"]]],
  cmp: [
    ["Antibiotic", "Ciprofloxacin", "WHO: ciprofloxacin only where resistance is low; otherwise **azithromycin** (mild) or **ceftriaxone** (ill)", "South Asian typhoid is mostly resistant. Culture first", "diff", ["aware22"]],
    ["Widal test", "In the list", "Many false results", "Culture decides", "diff", ["aware22"]]],
  rel: [["enteric-adult", "Typhoid, adults"], ["enteric-child", "Typhoid, children"]] },
{ id: "dysentery", pg: "146–147", pdf: 169, t: "Bloody diarrhoea: Shigella and amoeba",
  one: ["**Blood in the stool: think Shigella first.** Fluid, stool culture, antibiotic. Amoeba is rarer and slower."],
  b: [
    ["tb", "Compare", ["", "Shigella", "Amoeba"], [["Germ", "Bacterium", "Entamoeba histolytica"], ["Begins after", "1 to 3 days", "2 to 4 weeks"], ["Signs", "Fever, cramps, **constant urge**, blood and slime", "Belly pain, blood and slime; fever. **Liver abscess**: pain right side"], ["Tests", "Culture", "Stool for ova and cysts, culture; ultrasound"], ["Adult treatment", "Ciprofloxacin 500 mg every 12 hours, **7 days**", "Metronidazole 400 mg every 8 hours, **5 days**"]]],
    ["s", "Both", ["ORS or IV fluid by how dry the patient is; paracetamol 500 mg 3 times a day", "Wash hands with soap, clean water, peel fruit, wash vegetables, safe toilet; careful with nappies"]]],
  cmp: [
    ["Shigella: how long", "Ciprofloxacin 7 days", "WHO: **3 days**; ceftriaxone or azithromycin as others", "3 days is enough for most", "diff", ["aware22"]],
    ["Amoeba", "Metronidazole 400 mg, 5 days", "500 to 750 mg, 5 to 10 days, **then a second drug for the bowel** (diloxanide or paromomycin)", "Without the second drug cysts remain", "adds", ["msdamoeb"]],
    ["E. coli that makes shiga toxin", "Not mentioned", "Blood without fever: avoid antibiotics, danger for the kidneys", "Look at the urine and platelets", "adds", []]],
  rel: [["shigellosis", "Shigella"], ["amoebiasis", "Amoebiasis"], ["liverabscess-adult", "Liver abscess"]] },
{ id: "scrub", pg: "147–148", pdf: 170, t: "Scrub typhus",
  one: ["**Fever over 5 days in Bhutan: search the whole skin for a black crust.** Give doxycycline on suspicion. Do not wait for the test."],
  b: [
    ["s", "How", ["Orientia, by the bite of mite larvae; 7 to 12 days (6 to 21)"]],
    ["s", "Signs", ["Fever, headache, muscle pain, no appetite", "Rash on trunk, face, limbs, also palms and soles", "**Painless black crust (eschar)**, swollen nodes"]],
    ["s", "Tests", ["Blood count, kidney, liver, antibodies"]],
    ["dose", "Treat (adult)", [["Doxycycline", [["Dose", "100 mg every 12 hours, 7 days"]]], ["Paracetamol", [["Dose", "500 mg 3 times a day"]]]]],
    ["s", "Prevent", ["Cover the skin, repellent, do not sit on grass; prevention tablets in special cases; mite control"]]],
  cmp: [
    ["Very ill", "Not separate", "INTREST trial: **doxycycline + azithromycin IV** was better than one alone", "Lungs, kidney, brain, shock: both, and refer", "adds", ["intrest23"]],
    ["Pregnancy", "Not mentioned", "**Azithromycin**", "Untreated, it kills the baby", "adds", ["msdscrub"]],
    ["Fever after 48 hours", "Not mentioned", "Fever should be gone; if not, think again", "Good test of the diagnosis", "adds", ["msdscrub"]]],
  rel: [["scrub-adult", "Scrub typhus, adults"], ["scrub-child", "Scrub typhus, children"]] },
{ id: "lepto", pg: "148–149", pdf: 171, t: "Leptospirosis",
  one: ["Fever, **calf pain, red eyes**, after flood, rice field or animals. **Yellow + little urine = Weil: IV antibiotic, refer.**"],
  b: [
    ["s", "How", ["Animal urine in water and soil, through cut skin or mouth; 5 to 14 days"]],
    ["s", "Signs", ["Fever, headache, vomiting, belly, muscle and joint pain, rash", "Yellow, red eyes, nodes, large liver and spleen"]],
    ["s", "Tests", ["Blood count (low red cells, low platelets), liver, urine, antibodies, PCR"]],
    ["dose", "Treat (adult)", [["Doxycycline", [["Dose", "100 mg twice a day, 7 days"]]], ["Paracetamol", [["Dose", "500 mg 3 times a day"]]], ["Fluid", [["Give", "ORS or IV"]]]]]],
  cmp: [["Severe form", "Not separate", "**Penicillin G 1.5 million units every 6 hours or ceftriaxone 2 g a day**, IV, 7 days", "Give before the transfer. Kidney failure: early dialysis", "adds", ["msdlepto"]]],
  rel: [["leptospirosis", "Leptospirosis"]] },
{ id: "diphtheria", pg: "149–150", pdf: 172, t: "Diphtheria",
  one: ["**Grey membrane that bleeds when touched, bull neck, noisy breathing.** Antitoxin on suspicion, erythromycin, alone in a room, report today."],
  b: [
    ["s", "How", ["Droplets, skin; also healthy carriers; 2 to 6 days"]],
    ["s", "Signs", ["Sore throat, light fever, hard to swallow, hoarse, runny nose", "Membrane on the tonsils and around, stridor, swollen neck"]],
    ["s", "Tests", ["Swab, blood count"]],
    ["dose", "Treat (adult)", [["Erythromycin", [["Dose", "500 mg 4 times a day, 14 days"]]]]],
    ["s", "Prevent", ["Vaccine, mask, clean hands"]]],
  cmp: [
    ["Antitoxin", "**Not mentioned**", "**The main treatment, at once, before the result.** WHO: test first for allergy, dose by extent", "Phone the referral hospital and the health ministry for it", "diff", ["whodiph"]],
    ["Heart and nerves", "Not mentioned", "Weeks 1 to 6: heart rhythm, weak palate, weak limbs", "ECG again and again, bed rest", "adds", ["whodiph"]],
    ["People around", "Not mentioned", "Swab, antibiotic and vaccine for close contacts", "Do it the same day", "adds", ["whodiph"]]],
  flag: ["**The antitoxin is missing.** An antibiotic alone does not stop the poison already made."],
  rel: [["diphtheria", "Diphtheria"]] },
{ id: "pertussis", pg: "151", pdf: 174, t: "Whooping cough",
  one: ["Attacks of cough, then a **whoop** or vomiting. **Small babies do not whoop: they stop breathing.** Admit under 6 months."],
  b: [
    ["s", "How", ["Droplets, very catching; 7 to 14 days"]],
    ["s", "Signs", ["Dry cough, light fever, sore throat, tired; then attacks, faster and faster"]],
    ["s", "Tests", ["Throat swab for culture, blood count"]],
    ["s", "Treat", ["The book: only for comfort. Mask, vaccine"]]],
  cmp: [
    ["Antibiotic", "None", "**Azithromycin 5 days**, or erythromycin 14 days", "It stops the spread; helps the patient only if early", "diff", ["cdcpert"]],
    ["Family", "Not mentioned", "Antibiotic for the household and people at risk within 21 days", "First of all with a baby or a pregnant woman at home", "adds", ["cdcpert"]],
    ["Vaccine in pregnancy", "Not mentioned", "Protects the newborn", "By the national programme", "adds", ["cdcpert"]]],
  rel: [["pertussis", "Whooping cough"]] },
{ id: "tetanus", pg: "152–153", pdf: 175, t: "Tetanus",
  one: ["**Mouth cannot open, stiff neck and back, painful spasms, clear mind.** Immunoglobulin, clean the wound, diazepam, dark quiet room, refer early."],
  b: [
    ["s", "How", ["Spores in soil, dust and dung, through any wound; 6 to 10 days"]],
    ["s", "Signs", ["Lockjaw, then the whole body; hard to swallow", "Fever, sweating, high pressure, fast pulse", "No blood test needed"]],
    ["do", "Treat", ["Clean the wound.", "**Tetanus immunoglobulin** and tetanus vaccine.", "Diazepam for the spasms.", "Breathing, fluid, food."]],
    ["s", "Prevent", ["Vaccine in childhood, booster every **10 years**"]]],
  cmp: [
    ["Antibiotic", "Not mentioned", "**Metronidazole 500 mg every 6 to 8 hours**, 7 to 10 days", "Give", "adds", ["whotet"]],
    ["Immunoglobulin dose", "Not given", "**500 units** into the muscle, once", "Vaccine at another place on the body", "adds", ["whotet"]],
    ["Spasms", "Diazepam", "Diazepam and **magnesium sulphate**; early hole in the windpipe", "Breathing stops suddenly: be ready", "adds", ["whotet"]],
    ["After recovery", "Vaccine", "The disease does not protect: full vaccine course", "", "same", ["whotet"]]],
  rel: [["tetanus-adult", "Tetanus, adults"], ["tetanus-child", "Tetanus, children"]] },
{ id: "anthrax", pg: "153–154", pdf: 176, t: "Anthrax",
  one: ["**Painless sore, black in the middle, much swelling, after touching or eating a dead animal.** Antibiotic, report at once to health and livestock."],
  b: [
    ["tb", "Three forms", ["Form", "Signs"], [["Skin (most)", "Itchy bump, blister, **painless black crust**, nodes"], ["Lung", "Fever, breathless, chest pain, shock"], ["Bowel", "Pain, vomiting, diarrhoea"], ["Any", "Can reach the brain covering"]]],
    ["s", "How", ["Animals and their products, undercooked meat, breathing in spores; 1 to 7 days"]],
    ["s", "Tests", ["Blood count, culture, chest X-ray"]],
    ["dose", "Treat (adult)", [["Penicillin V", [["Dose", "500 mg every 6 hours, 5 days"]]], ["or Amoxicillin", [["Dose", "500 mg every 8 hours, 5 days"]]]]],
    ["s", "Prevent", ["Do not touch, open or eat dead animals; vaccinate livestock each year"]]],
  cmp: [
    ["First drug", "Penicillin V or amoxicillin, 5 days", "CDC: **doxycycline or ciprofloxacin**; penicillin only when tests show it works; 7 to 10 days", "Start doxycycline until you know", "diff", ["cdcanth"]],
    ["Lung, blood, brain", "Not separate", "Two or three IV antibiotics and antitoxin", "Refer now", "adds", ["cdcanth"]]],
  rel: [["anthrax", "Anthrax"]] },
{ id: "tb", pg: "154–156", pdf: 177, t: "Tuberculosis of the lung",
  one: ["**Cough over 2 weeks, night sweat, thin, blood: Xpert.** 4 drugs for 2 months, 2 drugs for 4 months, someone watching each dose. HIV test."],
  b: [
    ["s", "Signs", ["Fever, night sweat, weight loss, tired, cough with sputum or blood, chest pain"]],
    ["s", "Tests", ["**Xpert MTB/RIF**, sputum 3 times, culture, X-ray", "Blood count, ESR, kidney, liver, glucose, HIV, hepatitis B and C"]],
    ["dose", "Treat", [["First 2 months", [["Give", "4 drugs in one tablet (4 FDC), by weight"]]], ["Next 4 months", [["Give", "2 drugs (2 FDC)"]]], ["Also", [["Give", "Pyridoxine (vitamin B6), good food"]]]]],
    ["s", "Teach", ["What it is; that it can be healed; the full course", "Bring the card; one person watches the tablets (DOTS)", "Dates for tablets and sputum tests; harm of the drugs and what to do", "Cover cough, safe sputum, distance from children, no alcohol, no smoking", "HIV and TB go together: test"]]],
  cmp: [
    ["First test", "Sputum 3 times and Xpert", "**Molecular test first** for everyone", "It also shows rifampicin resistance", "diff", ["whotb"]],
    ["Length", "6 months", "The same; **4 months** possible with rifapentine and moxifloxacin", "Follow the national programme", "same", ["whotb"]],
    ["Healthy contacts", "Not mentioned", "Find them; preventive treatment, first of all children under 5 and people with HIV", "Ask about everyone at home", "adds", ["whotb"]]],
  rel: [["tb-adult", "TB, adults"], ["tb-child", "TB, children"], ["tb-meningitis", "TB meningitis"], ["hiv-tb-coinfection", "TB and HIV"]] },
{ id: "giardia", pg: "158–159", pdf: 181, t: "Giardia",
  one: ["Loose, **fatty, foul** stool, wind and burping for weeks, weight loss, no blood. Metronidazole."],
  b: [
    ["s", "How", ["Water, food, hands, sex; children, travellers, weak immunity; 7 to 14 days"]],
    ["s", "Signs and tests", ["Belly pain, bloating, nausea, bad absorption", "Stool for cysts, culture, blood count"]],
    ["dose", "Treat (adult)", [["Metronidazole", [["Dose", "400 mg every 8 hours, 5 days"]]], ["Also", [["Give", "Fluid, food"]]]]]],
  cmp: [["Other drug", "None", "Tinidazole 2 g once", "One dose is easier", "adds", ["msdamoeb"]]],
  rel: [["giardiasis", "Giardia"]] },
{ id: "malaria", pg: "159–161", pdf: 182, t: "Malaria",
  one: ["Fever after a stay in the southern belt or abroad: **test today**. Confused, yellow, seizure = severe: artesunate, refer."],
  b: [
    ["s", "How", ["Anopheles mosquito, blood, mother to baby; 7 to 30 days", "In Bhutan P. falciparum and P. vivax"]],
    ["s", "Signs", ["Fever, chills, headache, vomiting, diarrhoea, body pain", "Pale, yellow, large liver and spleen"]],
    ["s", "Tests", ["Blood film, rapid test, blood count"]],
    ["tb", "Treat", ["Kind", "Medicine"], [["P. vivax", "**Chloroquine + primaquine**"], ["P. falciparum", "**ACT + one dose of primaquine**"]]],
    ["s", "Prevent", ["Treated nets, repellent, long clothes"]]],
  rel: [["malaria-adult", "Malaria"], ["malaria-pregnancy", "Malaria in pregnancy"]] },
{ id: "kala", pg: "161–162", pdf: 184, t: "Kala-azar (visceral leishmaniasis)",
  one: ["**Fever for weeks, thin, pale, very large spleen.** rK39 test, refer. Without treatment almost all die."],
  b: [
    ["s", "How", ["Leishmania donovani by the sand fly; 2 to 6 months"]],
    ["s", "Signs", ["Fever, weight loss, belly discomfort, long diarrhoea, skin becomes dark"]],
    ["s", "Tests", ["rK39, bone marrow or spleen (LD bodies), blood count"]],
    ["s", "Treat", ["Refer to confirm", "**Liposomal amphotericin B**, or ordinary amphotericin B, or miltefosine", "Others: sodium stibogluconate, paromomycin"]],
    ["s", "Prevent", ["Treated nets, clean house, spray where flies breed"]]],
  cmp: [
    ["First drug", "Three offered", "WHO, South Asia: **liposomal amphotericin B 10 mg/kg once**", "Kinder to the kidney", "diff", ["whokala"]],
    ["Miltefosine", "No warning", "**Harms the unborn child**: contraception during and 5 months after", "Pregnancy test first", "adds", ["whokala"]]],
  rel: [["kala-azar", "Kala-azar"], ["cutaneous-leishmaniasis", "Leishmaniasis of the skin"]] },
{ id: "worms", pg: "162–167", pdf: 185, t: "Worms: hookworm, roundworm, tapeworm, hydatid",
  one: ["Albendazole 400 mg once for hookworm and roundworm. **Pork tapeworm eggs in the brain cause seizures: scan before treatment.** Never put a needle into a hydatid cyst by chance."],
  b: [
    ["tb", "Four worms", ["", "Hookworm", "Roundworm", "Tapeworm (Taenia)", "Hydatid (Echinococcus)"], [
      ["How", "Larvae through **bare feet**", "Eggs in food and soil", "Undercooked pork or beef; **eggs** give cysts in the body", "Eggs from **dog** dung"],
      ["Begins after", "3 to 4 weeks", "4 to 8 weeks", "8 to 10 weeks (pork), 10 to 14 (beef)", "Months to years"],
      ["Signs", "Itching foot, cough, then **iron lack**, weight loss", "Belly pain, worm in stool or nose, cough; **blocked bowel**; child grows badly", "Pieces in the stool, light pain. Brain: headache, **seizure**, blindness, change of person", "Lump under the right ribs, yellow; cough, chest pain"],
      ["Tests", "Stool, blood count", "Stool, eosinophils", "Stool; scan of the brain", "**Ultrasound**, CT, antibodies"],
      ["Treat", "**Albendazole 400 mg once**; iron, folic acid", "**Albendazole 400 mg once**", "**Niclosamide**; brain: albendazole, refer", "Refer: albendazole 400 mg every 12 hours for 3 months, surgery"]]],
    ["s", "Prevent", ["Shoes, toilets, clean hands, no fresh human dung on fields", "Cook meat through, wash vegetables, wash after touching dogs", "Regular deworming"]]],
  cmp: [
    ["Cysts in the brain", "Albendazole, refer", "**Steroid with it**, medicine for seizures, look into the **eye** first", "Killing cysts makes the brain swell. Never start it blindly", "adds", ["whoncc"]],
    ["Tapeworm in the bowel", "Niclosamide, no dose", "Niclosamide **2 g once** (over 10 years) or praziquantel 10 mg/kg", "Praziquantel can wake sleeping brain cysts", "adds", ["whotaen"]],
    ["Hydatid", "Drug + operation", "By the picture on ultrasound: watch, drug, needle method (PAIR) or operation", "A burst cyst causes shock: have adrenaline ready", "adds", ["msdhyd"]]],
  flag: ["Under tapeworm only pork is named as the source, but beef tapeworm is listed too."],
  rel: [["hydatid", "Hydatid disease"], ["taeniasis", "Tapeworm"], ["neurocysticercosis", "Cysts in the brain"]] },
{ id: "airborne", pg: "167–170", pdf: 190, t: "COVID-19 and influenza",
  one: ["Fever, cough, body pain. Most rest at home. **SpO₂ under 90 to 94%, breathless, confused: hospital.** No antibiotic for the virus."],
  b: [
    ["tb", "Compare", ["", "COVID-19", "Influenza"], [["Begins after", "3 to 14 days", "**1 to 4 days**"], ["Typical", "**Loss of smell or taste**, cough, tired, diarrhoea, chest pain", "Sudden fever, headache, muscle pain; children vomit"], ["Tests", "Antigen, PCR, X-ray, blood count", "By the picture"], ["Treat", "Alone in a room, support, antiviral", "Support"]]],
    ["s", "Prevent", ["Vaccine (influenza each year), mask, cough into the elbow, clean hands"]]],
  cmp: [
    ["Severe influenza", "Only comfort", "WHO: **oseltamivir** in severe illness", "Start early, best within 48 hours", "diff", ["whoflu24"]],
    ["COVID that needs oxygen", "“Support”", "**Dexamethasone 6 mg a day**, up to 10 days. Never without need of oxygen", "Prevent clots too", "adds", ["whocov"]],
    ["COVID medicine", "“Antiviral drugs”", "Nirmatrelvir with ritonavir for people at **high risk**", "Many drugs do not go with it", "adds", ["whocov"]]],
  rel: [["covid-19", "COVID-19"], ["influenza", "Influenza"]] },
{ id: "ebola", pg: "170–171", pdf: 193, t: "Ebola",
  one: ["Fever within **21 days** after a country with Ebola: **stop, isolate, protect yourself, phone.** Then examine."],
  b: [
    ["s", "How", ["Blood, vomit, stool, urine, saliva, semen of the ill and dead; 5 to 7 days (2 to 21)"]],
    ["s", "Signs", ["Fever, headache, sore throat, weak, vomiting, diarrhoea", "Later bleeding gums, bloody vomit, rash; shock, uveitis"]],
    ["s", "Tests", ["Rapid antigen, PCR; blood count, liver, kidney"]],
    ["s", "Treat", ["Isolate, fluid, blood, intensive care; full protection; quarantine"]]],
  cmp: [["Medicine", "Support only", "**Antibodies** (ansuvimab, or atoltivimab with others) for the Zaire kind; vaccine for people around", "Through WHO and the ministry", "adds", ["whoebola"]]],
  rel: [["ebola-vhf", "Ebola"]] },
{ id: "je", pg: "172–173", pdf: 195, t: "Japanese encephalitis",
  one: ["Fever, then strange behaviour, seizure, coma, in the warm wet months near pigs and rice. No drug: **protect the brain, vaccinate.**"],
  b: [
    ["s", "How", ["Mosquito from pigs and birds; not from person to person; 3 to 15 days"]],
    ["s", "Signs", ["Fever, headache, vomiting; confused, seizure, coma, madness, weak on one side"]],
    ["s", "Tests", ["Blood count, liver, antibodies, PCR, brain fluid, CT or MRI"]],
    ["s", "Treat", ["Support, seizure, pressure in the brain; antibiotic only for a second infection. **Refer**"]],
    ["s", "Prevent", ["Nets, long sleeves, repellent, coils; **pigs away from the house**", "Drain water, clean ponds, spray sheds, fogging in outbreaks"]]],
  cmp: [["Until you are sure", "Support", "**Aciclovir and ceftriaxone** until herpes and bacteria are excluded; add doxycycline for scrub typhus", "These can be cured; JE cannot", "adds", ["whoje"]], ["Vaccine", "Not mentioned here", "WHO: in the routine programme where JE exists", "Ask for the vaccination card", "adds", ["whoje"]]],
  rel: [["japanese-encephalitis", "Japanese encephalitis"], ["viral-encephalitis", "Encephalitis"]] },
{ id: "rash", pg: "173–177", pdf: 196, t: "Measles, rubella, mumps",
  one: ["**Measles: cough, red eyes, white spots in the mouth, rash from the face down. Vitamin A.** Rubella: nodes behind the ears; terrible in pregnancy. Mumps: swollen cheek."],
  b: [
    ["tb", "Compare", ["", "Measles", "Rubella", "Mumps"], [
      ["Begins after", "6 to 21 days", "2 to 3 weeks", "2 to 3 weeks"],
      ["Signs", "High fever, runny nose, cough, red eyes, **Koplik spots**", "Light fever, **nodes behind the ears and neck**, joint pain, red spots on the palate", "Fever, **painful swelling below the ear**, one or both; mouth opens badly"],
      ["Rash", "After 2 to 4 days, face first, flows together", "Small, pink, separate, face first", "None"],
      ["Danger", "Lungs, brain, eyes", "**The unborn child**", "Testicles, meningitis, encephalitis, deafness"],
      ["Tests", "Antibodies, PCR", "Antibodies, throat PCR", "Swab PCR, antibodies"],
      ["Treat", "Comfort + **vitamin A**", "Comfort", "Soft food, fluid, clean mouth"],
      ["Apart from others", "**4 days** after the rash", "**7 days** after the rash", "**5 days**"]]],
    ["s", "Prevent", ["MMR vaccine"]]],
  cmp: [
    ["Vitamin A in measles", "**Once**", "WHO: **two days running**: under 6 months 50,000, 6 to 11 months 100,000, from 12 months 200,000 units. Eye signs: a third dose after 2 to 6 weeks", "Two days, as in IMNCI", "diff", ["whomeas"]],
    ["Pregnant woman near rubella or measles", "“Devastating”", "Antibody test at once; measles: immunoglobulin within 6 days. **No MMR in pregnancy**", "Ask every woman with a rash", "adds", ["whomeas"]]],
  rel: [["measles-child", "Measles"], ["rubella", "Rubella"], ["mumps", "Mumps"]] },
{ id: "dengue", pg: "177–179", pdf: 200, t: "Dengue",
  one: ["Sudden fever, eyes and bones hurt, rash. **Danger comes when the fever goes: day 3 to 7.** Paracetamol only, never ibuprofen or aspirin."],
  b: [
    ["s", "How", ["Aedes mosquito, bites by **day**; 4 types; 4 to 10 days"]],
    ["s", "Signs", ["Headache, pain behind the eyes, back and joints; rash on limbs, then trunk", "Slow pulse for the fever, tourniquet test, spots, bleeding from gums, gut or vagina, shock"]],
    ["s", "Tests", ["White cells and platelets low, liver, kidney, rapid test, PCR"]],
    ["s", "Treat", ["Paracetamol, rest, fluid or blood for shock, watch all the time", "**No NSAID.** Refer"]],
    ["s", "Prevent", ["Nets also by day, repellent, empty all standing water"]]],
  cmp: [["Danger signs", "Bleeding and shock", "Also: strong belly pain, vomiting, restless, large liver, **haematocrit up while platelets fall**", "Tell the family before they go home", "adds", ["whoarbo25"]]],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },
{ id: "rabies", pg: "179–180", pdf: 202, t: "Rabies",
  one: ["Once ill, death is almost certain. **The bite is the emergency: wash 15 minutes, vaccine, immunoglobulin.**"],
  b: [
    ["s", "How", ["Bite of an infected dog; 5 days to several years"]],
    ["tb", "Two forms", ["Furious", "Paralytic"], [["Restless, saliva, **afraid of water**, sees things, spits, bites", "Weakness climbs up slowly"], ["Coma", "Coma"]]],
    ["s", "First signs", ["Fever, headache; **tingling at the old bite**; no sleep, fear, confused, hard to swallow"]],
    ["s", "Tests", ["PCR in saliva and neck skin, antibodies, brain after death"]],
    ["s", "Care", ["Quiet, dark room without draught, diazepam, fluid; protect the staff"]],
    ["s", "Prevent", ["Vaccine before for people at risk, after each possible contact; vaccinate dogs"]]],
  rel: [["rabies-adult", "Rabies"]] },
{ id: "polio", pg: "180–182", pdf: 203, t: "Polio",
  one: ["Child with **sudden floppy leg, feeling normal: report the same day**, two stool samples. No injections into the muscle."],
  b: [
    ["s", "How", ["Stool to mouth, droplets; types 1, 2, 3; 3 to 21 days"]],
    ["s", "Signs", ["Fever, sore throat, headache, vomiting, stiff neck", "**Floppy limb, weak or no reflexes, normal feeling**; later thin", "Cannot swallow or speak, breathing fails"]],
    ["s", "Tests", ["**Stool PCR**, brain fluid, MRI, nerve test"]],
    ["s", "Treat", ["Apart from others, support, physiotherapy. Injections can bring on the paralysis"]],
    ["s", "Prevent", ["Vaccine"]]],
  cmp: [["Reporting", "Not mentioned here", "**Every** floppy paralysis under 15 years: 2 stools 24 hours apart within 14 days", "Phone the health office today", "adds", ["whopolio"]]],
  rel: [["polio-afp", "Polio, floppy paralysis"]] },
{ id: "gastro", pg: "182–183", pdf: 205, t: "Viral diarrhoea",
  one: ["Watery stool, vomiting, light fever. **ORS, food, zinc for children. No antibiotic.**"],
  b: [["s", "Germs", ["Rotavirus, norovirus, astrovirus, adenovirus; 12 to 60 hours"]], ["s", "Signs", ["Dry, low pressure, fast pulse"]], ["s", "Tests", ["Usually none"]], ["s", "Treat", ["ORS; IV if very dry; go on eating", "Clean hands, water, food"]]],
  cmp: [["Zinc", "Not mentioned", "Children: 10 to 20 mg a day, 10 to 14 days", "WHO 2024: 5 mg also works, less vomiting", "adds", ["whopd24"]]],
  rel: [["travellers-diarrhoea", "Travel diarrhoea"], ["chronic-diarrhoea-adult", "Long diarrhoea"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
const more = (g, t) => `<p>Bhutan has a full guideline for this: see <a href="#/bt/${g}">${t}</a>.</p>`;
CDG_BT.chapter({ g: "stg8", title: "Infectious diseases: STG 2024, chapter 8", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Typhoid, scrub typhus, TB, tetanus, anthrax, malaria, worms, measles, dengue, rabies and more, compared with WHO and CDC",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["enteric-adult", "scrub-adult", "tb-adult", "tetanus-adult", "japanese-encephalitis"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Black crust + fever</h4><p>Scrub typhus: doxycycline today.</p></div>
<div><h4>Black sore, no pain, dead cow</h4><p>Anthrax: antibiotic, report.</p></div>
<div><h4>Calf pain, red eyes, yellow</h4><p>Leptospirosis: penicillin or ceftriaxone.</p></div>
<div><h4>Grey membrane</h4><p>Diphtheria: antitoxin now.</p></div>
<div><h4>Lockjaw</h4><p>Tetanus: immunoglobulin, metronidazole, diazepam.</p></div>
<div><h4>Fever goes, patient worse</h4><p>Dengue: danger days.</p></div>
<div><h4>Huge spleen</h4><p>Kala-azar: rK39.</p></div>
<div><h4>Floppy leg</h4><p>Polio: stool twice, report.</p></div>
</div>
${chart("Fever for days, no clear place", [e("Shock, confused, breathless? Fluid, blood culture, antibiotic, refer"), a, s("Malaria test and film if southern belt or travel. Look at the whole skin"), a, d("What do you find?"), a, b([
 ["Black crust, rash, nodes", s("Scrub typhus: doxycycline")],
 ["Rash, low platelets, eye pain", s("Dengue: paracetamol, count each day")],
 ["Yellow, calf pain, red eyes", s("Leptospirosis: doxycycline; ill: ceftriaxone")],
 ["Slow pulse, belly pain, day 5 or more", s("Typhoid: culture, azithromycin or ceftriaxone")],
 ["Weeks, thin, cough", s("TB: Xpert")],
 ["Weeks, huge spleen", s("Kala-azar: rK39")],
 ["Nothing", s("Doxycycline covers scrub typhus and leptospirosis; heart murmur? HIV?")]])])}
${tbl(["Disease", "First day of illness after contact"], [["Norovirus, rotavirus", "12 to 60 hours"], ["Shigella, influenza", "1 to 4 days"], ["Diphtheria, anthrax, dengue, Ebola", "Under 1 to 2 weeks (Ebola to 21 days)"], ["Whooping cough, typhoid, scrub typhus, leptospirosis, tetanus, malaria", "1 to 2 weeks, sometimes longer"], ["Measles, rubella, mumps, polio", "Up to 3 weeks"], ["TB, worms, amoeba", "Weeks"], ["Kala-azar, hydatid, rabies", "Months to years"]])}` },
top("typhoid", "", drugs(["azithromycin", "azithromycin"], ["ceftriaxone", "ceftriaxone"], ["ciprofloxacin", "ciprofloxacin"])),
top("dysentery", chart("Diarrhoea", [e("How dry? ORS or IV first"), a, d("Blood in the stool?"), a, b([["Blood", s("Culture, ciprofloxacin"), a, d("Better in 48 hours?"), b([["Better", ok("Finish")], ["Not better", s("Other antibiotic; test for amoeba")]])], ["No blood, under 14 days", ok("ORS, food, zinc for children. No antibiotic")], ["No blood, over 14 days", s("Giardia? Stool, HIV, metronidazole")], ["Rice water, very much", e("Cholera: fluid fast, report")]])]), drugs(["ciprofloxacin", "ciprofloxacin"], ["metronidazole", "metronidazole"], ["ors", "ORS"], ["zinc", "zinc"])),
top("scrub", "", drugs(["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"])),
top("lepto", "", drugs(["doxycycline", "doxycycline"], ["benzylpenicillin", "benzylpenicillin"], ["ceftriaxone", "ceftriaxone"])),
top("diphtheria", chart("Grey membrane in the throat", [e("Own room, mask. Noisy breathing: airway doctor now. Do not scrape"), a, e("Ask for antitoxin at once; do not wait for the swab"), a, s("Swab, then erythromycin or penicillin 14 days"), a, s("ECG each day"), a, s("Report. Contacts: swab, antibiotic, vaccine"), a, ok("Two clean swabs, vaccine before home")]), drugs(["erythromycin", "erythromycin"], ["benzylpenicillin", "benzylpenicillin"])),
top("pertussis", "", drugs(["azithromycin", "azithromycin"], ["erythromycin", "erythromycin"])),
top("tetanus", chart("Lockjaw", [e("Quiet, dark room. Airway ready"), a, e("Diazepam IV until spasms are few"), a, s("Immunoglobulin 500 units IM"), a, s("Clean the wound, metronidazole"), a, d("Swallowing or breathing hard, spasms go on?"), a, b([["Any of these", e("ICU: tube, magnesium")], ["None of these", s("Watch closely: it gets worse for 1 to 2 weeks")]]), a, ok("Full vaccine course")]), drugs(["tetanus_ig", "tetanus immunoglobulin"], ["diazepam", "diazepam"], ["metronidazole", "metronidazole"], ["magnesium_sulfate", "magnesium sulphate"])),
top("anthrax", "", drugs(["doxycycline", "doxycycline"], ["ciprofloxacin", "ciprofloxacin"], ["amoxicillin", "amoxicillin"])),
top("tb", chart("Cough for 2 weeks or more", [s("Mask, sputum for Xpert, X-ray, HIV test, glucose"), a, d("Xpert"), a, b([["TB, rifampicin works", s("4 drugs 2 months, 2 drugs 4 months; pyridoxine"), a, s("Sputum at 2 months and at the end")], ["TB, rifampicin resistant", e("Refer to the resistant TB centre")], ["No TB found", s("Antibiotic for other germs; still ill or X-ray typical: culture, TB doctor")]]), a, s("Everybody at home: signs? Children under 5: preventive treatment")]), drugs(["rifampicin", "rifampicin"], ["pyridoxine", "pyridoxine"])),
top("giardia"),
top("malaria", "", drugs(["chloroquine", "chloroquine"], ["primaquine", "primaquine"], ["artemether_lumefantrine", "artemether + lumefantrine"], ["artesunate", "artesunate"]) + more("malaria", "the malaria chapter")),
top("kala"),
top("worms", "", drugs(["albendazole", "albendazole"], ["niclosamide", "niclosamide"], ["folic_acid", "folic acid"])),
top("airborne", "", drugs(["paracetamol", "paracetamol"], ["dexamethasone", "dexamethasone"])),
top("ebola"),
top("je", "", drugs(["aciclovir", "aciclovir"], ["mannitol", "mannitol"], ["diazepam", "diazepam"])),
top("rash", chart("Fever and rash", [e("Spots that do not fade, very ill: ceftriaxone now, meningococcus"), a, d("What with it?"), a, b([["Cough, red eyes, white spots in the mouth", s("Measles: vitamin A two days, report")], ["Nodes behind the ears", s("Rubella: keep away from pregnant women, report")], ["Eye and bone pain, low platelets", s("Dengue")], ["Black crust", s("Scrub typhus")], ["New medicine, sore mouth and eyes", e("Drug reaction: stop it")]])]), drugs(["vitamin_a", "vitamin A"], ["paracetamol", "paracetamol"])),
top("dengue", "", more("dengue", "the dengue chapter")),
top("rabies", "", more("rabies", "the rabies chapter")),
top("polio"),
top("gastro", "", drugs(["ors", "ORS"], ["zinc", "zinc"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Several sources here were read as summaries only; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Two diseases with a black crust, and the difference?", "Scrub typhus: small, high fever, nodes. Anthrax: large, much swelling, contact with animals.")}
${qa("Student", "Slow pulse for the fever: two diseases?", "Typhoid and dengue.")}
${qa("Student", "Where do measles spots begin?", "On the face, then down.")}
${qa("Student", "Why is feeling normal in polio?", "Only the movement cells of the spinal cord are hit.")}
${qa("Student", "Eggs or meat: which gives cysts in the brain?", "The eggs of the pork tapeworm, not the meat.")}
${qa("Student", "Which mosquito bites by day?", "Aedes (dengue).")}
${qa("Intern", "Fever day 7, crust in the groin, test comes in 3 days. Wait?", "No. Doxycycline today.")}
${qa("Intern", "Typhoid, on ciprofloxacin for 5 days, still 39.5 °C?", "Probably resistant. Culture, change to ceftriaxone or azithromycin; look for bleeding and a hole in the bowel.")}
${qa("Intern", "Diphtheria: erythromycin given. Enough?", "No. Antitoxin is what saves the life.")}
${qa("Intern", "Baby of 6 weeks, coughs, turns blue. No whoop?", "Can still be whooping cough. Admit, azithromycin.")}
${qa("Intern", "Dengue day 5, fever gone, belly pain, vomiting. Better?", "No. Danger phase. Haematocrit, fluid, hospital.")}
${qa("Doctor", "Seizure, cysts on CT. Albendazole tonight?", "No hurry. First seizure control, look into the eye, steroid, neurologist. Many cysts with swelling: no albendazole.")}
${qa("Doctor", "Pregnant, scrub typhus?", "Azithromycin.")}
${qa("Doctor", "COVID, SpO₂ 97%. Dexamethasone?", "No. It can harm without need of oxygen.")}
${qa("Doctor", "TB drugs: yellow after 3 weeks?", "Stop all, liver tests and INR, start again one by one with the TB doctor.")}
${qa("Case", "Three men skinned a dead cow. One has a black painless sore with swollen arm, 38.6 °C.", O(["Anthrax of the skin.", "Swab, blood culture; doxycycline or ciprofloxacin.", "Swollen arm and fever: watch in hospital; very ill: IV drugs.", "The others: preventive antibiotic.", "Report to health and livestock; bury the animal deep, do not open it."]))}
${qa("Case", "Farmer of 50, thorn in the foot 8 days ago, cannot open the mouth, back spasms, clear mind.", O(["Tetanus: no test needed.", "Dark quiet room, diazepam IV.", "Immunoglobulin 500 units, clean the wound.", "Metronidazole.", "Refer early with somebody who can manage the airway.", "Vaccine now and the full course."]))}
${qa("Case", "Rice farmer in August, 6 days fever, yellow, red eyes, calf pain, 200 mL urine a day.", O(["Weil’s disease.", "Ceftriaxone 2 g or penicillin IV before transfer.", "Doxycycline too until scrub typhus is excluded.", "Fluid with care, potassium, ECG.", "Coughs blood: lungs bleed, ICU.", "Early dialysis: kidneys usually recover."]))}
${qa("Case", "Girl of 3, not vaccinated, fever, cough, red eyes, white spots in the mouth.", O(["Measles, rash will follow.", "Own room until 4 days after the rash.", "Vitamin A 200,000 units today and tomorrow.", "Look for pneumonia, ear, dryness, eyes.", "Report; vaccinate contacts within 72 hours."]))}` },
refs("stg8", ["aware22", "msdamoeb", "intrest23", "msdscrub", "msdlepto", "whodiph", "cdcpert", "whotet", "cdcanth", "whotb", "whokala", "whoncc", "whotaen", "msdhyd", "whoflu24", "whocov", "whoebola", "whoje", "whomeas", "whoarbo25", "whopolio", "whopd24"])
]});
})();
