/* Bhutan guidelines: National Guideline for the Management of Snakebites 2024, written as one full chapter (CDG_BT.chapter, see js/bt.js).
   Our own wording; every section names the printed page of the original (printed page = PDF page minus 9). WHO = WHO South-East Asia 2016, 2nd edition. */
(function () {
const PDF = "pdf/bt/snake.pdf";
const P = (n, to) => `<a class="pg" href="${PDF}#page=${n + 9}" target="_blank" rel="noopener">original, page ${n}${to ? "–" + to : ""}</a>`;
const L = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`, O = a => `<ol>${a.map(x => `<li>${x}</li>`).join("")}</ol>`;
const asv = t => dr("asv", t || "antivenom"), adr = t => dr("adrenaline_im", t || "adrenaline"), neo = dr("neostigmine", "neostigmine"), atr = dr("atropine", "atropine"), ffp = dr("blood_products", "fresh frozen plasma");
const { s, e, d, ok, a, b, chart } = F;
const dopa = (dose, w) => dose * w * 60 / 1600, f1 = x => x < 9.95 ? x.toFixed(1) : String(Math.round(x)), dpm = x => x < 0.95 ? "under 1" : String(Math.round(x));
const WT = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75];

CDG_BT.chapter({
g: "snake", title: "Snakebite: Bhutan national guideline 2024", pdf: PDF,
subtitle: "The whole Ministry of Health guideline in clear steps, compared point by point with WHO and other international guidance, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["snakebite-adult", "anaphylaxis-adult", "anaphylaxis-child", "aki-adult", "rhabdomyolysis", "dic-adult", "compartment-adult", "acute-respiratory-failure", "shock-adult", "tetanus-adult"],
old: { "first-aid": "firstaid", assess: "history", reactions: "reactions", dopamine: "dopamine", paralysis: "neuro", "bleeding-kidney": "bleeding", "wound-levels": "wound" },
cmp: [
  ["Tight tourniquet", "Not recommended. A tight band already on stays until hospital care, resuscitation equipment and antivenom are ready", "WHO: never recommend one. Delay the release in the same way", "Do not tie one. **Do not loosen one at the roadside or health centre**: sudden collapse can follow", "same", ["whosnake16", "msdsnake"]],
  ["Pressure bandage or pad", "Consider pressure immobilisation or a pressure pad, if you have the equipment and skill, unless a cobra or krait bite can be excluded", "WHO: the same rule, but prefers the **pressure pad** as simpler (a pad about 5 cm square and 2 to 3 cm thick, bound at about 70 mmHg). MSD: not for pit viper bites", "Useful mainly for a suspected krait or cobra with a long journey ahead", "adds", ["whosnake16", "msdsnake"]],
  ["Position during transport", "Recovery position on the left side if vomiting; do not raise the limb above the heart in the community", "WHO: recovery position, left side; no movement at all, not even undressing", "Same plan. Carry the patient", "same", ["whosnake16"]],
  ["The snake", "Do not kill, chase or photograph it: it wastes time and risks a second bite", "WHO: do not try to kill it, but close-up phone pictures should be taken if possible", "Never delay for a picture. Use one if somebody already has it", "diff", ["whosnake16"]],
  ["Observation", "Admit everyone for at least 24 hours", "MSD: 8 hours for North American pit vipers, 12 or more for coral snakes", "**Keep to 24 hours.** Krait paralysis can come late", "diff", ["msdsnake"]],
  ["20-minute clotting test: how far to trust it", "Unclotted points to a viper and rules out a cobra or krait", "WHO: the same, but a clotted test can miss early or mild clotting failure. A 2021 review: it found about 84 of 100 patients with a raised INR", "**One clotted test does not clear the patient.** Repeat it, and send an INR where you can. Do not wait for it if the patient is bleeding", "adds", ["whosnake16", "wbct21"]],
  ["Glass tube", "New, or dry and heat-cleaned ordinary glass; never plastic; never washed with detergent", "WHO: the same. Re-used antibiotic bottles are fine if washed with 0.9% saline only and dried with hot air", "A practical way to keep tubes ready in a health centre", "adds", ["whosnake16"]],
  ["Swollen lymph nodes as a reason for antivenom", "Only **with** other signs of venom in the body", "WHO: an enlarged tender node draining the limb counts by itself", "Bhutan is stricter. A lone tender node: keep watching closely, and repeat the clotting test and nerve checks", "diff", ["whosnake16"]],
  ["Swelling as a reason for antivenom", "Past one major joint within 24 hours, or more than half the limb within 48 hours", "WHO: more than half the limb within 48 hours, rapid extension within a few hours, or swelling after a bite on a finger or toe", "Finger and toe bites deserve a lower threshold for calling a senior", "adds", ["whosnake16"]],
  ["Dose before antivenom", "Adrenaline 1 in 1000 under the skin: adult 0.25 mL, child 0.005 mL/kg. Not in adults with ischaemic heart disease or cardiovascular disease. No antihistamine or steroid", "WHO: the same doses. Leave it out in older patients with suspected disease of the brain’s blood vessels, or if the antivenom rarely causes reactions (under 5%). In a trial of 1,007 patients it cut severe reactions by 43% at 1 hour; steroid and promethazine did not", "Follow both lists of exceptions", "same", ["whosnake16"]],
  ["First dose: bleeding or clotting problem", "10 vials for every type of bite", "WHO clinical table for Indian antivenom: 100 mL (10 vials) for Russell’s viper, 50 mL (5 vials) for saw-scaled viper", "Give 10 vials. The snake is rarely known for sure", "same", ["whosnake16"]],
  ["First dose: paralysis", "10 vials", "WHO clinical table: 100 mL (10 vials) for common krait, 50 mL (5 vials) for Indian cobra. Makers advise 10 to 20 vials. A Nepal trial: a low and a high starting dose did equally well", "Give 10 vials", "same", ["whosnake16", "nepal17"]],
  ["Repeat dose: paralysis", "10 more vials if it gets worse over the next 2 hours; at most 20", "WHO: repeat after about 1 hour if worse. **No proven value once the patient is on a ventilator**", "Look every 15 to 30 minutes so that worsening is seen early. A ventilated patient needs ventilation, not vial after vial", "diff", ["whosnake16"]],
  ["Repeat dose: blood still not clotting", "5 vials after 6 hours, and again every 6 hours; at most 30 in all", "WHO: repeat the **same dose as the first** after 6 hours. It gives no 30-vial ceiling", "Bhutan’s repeat dose is half of WHO’s. Follow Bhutan; at 30 vials with no answer, think of a pit viper, a weak batch or another cause, and get specialist advice", "diff", ["whosnake16"]],
  ["Repeat dose: still bleeding", "First dose again (10 vials) after 1 hour", "WHO: repeat within 1 to 2 hours", "No change", "same", ["whosnake16"]],
  ["Fluid and speed", "In 100 to 400 mL saline or 5% dextrose, over 60 minutes, for everyone", "WHO: in about **5 mL/kg**, over 30 to 60 minutes; or a slow push, at most 2 mL a minute", "For a small child use WHO’s 5 mL/kg as a guide, so that the drip does not overload the child", "adds", ["whosnake16"]],
  ["Watching during antivenom", "At least 2 hours", "WHO: at least 1 hour", "Keep to Bhutan’s 2 hours", "diff", ["whosnake16"]],
  ["Which snakes the antivenom covers", "Made against Indian cobra, common krait, Russell’s viper and saw-scaled viper", "WHO: Indian antivenom does **not** cover pit vipers, and may not neutralise monocled cobra", "**Most pit viper bites in Bhutan are outside its cover.** Support the patient and refer early if clotting fails", "adds", ["whosnake16"]],
  ["Adrenaline for anaphylaxis in children", "By age: under 1 year 0.05 mL, 1 to under 6 years 0.1 mL, 6 to under 12 years 0.2 mL, 12 years and over 0.5 mL", "WHO: 0.01 mg/kg (0.01 mL/kg). UK: 0.15 mL from 6 months to 6 years, 0.3 mL from 6 to 12 years", "The age table under-doses many children by the guideline’s own 0.01 mg/kg. **Weigh the child: 0.01 mL/kg IM, at most 0.5 mL**", "diff", ["whosnake16", "rcuk21"]],
  ["Fever reaction during the drip", "Paracetamol; do not stop the antivenom unless the pressure is low", "WHO: stop the drip for a time at the earliest sign of any reaction, cool, give paracetamol and fluids", "If you cannot tell fever reaction from anaphylaxis, stop and treat as anaphylaxis", "diff", ["whosnake16"]],
  ["Serum sickness: antihistamine", "Promethazine: adult 25 mg twice a day, child 0.25 mg/kg/day, for 3 days", "WHO: chlorphenamine: adult 2 mg every 6 hours, child 0.25 mg/kg/day, for 5 days", "The child’s figure is WHO’s **chlorphenamine** dose, printed here beside promethazine. Check the drug card. Avoid promethazine under 2 years", "diff", ["whosnake16"]],
  ["Neostigmine test dose", "Adult 0.01 mg/kg, child 0.025 to 0.04 mg/kg, at most 0.5 mg, IV or IM, every 30 minutes; stop after 3 doses without benefit", "WHO: one test dose, IM: adult 0.02 mg/kg, child 0.04 mg/kg. Watch for 30 to 60 minutes", "Bhutan’s adult dose is half of WHO’s and is repeated. Follow Bhutan. Atropine always first", "diff", ["whosnake16"]],
  ["Atropine before neostigmine", "Adult 0.3 to 0.6 mg, child 0.02 mg/kg (at most 0.6 mg), IV", "WHO: adult 0.6 mg, child 0.05 mg/kg, IV", "Follow Bhutan, and keep more drawn up for a slow pulse", "diff", ["whosnake16"]],
  ["Plasma (FFP)", "10 to 15 mL/kg over 30 to 60 minutes, within 4 hours of antivenom, for severe bleeding or urgent surgery", "WHO: blood products only in exceptional cases, after antivenom. No dose or time given", "Bhutan is more detailed. Antivenom always comes first", "adds", ["whosnake16"]],
  ["Potassium: when to treat", "Above 7 mmol/L, or ECG changes", "WHO: above **6.5** mmol/L, or ECG changes", "Use the earlier trigger, 6.5, and never wait for a laboratory if the ECG is abnormal", "diff", ["whosnake16"]],
  ["Dark urine", "Forced alkaline diuresis within 24 hours: a fixed cycle of saline, bicarbonate, potassium chloride and mannitol", "WHO: correct dehydration, keep urine at 200 to 300 mL an hour and alkaline (pH over 6.5). **No mannitol or potassium cycle**", "Senior decision only. See the warnings in the kidney section", "diff", ["whosnake16"]],
  ["Antibiotics", "Not to prevent infection; only for signs of infection", "WHO: the same, but also give them if the wound was cut or tampered with, or is necrotic", "Give antibiotics for a wound cut with a blade before arrival", "adds", ["whosnake16", "msdsnake"]],
  ["Blisters", "Not mentioned", "WHO: leave them. Draw off fluid only if about to burst", "Do not de-roof", "adds", ["whosnake16"]],
  ["Limb position in hospital", "Rest with the limb raised, in the most comfortable position", "WHO: comfortable position, **not raised too much**: this can cut the blood supply of a tense limb", "Slight elevation only", "diff", ["whosnake16"]],
  ["Fasciotomy", "Only after clotting is corrected; measure the pressure. No pressure figure given", "WHO: all three needed: clotting corrected, clinical signs, and pressure over 40 mmHg in adults. MSD: 30 mmHg or more for over 1 hour with antivenom failing", "A pulse you can feel does not rule it out. Swelling alone is no reason to cut", "adds", ["whosnake16", "msdsnake"]],
  ["Antivenom in a health centre", "Health centre: refer a patient who meets the criteria. Antivenom is listed for hospitals", "WHO: may be given in a health centre if staff can give IV drugs and treat anaphylaxis", "Follow Bhutan: refer at once, and phone ahead", "diff", ["whosnake16"]],
  ["No antivenom available", "Not described", "WHO: ventilate (full recovery has followed more than a month of support), try neostigmine, bed rest, plasma or fresh blood, fluids, dialysis", "**Lack of antivenom is no reason to give up**", "adds", ["whosnake16"]]
],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Admit every snakebite for at least 24 hours. Check three things again and again: the <b>eyelids</b>, the <b>blood</b> and the <b>limb</b>. Give ${asv()} as soon as one clear reason appears, and never let it replace care of the airway.</p>
<div class="glance">
<div><h4>First aid</h4><p>Calm, still, splint, carry to care. Call <b>112</b>. No tourniquet, cutting, sucking, ice or herbs.</p></div>
<div><h4>Clotting test</h4><p>2 mL blood in plain glass, still for 20 minutes, tip once. <b>Not clotted = viper = antivenom.</b></p></div>
<div><h4>Before antivenom</h4><p>${adr()} 1 in 1000 under the skin: adult <b>0.25 mL</b>, child <b>0.005 mL/kg</b>. No skin test.</p></div>
<div><h4>First dose</h4><p><b>10 vials</b> in 100 to 400 mL, IV over 60 minutes. <b>A child gets the same dose.</b></p></div>
<div><h4>Paralysis</h4><p>Worse in the next 2 hours: 10 more vials. Most: <b>20</b>. Airway first; try ${neo} after ${atr}.</p></div>
<div><h4>Blood not clotting</h4><p>Test at 6 hours: 5 more vials, every 6 hours until it clots. Most: <b>30</b>.</p></div>
<div><h4>Anaphylaxis</h4><p>Stop. ${adr()} into the outer thigh: adult <b>0.5 mL</b>, child <b>0.01 mL/kg</b>. Repeat after 5 minutes.</p></div>
<div><h4>Never</h4><p>Heparin, tranexamic acid, aspirin, ibuprofen or diclofenac.</p></div>
</div>
${box("red", "Two errors in the original can hurt a patient", `<p>1. The <b>dopamine drip chart</b> (Annexure 3) runs the drip about <b>60 times too fast</b>. Use the <a href="#" data-to="dopamine">corrected table</a>. 2. The <b>adrenaline table by age</b> gives many children too little. <a href="#" data-to="flags">All errors we found</a>.</p>`)}` },

{ id: "burden", title: "Snakebite in Bhutan", html: `
<p>${P(1, 2)}</p>
${tbl(["Year", "Cases", "Deaths"], [["2019", "206", "1"], ["2020", "221", "1"], ["2021", "203", "0"], ["2022", "223", "2"], ["2023", "184", "0"], ["<b>Five years</b>", "<b>1,037</b>", "<b>4</b>"]])}
${L(["<b>Season:</b> mostly April to September, with farm work, rain and floods.", "<b>At risk:</b> farmers, people who keep livestock or collect forest products, and children.", "<b>Where:</b> the guideline’s map gives Samtse, Chhukha and Sarpang the highest share of cases, and names Samdrup Jongkhar, Pemagatshel, Trashigang, Mongar, Trongsa, Wangdue Phodrang and Punakha.", "<b>Main problem:</b> people go to a healer first and arrive late, or never report the bite.", "<b>World:</b> about 5.4 million bites a year, 1.8 to 2.7 million with venom effects, and 81,410 to 138,000 deaths. South Asia has nearly 70% of the deaths."])}
<p>The numbers come from hospital reports, so the true burden is higher.</p>` },

{ id: "snakes", title: "The snakes of Bhutan", html: `
<p>${P(3, 6)}</p>
${tbl(["", "Elapids", "Vipers", "Colubrids"], [
["Body", "Long and thin, one colour, large smooth scales on the head", "Short and thick, many small rough scales, clear patterns", "The largest family (two thirds of all snakes); many sizes and colours"],
["Fangs", "Short, fixed, in front", "Long, folded back, swing forward to strike. Pit vipers have a heat pit between eye and nostril", "No front fangs; some have enlarged back teeth and a gland behind the eye"],
["In Bhutan", "Cobras, king cobra, kraits, coral snake", "Russell’s viper, pit vipers", "Red-necked keelback (<b>venomous</b>), buff-striped keelback, rat, wolf and green rat snakes"],
["Main danger", "Paralysis", "Bleeding, clotting failure, kidney injury, swelling", "Usually harmless"]])}
<h3>Listed as venomous</h3>
<p>Common Indian cobra, monocled cobra, king cobra; common, banded, greater black and lesser black krait; Russell’s viper, mountain pit viper, green pit viper; Himalayan cat snake; red-necked keelback; coral snake.</p>
<h3>Listed as not venomous</h3>
<p>Buff-striped keelback, python, walnut kukri snake, rat snake, wolf snake, green rat snake.</p>
${box("amber", "Which snake was it?", `<p>There is no simple rule for telling a venomous snake. Descriptions and pictures often mislead. <b>Treat the signs in the patient, not the name of the snake.</b> The guideline discourages killing or photographing the snake, because it wastes time and risks another bite.</p>`)}` },

{ id: "venom", title: "What the venom does", html: `
<p>Venom is a mixture of enzymes and other proteins. One snake can do more than one of these things. ${P(6, 9)}</p>
${chart("From bite to organ damage", [s("Bite with venom"), a, b([
["Nerves", s("Cobra, king cobra, krait"), s("Signal from nerve to muscle is blocked"), s("Lids droop, then swallowing, neck, breathing"), e("Death from a blocked airway or failed breathing")],
["Blood", s("Vipers"), s("Clotting is switched on and uses up fibrinogen"), s("Blood no longer clots; gums, urine, gut or brain bleed"), e("Death from bleeding into the brain or shock")],
["Muscle and kidney", s("Russell’s viper, some kraits"), s("Muscle or red cells break down"), s("Pain, dark urine, high potassium"), e("Kidney failure or cardiac arrest")],
["Circulation", s("Mainly vipers"), s("Leaking vessels, bleeding, weak heart"), e("Shock")],
["The limb", s("Vipers and cobras"), s("Swelling, blisters, dead tissue"), e("Loss of skin, function or limb")]]), a,
ok("Antivenom binds venom still in the blood. Supportive care carries the patient until damaged organs recover")])}` },

{ id: "features", title: "Symptoms and signs", html: `
<p>${P(7, 9)}</p>
${tbl(["Group", "Look and ask for"], [
["Fear", "Fast breathing, sweating, tremor, nausea. These can follow any bite, even a dry one"],
["The bitten part", "Fang marks, pain, bruising, bleeding, swelling that climbs, swollen nodes, red lines, blisters, infection, dead tissue"],
["Whole body, general", "Nausea, vomiting, belly pain, weakness, drowsiness, collapse"],
["Nerves", "Drooping lids, weak eye movements, wide pupils, drooling, trouble speaking or swallowing, unsteady walk, weak or absent reflexes, weak breathing muscles"],
["Blood", "Tiny skin bleeds, bruises, nose or gum bleeding, black stool, blood in urine, oozing from old wounds or drip sites, bleeding in the brain"],
["Muscle", "Pain, tenderness, weakness, stiff jaw, compartment syndrome, dark urine, little urine, kidney failure, cardiac arrest from high potassium"],
["Heart and circulation", "Dizziness, blurred vision, collapse, low pressure, abnormal rhythm, heart damage, fast pulse, slow capillary refill, altered mind"]])}
${box("red", "WHO: early clues to a severe bite", L(["Swelling that climbs fast, or an early tender lymph node", "Collapse, vomiting, severe headache or heavy eyelids soon after the bite", "Early bleeding without injury", "No urine since the bite, or dark brown urine", "Widely spaced fang marks, several strikes, or a large snake"]))}` },

{ id: "syndromes", title: "Five syndromes that point to the snake", html: `
<p>${P(9, 10)}</p>
${tbl(["Syndrome", "Signs", "Think of"], [
["<b>1</b>", "Swelling with bleeding or clotting failure", "Any viper"],
["<b>2</b>", "The same, with shock or kidney injury. May add swollen conjunctiva, swollen parotids, fluid around lungs or heart, wet lungs, heavy protein in urine, drooping lids, or sudden pituitary failure", "Russell’s viper"],
["<b>3</b>", "Swelling with paralysis", "Cobra or king cobra"],
["<b>4</b>", "Paralysis with little or no local sign, bitten asleep on the floor", "Krait"],
["<b>5</b>", "Paralysis with dark brown urine and kidney injury", "Russell’s viper if blood does not clot; krait if bitten asleep indoors"]])}
<p>The groups overlap. In WHO’s Sri Lankan data the krait pattern was never wrong when present (specificity 100%), but was found in only 66% of proven krait bites. <b>A missing pattern does not exclude the snake.</b></p>` },

{ id: "history", title: "History and examination", html: `
<h3>Four first questions</h3><p>${P(7)}</p>
${O(["<b>Where</b> on the body were you bitten?", "<b>When</b>, and what were you doing?", "Did you <b>see</b> the snake?", "How do you <b>feel now</b>?"])}
${tbl(["What the person was doing", "Likely snake"], [["Asleep at night", "Krait"], ["In a paddy field", "Cobra or Russell’s viper"], ["Working on fruit trees", "Green pit viper"], ["Swimming or wading", "Cobra"]])}
<p>Ask about past illness and about <b>blood thinners</b>: they also make the clotting tests abnormal.</p>
<h3>Examination</h3><p>${P(15)}</p>
${O(["<b>Resuscitate first</b> if airway, breathing or circulation is failing.", "<b>Bite:</b> fang marks, dead tissue, blisters, bleeding, swelling, tender nodes. Mark the edge of the swelling with a pen and write the time.", "<b>Bleeding:</b> gums, eyes, skin, wounds, needle marks; then brain, gut, urine.", "<b>Nerves:</b> lids, double vision, swallowing, speech, neck strength (“broken neck sign”), breathing.", "<b>Muscle:</b> pain and black urine; urine dipstick may read positive for blood.", "<b>Tests:</b> 20-minute clotting test and platelets; INR, aPTT, D-dimer and fibrinogen if available; ALT, AST and CK; chest X-ray or ultrasound when needed."])}
${box("blue", "Useful bedside checks from WHO", L(["Ask the patient to <b>look up</b>: a lid that does not lift fully is the first sign of paralysis.", "Count aloud on one breath, two numbers a second. A falling count means failing breathing.", "Belly moves out but chest does not: the chest muscles are paralysed.", "<b>A paralysed patient may be fully awake.</b> Fixed wide pupils and no reflexes do not prove brain death. Lift the lids, talk to them, and ask them to move a finger."]))}` },

{ id: "algorithm", title: "Which snake? The diagnostic flowchart", html: `
<p>Redrawn from the original. ${P(16)}</p>
${chart("Bhutan’s diagnostic algorithm", [s("History of snakebite"), a, d("Local signs? Pain, growing swelling, bruising, blisters or dead tissue"), a, b([
["Local signs", d("20-minute clotting test?"), b([
  ["Blood clots", d("Paralysis?"), b([["Clots, paralysis", e("Cobra")], ["Clots, no paralysis", s("Pit viper")]])],
  ["Blood does not clot", d("Paralysis?"), b([["No clot, paralysis", e("Russell’s viper")], ["No clot, no paralysis", e("Viper")]])]])],
["No local signs", d("Paralysis?"), b([["Paralysis", e("Bitten on land: krait")], ["No paralysis", ok("Non-venomous snake or dry bite")]])]])])}
${box("amber", "Two safety points that the chart leaves out", L(["<b>Do the clotting test in everyone</b>, also without swelling. The guideline’s own checklist on page 15 says so.", "“Non-venomous or dry bite” is a label for the <b>end</b> of 24 hours of watching, not for the first look. A krait bite may be painless and silent at first."]))}` },

{ id: "wbct", title: "The 20-minute whole blood clotting test", html: `
<p>${P(10, 11)}</p>
${chart("20WBCT, step by step", [s("Take a small, new or dry heat-cleaned tube of <b>ordinary glass</b>"), a, s("Add 2 mL of fresh blood from a vein"), a, s("Leave it completely still for 20 minutes at room temperature"), a, d("Tip it once. Has it clotted?"), a, b([
["Clotted = negative", ok("Clotting works for now"), s("Repeat as needed, and always if signs change")],
["Liquid, or a weak clot that breaks = positive", e("Venom has used up the clotting factors"), e("Viper bite: give antivenom")],
["Result does not fit the patient", s("Repeat beside blood from a healthy relative")]])])}
${box("red", "False results", L(["Plastic, polystyrene or polypropylene tube or syringe: blood may not clot even in a healthy person.", "Glass washed with <b>detergent</b>: the same mistake.", "WHO: a clotted test can miss early or mild clotting failure. If the patient is bleeding, do not wait for the test."]))}` },

{ id: "tests", title: "Other tests and what they mean", html: `
<p>${P(11, 13)}</p>
${tbl(["Test", "What it can show"], [
["Haemoglobin, haematocrit", "A short rise: leaking vessels. More often a fall: bleeding or broken red cells"],
["PT and INR", "INR over 1.2 means clotting failure, if the patient takes no blood thinner"],
["Platelets", "Low after viper bites"], ["White cells", "Early rise in neutrophils after any bite with venom"],
["Blood film", "Broken red cells (schistocytes): damage in small vessels"], ["Plasma colour", "Pink or brown: free haemoglobin or myoglobin"],
["AST and other liver enzymes, CK", "Raised by muscle damage. CK finds it early"],
["Electrolytes", "Muscle breakdown: high potassium and phosphate, low calcium and magnesium. Kidney failure: low bicarbonate. Krait: low sodium"],
["Kidney tests", "Kidney injury is common after bites that affect muscle or blood"],
["Blood gas", "Failing breathing or acidosis. <b>No arterial puncture if clotting may be abnormal</b>"],
["Urine", "Pink, red, brown or black; red cells and casts. <b>Protein is an early sign of kidney injury after Russell’s viper</b>"],
["ECG", "Fast or slow rhythm, ST and T changes, heart block, tall T waves of high potassium, heart attack"],
["Heart ultrasound", "Weak pumping in a shocked patient"], ["Chest X-ray", "Wet lungs, bleeding, fluid, pneumonia"], ["Ultrasound", "Vein clots, fluid or blood around the lungs or heart"], ["CT or MRI of the brain", "Bleeding or stroke"]])}
<p>Venom detection kits are still being developed and are not part of routine care.</p>` },

{ id: "firstaid", title: "First aid and transport", html: `
<p>${P(14)} and ${P(30)}</p>
${chart("In the first minutes", [s("Move away from the snake. Do not chase, kill or touch it"), a, s("Reassure. Lie the person down and keep them still"), a, s("Take off rings, bangles and tight clothes"), a, s("Splint or sling the bitten limb. In the community, not above the heart"), a, d("Is a tight band already on?"), a, b([["Yes", e("Leave it. Release only in hospital, with antivenom running and resuscitation ready")], ["No", ok("Do not tie one")]]), a, d("Could it be a cobra or krait, and are the pad or bandage and the skill at hand?"), a, b([["Yes", s("Consider a pressure pad or pressure bandage")], ["No", s("Splint only")]]), a, e("Call 112. Carry the patient to the nearest health centre. No walking")])}
<div class="pair">${box("green", "Do", L(["Wash with soap and water, gently", "Cover with clean cloth", "Vomiting: recovery position on the left side", "Give nothing to eat or drink"]))}
${box("red", "Do not", L(["Tie a tight tourniquet", "Cut, suck, rub or massage", "Put on ice, herbs, chemicals or stones", "Handle even a dead snake: a cut-off head can still bite"]))}</div>` },

{ id: "abcde", title: "On arrival: ABCDE", html: `
<p>${P(37, 40)}</p>
${tbl(["Step", "Look for", "Do"], [
["<b>A</b> Airway", "Swollen tongue or throat, hoarse voice, stridor, pooled saliva", "Head tilt and chin lift (jaw thrust if the neck may be injured; neutral head in an infant). Suction. Remove objects with forceps, <b>not fingers</b>. Oral airway measured from the corner of the mouth to the angle of the jaw"],
["<b>B</b> Breathing", "Look, listen and feel for 5 to 10 seconds. SpO₂ under 94%, tiredness, blue lips, gasping", "Oxygen. Breathing well: recovery position, check every 2 minutes. Not breathing well: bag and mask, then intubate"],
["<b>C</b> Circulation", "Pale, clammy, fast pulse, low pressure, refill over 2 seconds", "Two large drips (16 or 18 gauge). Ringer’s lactate or saline <b>1 L fast</b> (adult). Reassess; repeat if still shocked and not overloaded. After 2 L with bleeding: blood. Urinary catheter; aim for at least 0.5 mL/kg an hour"],
["<b>D</b> Disability", "AVPU: alert, voice, pain, unresponsive", "Correct oxygen, glucose, pressure and salts. Think of bleeding in the brain"],
["<b>E</b> Exposure", "The bite and the whole body", "Protect dignity and warmth"]])}
${box("red", "Breathe for the patient if", L(["No breath within 10 seconds (child 5, baby 2)", "Slow, shallow or gasping breaths", "Blue lips or tongue, or low oxygen", "Carbon dioxide high or climbing"]))}
<p>Leaking vessels with continued shock: a vasopressor. The guideline names ${dr("dopamine")}; use the <a href="#" data-to="dopamine">corrected drip table</a>.</p>` },

{ id: "indications", title: "Antivenom: who needs it", html: `
<p>${P(18)}. <b>Any one</b> of these is enough. Give it without delay.</p>
${tbl(["Venom in the body", "Venom in the limb"], [
[L(["<b>Nerves:</b> drooping lids, weak eye movements, paralysis", "<b>Clotting:</b> INR over 1.2, PT 4 to 5 seconds longer than the control, platelets under 100,000", "<b>Heart:</b> low pressure, shock, abnormal rhythm or ECG", "<b>Kidney:</b> little or no urine, rising urea or creatinine", "<b>Urine:</b> dark brown, or other proof of broken muscle or red cells", "Other laboratory proof of venom effects"]),
L(["Swelling past one major joint within <b>24 hours</b>", "Swelling of more than half the limb within <b>48 hours</b>, with no tourniquet", "Swollen nodes draining the limb, <b>with</b> other signs of venom in the body"])]])}
${chart("Give antivenom or wait?", [s("Snakebite, admitted. ABCDE done, clotting test done"), a, d("Any reason from the table?"), a, b([["Yes", e("Antivenom now"), s("No absolute contraindication")], ["No", ok("No antivenom now"), s("Repeat nerve, limb and clotting checks for at least 24 hours"), s("A new sign: go to “Yes”")]])])}
<p><b>No reason, no antivenom:</b> it carries a risk and is scarce. A past reaction to horse or sheep serum, or severe asthma or allergy, raises the risk: give it then only for venom in the body. ${P(24)}</p>` },

{ id: "antivenom", title: "Antivenom: how to give it", html: `
<p>${P(17, 21)}</p>
<h3>What it is</h3>
${L(["Antibodies from the plasma of horses, mules, donkeys or sheep.", "Bhutan imports the <b>polyvalent</b> freeze-dried product from India. It is made against <b>Indian cobra, common krait, Russell’s viper and saw-scaled viper</b>.", "Freeze-dried: keep below 25 °C, lasts about 5 years. Liquid: 2 to 8 °C, never frozen, 2 to 3 years."])}
<h3>Before you start</h3>
${O([`${adr("Adrenaline")} 1 in 1000 <b>under the skin</b>: adult 0.25 mL, child 0.005 mL/kg. <b>Not</b> for an adult with ischaemic heart disease or cardiovascular disease.`, "Draw up the full anaphylaxis dose and keep it at the bedside.", "No skin test, no test dose, no antihistamine or steroid to prevent reactions.", "IV only. Never into the bite; not into muscle."])}
<h3>Doses</h3>
${tbl(["Problem", "First dose", "Repeat", "Most"], [
["<b>Paralysis</b>", "10 vials in 100 to 400 mL saline or 5% dextrose, over 60 minutes", "10 vials if paralysis gets <b>worse</b> over the next 2 hours. Not worse: do not repeat", "<b>20 vials</b>"],
["<b>Bleeding or clotting</b>", "The same", "Test after 6 hours. Still abnormal: 5 vials over 60 minutes; repeat the cycle until blood clots. Still bleeding after 1 hour: the first dose again", "<b>30 vials</b>"],
["<b>Swelling</b>", "The same", "As for bleeding or clotting", "<b>30 vials</b>"]])}
<p><b>Children:</b> a snake injects the same venom into a child, so the dose is the same. <b>Watch every patient closely for at least 2 hours.</b></p>
${chart("From first dose to last", [s("Low-dose adrenaline under the skin; full dose ready"), a, e("10 vials IV over 60 minutes. Stay beside the patient"), a, d("Reaction?"), a, b([["Yes", e("Stop. Treat. Ask if still needed. Restart slowly")], ["No", ok("Finish the dose")]]), a, b([
["Paralysis", d("Worse over 2 hours?"), b([["Worse", e("10 vials more (total 20). Then stop")], ["Not worse", ok("No more. Support breathing")]])],
["Blood or limb", d("Bleeding after 1 hour?"), b([["Still bleeding", e("10 vials again")], ["Bleeding stopped", ok("No extra dose now")]]), d("Everyone: clotting test at 6 hours"), b([["Not clotted", e("5 vials, test again in 6 hours. Total at most 30")], ["Clotted", ok("Stop. Watch for return")]])]])])}
<h3>What should improve, and when</h3>
${tbl(["Problem", "Expect"], [["General illness", "Minutes to hours"], ["Low pressure", "30 to 60 minutes"], ["Fresh bleeding", "Stops in about 20 minutes"], ["Clotting", "About 6 to 8 hours"], ["Cobra paralysis", "May start to improve at 30 minutes"], ["Krait paralysis", "Slowly. It stops getting worse, but does not lift at once"], ["Dead tissue", "Does not recover, but should not spread"], ["Dark urine", "Clears within a few hours"]])}
${box("amber", "It can come back", "<p>Signs of venom rarely return within <b>24 to 48 hours</b> after good treatment. Keep checking.</p>")}
<h3>Bedside tool</h3><div class="calc" data-calc="snakeplan"></div>` },

{ id: "pitviper", title: "Pit vipers: the gap in the antivenom", html: `
<p>Green and mountain pit vipers live in Bhutan, but Bhutan’s antivenom is not made against them. The guideline gives no separate plan. WHO states that Indian polyvalent antivenom does not cover pit vipers.</p>
${chart("Likely pit viper: swelling, no paralysis", [s("Splint, pain relief, mark the swelling"), a, d("Clotting test, INR and platelets"), a, b([["Normal, swelling limited", ok("Watch at least 24 hours and repeat the tests")], ["Abnormal, bleeding, or fast swelling", e("Meets Bhutan’s criteria: antivenom, because the snake is seldom certain"), s("Expect a weak or absent response if it was a pit viper"), e("Refer early. Plasma for severe bleeding. Do not cut the limb for swelling alone")]])])}
<p>Thailand makes a specific green pit viper antivenom (WHO). Ask the referral hospital whether one can be obtained.</p>` },

{ id: "reactions", title: "Reactions to antivenom", html: `
<p>${P(22, 24)}</p>
${tbl(["", "Anaphylaxis", "Fever reaction", "Serum sickness"], [
["When", "0 to 180 minutes", "1 to 2 hours", "1 to 12 days, on average 7"],
["Cause", "Direct effect of the foreign protein", "Contamination in manufacture", "Immune complexes"],
["Signs", "Itchy scalp, rash, swollen face, vomiting, wheeze, stridor, cough, low pressure, fainting", "Chills, shaking, fever, low pressure; fits in children", "Fever, itch, rash, joint and muscle pain, swollen nodes, protein in urine, nerve or rarely brain involvement"],
["Treat", "<b>Stop. Adrenaline IM</b>", "Paracetamol. Go on unless the pressure is low", "Antihistamine; prednisolone if no better"]])}
<h3>Anaphylaxis</h3>
${chart("Anaphylaxis during antivenom", [e("STOP the antivenom"), a, e(`${adr("Adrenaline")} 1 in 1000 IM, outer thigh, through clothing if needed`), a, s("Oxygen, ABC, recovery position. Call for help. Never leave the patient"), a, d("Better after 5 minutes?"), a, b([
["Better", d("Is antivenom still needed?"), b([["Still needed", ok("Restart slowly for 10 to 15 minutes, watching closely; then normal rate until finished")], ["Not needed", s("Do not restart")]])],
["Not better", e("Repeat the dose, up to 2 more times"), d("Still ill?"), b([["Shock", e("Flat, legs up. Saline 1 to 2 L fast (adult). Adrenaline drip")], ["Breathless", e("Sit up at 45°. Oxygen and nebulised salbutamol")]])]])])}
${tbl(["Adrenaline 1 in 1000, IM", "Printed in the guideline", "0.01 mL/kg, worked example"], [["Under 12 months", "0.05 mL", "8 kg: 0.08 mL"], ["1 to under 6 years", "0.1 mL", "15 kg: 0.15 mL"], ["6 to under 12 years", "0.2 mL", "25 kg: 0.25 mL"], ["12 years and over", "0.5 mL", "0.5 mL is the most"]])}
${box("red", "Use the child’s weight", "<p>The guideline itself orders 0.01 mg/kg, which is 0.01 mL/kg, but its age table gives less to many children. Weigh the child. Never give more than 0.5 mL.</p>")}
<h3>Adrenaline drip for shock that does not respond (adult)</h3>
<p>${dr("adrenaline_inf", "Adrenaline")} 1 mg in 250 mL saline or 5% dextrose (4 micrograms/mL). Start at 1 to 4 micrograms a minute; at most 10. ${P(41)}</p>
${tbl(["Dose", "Micro-drip set, 60 drops/mL", "Pump"], [1, 2, 3, 4, 10].map(m => [`${m} microgram${m > 1 ? "s" : ""} a minute`, `${m * 15} drops a minute`, `${m * 15} mL an hour`]))}
<h3>Fever reaction</h3><p>${dr("paracetamol", "Paracetamol")}: adult 500 mg to 1 g every 4 to 6 hours, at most 4 g a day; child 10 to 15 mg/kg a dose. With shock, treat as anaphylaxis.</p>
<h3>Serum sickness</h3>${L([`${dr("promethazine", "Promethazine")}: adult 25 mg twice a day for 3 days. The child’s dose printed (0.25 mg/kg a day) looks like a copying error: see <a href="#" data-to="flags">errors</a>.`, `No better: ${dr("prednisolone")}: adult 5 mg every 6 hours, child 0.7 mg/kg a day in divided doses, for 5 to 7 days.`])}` },

{ id: "dopamine", title: "Dopamine drip: the corrected table", html: `
${box("red", "Do not use the chart printed in Annexure 3", `<p>${P(41, 42)} It multiplies mL an hour by the drops in 1 mL and calls the answer drops a <b>minute</b>. It is drops an <b>hour</b>. For 75 kg at 4 micrograms/kg/minute it prints 660 micro-drops a minute; the right number is <b>11</b>.</p>`)}
<p>${dr("dopamine", "Dopamine")} 400 mg in 250 mL 5% dextrose = 1,600 micrograms/mL. The table is our own calculation: mL an hour = dose × weight × 60 ÷ 1,600. With a micro-drip set, <b>drops a minute = mL an hour</b>. With an adult set (20 drops/mL), divide by 3.</p>
${tbl(["Weight", "1", "2", "3", "4", "5 micrograms/kg/minute"], WT.map(w => [`<b>${w} kg</b>`, ...[1, 2, 3, 4, 5].map(m => f1(dopa(m, w)) + " mL/h")]))}
<p>Example: 60 kg at 5 micrograms/kg/minute = ${f1(dopa(5, 60))} mL an hour = ${dpm(dopa(5, 60))} micro-drops or ${dpm(dopa(5, 60) / 3)} adult-set drops a minute.</p>
${L(["Range in the guideline: 2 to 5 micrograms/kg/minute, after fluid.", "Use a pump. Such small drop rates cannot be set safely by hand, above all in children.", "A second person checks the rate.", "WHO mixes 400 mg in <b>500 mL</b>, half as strong. Do not mix the two recipes."])}` },

{ id: "neuro", title: "Paralysis and breathing", html: `
<p>${P(24, 25)}. <b>Antivenom alone will not save a patient whose throat or breathing muscles are paralysed.</b></p>
${chart("Paralysis", [e("Drooping lids, double vision, weak neck, trouble swallowing or breathing"), a, d("No gag, pooled saliva, weak cough or hard breathing?"), a, b([["Yes", e("Protect the airway and ventilate now"), s("Then antivenom and neostigmine")], ["No", s("Antivenom 10 vials and watch the airway constantly")]]), a, s("Record lids, breathing and peak flow or one-breath count"), a, s(`${atr} IV first`), a, s(`${neo} IV or IM`), a, d("Better in 30 to 60 minutes?"), a, b([["Yes", ok("Go on with neostigmine and atropine until full recovery")], ["No, after 3 doses", e("Probably krait. Stop neostigmine. Go on ventilating")], ["Twitching or slow pulse", e("Stop. Give atropine for a slow pulse")]])])}
${tbl(["Drug", "Adult", "Child"], [
[`<b>First:</b> ${atr}`, "0.3 to 0.6 mg IV", "0.02 mg/kg IV, at most 0.6 mg"],
[`<b>Then:</b> ${neo}`, "0.01 mg/kg, at most 0.5 mg, IV or IM, every 30 minutes until better", "0.025 to 0.04 mg/kg, at most 0.5 mg, IV or IM, every 30 minutes until better"],
["<b>If it works:</b> neostigmine with atropine", "0.5 to 2.5 mg every 1 to 3 hours; at most 10 mg in 24 hours", "0.01 to 0.04 mg/kg every 2 to 4 hours"],
["<b>Or by mouth,</b> if swallowing is safe", "Neostigmine 15 mg four times a day with atropine 0.6 mg twice a day", "No dose given"]])}
${box("blue", "WHO adds", L(["Intubate for: near arrest; weak neck with shallow or paradoxical breathing; stridor; SpO₂ under 90% on high-flow oxygen; rising carbon dioxide.", "A laryngeal mask or i-gel is quicker to learn, but protects the lungs less well.", "<b>Sedate and talk to a ventilated patient:</b> they can hear and feel everything.", "Protect the eyes, turn the patient, feed and prevent tube blockage.", "Relatives squeezing a bag have kept patients alive for days or weeks where there was no ventilator."]))}` },

{ id: "bleeding", title: "Bleeding and clotting failure", html: `
<p>${P(26)}. Venom switches on clotting and uses up the clotting factors (venom-induced consumption coagulopathy). <b>Antivenom is the treatment.</b></p>
${chart("Blood that does not clot", [e("Antivenom 10 vials"), a, s("Test every 6 hours; repeat antivenom until clotting stays normal"), a, d("Severe bleeding that goes on, or urgent surgery?"), a, b([["No", ok("No blood products needed")], ["Yes, antivenom already given", e(`${ffp} 10 to 15 mL/kg over 30 to 60 minutes, within 4 hours of antivenom`), s("Or cryoprecipitate, platelets or fresh whole blood"), s("Goal: INR under 2.0 at 6 hours")]])])}
${L(["Example: 60 kg needs 600 to 900 mL of plasma.", "Plasma given very early, less than 6 to 8 hours after the bite, is less likely to work.", "Poor response: the plasma may have been badly stored or thawed more than 24 hours before.", "No injections into muscle or under the skin while blood does not clot, apart from the single small adrenaline dose and adrenaline for anaphylaxis. Use one drip line for samples."])}
${box("red", "Never", `<p>${dr("heparin_ufh", "Heparin")}: it does not stop venom and causes bleeding. ${dr("tranexamic_acid", "Tranexamic acid")} and other antifibrinolytics: not effective here.</p>`)}` },

{ id: "kidney", title: "Kidney injury, dark urine and high potassium", html: `
<p>${P(26, 28)}</p>
<h3>Recognise it</h3>${L(["Urine under 0.5 mL/kg an hour for 6 hours, <b>or</b>", "creatinine up by 0.3 mg/dL or more within 48 hours, <b>or</b>", "creatinine 1.5 times the usual level or more within 7 days."])}
<p>Measure urine every hour. Check urea, creatinine and electrolytes daily; pH, bicarbonate, calcium and phosphate if possible.</p>
${chart("Little urine after snakebite", [d("Dry? Pressure falls on sitting up, or improves with leg raising"), a, b([["Yes", s("Saline 250 to 500 mL over 1 hour; look for overload; repeat if needed")], ["No", s("No extra fluid")]]), a, s(`${dr("furosemide", "Furosemide")} once, 1 to 1.5 mg/kg IV (60 kg: 60 to 90 mg)`), a, d("Urine in the next 2 hours?"), a, b([["200 mL or more", ok("Go on with fluids and hourly urine")], ["Under 200 mL", e("No more furosemide. Refer for dialysis")]])])}
<h3>High potassium</h3><p>Guideline: above 7 mmol/L or ECG changes (tall T, long PR, lost P, wide QRS). WHO: above 6.5.</p>
${O([`${dr("calcium_gluconate", "Calcium gluconate")} 10%: 10 mL IV over 2 minutes with ECG if possible; up to 3 times.`, `${dr("insulin_glucose", "Insulin with glucose")}: 10 units soluble insulin with 50 mL of 50% dextrose IV.`, `${dr("sodium_bicarbonate", "Sodium bicarbonate")} 8.4%: 40 mL, slowly IV. It can cause very low calcium and fits. Flush the line: it must not mix with calcium.`, `${dr("salbutamol", "Salbutamol")} inhaled, 10 to 15 mg.`])}
<h3>Dialysis</h3>${L(["Confusion or pericarditis from uraemia", "Fluid overload that does not respond to diuretics", "Potassium above 7 mmol/L or ECG changes", "Acidosis with symptoms", "Supporting numbers only: urea over 130 mg/dL, creatinine over 4 mg/dL, or in one day a rise of urea by 30 mg/dL, creatinine by 1 mg/dL or potassium by 1 mmol/L, or a fall of bicarbonate by more than 2 mmol/L. <b>Numbers alone are not a reason.</b>"])}
<h3>Forced alkaline diuresis, as printed</h3>
<p>For adults, in the first 24 hours, if urine stays low or the dipstick is positive for blood. ${P(27)}</p>
${tbl(["Step", "Give IV", "Over"], [["1", "Furosemide 40 mg", "At once"], ["2", "Saline 500 mL with 20 mL sodium bicarbonate", "20 minutes"], ["3", "Ringer’s lactate 500 mL with 20 mL sodium bicarbonate", "20 minutes"], ["4", "5% dextrose 500 mL with 10 mL potassium chloride", "90 minutes"], ["5", "Mannitol 150 mL", "20 minutes"]])}
<p>One cycle takes 2 hours 30 minutes; expected urine 3 mL a minute. A response: up to 3 cycles. No response to furosemide: stop and refer for dialysis.</p>
${box("red", "Senior decision only", L(["<b>Potassium chloride can kill</b> a patient with muscle breakdown or failing kidneys. Know the potassium first.", "About 1.65 L goes in within 2½ hours: danger of wet lungs if no urine follows.", "The claim that it prevents dialysis in over 75% has no reference, and WHO does not describe this cycle.", "The strength of the bicarbonate, potassium chloride and mannitol is not printed."]))}` },

{ id: "wound", title: "The bitten limb", html: `
<p>${P(28, 30)}</p>
${L(["Rest in the most comfortable position, slightly raised. Wash with chlorhexidine or povidone iodine.", `Pain: ${dr("paracetamol")}. Hospital, with great caution: ${dr("morphine")} or ${dr("pethidine")}. <b>No aspirin or anti-inflammatory drugs.</b>`, `<b>Antibiotics only for infection:</b> ${dr("coamoxiclav", "co-amoxiclav")}, ${dr("piptazo", "piperacillin–tazobactam")}, ${dr("ciprofloxacin")} or a third-generation cephalosporin such as ${dr("ceftriaxone")}.`, "Dead tissue: surgical cleaning, later perhaps a skin graft.", `<b>Tetanus:</b> ${dr("td_vaccine", "tetanus toxoid")} IM, but only <b>after clotting is normal</b>.`])}
<h3>Compartment syndrome</h3>
${chart("Tense, painful limb", [s("Pain out of proportion, pain on stretching, tingling, pale, weak, no pulse"), a, s("Measure the pressure in the compartment if you can"), a, s("Antivenom may lower the swelling and the pressure"), a, d("Is clotting normal?"), a, b([["No", e("Do not cut: the patient may bleed to death. Correct clotting first")], ["Yes, and the syndrome is proven", e("Surgeon: fasciotomy")], ["Yes, swelling only", ok("No surgery")]])])}
<p>WHO: also needs a pressure above 40 mmHg in adults. A pulse that can be felt does not exclude it.</p>` },

{ id: "special", title: "Children, pregnancy and breastfeeding", html: `
${tbl(["Who", "What changes"], [
["Children", "<b>Same antivenom dose.</b> By weight: adrenaline, atropine, neostigmine, paracetamol. Keep the fluid volume small (WHO: about 5 mL/kg). Fever reactions can cause fits"],
["Pregnancy", "Antivenom is given. Watch for fetal distress, contractions, vaginal bleeding and threatened miscarriage. WHO: adrenaline is safe; anaphylaxis itself can end the pregnancy"],
["Breastfeeding", "Go on breastfeeding"],
["Heart or vessel disease (adult)", "Leave out the small preventive adrenaline dose. <b>Do not withhold adrenaline in anaphylaxis</b>"],
["Past serum reaction, severe asthma or allergy", "Antivenom only for venom in the body, with full preparation"],
["On blood thinners", "INR and clotting tests may mislead"]])}
<h3>Worked example: a child of 15 kg</h3>
${tbl(["Drug", "Dose"], [["Antivenom", "10 vials"], ["Adrenaline before antivenom, under the skin", "0.075 mL (0.005 mL/kg)"], ["Adrenaline for anaphylaxis, IM", "0.15 mL (0.01 mL/kg)"], ["Atropine", "0.3 mg IV (0.02 mg/kg)"], ["Neostigmine", "0.375 to 0.5 mg (0.025 to 0.04 mg/kg, at most 0.5 mg)"], ["Paracetamol", "150 to 225 mg a dose"]])}` },

{ id: "medicines", title: "All medicines and doses", html: `
<p>Tap a name to open its drug card.</p>
${tbl(["Medicine", "Adult", "Child", "Remember"], [
[asv("Antivenom, polyvalent"), "10 vials IV over 60 minutes", "The same", "Most: 20 for paralysis, 30 for bleeding"],
[adr("Adrenaline") + " before antivenom", "0.25 mL of 1 in 1000 under the skin", "0.005 mL/kg", "Not with heart or vessel disease"],
[adr("Adrenaline") + " for anaphylaxis", "0.5 mL of 1 in 1000 IM", "0.01 mL/kg, at most 0.5 mL", "Repeat after 5 minutes, twice"],
[dr("adrenaline_inf", "Adrenaline drip"), "1 to 4 micrograms a minute, at most 10", "Not given", "1 mg in 250 mL"],
[dr("dopamine", "Dopamine"), "2 to 5 micrograms/kg/minute", "Not given separately", "Corrected table only"],
[dr("atropine", "Atropine"), "0.3 to 0.6 mg IV", "0.02 mg/kg, at most 0.6 mg", "Always before neostigmine"],
[dr("neostigmine", "Neostigmine"), "0.01 mg/kg, at most 0.5 mg", "0.025 to 0.04 mg/kg, at most 0.5 mg", "Stop after 3 doses without benefit"],
[dr("blood_products", "Fresh frozen plasma"), "10 to 15 mL/kg", "Not given separately", "After antivenom"],
[dr("furosemide", "Furosemide"), "1 to 1.5 mg/kg once", "Not given separately", "After fluid"],
[dr("paracetamol", "Paracetamol"), "500 mg to 1 g, at most 4 g a day", "10 to 15 mg/kg a dose", "No NSAID"],
[dr("promethazine", "Promethazine"), "25 mg twice a day for 3 days", "See errors", "Serum sickness"],
[dr("prednisolone", "Prednisolone"), "5 mg every 6 hours", "0.7 mg/kg a day, divided", "5 to 7 days"],
[dr("calcium_gluconate", "Calcium gluconate 10%"), "10 mL over 2 minutes, up to 3 times", "Not given", "High potassium"],
[dr("insulin_glucose", "Insulin with glucose"), "10 units with 50 mL of 50% dextrose", "Not given", "Watch glucose"],
[dr("sodium_bicarbonate", "Sodium bicarbonate 8.4%"), "40 mL slowly", "Not given", "Can lower calcium"],
[dr("salbutamol", "Salbutamol"), "10 to 15 mg inhaled", "Not given", "High potassium"]])}` },

{ id: "levels", title: "Who does what, and when to refer", html: `
<p>${P(30, 32)}</p>
${tbl(["Place", "Do"], [
["<b>Village</b>", "First aid, call 112, quick and safe transport. Discourage tourniquets, cuts, ice, herbs"],
["<b>Health centre</b>", "ABCDE, history, clotting test if possible, paracetamol, wound care, left-side position, fluid for shock, mark the swelling. Leave a tourniquet on. <b>Meets the antivenom criteria: refer</b>"],
["<b>Hospital without specialist care</b>", "Everything above, blood tests, ECG, X-ray, <b>antivenom</b>, tube or laryngeal mask and ventilation, transfusion, dialysis if available, early exercises"],
["<b>Referral hospital</b>", "ICU, surgery and skin grafts, cultures, CT, urgent dialysis, plasma and other blood products, physiotherapy"]])}
${box("amber", "Refer to a higher centre", L(["Needs breathing support, or paralysis is getting worse", "Bleeding goes on after enough antivenom", "Kidney injury is getting worse", "Needs surgery for dead tissue or fasciotomy", "Heart failure or chronic kidney disease"]))}
<p><b>Before the ambulance leaves:</b> airway safe, limb splinted, drip in, adrenaline ready, times and doses written down, hospital phoned.</p>` },

{ id: "after", title: "Going home, late effects and prevention", html: `
<p>${P(32, 34)}</p>
${L(["Keep the limb in a useful position. Start simple exercises in hospital and give a written exercise plan.", "<b>Review 7 days after discharge.</b>"])}
${box("red", "Come back at once for", L(["Bleeding", "More pain or swelling", "Trouble breathing or drooping lids", "Confusion", "Fever, rash or joint pain within 12 days of antivenom"]))}
<h3>Late effects</h3>${L(["<b>Limb:</b> chronic ulcer, bone infection, stiff joints, amputation, cancer in an old ulcer", "<b>Kidney:</b> chronic kidney disease", `<b>Hormones:</b> pituitary failure or diabetes insipidus after Russell’s viper: tiredness, loss of periods, libido or body hair, low thyroid (<a href="#/d/hypopituitarism">hypopituitarism</a>)`, "<b>Brain:</b> disability after bleeding or stroke", "<b>Mind:</b> WHO adds depression, anxiety and post-traumatic stress"])}
<h3>Prevent the next bite</h3>${L(["Boots and protective clothes in fields and forest.", "Extra care after rain, in floods, at harvest and at night.", "Keep the house surroundings clean and clear; keep children away from snake places.", "Do not kill or play with snakes. Do not touch a dead one.", "A bed net protects against bites while asleep (study in Nepal, cited by WHO)."])}` },

{ id: "compare", title: "Bhutan compared with WHO and others", html: `
<p>Main comparison: WHO South-East Asia 2016, on which Bhutan’s guideline is largely based. MSD Manual, trials and the UK anaphylaxis guideline are added where they help. Use the buttons to show only the differences.</p>
<!--cmp-->
<h3>What WHO adds that Bhutan’s guideline does not cover</h3>
${tbl(["Subject", "WHO 2016"], [
["Late antivenom", "Still worth giving days after the bite, and for two weeks or more if blood does not clot"],
["Expired antivenom", "Recently expired product may be used in severe cases if there is no other, if stored well. <b>Not</b> if cloudy or with particles"],
["Antivenom IM", "Only if nobody can give it IV and the journey takes hours: outer thighs, 5 to 10 mL a site, never the buttock"],
["Shock that does not respond", "Think of sudden pituitary failure after Russell’s viper: check glucose, give hydrocortisone"],
["Slow pulse with low pressure", "Atropine"],
["Urine recovery phase", "5 to 10 L a day is possible: replace salt and water, watch for low potassium"],
["Venom spat in the eye", "Rinse at once with plenty of water. Rule out a corneal scratch, then antibiotic drops. <b>No steroid drops, no antivenom in the eye</b>"],
["Tubes in clotting failure", "Stomach tube by mouth, not nose. Avoid neck, chest and groin veins"]])}` },

{ id: "flags", title: "Errors and unclear points in the original", html: `
${tbl(["Page", "What is printed", "Problem", "Safer"], [
["41–42", "Dopamine drops per minute", "They are drops per <b>hour</b>: about 60 times too fast", "Corrected table and a pump"],
["23", "Child adrenaline by age", "Lower than the guideline’s own 0.01 mg/kg for many children", "Weigh: 0.01 mL/kg, at most 0.5 mL"],
["24", "Promethazine, child 0.25 mg/kg a day", "WHO prints this figure for <b>chlorphenamine</b>, another drug", "Check the drug card; avoid under 2 years"],
["24", "Paracetamol, child up to 100 mg/kg a day", "WHO 2016 prints the same, but it is above usual limits", "10 to 15 mg/kg a dose, at most 4 doses a day, unless a senior decides otherwise"],
["18", "“PT 4–5 seconds”", "Words are missing. WHO: 4 to 5 seconds <b>longer than the control</b>", "Use the full rule"],
["16", "Clotting test only if there is swelling", "Page 15 asks for it in the general assessment", "Test everyone"],
["20, 21", "Repeat the clotting test after 6 hours; elsewhere after 4 to 6", "Two times", "Decide on repeat antivenom at 6 hours"],
["27", "250 to 500 mL over 1 hour, then “two litres over one hour”", "Four to eight times more", "Small amounts, look again each time"],
["27", "Forced alkaline diuresis", "No source, no drug strengths, contains potassium", "Senior decision only"],
["28, 30", "Raise the limb in hospital; not above the heart in the community", "Can look like a contradiction", "Level during transport, slightly raised in hospital"],
["1, 4", "Text says some species “may well occur”; the table lists them as common snakes of Bhutan", "Uncertain records", "Treat the signs, not the list"],
["3", "Pit viper subfamily (Crotalinae) labelled “Vipers”; colubrids “lack venomous fangs”", "The red-necked keelback in that group is listed as venomous", "Do not dismiss a keelback bite"],
["9", "Last column headed “Total”", "It lists heart and circulation signs", "Read as “Heart and circulation”"]])}
<p>The Standard Treatment Guidelines 2024 (1.4.17) differ in two points: they say to remove a tourniquet, and to put the 10 vials in 200 mL over 1 hour. The volume fits this guideline’s range. For the tourniquet, follow this guideline.</p>` },

{ id: "flows", title: "The whole pathway in flowcharts", html: `
<h3>1. From the bite to going home</h3>
${chart("Snakebite: complete pathway", [s("Bite. First aid, splint, call 112, carry"), a, s("Health centre or hospital: ABCDE"), a, d("Airway, breathing or circulation failing?"), a, b([["Yes", e("Resuscitate first")], ["No", s("Go on")]]), a, s("Four questions. Mark the swelling. Check lids, blood, limb, urine"), a, s("20-minute clotting test, INR, platelets, creatinine, potassium, urine, ECG"), a, d("Any reason for antivenom?"), a, b([
["No", ok("Admit at least 24 hours; repeat checks"), d("New sign while watching?"), b([["New sign", e("Antivenom")], ["No new sign", ok("Home with advice")]])],
["Yes, health centre", e("Refer at once; keep the airway safe on the way")],
["Yes, hospital", e("Small adrenaline dose, then 10 vials over 60 minutes"), s("Watch at least 2 hours")]]), a, b([
["Paralysis", s("Airway. Atropine and neostigmine"), e("Worse in 2 hours: 10 more, most 20")],
["Bleeding or clotting", s("Test at 6 hours"), e("Not clotted: 5 more, most 30")],
["Kidney", s("Fluid, one furosemide dose"), e("Under 200 mL in 2 hours: dialysis")],
["Limb", s("Clean, rest, slightly raised"), e("No fasciotomy before clotting is normal")]]), a, ok("Stable: tetanus toxoid when clotting is normal, exercises, review after 7 days")])}
<h3>2. The clock</h3>
${tbl(["Time", "Do"], [["0 minutes", "ABCDE, drip, clotting test started, ECG, mark the swelling"], ["20 minutes", "Read the clotting test; decide on antivenom"], ["During the 60-minute drip", "Stay at the bedside; adrenaline ready"], ["1 hour after the dose", "Still bleeding: repeat the first dose"], ["2 hours", "Paralysis worse: 10 more vials. End of closest watching if well"], ["6 hours", "Clotting test: 5 more vials if not clotted; repeat every 6 hours"], ["24 hours", "Earliest discharge for a patient who never showed signs"], ["24 to 48 hours", "Watch for return of venom signs"], ["1 to 12 days", "Serum sickness"], ["7 days after discharge", "Review"]])}
<h3>3. No antivenom, or a snake it does not cover</h3>
${chart("Support without antivenom (WHO)", [b([["Paralysis", s("Ventilate, by hand if needed"), s("Always try neostigmine")], ["Bleeding", s("Strict bed rest, no IM injections"), s("Plasma, cryoprecipitate and platelets, or fresh whole blood")], ["Shock", s("Fluid, then vasopressor"), s("Atropine for a slow pulse")], ["Kidney or dark urine", s("Fluid, correct acidosis"), s("Dialysis")]]), a, ok("Full recovery is possible. Arrange transfer at the same time")])}` },

{ id: "images", title: "Images", html: `
<div class="pair">
${fig({ title: "Russell's viper", src: "images/russells-viper.jpg", mod: "Photograph", ctx: "Viper", loc: "—", find: "Brown, with chains of dark oval spots", interp: "Clotting failure, kidney injury, shock, sometimes drooping lids", by: "Hopeland", page: "https://commons.wikimedia.org/wiki/File:Daboia_russelii_142066935.jpg", lic: "CC BY 4.0" })}
${fig({ title: "Common krait", src: "images/common-krait.jpg", mod: "Photograph", ctx: "Elapid", loc: "—", find: "Glossy black with thin white bands", interp: "Painless night bite, later paralysis", by: "Chayant Gonsalves", page: "https://commons.wikimedia.org/wiki/File:Bungarus_caeruleus_160434547.jpg", lic: "CC BY 4.0" })}
</div>
${fig({ title: "White-lipped green pit viper", src: "images/green-pit-viper.jpg", mod: "Photograph", ctx: "Pit viper", loc: "—", find: "Bright green tree snake", interp: "Swelling, sometimes clotting failure; not covered by Indian antivenom", by: "Abu Hamas", page: "https://commons.wikimedia.org/wiki/File:Trimeresurus_albolabris_89712044.jpg", lic: "CC BY-SA 4.0" })}
<p>Pictures of the snakes found in Bhutan are in the original, pages 5 and 6.</p>` },

{ id: "qa", title: "Questions and answers", html: `
<h3>First aid</h3>
${qa("Student", "What are the main steps of first aid?", "Reassure, keep still, remove rings, splint the limb, call 112 and carry the person to care.")}
${qa("Student", "Why must the person not walk?", "Muscle movement pushes venom through the lymph vessels into the blood.")}
${qa("Student", "Name five harmful first-aid practices.", "Tight tourniquet, cutting, sucking, ice, and herbs or chemicals. Massage and chasing the snake are harmful too.")}
${qa("Intern", "A patient arrives at a health centre with a tight cloth band. What do you do?", "Leave it on. Release it only where resuscitation is ready and antivenom has been started. Sudden collapse can follow release.")}
${qa("Intern", "When is a pressure pad or bandage considered?", "When a cobra or krait bite cannot be excluded and you have the equipment and skill. WHO prefers the pressure pad.")}
${qa("Student", "The snake is dead. Is it safe to pick up?", "No. Even a cut-off head can inject venom.")}
<h3>Recognising the snake and the danger</h3>
${qa("Student", "Which four questions come first?", "Where were you bitten? When, and what were you doing? Did you see the snake? How do you feel now?")}
${qa("Student", "How do you do the 20-minute clotting test?", "2 mL of fresh venous blood in a dry, plain glass tube. Leave it still for 20 minutes, then tip once. Liquid blood or a weak clot is positive.")}
${qa("Intern", "What does a positive test mean?", "Venom has used up fibrinogen. It points to a viper, argues against a cobra or krait, and is a reason for antivenom.")}
${qa("Intern", "Give two causes of a false positive test.", "A plastic tube, and a glass tube washed with detergent. Repeat with blood from a healthy person beside it.")}
${qa("Doctor", "The first test clotted. Can the patient go home?", "No. Early clotting failure can be missed, and paralysis may come later. Watch for at least 24 hours and repeat the test.")}
${qa("Student", "What is the earliest sign of paralysis?", "Drooping eyelids. Ask the patient to look up.")}
${qa("Intern", "Bitten asleep on the floor, no swelling, drooping lids at dawn. Which snake?", "A krait. Give antivenom and prepare to ventilate.")}
${qa("Intern", "Swelling, blood that does not clot, and drooping lids. Which snake?", "Russell’s viper. Look for shock and kidney injury.")}
${qa("Intern", "Swelling and paralysis, with blood that clots. Which snake?", "Cobra or king cobra.")}
${qa("Doctor", "Why is protein in the urine important after a viper bite?", "It is an early sign of kidney injury from Russell’s viper.")}
${qa("Doctor", "Which common blood test must be avoided if clotting may be abnormal?", "Arterial blood gas by arterial puncture.")}
<h3>Antivenom</h3>
${qa("Student", "Which snakes is Bhutan’s antivenom made against?", "Indian cobra, common krait, Russell’s viper and saw-scaled viper.")}
${qa("Intern", "Name the reasons to give antivenom.", "Paralysis; clotting failure or platelets under 100,000; shock, abnormal rhythm or ECG; kidney injury; dark urine; swelling past a major joint in 24 hours or over half the limb in 48 hours.")}
${qa("Student", "How much antivenom does a child of 12 kg need first?", "10 vials, the same as an adult. The snake injects the same amount of venom.")}
${qa("Intern", "Which medicine is given before antivenom, and how?", "Adrenaline 1 in 1000 under the skin: adult 0.25 mL, child 0.005 mL/kg. Not in an adult with ischaemic heart disease or cardiovascular disease.")}
${qa("Intern", "Should you do a skin test, or give hydrocortisone to prevent a reaction?", "Neither. A skin test does not predict reactions and delays treatment. Steroids and antihistamines do not prevent early reactions.")}
${qa("Intern", "Paralysis is the same 2 hours after 10 vials. Repeat?", "No. Repeat only if it is getting worse, and not beyond 20 vials. Look after the breathing.")}
${qa("Intern", "Blood does not clot 6 hours after 10 vials. What now?", "5 more vials over 60 minutes, and test again after 6 hours. The most is 30 vials.")}
${qa("Doctor", "How many vials has a patient had after the first dose and four repeat cycles for clotting failure?", "10 + (4 × 5) = 30 vials, the ceiling.")}
${qa("Doctor", "Gums still bleed 1 hour after the first dose. What now?", "Repeat the first dose, 10 vials.")}
${qa("Doctor", "Why may antivenom fail after a green pit viper bite?", "It is not made against pit vipers. Support the patient, treat bleeding and refer early.")}
${qa("Doctor", "Is a patient bitten three days ago, with blood that does not clot, too late for antivenom?", "No. WHO advises it for as long as the clotting failure lasts.")}
${qa("Doctor", "Signs disappear, then blood stops clotting again on day 2. Why?", "Venom is still being absorbed from the bite, or returns from the tissues. Signs can recur within 24 to 48 hours.")}
<h3>Reactions</h3>
${qa("Intern", "Itching scalp and cough 15 minutes into the drip. First two actions?", "Stop the antivenom. Give adrenaline 1 in 1000 into the outer thigh: adult 0.5 mL, child 0.01 mL/kg.")}
${qa("Intern", "How much IM adrenaline for a 20 kg child?", "0.2 mL of 1 in 1000 (0.01 mL/kg).")}
${qa("Doctor", "The patient has recovered from anaphylaxis. May antivenom go on?", "Yes, if it is still needed. Restart slowly for 10 to 15 minutes with close watching, then the normal rate.")}
${qa("Doctor", "How do you make the adrenaline drip, and what is 2 micrograms a minute?", "1 mg in 250 mL. Two micrograms a minute is 30 micro-drops a minute, or 30 mL an hour.")}
${qa("Intern", "Shaking and fever 90 minutes after the start, normal pressure. What is it?", "A fever (pyrogenic) reaction. Give paracetamol and go on. If the pressure is low, treat as anaphylaxis.")}
${qa("Intern", "Fever, itch and joint pain on day 8. What is it?", "Serum sickness. Antihistamine first, then prednisolone if no better.")}
${qa("Doctor", "Why must the printed dopamine chart not be used?", "Its drops per minute are really drops per hour, so the drip would run about 60 times too fast.")}
<h3>Paralysis, bleeding, kidney and limb</h3>
${qa("Intern", "Which signs mean the airway must be protected now?", "No gag reflex, pooled saliva, weak cough, or hard breathing.")}
${qa("Intern", "Why is atropine given before neostigmine?", "To block neostigmine’s effects outside the muscles, above all a slow pulse.")}
${qa("Doctor", "Neostigmine test dose for a 60 kg adult?", "0.01 mg/kg is 0.6 mg, but the limit is 0.5 mg. Give 0.5 mg after atropine 0.3 to 0.6 mg.")}
${qa("Doctor", "No change after 3 doses of neostigmine. What does it mean?", "Probably a krait. Stop neostigmine and go on ventilating.")}
${qa("Doctor", "A paralysed patient has fixed pupils and no reflexes. Brain dead?", "Do not assume so. Venom can paralyse everything while the patient is fully awake.")}
${qa("Doctor", "When is plasma given, and how much?", "After antivenom, for severe bleeding that goes on or before urgent surgery: 10 to 15 mL/kg over 30 to 60 minutes.")}
${qa("Student", "Why are heparin and tranexamic acid not used?", "Heparin does not stop the venom and causes bleeding. Antifibrinolytics are not effective in snakebite.")}
${qa("Doctor", "Only 120 mL of urine in 2 hours after fluid and furosemide. Next?", "No more furosemide. Refer for dialysis.")}
${qa("Doctor", "Wide QRS and tall T waves after a Russell’s viper bite. First drug?", "Calcium gluconate 10%, 10 mL IV over 2 minutes, before any laboratory result.")}
${qa("Doctor", "Name the danger in forced alkaline diuresis.", "Potassium chloride with failing kidneys, fluid overload and low calcium from bicarbonate. Senior decision only.")}
${qa("Student", "Which pain killers are avoided?", "Aspirin and anti-inflammatory drugs such as ibuprofen and diclofenac: they add to bleeding.")}
${qa("Intern", "When is tetanus toxoid given?", "After clotting is normal, because it is an injection into muscle.")}
${qa("Intern", "Does every snakebite need an antibiotic?", "No. Only signs of infection. WHO adds a wound that was cut or is necrotic.")}
${qa("Doctor", "Tense, painful leg and blood that does not clot. Operate?", "Not yet. Correct clotting first, measure the pressure, and operate only for a proven compartment syndrome.")}
<h3>Cases</h3>
${qa("Case", "A farmer of 35, bitten on the foot in a paddy field in Samtse 3 hours ago. Swelling to the knee, bleeding gums, blood not clotted at 20 minutes. Your plan?", O(["Likely a viper; Russell’s viper is possible.", "ABCDE, one drip, creatinine, potassium, urine, ECG, hourly urine.", "Adrenaline 0.25 mL under the skin if no heart or vessel disease; full dose ready.", "10 vials IV over 60 minutes.", "Still bleeding at 1 hour: 10 vials again. Clotting test at 6 hours: 5 more vials if needed.", "No IM injection, no NSAID, no heparin. Tetanus toxoid later."]))}
${qa("Case", "A girl of 6 years, 20 kg, wakes at 4 am with belly pain, drooping lids and a weak voice. No bite mark. Your plan?", O(["Think of a krait. A missing bite mark does not exclude it.", "Airway first: suction, left side, oxygen, bag and mask ready. Early call to a hospital that can ventilate.", "Adrenaline 0.1 mL under the skin, then 10 vials in a small volume (WHO: about 5 mL/kg, here 100 mL).", "Atropine 0.4 mg IV, then neostigmine 0.5 mg (0.025 mg/kg).", "No answer after 3 doses: stop and ventilate. Recovery is likely if she is ventilated."]))}
${qa("Case", "A man of 50 with past heart attack needs antivenom. What changes?", "Leave out the small preventive adrenaline dose. Give antivenom as usual, with full monitoring. If he develops anaphylaxis, he still gets adrenaline 0.5 mL IM.")}
${qa("Case", "A woman in the 30th week of pregnancy has blood that does not clot after a bite. What do you do?", "Treat her with the same antivenom dose. Watch the baby’s heart, contractions and vaginal bleeding, and involve the maternity team early.")}
${qa("Case", "A boy bitten on the finger by a green snake: swollen hand, clotting normal, well. Antivenom?", "Not now by Bhutan’s criteria. Splint, treat pain, mark the swelling, and repeat tests for at least 24 hours. Swelling past the wrist or elbow, or clotting failure: act and refer.")}
<h3>Bhutan and international guidance</h3>
${qa("Doctor", "Name three clear differences between Bhutan and WHO.", "Repeat dose for clotting failure: 5 vials against the full first dose. Repeat for paralysis: after 2 hours against about 1 hour. Neostigmine test dose in adults: 0.01 against 0.02 mg/kg.")}
${qa("Doctor", "Name three points on which they agree.", "No tourniquet; the same antivenom dose for children and adults; small adrenaline dose first, with no steroid or antihistamine.")}
${qa("Doctor", "What does WHO say when there is no antivenom?", "Support works: ventilate, try neostigmine, give plasma or fresh blood, treat shock and dialyse.")}` },

{ id: "refs", title: "References and original PDF", html: `
<p><a class="btn primary" href="${PDF}" target="_blank" rel="noopener">Open the original guideline (PDF)</a></p>
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National Guideline for the Management of Snakebites. 2024. 52 pages. <a href="${PDF}" target="_blank" rel="noopener">PDF in this app, with outline</a>. <a href="https://moh.gov.bt/wp-content/uploads/2025/05/National-Guideline-for-the-Management-of-Snakebite-2024_Designed.pdf" target="_blank" rel="noopener">Ministry website</a></li>
<li id="ref-2">WHO Regional Office for South-East Asia. Guidelines for the management of snakebites, 2nd edition. 2016. <a href="https://iris.who.int/server/api/core/bitstreams/203cc3ab-107a-4ae6-9794-c477ed559ab3/content" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">Dose of antivenom for neurotoxic snakebite: randomised trial in Nepal. PLoS Negl Trop Dis 2017. <a href="https://doi.org/10.1371/journal.pntd.0005612" target="_blank" rel="noopener">Open</a></li>
<li id="ref-4">The 20-minute whole blood clotting test: systematic review. PLoS Negl Trop Dis 2021. <a href="https://doi.org/10.1371/journal.pntd.0009657" target="_blank" rel="noopener">Open</a></li>
<li id="ref-5">Knowledge of health workers on snakebite in Bhutan. PLoS Negl Trop Dis 2020. <a href="https://doi.org/10.1371/journal.pntd.0008793" target="_blank" rel="noopener">Open</a></li>
<li id="ref-6">MSD Manual Professional. Snakebites. <a href="https://www.msdmanuals.com/professional/injuries-poisoning/bites-and-stings/snakebites" target="_blank" rel="noopener">Open</a></li>
<li id="ref-7">Resuscitation Council UK. Emergency treatment of anaphylaxis. 2021. <a href="https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment" target="_blank" rel="noopener">Open</a></li>
<li id="ref-8">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 1.4.17. <a href="https://moh.gov.bt/wp-content/uploads/2026/03/Standard-Treatment-Guidelines-2024.pdf" target="_blank" rel="noopener">PDF</a></li>
</ol>
<p class="foot">This is a summary in our own words. If it differs from the original, follow the original, except for the errors listed above.</p>` }
]});
})();
