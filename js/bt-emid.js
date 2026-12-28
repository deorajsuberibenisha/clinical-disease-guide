/* Bhutan guidelines: A brief guide to emerging infectious diseases and zoonoses (WHO South-East Asia 2014, on the ministry's site). Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(function () {
const H = ["", "In the guide"];
/* one disease = one topic; the row "Treatment today" is ours */
const dz = (id, pg, t, one, rows, x) => Object.assign({ id, pg, pdf: parseInt(pg, 10) + 9, t, one: [one],
  b: [["tb", "In short", H, rows.filter(r => r[0] !== "+")]].concat(rows.filter(r => r[0] === "+").map(r => ["p", "Treatment today (added)", r[1]])) }, x || {});
const topics = [
{ id: "what", pg: "1–2, 95–97", pdf: 10, t: "What is an emerging disease?",
  one: ["New among people, or old and quickly rising. **3 of 4** new infections come from **animals**."],
  b: [
    ["s", "Words", ["**Emerging**: new, or increasing fast in number or area", "**Re-emerging**: was under control, comes back; example chikungunya in India", "**Zoonosis**: passes from animal to man. About 60% of all human infections, 75% of the new ones", "**Reservoir**: where the germ lives. **Amplifying host**: animal in which it multiplies strongly, such as the pig in Japanese encephalitis"]],
    ["s", "Why now and why here", ["Cities grow into the forest; people and animals live close together; climate; changes of the germ; travel and trade", "Hot spots: the plain of the Ganges and the Mekong basin, both our neighbours"]],
    ["s", "What a country needs", ["Preparation, reporting, laboratory, quick response, honest information", "**Health, animal, farming and forest services work together** (One Health)", "International Health Regulations 2005: duty to detect, report, answer"]]],
  flag: ["The guide is of 2014 and for general readers: no drug names or doses. The parts “Treatment today” are added by us; doses are on the linked pages.", "**COVID-19** is missing; it came five years later: see <a href=\"#/d/covid-19\">COVID-19</a>."] },

dz("ai", "5–8", "Bird flu (avian influenza)", "Fever and cough after contact with **sick or dead poultry**: mask, isolate, sample, **oseltamivir at once**.", [
  ["Germ", "Influenza A of birds: H5N1, H7N9, H5N6, H9N2 and others"],
  ["Source", "Wild birds, ducks, chickens; live bird markets"],
  ["Spread", "Touching, killing, plucking, preparing sick birds; droppings. From man to man very rare"],
  ["Signs", "**H5N1**: sudden fever, cough, sore throat, watery diarrhoea, then severe pneumonia, organ failure. **H7N9**: high fever, cough, breathlessness; mostly older men"],
  ["Deaths", "H5N1 2003–2013: 385 of 649"],
  ["Prevent", "Do not touch, eat, sell or share sick or dead birds; report sudden deaths of poultry to the livestock office; wash hands; cook meat and eggs through; mask and gloves for culling; let manure rot for several weeks before use"],
  ["+", "Oseltamivir within 48 hours if possible, later also when severe; do not wait for the result. Close contacts: preventive course by the expert."]], {
  cmp: [["Bird flu now", "H5N1, H7N9 (2013)", "2025–2026: single human cases in Cambodia, Bangladesh and India, mostly children near sick poultry; WHO: risk for the public low", "Ask about birds in every severe pneumonia", "adds", ["whoai26"]],
    ["Treatment", "Antivirals work when early", "WHO 2024: oseltamivir for severe flu and for bird flu with high risk of severe illness", "See <a href=\"#/bt/stg7\">influenza</a> in the treatment guideline", "same", ["whoflu24"]]],
  rel: [["avian-influenza", "Avian influenza"], ["influenza", "Influenza"]] }),

dz("chik", "9–11", "Chikungunya", "Fever and **severe joint pain**. First seen in Bhutan in **2012**. Same mosquito as dengue.", [
  ["Germ, carrier", "Alphavirus; Aedes mosquitoes, black and white, bite **by day**, most in early morning and late afternoon"],
  ["Incubation", "3–7 days (2–12)"],
  ["Signs", "Sudden high fever, headache, chills, vomiting, severe joint pain, for weeks, months, sometimes years"],
  ["Deaths", "Rare; old people"],
  ["Prevent", "Empty every container with water; long clothes; net for those who sleep by day; the sick person also avoids bites"],
  ["+", "Paracetamol first. **Ibuprofen and the like only when dengue is excluded** or after the fever is gone for 2 days."]], {
  cmp: [["Pain medicine", "Anti-inflammatory drugs", "WHO: paracetamol until dengue is excluded", "Early the two diseases look the same", "diff", ["whochik"]],
    ["Vaccine", "None", "Two were licensed since 2023. The live one (Ixchiq) lost its licence in the United States after serious harm in old people; the other (Vimkunya) is not live, from 12 years", "For travellers in some countries; not in the Bhutan programme", "diff", ["chikvax"]]],
  rel: [["chikungunya", "Chikungunya"]] }),

dz("cchf", "12–14", "Crimean-Congo haemorrhagic fever", "Bleeding with fever in a person who works with **livestock** or had a **tick**: isolate, protect the staff.", [
  ["Germ, carrier", "Nairovirus; Hyalomma tick; cattle, sheep, goats are infected without signs"],
  ["Spread", "Blood and tissue of animals, tick bite, **blood of patients**: staff and surgeons were infected"],
  ["Incubation", "Tick 1–3 days; blood 5–6 days"],
  ["Signs", "Sudden fever, chills, dizziness, muscle pain, belly pain, vomiting, red face and eyes; bleeding from nose, gums, stomach, kidneys"],
  ["Deaths", "10–40%"],
  ["Prevent", "DEET, gloves for work with animals; strict protection in the hospital; exposed staff: temperature every day for **14 days**"],
  ["+", "Support, blood products; ribavirin is used by some experts, proof is weak."]], {
  cmp: [["Vaccine, incubation", "None; 1–6 days", "WHO: up to 9 days after a tick, 13 after blood", "14 days of watching covers both", "same", ["whocchf"]]],
  rel: [["crimean-congo-haemorrhagic-fever", "Crimean-Congo fever"]] }),

dz("deng", "15–17", "Dengue", "**The day the fever falls is the dangerous day.** Paracetamol only, no aspirin.", [
  ["Germ, carrier", "Dengue virus types 1–4; Aedes mosquitoes, bite by day, breed in clean water in containers"],
  ["Incubation", "4–6 days"],
  ["Signs", "High fever, headache, pain behind the eyes, muscle and joint pain, rash"],
  ["Severe", "After 2–7 days fever falls, blood pressure falls, shock; bleeding"],
  ["Deaths", "About 2.5% of the severe cases"],
  ["Prevent", "Empty or cover water containers; temephos where this cannot be done; long clothes, repellent, coils by day"],
  ["+", "Fluid by warning signs, haematocrit and pulse pressure: see <a href=\"#/bt/dengue\">the dengue guideline of Bhutan</a>."]], {
  cmp: [["Incubation; vaccine", "4–6 days; no vaccine", "WHO: 4–10 days. A vaccine (TAK-003) is advised for children of 6–16 years where dengue is very common", "Not in the Bhutan programme", "diff", ["whodeng"]]],
  rel: [["dengue-adult", "Dengue, adult"], ["dengue-child", "Dengue, child"]] }),

dz("ebola", "18–22", "Ebola", "Fever **within 21 days** after a visit to an outbreak area: isolate first, touch second.", [
  ["Germ", "Five kinds: Zaire, Sudan, Bundibugyo, Taï Forest; Reston (Asia; ill pigs and monkeys, people without signs)"],
  ["Source", "Fruit bats; monkeys, antelopes, porcupines found ill or dead"],
  ["Spread", "Blood and body fluids on broken skin, eyes, mouth; dirty things; **funerals**; health staff"],
  ["Incubation", "**2–21 days**"],
  ["Signs", "Sudden fever, great weakness, muscle pain, sore throat; then vomiting, diarrhoea, rash, kidney and liver failure, sometimes bleeding; low white cells and platelets, high liver enzymes"],
  ["Deaths", "Up to 90%"],
  ["Prevent", "Standard precautions with **every** patient; full protection; safe burial; samples only to a prepared laboratory"],
  ["+", "Much fluid and salts, glucose, treat other infections. **Zaire kind only**: antibodies (Inmazeb, Ebanga)."]], {
  cmp: [["Vaccine and medicine", "None", "**Zaire kind**: vaccine Ervebo and two antibodies are licensed. **Bundibugyo kind**: nothing licensed; vaccines and medicines in trials", "Ask which kind is spreading", "diff", ["whoebola", "whobdbv"]],
    ["Outbreak at the time of writing", "–", "WHO, December 2026: large Bundibugyo epidemic in the Democratic Republic of the Congo", "Ask travellers from there; look up the newest WHO report", "adds", ["whobdbv"]],
    ["Sex after recovery", "Virus in semen up to 7 weeks", "It can last **over a year**. WHO: condoms until semen tested negative twice, or 12 months", "The number in the guide is dangerous", "diff", ["whoebolafs"]]],
  rel: [["ebola-vhf", "Ebola and other bleeding fevers"]] }),

dz("hanta", "23–25", "Hantavirus", "Fever, back pain, bleeding and **kidney failure** after dust with **rat droppings**.", [
  ["Source", "Wild rodents; dry summer"],
  ["Spread", "Breathing dust with urine or droppings; from man to man rare"],
  ["Incubation", "2–3 weeks (kidney form)"],
  ["Kidney form (Asia)", "Fever, chills, pain in back and belly, small red spots, bleeding, kidney failure; deaths up to **15%**"],
  ["Lung form (America)", "Fever, cough, then sudden breathlessness; deaths up to **50%**"],
  ["Prevent", "No dry sweeping: wet with bleach first (added); close holes; food and tent safe from rats"],
  ["+", "Support, early dialysis, intensive care; careful with fluid."]], {
  cmp: [["Treatment", "Support only", "Still true; ribavirin early in the kidney form is debated", "First exclude leptospirosis and scrub typhus: they **are** treatable", "adds", ["msdhanta"]]],
  rel: [["hantavirus", "Hantavirus"]] }),

dz("hfmd", "26–28", "Hand, foot and mouth disease", "Mostly mild. **EV71** can reach the brain and heart: jerks, drowsiness, fast pulse mean hospital.", [
  ["Germ", "Coxsackieviruses (A16 mild), enterovirus 71. **Not** the foot-and-mouth disease of cattle"],
  ["Who", "Under 10, most under 5 years"],
  ["Spread", "Saliva, nose, blister fluid, stool; kindergartens"],
  ["Incubation", "3–7 days"],
  ["Signs", "Blisters on hands, feet, in the mouth; drinks too little"],
  ["Severe", "Inflammation of the brain, pneumonia, heart muscle"],
  ["Prevent", "Soap, also after nappies; clean toys and door handles with bleach (guide: 1 tablespoon in 4 cups of water); ill children stay at home"]], {
  cmp: [["How long infectious", "While the fever is high", "Most in the first week; virus in the **stool for weeks**", "Go on washing hands after recovery. See <a href=\"#/bt/hfmd\">the guideline of Bhutan</a>", "diff", ["whohfmd"]],
    ["Vaccine", "Not named", "EV71 vaccines are used in China and some other countries", "Not in Bhutan", "adds", ["whohfmd"]]],
  rel: [["hfmd-child", "Hand, foot and mouth disease"]] }),

dz("je", "29–30", "Japanese encephalitis", "Fever, fits, stiff neck, coma after the **rains**, near rice fields and pigs. A third of the survivors stay damaged.", [
  ["Carrier", "Culex mosquitoes of the rice fields"],
  ["Source", "Herons and egrets; **pigs** multiply the virus. Man is a dead end"],
  ["Incubation", "5–15 days"],
  ["Signs", "Sudden high fever, stiff neck, tremor, convulsions, coma"],
  ["Outcome", "Deaths 25–30%; 30–50% of the survivors with lasting damage"],
  ["Looks like", "Cerebral malaria, meningitis, West Nile, Chandipura virus"],
  ["Prevent", "Vaccine for children in affected areas and long-stay travellers; clothes, repellent; pigs away from the house (added)"],
  ["+", "No drug against the virus: airway, fits, sugar, brain pressure, nursing. **Give ceftriaxone, aciclovir and malaria treatment until excluded.**"]], {
  cmp: [["Vaccine", "For children in endemic areas", "WHO: the same; the live vaccine needs only one dose", "Not in the Bhutan schedule so far", "same", ["whovaxtab"]]],
  rel: [["japanese-encephalitis", "Japanese encephalitis"], ["viral-encephalitis", "Viral encephalitis"]] }),

dz("nipah", "31–32", "Nipah", "Brain inflammation or severe pneumonia, **several people** ill, India or Bangladesh, **raw date palm sap**: isolate.", [
  ["Source", "Fruit bats (flying foxes); pigs in Malaysia"],
  ["Spread", "Raw date palm sap, fruit with bat saliva or urine, sick pigs, **patients** (half of the cases in Bangladesh 2001–2008)"],
  ["Incubation", "4–21 days"],
  ["Signs", "Fever, headache, vomiting, sore throat; then dizzy, drowsy, fits; coma within 24–48 hours; some with severe pneumonia"],
  ["Deaths", "40–75%"],
  ["Prevent", "No raw sap, no fruit with bites; gown, gloves, mask, eye protection; hands"],
  ["+", "Support. No licensed drug; antibodies and remdesivir under study."]], {
  cmp: [["Near Bhutan", "Bangladesh, India", "WHO, December 2026: seven cases with five deaths in Telangana, India", "Ask about travel and about ill relatives", "adds", ["whonipah"]],
    ["Protection of staff", "Standard precautions", "WHO: contact and droplet precautions, airborne for procedures that make spray", "Single room", "adds", ["whonipah"]]],
  rel: [["nipah-virus", "Nipah"]] }),

dz("corona", "33–36", "New coronaviruses: SARS and MERS", "Severe pneumonia and travel to the **Middle East**, or contact with **camels**: think of MERS.", [
  ["SARS", "2002–2003, over 8000 cases in 26 countries; bats, civet cat. None known since 2004. Incubation 2–14 days"],
  ["MERS", "Since 2012; 177 cases, 74 deaths until end of 2013. Incubation 2–10 days"],
  ["MERS source", "Probably camels; **over half of the later cases caught it in a health facility**"],
  ["Signs", "Fever, cough, breathlessness, pneumonia; often diarrhoea; kidney failure"],
  ["Severe in", "Diabetes, lung or kidney disease, weak immunity"],
  ["Prevent", "Isolate, gloves, gown, mask; wash hands; stay away from sick animals; clean, peel or cook food"],
  ["+", "Support, oxygen. No proven drug for MERS."]], {
  cmp: [["Camels", "Likely source", "Proven: raw camel milk, urine, close contact", "Pilgrims: stay away from camels", "adds", ["whomers"]],
    ["MERS in Asia", "Only linked to the Middle East", "WHO, December 2026: three cases in Urumqi, China; the virus resembles one of camels from Kazakhstan", "Look up the newest report", "adds", ["whomers"]]],
  rel: [["covid-19", "COVID-19"]] }),

dz("rabies", "37–39", "Rabies", "**Wash for 15 minutes, vaccinate at once.** After the first sign nobody can be saved.", [
  ["Source", "**Dogs** (94% of human cases); wild animals, bats"],
  ["Spread", "Bite, scratch, saliva on a wound, eye or mouth; transplanted organs"],
  ["Incubation", "Mostly 4–8 weeks, up to years"],
  ["Signs", "Pain or tingling at the bite, fear of water, restlessness, much saliva, fits, death"],
  ["Prevent", "Soap and much water, then the doctor; complete vaccine course; vaccinate over **80%** of the dogs, sterilise, control waste"],
  ["Before exposure", "Vets, dog handlers, vaccinators, children at high risk: 3 doses"],
  ["+", "Follow <a href=\"#/bt/rabies\">the rabies guideline of Bhutan</a> for wound classes, vaccine days, immunoglobulin."]], {
  cmp: [["Vaccine before exposure", "3 doses", "WHO 2018: 2 visits, day 0 and 7", "See the Bhutan guideline", "diff", ["whorabfs"]],
    ["Dogs to be vaccinated", "80%", "WHO: 70% is enough to stop the spread", "Every year again", "same", ["whorabfs"]]],
  flag: ["Page 39: World Rabies Day is **28** September, not 29."],
  rel: [["rabies-adult", "Rabies"]] }),

dz("rvf", "40–42", "Rift Valley fever", "Many **abortions among sheep and cattle**, then ill herders. Africa and Arabia; never seen here.", [
  ["Carrier, source", "Mosquitoes; sheep, cattle, goats; after heavy rain"],
  ["Spread", "Mosquito; blood and tissue at slaughter or birth"],
  ["Incubation", "1 week"],
  ["Signs", "Mostly mild like flu. Few: eye, brain, or bleeding form"],
  ["Deaths", "Under 1% in all; most in the bleeding form"],
  ["Prevent", "No slaughter of sick animals; protection; limits to animal trade"],
  ["+", "Support."]], {
  cmp: [["Incubation", "1 week", "WHO: 2–6 days", "", "same", ["whorvf"]]] }),

dz("hep", "43–47", "Viral hepatitis A to E", "A and E: **water and food**. B, C, D: **blood, sex, birth**. Hepatitis E is dangerous in **pregnancy**.", [
  ["A", "14–28 days. Small children without signs; adults ill; never chronic; vaccine exists"],
  ["B", "45–180 days, average 60–90. Over 90% of healthy adults recover within 6 months; the others go on to cirrhosis or cancer; **vaccine**"],
  ["C", "2 weeks to 6 months. 80% without signs; 75–85% become chronic; blood, needles, dialysis, tattoo"],
  ["D", "Only together with B (added)"],
  ["E", "3–8 weeks. Outbreaks by water, also uncooked meat; children mild; **pregnant women: hospital**"],
  ["Signs", "Yellow eyes, dark urine, pale stool, no appetite, vomiting, fever, tender big liver"],
  ["Cause of", "70–80% of cirrhosis and liver cancer come from B and C"],
  ["Prevent", "Clean water, hands; tested blood, new needles, birth dose of vaccine, condoms"],
  ["+", "C: **tablets for 8–12 weeks cure over 95%**. B: tenofovir when criteria are met; in pregnancy with much virus. A, E: rest, no paracetamol overdose, watch INR and mind."]], {
  cmp: [["Hepatitis C", "“Does not always require treatment”", "WHO: treat **everybody** from 12 years, and children from 3 years", "Test once, send every positive person", "diff", ["whohcv"]],
    ["Chronic after infection with C", "75–85%", "WHO: about 70%", "", "same", ["whohcv"]]],
  flag: ["Page 44 says of hepatitis E only that many pregnant women fall ill. The main point is missing: **up to one in four or five may die** in the last three months."],
  rel: [["hepatitis-adult", "Hepatitis, adult"], ["hepatitis-child", "Hepatitis, child"], ["hepatitis-e", "Hepatitis E"]] }),

dz("anthrax", "51–53", "Anthrax", "Painless sore with a **black centre** after work with a dead animal. **Never open the carcass.**", [
  ["Source", "Cattle, sheep, goats, pigs, horses; spores live in soil for many years"],
  ["Spread", "Skin wound, raw or undercooked meat, breathing spores. **Not** from man to man"],
  ["Incubation", "Skin 1–7 days; gut 12 hours–5 days; lung 1–5 days"],
  ["Skin (95%)", "Red spot, swelling, blister, black scar, fever; deaths 20% without treatment"],
  ["Gut", "Vomiting, fever, diarrhoea"],
  ["Lung", "Fever, cough, breathlessness; deaths 75–100%"],
  ["Animals", "Sudden death, blood from nose, mouth, ear, anus"],
  ["Prevent", "Bury deep or burn; stop moving of livestock; vaccinate herds; no bone meal"],
  ["+", "Skin: doxycycline or ciprofloxacin. Severe: several drugs into the vein, antitoxin. See <a href=\"#/bt/zoon\">the zoonosis guideline</a>."]], {
  cmp: [["Treatment", "Antibiotics, no names", "CDC 2023: doxycycline, ciprofloxacin or similar; for severe illness a combination that reaches the brain", "Start before the culture comes back", "adds", ["cdcanth"]]],
  rel: [["anthrax", "Anthrax"]] }),

dz("botul", "54–56", "Botulism", "Drooping lids, double vision, dry throat, weakness going **downwards**, clear mind, no fever: **antitoxin**, watch the breathing.", [
  ["Germ", "Clostridium botulinum; poison types A, B, E, F make people ill"],
  ["Source", "Home preserves without enough heat: vegetables, **bamboo shoots**, fish, garlic in oil; honey for babies"],
  ["Forms", "Food; wound; babies under 1 year"],
  ["Incubation", "4 hours–4 days"],
  ["Signs", "Vomiting, constipation, then eyelids, sight, swallowing, speech, muscles, breathing"],
  ["Prevent", "Pressure cooker for preserves, clean food, **no honey under 1 year** (added)"],
  ["+", "Antitoxin as early as possible: stops, does not reverse. Ventilation for weeks. Antibiotics only for wounds and other infections; **no gentamicin** (makes weakness worse)."]], {
  cmp: [["Antitoxin", "As soon as possible", "WHO: the same", "Several people from one meal: public health emergency, keep the food", "same", ["whobot"]]],
  rel: [["botulism", "Botulism"]] }),

dz("bruc", "57–59", "Brucellosis", "Fever for weeks, sweat, **back and joint pain**, raw milk or cattle work.", [
  ["Source", "Cattle and buffalo (abortus), goats and sheep (melitensis, the worst), pigs, dogs"],
  ["Spread", "**Raw milk, soft cheese**; birth and placenta; needle with animal vaccine. From man to man rare"],
  ["Incubation", "1 week to several months"],
  ["Signs", "Slow start, fever, chills, sweat, headache, back pain, tired, thin; any organ"],
  ["Prevent", "Boil milk; gloves at animal births; bury waste; test and vaccinate herds"],
  ["+", "Two drugs for **at least 6 weeks**: doxycycline with gentamicin (first week) or rifampicin; see <a href=\"#/bt/zoon\">the zoonosis guideline</a>."]], {
  cmp: [["Treatment", "Long antibiotic course", "WHO 2006: doxycycline 6 weeks with streptomycin 2–3 weeks or rifampicin 6 weeks", "First exclude tuberculosis: rifampicin alone breeds resistance", "adds", ["whobru06"]]],
  flag: ["B. suis is printed “B. uis”."],
  rel: [["brucellosis", "Brucellosis"]] }),

dz("lepto", "60–62", "Leptospirosis", "Fever, calf pain, **red eyes without pus**, after flood or rice field; then jaundice and no urine. **Treat on suspicion.**", [
  ["Source", "**Rats**, 160 kinds of mammals; urine in water and mud"],
  ["Spread", "Through small wounds, eyes, mouth; from man to man rare"],
  ["Who", "Rice and cane farmers, sewer workers, vets, butchers, swimmers; **after floods**"],
  ["Incubation", "7–10 days"],
  ["Signs", "Like flu, headache, muscle pain, red eyes; severe: jaundice, kidney failure, pneumonia"],
  ["Deaths", "Under 5% to 70%"],
  ["Prevent", "Boots, cover wounds, no bathing in dirty water, rats and waste away, vaccinate dogs; preventive antibiotic in floods by the doctor"],
  ["+", "Doxycycline by mouth when mild; ceftriaxone or penicillin into the vein when severe. See <a href=\"#/bt/zoon\">zoonosis guideline</a>."]], {
  cmp: [["Treatment", "Early antibiotic", "MSF, WHO: the same; doxycycline also covers scrub typhus", "Good choice when you cannot tell the two apart", "same", ["msflepto"]]],
  rel: [["leptospirosis", "Leptospirosis"]] }),

dz("list", "63–65", "Listeriosis", "Pregnant woman with fever like flu: think of Listeria. **It grows in the fridge.**", [
  ["Source", "Soil, silage, animals; raw milk, soft cheese, cold meat, smoked fish"],
  ["Who", "**Pregnant women (20 times the risk)**, newborns, old people, weak immunity"],
  ["Incubation", "Few days to 3 weeks"],
  ["Signs", "Pregnancy: mild flu, then loss of the child. Old and weak: blood poisoning, meningitis. Healthy: diarrhoea with fever"],
  ["Deaths", "About 30% (not pregnant)"],
  ["Prevent", "Cook well, boil milk, eat cooked food soon; in pregnancy no soft cheese of raw milk, no smoked fish, no aborted lambs"],
  ["+", "Ampicillin, with gentamicin when severe. **Ceftriaxone does not work.**"]], {
  cmp: [["Incubation", "Up to 3 weeks", "WHO: in pregnancy up to 70 days", "Ask for food of the last two months", "diff", ["wholist"]]],
  flag: ["The first web link on page 65 leads to leptospirosis."],
  rel: [["listeriosis", "Listeriosis"]] }),

dz("melio", "66–68", "Melioidosis", "**Diabetes** and pneumonia, blood poisoning or abscesses in the rainy season, no better with ceftriaxone.", [
  ["Germ", "Burkholderia pseudomallei in wet soil and muddy water"],
  ["Who", "Over 70% have diabetes, thalassaemia, kidney or lung disease, cancer, alcohol, steroids"],
  ["Incubation", "1 day to years"],
  ["Signs", "Pneumonia (most common), abscess in many organs, salivary gland in children, skin sore; septic shock kills within 48 hours"],
  ["Deaths", "40–75% even when treated"],
  ["Prevent", "Boots, gloves, clean wounds, chlorine in water, boiled milk; do not sniff at culture plates"],
  ["+", "**Ceftazidime or meropenem** at least 10–14 days, then cotrimoxazole for 3 months or longer."]], {
  cmp: [["Treatment", "Long, uncertain", "Two clear phases; with them deaths fall to 10–40%", "Tell the laboratory of your suspicion: it is often reported as “Pseudomonas”", "adds", ["cdcmelio"]]],
  rel: [["melioidosis", "Melioidosis"]] }),

dz("plague", "69–72", "Plague", "Many **dead rats**, then a very painful lump in the groin, or pneumonia with bloody sputum. **Antibiotic within the first day.**", [
  ["Germ, carrier", "Yersinia pestis; rat flea; rodents, marmots, cats"],
  ["Nearest places", "India, Myanmar, Indonesia"],
  ["Lump form", "2–6 days; fever, swollen painful glands; deaths 50–75% untreated, 10–15% treated"],
  ["Blood form", "Shock, bleeding, no rash; 40% die even treated"],
  ["Lung form", "1–4 days; bright red sputum; **from man to man**; fatal unless treated within 18–24 hours"],
  ["Prevent", "Rats **and** fleas; do not touch dead rodents; preventive antibiotic for contacts"],
  ["+", "Gentamicin, or ciprofloxacin or levofloxacin, or doxycycline, 10–14 days. Lung form: droplet isolation; contacts 7 days doxycycline."]], {
  cmp: [["Vaccine", "Partial protection for high-risk groups (page 71), useless in outbreaks (page 72)", "WHO: only for laboratory staff and others with constant risk", "Do not lose time with it", "same", ["whoplague"]],
    ["Deaths, lump form", "50–75% untreated", "WHO: 30–60%", "", "same", ["whoplague"]]],
  rel: [["plague", "Plague"]] }),

dz("salmo", "73–75", "Salmonella diarrhoea", "**Fluid, not antibiotics**, unless very young, old, weak or with blood poisoning.", [
  ["Source", "**Poultry, eggs**, meat, milk, vegetables with manure"],
  ["Incubation", "6–36 hours, up to 72"],
  ["Signs", "Diarrhoea, vomiting, some fever, 5–7 days; later joint, eye and urine pain in few"],
  ["Prevent", "Eggs and chicken cooked through; hands; rats and wild birds away from farms; no antibiotics for growth of animals"],
  ["+", "ORS, zinc for children. Severe: ceftriaxone or azithromycin by culture."]], {
  cmp: [["Antibiotics", "Rarely", "WHO: the same; they can make the carrier state longer", "Not typhoid: that always needs treatment", "same", ["whosalm"]]],
  rel: [["nontyphoidal-salmonella", "Salmonella"], ["enteric-adult", "Typhoid"]] }),

dz("scrub", "76–78", "Scrub typhus", "Fever over 5 days in Bhutan: **look for the black scab** in groin, armpit, under the breast. **Doxycycline today.**", [
  ["Germ, carrier", "Orientia tsutsugamushi; larva of a mite, 0.2–0.4 mm"],
  ["Where", "From Japan to Pakistan and Australia, **Bhutan included**; bush, field, but also sandy and mountain land"],
  ["Incubation", "5–20 days, mostly 10–12"],
  ["Signs", "Bite without pain; scab; shaking chills, bad headache, red eyes, swollen glands, spots on the trunk"],
  ["Severe", "Pneumonia, heart muscle; (added) brain, kidney, shock"],
  ["Deaths", "1–60% without treatment"],
  ["Prevent", "Long clothes, socks, repellent; do not sit on bare grass; clear bushes, rats away"],
  ["+", "**Doxycycline**, also for children; azithromycin in pregnancy. No fever after 48 hours supports the diagnosis."]], {
  cmp: [["Treatment", "“Treatable with antibiotics”", "Doxycycline or azithromycin; in severe illness both together were better (INTREST trial 2023)", "See <a href=\"#/bt/stg7\">the treatment guideline</a>", "adds", ["intrest"]]],
  rel: [["scrub-adult", "Scrub typhus, adult"], ["scrub-child", "Scrub typhus, child"]] }),

dz("tula", "79–81", "Tularaemia (rabbit fever)", "Sore, swollen painful glands, fever after skinning a **rabbit** or a tick bite. Rare in Asia.", [
  ["Source", "Rabbits, hares, rodents; ticks, deerfly; water with carcasses"],
  ["Spread", "10–50 germs are enough. **Not** from man to man"],
  ["Incubation", "3–5 days (1–14)"],
  ["Forms", "Sore with glands (most common), glands, typhoid-like, eye, throat, lung"],
  ["Prevent", "Gloves, cook wild meat, ticks; no vaccine"],
  ["+", "Gentamicin; mild: ciprofloxacin or doxycycline. **Warn the laboratory**: dangerous for its staff."]], {
  cmp: [["Treatment", "Antibiotic by injection", "Injection for severe illness; tablets do for mild", "", "adds", ["cdctula"]]],
  rel: [["tularaemia", "Tularaemia"]] }),

dz("taenia", "85–87", "Tapeworm and cysts in the brain", "First **fit in an adult**: think of pork tapeworm larvae. Also in people who never eat pork.", [
  ["Worms", "Beef (T. saginata), pork (T. solium). **Only the pork worm** gives cysts in man"],
  ["Tapeworm in the gut", "From raw or half-cooked meat; 6–8 weeks; pieces in the stool, few complaints"],
  ["Cysts", "From **eggs in human stool**: dirty vegetables, hands, the own worm or that of a relative; years without signs"],
  ["Signs of cysts", "Fits, headache, learning problems; eye"],
  ["Prevent", "Latrines, hands, meat inspection, cook through, pigs penned; treat pigs and people in the village"],
  ["+", "Gut: praziquantel or niclosamide. Brain: **first control fits, scan, steroid**, then albendazole with or without praziquantel by the specialist."]], {
  cmp: [["Praziquantel for the gut", "Yes", "WHO: yes, but it can cause fits when there are hidden brain cysts", "Fits or bad headaches: niclosamide, scan first", "adds", ["whotaen"]]],
  rel: [["taeniasis", "Tapeworm"], ["neurocysticercosis", "Neurocysticercosis"]] }),

dz("toxo", "88–90", "Toxoplasmosis", "Harmless for most. Dangerous **in pregnancy when it is the first infection**, and in AIDS.", [
  ["Source", "Cats (stool), undercooked meat, dirty vegetables and water"],
  ["Incubation", "5–23 days"],
  ["Signs", "None, or fever, swollen glands of the neck, muscle pain; rarely lung, brain, eye"],
  ["Unborn child", "Eye, water on the brain, small head, death; signs may come years later"],
  ["Prevent", "Cook meat; gloves in the garden; wash vegetables; in pregnancy somebody else cleans the cat box, **every day**"],
  ["+", "Healthy: none. AIDS, eye, newborn: pyrimethamine with sulfadiazine, or **cotrimoxazole**. Pregnancy: spiramycin or the above, by the specialist."]], {
  cmp: [["When is the unborn child in danger?", "“Complications are high in the last three months, lower early”", "The **passing** to the child is most frequent late (over 60%); the **damage** is worst when it happens early", "Early infection: specialist, ultrasound", "diff", ["cdctoxo"]]],
  flag: ["Page 90 mixes up how often the infection passes on and how bad it is."],
  rel: [["toxoplasmosis", "Toxoplasmosis"]] }),

dz("trich", "91–93", "Trichinellosis", "**Swollen eyelids, muscle pain, fever**, high eosinophils after wild boar or raw pork. Reported from **Bhutan**.", [
  ["Source", "Wild boar, pig, bear, horse: larvae in the muscle"],
  ["Incubation", "1–2 weeks"],
  ["First", "Diarrhoea, belly pain, vomiting"],
  ["Then", "From one week: swollen eyelids and face, red eyes, muscle pain, itching"],
  ["Severe", "Heart, lung, brain"],
  ["Proof", "Raw meat eaten; antibodies, muscle biopsy"],
  ["Prevent", "Cook until the juice is clear; pork under 15 cm thick: 20 days at **−15 °C**; no game waste for pigs"],
  ["+", "Albendazole early, with prednisolone when severe. All who ate the meat: examine."]], {
  cmp: [["Freezing, smoking, drying", "20 days at −15 °C", "Safe for pork only: some kinds in **game** survive frost. Drying and smoking do not kill surely", "Dried or smoked boar meat: cook it", "adds", ["cdctrich"]],
    ["Late treatment", "None once in the muscle", "Albendazole is given late too, with less effect", "Ask the specialist", "diff", ["cdctrich"]]],
  rel: [["trichinellosis", "Trichinellosis"]] }),

{ id: "vector", pg: "98–99", pdf: 107, t: "Mosquitoes, ticks and mites: practical tips",
  one: ["Cover the skin, sleep under a net, **empty every water container once a week**."],
  b: [
    ["s", "Yourself", ["Long clothes; some mosquitoes bite **by day**", "Repellent on skin or clothes, as on the label", "Treated nets also for babies, the ill, night workers who sleep by day", "Screens, coils, household spray"]],
    ["tb", "House and village", ["Kind", "Examples"], [
      ["For ever", "Piped water, so that nobody stores water"],
      ["Again and again", "Empty and **scrub** tanks, vases, coolers; clean gutters; keep tyres dry; remove plants that hold water"],
      ["Behaviour", "Screens, nets"],
      ["Other", "Tight lids, waste collection, clean streets"]]],
    ["s", "Chemicals", ["Against larvae, against adults, on walls, as fog", "Every one is poisonous: gloves, mask, trained people, WHO rules"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/emid.pdf", 9);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
const T = (head, rows) => `<div class="tw"><table class="t"><thead><tr>${head.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
CDG_BT.chapter({ g: "emid", title: "Emerging infections and zoonoses: 26 diseases", pdf: PDF, topics,
subtitle: "WHO guide for South-East Asia, used in Bhutan; brought up to date",
updated: "28 December 2026", review: "June 2027", evidenceTo: "December 2026",
related: ["fever-approach", "fever-returned-traveller", "travel-medicine", "viral-encephalitis"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Written by the World Health Organization in 2014 and offered by the ministry of Bhutan. It names no drugs. Everything headed “added” or “today” comes from us; doses stand on the linked pages.</p>
<div class="glance">
<div><h4>Four questions</h4><p>Where were you? Which animal? What did you eat? Who else is ill?</p></div>
<div><h4>Isolate at once</h4><p>Ebola, Crimean-Congo, Nipah, MERS, bird flu, lung plague.</p></div>
<div><h4>Treat today</h4><p>Scrub typhus, leptospirosis, malaria, plague, anthrax, bird flu.</p></div>
<div><h4>Wash and vaccinate</h4><p>Every dog bite.</p></div>
<div><h4>Report</h4><p>Several alike, dead animals, unusual death.</p></div>
<div><h4>Boil and cook</h4><p>Milk, meat, eggs, water.</p></div>
</div>
${chart("Fever: which question opens which door?", [s("Fever. Danger signs? ABC first"), a, d("What happened in the last 3 weeks?"), b([["Contact with a bleeding or dying person, outbreak area", e("Isolate, full protection, call the Public Health Laboratory: Ebola, Crimean-Congo, Nipah")], ["Sick or dead birds", e("Mask, isolate, oseltamivir: bird flu")], ["Field, bush, flood", s("Scab? Scrub typhus. Red eyes, calf pain? Leptospirosis. Doxycycline covers both")], ["South of Bhutan, mosquitoes", s("Malaria test at once; dengue, chikungunya, Japanese encephalitis")], ["Cattle, raw milk, dead animal", s("Brucellosis, anthrax")], ["Raw pork, wild boar", s("Trichinellosis, tapeworm")], ["Bite of a dog", e("Rabies: wash, vaccine")]])])}` },
top("what", "", `<h4>Incubation: can it be this disease?</h4>${T(["Days", "Disease (numbers of the guide)"], [
  ["Hours to 4", "Botulism, salmonella, gut anthrax"],
  ["1 to 7", "Skin anthrax, plague, tularaemia, Crimean-Congo, chikungunya, dengue, hand-foot-mouth, MERS to 10"],
  ["7 to 21", "Leptospirosis, scrub typhus, Japanese encephalitis, Nipah, Ebola, hantavirus, trichinellosis, toxoplasmosis, listeriosis"],
  ["Weeks to months", "Rabies, brucellosis, hepatitis, tapeworm; melioidosis and brain cysts even years"]])}
<h4>From person to person?</h4>${T(["Easily or dangerously", "Rarely", "Not"], [["Ebola, Crimean-Congo, Nipah, MERS, SARS, lung plague, hand-foot-mouth, hepatitis", "Bird flu, hantavirus, brucellosis, leptospirosis, melioidosis", "Anthrax, botulism, tularaemia, Japanese encephalitis, scrub typhus, trichinellosis"]])}`),
top("ai", chart("Cough and fever after contact with poultry", [s("Mask on the patient, single room; staff: mask (N95), gown, gloves, eyes"), a, s("Throat and nose sample to the Public Health Laboratory; phone"), a, s("Oseltamivir now, without waiting"), a, d("Breathless or oxygen low?"), b([["Yes", e("Oxygen, antibiotic for pneumonia, refer to intensive care")], ["No", s("Observe, daily contact")]]), a, s("List of contacts for 10 days; tell the livestock office")]), base(["oseltamivir", "oseltamivir"])),
top("chik"),
top("cchf", chart("Suspected bleeding fever", [e("Stop. One room, one nurse, door closed"), a, s("Gloves double, gown, mask, eye protection; list of everybody who enters"), a, s("Phone: chief medical officer, Public Health Laboratory. No routine blood samples before advice"), a, s("Malaria rapid test, fluid, paracetamol, ceftriaxone when sepsis is possible"), a, d("Result"), b([["Positive", e("Stay isolated, expert team, contacts 21 days (Crimean-Congo 14)")], ["Negative, taken 3 days after the start or later", ok("End isolation with the expert")]])]), base(["ribavirin", "ribavirin"])),
top("deng", "", drugs(["paracetamol", "paracetamol"])),
top("ebola"),
top("hanta"),
top("hfmd"),
top("je", "", drugs(["ceftriaxone", "ceftriaxone"], ["aciclovir", "aciclovir"], ["artesunate", "artesunate"], ["mannitol", "mannitol"])),
top("nipah", "", base(["remdesivir", "remdesivir"])),
top("corona"),
top("rabies", "", drugs(["rabies_vaccine", "rabies vaccine"], ["erig", "rabies immunoglobulin"])),
top("rvf"),
top("hep", "", drugs(["hepb_vaccine", "hepatitis B vaccine"]) + base(["sofosbuvir", "sofosbuvir"])),
top("anthrax", chart("A cow died suddenly, blood from the nose", [e("Do not open, do not skin, do not eat"), a, s("Livestock office; bury deep or burn"), a, d("Who touched or ate it?"), b([["Sore with a black centre", s("Doxycycline or ciprofloxacin, do not cut the sore")], ["Fever, vomiting, breathless", e("Hospital: several antibiotics into the vein")], ["Well", s("Ask daily for a week; preventive antibiotic by the district")]])]), drugs(["doxycycline", "doxycycline"], ["ciprofloxacin", "ciprofloxacin"])),
top("botul", chart("Weakness from above downwards", [d("Double vision, drooping lids, dry mouth, clear mind, no fever?"), a, s("Count breaths, swallow test, measure breathing volume every few hours"), a, b([["Several ate the same", e("Call public health, keep the food")], ["Baby under 1 year, honey, constipation", s("Baby form: other antitoxin (human)")], ["Wound, injections", s("Clean the wound, antibiotic after antitoxin")]]), a, e("Antitoxin without waiting for the test; intubate early")])),
top("bruc", "", drugs(["doxycycline", "doxycycline"], ["rifampicin", "rifampicin"], ["gentamicin", "gentamicin"])),
top("lepto", "", drugs(["doxycycline", "doxycycline"], ["benzylpenicillin", "benzylpenicillin"], ["ceftriaxone", "ceftriaxone"])),
top("list", "", drugs(["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"])),
top("melio", "", base(["ceftazidime", "ceftazidime"], ["meropenem", "meropenem"]) + drugs(["cotrimoxazole", "cotrimoxazole"])),
top("plague", "", drugs(["gentamicin", "gentamicin"], ["levofloxacin", "levofloxacin"], ["doxycycline", "doxycycline"])),
top("salmo", "", drugs(["ors", "ORS"], ["zinc", "zinc"], ["azithromycin", "azithromycin"])),
top("scrub", "", drugs(["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"])),
top("tula"),
top("taenia", "", drugs(["niclosamide", "niclosamide"], ["albendazole", "albendazole"], ["dexamethasone", "dexamethasone"]) + base(["praziquantel", "praziquantel"])),
top("toxo", "", drugs(["cotrimoxazole", "cotrimoxazole"]) + base(["pyrimethamine", "pyrimethamine"])),
top("trich", "", drugs(["albendazole", "albendazole"], ["prednisolone", "prednisolone"])),
top("vector"),
{ id: "compare", title: "The guide of 2014 compared with today", html: `<p>Most facts still stand. The large changes: medicines for hepatitis C, vaccine and antibodies for Ebola of the Zaire kind, new vaccines, and COVID-19. Reports of outbreaks change every week; ours are of December 2026.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What share of new infections comes from animals?", "About 75%; of all human infections about 60%.")}
${qa("Student", "Which of the 26 were reported from Bhutan in the guide?", "Dengue, chikungunya (2012), scrub typhus, trichinellosis are named with Bhutan.")}
${qa("Student", "Which mosquito bites by day?", "Aedes: dengue, chikungunya. Culex of the rice fields brings Japanese encephalitis, in the evening and at night.")}
${qa("Student", "Can man get foot-and-mouth disease of cattle by hand, foot and mouth disease?", "No, two different viruses.")}
${qa("Student", "Why do vegetarians get cysts in the brain?", "The cysts come from worm eggs in human stool on food or hands, not from pork.")}
${qa("Intern", "Fever 7 days, headache, nothing found. What did you forget?", "Undress the patient and look for the scab: groin, armpit, under the breast, scalp. Then doxycycline.")}
${qa("Intern", "Fever, jaundice, little urine after a flood. Hepatitis?", "Think of leptospirosis: muscle pain, red eyes, creatinine up, enzymes only a little up. Treat at once.")}
${qa("Intern", "Joint pain and fever, dengue season. Ibuprofen?", "Not before dengue is excluded. Paracetamol.")}
${qa("Intern", "Which antibiotic fails in Listeria meningitis?", "Ceftriaxone. Add ampicillin over 50 years, in pregnancy, in newborns and weak immunity.")}
${qa("Doctor", "Does the Ebola vaccine protect against every Ebola?", "It is made for the Zaire kind. For the Bundibugyo kind, which spread in 2026, vaccines were still in trials.")}
${qa("Doctor", "A man recovered from Ebola 3 months ago. Safe sex advice?", "Condoms until two negative semen tests or 12 months; the 7 weeks of the guide are too short.")}
${qa("Doctor", "Positive hepatitis C antibody. Next step?", "RNA test; when positive, tablets for 8–12 weeks for everybody, cirrhosis check, hepatitis B test before.")}
${qa("Doctor", "Pneumonia in a farmer with diabetes, worse after 3 days of ceftriaxone.", "Melioidosis possible: cultures from all sites, tell the laboratory, ceftazidime or meropenem. Tuberculosis test as well.")}
${qa("Case", "Six people from one village: fever, swollen eyelids, muscle pain. Two weeks ago a feast with wild boar.", O(["Trichinellosis: blood count (eosinophils), CK, ECG", "Albendazole; prednisolone when severe", "Find all who ate; keep the rest of the meat for testing", "Report; tell people to cook game, dried meat too"]))}
${qa("Case", "Trader back from Kolkata for 9 days: fever, vomiting, confused; the brother who nursed a sick uncle there is dead.", O(["Nipah possible: single room, full protection before anything else", "Malaria test, sugar, airway, fits", "Ceftriaxone, aciclovir, malaria treatment until excluded", "Public Health Laboratory by phone; list of contacts, 21 days", "No spinal tap before the expert has agreed"]))}
${qa("Case", "Woman, 34 weeks pregnant, jaundice for 4 days, sleepy today.", O(["Hepatitis E with liver failure until proven otherwise; also HELLP, fatty liver of pregnancy", "INR, glucose, platelets, blood pressure", "Refer now to a hospital with intensive care and caesarean", "Lactulose, glucose, no sedatives"]))}
${qa("Case", "Child of 4 with hand, foot and mouth disease starts from sleep with jerks and has a pulse of 170.", O(["EV71 with brain and heart signs: emergency", "Oxygen, careful fluid, intensive care, telephone the referral hospital", "Report; look at brothers and sisters and the kindergarten"]))}` },
refs("emid", ["whoai26", "whoflu24", "whochik", "chikvax", "whocchf", "whodeng", "whoebola", "whobdbv", "whoebolafs", "msdhanta", "whohfmd", "whovaxtab", "whonipah", "whomers", "whorabfs", "whorvf", "whohcv", "cdcanth", "whobot", "whobru06", "msflepto", "wholist", "cdcmelio", "whoplague", "whosalm", "intrest", "cdctula", "whotaen", "cdctoxo", "cdctrich"])
]});
})();
