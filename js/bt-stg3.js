/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 3 (Respiratory system), pages 58 to 82. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "58–60, 77–79", pdf: 81, t: "Asking and examining: the chest",
  one: ["Six complaints: **cough, chest pain, breathlessness, blood in sputum, hoarse voice, wheeze**. Then look, feel, tap, listen, always both sides."],
  b: [
    ["s", "Ask", ["Cough: dry or wet? Sputum: colour, amount, smell, blood", "Pain that is sharp on deep breath, cough or sneeze comes from the pleura", "Fever?"]],
    ["do", "Examine", ["**Look**: shape (barrel chest in emphysema, curved spine), scars, both sides move the same, pulling in between the ribs. Normal breathing 14 to 18 a minute.", "**Feel**: the chest opens about 5 cm. Tender? Where is the apex beat? Voice vibration (fremitus).", "**Tap**: front, back, sides, compare. Dull, normal or too hollow.", "**Listen**: air entry both sides, added sounds."]],
    ["tb", "Added sounds", ["Sound", "How", "Think of"], [["Crackles", "Short pops on breathing in", "Pneumonia, fluid"], ["Rhonchi, wheeze", "Long musical sound", "Asthma, COPD, bronchitis"], ["Pleural rub", "Creaking in one place", "Pleurisy"]]],
    ["tb", "Signs side by side", ["Disease", "Movement", "Vibration", "Tap", "Breath sounds"], [
      ["Pneumonia", "Less on that side", "More", "Dull", "Bronchial, crackles"],
      ["Fluid (effusion)", "Less on that side", "Less", "**Stony dull**", "Weak or none"],
      ["Pneumothorax", "Less; side may bulge; apex pushed away", "Less", "**Too hollow**", "Weak or none"],
      ["Asthma attack", "Less on both", "Less", "Too hollow", "Wheeze; **silent = danger**"],
      ["Emphysema, COPD", "Less on both, barrel chest", "Less", "Too hollow", "Quiet, long breathing out"],
      ["Bronchiectasis", "Less there", "More", "Dull", "Coarse crackles, wheeze, squeaks"]]]] },

{ id: "pneumonia", pg: "60–61", pdf: 83, t: "Pneumonia",
  one: ["Fever, wet cough, chest pain, breathless. **Tablets for 7 days at home; ampicillin + gentamicin IV with respiratory distress.** Oxygen if low."],
  b: [
    ["s", "Germs", ["Pneumococcus, Haemophilus, Mycoplasma, Staphylococcus", "Viruses: influenza, SARS-CoV-2, RSV"]],
    ["s", "Signs", ["Fast breathing and pulse, blue lips, chest pulling in", "One side: moves less, dull, more vibration, bronchial breathing, crackles"]],
    ["dose", "Treat (adult)", [
      ["At home: Amoxicillin", [["Dose", "500 mg 3 times a day, 7 days"]]],
      ["or Co-trimoxazole", [["Dose", "960 mg twice a day, 7 days"]]],
      ["Respiratory distress: Ampicillin", [["Dose", "1 g IV 4 times a day"]]],
      ["with Gentamicin", [["Dose", "80 mg IV once a day"]]],
      ["Paracetamol", [["When", "Fever, pain"]]],
      ["Salbutamol nebuliser", [["When", "Wheeze"]]]]],
    ["ref", "Refer", ["Any complication"]]],
  cmp: [
    ["First drug at home", "Amoxicillin 500 mg 3 times a day", "Bhutan’s newer **antibiotic guideline**: doxycycline 100 mg twice a day, 5 days. WHO: amoxicillin **1 g** 3 times a day", "The antibiotic guideline is newer for this question; doxycycline also covers scrub typhus", "diff", ["aware22"]],
    ["How long", "7 days", "WHO **5 days**. ATS 2025: under 5 days can be enough when the patient is stable; 5 or more in severe pneumonia", "5 days if fever is gone and the patient is well", "diff", ["aware22", "atscap25"]],
    ["Ill in hospital", "Ampicillin + gentamicin", "WHO: ceftriaxone 2 g a day **+ clarithromycin**", "Gentamicin does little in the lung and does not reach Mycoplasma. See the antibiotic guideline", "diff", ["aware22"]],
    ["Co-trimoxazole", "Second choice", "Not a WHO first or second choice for pneumonia", "Only if nothing better is there", "diff", ["aware22"]],
    ["Severity score", "Not given", "CURB-65 or CRB-65", "Use the calculator below", "adds", ["aware22"]],
    ["Steroid", "Not named", "ATS 2025: not in ordinary pneumonia; may be given in **severe** pneumonia, but not in influenza", "ICU decision", "adds", ["atscap25"]]],
  flag: ["Gentamicin **80 mg once a day** is a low dose for most adults (about 1.5 mg/kg at 55 kg; the usual once-daily dose is about 5 mg/kg). Ask a senior or the pharmacist, and check the kidneys."],
  rel: [["pneumonia-adult", "Pneumonia, adults"], ["pneumonia-child", "Pneumonia, children"]] },

