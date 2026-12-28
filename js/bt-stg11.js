/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 11 (Gynaecology, obstetrics), pages 231 to 253. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "anaemia", pg: "231–232", pdf: 254, t: "Anaemia in pregnancy",
  one: ["Haemoglobin **under 11**. Iron tablets, albendazole, food. **Under 7, or no better after 2 weeks: refer.**"],
  b: [
    ["tb", "How bad (as printed)", ["Mild", "Moderate", "Severe"], [["9 to 11 g/dL", "7 to 8.9", "**Under 7**"]]],
    ["s", "Causes", ["Too little iron and folic acid", "Blood loss: heavy periods, gut"]],
    ["s", "Signs", ["Tired, breathless, cannot think; pale eyelids, mouth and nails", "Eats earth or ice (pica)"]],
    ["s", "Tests", ["Haemoglobin, blood count, film, iron tests"]],
    ["do", "Do", ["Iron with folic acid + vitamin C, 1 tablet a day from **12 weeks**.", "Albendazole at 20 weeks.", "Anaemic: does she take the tablets?", "Haemoglobin again after **2 weeks**.", "Not better, or under 7: refer."]],
    ["s", "Teach", ["No milk, tea or calcium together with iron", "One extra meal a day, green leaves", "Metal taste, vomiting, constipation, black stool are normal with iron"]]],
  cmp: [
    ["Limits", "Mild 9 to 11, moderate 7 to 8.9", "WHO 2024: mild 10 to 10.9, moderate **7 to 9.9**, severe under 7; anaemia in the middle months starts **under 10.5**", "Under 7 is severe in both", "diff", ["whohb24"]],
    ["Iron", "1 tablet a day", "WHO: 30 to 60 mg iron and 0.4 mg folic acid a day; **anaemic: 120 mg** until normal", "Late in pregnancy or tablets not kept: iron into the vein", "adds", ["whoanc16"]]],
  flag: ["Albendazole is printed as **100 mg**. The usual single dose is **400 mg** (WHO), after the first 3 months. Probably a misprint."],
  rel: [["anaemia-preg", "Anaemia in pregnancy"]] },
{ id: "abortion", pg: "232–235", pdf: 255, t: "Miscarriage (abortion)",
  one: ["Bleeding in early pregnancy: shock? Pregnancy test, **exclude ectopic**. Neck of the womb open or closed? Fever = septic: antibiotic, empty the womb."],
  b: [
    ["s", "Meaning", ["Loss of the pregnancy before **20 weeks** (WHO, by the book) or **26 weeks** (Bhutan’s newborn unit)"]],
    ["s", "Causes", ["Older mother, chromosomes; infection; harmful medicine; diabetes, high pressure; blow to the belly"]],
    ["tb", "Six kinds", ["Kind", "Signs", "Do"], [
      ["Threatened", "Bleeding, pain; **neck closed**", "Rest, folic acid (book)"],
      ["Inevitable", "Bleeding, pain; **neck open**", "Shock care, ultrasound, antibiotic by mouth, refer to empty"],
      ["Incomplete", "Parts came out, **heavy bleeding**, soft big womb, neck open", "Shock care, refer to empty"],
      ["Complete", "All came out, little bleeding, **womb empty** on ultrasound", "Watch"],
      ["**Septic**", "**Fever, pain**, bleeding", "Shock care, **ampicillin + metronidazole IV**, refer to empty"],
      ["Missed", "Missed periods, spotting, neck closed; ultrasound: no heartbeat or empty sac", "Refer to empty"]]],
    ["s", "Tests", ["Pregnancy test, blood count, blood group and Rh, cross-match, ultrasound"]],
    ["s", "Afterwards", ["Watch for bleeding and fever; contraception; plan the next pregnancy"]]],
  cmp: [
    ["Threatened", "Complete bed rest", "Bed rest has no proven use. NICE: **progesterone 400 mg vaginal twice a day** when bleeding now **and** a miscarriage before", "Walk normally; see again", "diff", ["ng126"]],
    ["Emptying the womb", "Refer for evacuation", "Also **misoprostol** or waiting, when stable", "Ask what she prefers", "adds", ["ng126"]],
    ["Septic", "Ampicillin + metronidazole", "Add **gentamicin**, or clindamycin with gentamicin", "Three drugs, as in the STG for infection after birth", "diff", ["whoperi15"]],
    ["Rh negative", "Test only", "Anti-D by weeks and kind, by your national rule", "Ask the blood bank", "adds", ["ng126"]]],
  rel: [["miscarriage-preg", "Miscarriage"], ["abortion-care", "Abortion care"], ["recurrent-miscarriage", "Again and again"]] },
{ id: "ectopic", pg: "235–236", pdf: 258, t: "Ectopic pregnancy",
  one: ["**Woman who can be pregnant + belly pain or fainting = pregnancy test now.** Positive and shocked: blood, operation, no waiting for the scan."],
  b: [
    ["s", "Risk", ["PID, operation or tying of the tubes, ectopic before, infertility"]],
    ["s", "Signs", ["Missed period, low belly pain, bleeding; faint; **pain at the tip of the shoulder**; urine complaints", "Tender belly and side, **pain on moving the cervix**, low pressure, fast pulse"]],
    ["s", "Tests", ["Pregnancy test, haemoglobin, group, cross-match, ultrasound"]],
    ["do", "Do", ["Shock: 20 mL/kg fluid fast, then whole blood.", "Pain relief.", "Refer for operation."]]],
  cmp: [
    ["Fluid in shock", "20 mL/kg", "Only as much as keeps her awake with a pulse; **blood early**", "Taken over from the care of injuries with bleeding", "diff", ["nice39"]],
    ["Small, not burst, stable", "Operation", "**Methotrexate** possible, or watch, with hCG checks", "Only where hCG can be measured", "adds", ["ng126"]]],
  rel: [["ectopic-preg", "Ectopic pregnancy"]] },
{ id: "mole", pg: "236–238", pdf: 259, t: "Molar pregnancy",
  one: ["Womb **too large**, much vomiting, bleeding, “snowstorm” on ultrasound. Suction in hospital, then **hCG until normal, no new pregnancy**."],
  b: [
    ["s", "Risk", ["Older parents, mole before, chromosomes. Two kinds: complete and partial"]],
    ["s", "Tests", ["hCG in blood, blood count, group, cross-match, ultrasound, chest X-ray, liver, kidney"]],
    ["do", "Do", ["Shock care.", "Refer for suction.", "Contraception."]],
    ["s", "Follow", ["hCG **each week until 3 are normal**", "Then each month: **3 months** (complete), **1 month** (partial)", "Does not fall: chemotherapy", "Next pregnancy: early ultrasound; hCG 6 weeks after it"]]],
  cmp: [
    ["Complete mole, after normal", "3 months", "FIGO: **6 months**", "Bhutan’s time is shorter; the specialist decides", "diff", ["gtd21"]],
    ["Partial mole", "1 month", "One more normal test after a month", "", "same", ["gtd21"]]],
  rel: [["gestational-trophoblastic", "Molar pregnancy"]] },
{ id: "pressure", pg: "238–242", pdf: 261, t: "High blood pressure, pre-eclampsia, eclampsia",
  one: ["**140/90 or more after 20 weeks: test the urine.** Headache, eyes, pain under the ribs: danger. **Magnesium** first, lower the pressure, birth is the cure."],
  b: [
    ["tb", "Names", ["Name", "Meaning"], [["Chronic", "140/90 or more **before 20 weeks**"], ["Gestational", "After 20 weeks, no protein"], ["Pre-eclampsia", "After 20 weeks with **protein**, or **160/110** or more also without"], ["On top of chronic", "Chronic + signs of pre-eclampsia"], ["**Eclampsia**", "Seizure with high pressure"]]],
    ["tb", "Aspirin 150 mg a day from 12–16 to 36 weeks", ["One of these", "Or two of these"], [["Pre-eclampsia before, twins, chronic high pressure, diabetes, kidney disease, lupus or antiphospholipid", "First child, BMI over 30, mother or sister had it, 35 years or older, poverty, small baby or bad outcome before, over 10 years since the last"]]],
    ["s", "Danger signs", ["Headache, sight, pain under the ribs, vomiting, bleeding with pain"]],
    ["s", "Tests", ["Urine protein; blood count, kidney, liver, ultrasound"]],
    ["dose", "Without danger signs (one of them)", [["Methyldopa", [["Dose", "250 mg twice a day"]]], ["Hydralazine", [["Dose", "25 mg twice a day"]]], ["Nifedipine", [["Dose", "20 mg twice a day"]]], ["Visit", [["", "After 3 days; teach the danger signs; growth of the baby"]]]]],
    ["dose", "Pre-eclampsia: admit", [["Hydralazine drip", [["Mix", "40 mg in 500 mL saline"], ["Rate", "10 drops a minute, 10 more every 30 minutes until 140/90"]]], ["or Labetalol IV", [["Dose", "20 mg, double every 30 minutes, 220 mg at most"]]], ["Magnesium", [["Give", "Loading dose (below)"]]], ["Dexamethasone, baby early", [["Dose", "6 mg IM every 12 hours, 4 times"]]], ["Then", [["", "Heartbeat of the baby, refer"]]]]],
    ["do", "Seizure", ["Airway, oxygen, **on the left side**.", "**Magnesium.**", "Heartbeat of the baby; dexamethasone if early.", "Refer."]],
    ["tb", "Magnesium sulphate 50% (2 mL = 1 g)", ["Step", "How"], [
      ["Start, vein: **4 g**", "8 mL + 12 mL water (= 20%), over **5 minutes**"],
      ["Start, muscle: **10 g**", "5 g (10 mL) + 1 mL lidocaine 2% deep in **each** buttock"],
      ["Seizure again after 15 minutes: **2 g**", "4 mL + 6 mL water, IV over 5 minutes"],
      ["Then", "**5 g in the muscle every 4 hours**"]]],
    ["red", "Before each dose: stop magnesium if", ["**Knee reflex gone**", "**Breathing under 12**", "Urine **under 100 mL in 4 hours**"]],
    ["s", "Later", ["Pressure and signs; contraception; next pregnancy; pressure every 6 to 12 months"]]],
  cmp: [
    ["Antidote", "**Not mentioned**", "**Calcium gluconate 1 g IV slowly**, breathe for her", "Lay it beside the magnesium", "adds", ["whopre11"]],
    ["Breathing limit", "12", "WHO: **16**", "16 is safer", "diff", ["whopre11"]],
    ["How long magnesium", "Not given", "**24 hours** after birth or after the last seizure", "", "adds", ["whopre11"]],
    ["Pre-eclampsia without protein", "Only from 160/110", "Also with low platelets, high creatinine or liver tests, lung water, headache, sight", "No protein does not exclude it", "diff", ["whopre11"]],
    ["160/110", "Until 140/90", "Treat within **30 to 60 minutes**; not too fast. Also **nifedipine by mouth**", "A sudden fall harms the baby", "adds", ["whopre11"]],
    ["Calcium", "Not mentioned", "WHO: 1.5 to 2 g a day where food has little", "", "adds", ["whoanc16"]]],
  flag: ["Table 11.2 has the wrong heading, “Types of abortion”; it shows the risks for high pressure."],
  rel: [["preeclampsia-preg", "Pre-eclampsia"], ["postpartum-hypertension", "High pressure after birth"]] },
{ id: "labour", pg: "242–244", pdf: 265, t: "Labour that takes too long",
  one: ["**12 hours or more after 4 cm.** Three questions: power, passenger, passage. **Obstructed: never oxytocin, refer or cut.**"],
  b: [
    ["tb", "Why (3 P)", ["Power", "Passenger", "Passage"], [["Weak contractions, tired mother", "Bad position, large baby", "Narrow pelvis, tumour"]]],
    ["s", "Signs", ["Exhausted, strong pain, dry, fast pulse", "Neck opens slowly, head does not come down, **green water**, tender womb, swollen perineum"]],
    ["tb", "Obstructed or not", ["Not obstructed", "**Obstructed**"], [["Lies lengthwise, lower part not stretched, **weak contractions**, heart of the baby fine", "Head high or bad position, **lower part stretched, ring (Bandl)**, full bladder, mother dry with fast pulse, baby in distress, skull bones overlap"]]],
    ["do", "Health centre", ["Pressure, pulse, pallor, dryness; Ringer’s lactate; catheter.", "Ampicillin 1 g IV, then 500 mg every 6 hours.", "Blood group, haemoglobin.", "Both well and **head at the outlet**: episiotomy with local anaesthetic, deliver.", "Bad position or obstructed: refer with escort and blood donor."]],
    ["do", "District hospital", ["The same steps.", "Vacuum when nothing speaks against it.", "Not possible or obstructed: caesarean at once, or refer with 2 donors."]],
    ["s", "Refer at once", ["Breech, across, face, brow, hand beside the head, cord", "Neck fully open, head stuck, does not come down"]],
    ["s", "Also", ["Partograph, 3 P again, vital signs, heartbeat of the baby, pethidine, fluid"]]],
  cmp: [
    ["When is it slow", "12 hours after 4 cm", "WHO 2018: active from **5 cm**; up to 12 hours (first baby) or 10 hours (later babies) is normal", "No knife only because of 1 cm an hour, if both are well", "diff", ["whoinp18"]],
    ["Antibiotic", "For all long labours", "WHO: only with a reason (fever, waters long gone, operation)", "", "diff", ["whoperi15"]]],
  rel: [["labour-preg", "Labour"], ["assisted-vaginal-birth", "Vacuum and forceps"]] },
{ id: "sepsis", pg: "244–246", pdf: 267, t: "Infection after birth (puerperal sepsis)",
  one: ["**Fever and tender womb or foul flow within 42 days.** Three antibiotics IV now, look for remains in the womb, refer if not better in 48 hours."],
  b: [
    ["s", "Risk", ["Caesarean, vacuum, long labour, waters long gone, many examinations, diabetes, anaemia, overweight, green water"]],
    ["s", "Signs", ["Pain, **over 38.5 °C**, foul flow, womb stays large and tender, fast pulse and breathing"]],
    ["s", "Tests", ["Blood count, CRP, urine and **blood culture**, liver, kidney, ultrasound"]],
    ["tb", "Antibiotics (adult)", ["Where", "Drugs"], [["Health centre, mild", "Ampicillin 1 g IV + metronidazole 400 mg 3 times a day by mouth, paracetamol"], ["Hospital", "**Ampicillin 1 g IV every 6 hours + metronidazole 500 mg IV every 8 hours + gentamicin 80 mg every 8 hours** (only with good urine)"]]],
    ["do", "Also", ["Fluid, pain relief, catheter, ultrasound for remains.", "Severe, or fever after 48 hours: refer.", "Pus in the pelvis: drain."]],
    ["s", "Fever but the womb is fine: look at", ["Breasts, loin (kidney), wound, lungs, **malaria** and others, **calf (clot)**"]]],
  cmp: [
    ["Drugs", "Ampicillin, gentamicin, metronidazole", "WHO: **clindamycin + gentamicin** first", "Bhutan’s three are a good second choice", "diff", ["whoperi15"]],
    ["Gentamicin", "80 mg every 8 hours", "**5 mg/kg once a day**", "Simpler, kinder to the kidney", "diff", ["whoperi15"]],
    ["Shock, breathing fast, confused", "Not separate", "Sepsis: antibiotic **within 1 hour**, lactate, fluid", "Flat, red, very ill: group A streptococcus, add clindamycin", "adds", ["whosep26"]]],
  flag: ["The limit is 38.5 °C in the text and **38 °C** in the chart. Use 38.", "In the health centre box the hours for ampicillin are missing; the hospital box says every 6 hours."],
  rel: [["puerperal-preg", "Infection after birth"], ["mastitis-preg", "Breast infection"], ["vte-pregnancy", "Clots in pregnancy"]] },
{ id: "gdm", pg: "246–248", pdf: 269, t: "Diabetes in pregnancy",
  one: ["**75 g sugar test at 24 to 28 weeks for all**, with a risk also at the first visit. Food, walking after meals. Not enough after 2 weeks: refer."],
  b: [
    ["s", "Risk", ["Diabetes or a big baby before, overweight, PCOS, family, over 35 years, lost or malformed baby"]],
    ["tb", "Positive with one of these", ["Fasting", "After 2 hours"], [["**100 to 125 mg/dL** (5.6 to 6.9)", "**140 to 199 mg/dL** (7.8 to 11.0)"]]],
    ["tb", "Aim", ["Fasting", "1 hour after food", "2 hours after food"], [["Under 105 mg/dL", "Under 155", "Under 126"]]],
    ["do", "Do", ["Food plan, exercise after meals.", "Fasting and 2-hour sugar after 2 weeks.", "Above the aim: refer (insulin)."]],
    ["s", "Birth", ["Badly controlled: by **37 weeks**. Well controlled: **38 to 39 weeks**"]],
    ["s", "After", ["Sugar test at **6 weeks and 6 months**, then each year"]]],
  cmp: [
    ["Limits", "100 and 140, no 1-hour value", "WHO: fasting **92**, 1 hour **180**, 2 hours **153** mg/dL", "The two systems find different women. The calculator shows both", "diff", ["whogdm13"]],
    ["Aim", "105, 155, 126", "ADA: **95, 140, 120**", "Aim lower if no low sugar", "diff", ["ada26"]],
    ["Birth when well", "38 to 39 weeks", "39 weeks to 40 weeks 6 days, with food alone (American obstetric advice)", "", "diff", []]],
  rel: [["dm-pregnancy", "Diabetes in pregnancy"]] },
{ id: "ovary", pg: "248–249", pdf: 271, t: "Ovarian cyst and tumour",
  one: ["Mostly harmless and found by chance. **Over 50, solid parts, water in the belly: cancer until proven otherwise. Sudden pain and vomiting: torsion.**"],
  b: [
    ["s", "Sizes", ["Normal working cysts: mostly not over **3 cm**, no signs", "Tumours: mostly over 5 cm; can be good or bad"]],
    ["s", "Risk", ["Over 50; cancer of ovary, breast or bowel in the family"]],
    ["s", "Signs", ["Heavy, dull pain, growing belly, bloating; pain with sex, urine often, back and thigh, periods change", "Very large: breath and stomach suffer", "Lump moves from side to side, less up and down"]],
    ["s", "Do", ["Ultrasound. Watch or operate"]]],
  cmp: [["Dangerous or not", "Ultrasound", "Also **CA-125** after the menopause, and ultrasound rules", "Bad signs: gynaecological cancer team first, no simple cutting out", "adds", ["nicelung"]]],
  rel: [["ovarian-adult", "Ovarian cyst"], ["ovarian-torsion", "Torsion"], ["ovarian-cancer", "Ovarian cancer"]] },
{ id: "aub", pg: "249–250", pdf: 272, t: "Abnormal bleeding from the womb",
  one: ["Pregnancy test, haemoglobin. **After the menopause: cancer until excluded.** Ibuprofen or the pill."],
  b: [
    ["s", "Causes: PALM-COEIN", ["**P**olyp, **A**denomyosis, **L**eiomyoma (fibroid), **M**alignancy", "**C**lotting, **O**vulation, **E**ndometrium, **I**atrogenic (medicine, coil), **N**ot classified"]],
    ["s", "Signs", ["Irregular, heavy, long or very little; pain; **bleeding after the menopause**; tired, pale"]],
    ["s", "Treat", ["Healthy weight, less stress", "Ibuprofen: less pain, less blood", "The pill: regular and less", "Refer for operation"]]],
  cmp: [
    ["Tests", "None listed", "Pregnancy test, blood count, ultrasound; **sample of the womb from about 45 years** or with risk", "Also look at the cervix", "adds", ["nice88"]],
    ["Best medicine", "Ibuprofen, pill", "**Hormone coil**; tranexamic acid 1 g 3 times a day on heavy days", "No pill with smoking over 35, migraine with aura, clots, high pressure", "adds", ["nice88"]]],
  rel: [["aub-adult", "Abnormal bleeding"], ["heavy-menstrual-bleeding-adolescent", "Heavy periods in girls"]] },
{ id: "pph", pg: "250–251", pdf: 273, t: "Heavy bleeding after birth (PPH)",
  one: ["**Shout, massage, oxytocin, tranexamic acid, two lines.** Then ergometrine, misoprostol, both hands, balloon. Refer early."],
  b: [
    ["s", "When and why", ["First: within 24 hours. Second: 24 hours to 6 weeks", "**4 T**: tone, trauma, tissue, thrombin (clotting)"]],
    ["s", "Risk", ["Slow or long labour, induction, large baby, vacuum, tears, high pressure, placenta grown in"]],
    ["s", "Signs", ["Much blood, fast pulse and breath, sweat, confused"]],
    ["do", "Do", ["Prevent: active third stage.", "ABC, **massage the womb**.", "2 large lines, blood group, haemoglobin; fluid fast; catheter.", "**Oxytocin 20 units** in 500 mL saline.", "**Tranexamic acid 1 g** IV over 10 minutes.", "Methylergometrine 0.2 mg IM: **not with high pressure**.", "Misoprostol 800 micrograms into the rectum.", "Both hands, condom balloon.", "Not enough, tear, placenta inside: refer."]]],
  cmp: [["Order", "One after the other", "WHO: **all together (E-MOTIVE)**: massage, oxytocin, tranexamic acid, fluid, look for the cause", "Measure the blood in a bag", "adds", ["whopph25"]], ["Misoprostol", "In the rectum", "**Under the tongue** works faster", "", "diff", ["whopph25"]]],
  rel: [["pph-preg", "Bleeding after birth"]] },
{ id: "trauma", pg: "251–253", pdf: 274, t: "Birth injuries, and first care of injuries",
  one: ["Most birth injuries heal alone. **Arm does not move: check collar bone, nerve, infection.** Large injuries: life first, then details."],
  b: [
    ["tb", "Birth injuries", ["Injury", "Sign", "Do"], [["Collar bone", "Swelling, pain", "Nothing"], ["Upper arm, thigh", "Bent limb", "Elastic bandage"], ["Erb’s palsy", "Weak arm", "Exercises"], ["Cephalhaematoma", "Swelling on the head", "Goes away alone"]]],
    ["do", "Injuries: six steps", ["Triage.", "First look: what kills now.", "Second look: everything.", "Make stable.", "Transfer.", "Final treatment."]],
    ["s", "Rules", ["Treat danger to life at once, in the simplest way", "Look at everything; look again when worse", "Stable first, then operate; refer if not possible here"]],
    ["tb", "When people die", ["At once", "Early", "Late"], [["Heart, large vessels, brain: only prevention helps", "**Chest, belly, pelvis, long bones: you can save them**", "Infection, organs fail: good first care prevents it"]]]],
  cmp: [["Swelling on the head after vacuum", "Cephalhaematoma", "Soft, crosses the seams, grows, baby pale: **subgaleal bleeding**, can kill in hours", "Measure head and pulse each hour", "adds", []], ["Erb’s palsy", "Exercises", "Not better after 1 to 3 months: nerve surgeon", "", "adds", []]],
  rel: [["birth-injury", "Birth injuries"], ["neonatal-brachial-plexus-palsy", "Arm palsy"], ["trauma-adult", "Injuries"], ["trauma-child", "Injured child"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg11", title: "Women’s health and pregnancy: STG 2024, chapter 11", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Anaemia, miscarriage, ectopic, eclampsia, long labour, infection and bleeding after birth, diabetes and more, compared with WHO, FIGO and NICE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["preeclampsia-preg", "pph-preg", "ectopic-preg", "miscarriage-preg", "dm-pregnancy"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Seizure in pregnancy</h4><p>Side, oxygen, magnesium 4 g IV + 10 g IM.</p></div>
<div><h4>160/110</h4><p>Lower within the hour.</p></div>
<div><h4>Pain, faint, missed period</h4><p>Ectopic: blood and operation.</p></div>
<div><h4>Bleeding after birth</h4><p>Massage, oxytocin, tranexamic acid.</p></div>
<div><h4>Fever after birth</h4><p>Three antibiotics, look in the womb.</p></div>
<div><h4>Labour stuck</h4><p>No oxytocin, refer.</p></div>
<div><h4>Bleeding after menopause</h4><p>Cancer until excluded.</p></div>
<div><h4>Haemoglobin under 7</h4><p>Refer.</p></div>
</div>
${chart("Bleeding or pain in early pregnancy", [e("Pulse, pressure. Shock: 2 lines, blood, call surgery"), a, s("Pregnancy test, haemoglobin, group and Rh"), a, d("What fits?"), a, b([
 ["Shock or pain with free fluid", e("Ectopic: operation, do not wait")],
 ["Fever, foul flow", e("Septic: three antibiotics IV, then empty the womb")],
 ["Neck open", s("Inevitable or incomplete: empty the womb")],
 ["Neck closed", d("Ultrasound"), b([["Heartbeat", s("Threatened: see again; miscarriage before: progesterone")], ["Dead or empty sac", s("Missed: wait, misoprostol or suction")], ["Snowstorm", s("Mole: refer, hCG")], ["Womb empty", e("Complete, too early, or ectopic: hCG again after 48 hours")]])]])])}` },
top("anaemia", "", drugs(["albendazole", "albendazole"], ["iron_sucrose", "iron sucrose"], ["folic_acid", "folic acid"]) + calc("hbcutoff", "Calculator: haemoglobin limits")),
top("abortion", "", drugs(["misoprostol", "misoprostol"], ["ampicillin", "ampicillin"], ["metronidazole", "metronidazole"], ["gentamicin", "gentamicin"])),
top("ectopic"), top("mole"),
top("pressure", chart("140/90 or more in pregnancy", [d("Seizure?"), a, b([
 ["Yes", e("Side, oxygen, magnesium loading dose, call, plan birth")],
 ["No", d("160/110 or headache, sight, pain under the ribs?"), b([
   ["Yes", e("Admit. Lower the pressure within the hour. Magnesium. Under 34 weeks: dexamethasone"), a, s("Refer; birth when stable")],
   ["No", d("Before 20 weeks?"), b([["Before", s("Chronic: methyldopa, aspirin 150 mg")], ["After", d("Protein or bad blood tests?"), b([["Yes", s("Pre-eclampsia: admit, watch, birth at 37 weeks")], ["No", s("Gestational: tablet, visit in 3 days")]])]])]])]]), a, e("After birth: danger goes on for days. Pressure again on days 3 to 6")]), drugs(["magnesium_sulfate", "magnesium sulphate"], ["calcium_gluconate", "calcium gluconate"], ["labetalol", "labetalol"], ["hydralazine", "hydralazine"], ["nifedipine", "nifedipine"], ["methyldopa", "methyldopa"], ["aspirin", "aspirin"], ["dexamethasone", "dexamethasone"]) + calc("mgso4", "Calculator: magnesium sulphate")),
top("labour", chart("Labour goes on too long", [s("Partograph, heartbeat of the baby, bladder empty, fluid"), a, d("Position good, lower womb not stretched, baby well?"), a, b([
 ["No: obstructed", e("Stop oxytocin. Fluid, catheter, antibiotic. Caesarean now or refer with blood donor")],
 ["Yes", d("Fully open and head at the outlet?"), b([["Yes", s("Deliver, vacuum where possible")], ["No", s("Break the waters, oxytocin in hospital"), a, d("Progress in 2 to 4 hours?"), b([["Progress", ok("Go on")], ["None", e("Caesarean")]])]])]])]), `<p>More: <a href="#/bt/cs">the caesarean chapter</a>.</p>` + drugs(["oxytocin", "oxytocin"], ["pethidine", "pethidine"], ["ampicillin", "ampicillin"])),
top("sepsis", chart("Fever after birth", [e("Fast breath, low pressure, confused? Sepsis: culture, antibiotic within 1 hour, fluid, refer"), a, d("Womb tender or large, foul flow?"), a, b([
 ["Yes", s("Ampicillin + gentamicin + metronidazole IV, ultrasound"), a, d("After 48 hours without fever?"), b([["No fever", ok("Stop after 24 to 48 hours without fever")], ["Still fever", e("Remains, pus, clot in a pelvic vein, other germ: refer")]])],
 ["No", s("Breast, urine, wound, lung, calf, malaria, scrub typhus")]])]), drugs(["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"], ["metronidazole", "metronidazole"])),
top("gdm", "", calc("gdm", "Calculator: sugar test in pregnancy") + drugs(["insulin_soluble", "insulin"], ["metformin", "metformin"])),
top("ovary"),
top("aub", "", drugs(["ibuprofen", "ibuprofen"], ["coc", "the pill"], ["tranexamic_acid", "tranexamic acid"])),
top("pph", "", `<p>Bhutan has a full guideline: see <a href="#/bt/pph">the chapter on bleeding after birth</a>.</p>` + drugs(["oxytocin", "oxytocin"], ["tranexamic_acid", "tranexamic acid"], ["methylergometrine", "methylergometrine"], ["misoprostol", "misoprostol"])),
top("trauma"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Several international guidelines were read as summaries or not at all for this page; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Threatened or inevitable miscarriage?", "Threatened: neck of the womb closed. Inevitable: open.")}
${qa("Student", "The 4 T of bleeding after birth?", "Tone, trauma, tissue, thrombin. Tone is by far the most common.")}
${qa("Student", "Gestational hypertension or pre-eclampsia?", "Pre-eclampsia also has protein in the urine or damage of an organ.")}
${qa("Student", "PALM-COEIN: which half do you see on a scan?", "PALM: polyp, adenomyosis, fibroid, cancer.")}
${qa("Student", "Why pain in the shoulder in ectopic pregnancy?", "Blood under the diaphragm.")}
${qa("Intern", "How do you mix 4 g of magnesium?", "8 mL of 50% + 12 mL of water, over 5 minutes.")}
${qa("Intern", "Before the next 5 g: what do you check?", "Knee reflex, breathing (WHO 16 or more), urine 100 mL or more in 4 hours.")}
${qa("Intern", "Magnesium, now breathes 6 a minute?", "Stop, breathe for her, calcium gluconate 1 g IV slowly.")}
${qa("Intern", "Heavy bleeding, 170/110. Ergometrine?", "No. Oxytocin, tranexamic acid, misoprostol.")}
${qa("Intern", "Iron tablets with morning tea?", "No. Tea stops the iron. Water or lemon juice.")}
${qa("Doctor", "Seizure 5 days after birth. Eclampsia?", "Yes, until excluded. Magnesium; then think of a clot in the brain veins.")}
${qa("Doctor", "Womb empty, hCG 900, no pain?", "Place unknown. Repeat after 48 hours; warn about ectopic.")}
${qa("Doctor", "Sugar test: fasting 95, 2 hours 135 mg/dL?", "STG: normal. WHO: diabetes in pregnancy (fasting 92 or more). Food advice and check the sugar.")}
${qa("Doctor", "Methyldopa after birth?", "Better change: it can make her sad. Nifedipine or enalapril.")}
${qa("Case", "First baby, 34 weeks, 170/112, headache, protein 3+.", O(["Severe pre-eclampsia.", "Magnesium 4 g IV + 10 g IM.", "Labetalol 20 mg IV or nifedipine 10 mg by mouth; aim 140 to 150 / 90 to 100.", "Platelets, liver, creatinine; heartbeat of the baby.", "Dexamethasone by your hospital’s rule.", "Refer with escort and calcium gluconate; birth when stable."]))}
${qa("Case", "Woman of 27, 7 weeks no period, fainted, 80/50, tender belly.", O(["Ectopic, burst, until proven otherwise.", "2 lines, cross-match, call surgery.", "Urine test: positive.", "Blood early, not litres of saline.", "Operation. No waiting for the scan."]))}
${qa("Case", "Third baby, 14 hours in labour, head high, ring above the bladder, baby 100 a minute.", O(["Obstructed, womb can burst.", "No oxytocin.", "Fluid, catheter, antibiotic, cross-match.", "Caesarean now, or refer with donor.", "Pain suddenly stops, shock: the womb has burst."]))}
${qa("Case", "Day 4 after birth, 39 °C, pulse 124, foul flow, womb tender.", O(["Infection of the womb with sepsis.", "Blood culture, lactate.", "Ampicillin, gentamicin, metronidazole within the hour.", "Fluid, urine each hour.", "Ultrasound for remains.", "Not better after 48 hours, or shock: refer."]))}` },
refs("stg11", ["whohb24", "whoanc16", "ng126", "whoperi15", "nice39", "gtd21", "whopre11", "whoinp18", "whosep26", "whogdm13", "ada26", "nicelung", "nice88", "whopph25"])
]});
})();
