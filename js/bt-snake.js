/* Bhutan guidelines: National Guideline for the Management of Snakebites 2024. Our own summary; format in js/bt.js. Printed page = PDF page minus 9 */
CDG_BT.add("snake", [
{ id: "first-aid", pg: "14–15, 30–31", pdf: 23, t: "First aid and transport",
  one: ["**Calm, still, splint, go.** Do not cut, suck, rub or tie tightly. If a tight band is already on, **leave it until antivenom is running**."],
  b: [
    ["do", "Do", ["Reassure, and keep the person still. **Do not let them walk.**", "Splint or sling the bitten limb, not above the heart.", "Take off rings, bracelets and tight clothes before swelling starts.", "Wash with soap and water, without rubbing.", "Nothing to eat or drink.", "Call **112** and go to the nearest health centre."]],
    ["red", "Do not", ["Tie a tight tourniquet", "Cut, suck, massage, or put ice, herbs, stones or chemicals on it", "Chase, kill or handle the snake, even a dead one: a cut head can still bite", "Loosen a tight band before care, resuscitation and antivenom are ready"]],
    ["p", "Pressure bandage", "If you have the equipment and the training, consider pressure immobilisation, unless a cobra or krait bite can be ruled out."]],
  cmp: [
    ["Tight tourniquet", "Not recommended", "No proven benefit, and may do harm", "In Bhutan’s 2020 survey tight tourniquets were still in use. Teach against them", "same", ["msdsnake", "btsnake20"]],
    ["Pressure bandage", "Considered, unless cobra or krait is excluded", "May suit nerve-poison snakes; **not** for pit vipers, where it can kill tissue", "Do not use it on a swollen, painful bite", "same", ["msdsnake"]],
    ["Limb position", "In the community: not above the heart. In hospital: raised, at rest", "In the field at about heart level; in hospital splinted and raised", "The same plan. Raise the limb only once in care", "same", ["msdsnake"]]],
  flag: ["At the health centre, page 31 says to leave a tourniquet until definitive treatment. The STG (1.4.17) says to remove it. This guideline is the more detailed and safer one."],
  rel: [["snakebite-adult", "Snakebite"]] },

{ id: "assess", pg: "7–16", pdf: 16, t: "Is it venomous? Examination and the 20-minute clotting test",
  one: ["**Admit everyone for at least 24 hours.** Look at three things: the limb, the eyelids and the blood. **Blood that has not clotted at 20 minutes means a viper**, and needs antivenom."],
  b: [
    ["s", "Four questions", ["Where were you bitten?", "When, and what were you doing?", "Did you see the snake?", "How do you feel now?"]],
    ["do", "20-minute whole blood clotting test (20WBCT)", ["Put **2 mL** of fresh blood from a vein in a small, dry, **glass** tube.", "Leave it still for 20 minutes at room temperature.", "Tip it once.", "**Not clotted, or a weak clot that breaks: positive.** Clotted: negative.", "Odd result: repeat it, with a healthy person’s blood beside it."]],
    ["p", "Mistakes with the tube", "Never plastic. Never a glass tube washed with **detergent**: blood may then not clot even in a healthy person."],
    ["tb", "Tell the snake from the signs", ["Signs", "Think of"], [
      ["Swelling with bleeding or no clotting", "Any viper"],
      ["The same, **with** shock, kidney failure or drooping lids", "Russell’s viper"],
      ["Swelling with paralysis", "Cobra, king cobra"],
      ["Paralysis with **little or no** mark; bitten asleep on the floor", "**Krait**"],
      ["Paralysis with dark urine", "Russell’s viper if blood does not clot; krait if bitten asleep indoors"]]],
    ["tb", "Look for", ["System", "Signs"], [
      ["Nerves", "Drooping lids, double vision, trouble speaking or swallowing, weak neck, weak breathing"],
      ["Blood", "Bleeding gums, nose, old wounds or needle marks; blood in urine or stool; headache or confusion"],
      ["Muscle", "Pain, stiff jaw, dark urine, little urine"],
      ["Circulation", "Fainting, low pressure, abnormal rhythm"]]],
    ["p", "Other tests", "INR over 1.2, platelets, creatinine, potassium, CK, urine, ECG. **No arterial puncture** if the blood may not clot. Mark the edge of the swelling with a pen, and write the time."]],
  cmp: [
    ["How good is the 20-minute test?", "Positive points to a viper and rules out cobra and krait", "A 2021 review: it finds about **84 of 100** patients with INR over 1.4, and is right in about 91 of 100 without", "**A negative test does not clear the patient.** Repeat it, and use INR if you have it", "adds", ["wbct21"]],
    ["Watching time", "At least 24 hours", "8 hours for North American pit vipers; at least 12 for coral snakes", "Keep to 24 hours. Kraits can paralyse late", "diff", ["msdsnake"]]],
  rel: [["snakebite-adult", "Snakebite"]] },

{ id: "antivenom", pg: "17–21", pdf: 26, t: "Antivenom: who, how much, when to repeat",
  one: ["**10 vials IV over 60 minutes. A child gets the same dose as an adult.** Give adrenaline 0.25 mL under the skin first (adult), and keep the full anaphylaxis dose drawn up beside you."],
  b: [
    ["red", "Give it without delay if any of these", ["Drooping lids, double vision or paralysis", "Blood not clotting, INR over 1.2, platelets under 100,000", "Shock, low pressure, abnormal rhythm or ECG", "Little urine, rising creatinine, dark brown urine", "Swelling past a large joint within 24 hours, or over half the limb within 48 hours (no tourniquet)", "Swollen draining lymph nodes **with** other signs of venom in the body"]],
    ["dose", "Before the antivenom: adrenaline 1 in 1000, under the skin", [["Adrenaline (small dose)", [["Adult", "0.25 mL SC"], ["Child", "0.005 mL/kg SC"]], "Not in adults with coronary or other heart and vessel disease. Antihistamine and steroid do not prevent reactions. No skin test, no test dose."]]],
    ["dose", "Antivenom (polyvalent, from India)", [
      ["First dose, every type", [["Dose", "10 vials"], ["In", "100 to 400 mL saline or 5% dextrose"], ["Over", "60 minutes, IV"]], "Never IM and never into the bite."],
      ["Paralysis: repeat", [["If", "getting worse over the next 2 hours"], ["Give", "10 vials more"], ["Most", "20 vials in total"]], "Not worse: do not repeat, even if the lids still droop."],
      ["Bleeding or swelling: repeat", [["Test", "clotting test after 6 hours"], ["Still not clotting", "5 vials over 60 minutes, and test again every 6 hours"], ["Still bleeding after 1 hour", "10 vials again"], ["Most", "30 vials in total"]]]]],
    ["tb", "What should get better, and when", ["Problem", "Expect"], [
      ["Low pressure", "30 to 60 minutes"], ["Fresh bleeding", "Stops in about 20 minutes"], ["Clotting", "6 to 8 hours"], ["Paralysis: cobra", "May start within 30 minutes"], ["Paralysis: krait", "Slow; support breathing"], ["Dead tissue", "Does not recover, but should not spread"]]],
    ["p", "Watch", "Stay beside the patient for the first **2 hours**. Venom signs can come back within 24 to 48 hours."],
    ["p", "Pregnancy and breastfeeding", "Antivenom is given. Watch the baby’s heart, contractions and bleeding. Breastfeeding goes on."]],
  cmp: [
    ["Child’s dose", "The same as an adult", "The same", "Never reduce it by weight", "same", ["msdsnake"]],
    ["First dose for paralysis", "10 vials", "WHO 2016: 10 to 20 vials for krait or cobra (Indian antivenom). Nepal trial, 154 patients: 2 or 10 vials gave similar results", "Follow Bhutan’s 10 vials, which WHO supports. If you have fewer, start what you have and refer", "diff", ["nepal17", "whosnake16"]],
    ["Medicine before antivenom", "Low-dose adrenaline under the skin for all", "WHO 2016: adrenaline 0.25 mg under the skin (child 0.005 mg/kg) where reactions are common. Antihistamine and steroid do **not** prevent them", "Follow Bhutan for the Indian antivenom", "same", ["whosnake16"]]],
  flag: [
    "The antivenom is made against four **Indian** snakes: cobra, common krait, Russell’s viper and saw-scaled viper. It may work poorly for **pit vipers** and other kraits found in Bhutan.",
    "The liquid volume (up to 400 mL) is not reduced for small children in the text. Use the smaller end, 100 mL."],
  rel: [["snakebite-adult", "Snakebite"]] },

{ id: "reactions", pg: "21–24", pdf: 30, t: "Reactions to antivenom",
  one: ["Rash, wheeze or low pressure during the drip: **stop it and give adrenaline IM into the thigh**. When the patient has recovered, start again slowly if antivenom is still needed."],
  b: [
    ["tb", "Three kinds", ["Kind", "When", "Signs", "Do"], [
      ["Anaphylaxis", "0 to 3 hours", "Itch, rash, vomiting, wheeze, low pressure", "Stop. Adrenaline IM"],
      ["Fever reaction", "1 to 2 hours", "Shivering, fever", "Paracetamol. Go on, unless the pressure is low"],
      ["Serum sickness", "1 to 12 days", "Fever, itch, joint pain, swollen nodes", "Promethazine; prednisolone if no better"]]],
    ["dose", "Adrenaline 1 in 1000, IM, outer thigh", [
      ["Under 12 months", [["Dose", "0.05 mL"]]], ["1 to under 6 years", [["Dose", "0.1 mL"]]], ["6 to under 12 years", [["Dose", "0.2 mL"]]], ["12 years and over", [["Dose", "0.5 mL"]], "Repeat after 5 minutes, up to 2 more times. Give oxygen, and call for help."]]],
    ["do", "Still in shock", ["Lie flat, legs up.", "Saline 1 to 2 L fast (adult).", "Adrenaline drip: 1 mg in 250 mL, 1 to 4 micrograms a minute, at most 10.", "With a microdrip set (60 drops a mL), 1 microgram a minute is 15 drops a minute."]],
    ["do", "Start the antivenom again", ["Ask first: is it still needed?", "Slowly for 10 to 15 minutes, with someone watching.", "Then back to the normal rate until the dose is finished."]]],
  cmp: [["Adrenaline for children", "0.1 mL at 1 to 5 years; 0.2 mL at 6 to 11 years", "WHO 2016: 0.01 mg/kg. UK bands: **0.15 mL** from 6 months to 6 years; **0.3 mL** from 6 to 12 years", "The Bhutan table gives less than its own 0.01 mL/kg in most children. **Weigh the child and use 0.01 mL/kg**, at most 0.5 mL", "diff", ["whosnake16", "rcuk21", "wao20"]]],
  flag: [
    "**DANGER: do not use the dopamine drip chart (Annexure 3, pages 41–42).** It prints drops per **hour** as drops per **minute**. Set by that chart, the drip runs about **60 times too fast**. The safe table is on the page “Dopamine drip: the corrected table”.",
    "Paracetamol for a child is printed as up to 100 mg/kg a day. We found no other source for so high a limit. Check the paracetamol monograph in the Drug library.",
    "Promethazine for a child with serum sickness is printed as 0.25 mg/kg a day; Bhutan’s formulary gives 1 mg/kg a day in divided doses."],
  rel: [["anaphylaxis-adult", "Anaphylaxis, adults"], ["anaphylaxis-child", "Anaphylaxis, children"]] },

{ id: "dopamine", pg: "41–42", pdf: 50, t: "Dopamine drip: the corrected table", h: "The mistake and the correct rate",
  one: ["**Do not use the printed chart.** Its drops-per-minute columns are about **60 times too high**. Use an infusion pump and the table below, and have a second person check the rate."],
  b: [
    ["p", "The mistake", "The printed chart takes the pump rate in mL an hour, multiplies it by the drops in 1 mL, and calls the answer drops a **minute**. It is drops an **hour**. Example: 75 kg at 4 micrograms/kg/minute needs 11.25 mL an hour, which is **11 micro-drops a minute**. The chart prints **660**."],
["tb", "Dopamine 400 mg in 250 mL, dose 2 micrograms/kg/minute", ["Weight", "Pump", "Micro set: drops a minute", "Adult set: drops a minute"], [["10 kg", "0.8 mL/h", "under 1", "under 1"], ["20 kg", "1.5 mL/h", "2", "under 1"], ["30 kg", "2.2 mL/h", "2", "under 1"], ["40 kg", "3.0 mL/h", "3", "1"], ["50 kg", "3.8 mL/h", "4", "1"], ["60 kg", "4.5 mL/h", "4", "2"], ["70 kg", "5.2 mL/h", "5", "2"]]],
    ["tb", "Dopamine 400 mg in 250 mL, dose 5 micrograms/kg/minute", ["Weight", "Pump", "Micro set: drops a minute", "Adult set: drops a minute"], [["10 kg", "1.9 mL/h", "2", "under 1"], ["20 kg", "3.8 mL/h", "4", "1"], ["30 kg", "5.6 mL/h", "6", "2"], ["40 kg", "7.5 mL/h", "8", "2"], ["50 kg", "9.4 mL/h", "9", "3"], ["60 kg", "11.2 mL/h", "11", "4"], ["70 kg", "13.1 mL/h", "13", "4"]]],
    ["p", "How to work it out", "Pump rate (mL an hour) = dose (micrograms/kg/minute) × weight (kg) × 60 ÷ 1600. **Micro set** (60 drops a mL): drops a minute = the same number as mL an hour. **Adult set** (20 drops a mL): one third of that number."],
    ["s", "Before you start", ["Give fluid first, and treat anaphylaxis with adrenaline", "The guideline’s range is 2 to 5 micrograms/kg/minute", "Very small drop rates cannot be set safely by hand: use a pump, above all in children"]]],
  flag: ["This table is our own calculation, not the ministry’s. The printed chart also rounds small rates up to 1 mL an hour, which is more than double the right rate for a 10 kg child at 1 microgram/kg/minute.", "Please tell the Ministry of Health about this error."],
  rel: [["shock-adult", "Shock, adults"], ["snakebite-adult", "Snakebite"]] },

{ id: "paralysis", pg: "24–26", pdf: 33, t: "Paralysis and breathing",
  one: ["**Antivenom does not open the airway.** Watch swallowing, neck strength and breathing. Pooled saliva or a weak cough means the airway must be protected now. Try neostigmine with atropine."],
  b: [
    ["red", "Protect the airway and ventilate", ["No gag or cough", "Saliva pooling in the throat", "Shallow or laboured breathing, low oxygen"]],
    ["dose", "Test dose (every 30 minutes until better)", [
      ["Atropine, first", [["Adult", "0.3 to 0.6 mg IV"], ["Child", "0.02 mg/kg IV, at most 0.6 mg"]]],
      ["Neostigmine, next", [["Adult", "0.01 mg/kg, at most 0.5 mg, IV or IM"], ["Child", "0.025 to 0.04 mg/kg, at most 0.5 mg, IV or IM"]], "Look at the eyelids and breathing over 30 to 60 minutes."]]],
    ["dose", "If it helps: continue, with atropine", [["Neostigmine", [["Adult", "0.5 to 2.5 mg every 1 to 3 hours; at most 10 mg in 24 hours"], ["Child", "0.01 to 0.04 mg/kg every 2 to 4 hours"]]]]],
    ["s", "Stop when", ["The patient has fully recovered; keep watching, because weakness can return", "Muscle twitching or a slow pulse appears", "**No change after 3 doses:** probably a krait. Go on with ventilation"]]],
  cmp: [["Support", "Airway, ventilation, neostigmine test", "Breathing support is the base of care", "Paralysis passes if the patient is ventilated. Do not give up", "same", ["msdsnake"]],
    ["Neostigmine to continue", "Adult 0.5 to 2.5 mg every 1 to 3 hours, at most 10 mg in 24 hours. Child 0.01 to 0.04 mg/kg every 2 to 4 hours", "The same doses, always with atropine", "Swallows well: WHO allows tablets, neostigmine 15 mg four times a day with atropine 0.6 mg twice a day (adult)", "same", ["whosnake16"]]],
  rel: [["snakebite-adult", "Snakebite"]] },

{ id: "bleeding-kidney", pg: "26–29", pdf: 35, t: "Bleeding and kidney failure",
  one: ["**Antivenom first, plasma second.** No heparin, no tranexamic acid, no IM injections. Measure urine every hour; dark or little urine needs fluid early and dialysis in time."],
  b: [
    ["do", "Bleeding", ["Antivenom, repeated every 6 hours until blood clots.", "Severe bleeding or urgent surgery **after** antivenom: fresh frozen plasma 10 to 15 mL/kg over 30 to 60 minutes, within 4 hours of the antivenom.", "Aim for INR under 2 at 6 hours.", "Use one IV line; avoid repeated needles."]],
    ["do", "Kidney", ["Hourly urine; creatinine and potassium every day.", "Dry patient: saline 250 to 500 mL over 1 hour, then look again.", "After enough fluid: one dose of furosemide 1 to 1.5 mg/kg.", "Under 200 mL of urine in 2 hours: no more furosemide. **Refer for dialysis.**"]],
    ["tb", "Potassium over 7, or ECG changes (adult)", ["Drug", "Dose"], [
      ["Calcium gluconate 10%", "10 mL IV over 2 minutes, up to 3 times"],
      ["Insulin and dextrose", "10 units soluble insulin with 50 mL of 50% dextrose IV"],
      ["Sodium bicarbonate 8.4%", "40 mL, slow IV"],
      ["Salbutamol", "10 to 15 mg inhaled"]]],
    ["ref", "Dialysis", ["Confusion or pericarditis from uraemia", "Wet lungs not helped by diuretic", "Potassium over 7, or severe acidosis", "Numbers alone are not enough"]]],
  cmp: [["Blood products", "After antivenom", "Only after enough antivenom; most clotting trouble settles with antivenom alone", "Do not give plasma in place of antivenom", "same", ["msdsnake"]]],
  flag: ["The guideline also describes a “forced alkaline diuresis” cycle, with mannitol, bicarbonate and potassium chloride, and claims it prevents dialysis in over 75%. **It names no source for this.** Potassium chloride can kill in kidney failure. We left out the recipe; read page 27 with a specialist.", "Bicarbonate can drop the calcium and cause fits, as the guideline itself warns."],
  rel: [["aki-adult", "Acute kidney injury, adults"], ["snakebite-adult", "Snakebite"]] },

{ id: "wound-levels", pg: "28–33", pdf: 37, t: "Wound care, level of care and going home",
  one: ["Clean, raise and rest the limb. **No routine antibiotic. No tetanus injection until the blood clots. No fasciotomy until clotting is corrected.**"],
  b: [
    ["s", "Wound", ["Wash with chlorhexidine or povidone iodine", "Antibiotic only for signs of infection", "Dead tissue: surgical cleaning, later perhaps a skin graft", "Tetanus toxoid, **after** clotting is normal", "Paracetamol for pain. **No aspirin, ibuprofen or diclofenac**"]],
    ["p", "Compartment syndrome", "Pain out of proportion, pain on stretching, tingling, pale, weak. Measure the pressure if you can. **Correct clotting before any fasciotomy**, or the patient may bleed to death. Antivenom itself can lower the pressure."],
    ["tb", "Who does what", ["Level", "Do"], [
      ["Health centre", "ABCDE, clotting test, paracetamol, wound care, fluid for shock, mark the swelling. Meets the antivenom criteria: **refer**"],
      ["District hospital", "The same, plus blood tests, ECG, **antivenom**, airway, blood"],
      ["Referral hospital", "ICU, ventilator, dialysis, plasma, surgery, CT"]]],
    ["ref", "Refer from the district hospital", ["Needs a ventilator, or paralysis is getting worse", "Bleeding goes on after enough antivenom", "Kidney failure is getting worse", "Needs surgery", "Heart failure or chronic kidney disease"]],
    ["s", "Going home", ["Review after **7 days**", "Start joint exercises early, to prevent stiffness", "Come back at once for bleeding, breathing trouble, confusion or more swelling"]]],
  cmp: [
    ["Antibiotics", "Only if infected", "Only if infected", "No change", "same", ["msdsnake"]],
    ["Fasciotomy", "Only after clotting is corrected; measure the pressure", "Rarely needed: pressure at or over 30 mmHg for more than 1 hour, and antivenom has failed", "Swelling alone is **not** a reason to cut", "same", ["msdsnake"]]],
  rel: [["snakebite-adult", "Snakebite"]] }
]);