{ id: "abscess", pg: "61–63", pdf: 84, t: "Lung abscess",
  one: ["A pus hole in the lung: high fever with shaking and **much foul sputum**, often bloody. X-ray. The book’s 7 days are **too short**: treat for weeks and refer."],
  b: [
    ["s", "Causes", ["Pneumonia, breathing in mouth contents (alcohol, seizure, coma, bad teeth)", "Staphylococcus in the blood", "Bronchiectasis"]],
    ["s", "Signs", ["Fast breathing and pulse, clubbing", "Dull, bronchial breathing over the place"]],
    ["s", "Tests", ["Chest X-ray, blood count, sputum Gram stain and culture", "Always test sputum for **TB** too"]],
    ["dose", "The book gives the same drugs as for pneumonia", [["Amoxicillin or co-trimoxazole", [["Dose", "500 mg 3 times a day, or 960 mg twice a day, 7 days"]]], ["Respiratory distress: Ampicillin + gentamicin", [["Dose", "1 g IV 4 times a day + 80 mg once a day"]]]]],
    ["ref", "Refer", ["No improvement: drainage by position, sometimes an operation"]],
    ["s", "After", ["X-ray again until the hole has closed", "Clean teeth and mouth"]]],
  cmp: [
    ["How long", "**7 days**", "**3 to 6 weeks** or more, until the X-ray is clear", "Never stop at 7 days", "diff", ["msdabsc"]],
    ["Which antibiotic", "Amoxicillin or co-trimoxazole", "One that kills mouth germs without oxygen: amoxicillin with clavulanate, or ampicillin with sulbactam", "Co-amoxiclav, or add metronidazole to ampicillin", "diff", ["msdabsc"]]],
  flag: ["The text says “lobotomy” (an operation on the brain). It means **lobectomy**: removal of a lung lobe.", "Under “palpation” it says “impaired resonance”, which is a sign of tapping."],
  rel: [["lung-abscess-adult", "Lung abscess"], ["aspiration-pneumonia", "Aspiration pneumonia"]] },

{ id: "effusion", pg: "63–64", pdf: 86, t: "Fluid around the lung (pleural effusion)",
  one: ["**Stony dull and silent at the base.** Find the reason: TB, cancer, pneumonia, heart, kidney or liver. X-ray, ultrasound, test the fluid, refer."],
  b: [
    ["tb", "Causes", ["Organ", "Disease"], [["Lung", "TB, cancer, pneumonia"], ["Heart", "Heart failure"], ["Kidney", "Nephrotic syndrome"], ["Liver", "Cirrhosis"]]],
    ["s", "Signs", ["Breathless, chest pain, fever, dry cough", "Less movement, less vibration, stony dull, weak or no breath sounds"]],
    ["s", "Tests", ["Chest X-ray, ultrasound, fluid test"]],
    ["dose", "Until referral", [["Paracetamol", [["Dose", "500 mg"]]], ["or Ibuprofen", [["Dose", "400 mg"], ["Not", "In kidney, heart or liver failure"]]]]]],
  cmp: [
    ["Which tests on the fluid", "“Pleural fluid analysis”", "Look, protein, LDH, glucose, pH, cells, Gram stain and culture, cancer cells, TB test", "Protein and LDH in blood on the same day", "adds", ["bts23"]],
    ["Beside pneumonia", "Refer", "**Pus, or pH 7.2 or less: chest drain** with antibiotics", "Do not wait for days", "adds", ["bts23"]]],
  flag: ["Ibuprofen is offered to all. In heart failure, kidney disease or cirrhosis, three of the causes listed, it can do harm. Use paracetamol."],
  rel: [["pleural-effusion-adult", "Pleural effusion"], ["tb-pleural-effusion", "TB of the pleura"], ["malignant-pleural-effusion", "Cancer in the pleura"]] },

