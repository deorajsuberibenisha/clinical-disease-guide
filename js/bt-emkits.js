/* Bhutan guidelines: Standard Emergency Medical Kits Booklet, first edition 2019, Emergency Medical Services Division. Our own summary; pages are printed page numbers (PDF page = printed + 1) */
(function () {
const topics = [
{ id: "which", pg: "1–3", pdf: 2, t: "Which kit for whom?",
  one: ["Five kits and a medicine box. **Take the kit that fits your training.** Help and ambulance: **112**."],
  b: [
    ["tb", "Kits", ["Kit", "Who uses it", "For"], [
      ["First aid", "Everyone, also without medical training", "Small wounds, burns, sprain, pain, allergy"],
      ["Basic life support", "Trained staff", "Airway, bag and mask, suction, **AED**. First aid kit inside"],
      ["Advanced life support", "ACLS trained", "Tube, vein, bone needle, defibrillator, medicine box"],
      ["Trauma", "Trauma trained", "Bleeding, chest tube, splints, neck collar"],
      ["Delivery", "Staff who can deliver", "Birth on the way"],
      ["Medicine box", "Medical staff", "Goes with the advanced and the trauma kit"]]],
    ["s", "Where", ["In ambulances and at fixed places in the district, ready to go"]],
    ["s", "Keeping them ready (added)", ["Seal with date. Seal broken: refill the same day", "Once a month: expiry dates, batteries of AED, laryngoscope and oximeter, oxygen", "Medicines first to expire on top; **succinylcholine and oxytocin need the fridge** (write the day they were taken out)", "Diazepam, fentanyl, ketamine, tramadol: locked, counted at every shift"]]] },

{ id: "first", pg: "3–4", pdf: 4, t: "First aid kit: 26 things",
  one: ["For bleeding, burns, sprains, pain and allergy. In the mountains also **acetazolamide**."],
  b: [
    ["tb", "Contents", ["Thing", "Number"], [
      ["Bandage roll 5, 10, 15 cm", "3 each"], ["Gauze 5×5 cm and 2×4 cm, packs of 20", "1 each"], ["Plaster roll", "1"], ["Triangular bandage", "2"], ["Elastic bandage 5 inch", "1"], ["Paraffin gauze 5×5 and 10×10 cm, packs of 10", "1 each"],
      ["Scissors, tweezers", "1 each"], ["Safety pins, 10", "1 set"], ["SAM splint", "1"], ["Rescue blanket", "1"],
      ["Povidone iodine 50 mL", "1"], ["Salt water 500 mL", "1"], ["Silver sulfadiazine 1%, 25 g", "2"], ["Ethyl chloride spray", "1"],
      ["Paracetamol 500 mg", "10"], ["Cetirizine 10 mg", "10"], ["Antacid 650 mg", "10"], ["**Acetazolamide 250 mg**, only for high places", "10"],
      ["Gloves (pairs), masks", "5 each"], ["Hand rub, soap", "1 each"]]],
    ["s", "Using it (added)", ["Bleeding: press firmly 10 minutes, bandage", "Burn: **20 minutes cool running water**, then paraffin gauze", "Wound: rinse with much clean water; iodine only around it", "Ethyl chloride: spray from 30 cm, not on open wounds, eyes, near fire"]]],
  flag: ["**Silver sulfadiazine** slows healing and hides the burn from the surgeon. For a person who is sent on: clean film or paraffin gauze only."] },

{ id: "bls", pg: "5–6", pdf: 6, t: "Basic life support kit",
  one: ["First aid kit **plus** air, suction, shock and measuring."],
  b: [
    ["tb", "Contents", ["Part", "Things (1 each)"], [
      ["Air", "Bag and mask for adult, child, newborn; mouth and nose airways (set); mask for nebuliser, mask with reservoir, nose tube (adult, child); venturi mask"],
      ["Suction", "Machine; stiff and soft tube"],
      ["Shock", "**AED with spare battery, pads for adult and child**; monitor with defibrillator (not a must)"],
      ["Measure", "Sugar, stethoscope, pressure with adult and child cuff, thermometer, oximeter, torch"],
      ["And", "First aid kit"]]],
    ["tb", "How much oxygen? (added)", ["Mask", "L/min", "Oxygen"], [["Nose tube", "1–6", "24–44%"], ["Venturi", "By colour", "24–60%, exact: COPD"], ["Mask with reservoir", "10–15", "Up to 90%"], ["Bag with reservoir", "10–15", "Near 100%"]]],
    ["s", "Sizes (added)", ["Mouth airway: corner of the mouth to the angle of the jaw. **Not if the person gags**", "Nose airway: nose to ear. Not with a broken skull base", "AED under 8 years or 25 kg: child pads; none there: adult pads, front and back"]]] },

{ id: "als", pg: "7–9", pdf: 8, t: "Advanced life support kit",
  one: ["Tube, vein or bone, ECG and shock, medicines."],
  b: [
    ["tb", "Contents", ["Part", "Things"], [
      ["Air", "As in the basic kit, and laryngoscope blades Mac 2, 3, 4 with 1 pair of spare batteries; bougie and stylet; cuffed tubes **2 to 8 mm**; Magill forceps; laryngeal mask 1–4"],
      ["Suction", "Machine, soft tube, Yankauer"],
      ["Wounds", "Dressing set, gauze 2×5 and 4×4 inch, iodine, 5 bandages"],
      ["Measure", "Monitor with defibrillator, 10 ECG pads, sugar, oximeter, stethoscope, thermometer, torch, tongue blade, scissors, card for arrhythmias (2015)"],
      ["Vein", "Needles of all sizes, plaster, swabs, 3-way tap, band, 10 water 5 mL, syringes 2, 5, 10 mL (3 each), 3 sets"],
      ["**Bone**", "Drill or gun, needles 15 and 25 mm"],
      ["Fluids", "Salt water 500 mL, glucose 10% 500 mL, glucose 25% 100 mL"],
      ["And", "5 pairs of gloves, 3 sterile, 5 masks, hand rub, sharps box, form, pen, **medicine box**"]]],
    ["s", "Added", ["Tube size for a child with cuff: age ÷ 4 + 3.5. Depth: 3 × size", "Bone needle: 15 mm for 3–39 kg, 25 mm from 3 kg (more tissue)", "No vein after 2 tries or 90 seconds: **bone**"]]],
  flag: ["The card with the arrhythmia steps is of **2015**. Print the present edition.",
    "Cuffed tubes start in practice at 3 mm (2.5 without cuff). Blades 2–4 are too large for newborns: add straight blades 0 and 1.",
    "Lists do not contain a CO₂ detector. It is the surest proof that the tube is in the windpipe (added)."],
  cmp: [["Steps for cardiac arrest", "Card of 2015", "AHA 2025", "Replace the card", "diff", ["aha25"]]] },

{ id: "trauma", pg: "10–13", pdf: 11, t: "Trauma kit",
  one: ["Bleeding first: **press, pack, tourniquet, tranexamic acid**. Then air, chest, splints, warmth."],
  b: [
    ["tb", "Contents", ["Part", "Things"], [
      ["Air, suction, measure", "As in the advanced kit, with laryngeal mask 1–4"],
      ["Splints", "SAM large, middle, small; **neck collar** adult and child; 2 triangular bandages; folding Hare traction splint"],
      ["Wounds", "Bandages 5, 10, 15 cm (2 each); gauze 2×5 and 5×5 inch (5 each); belly pads 5×9 inch (5); 2 tapes; 2 rescue blankets"],
      ["Operate", "**Chest tube 24** and water bottle; cloth scissors; arterial tourniquet (rubber tube); 2 blades no. 11; suture set; 2 nylon 3/0"],
      ["Vein", "Needles, 2 sets, syringes 2, 5, 10 mL (2 each), 3-way tap, 5 water"],
      ["Fluids", "Ringer 500 mL ×2, salt water 500 mL ×2, glucose 10% 500 mL"],
      ["And", "5 pairs of gloves, 3 sterile, sheet, sharps box, form, medicine box"]]],
    ["s", "Added", ["Tourniquet: hand’s breadth above the wound, not over a joint, until the bleeding stops. **Write the time.** Off only in hospital, best within 2 hours", "Traction splint: only for a broken thigh shaft, not with broken pelvis, knee or lower leg", "Tension of air in the chest: needle, 5th space in the front armpit line, then tube", "Warm: blanket under and over"]]],
  flag: ["A **rubber tube** as tourniquet cuts nerves and often stops only the vein: more bleeding. Use a broad tourniquet with a stick (CAT); if none, a pressure cuff at 250 mmHg.",
    "Blood in the chest of an adult needs a wider tube (28–32) than 24. No pelvic binder on the list: a folded sheet around the hip bones (trochanters) does it."],
  rel: [["trauma-adult", "Trauma"], ["thoracic-trauma", "Injury of the chest"]] },

{ id: "birth", pg: "14–15", pdf: 15, t: "Emergency delivery kit",
  one: ["**Dry, warm, skin to skin, oxytocin.** The cord can wait 1–3 minutes."],
  b: [
    ["tb", "Contents (sterile)", ["Thing", "Number"], [
      ["Towel 50×50 cm; blanket for the baby; pads", "1; 1; 2"], ["Gauze", "10"], ["Cord clamps; cord tape; scissors", "4; 2; 1"], ["Sterile gloves; gown; masks", "2 pairs; 1; 2"],
      ["**Oxytocin 5 IU**", "2"], ["Syringe 5 mL; needles for the vein; swabs, plaster", "2; 1 each; 1 each"], ["Suction", "1"], ["Savlon 100 mL, hand rub", "1 each"], ["Bag, sharps box", "1 each"]]],
    ["do", "Birth on the way (added)", ["Head visible: stop, light, warm, wash hands", "Hand gently on the head, no pulling; cord around the neck: over the head", "Dry, on the mother’s belly, cover, cap. **Not breathing after drying: bag and mask within 1 minute**", "Second child? No: **oxytocin 10 IU into the thigh = both ampoules**", "Clamp after 1–3 minutes: two clamps, cut between", "Afterbirth into the bag, feel the womb: hard?", "Breast within an hour; note the time"]]],
  flag: ["2 ampoules of 5 IU are just **one** dose of 10 IU. Nothing is left for bleeding: carry at least 6, or carbetocin, or misoprostol, and tranexamic acid.",
    "No bag and mask for the newborn on the list: take it from the basic kit. **Routine suction** of a baby who breathes is harmful. A cap is missing too."],
  cmp: [["After birth", "Oxytocin 5 IU ×2", "WHO: 10 IU into muscle or vein", "Give both", "same", ["whopph25"]]],
  rel: [["labour-preg", "Labour"]] },

{ id: "box", pg: "15–16", pdf: 16, t: "Medicine box: 31 things, what for, how much",
  one: ["Left and middle column: the box. **Right column: added** by this app, usual adult dose; check again before giving."],
  b: [
    ["tb", "Stopped heart, rhythm, allergy", ["Medicine", "In the box", "For; adult dose (added)"], [
      ["**Adrenaline 1 in 1,000**", "5", "Allergic shock 0.5 mg **into the thigh**. Arrest 1 mg IV every 3–5 minutes"],
      ["Atropine 0.6 mg", "2", "Slow pulse 0.6–1 mg IV, to 3 mg. Pesticide: much more"],
      ["Adenosine 6 mg/mL", "4", "Fast regular narrow rhythm: 6 mg, then 12, quickly, big vein"],
      ["Verapamil 2.5 mg/mL", "2", "The same, 2.5–5 mg slowly. **Not** in failure, with beta-blocker, broad rhythm"],
      ["Esmolol 10 mg/mL", "2", "Fast rhythm, specialist"],
      ["Lignocaine 2%", "1", "Local, to 3 mg/kg; shock-resistant VF 1–1.5 mg/kg"],
      ["Calcium gluconate 2 g", "2", "High potassium 3 g, magnesium poisoning 1 g, slowly"],
      ["Promethazine 25 mg/mL", "2", "Allergy 25 mg, **after** adrenaline"],
      ["Hydrocortisone 50 mg/mL", "2", "Asthma, allergy 200 mg"],
      ["Dexamethasone 4 mg/mL", "2", "Croup 0.6 mg/kg, swelling, meningitis"]]],
    ["tb", "Pain, sleep, fit", ["Medicine", "In the box", "For; adult dose (added)"], [
      ["Diazepam 10 mg/2 mL", "2", "Fit: 10 mg slowly IV"],
      ["Magnesium sulfate 50%, 1 g/mL", "5", "Eclampsia **4 g, diluted to 20%**, in 5–20 minutes. Asthma, torsades 2 g"],
      ["Ketamine 50 mg/mL", "1", "Pain 0.1–0.3 mg/kg; anaesthesia 1–2 mg/kg IV"],
      ["Fentanyl 50 microgram/mL", "2", "Pain 1 microgram/kg slowly"],
      ["Tramadol 50 mg/mL", "2", "50–100 mg slowly. Not with fits"],
      ["Paracetamol 150 mg/mL", "2", "To 1 g, by weight"],
      ["Succinylcholine 50 mg/mL", "1", "To place the tube 1–1.5 mg/kg, **only who can intubate**. Not in old burns, crush, high potassium"],
      ["Naloxone 0.4 mg", "2", "Opioid: 0.1–0.4 mg, again after 2–3 minutes, until breathing is good"],
      ["Ondansetron 4 mg", "2", "Vomiting 4 mg slowly"]]],
    ["tb", "Heart, pressure, bleeding, infection", ["Medicine", "In the box", "For; adult dose (added)"], [
      ["Aspirin 75 mg", "10", "Infarct: **4 tablets chewed**"],
      ["Clopidogrel 75 mg", "10", "Infarct: 300 mg = 4 (over 75 years: 1)"],
      ["Isosorbide dinitrate 10 mg", "10", "Under the tongue ½–1; not with pressure under 90 or sildenafil"],
      ["Furosemide 10 mg/mL", "4", "Water on the lung 40 mg slowly"],
      ["Labetalol 10 mg/mL", "2", "10–20 mg slowly; pregnancy. Not in asthma"],
      ["**Noradrenaline** 1 mg/mL", "4", "Septic shock: only diluted, by pump"],
      ["**Tranexamic acid** 500 mg", "2", "Bleeding injury or birth within 3 hours: 1 g in 10 minutes"],
      ["Oxytocin 5 IU", "2", "After birth 10 IU into the muscle"],
      ["Ceftriaxone 1 g", "2", "Meningitis, sepsis 2 g; open fracture 2 g"],
      ["Salbutamol for the nebuliser", "1", "5 mg"],
      ["Lidocaine jelly; ECG jelly", "1; 1", "Tubes; pads"]]]],
  flag: ["**5 adrenaline** are enough for about 15–25 minutes of an arrest: carry at least 10.",
    "Missing in the box: **amiodarone** (VF that does not answer), midazolam (into the muscle for a fit without vein), glucagon.",
    "Page 15 writes calcium gluconate “2 g”: usual ampoules are 1 g in 10 mL (10%). Read the label.",
    "Atropine 1.2 mg in all is far too little for a **pesticide poisoning**: take more along when it is reported."] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/emkits.pdf", 1);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "emkits", title: "Emergency kits: Bhutan booklet 2019", pdf: PDF, topics,
subtitle: "What belongs into the first aid, life support, trauma and delivery kit and the medicine box, and what it is for",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["arrest-adult", "trauma-adult", "anaphylaxis-adult", "shock-adult", "labour-preg"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The booklet itself is a list of contents. This page keeps every item and number. What the things are for, and all doses, are <b>added</b> by this app and are not in the booklet.</p>
<div class="glance">
<div><h4>Call</h4><p>112.</p></div>
<div><h4>First aid</h4><p>For everyone.</p></div>
<div><h4>Basic</h4><p>Bag and mask, AED.</p></div>
<div><h4>Advanced</h4><p>Tube, bone needle, defibrillator.</p></div>
<div><h4>Trauma</h4><p>Tourniquet, chest tube, collar.</p></div>
<div><h4>Birth</h4><p>Clamps, oxytocin.</p></div>
</div>
${chart("Which bag do I take?", [s("Call comes in: what, where, how many?"), a, b([["Injury", s("Trauma kit + medicine box")], ["Does not breathe, chest pain, unconscious", d("ACLS trained?"), b([["Yes", s("Advanced kit + medicine box")], ["No", s("Basic kit, AED, 112")]])], ["Birth", s("Delivery kit + bag and mask for the newborn")], ["Small wound, burn, sprain", s("First aid kit")]]), a, ok("Back: refill, new seal, write it down")])}` },
top("which"),
top("first", "", drugs(["paracetamol", "paracetamol"], ["cetirizine", "cetirizine"], ["acetazolamide", "acetazolamide"])),
top("bls"),
top("als"),
top("trauma"),
top("birth", "", drugs(["oxytocin", "oxytocin"], ["misoprostol", "misoprostol"], ["tranexamic_acid", "tranexamic acid"])),
top("box", "", calc("anaphdose", "Calculator: adrenaline in allergic shock") + drugs(["adrenaline_im", "adrenaline into the muscle"], ["atropine", "atropine"], ["diazepam", "diazepam"], ["promethazine", "promethazine"], ["dexamethasone", "dexamethasone"], ["hydrocortisone_iv", "hydrocortisone"], ["calcium_gluconate", "calcium gluconate"], ["ketamine", "ketamine"], ["tramadol", "tramadol"], ["naloxone", "naloxone"], ["ondansetron", "ondansetron"], ["magnesium_sulfate", "magnesium sulfate"], ["furosemide", "furosemide"], ["labetalol", "labetalol"], ["aspirin", "aspirin"], ["clopidogrel", "clopidogrel"], ["ceftriaxone", "ceftriaxone"], ["salbutamol", "salbutamol"], ["tranexamic_acid", "tranexamic acid"], ["oxytocin", "oxytocin"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>There is no single international list. Compared are the points where newer guidelines change the contents.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why a bone needle?", "The marrow is a vein that does not collapse. All medicines and fluids of the kit can go there.")}
${qa("Student", "Why a rescue blanket for a bleeding person?", "Cold blood does not clot. Cold, acid and poor clotting drive each other.")}
${qa("Student", "AED or defibrillator with monitor?", "The AED decides itself and speaks: also for people with little training. With the monitor you decide.")}
${qa("Student", "Why four cord clamps for one baby?", "Two are used; two are reserve or for a twin.")}
${qa("Intern", "Allergic shock: which ampoule, how much?", "Adrenaline 1 in 1,000, 0.5 mL into the outer thigh, again after 5 minutes.")}
${qa("Intern", "Fit in pregnancy: how do I mix magnesium?", "4 ampoules of 1 g (2 mL each if 50%, read the label) and water to 20 mL = 20%. Slowly in 5–20 minutes.")}
${qa("Intern", "How long lasts a cylinder?", "Contents in litres divided by flow. Small cylinder with 400 L at 10 L/min: 40 minutes. Leave with twice the time you need.")}
${qa("Intern", "Adenosine in the back of the hand?", "Often fails: it is gone in seconds. Large vein at the elbow, arm up, 20 mL salt water at once.")}
${qa("Doctor", "Thigh bleeding in spurts, pressing does not help, only the rubber tube there.", "Pressure cuff above the wound, 250 mmHg, clamp the hose, time on the forehead. Pack the wound, tranexamic acid 1 g.")}
${qa("Doctor", "Farmer after pesticide, wet, small pupils, pulse 45, 2 atropine ampoules.", "Give both, suction, oxygen, take off clothes, wash. Call 112 for more atropine to meet you on the way; double the dose every 5 minutes until the lungs are dry.")}
${qa("Case", "Birth in the ambulance, baby limp, does not cry.", O(["Dry, rub the back, warm", "Not breathing: head neutral, bag and mask, 40–60 a minute, room air", "Chest rises? No: mask, position, mouth open", "Pulse after 30 seconds: under 60: press the chest 3 to 1", "Meanwhile second helper: oxytocin 10 IU for the mother"]))}
${qa("Case", "Trekker at 4,300 m, headache, now staggers and is confused.", O(["Brain oedema: **down now**, also at night".replace(/\*\*(.+?)\*\*/, "<b>$1</b>"), "Oxygen", "Dexamethasone 8 mg = the 2 ampoules, then 4 mg every 6 hours", "Acetazolamide alone is not enough here", "112, helicopter"]))}
${qa("Case", "Bus accident, 12 injured, you are first with one trauma kit.", O(["Safety, call 112: number, place, dangers", "Sort: who walks goes aside; does not breathe after opening the airway: black", "Spurting bleeding: tourniquet in seconds, next", "Red ones first; collar and splint later", "Write on the skin what you gave and when"]))}` },
refs("emkits", ["aha25", "whopph25"])
]});
})();
