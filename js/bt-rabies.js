/* Bhutan guidelines: National Guidelines for Management of Rabies and Anti-Rabies Prophylaxis, 3rd edition 2023, revised 2024. Our own summary; pages are the printed page numbers (PDF page = printed + 12) */
(function () {
const topics = [
{ id: "risk", pg: "9–11", pdf: 21, t: "Is it a risk? The three categories",
  one: ["Look at **what touched what**. Broken skin or wet surface (mouth, eye) with saliva is **category III**. Start at once; decide about stopping later."],
  b: [
    ["tb", "The categories", ["Category", "What happened", "Give"], [
      ["I: none", "Lick on whole skin; touching, feeding, petting or bathing the animal; touching its utensils; milk or milk products", "Nothing, **if the story is reliable**"],
      ["II: minor", "Nibble on bare skin; small scratch or graze **without bleeding**; raw meat of a rabid animal eaten; its meat or carcass handled", "Wound care + vaccine"],
      ["III: severe", "One or more bites or scratches **through the skin**; lick on broken skin; saliva in the mouth, nose or eyes. All wild animal bites", "Wound care + vaccine + **immunoglobulin (RIG)**"]]],
    ["s", "Ask six things", ["Is there rabies in this area? The whole country counts as at risk; the south is highest", "What kind of contact, and how bad?", "Which animal, and was it ill or strange?", "Dog or cat: is it vaccinated?", "Dog or cat: can someone watch it for 10 days?", "Was the animal tested?"]],
    ["s", "How sure is the exposure? (Annexure 1)", ["**Possible:** close contact with an animal that can carry rabies, in or from a rabies area", "**Probable:** the animal had signs of rabies at the time, or within 10 days after", "**Confirmed:** the laboratory found rabies in the animal"]],
    ["s", "No vaccine needed", ["**Rat or other rodent bite:** no spread to people has been recorded", "Category I with a reliable story. If you cannot trust the story, treat as category II"]],
    ["s", "Watching the dog or cat for 10 days", ["**Start treatment on day 0. Do not wait for the 10 days**", "Animal ill or dead: finish the full course", "Animal healthy after 10 days: stop, or count the doses given as protection before exposure", "Only for dogs and cats"]]],
  cmp: [
    ["Raw meat or milk of a rabid animal", "Raw meat eaten: category II, give vaccine. Milk: category I", "WHO: strongly discouraged, but **vaccine is not indicated** after eating meat or milk", "In Bhutan follow the national table and vaccinate for raw meat. Milk alone: reassure", "diff", ["whorab18"]],
    ["Bats", "Bat bite, scratch or saliva on a wet surface comes first when RIG is short", "WHO: **any direct contact** with a bat is category III", "Bat marks can be too small to see. Treat contact as category III", "adds", ["whorab18"]],
    ["Rodents", "No vaccine", "WHO: no human case after a rodent bite has been reported", "Clean the wound, think of tetanus", "same", ["whorab18"]],
    ["10-day watch", "Dog or cat healthy: stop", "The same, also for ferrets; or if the animal is tested and free of rabies", "Name one person who will look at the animal and call you", "same", ["whorab18"]]],
  flag: ["The original is not consistent on food: page 2 says vaccine is generally not indicated after raw milk, and the table on page 11 lists raw meat as category II."],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "wound", pg: "11–12", pdf: 23, t: "The wound: 15 minutes that save a life",
  one: ["**Wash every bite and scratch for 15 minutes with soap and plenty of water.** Do it even if the patient comes late and the wound has not healed."],
  b: [
    ["do", "Steps", ["Wash and flush for about 15 minutes with soap or detergent. No soap: running water for 15 minutes.", "Then povidone-iodine or spirit.", "**Do not stitch.** If you must, put RIG in first and wait a few hours, so that it can spread.", "Tetanus protection if due.", "Antibiotic if indicated."]],
    ["red", "Never on the wound", ["Herbs, butter, salt or any home remedy"]]],
  cmp: [["Stitching", "Avoid; if needed, after RIG and a few hours later", "WHO: the same, and if you must stitch, keep the stitches **loose**", "A face wound: RIG first, a few loose stitches later", "same", ["whorab18"]]],
  rel: [["ssti-adult", "Skin and soft tissue infection"], ["tetanus-adult", "Tetanus"]] },

{ id: "vaccine", pg: "12–13", pdf: 24, t: "The vaccine: days 0, 3 and 7",
  one: ["**0.1 mL into the skin at 2 sites on days 0, 3 and 7.** The same for a baby and for an adult, whatever the weight. Three visits and it is finished."],
  b: [
    ["tb", "Two ways", ["Route", "Each injection", "Sites at each visit", "Days"], [
      ["**Into the skin (ID): use this**", "0.1 mL", "2", "0, 3, 7"],
      ["Into the muscle (IM), only if ID is impossible", "A whole vial (0.5 mL PVRV)", "1", "0, 3, 7 and one on 14, 21 or 28"]]],
    ["s", "Where", ["2 years and older: deltoid, both arms", "Under 2 years: front outer side of the thigh", "The skin above the shoulder blade is a third choice for ID", "**Never the buttock:** the protection may be weaker"]],
    ["s", "Late, missed or changed", ["A dose is late: **go on, do not start again**", "Another brand, or a change between ID and IM, is allowed if you cannot avoid it", "Day 0 is the day of the first dose"]],
    ["s", "Who can have it", ["Everyone after an exposure: babies, pregnant women, people with HIV", "Bad reaction to one vaccine before: use another product", "Watch for 15 to 20 minutes after each injection", "No routine boosters for the general public"]],
    ["s", "Store and mix", ["Keep at 2 to 8 °C, out of sunlight", "Use only the maker’s diluent", "After mixing: use at once, or within 6 to 8 hours if kept at 2 to 8 °C", "ID use is allowed even if the leaflet says IM only"]],
    ["s", "Weak immune system", ["Full course, ID or IM", "**RIG for category II as well as III, even if vaccinated before**", "Take extra care with the washing"]]],
  cmp: [
    ["Main schedule", "ID 2-2-2 on days 0, 3, 7", "WHO recommends the same one-week course", "Three visits. Give all dates on day 0", "same", ["whorab18"]],
    ["IM choice", "Days 0, 3, 7 and 14, 21 or 28", "WHO: the same; or 2 injections on day 0, then 1 each on days 7 and 21", "Use the Bhutan course", "same", ["whorab18"]],
    ["Late start", "Wash even if late. No time limit is written for the vaccine", "WHO: vaccinate for category III even **months or years** later; risk falls over 12 months", "Never send anyone away for being late", "adds", ["whorab18"]],
    ["Weak immune system", "Full course + RIG", "WHO: days 0, 7 and 21 to 28, or test the antibodies at 2 to 4 weeks. United States: **5** IM doses, days 0, 3, 7, 14, 28", "Give days 0, 3, 7, and ask a specialist about another dose between days 21 and 28", "adds", ["whorab18", "cdcrab"]]],
  flag: ["Page 13 also says that a delay of “up to 7 days from the first dose” is allowed. That limit belongs to RIG (page 14). A late vaccine dose is simply given, and the course goes on.",
    "The IM dose is written as 0.5 mL in the table and as “an entire vial, 0.5 or 1 mL” in the text. Bhutan’s vaccine comes in 0.5 mL vials, so both mean one vial."],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "technique", pg: "23–24", pdf: 35, t: "How to inject into the skin",
  one: ["A good injection feels tight and leaves a pale **bleb**. No bleb means too deep: give 0.1 mL again beside it."],
  b: [
    ["s", "You need", ["Vaccine vial and its diluent; a 2 mL syringe to mix", "A 1 mL syringe, best an insulin syringe with a fixed fine needle (28 gauge or finer)", "70% alcohol swabs"]],
    ["do", "Steps", ["Explain. Seat the patient, uncover both upper arms.", "Mix with the maker’s diluent. **Roll the vial, do not shake.**", "Draw 0.2 mL. Push out all air: dead space steals the dose.", "Clean and stretch the skin, about an inch above the lower end of the deltoid.", "Needle almost flat, opening upwards, just the tip in.", "Inject 0.1 mL slowly. You should feel resistance and see a bleb.", "The other 0.1 mL goes into the other arm.", "Do not rub. Put the syringe in the sharps box."]],
    ["tb", "How many units? Read the syringe", ["Syringe", "0.1 mL (one site)", "0.2 mL (both sites)"], [["100 units per mL (U-100)", "**10 units**", "20 units"], ["40 units per mL (U-40)", "**4 units**", "8 units"]]],
    ["s", "Difficult skin", ["Old thin skin and crying babies are harder. Take a helper and take time"]]],
  flag: ["**Danger in the original:** the step says “inject 4 units (0.1 mL)”. That is right only for a U-40 syringe. On a U-100 syringe 4 units is 0.04 mL, less than half the dose. Use 10 units."],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "rig", pg: "14–15, 24–26", pdf: 26, t: "Immunoglobulin (RIG): into the wound",
  one: ["**Category III, never vaccinated: horse RIG up to 40 IU/kg, once, into and around every wound**, with the first vaccine dose. Not after day 7."],
  b: [
    ["tb", "Dose", ["Product", "Most you may give", "Note"], [["Horse (ERIG): used in Bhutan", "40 IU/kg", "Cheaper, works as well"], ["Human (HRIG)", "20 IU/kg", "Not on Bhutan’s medicines list 2025"]]],
    ["do", "Steps", ["Bring the vial to room temperature (25 to 30 °C). The patient should have eaten.", "**No skin test.** Have adrenaline drawn or ready.", "Calculate the dose. **Read the IU per mL on your vial.**", "Put as much as the tissue takes into and around the wounds. Avoid many needle holes.", "Not enough for all wounds: dilute with sterile saline.", "Finger, toe, ear, nose, eyelid: slowly, little pressure. Swelling can cut off the blood.", "**Another syringe and another place than the vaccine.**", "Watch for at least 30 minutes."]],
    ["s", "Special places", ["Eye: drops of RIG diluted 1 to 1 with sterile saline", "Mouth or other wet surface without a wound: rinsing with RIG can be considered", "Rest of the dose: **do not** inject it far away in the muscle. Only if small hidden wounds are likely, or there was no bite: IM, as near as possible to the place", "Virus breathed in (laboratory, bat cave): IM", "An infected wound is no reason to leave RIG out"]],
    ["s", "Pain", ["Do not inject a local anaesthetic. 2% lignocaine **on the skin** can help"]],
    ["s", "When", ["With the first vaccine dose. Not in stock: up to 7 days after it", "After day 7: no RIG. The body is making its own antibodies"]],
    ["s", "If there is little RIG, first for", ["Many bites, or deep ones", "Head, neck, hands, genitals", "Weak immune system", "The animal probably or surely had rabies", "Bat contact"]],
    ["s", "No RIG at all", ["Wash deeply, use antiseptic, **give the vaccine now**, look for RIG within 7 days"]],
    ["s", "Store", ["2 to 8 °C, never frozen"]]],
  cmp: [
    ["Dose and place", "ERIG 40 IU/kg, HRIG 20 IU/kg, into the wound", "WHO: the same, and no skin test", "The dose is a **maximum**. A small wound needs only what fits", "same", ["whorab18"]],
    ["The rest of the vial", "Can be used for another patient if kept sterile", "WHO: the same, but **throw it away at the end of the day**", "Draw into single syringes, label, discard in the evening", "adds", ["whorab18"]],
    ["Monoclonal antibodies", "Not mentioned", "WHO encourages them in place of RIG where available", "Not in Bhutan’s list now", "adds", ["whorab18"]]],
  flag: ["The worked example uses a vial of **200 IU per mL** (60 kg: 2400 IU = 12 mL). The essential medicines list 2025 names **300 IU per mL** (2400 IU = 8 mL). Always read the label.",
    "The national formulary caps ERIG at 3000 IU. This guideline and WHO state no such cap."],
  rel: [["rabies-adult", "Dog bites and rabies"], ["anaphylaxis-adult", "Anaphylaxis"]] },

{ id: "again", pg: "15–16", pdf: 27, t: "Bitten again, already vaccinated",
  one: ["**1 site on day 0 and 1 site on day 3. No RIG.** Bitten again within 3 months of a full course: only wash the wound."],
  b: [
    ["tb", "Which course?", ["Before", "Give now"], [
      ["Full course finished **less than 3 months** ago", "Wound care only"],
      ["Full course before, or at least 2 doses, **with proof**", "ID 0.1 mL at 1 site (or IM 0.5 mL) on days 0 and 3. No RIG"],
      ["No proof", "Full new course, with RIG if category III"],
      ["Weak immune system", "Full course **and** RIG, whatever was given before"]]],
    ["s", "The card", ["Give every patient a card with the dates (Annexure 8). It decides the treatment next time"]]],
  cmp: [["Vaccinated before", "Days 0 and 3, 1 site", "WHO: the same; or **4 sites on day 0**, one visit", "The one-visit course helps a patient who cannot come back. Ask first: it is not in the Bhutan guideline", "adds", ["whorab18"]]],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "prep", pg: "8–9", pdf: 20, t: "Vaccine before any bite (PrEP)",
  one: ["For people whose work or travel brings risk: **0.1 mL ID at 2 sites on days 0 and 7.**"],
  b: [
    ["s", "Who", ["Laboratory staff who handle the virus", "Vets and para-vets, animal handlers, dog catchers, wildlife and quarantine staff", "Travellers to a rabies country where treatment is hard to reach"]],
    ["tb", "Course", ["Route", "Each injection", "Sites", "Days"], [["ID (use this)", "0.1 mL", "2", "0 and 7"], ["IM, if ID is impossible", "0.5 mL", "1", "0 and 7"]]],
    ["s", "Also", ["Weak immune system: a third dose on day 21 or 28", "Work with constant risk: one booster injection a year can be given", "Bring people together on one day, so that no vaccine is wasted", "Not in the buttock"]]],
  cmp: [["Boosters at work", "One a year can be given", "WHO: test the antibodies regularly; booster if under **0.5 IU/mL**. Without tests, a booster from time to time", "Yearly is the simple way", "adds", ["whorab18"]]],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "human", pg: "2–7", pdf: 14, t: "Rabies in a person",
  one: ["Once signs begin there is no cure. **Tingling at an old bite, fear of water, fear of moving air** make the diagnosis. The task is comfort."],
  b: [
    ["tb", "Two forms", ["", "Furious (about 80%)", "Paralytic (about 20%)"], [["Start", "Tingling at the bite, fever, headache, tired", "The same"], ["Then", "Fear of water, air and light, very restless, much saliva, clear moments", "Weakness that climbs from the legs, coma"], ["Death", "3 to 5 days", "7 to 21 days"]]],
    ["s", "From bite to illness", ["Usually 2 to 3 months; from 5 days to several years", "Shorter with much virus, many nerves at the wound, or a bite near the brain", "Virus is in the animal’s saliva from about 3 days before it falls ill"]],
    ["s", "Could it be something else?", ["Cerebral malaria, herpes or other encephalitis, encephalitis after a vaccine", "Organophosphate poisoning, scorpion sting or snakebite, drugs, mental illness", "Paralysis: Guillain-Barré syndrome"]],
    ["tb", "Case definition", ["Case", "Means"], [["Suspected", "Acute brain illness, over-active or paralysed, going on to coma and death, usually in 7 to 10 days"], ["Probable", "Suspected, and reliable contact with a suspected, probable or confirmed rabid animal"], ["Confirmed", "Laboratory proof"]]],
    ["do", "Care", ["Quiet room, low light, no draughts. Few visits by staff, but let the family stay.", "**Diazepam** for spasm and fear. Add **chlorpromazine** if needed. **Morphine** or **phenobarbitone** if still in distress.", "Fluids by drip or stomach tube; swallowing is usually impossible.", "Talk with the family early. No intubation or life support once the diagnosis is certain.", "**Do not refer to a higher centre** once the diagnosis is clear.", "Gloves, glasses and mask, as for every patient. Notify."]],
    ["s", "After death (Annexure 4)", ["Label the body “infectious”, not “contagious”", "The risk is very low with standard precautions. The virus is in brain, nerves and saliva, not in blood", "Burial or cremation as the family’s religion asks"]]],
  cmp: [
    ["Aim of care", "Comfort, strong sedation, no life support", "WHO experts: the same; midazolam is another choice, and medicines can go under the skin or rectally", "No drip? Use another route. Never leave the patient without relief", "same", ["whorab1012"]],
    ["Spread between people", "Never proven, except by organ transplant", "WHO: no organ donation after an unexplained encephalitis", "Vaccinate staff or family only if saliva touched broken skin, eyes or mouth", "same", ["whorab18"]]],
  flag: ["The guideline names the medicines but gives no doses. Use the drug cards."],
  rel: [["gbs-adult", "Guillain-Barré syndrome"], ["viral-encephalitis", "Viral encephalitis"], ["tetanus-adult", "Tetanus"]] },

{ id: "lab", pg: "20–21", pdf: 32, t: "Tests for rabies",
  one: ["**A negative test does not rule out rabies.** While the patient lives: 3 saliva samples and a skin sample from the neck."],
  b: [
    ["tb", "Which test?", ["When", "Sample", "Test"], [
      ["Alive", "Saliva, at least 3 samples, 3 to 6 hours apart, **with** a skin biopsy from the back of the neck", "RT-PCR (virus RNA)"],
      ["Alive, ill over a week, not vaccinated", "Serum and CSF", "Antibodies: RFFIT, FAVN or ELISA"],
      ["After death", "Brain, by needle through the eye socket, nose or base of the skull, or by opening the skull", "FAT (glowing antibody)"],
      ["After death, no brain sample", "Skin from the back of the neck", "PCR, less sensitive"],
      ["Animal, in the field", "Brain", "DRIT or rapid test. Not proven good enough for people"]]],
    ["s", "Why a test can miss it", ["The virus comes into saliva on and off", "Stage of illness, form of illness, state of immunity"]]],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "animal", pg: "2–4, 22", pdf: 15, t: "Rabies in the animal",
  one: ["A dog that **changes its behaviour**, attacks for no reason, drools or cannot close its jaw may be rabid. It usually dies in **3 to 5 days**."],
  b: [
    ["tb", "Two forms in dogs", ["Furious", "Dumb"], [["Irritable, attacks without cause, bites objects, runs without aim, hoarse bark, much saliva, bad walking, gasping at the end", "Hides, jaw hangs, much saliva, sleepy"]]],
    ["tb", "Animal case definition (Annexure 3)", ["Case", "Means"], [["Suspected", "Any of: much saliva, paralysis, very dull, bites two or more people, animals or things without cause, strange voice, night animal out by day"], ["Probable", "Suspected, and contact with a rabid animal; or suspected and killed, dead or gone within 4 to 5 days"], ["Confirmed", "Laboratory proof"], ["Not a case", "Ruled out by the laboratory, or by proper quarantine"]]],
    ["s", "Good to know", ["Illness in dogs begins 3 to 8 weeks after infection; from 10 days to 6 months", "Dogs cause 99% of human deaths. Foxes, jackals, wolves and mongooses keep it in the wild", "All warm-blooded mammals can catch it. Sun, heat and common disinfectants kill the virus fast"]],
    ["s", "Rabies in Bhutan", ["Mostly the south, along the border with India. Outbreaks also in Trashigang, Trashi Yangtse and Haa", "About 7,000 dog bites a year; 18 human deaths from 2006 to 2022", "Goal: no human death from dog rabies by 2030"]]],
  rel: [["rabies-adult", "Dog bites and rabies"]] },

{ id: "reaction", pg: "16", pdf: 28, t: "Severe allergic reaction",
  one: ["Rare, but be ready every time you give RIG or vaccine. **Adrenaline into the thigh muscle first.**"],
  b: [
    ["do", "The Bhutan steps", ["Lay the patient flat, legs up. Stay. Pulse, pressure and breathing every 2 to 5 minutes.", "**Adrenaline 1:1000, 0.01 mL/kg, most 0.5 mL**, IM (the original also allows SC).", "Oxygen 8 to 10 L a minute; less in COPD.", "Low pressure: drip fluids.", "Wheeze: salbutamol by nebuliser.", "Hydrocortisone 5 mg/kg or about 250 mg IV, may be repeated every 6 hours. Mild: prednisone 20 mg by mouth."]]],
  cmp: [["Adrenaline", "IM or SC, again after 10 to 15 minutes, up to two times", "WAO 2020: **IM into the outer thigh**, again after **5 to 15 minutes** if needed", "Use IM only. Not better after 5 minutes: repeat, and call for help", "diff", ["wao20"]]],
  rel: [["anaphylaxis-adult", "Anaphylaxis, adults"], ["anaphylaxis-child", "Anaphylaxis, children"]] },

{ id: "report", pg: "17–18, 36–40", pdf: 29, t: "Report, trace and clean",
  one: ["**Human rabies: notify at once in NEWARS, investigate within 24 hours.** Probably rabid animal: call the livestock office at once."],
  b: [
    ["tb", "Who gets what, and when", ["Event", "Do", "When"], [
      ["Suspected human case", "NEWARS, immediately notifiable", "At once"],
      ["The same", "Case investigation and tracing of contacts (Annexure 9)", "Start within 24 hours"],
      ["No case", "Zero report in NEWARS", "Every week"],
      ["Bite by a probably rabid animal", "Tell the livestock office (Annexure 11)", "At once"],
      ["Every animal bite", "Bite register (Annexure 13)", "Same day"],
      ["All bites and treatment", "District health office to the Zoonotic Disease Control programme (Annexure 10)", "Every 3 months"],
      ["Outbreak in animals", "List every exposed person (Annexure 12)", "To the programme within 1 month"]]],
    ["s", "Outbreak", ["One confirmed animal is an outbreak. Look for everyone who touched it, sort by category, treat", "Same place but no link in time or contact: keep a separate list", "Follow up so that category II and III patients finish the course"]],
    ["s", "After a human death: what to ask the family (Annexure 9)", ["Pets or livestock that died in the last 12 months; any bite, scratch or lick", "Animal: which, owned or not, signs, alive or dead, watched 10 days, tested", "Where on the body; washed? vaccine, RIG, dates, healer", "First signs, dates, where treated, tests, others ill in the community", "Contacts: from 14 days before the first sign until death, and everyone who touched the animal"]],
    ["do", "Cleaning (Annexure 14)", ["Gloves, apron, boots.", "Make a 1% calcium hypochlorite solution.", "Tools: wash well, dry before use.", "Floors: spray 1 to 1.5 L for each square metre, leave 2 to 3 hours.", "Laboratory things: soak at least 30 minutes.", "Bedding: bury small amounts with the carcass, burn large amounts in a pit. Burn used gloves and aprons."]]],
  rel: [["rabies-adult", "Dog bites and rabies"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/rabies.pdf", 12);
CDG_BT.chapter({ g: "rabies", title: "Rabies and animal bites: Bhutan guideline 2024", pdf: PDF, topics,
subtitle: "From the bite to the last vaccine dose, compared with WHO, with flowcharts, a dose calculator and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["rabies-adult", "tetanus-adult", "anaphylaxis-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rabies kills almost everyone who falls ill, and almost nobody who is treated in time. <b>Wash, vaccinate, and put RIG into deep wounds. Today.</b></p>
<div class="glance">
<div><h4>Wash</h4><p>Soap and water, <b>15 minutes</b>. Then povidone-iodine.</p></div>
<div><h4>Category II</h4><p>Scratch without blood: vaccine.</p></div>
<div><h4>Category III</h4><p>Through the skin, or saliva on broken skin, eye, mouth: vaccine + RIG.</p></div>
<div><h4>Vaccine</h4><p>${dr("rabies_vaccine", "PVRV")} 0.1 mL into the skin, 2 sites, <b>days 0, 3, 7</b>.</p></div>
<div><h4>RIG</h4><p>${dr("erig", "ERIG")} up to 40 IU/kg into the wounds, once, by day 7.</p></div>
<div><h4>Vaccinated before</h4><p>1 site, days 0 and 3. No RIG.</p></div>
<div><h4>Rat bite</h4><p>No rabies vaccine.</p></div>
</div>
${chart("Animal bite: the whole plan", [e("Wash 15 minutes with soap. Povidone-iodine"), a, d("Which animal?"), a, b([["Rat or rodent", ok("No rabies vaccine. Wound, tetanus")], ["Any other mammal", d("Full course in the last 3 months?"), b([["Yes, with proof", ok("Wound care only")], ["No", s("Decide the category")]])]]), a, d("Category?"), a, b([["Category I, reliable story", ok("Reassure")], ["Category II, or unclear story", s("Vaccine. RIG too if the immune system is weak")], ["Category III, or any wild animal bite", e("Vaccine + RIG into the wounds")]]), a, d("Vaccine needed: vaccinated before, with proof?"), a, b([["Yes, normal immunity", s("1 site on days 0 and 3. No RIG")], ["No, no proof, or weak immunity", s("2 sites on days 0, 3 and 7")]]), a, s("Dog or cat that can be watched: 10 days"), a, b([["Healthy after 10 days", ok("Stop")], ["Ill, dead or gone", e("Finish the course. Call the livestock office")]])])}
<p>Built on the decision tree in the ${P(24)}. The boxes on earlier vaccination come from ${P(15)}.</p>` },
{ id: "calc", title: "Calculator: vaccine dates and RIG dose", html: `<div class="calc" data-calc="rabiespep"></div>${box("amber", "Check the vial", "<p>The calculator uses ERIG of <b>300 IU/mL</b> and the formulary limit of 3000 IU. If your vial says 200 IU/mL, divide the IU by 200.</p>")}
${tbl(["Weight", "40 IU/kg", "200 IU/mL", "300 IU/mL"], [["10 kg", "400 IU", "2 mL", "1.3 mL"], ["15 kg", "600 IU", "3 mL", "2 mL"], ["20 kg", "800 IU", "4 mL", "2.7 mL"], ["30 kg", "1200 IU", "6 mL", "4 mL"], ["45 kg", "1800 IU", "9 mL", "6 mL"], ["60 kg", "2400 IU", "12 mL", "8 mL"], ["75 kg", "3000 IU", "15 mL", "10 mL"]])}` },
{ top: "risk" }, { top: "wound" },
{ top: "vaccine", pre: chart("Vaccine course", [s("Day 0: 0.1 mL in each upper arm"), a, s("Day 3: the same"), a, s("Day 7: the same"), a, ok("Finished. Give the card"), a, d("A dose was missed?"), a, ok("Give it now and go on. Never start again")]) },
{ top: "technique" },
{ top: "rig", pre: chart("Does this patient need RIG?", [d("Weak immune system?"), a, b([["Yes", e("RIG for category II and III, even if vaccinated before")], ["No", d("Category III and never vaccinated?"), b([["Both true", e("RIG")], ["Otherwise", ok("No RIG")]])]]), a, d("RIG needed: how long since the first vaccine dose?"), a, b([["Up to 7 days", e("Into every wound now")], ["More than 7 days", s("Too late for RIG. Finish the vaccine")]])]) },
{ top: "again" }, { top: "prep" },
{ top: "human", pre: chart("Restless or paralysed after an old bite", [s("Tingling at the bite? Fear of water or of a draught of air?"), a, e("Suspected rabies: notify now"), a, s("Quiet dim room, diazepam, family"), a, s("Look for illnesses you can treat: malaria, herpes, poisoning, Guillain-Barré"), a, s("Saliva, 3 times, and neck skin for PCR"), a, d("Diagnosis clear?"), a, b([["Clear", ok("Comfort care here. No referral, no ventilator")], ["In doubt", s("Treat and refer as encephalitis")]]), a, s("Vaccinate those with saliva on broken skin, eye or mouth")]) },
{ top: "lab" }, { top: "animal" }, { top: "reaction" }, { top: "report" },
{ id: "patient", title: "What to tell the patient", html: L(["Wash any bite or scratch for 15 minutes with soap, then come the same day.", "No butter, herbs, salt or chilli on the wound.", "Come on day 3 and day 7, even if the wound has healed.", "Keep the card for life.", "Do not kill or chase away the dog. Watch it for 10 days and tell us if it is ill, dies or disappears.", "Never eat meat or milk of an animal that was ill with rabies.", "Vaccinate your dog and cat. Teach children to leave eating or sleeping dogs alone."]) },
{ id: "compare", title: "Bhutan compared with WHO", html: `<p>Compared with the WHO position paper 2018, the WHO expert report 2018, and others where named. We found no newer WHO position on rabies vaccine up to December 2026.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "How long do you wash a bite?", "15 minutes, with soap and plenty of water.")}
${qa("Student", "Dog scratch, no blood. Category?", "II: wound care and vaccine.")}
${qa("Student", "Dog licks a child’s whole skin. Category?", "I: nothing, if the story is reliable.")}
${qa("Student", "Dog licks a cut. Category?", "III: vaccine and RIG.")}
${qa("Student", "Vaccine days?", "0, 3 and 7. Two sites of 0.1 mL into the skin.")}
${qa("Student", "Does a baby get a smaller dose?", "No. The same dose, in the thigh under 2 years.")}
${qa("Student", "Rat bite. Rabies vaccine?", "No.")}
${qa("Intern", "You have a U-100 insulin syringe. How many units for one site?", "10 units (0.1 mL). Not 4: that is for a U-40 syringe.")}
${qa("Intern", "No bleb appears. What do you do?", "It went too deep. Give 0.1 mL again beside it.")}
${qa("Intern", "Child of 20 kg, category III. ERIG dose and volume?", "800 IU at most: 2.7 mL of 300 IU/mL, or 4 mL of 200 IU/mL.")}
${qa("Intern", "The dose does not fit in a small finger wound. And the rest?", "Not into a far muscle. Give what fits, gently. Keep the rest sterile for another patient the same day.")}
${qa("Intern", "Too many wounds for the volume?", "Dilute with sterile saline.")}
${qa("Intern", "Patient missed day 3 and comes on day 6. Start again?", "No. Give the dose now and go on.")}
${qa("Doctor", "RIG arrives on day 5 after the first vaccine dose. Give it?", "Yes. Up to day 7.")}
${qa("Doctor", "And on day 9?", "No. Finish the vaccine.")}
${qa("Doctor", "HIV, not on treatment, vaccinated 2 years ago, scratch without blood. Plan?", "Full vaccine course and RIG: weak immunity changes the rule. Ask a specialist about an extra dose.")}
${qa("Doctor", "Pregnant, category III. What changes?", "Nothing. Vaccine and RIG.")}
${qa("Doctor", "Bitten 4 months ago, never treated, well. Vaccinate?", "Yes. The illness can take months. Category III: RIG as well.")}
${qa("Doctor", "The family drank milk of a cow that died of rabies. Vaccine?", "No, category I. Those who ate raw meat or handled the carcass: category II in Bhutan.")}
${qa("Doctor", "The dog is healthy on day 10. The patient has had days 0, 3 and 7. Now?", "Nothing more. The doses count as protection before exposure.")}
${qa("Doctor", "Proven rabies in a district hospital. Refer to Thimphu?", "No. Comfort care near the family.")}
${qa("Case", "Girl of 6, 18 kg, in Gelephu: stray dog bit cheek and hand an hour ago. It ran away. Never vaccinated. Plan?", O(["Wash each wound 15 minutes, povidone-iodine.", "Category III: head and hand, highest urgency.", "ERIG up to 40 × 18 = 720 IU: 2.4 mL of 300 IU/mL, or 3.6 mL of 200 IU/mL. Dilute if needed. Gently in the finger and cheek.", "Vaccine 0.1 mL in both arms today, day 3 and day 7. All three, because the dog cannot be watched.", "Tetanus. Antibiotic for face and hand bites. Loose stitches only if needed, hours after RIG.", "Watch 30 minutes. Card, register, livestock office."]))}
${qa("Case", "Dog catcher of 34 with a card: PrEP last year. Deep bite in the calf today. Plan?", O(["Wash 15 minutes.", "1 site ID today and on day 3.", "No RIG, though it is category III.", "Tetanus if due. Watch the dog 10 days."]))}
${qa("Case", "Man of 45, restless, cannot swallow water, tingling in a hand bitten 2 months ago. Plan?", O(["Suspected furious rabies: notify at once.", "Quiet dim room, diazepam, then morphine if needed.", "Look for other causes, send saliva and neck skin.", "Tell the family early and kindly. No ventilator.", "Find who else was bitten, and vaccinate those with saliva contact."]))}` },
refs("rabies", ["whorab18", "whorab1012", "cdcrab", "wao20"])
]});
})();