{ id: "pneumothorax", pg: "64–65", pdf: 87, t: "Air around the lung (pneumothorax)",
  one: ["Sudden sharp pain and breathlessness, **hollow and silent on one side**. With shock: **tension. Needle now, no X-ray.**"],
  b: [
    ["tb", "Kinds", ["Kind", "Means"], [["Spontaneous", "The most common, no injury"], ["Traumatic", "After an injury"], ["**Tension**", "Can follow both. Pressure pushes the heart aside: cardiac arrest"]]],
    ["s", "Signs", ["Less movement, side may bulge", "Apex beat and windpipe pushed to the other side", "Less vibration, too hollow, weak or no breath sounds"]],
    ["do", "Treat", ["Oxygen, pain relief.", "Chest X-ray, unless tension.", "Refer for a chest tube."]]],
  cmp: [
    ["Tension", "Named as dangerous; no steps in this chapter", "Needle or finger opening **at once**, then a chest tube", "The STG emergency chapter gives the steps", "adds", ["bts23"]],
    ["Must everyone have a tube?", "Refer for a tube", "BTS 2023: little pain and little breathlessness: **watch without a tube**. Others: needle, small walking valve or tube", "Even a large one can heal alone in a well young patient. A doctor decides", "diff", ["bts23"]],
    ["When to operate", "Not given", "Second time on the same side, or first time on the other side", "Refer to a surgeon", "adds", ["bts23"]]],
  rel: [["pneumothorax-adult", "Pneumothorax"]] },

{ id: "bronchitis", pg: "65–66", pdf: 88, t: "Acute bronchitis",
  one: ["Cough after a cold, chest clear or with scattered crackles. **Nearly always a virus: no antibiotic.** It can last 3 to 4 weeks."],
  b: [
    ["s", "Know it", ["Cough, fever, sore chest, wheeze, yellow sputum", "Viruses: rhinovirus, adenovirus, influenza, parainfluenza"]],
    ["s", "Tests", ["Blood count and X-ray if you doubt"]],
    ["s", "Treat", ["Drink enough, warm steam, medicine for fever, antihistamine", "Away from smoke, dust and triggers. **Stop smoking**", "The book: antibiotic for moderate and severe cases"]]],
  cmp: [
    ["Antibiotic", "For moderate and severe cases", "NICE: **not** for an ordinary acute cough. Only if very ill or at high risk, for example weak heart, lungs or immunity", "Yellow sputum alone is no reason", "diff", ["nicecough"]],
    ["X-ray", "Listed for all", "Only when you think of pneumonia: fever, fast pulse or breathing, signs on one side", "Listen first", "diff", ["nicecough"]]],
  flag: ["Hot steam can burn. Use a cup or a warm shower, and never near small children."],
  rel: [["bronchitis-adult", "Acute bronchitis"], ["chronic-cough-adult", "Long cough"]] },

{ id: "copd", pg: "66–68, 73–75, 77–79", pdf: 89, t: "COPD: chronic bronchitis and emphysema",
  one: ["**Smoker or kitchen smoke + age over 40 + slowly worse breath = COPD.** Stop smoke, inhalers, vaccines. In a flare: salbutamol, careful oxygen, steroid."],
  b: [
    ["tb", "Two faces of COPD", ["", "Chronic bronchitis", "Emphysema"], [
      ["What", "Wet cough on most days for **3 months a year, 2 years in a row**", "Air sacs destroyed"],
      ["Patient", "White sputum for years, worse in cold; blue, swollen legs", "Thin, breathes through a tight chest, barrel shape, leans forward"],
      ["Sounds", "Quiet, crackles, wheeze", "Quiet, long breathing out"]]],
    ["s", "Reasons", ["Smoking. Smoke of wood fires. Dusty work, mines, farms", "Old asthma or TB"]],
    ["tb", "How bad?", ["Degree", "Signs"], [["Mild", "Smoker’s cough"], ["Moderate", "Breathless on effort, cough with sputum"], ["Severe", "Breathless on any effort, swollen legs, neck veins full"]]],
    ["s", "Tests", ["Spirometry: FEV1 ÷ FVC **under 0.7**; stages 1 to 4", "X-ray, blood count, kidney, liver, ECG, sputum"]],
    ["dose", "Every day", [
      ["Salbutamol inhaler", [["Dose", "2 puffs twice a day, or when needed"]]],
      ["Tiotropium inhaler", [["Dose", "2 puffs; the book says twice a day"]]],
      ["Fluticasone + salmeterol inhaler", [["Use", "In chronic bronchitis"]]],
      ["Deriphyllin", [["Dose", "300 mg slow tablet once a day"]]]]],
    ["dose", "Flare: more breathless, more sputum", [
      ["Salbutamol nebuliser", [["Dose", "Now, then as needed"]]],
      ["Oxygen", [["When", "Low saturation. Sit up"]]],
      ["Signs of infection", [["Amoxicillin", "500 mg 3 times a day, 5 days (chronic bronchitis 7 to 10)"], ["or co-trimoxazole", "960 mg twice a day"]]]]],
    ["s", "Live with it", ["**Stopping smoking is the best medicine**", "Influenza and pneumococcal vaccine", "Walk every day, breathing exercises, good food", "Clean kitchen: chimney, gas or electricity"]],
    ["ref", "Refer", ["Every flare in a small hospital, early", "Failure of breathing or of the right heart"]]],
  cmp: [
    ["Oxygen in a flare", "“Oxygen”, no target", "Target **88 to 92%**", "Too much oxygen can stop the breathing drive. Venturi mask or 1 to 2 L/min", "adds", ["gold26"]],
    ["Steroid in a flare", "Not in this chapter", "**Prednisolone 40 mg a day for 5 days**", "Give it", "adds", ["gold26"]],
    ["Deriphyllin (theophylline)", "300 mg a day", "Not advised in a flare: more harm than good", "Inhalers first. Watch pulse, nausea, seizures; not with ciprofloxacin", "diff", ["gold26"]],
    ["Tiotropium", "2 puffs **twice** a day", "**Once** a day", "Once a day", "diff", ["gold26"]],
    ["Main daily medicine", "Salbutamol", "One or two **long-acting** openers (LAMA, LABA). Inhaled steroid only with many flares and high eosinophils", "Salbutamol only for quick help", "diff", ["gold26"]],
    ["When to do more", "Not given", "GOLD 2026: already after **one** moderate flare in a year", "Ask at every visit", "adds", ["gold26"]]],
  flag: ["Chronic bronchitis is defined once as “3 years or more” and once as 2 years in a row. **Two years** is the usual definition.", "Cetirizine 10 mg is printed twice a day for 3 days in emphysema. The usual dose is once a day, and it does not treat emphysema."],
  rel: [["copd-adult", "COPD"], ["spirometry-interpretation", "Reading spirometry"]] },

