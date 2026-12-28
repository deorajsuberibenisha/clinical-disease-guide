/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 12 (Paediatrics), pages 254 to 284. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "febrile", pg: "254–255", pdf: 277, t: "Seizure with fever",
  one: ["6 months to 5 years, fever, **whole body, under 15 minutes, well again soon**: harmless. Find the cause of the fever. Not awake afterwards: **meningitis**."],
  b: [
    ["s", "What it is", ["Seizure with 38 °C or more; no infection or injury of the brain, no epilepsy, no seizure without fever before"]],
    ["s", "Cause of the fever", ["Virus, tonsils, ear, urine, lung, sepsis"]],
    ["do", "Do", ["Airway, breathing, circulation; SpO₂ over 92%.", "Seizing now: **diazepam 0.3 mg/kg IV very slowly, or 0.5 mg/kg into the rectum**.", "Paracetamol **15 mg/kg** every 4 to 6 hours (60 mg/kg a day at most), lukewarm sponging.", "Refer to the district hospital."]],
    ["s", "Prevention, by the book", ["Diazepam 0.3 mg/kg by mouth twice a day for 3 days, when the first seizure came **before 1 year** or the parents are very afraid"]]],
  cmp: [
    ["Diazepam to prevent", "For some children", "American Academy of Pediatrics: **not advised**, more harm than use", "Teach the parents instead", "diff", ["aapfeb"]],
    ["Sponging, paracetamol", "To lower the fever", "Comfort only; they do **not** prevent seizures", "", "diff", ["aapfeb"]],
    ["Lumbar puncture", "Not mentioned", "With signs of meningitis; think of it at 6 to 12 months without full vaccines, or after antibiotics", "", "adds", ["aapfeb"]]],
  rel: [["epilepsy-child", "Epilepsy, children"]] },
{ id: "meningitis", pg: "255–257", pdf: 278, t: "Meningitis",
  one: ["**Fever + drowsy, vomiting, seizure, full soft spot, stiff neck. A baby may have no stiff neck.** First antibiotic now, then transfer."],
  b: [
    ["s", "Causes", ["Bacteria: pneumococcus, meningococcus, streptococcus, E. coli, Haemophilus. Virus. **TB**"]],
    ["s", "Signs", ["Fever, irritable, vomiting, seizure, sleepy, cries without end, coma", "Stiff neck and Kernig may be there"]],
    ["s", "Tests", ["Lumbar puncture, blood count"]],
    ["do", "Do", ["Airway, breathing, circulation; line and fluid. No line: injections into the muscle, food by mouth or tube against low sugar.", "Seizure: diazepam 0.3 mg/kg IV slowly or 0.5 mg/kg into the rectum.", "**Ampicillin 50 mg/kg every 6 hours + gentamicin 7.5 mg/kg once a day**, IV or IM (watch the urine).", "Coma: stomach tube, catheter, eye care, turn.", "Refer when stable; phone the doctor.", "**More than one case: report.** Ask in the family and village."]],
    ["s", "Later", ["Hearing, seizures, development"]]],
  cmp: [
    ["Antibiotic", "Ampicillin + gentamicin", "WHO 2025: **ceftriaxone** (50 mg/kg twice or 100 mg/kg once a day); under 1 month not with yellow skin or calcium", "Give ceftriaxone where you have it", "diff", ["whomen25"]],
    ["Dexamethasone", "Not mentioned", "WHO: with the first dose, where lumbar puncture is possible; not in meningococcal outbreaks", "Stop when it is not bacterial", "adds", ["whomen25"]],
    ["People around (meningococcus)", "Not mentioned", "One dose ceftriaxone or ciprofloxacin", "", "adds", ["whomen25"]]],
  rel: [["meningitis-child", "Meningitis, children"]] },
{ id: "headache", pg: "257–259", pdf: 280, t: "Headache in children",
  one: ["Migraine or tension most often. **Wakes the child, back of the head, bad examination: scan.** Sleep, water, meals, ibuprofen."],
  b: [
    ["tb", "Which one?", ["Migraine", "Tension"], [["Attacks, medium to strong, one place, **throbs**; vomiting, light, noise; aura", "Light to medium, everywhere, does not throb; play goes on"]]],
    ["s", "MRI when", ["Examination not normal", "**Wakes the child or is there on waking**", "Mostly at the back of the head", "Migraine but nobody in the family has it"]],
    ["dose", "Treat", [["Ibuprofen", [["Dose", "7.5 to 10 mg/kg 3 times a day, 3 to 5 days"]]], ["or Paracetamol", [["Dose", "15 mg/kg 3 times a day, 3 to 5 days"]]], ["To prevent: propranolol", [["Dose", "10 to 20 mg 3 times a day"], ["When", "Often, or school is missed"]]]]],
    ["s", "Teach", ["Do not skip meals, drink, no caffeine, sport, **8 to 9 hours of sleep**. Visit every 1 to 3 months"]]],
  cmp: [["Propranolol", "No warning", "**Never with asthma**; ask about depression", "Medicines work little better than dummy tablets in children: first the daily rules", "adds", ["nicehead"]], ["Too many painkillers", "Not mentioned", "Over 10 to 15 days a month they cause headache", "", "adds", ["nicehead"]]],
  rel: [["headache-child", "Headache, children"]] },
{ id: "head", pg: "259–260", pdf: 282, t: "Head injury",
  one: ["Awake? Pupils? Vomits again and again? **Baby with injury and no fitting story: think of abuse.** Oxygen, head up, refer."],
  b: [
    ["s", "Signs", ["Strong headache, vomiting, irritable or quiet, does not eat, not conscious"]],
    ["s", "Tests", ["CT of the head; X-ray of the skull"]],
    ["do", "Do", ["Airway, breathing, circulation; oxygen.", "Head of the bed up **15 to 30 degrees**.", "Line, normal saline.", "First dose of antibiotic (book).", "Refer at once with escort."]],
    ["s", "Later", ["Headache, school"]],
    ["s", "Prevent", ["Helmet; bars at windows, gates at stairs; no walker", "Under 8 years an adult goes along across the road", "**Never shake a baby.** Always somebody with small children"]]],
  cmp: [["Who needs CT", "Not said", "PECARN: not normal, signs of a broken skull base; then vomiting, unconscious, bad fall", "Use the rule: fewer scans", "adds", ["pecarn"]], ["Antibiotic", "For all", "Only with an open wound", "", "diff", ["nice232"]], ["X-ray of the skull", "Yes", "Does not show the brain", "CT", "diff", ["nice232"]]],
  flag: ["The book advises **rolled blankets around sleeping babies**. Safe sleep advice today: on the back, firm flat bed, **nothing loose in it**: loose blankets can smother."],
  rel: [["trauma-child", "Injured child"]] },
{ id: "pneumonia", pg: "261–262", pdf: 284, t: "Pneumonia",
  one: ["Count the breaths for a full minute. **Chest drawn in, SpO₂ under 90%, cannot drink: hospital.** Amoxicillin."],
  b: [
    ["s", "Causes", ["Bacteria: pneumococcus, streptococcus, Haemophilus, Mycoplasma", "Virus: RSV, influenza, adenovirus, measles, chickenpox", "Swallowed the wrong way; fungus"]],
    ["s", "Signs", ["Fever, cough, **fast breathing**, crackles, chest drawn in, nostrils move"]],
    ["s", "Tests", ["Chest X-ray, blood count, ESR"]],
    ["dose", "Treat", [["Amoxicillin", [["Dose", "15 mg/kg every 8 hours (20 to 40 mg/kg a day)"]]], ["Paracetamol", [["Dose", "15 mg/kg every 6 to 8 hours"]]], ["Oxygen", [["", "If needed; hard breathing: refer"]]]]],
    ["s", "Home", ["Come back when breathing is hard; warm drinks, ginger tea"]]],
  cmp: [["Amoxicillin", "20 to 40 mg/kg a day", "WHO: **80 to 90 mg/kg a day** in 2 doses, 5 days", "The STG dose is about half. IMNCI uses the higher one", "diff", ["whopd24"]], ["Fast breathing", "No numbers", "Under 2 months 60, to 1 year **50**, 1 to 5 years **40** a minute", "", "adds", ["whopd24"]]],
  rel: [["pneumonia-child", "Pneumonia, children"], ["bronchiolitis-child", "Bronchiolitis"]] },
{ id: "asthma", pg: "263–265", pdf: 286, t: "Asthma",
  one: ["Wheeze, cough, breathless. **Silent chest, blue, sleepy = life in danger.** Salbutamol again and again, steroid early, oxygen."],
  b: [
    ["s", "Causes and signs", ["Virus, allergy, smoke, dirty air", "Breathes fast, noisy, sits up, uses neck muscles; confused = severe", "**No wheeze can mean almost no air moves**"]],
    ["tb", "Attack, by the book", ["Mild to medium", "Medium to severe (hospital)"], [["Oxygen. Salbutamol **2.5 mg nebulised**, or 2 puffs with spacer, now and twice a day for 5 to 7 days", "The same **every 15 to 20 minutes, 3 times**, listen again. **Dexamethasone 0.6 mg/kg IM** or prednisolone 1 to 2 mg/kg. Refer with escort"]]]],
  cmp: [
    ["Puffs in an attack", "2 puffs", "GINA: **4 to 10 puffs** every 20 minutes for the first hour (small children 2 to 6)", "One puff at a time in the spacer", "diff", ["gina"]],
    ["Severe", "Salbutamol, steroid", "Add **ipratropium**, then **magnesium** IV", "", "adds", ["gina"]],
    ["Long term", "Not mentioned", "**Inhaled steroid**; from 6 years never salbutamol alone", "Prevents the next attack", "adds", ["gina"]]],
  flag: ["Wheeze is often a virus under 5 years; antibiotic and X-ray are not needed for a plain attack."],
  rel: [["asthma-child", "Asthma, children"]] },
{ id: "heart", pg: "265–267", pdf: 288, t: "Heart failure",
  one: ["Baby **sweats and tires while drinking**, grows badly, breathes fast, **large liver**. Sit up, oxygen, water tablet, refer."],
  b: [
    ["s", "Causes", ["Born with it, rheumatic, myocarditis, severe anaemia, kidney with high pressure"]],
    ["tb", "Signs", ["Left (lungs)", "Right (body)"], [["Fast breath, worse lying, frothy cough, wheeze", "Neck veins, **large tender liver**, swelling"]]],
    ["s", "Tests", ["Blood count, ESR, CRP, X-ray, ECG, echo"]],
    ["do", "Do", ["Sit up, rest, oxygen.", "Feed, by tube if needed.", "Hydrochlorothiazide 1 to 2 mg/kg, now, then once or twice a day.", "Refer. Visits every 3 months. Not too much water."]]],
  cmp: [["Water tablet", "Hydrochlorothiazide", "**Furosemide 1 mg/kg**, IV when severe", "Works faster and stronger", "diff", ["whoetat16"]], ["Severe anaemia as cause", "Named", "Blood slowly: 10 mL/kg over 3 to 4 hours, furosemide", "No fast bolus in heart failure", "adds", ["whoetat16"]]],
  rel: [["hf-child", "Heart failure, children"]] },
{ id: "diarrhoea", pg: "267–268", pdf: 290, t: "Diarrhoea",
  one: ["Mostly a virus: **ORS, zinc, food, no antibiotic**. Sunken eyes, skin stays up, cannot drink: fluid IV now. Blood: other plan."],
  b: [
    ["s", "Meaning", ["More than 3 to 4 loose stools a day. Under 14 days acute, longer persistent"]],
    ["s", "Causes", ["Bacteria (E. coli, Shigella, Salmonella, Campylobacter, cholera), virus, amoeba, Giardia, food"]],
    ["do", "Do", ["Stool test and culture.", "**ORS**, drink much until good urine.", "**Zinc 20 mg a day, 14 days.**", "Paracetamol 15 mg/kg every 6 to 8 hours.", "Severely dry: **20 mL/kg saline**, then maintenance.", "Refer: not better in 5 to 7 days, or over 14 days."]],
    ["s", "Teach", ["Clean hands, signs of dryness, watch the urine; afterwards more food"]]],
  cmp: [
    ["Severely dry", "20 mL/kg", "WHO plan C: **100 mL/kg** (first 30, then 70) over 3 hours, under 1 year 6 hours", "20 mL/kg is only the first step. Very thin child: other plan", "diff", ["whopd24"]],
    ["Zinc", "20 mg, 14 days", "10 to 14 days; **5 mg** also works; under 6 months 10 mg", "", "same", ["whopd24"]],
    ["Food", "After it stops", "**Go on feeding and breast milk all the time**", "", "diff", ["whopd24"]]],
  rel: [["enteric-child", "Gut infection, children"]] },
{ id: "constipation", pg: "269–270", pdf: 292, t: "Constipation",
  one: ["Hard, painful, held back, over 2 weeks. **First days of life, big belly, no growth: Hirschsprung?** Softener for months, not days."],
  b: [
    ["s", "Why", ["Change from breast milk to cow’s milk, little water and fibre, sore bottom"]],
    ["s", "Signs", ["Holds back, small hard or very large stool, blood, pain; lump in the belly. No tests needed"]],
    ["do", "Do", ["Water, fibre, calm toilet time each day.", "Glycerine suppository now and at night, 2 to 3 nights.", "Lactulose 1 to 3 mL/kg a day, 3 to 5 days.", "Not better: refer."]]],
  cmp: [["Medicine", "Lactulose 3 to 5 days", "**Macrogol** first; first empty, then go on for **at least 2 months**", "Stopping early is why it returns", "diff", ["nice99"]]],
  rel: [["constipation-child", "Constipation, children"], ["hirschsprung-child", "Hirschsprung"]] },
{ id: "surgical", pg: "270–273", pdf: 293, t: "Blocked bowel, intussusception, pyloric stenosis",
  one: ["**Green vomit in a baby = twisted bowel until excluded: surgeon now.** Nothing by mouth, tube, fluid, refer."],
  b: [
    ["tb", "Compare", ["", "Blocked bowel (newborn)", "Intussusception", "Pyloric stenosis"], [
      ["Age", "First days", "5 months to 3 years", "**2 to 5 weeks**, more boys"],
      ["Signs", "**Green vomit**, big belly, no stool; waves on the belly, later silence; lump", "**Attacks of pain, well between**, later limp; vomiting; **red jelly stool**; sausage in the right upper belly", "**Shoots out after feeding, not green**, hungry again; weight falls; olive in the upper belly"],
      ["Tests", "X-ray", "**Ultrasound**, X-ray", "Ultrasound"],
      ["Do", "ABC, nothing by mouth, stomach tube, fluid, refer", "The same + **ampicillin 25 mg/kg every 6 hours, gentamicin 5 mg/kg once a day**; refer urgently", "20 mL/kg saline if very dry, maintenance, tube, refer"]]],
    ["s", "Good to know", ["Intussusception: 90% without cause; after HSP, gut or ear infection; a little more within 2 weeks of the rotavirus vaccine under 1 year"]]],
  cmp: [["Intussusception", "Refer", "**Air or water enema** under X-ray or ultrasound; operation if it fails or the bowel is torn", "Only with a surgeon ready", "adds", []], ["Pyloric stenosis", "Saline, refer", "**Correct chloride, potassium and bicarbonate first**, then operate", "Not an emergency for the knife", "adds", []]],
  rel: [["pyloric-stenosis", "Pyloric stenosis"], ["intuss-child", "Intussusception"]] },
{ id: "defects", pg: "261, 273–276", pdf: 284, t: "Born with it: spine, gullet, belly wall, anus, lip",
  one: ["**Look at every newborn: back, mouth, belly, anus.** Warm, cover, nothing by mouth, fluid, refer."],
  b: [
    ["tb", "What and how", ["Defect", "Signs", "Do"], [
      ["**Spina bifida**", "Sac on the back; big head, weak legs, bladder and bowel; meningitis when open", "Warm sterile cover, refer. **Folic acid 3 months before the next pregnancy**"],
      ["**Closed gullet**", "**Drools, chokes** at the first feed", "Warm, **nothing by mouth**, stomach tube, fluid, refer"],
      ["Omphalocele", "Bowel at the navel **in a sac**", "Warm sterile cover, plastic bag over it, fluid, refer"],
      ["Gastroschisis", "**Bare bowel**, mostly right of the navel", "The same; loses water and heat fast"],
      ["Closed anus", "No or tiny opening; stool from penis or vagina; belly swells, can burst", "Stomach tube, fluid, refer"],
      ["Cleft lip, palate", "Drinks badly", "Milk with cup and spoon. **Not urgent**: lip at 6 months, palate at 1 year"]]]],
  cmp: [
    ["Closed gullet", "Stomach tube", "The tube **stops and curls up**: that proves it. Suck the upper pouch all the time, **head up**", "Heart, kidney, spine, anus: look for more", "adds", []],
    ["Folic acid", "3 months before", "0.4 mg for all; after such a child **4 to 5 mg**", "", "adds", ["whoanc16"]],
    ["Bowel outside", "Plastic bag", "Lay on the **right side** so the bowel is not bent; stomach tube", "Omphalocele: check the sugar", "adds", []]],
  rel: [["neural-tube-defects", "Spina bifida"], ["oesophageal-atresia-child", "Closed gullet"], ["cleft-child", "Cleft lip"]] },
{ id: "hepatitis", pg: "276–277", pdf: 299, t: "Viral hepatitis",
  one: ["Tired, no appetite, vomiting, then yellow. Mostly hepatitis A, heals. **Sleepy, confused, bleeds: liver failure.**"],
  b: [
    ["s", "Causes", ["Hepatitis A to E; also herpes, CMV, EBV, chickenpox, HIV, rubella and others"]],
    ["s", "Course and signs", ["7 to 14 days; children often have no signs. Fever, vomiting, yellow, weak"]],
    ["s", "Tests", ["Anti-HAV, HBsAg, anti-HCV; ALT, AST, bilirubin, alkaline phosphatase, GGT"]],
    ["s", "Do", ["Fluid, comfort", "Hepatitis A: catching **2 weeks before to 7 days after** the yellow; no school", "Wash hands; vaccine against hepatitis B"]]],
  cmp: [["Danger test", "Enzymes", "**INR** and glucose", "High INR after vitamin K: refer now", "adds", ["easlalf"]]] },
{ id: "nephritis", pg: "277–279", pdf: 300, t: "Nephritis after a throat or skin infection",
  one: ["**Cola urine, puffy face, little urine, high pressure**, 1 to 2 weeks after the throat, 3 to 6 after the skin. Pressure is the danger."],
  b: [
    ["s", "Who", ["Mostly 5 to 12 years, after streptococcus"]],
    ["s", "Tests", ["Urine: many red cells, protein 2+ or less", "ESR, ASO, urea and creatinine up; throat swab"]],
    ["dose", "Treat", [["Hydralazine", [["Dose", "0.15 mg/kg IV, when pressure is high"]]], ["Penicillin V", [["Dose", "250 mg twice a day, 14 days"]]], ["Then", [["", "Refer"]]]]],
    ["s", "Course", ["Better in 2 to 3 weeks; pressure normal in 1 to 3 months; traces of blood for months", "Visits every 1 to 2 months for 3 to 6 months, then every 3 to 6 months for 3 years"]]],
  cmp: [["Main medicine", "Hydralazine", "**Furosemide**, less salt and water; then nifedipine or others", "Weigh every day", "adds", ["kdigogd"]], ["Low C3", "Not mentioned", "Low, normal again after 8 to 12 weeks. Not so: other disease, biopsy", "", "adds", ["kdigogd"]]],
  rel: [["glomerular-adult", "Nephritis"]] },
{ id: "nephrotic", pg: "279–280", pdf: 302, t: "Nephrotic syndrome",
  one: ["**Swelling + protein +++ + low albumin**, pressure mostly normal. Refer for prednisolone. **Fever or belly pain: peritonitis.**"],
  b: [
    ["s", "Causes", ["90% primary, mostly minimal change with good outlook; 10% after vasculitis, infection, HSP, lupus"]],
    ["s", "Signs", ["Face, legs, scrotum, belly swell; weight up, little urine; breathless, vomiting, diarrhoea"]],
    ["s", "Tests", ["Urine albumin +++, protein/creatinine; kidney, salts, albumin, fats; ultrasound, X-ray"]],
    ["s", "Do", ["Refer", "After it: growth and weight (steroid), pressure, tablets taken, visits"]]],
  cmp: [["Prednisolone", "By the hospital", "**60 mg/m² (2 mg/kg) a day**, at most 60 mg, 4 to 6 weeks, then every other day", "Exclude TB first", "adds", ["ipna22"]], ["Not better after 4 weeks", "Not mentioned", "Steroid-resistant: genes, biopsy", "", "adds", ["ipna22"]]],
  rel: [["nephrotic-child", "Nephrotic syndrome, children"]] },
{ id: "uti", pg: "280–282", pdf: 303, t: "Urine infection",
  one: ["**Small child with fever and no cause: test the urine.** Culture before antibiotic. Under 3 months: hospital."],
  b: [
    ["s", "Who", ["First year: 7.8% of girls, 1.8% of boys. **Boys mostly in the first 3 months, often with a malformation**; girls: labia grown together?"]],
    ["s", "Germs", ["E. coli (75 to 90%), Klebsiella, Pseudomonas, Enterococcus, Staphylococcus"]],
    ["tb", "Signs", ["Small child", "Older child"], [["Only fever, irritable, drinks badly, vomits", "Burning, often, urgent, wets again, pain in belly or back, cloudy or bloody"]]],
    ["s", "Tests", ["Urine and **culture**, kidney, salts, ultrasound"]],
    ["dose", "Treat", [["Amoxicillin", [["Dose", "15 mg/kg 3 times a day, 5 days"]]], ["or Co-trimoxazole", [["Dose", "8 mg/kg trimethoprim a day in 2 doses, 5 days"]]], ["Paracetamol", [["Dose", "15 mg/kg 3 times a day, 3 days"]]], ["Vomits much: metoclopramide", [["Dose", "0.1 mg/kg 3 times a day, 2 to 3 days"]]]]],
    ["s", "Then", ["See after 48 hours", "Refer: 2 in 6 months, or 3 at any time", "Drink, no constipation, change nappies, wipe front to back, do not hold back, cotton"]]],
  cmp: [
    ["Antibiotic", "Amoxicillin or co-trimoxazole", "Many E. coli resist both: **cefixime** or co-amoxiclav by local tests; with fever 7 to 10 days", "Culture decides", "diff", ["nice224"]],
    ["Metoclopramide", "Offered", "Not under 1 year; can cause cramps of face and neck", "Ondansetron is safer", "diff", []],
    ["Under 3 months", "Not separate", "IV antibiotic, sepsis tests", "", "adds", ["nice224"]]],
  rel: [["uti-child", "Urine infection, children"]] },
{ id: "hsp", pg: "282–284", pdf: 305, t: "Henoch-Schönlein purpura (IgA vasculitis)",
  one: ["**Raised purple spots on legs and buttocks, normal platelets**, joint and belly pain. Mostly heals. **Urine and pressure for 6 months.**"],
  b: [
    ["s", "Who", ["3 to 10 years, often after a cold; returns in 5 to 60% within 4 to 6 months"]],
    ["s", "Signs", ["Pink spots, then purple, on legs and buttocks", "Knees and ankles hurt; belly pain, vomiting, black stool; blood in urine"]],
    ["s", "Do", ["Mild: drink, eat, pain relief", "Belly or joint pain: **prednisolone 1 mg/kg a day, 1 to 2 weeks**, then down", "Measure pressure; kidney disease later in 1 to 2%, up to 6 months"]]],
  cmp: [["Steroid", "For belly and joints", "The same; it does **not** prevent kidney disease", "", "same", ["kdigogd"]], ["Ill, fever, spots spread fast", "Not mentioned", "**Meningococcus: ceftriaxone now**", "HSP children look quite well", "adds", ["whomen25"]], ["Attacks of pain", "Not mentioned", "Intussusception: ultrasound", "", "adds", []]],
  flag: ["The book says no tests are needed. At least **urine, pressure and platelets** should be checked."] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg12", title: "Children: STG 2024, chapter 12", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Seizures, meningitis, pneumonia, asthma, diarrhoea, surgical babies, kidneys and more, compared with WHO, GINA and NICE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["meningitis-child", "pneumonia-child", "asthma-child", "nephrotic-child", "uti-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p>For common illness from birth to 5 years the STG sends you to the IMNCI book: see <a href="#/bt/imnci">our IMNCI chapter</a>.</p>
<div class="glance">
<div><h4>Seizing now</h4><p>Diazepam 0.3 mg/kg IV or 0.5 mg/kg rectal; sugar.</p></div>
<div><h4>Fever, sleepy, spots</h4><p>Ceftriaxone now.</p></div>
<div><h4>Green vomit, baby</h4><p>Surgeon now.</p></div>
<div><h4>Attacks of pain, limp</h4><p>Intussusception.</p></div>
<div><h4>Silent chest</h4><p>Salbutamol, steroid, oxygen.</p></div>
<div><h4>Chokes at first feed</h4><p>Nothing by mouth, suck, head up.</p></div>
<div><h4>Cola urine</h4><p>Pressure!</p></div>
<div><h4>Fever without cause</h4><p>Urine.</p></div>
</div>
${chart("Vomiting child", [e("Shock, very sleepy, stiff neck? ABC, sugar, treat now"), a, d("Green?"), a, b([
 ["Green", e("Blocked or twisted bowel: tube, fluid, surgeon")],
 ["Not green", d("How old, and what else?"), b([
   ["2 to 5 weeks, shoots out, hungry", s("Pyloric stenosis: ultrasound, salts")],
   ["5 months to 3 years, attacks of pain", e("Intussusception: ultrasound")],
   ["Diarrhoea", s("ORS, zinc")],
   ["Fever only", s("Urine, ear, lung, meningitis")],
   ["Morning headache", e("Brain: scan")],
   ["Thirsty, thin, deep breath", e("Sugar: diabetes")]])]])])}` },
top("febrile", chart("Child seizes with fever", [e("On the side, airway, oxygen, glucose"), a, d("Longer than 5 minutes?"), a, b([["Yes", e("Diazepam; again after 5 to 10 minutes; then second medicine")], ["No", s("Wait, protect the head")]]), a, d("Awake and well within an hour?"), a, b([["No, or stiff neck, spots, full soft spot", e("Meningitis: ceftriaxone, refer")], ["Yes", d("Over 15 minutes, one side, or twice in 24 hours?"), b([["One of these", s("Complex: admit, tests")], ["None", s("Find the cause of the fever"), a, ok("Home with teaching: on the side, 5 minutes, call")]])]])]), drugs(["diazepam", "diazepam"], ["paracetamol", "paracetamol"])),
top("meningitis", "", drugs(["ceftriaxone", "ceftriaxone"], ["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"], ["dexamethasone", "dexamethasone"]) + calc("meningchild", "Calculator: first doses in meningitis")),
top("headache", "", drugs(["ibuprofen", "ibuprofen"], ["paracetamol", "paracetamol"], ["propranolol", "propranolol"])),
top("head", "", calc("pgcs", "Calculator: coma scale, child")),
top("pneumonia", "", drugs(["amoxicillin", "amoxicillin"], ["paracetamol", "paracetamol"])),
top("asthma", chart("Asthma attack in a child", [e("SpO₂, can it speak or drink? Wheeze or silent?"), a, b([
 ["Speaks, SpO₂ 92% or more", s("Salbutamol 4 to 10 puffs with spacer, again after 20 minutes if needed")],
 ["Hard breath, SpO₂ under 92%", e("Oxygen, salbutamol 2.5 mg every 20 minutes, 3 times, with ipratropium; steroid now")],
 ["Silent, blue, sleepy", e("The same without pause, magnesium IV, call ICU, refer with escort")]]), a, d("After 1 hour?"), a, b([["Good for 3 to 4 hours", ok("Home: prednisolone 3 to 5 days, spacer taught, inhaled steroid, visit in 2 days")], ["Not good", e("Admit or refer")]])]), drugs(["salbutamol", "salbutamol"], ["ipratropium", "ipratropium"], ["dexamethasone", "dexamethasone"], ["prednisolone", "prednisolone"], ["magnesium_sulfate", "magnesium sulphate"]) + calc("asthmachild", "Calculator: asthma attack in a child")),
top("heart", "", drugs(["hydrochlorothiazide", "hydrochlorothiazide"], ["furosemide", "furosemide"])),
top("diarrhoea", "", drugs(["ors", "ORS"], ["zinc", "zinc"]) + calc("ivfluid", "Calculator: fluid")),
top("constipation", "", drugs(["lactulose", "lactulose"])),
top("surgical"), top("defects"), top("hepatitis"),
top("nephritis", chart("Child with swollen face", [s("Pressure, urine strip, weight"), a, d("Urine"), a, b([["Red cells, brown, protein up to 2+", e("Nephritis: high pressure? furosemide, less salt, refer")], ["Protein 3+ or more, no blood", s("Nephrotic: albumin low, exclude TB, prednisolone in hospital")], ["Normal", s("Allergy, heart, liver, hunger (kwashiorkor)")]]), a, e("Headache, seizure: pressure on the brain. Fever, belly pain: peritonitis")]), drugs(["hydralazine", "hydralazine"], ["furosemide", "furosemide"])),
top("nephrotic", "", drugs(["prednisolone", "prednisolone"])),
top("uti", "", drugs(["cotrimoxazole", "co-trimoxazole"], ["amoxicillin", "amoxicillin"], ["cefixime", "cefixime"]) + calc("utichild", "Calculator: urine infection in a child")),
top("hsp", "", drugs(["prednisolone", "prednisolone"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Several international guidelines were read as summaries or not at all for this page; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Simple or complex febrile seizure?", "Simple: whole body, under 15 minutes, once in 24 hours. Everything else is complex.")}
${qa("Student", "Omphalocele or gastroschisis?", "Omphalocele: in a sac, at the navel. Gastroschisis: bare, beside it, mostly right.")}
${qa("Student", "Pyloric stenosis: why not green?", "The block is before the bile comes in.")}
${qa("Student", "Nephritic or nephrotic?", "Nephritic: blood, high pressure. Nephrotic: much protein, much swelling.")}
${qa("Student", "Fast breathing at 8 months and at 3 years?", "50 and 40 or more a minute.")}
${qa("Intern", "Parents ask: epilepsy after a simple febrile seizure?", "A little more likely than others (about 1 to 2 in 100). It comes back in about 1 of 3. No harm to the brain.")}
${qa("Intern", "Newborn drools, the stomach tube stops at 10 cm?", "Closed gullet. Nothing by mouth, suck the pouch, head up, refer.")}
${qa("Intern", "Purple spots, platelets normal, belly pain?", "HSP. Urine and pressure; attacks of pain: ultrasound.")}
${qa("Intern", "Asthma: 2 puffs, no better. Next?", "4 to 10 puffs every 20 minutes, one by one with spacer; steroid now.")}
${qa("Doctor", "Pneumonia, amoxicillin 40 mg/kg a day enough?", "WHO gives 80 to 90. Follow IMNCI; the STG number is low.")}
${qa("Doctor", "Nephrotic child, fever, belly pain?", "Peritonitis: tap, ceftriaxone. Limb or chest pain: clot.")}
${qa("Doctor", "Shock from diarrhoea or from myocarditis: same bolus?", "No. Large liver, gallop, crackles: small steps of 5 to 10 mL/kg, heart medicine.")}
${qa("Case", "14 months, 39.4 °C, whole body seizure 3 minutes, now plays, red ear drum.", O(["Simple febrile seizure, ear infection.", "Glucose, full examination, neck, spots.", "No CT, EEG or lumbar puncture.", "Amoxicillin for the ear, paracetamol for comfort.", "Teach: on the side, nothing in the mouth, over 5 minutes call.", "No diazepam to prevent."]))}
${qa("Case", "9 months, screams and pulls up the legs every 15 minutes, pale and limp between, one red jelly stool.", O(["Intussusception.", "Line, 20 mL/kg if in shock, nothing by mouth, tube.", "Ultrasound.", "Ampicillin and gentamicin.", "Surgeon now; enema or operation.", "Red stool is late: do not wait for it."]))}
${qa("Case", "7 years, brown urine, puffy eyes, 150/100, headache; skin sores a month ago.", O(["Nephritis after streptococcus.", "High pressure with headache: emergency.", "Furosemide 1 mg/kg, hydralazine or nifedipine; lower by a quarter in the first 8 hours.", "Potassium, creatinine, C3; weigh.", "Little salt and water; penicillin.", "Refer."]))}
${qa("Case", "5 weeks, shoots out milk after each feed, hungry, 300 g lighter, few wet nappies.", O(["Pyloric stenosis.", "Chloride and potassium low, bicarbonate high.", "Saline bolus if dry, then saline with glucose; potassium after urine.", "Ultrasound.", "Operate only when the salts are right."]))}` },
refs("stg12", ["aapfeb", "whomen25", "nicehead", "pecarn", "nice232", "whopd24", "gina", "whoetat16", "nice99", "whoanc16", "easlalf", "kdigogd", "ipna22", "nice224"])
]});
})();
