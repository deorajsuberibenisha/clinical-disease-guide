/* Bhutan guidelines: Emergency Medicine booklet 2018. Part 3: chapters 12 to 21 (ENT, eye, forensic, skin, mind, X-ray and ultrasound, teeth, sedation, pain, transport). */
window.CDG_EMB = (window.CDG_EMB || []).concat([
{ id: "nose", c: "12", pg: "2–8", pdf: 2, t: "Ear, nose and throat emergencies",
  one: ["**Noisy breathing in (stridor) comes first.** Do not lay the patient flat, do not look into the throat of a frightened child."],
  b: [
    ["do", "Nosebleed", ["Sit, lean forward, **press the soft part 10 minutes or more**, spit out the blood", "Pressure, pulse, blood thinners; shock: drip, blood group", "See the point: touch it with silver nitrate, one side only", "Goes on: pack the front", "Runs down the throat: Foley catheter behind, pack in front, admit, refer"]],
    ["do", "Air closed, no tube possible", ["Find the soft place between thyroid and cricoid cartilage", "Cut the skin, go through the membrane, spread, small tube in", "Surgeon for a proper opening as soon as possible"]],
    ["tb", "What cannot wait", ["", "Clue", "Do"], [
      ["Quinsy", "One side bulges, uvula pushed away, cannot open the mouth", "Drain, antibiotic IV, fluid"],
      ["**Ludwig**", "Hard floor of the mouth, tongue pushed up", "Air first, antibiotic IV, refer"],
      ["Septum haematoma", "Soft swelling on both sides of the septum after a blow", "Open and drain **today**, pack, antibiotic; else the nose falls in"],
      ["Broken nose", "Blow, bone moves or grates (crepitus)", "Stop the bleeding. Straight: mostly nothing more; a plaster of Paris (POP) splint on the nose only while sleeping is possible. Crooked: ENT to set it. **Always look for a septum haematoma** and test the eye movements"],
      ["Ear haematoma", "Swollen ear after a blow", "Drain, press, ENT"],
      ["**Sudden deafness**", "Within 3 days, drum looks normal", "Prednisolone 1 mg/kg a day and ENT this week"],
      ["Hole in the drum", "After a slap or blast", "Keep dry, no drops; mostly heals"]]],
    ["tb", "Foreign body", ["Where", "Do", "Do not"], [
      ["Ear, insect alive", "Oil first, then take out", "Forceps on a moving insect"],
      ["Ear, seed", "Hook under good sight", "**Rinse**: it swells"],
      ["Nose", "Hook from behind it", "Push it back"],
      ["**Button battery**, any place", "Out **now**", "Wait, rinse, drops"],
      ["Gullet", "X-ray, refer; sharp or battery at once", "Make the patient vomit"],
      ["Windpipe", "Coughs well: let cough. Cannot: back blows, thrusts. Refer for bronchoscopy", "Finger sweep without seeing"]]]],
  cmp: [["Sudden deafness", "Best in the first week", "Steroid within 2 weeks of the start, hearing test as soon as possible", "Same day hearing test or phone ENT", "same", ["aaossnhl"]],
    ["Nosebleed", "Press, cautery, pack", "Also nose drops that narrow the vessels; not every pack needs an antibiotic", "Drops on cotton before a pack", "adds", ["aaonose"]]] },

{ id: "eye", c: "13", pg: "2–11", pdf: 2, t: "Eye emergencies",
  one: ["**Chemical: wash first, ask later.** Open eye: hard shield, no pressure, nothing on the eye. Write down the vision of both eyes."],
  b: [
    ["tb", "How fast?", ["When", "What"], [["**Minutes**", "Acid, alkali; no blood in the retina artery"], ["Hours", "Open eye, acute glaucoma, infection behind the lid, ulcer, blood in front"], ["A day", "Scratch, foreign body, iritis, lid tear"]]],
    ["do", "Chemical", ["Wash **at least 30 minutes** with saline or clean water, lids turned out", "Then the vision. Drops for pain, antibiotic ointment, refer"]],
    ["do", "Open eye", ["Teardrop pupil, soft eye, black tissue: stop looking", "**Hard shield**, head up, no strain, nothing to eat", "Antibiotic within 6 hours: cefazolin 1 g IV every 8 h; child in all 25–50 mg/kg a day", "Medicine against vomiting, tetanus, refer"]],
    ["tb", "Red or hurt", ["", "Clue", "Do"], [
      ["Scratch", "Green with fluorescein", "Antibiotic drops; no anaesthetic drops to take home"],
      ["Foreign body", "Turn the upper lid", "Wet cotton or needle tip after drops; hammer and metal: X-ray"],
      ["Iritis", "Small pupil, light hurts", "Refer: steroid only by the eye doctor"],
      ["Blood in front", "Level of blood after a blow", "Head up, shield, **no ibuprofen or aspirin**, every day a check"],
      ["Floor of the orbit broken", "Double vision looking up", "Do not blow the nose, refer"],
      ["**Acute glaucoma**", "Pain, vomits, stony eye, half-wide pupil, cloudy", "Acetazolamide, pain relief, refer **at once**"],
      ["Virus conjunctivitis", "Watery, both eyes, very catching", "Cold cloths, hand washing"],
      ["Tear sac", "Red, sore lump at the inner corner", "Antibiotic, see below"]]],
    ["dose", "Tear sac infection", [
      ["Child, mild", [["Co-amoxiclav by mouth", "20–40 mg/kg a day, in 3 doses"]], ""],
      ["Child, fever or ill", [["Cefuroxime IV", "50–100 mg/kg a day, in 3 doses"]], ""],
      ["Adult, mild", [["Cefalexin by mouth", "500 mg every 6 h"], ["Or co-amoxiclav", "500 mg every 8 h"]], ""],
      ["Adult, fever or ill", [["Cefazolin IV", "1 g every 8 h"]], "Warm cloth and gentle massage 4 times a day. Open an abscess that points. Look every day"]]],
    ["s", "Torn lid edge", ["First exclude an open eye", "Edge exactly in line: 6-0 black silk at the edge. Then the firm plate (tarsus) with a fine stitch that dissolves, one more silk at the edge, then the skin with 6-0 silk", "Near the inner corner, tissue lost or fat seen: **eye doctor**"]]],
  cmp: [["Scratch: eye pad", "Possible", "A pad does not heal faster and does not hurt less", "No pad", "diff", ["cochpatch"]],
    ["Acetazolamide in acute glaucoma", "250 mg, 2 to 4 times a day", "500 mg at once, with pressure drops", "Give 500 mg before the journey; not with sulfa allergy or bad kidneys", "diff", ["optglau"]]],
  flag: ["Gentamicin for a child with an open eye is printed “2 mg.kg” **four times a day**. Do not use it as printed; ask for the once-a-day dose in <a href=\"#/bt/imnci\">IMNCI</a>.", "The ciprofloxacin doses differ within the chapter (twice and four times a day for 500 mg). The usual one is twice a day."] },

{ id: "forensic", c: "14", pg: "2–8", pdf: 2, t: "Sexual assault and unnatural death",
  one: ["**Treat first, evidence second.** Nothing without consent. One examination, done once, done well."],
  b: [
    ["do", "Sexual assault", ["Quiet room, ask for consent for each step", "Life in danger first: bleeding, head, pregnancy", "Story in the person’s own words; date, time, washed since?", "From head to foot: draw and measure injuries, then genitals", "Keep clothes in **paper** bags; swabs, nails, blood, urine; name, time, signature", "Pregnancy, HIV, syphilis, hepatitis B tests"]],
    ["s", "Treatment", ["Emergency contraception and treatment for sexual infections without delay", "Close and dress the wounds", "RENEW, NCWC, police, mental health, next visit", "HIV prevention tablets: see the comparison below"]],
    ["s", "Writing the opinion", ["Write what you **see**. “No injury” does **not** mean “no assault”", "Do not write “rape”: that is for the court"]],
    ["do", "Unnatural death", ["Police and medical officer examine **together**", "Do not move, wash or undress before pictures", "Time, place, position, clothes, stiffness, stains, wounds, marks on the neck, both hands", "Not clear: autopsy", "Suicide: form for the register"]],
    ["ref", "Children", ["<a href=\"#/bt/can\">Child abuse guideline 2025</a>"]]],
  cmp: [["HIV prevention", "Tests named, tablets not", "First dose best within **24 hours**, 72 at the latest; 28 days", "<a href=\"#/bt/hiv\">Bhutan’s HIV guideline 2024</a> says the same: do not forget it", "adds", ["whopep24"]]],
  flag: ["The chapter advises no finger examination in **unmarried** women. A finger test says nothing about sex or virginity: do it in **nobody**, married or not, for that purpose."] },

{ id: "skin", c: "15", pg: "2–9", pdf: 2, t: "Skin emergencies: drugs, whole skin red",
  one: ["Fever, **skin that hurts**, blisters, sore mouth or eyes after a new medicine: **stop it today**."],
  b: [
    ["tb", "Bad drug rashes", ["", "Looks like", "When"], [
      ["**SJS / TEN**", "Dark spots, blisters, skin slides; mouth, eyes, genitals. SJS under 10%, TEN over 30%", "5 to 28 days"],
      ["**DRESS**", "Swollen face, fever, lymph nodes, eosinophils, **liver**", "7 to 28 days"],
      ["AGEP", "Many tiny pustules in the folds, fever", "2 to 5 days"]]],
    ["p", "Treatment of each", "More about DRESS, AGEP, pustular psoriasis and pemphigus: <a href=\"#/bt/emb/skin2\">next page</a>."],
    ["s", "Usual causes", ["Allopurinol, carbamazepine, phenytoin, lamotrigine, co-trimoxazole, nevirapine, NSAIDs, TB medicines"]],
    ["tb", "SCORTEN, day 1: one point each", ["", ""], [["Age", "Over 40"], ["Pulse", "Over 120"], ["Cancer", "Yes"], ["Skin loose", "Over 10%"], ["Urea", "Over 10 mmol/L"], ["Bicarbonate", "Under 20 mmol/L"], ["Glucose", "Over 14 mmol/L"], ["**5 or more**", "About 9 in 10 die"]]],
    ["do", "Skin fails", ["Stop **every** medicine that is not needed", "Warm room, clean sheets, treat like a burn but with less fluid", "Before each dressing: **morphine 0.1 mg/kg, 10–20 minutes before**; watch the breathing", "Fluid by urine, tube feeding, pain relief, eyes every few hours", "No antibiotic without infection; look for it every day", "Refer early. **Never give the medicine again**: card for the patient"]],
    ["dose", "SJS / TEN: second line, only early and with the specialist: ONE of", [
      ["Immunoglobulin (IVIG)", [["IV", "0.5–1 g/kg once a day, 3–4 days"]], ""],
      ["Steroid", [["Prednisolone", "0.5–1 mg/kg a day for 10 days, then less"], ["Or methylprednisolone IV", "500 mg a day, 3 days"]], ""],
      ["Ciclosporin", [["By mouth, divided", "3–4 mg/kg a day for 10 days, then less"]], "Kidney and blood pressure"]]],
    ["s", "Whole skin red (over 90%)", ["Eczema, psoriasis, drugs, lymphoma", "Loses heat, water, protein: warm, fluid, bland cream; do not stop steroids suddenly in psoriasis"]],
    ["s", "Hives and swelling", ["Voice, tongue, breath, pressure: adrenaline **0.5 mg into the thigh**", "Swelling without itch on enalapril: stop it for ever; antihistamine helps little; watch the air"]]],
  cmp: [["TEN: more than good care", "Immunoglobulin, steroid or ciclosporin early", "None is proved for all; good care in a burns or intensive unit comes first", "Only with the specialist", "same", ["badsjs"]],
    ["Before the medicine", "Not mentioned", "HLA-B*15:02 test before carbamazepine in Asian people", "Start another medicine where there is no test", "adds", ["badsjs"]]] },

{ id: "skin2", c: "15", pg: "5–10", pdf: 5, t: "Skin emergencies: DRESS, AGEP, pustular psoriasis, pemphigus",
  one: ["**DRESS harms the liver**, AGEP heals when the medicine stops, pustular psoriasis often follows a stopped steroid, pemphigus begins **in the mouth**."],
  b: [
    ["tb", "Which one?", ["", "Look", "Think of the cause"], [
      ["**DRESS**", "Rash from the face down, swollen face, fever, nodes, eosinophils, liver, kidney, heart", "Allopurinol, carbamazepine, phenytoin, lamotrigine, vancomycin, amoxicillin, minocycline, piperacillin-tazobactam, sulfa, dapsone, furosemide, omeprazole, ibuprofen"],
      ["**AGEP**", "Burning, then many tiny pustules on red skin, mostly in the folds, fever", "Amoxicillin or ampicillin, quinolones, chloroquine, hydroxychloroquine, sulfa, terbinafine, diltiazem; sometimes an infection"],
      ["**Pustular psoriasis**", "Fever, burning skin, pustules that join to “lakes”, geographic tongue, pus under the nails", "Infection, stress, pregnancy, low calcium, coal tar or dithranol, **steroid or ciclosporin stopped**"],
      ["**Pemphigus**", "Soft blisters that break; painful raw skin on scalp, face, chest, back; sore mouth; skin slides when rubbed (Nikolsky)", "The body’s own antibodies. **Tight** blisters in an old person: pemphigoid"]]],
    ["do", "DRESS", ["Stop the medicine. Not sure which: stop them all.", "Blood film, liver, kidney, thyroid, virus tests, ECG, chest X-ray.", "**Prednisolone 1 mg/kg a day**, or methylprednisolone 1 g IV a day for 3 days.", "Not better: specialist (ciclosporin, cyclophosphamide, rituximab, ganciclovir). Bad hepatitis: acetylcysteine.", "**Never the same medicine again.** Later: check the thyroid."]],
    ["do", "AGEP", ["Stop the medicine and never give it again.", "Blood count, CRP, liver, kidney, calcium.", "Steroid cream, or by mouth if severe.", "It peels and heals by itself."]],
    ["do", "Pustular psoriasis", ["Admit. Fluid, warmth, only bland cream; take away what irritates.", "Blood count, albumin, **calcium**, kidney, liver, glucose, virus tests. **Exclude TB** before strong medicine. Skin biopsy.", "Dermatologist: acitretin (**never in pregnancy**), ciclosporin (works fast), methotrexate (never in pregnancy), biologics.", "Prednisolone only in special cases."]],
    ["do", "Pemphigus", ["Care for the skin like a burn: bath or saline every day, paraffin gauze, **no sticky tape**.", "Large blister: let the fluid out, **leave the roof on**.", "Much protein; antibiotic by culture.", "**Prednisolone 0.5–1 mg/kg a day**, or a pulse: methylprednisolone 1 g IV or dexamethasone 100 mg IV.", "Dermatologist adds azathioprine, cyclophosphamide, mycophenolate, immunoglobulin or rituximab."]]],
  cmp: [
    ["DRESS: when", "7 to 28 days", "2 to 8 weeks after the start", "Ask for every medicine of the last 3 months", "adds", []],
    ["DRESS: how long the steroid", "Not mentioned", "Lower it slowly over weeks to months. Stopped fast, it comes back", "Follow liver and blood count until the steroid is finished", "adds", []],
    ["Pemphigus", "Prednisolone; rituximab as an addition", "Moderate or severe: **rituximab + prednisolone first**", "Ask the dermatologist early", "diff", []]],
  rel: [["dress-syndrome", "DRESS"], ["bullous-skin", "Pemphigus and pemphigoid"], ["psoriasis", "Psoriasis"]] },

{ id: "skininf", c: "15", pg: "9–18", pdf: 9, t: "Skin emergencies: infection and newborns",
  one: ["**Pain much worse than the skin looks:** necrotising fasciitis. The knife saves, not the X-ray."],
  b: [
    ["tb", "Infection", ["", "Clue", "Do"], [
      ["**Necrotising fasciitis**", "Great pain, then numb; grey, blisters, gas; shock", "Surgeon **now**, wide antibiotic, fluid"],
      ["**Meningococcus**", "Purple spots that do not fade, fever", "Benzylpenicillin in high dose is named first, ceftriaxone or cefotaxime as the other choice; **at once**"],
      ["Toxic shock", "Red like sunburn, low pressure; tampon, wound", "Find and clean the source, clindamycin + another antibiotic, fluid"],
      ["Scalded skin (child)", "Red, sore, skin peels, **mouth is clean**", "Cloxacillin, fluid, pain relief"]]],
    ["tb", "Newborn", ["", "Clue", "Do"], [
      ["Herpes", "Blisters, fits, fever or cold, liver", "Aciclovir **20 mg/kg every 8 h** IV, 14 to 21 days; do not wait for tests"],
      ["Chickenpox", "Mother’s rash from **5 days before to 2 days after** the birth", "Antibody (VZIG) for the baby; ill: aciclovir"],
      ["Thrush", "Red folds, white mouth", "Cream; very small baby with spots: blood infection"],
      ["Hard cold skin", "Very ill baby", "Warm, treat the infection"]]]],
  cmp: [["First antibiotic for meningococcus", "Benzylpenicillin", "Ceftriaxone or cefotaxime", "Give ceftriaxone where you have it", "diff", ["whomen25"]],
    ["Contacts of meningococcus", "Rifampicin for 2 days", "One dose of ciprofloxacin or ceftriaxone also works", "One dose is easier to finish", "adds", ["whomen25"]]] },

{ id: "mind", c: "16", pg: "2–5", pdf: 2, t: "Psychiatric emergencies",
  one: ["New confusion is **illness of the body** until proved otherwise: glucose, oxygen, fever, head, alcohol, drugs."],
  b: [
    ["do", "Keep everybody safe", ["Stand near the door, do not be alone, no weapons, few people", "Calm voice, one speaker, offer water, food, tablets", "Glucose, temperature, pulse, SpO₂, pupils, drug and alcohol story", "Injection refused: at least 3 helpers; somebody always watches"]],
    ["s", "Against the person’s will?", ["Only when there is a danger to life, of the person or others, and no other way works. Write down why"]],
    ["s", "Suicide", ["**Ask directly**: plan, means, letter, tried before?", "High danger: planned, alone, hidden, violent way, sorry to be alive, drinks, depressed", "Not alone, no belt, blade, tablets, pesticide. Family keeps medicines"]],
    ["dose", "Medicines", [
      ["Very excited, tablets refused", [["The booklet", "Haloperidol 10 mg IM + chlorpromazine 50 mg IM"]], "Look at the comparison below before you use both"],
      ["Neck, eyes, tongue pulled after haloperidol", [["Promethazine or diazepam", "10 mg IM, or diazepam 10 mg IV slowly"]], "Then trihexyphenidyl 2 mg 3 times a day"],
      ["Alcohol withdrawal", [["Thiamine", "**100 mg IV before any drip**"], ["Diazepam", "By signs, reduce over days"]], "Fits: diazepam 10 mg IV slowly"]]],
    ["s", "Panic, dissociative attack", ["Exclude heart, lung, sugar, thyroid, epilepsy", "Explain, slow breathing, quiet room; do not say “nothing is wrong”"]]],
  cmp: [["Very excited patient", "Haloperidol 10 mg **with** chlorpromazine 50 mg, then more by mouth", "**Lorazepam, or haloperidol with promethazine.** Without an ECG or with heart disease no haloperidol. **Never hold face down**", "One antipsychotic, not two. Haloperidol 5 mg to start; old people 0.5 to 1 mg", "diff", ["ng10"]],
    ["Risperidone", "2 mg at once and 3 times a day", "Label: start **2 mg a day**, aim 4 to 8 mg", "6 mg on day 1 is three times the starting dose", "diff", ["risplab"]],
    ["Does not move or speak (catatonia)", "Amitriptyline 100 mg, with chlorpromazine 100 mg if psychotic", "**Lorazepam** as test and treatment; electric treatment; careful with antipsychotics", "Fluid, food, clots, bladder", "diff", ["bapcat"]]] },

{ id: "xray", c: "17", pg: "2–10", pdf: 2, t: "X-ray in emergencies: chest and neck",
  one: ["Name, side, date. Then the **same way every time**. A pneumothorax under tension is treated **before** the X-ray."],
  b: [
    ["s", "Is the picture good?", ["10 back ribs or 6 front ribs above the diaphragm", "Spine just seen behind the heart", "Collarbones equally far from the spine", "Lying or front-to-back: the heart looks bigger than it is"]],
    ["do", "Look: A to H", ["**A**irway", "**B**ones", "**C**ardiac: under half of the chest", "**D**iaphragm", "**E**ffusion", "**F**ields of the lungs, tops too", "**G**astric bubble", "**H**ardware: tubes and lines"]],
    ["tb", "After an injury", ["", "On the picture"], [
      ["Pneumothorax, lying", "Deep dark corner by the diaphragm, sharp heart border"],
      ["Tension", "Windpipe pushed away, wide rib spaces, flat diaphragm"],
      ["Blood, standing", "Corner lost: needs 175 to 500 mL"],
      ["Blood, **lying**", "Only grey on one side: **1 litre can hide**"],
      ["Aorta", "Middle wider than **8 cm**, aortic knob lost, ribs 1 and 2 broken"],
      ["Diaphragm", "Stomach or its tube in the chest"],
      ["Low ribs broken", "Think of liver, spleen, kidney"],
      ["Tube too deep", "Right lung open, left collapsed"]]],
    ["do", "Neck, side view", ["**Down to the top of T1**, otherwise it does not count: pull the shoulders or swimmer’s view", "Four smooth lines: front and back of the bodies, base and tips of the spines", "Edge of each bone, height of each disc", "Soft tissue in front: above C4 at most a third of a body, below at most one body"]],
    ["red", "Remember", ["A normal X-ray does **not** exclude a neck injury. Keep the neck still while pain, weakness or coma remains"]]],
  cmp: [["Neck after a serious injury", "Three X-ray views", "Adults: **CT** when a rule says a picture is needed", "X-ray only where no CT can be reached", "diff", ["ng41"]]] },

{ id: "fast", c: "17", pg: "10–13", pdf: 10, t: "FAST: ultrasound after injury",
  one: ["One question only: **is there fluid?** Black where nothing black belongs. Repeat when the patient changes."],
  b: [
    ["tb", "Where to look", ["Window", "Fluid lies"], [
      ["1. Right, side of the ribs", "Between liver and kidney; above the diaphragm"],
      ["2. Left, higher and further back", "Around the spleen, spleen and kidney"],
      ["3. Above the pubic bone, **full bladder**", "Behind the bladder or womb"],
      ["4. Under the breastbone, probe flat", "Around the heart"],
      ["Extended: chest front, both sides", "Lung does **not** slide: pneumothorax"]]],
    ["do", "Then", ["Fluid + unstable: **operate or send at once**", "Fluid + stable: CT", "No fluid + unstable: look for chest, pelvis, thigh bone, heart; repeat", "No fluid + stable: watch, repeat, CT when in doubt"]],
    ["red", "FAST does not see", ["Under 200 mL", "Bowel, pancreas, diaphragm, behind the belly, pelvis bones", "**Negative does not mean no injury**"]],
    ["s", "Numbers in the booklet", ["Right in about 86 to 97 of 100", "Chest: 20 mL of blood seen, X-ray needs 50 to 175 mL"]]] },

{ id: "teeth", c: "18", pg: "2–7", pdf: 2, t: "Tooth, jaw and face",
  one: ["**Adult tooth knocked out: back in the socket within 30 minutes.** Hold the crown, never the root."],
  b: [
    ["do", "Knocked-out tooth", ["Adult tooth? **Milk teeth are not put back**", "Dirty: 10 seconds under water, do not rub", "Push it in, bite on a cloth", "Cannot: in **milk**, or inside the cheek", "Dentist now for a splint; tetanus", "Tooth not found: X-ray of the chest"]],
    ["tb", "Adult tooth hit, but still there", ["", "Clue", "Do"], [
      ["Loose, in its place", "Moves a little", "Soft food; dentist adjusts the bite. Moves much: dentist **now** for a splint"],
      ["Pushed **in**", "Looks short; may go into the nose or sinus", "Leave it. Dentist"],
      ["Partly **out**", "Looks long", "Push it back with a finger as soon as possible, another finger over the root. Dentist now for a splint"]]],
    ["tb", "Pain", ["", "Clue", "Do"], [
      ["Nerve inflamed", "Sharp, long, hot and cold", "Paracetamol + ibuprofen, dentist"],
      ["Abscess", "Throbs, swollen, sore to press", "**Open it.** Antibiotic only with fever or spread"],
      ["Wisdom tooth", "Gum over the tooth, cannot open well", "Rinse under the gum, dentist"],
      ["Dry socket", "Day 3 to 4 after pulling, pain to the ear, bad smell", "Rinse, dressing with eugenol; no antibiotic"],
      ["**Bone of the jaw infected**", "Deep strong pain, fever that comes and goes, pus, **numb lip**, loose teeth, cannot open", "Hospital: culture of the pus, antibiotic by vein, surgeon"]]],
    ["red", "Hospital", ["Floor of the mouth hard, tongue up, drools, cannot swallow or breathe: **Ludwig**", "Swelling to the eye or neck, cannot open the mouth, fever, weak immunity"]],
    ["dose", "Antibiotic", [["By mouth", [["Amoxicillin", "500 mg every 8 h"], ["Penicillin allergy", "Clindamycin 250–300 mg every 6 h"]], ""], ["By vein", [["Ceftriaxone + metronidazole", "1 g every 12 h + 400 mg every 8 h"]], ""]]],
    ["do", "Bleeds after pulling", ["Bite on a wet rolled gauze **20 minutes**, no looking", "Still bleeds: gauze with tranexamic acid 5%, 20 minutes more", "Numb with adrenaline, stitch, pack", "Blood count, INR. Do not stop blood thinners on your own"]],
    ["do", "Jaw will not close", ["Sit low, head against the wall. Your thumbs, wrapped, on the lower back teeth", "Press **down**, then back, chin up", "Diazepam if tight. Bandage, small bites, no wide yawn"]],
    ["s", "Broken face", ["Air: suction, sit forward if the neck allows. Neck injury until excluded", "Teeth do not fit together: jaw broken"]]],
  cmp: [["Toothache and abscess", "Amoxicillin for abscess", "Healthy adult: **no antibiotic** when the tooth can be treated soon; only with fever or spread", "Drain and treat the tooth", "diff", ["adaab19"]],
    ["Knocked-out tooth: how to keep", "Milk", "Milk, special solution, saliva; **not water**", "Rinse with water, keep in milk", "same", ["iadt20"]]] },

{ id: "sedate", c: "19", pg: "2–4", pdf: 2, t: "Sedation and ketamine",
  one: ["No bag, no oxygen, no suction, no helper: **no sedation**."],
  b: [
    ["do", "Before", ["Allergy, heart, lungs, mouth opening, neck, last meal", "Empty stomach: solids and cow’s milk **6 hours**, breast milk **4**, clear water **2**. Life in danger: do not wait", "Vein, oxygen, suction that works, bag, tubes, medicines drawn up", "One person **only** watches: SpO₂, pulse, pressure, breathing"]],
    ["dose", "Ketamine", [["Ketamine", [["Vein", "1–2 mg/kg slowly, works in 1–2 minutes"], ["Muscle", "3–5 mg/kg, 3–5 minutes"], ["Again", "A quarter of the first dose"]], "Lasts 5–15 minutes IV, up to 45 IM. 50 mg/mL: 2 mL + 8 mL water = **10 mg/mL**"], ["Midazolam before", [["Adult", "0.03–0.05 mg/kg IV"]], "Against bad dreams. Not under 2 years"], ["Atropine, child", [["Much saliva", "10–20 micrograms/kg IV"]], ""]]],
    ["red", "Not with ketamine", ["Ischaemic heart disease, high blood pressure not controlled, raised pressure in the head, seizures not controlled"]],
    ["do", "Stops breathing", ["Speak, rub, chin up, oxygen", "Bag", "Opioid: naloxone"]],
    ["s", "After", ["On the side, watched until awake", "Home only when awake and with an adult"]]] },

{ id: "block", c: "19", pg: "4–7", pdf: 4, t: "Local anaesthetic and nerve blocks",
  one: ["**Work out the highest dose first**, draw back before each push. 1% = 10 mg in 1 mL."],
  b: [
    ["tb", "Highest dose", ["Medicine", "mg/kg", "Lasts", "50 kg person"], [["Lignocaine", "4", "¾–2 h", "200 mg = 20 mL of 1%"], ["Lignocaine + adrenaline", "7", "1–3 h", "350 mg = 35 mL of 1%"], ["Bupivacaine", "3", "1½–8 h", "150 mg = 60 mL of 0.25%"]]],
    ["do", "Finger or toe", ["Without adrenaline. Fine needle, side of the base, from the back", "Touch the bone, back 1–2 mm, 1 mL; 1 mL more on the way out", "The other side too. **At most 2 mL each side**; wait 5–10 minutes"]],
    ["do", "Between the ribs", ["Lower edge of the rib, needle slightly upwards", "Touch the rib, slide under it, **3 mm deeper**", "Draw back: no air, no blood; 3–5 mL", "Watch for pneumothorax"]],
    ["red", "Poisoned by the anaesthetic", ["Tingling lips, metal taste, confused, fits; bupivacaine: the heart stops", "Stop, oxygen, bag, CPR; **lipid 20%: 100 mL in 1 minute, then 400 mL in 20 minutes** (adult dose from chapter 10 of the booklet)"]]],
  flag: ["Chapter 7 gives one amount for everybody (bupivacaine 175 mg). For a small adult that is more than the 3 mg/kg of this chapter. **Count by weight.**"] },

{ id: "pain", c: "20", pg: "2–6", pdf: 2, t: "Severe pain: treat it now",
  one: ["Ask for a number from 0 to 10. **Severe pain starts at the top of the ladder**, with morphine, then goes down."],
  b: [
    ["tb", "Ladder, from the top in acute pain", ["Pain", "Give"], [["7–10", "Morphine by vein in small steps, with an NSAID or paracetamol"], ["4–6", "Tramadol or codeine + paracetamol"], ["1–3", "Paracetamol, NSAID"], ["Always", "Splint, ice, a nerve block, a kind word"]]],
    ["do", "Morphine step by step, adult", ["**3 mg IV; under 60 kg 2 mg**", "Every **5 minutes** ask, count breaths, look: sleepy?", "Again until the pain is 3 or less", "**Stop:** breaths under 10, sleepy, vomits much", "Then look every 15 minutes for 1 to 2 hours. Naloxone ready"]],
    ["s", "Does not help?", ["Too little, too seldom, only one medicine", "Burns, shoots, tingles: **nerve pain**, more than 1 in 5; it needs other medicines: <a href=\"#/bt/stg18\">pain in the STG</a>", "Pain grows in spite of morphine: examine again, look for what was missed"]],
    ["s", "Child or cannot speak", ["Faces scale; look at face, legs, crying, comfort"]],
    ["s", "Belly pain", ["Pain relief does **not** hide the diagnosis"]]] },

{ id: "move", c: "21", pg: "2–7", pdf: 2, t: "Ambulance and helicopter: 112",
  one: ["Phone **112** (Health Help Center) for both. The helicopter is asked for **by the health worker** who has seen the patient."],
  b: [
    ["tb", "Ambulance", ["", "Rule"], [["Who", "Referred after talking with the doctor or specialist"], ["Not for", "Routine CT, MRI, endoscopy, clinic visits; bodies, unless death comes on the way"], ["How many", "One critical patient; at most **2** relatives"], ["Siren and light", "Critical: both. Others: light only. Never after a death"], ["Papers", "Movement order, trip sheet, log book"]]],
    ["do", "Helicopter", ["Severe injury, surgical, medical, child or birth emergency; no road; or the road would kill", "Stabilise, phone 112; the emergency specialist decides within **30 minutes**", "The BEAR team (1 or 2) comes along", "Request form and referral sheet to the team; Tell where it can land", "**Weather bad: do not wait**, go by road and tell 112", "Patient dies before: tell 112"]],
    ["s", "Far from any health worker", ["Family can phone 112 themselves"]],
    ["s", "Before you go", ["Tube, drip, splint, chest drain, catheter, blood ready **before** the door closes", "Only clothes and money; a relative only if the captain agrees"]],
    ["ref", "What should be on board", ["<a href=\"#/bt/emkits\">Emergency medical kits</a>"]]] }
]);