{ id: "bronchiectasis", pg: "68–69", pdf: 91, t: "Bronchiectasis",
  one: ["Wide, damaged airways after TB, measles or pneumonia. **Cups of sputum every day, clubbing.** Clear the chest twice a day. Refer every new case."],
  b: [
    ["s", "Know it", ["Long cough with much sputum, sometimes blood; fever, chest pain", "Clubbing, pale, thin; coarse crackles, squeaks", "Late: right heart failure"]],
    ["s", "Tests", ["Blood count, ESR, sputum for TB, Gram stain and culture, X-ray"]],
    ["do", "Clear the chest twice a day", ["Lie so that the sick part is up, 10 minutes.", "Cough the sputum out.", "Then breathe slowly and deeply for 10 minutes."]],
    ["dose", "Medicines", [
      ["Flare: Amoxicillin", [["Dose", "500 mg 3 times a day, 7 to 10 days"]]],
      ["or Co-trimoxazole", [["Dose", "7 to 10 days"]]],
      ["Salbutamol inhaler", [["Dose", "2 puffs every 8 hours and when needed"]]],
      ["Deriphyllin", [["Dose", "300 mg slow tablet once a day"]]]]],
    ["s", "Also", ["No smoke, good food, vaccines"]]],
  cmp: [
    ["Flare: how long", "7 to 10 days", "Usually **14 days**; send sputum first", "14 days for more than a mild flare", "diff", ["ersbe25"]],
    ["Clearing the chest", "Lying position, twice a day", "Strong advice for **all** patients, taught by a physiotherapist", "The most important treatment", "same", ["ersbe25"]],
    ["Many flares", "Not given", "Long-term **azithromycin** type antibiotic after a specialist has excluded TB-like germs", "Refer", "adds", ["ersbe25"]]],
  rel: [["bronchiectasis-adult", "Bronchiectasis"]] },

{ id: "asthma", pg: "70–73, 79", pdf: 93, t: "Asthma",
  one: ["Wheeze, tight chest and cough that **come and go**. Attack: oxygen, salbutamol, steroid **in the first hour**. **Silent chest, drowsy or confused = near death.**"],
  b: [
    ["s", "Triggers", ["House dust, cockroach, pets, pollen, smoke, fumes", "Cold air, exercise, strong feelings", "**Aspirin, ibuprofen, beta blockers, also eye drops**", "Eczema, hay fever or nasal polyps in patient or family"]],
    ["tb", "How bad is the attack?", ["Mild, moderate", "Severe", "Life-threatening: any one"], [
      ["Talks in phrases", "Talks in **words**", "Drowsy"],
      ["Sits rather than lies", "Bent forward, agitated", "Confused"],
      ["Pulse 100 to 120", "Pulse over 120, over 30 breaths, neck muscles work", "**Silent chest**"],
      ["SpO₂ 90 to 95%", "SpO₂ **under 90%**", "Blue, slow pulse"],
      ["PEF over 50%", "PEF 50% or less", ""]]],
    ["dose", "Attack, small hospital or health centre", [
      ["Oxygen, salbutamol nebuliser", [["When", "Now"]]],
      ["Hydrocortisone", [["Dose", "200 mg IV once"]]],
      ["or Dexamethasone", [["Dose", "4 mg IV once"]]],
      ["Not better", [["Do", "**Refer**"]]]]],
    ["dose", "Severe attack, larger hospital", [
      ["Salbutamol nebuliser", [["Dose", "Now, then every 4 to 6 hours"]]],
      ["Hydrocortisone", [["Dose", "100 mg IV, 3 times a day if needed"]]],
      ["Prednisolone", [["Dose", "30 to 60 mg once a day, 7 days"]]],
      ["Deriphyllin, life-threatening", [["Drip", "1 to 2 ampoules in 5% glucose, 5 to 8 drops a minute, over 24 hours"], ["Tablet", "300 mg now, then once a day"]]],
      ["Antibiotic", [["When", "Only if there is infection"]]]]],
    ["s", "X-ray", ["Not for all; only if treatment fails"]],
    ["s", "Before home", ["Shows how to use the inhaler", "Knows triggers and danger signs", "Influenza vaccine every year", "Step up long-term treatment if not controlled"]],
    ["tb", "Asthma or COPD?", ["", "Asthma", "COPD"], [["Begins", "Child or young adult", "After 40"], ["Course", "Attacks, well in between", "Always there, slowly worse"], ["Smoke", "Rare", "Usual"], ["Hay fever, eczema, family", "Often", "Rare"], ["Triggers", "Often known", "None"], ["Wheeze", "Nearly always", "May be there"]]]],
  cmp: [
    ["Deriphyllin or aminophylline drip", "In life-threatening attacks", "GINA does not advise it as routine. **Ipratropium and magnesium 2 g IV** instead", "Use ipratropium and magnesium first", "diff", ["gina"]],
    ["Salbutamol in the first hour", "Now, then every 4 to 6 hours", "**Every 20 minutes for 1 hour**, then as needed", "Every 4 hours is far too rare in a severe attack", "diff", ["gina"]],
    ["Steroid", "Injection first", "Tablets work as well as injections if the patient can swallow", "Prednisolone early", "diff", ["gina"]],
    ["Oxygen", "No target", "GINA 2026: **92 to 95%** in adults", "Enough, not too much", "adds", ["gina"]],
    ["Long-term", "“Step up therapies”", "**Never salbutamol alone.** Inhaled steroid for all, best with formoterol, also as the reliever", "Leave hospital with an inhaled steroid", "adds", ["gina"]]],
  flag: ["Deriphyllin “1 to 2 ampoules” has no weight, no milligrams and no warning. Never give it as a fast injection, or on top of theophylline tablets, without a senior: it can cause seizures and heart rhythm trouble.", "Hydrocortisone is 200 mg on one line and 100 mg on another."],
  rel: [["asthma-adult", "Asthma, adults"], ["asthma-child", "Asthma, children"], ["asthma-pregnancy", "Asthma in pregnancy"]] },

{ id: "cancer", pg: "75–77", pdf: 98, t: "Lung cancer",
  one: ["**Over 40 with blood in the sputum: X-ray and refer now.** Also cough, weight loss, clubbing, hoarse voice or hard nodes in the neck."],
  b: [
    ["s", "Risk", ["Tobacco", "Asbestos, silica, beryllium", "Family"]],
    ["tb", "Signs", ["Where", "What"], [["Body", "Fever, no appetite, weight loss, tired, pale"], ["Lung", "Cough, blood, breathless, pain, stridor"], ["Spread", "Neck nodes, jaundice (liver), cannot swallow (gullet)"], ["Hands", "Clubbing"]]],
    ["s", "Tests", ["X-ray, blood count", "Refer: CT, MRI, node biopsy, fluid test, ultrasound"]],
    ["s", "Treat", ["Pain relief, food, blood if needed", "Hospital abroad or national centre: surgery, chemotherapy, radiotherapy"]]],
  cmp: [
    ["Who needs a fast check", "Refer to confirm", "NICE: **40 or over with unexplained blood in the sputum**, or a suspicious X-ray: seen within 2 weeks", "In Bhutan exclude TB at the same time, but do not wait for it", "adds", ["nicelung"]],
    ["Normal X-ray", "Not discussed", "Does not exclude cancer. Signs stay: CT", "Repeat or refer", "adds", ["nicelung"]]],
  rel: [["lung-cancer-adult", "Lung cancer"], ["haemoptysis-adult", "Blood in the sputum"]] },

{ id: "tests", pg: "79–82", pdf: 102, t: "Spirometry and peak flow",
  one: ["**FEV1 ÷ FVC under 0.7 = blocked airways.** Peak flow: compare with normal, or better with the patient’s own best."],
  b: [
    ["do", "Spirometry", ["Sit straight, nose clip, lips tight round the tube.", "Breathe in as deep as you can.", "Blow hard, fast and long.", "Three times, keep the best."]],
    ["s", "Read it", ["FEV1 ÷ FVC under 0.7: blocked airways", "FEV1 and FVC over 80% of predicted: normal", "Do not test in a severe attack"]],
    ["do", "Peak flow (PEF)", ["Pointer to zero, stand or sit straight.", "Deep breath, one short hard blow.", "Read the scale. Best of three."]],
    ["tb", "PEF in % of normal or best", ["PEF", "Colour", "Means"], [["80 to 100%", "Green", "Good control"], ["50 to 80%", "Yellow", "Careful: change the medicine"], ["Under 50%", "**Red**", "Severe: quick reliever and doctor now"]]],
    ["tb", "Normal PEF, women (L/min)", ["Age", "140 cm (55 in)", "152 cm (60)", "165 cm (65)", "178 cm (70)", "190 cm (75)"], [
      ["20", "390", "423", "460", "496", "529"], ["30", "380", "413", "448", "483", "516"], ["40", "370", "402", "436", "470", "502"], ["50", "360", "391", "424", "457", "488"], ["60", "350", "380", "412", "445", "475"], ["70", "340", "369", "400", "432", "461"]]],
    ["tb", "Normal PEF, men (L/min)", ["Age", "152 cm (60 in)", "165 cm (65)", "178 cm (70)", "190 cm (75)", "203 cm (80)"], [
      ["20", "554", "602", "649", "693", "740"], ["30", "532", "577", "622", "664", "710"], ["40", "509", "552", "596", "636", "680"], ["50", "486", "527", "569", "607", "649"], ["60", "463", "502", "542", "578", "618"], ["70", "440", "**477** (printed 677)", "515", "550", "587"]]],
    ["p", "In between", "Ages in between (25, 35 …) lie half way."]],
  flag: ["**Two misprints in the men’s table** at 65 inches: age 65 says 690 and age 70 says 677. The numbers around them show that **490** and **477** are meant. With the printed numbers a healthy old man would look very ill."],
  rel: [["spirometry-interpretation", "Reading spirometry"], ["lung-function-tests", "Lung function tests"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg3", title: "Lungs and breathing: STG 2024, chapter 3", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Pneumonia, lung abscess, effusion, pneumothorax, bronchitis, COPD, bronchiectasis, asthma and lung cancer, compared with WHO, GOLD, GINA, BTS and NICE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["pneumonia-adult", "asthma-adult", "copd-adult", "pneumothorax-adult", "bronchiectasis-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Fever, crackles, one side</h4><p>Pneumonia: antibiotic, 5 to 7 days.</p></div>
<div><h4>Foul sputum, hole on X-ray</h4><p>Abscess: 3 to 6 weeks, refer.</p></div>
<div><h4>Stony dull</h4><p>Fluid: X-ray, tap, find the cause.</p></div>
<div><h4>Hollow and silent, one side</h4><p>Pneumothorax. Shock: needle now.</p></div>
<div><h4>Wheeze that comes and goes</h4><p>Asthma: salbutamol every 20 minutes, steroid.</p></div>
<div><h4>Smoker over 40</h4><p>COPD: oxygen 88 to 92%, prednisolone 5 days in a flare.</p></div>
<div><h4>Cough after a cold</h4><p>Bronchitis: no antibiotic.</p></div>
<div><h4>Blood in sputum</h4><p>TB test, X-ray, think of cancer.</p></div>
</div>
${chart("Breathless adult", [e("SpO₂, breathing, pulse, pressure. Sit up. Oxygen if low"), a, d("What do you hear?"), a, b([
 ["Wheeze", d("Which patient?"), b([["Young, attacks, allergies", s("Asthma")], ["Smoke, over 40, always short of breath", s("COPD")], ["Lying flat is worse, swollen legs", s("Think of heart failure")]])],
 ["Silent on one side", d("Tap"), b([["Too hollow", e("Pneumothorax. Low pressure: needle at once")], ["Stony dull", s("Fluid: X-ray, tap")]])],
 ["Crackles on one side", s("Pneumonia: X-ray, antibiotic")],
 ["Silent on both sides", e("Life-threatening asthma")],
 ["Clear chest", e("Think of a clot in the lung, anaemia, acid blood")]])])}` },
top("exam"),
top("pneumonia", chart("Adult with pneumonia", [s("Count CURB-65, measure SpO₂"), a, b([
 ["0 to 1, SpO₂ normal", ok("Home: tablets 5 to 7 days, see again in 2 to 3 days")],
 ["2", s("Ward for a short time")],
 ["3 or more, or respiratory distress", e("Hospital, oxygen, IV antibiotic within 1 hour, ICU advice")]]), a, d("Better after 2 to 3 days?"), a, b([["Better", ok("Tablets, stop after 5 days if stable")], ["Not better", e("X-ray: fluid, abscess? TB? Wrong drug?")]])]),
 drugs(["amoxicillin", "amoxicillin"], ["doxycycline", "doxycycline"], ["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"], ["ceftriaxone", "ceftriaxone"], ["cotrimoxazole", "co-trimoxazole"]) + calc("curb65", "Calculator: CURB-65") + `<p>See also <a href="#/bt/nag/a-chest">pneumonia in the Bhutan antibiotic guideline</a>.</p>`),
top("abscess", "", drugs(["coamoxiclav", "co-amoxiclav"], ["metronidazole", "metronidazole"])),
top("effusion", chart("Fluid on the X-ray", [d("Both sides, with heart, kidney or liver disease?"), a, b([
 ["Fits well", s("Treat the disease. Tap if it does not get better")],
 ["One side, or fever", s("Tap with ultrasound"), a, b([["Pus, or pH 7.2 or less", e("Chest drain and antibiotic")], ["Many lymphocytes, high ADA", s("TB treatment")], ["Cancer cells or bloody", s("Refer")]])]])])),
top("pneumothorax", chart("Pneumothorax", [d("Low pressure, very breathless, neck veins full?"), a, b([
 ["Tension signs", e("Needle or finger opening now, then a tube")],
 ["Stable", d("Trauma, lung disease, both sides, low SpO₂, or over 50 and a smoker?"), b([["Any of these", e("Chest tube, admit")], ["None of these", d("Much pain or breathlessness?"), b([["Much", s("Needle or small drain")], ["Little", ok("Watch, X-ray again. No flying")]])]])]])])),
top("bronchitis"),
top("copd", chart("COPD flare", [e("Sit up. SpO₂. Oxygen to 88 to 92%"), a, s("Salbutamol + ipratropium nebuliser"), a, s("Prednisolone 40 mg, 5 days"), a, d("Sputum more yellow or green?"), a, b([["More pus", s("Antibiotic 5 days")], ["No change in colour", s("No antibiotic")]]), a, d("Drowsy, tired, or blood gas acid?"), a, b([["Any of these", e("Mask ventilation, refer now")], ["None of these", ok("Go on, check inhaler use, stop smoking")]])]),
 drugs(["salbutamol", "salbutamol"], ["ipratropium", "ipratropium"], ["tiotropium", "tiotropium"], ["fluticasone_salmeterol", "fluticasone + salmeterol"], ["prednisolone", "prednisolone"], ["theophylline", "theophylline"]) + calc("goldabe", "Calculator: GOLD groups")),
top("bronchiectasis"),
top("asthma", chart("Asthma attack in an adult", [e("Oxygen to 92 to 95%"), a, s("Salbutamol, again every 20 minutes for 1 hour"), a, s("Prednisolone, or hydrocortisone IV"), a, d("Severe or life-threatening?"), a, b([
 ["Mild or moderate", s("Look again after 1 hour"), a, b([["Good", ok("Home: inhaled steroid, prednisolone, plan")], ["Not good", e("Treat as severe")]])],
 ["Severe", e("Add ipratropium. Magnesium 2 g IV over 20 minutes"), a, s("Admit")],
 ["Drowsy, confused, silent chest", e("The same at once + ICU, tube ready. Do not send without a doctor")]])]),
 drugs(["salbutamol", "salbutamol"], ["ipratropium", "ipratropium"], ["magnesium_sulfate", "magnesium sulphate"], ["hydrocortisone_iv", "hydrocortisone"], ["prednisolone", "prednisolone"], ["budesonide_formoterol", "budesonide + formoterol"]) + calc("asthmaadult", "Calculator: asthma attack")),
top("cancer", chart("Blood in the sputum", [d("Much blood, over about a cup a day?"), a, b([["Much", e("Bleeding side down, oxygen, refer now")], ["Little", s("TB test, chest X-ray"), a, d("Over 40, smoker, or X-ray not normal?"), b([["Any of these", e("Refer for CT")], ["None of these", s("Treat what you find. Again: CT")]])]])])),
top("tests"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The ATS, GOLD, GINA, BTS, ERS and NICE guidelines were read as summaries. WHO AWaRe was read in the original.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Stony dull or hollow: what is where?", "Stony dull: fluid. Too hollow: air.")}
${qa("Student", "Vibration of the voice: more or less?", "More over solid lung (pneumonia). Less over fluid, air and emphysema.")}
${qa("Student", "Which ratio shows blocked airways?", "FEV1 ÷ FVC under 0.7.")}
${qa("Student", "Definition of chronic bronchitis?", "Wet cough on most days for 3 months, in 2 years in a row.")}
${qa("Student", "Which drugs can start an asthma attack?", "Aspirin, ibuprofen and similar, beta blockers, also as eye drops.")}
${qa("Intern", "Asthma, chest silent. Is the wheeze gone because it is better?", "No. Almost no air moves. Life-threatening: call the ICU.")}
${qa("Intern", "Yellow sputum, chest clear, no fever. Antibiotic?", "No. Acute bronchitis is viral. Explain that it can last 3 to 4 weeks.")}
${qa("Intern", "COPD, SpO₂ 86%. Oxygen to 99%?", "No. 88 to 92%.")}
${qa("Intern", "Seven days of amoxicillin for a lung abscess?", "Too short. 3 to 6 weeks, with a drug against mouth germs, until the X-ray is clear.")}
${qa("Intern", "Shocked patient, one side hollow and silent. X-ray first?", "No. Open the chest with needle or finger at once.")}
${qa("Doctor", "Pneumonia with ampicillin and gentamicin, day 3, still 39 °C?", "X-ray for fluid or abscess. Think of Mycoplasma, scrub typhus, Staphylococcus, TB. Change to ceftriaxone with a macrolide or doxycycline.")}
${qa("Doctor", "Severe asthma on theophylline tablets. Deriphyllin drip?", "No. Risk of seizures and rhythm trouble. Ipratropium, magnesium 2 g over 20 minutes, steroid, ICU.")}
${qa("Doctor", "Young man, large pneumothorax, hardly breathless. Tube?", "Not always. Watching is allowed by the British guideline if he can come back quickly. Decide together.")}
${qa("Doctor", "Man of 70 years, 165 cm, PEF 400. Is it 59%?", "Only with the misprint 677. Correct normal is 477: 400 is 84%.")}
${qa("Doctor", "Effusion with heart failure: ibuprofen for pain?", "No. It holds salt and harms the kidney. Paracetamol.")}
${qa("Case", "Woman of 62, cooks on wood fire, breathless for years. Now 3 days worse, green sputum, SpO₂ 84%, wheeze.", O(["COPD flare.", "Sit up, oxygen to 88 to 92%.", "Salbutamol + ipratropium nebuliser.", "Prednisolone 40 mg a day for 5 days.", "Green sputum: antibiotic for 5 days.", "Drowsy? Blood gas, mask ventilation, refer.", "Before home: long-acting inhaler, chimney or gas, vaccines, walking."]))}
${qa("Case", "Man of 24, speaks single words, 34 breaths, pulse 130, SpO₂ 88%.", O(["Severe asthma.", "Oxygen to 92 to 95%.", "Salbutamol + ipratropium every 20 minutes.", "Prednisolone 40 to 50 mg or hydrocortisone IV.", "Magnesium 2 g IV over 20 minutes if not better.", "Drowsy or silent chest: ICU.", "Home only with an inhaled steroid and a written plan."]))}
${qa("Case", "Farmer of 45 who drinks much: 3 weeks fever, cups of foul sputum, bad teeth, clubbing.", O(["Lung abscess after breathing in mouth contents.", "X-ray, sputum culture and TB test.", "Co-amoxiclav, or ampicillin with metronidazole.", "3 to 6 weeks; X-ray until closed.", "Not better, or very large: refer for drainage.", "Dentist. Help with alcohol. Exclude a blocked airway by cancer."]))}
${qa("Case", "Smoker of 58, blood in sputum twice, X-ray normal, TB test negative.", O(["A normal X-ray does not exclude cancer.", "Refer for CT now.", "Neck nodes, clubbing, liver, weight.", "Help to stop smoking today."]))}` },
refs("stg3", ["aware22", "atscap25", "gold26", "gina", "bts23", "msdabsc", "nicecough", "ersbe25", "nicelung"])
]});
})();
