/* Bhutan guidelines: National Standards for Blood Transfusion Service, edition 1, 2013. Our own summary; pages are printed page numbers (PDF page = printed + 2) */
(function () {
const topics = [
{ id: "system", pg: "12–15, 53–60", pdf: 14, t: "The service and its rules",
  one: ["Blood comes from **voluntary, unpaid donors**. Large centres collect and test; small hospitals **store, cross-match and give**."],
  b: [
    ["tb", "Three kinds of centre", ["Centre", "What it does"], [
      ["**National** (Thimphu)", "Everything, plus training, new methods, quality checks for the country"],
      ["**Regional**", "Finds donors, collects, tests, makes components, sends to the storage centres"],
      ["**Storage centre**", "Receives tested blood; grouping, cross-match, issue"]]],
    ["s", "Donor", ["Free will, no pay, no pressure; knows the risks and signs", "Donor and patient never learn each other’s names", "Must tell the truth: infected blood harms somebody"]],
    ["s", "Patient and doctor", ["Blood only for a clear need, only the component that is needed", "Explain benefit, risk and other ways; **the patient may refuse**", "Cannot decide, or a child: talk with the family, act for the good of the patient"]],
    ["s", "Goals of the National Blood Policy 2007", ["Enough, in time, safe, everywhere; nobody makes profit with blood"]]],
  flag: ["This is a plan from 2013. The <a href=\"#/bt/hss\">Health Service Standard 2019</a> still lets hospitals of every size collect and test donors’ blood, and names six blood centres: Thimphu, Mongar, Gelephu, Phuentsholing, Trongsa, Samdrup Jongkhar."] },

{ id: "donor", pg: "16–17, 23, 44–45", pdf: 18, t: "Who may donate?",
  one: ["**16–60 years, at least 45 kg, haemoglobin at least 12, last donation 3 months ago, healthy today.**"],
  b: [
    ["tb", "Limits", ["Point", "Limit"], [
      ["Age", "16–60; **16 and 17 with the parents’ written consent**; 60–65 when a doctor agrees"],
      ["Weight", "**45 kg for 350 mL, 50 kg for 450 mL**; never over 10 mL/kg"],
      ["Haemoglobin", "**12 g/dL**"],
      ["Blood pressure", "Upper 90–180, lower 50–100"],
      ["Last donation", "3 months"],
      ["Today", "No fever, alert, food within 8 hours, 5 hours of sleep, skin of the arm healthy"]]],
    ["do", "The way of the donor", ["Reads the leaflet; may step back without a reason", "Private talk: risky behaviour, signs of infection, tests, consent", "Questionnaire", "Look: yellow eyes, glands, rash, needle marks, tattoos", "Weight, temperature, pressure, haemoglobin, group", "Accepted, or told kindly why not and until when", "Donation, 15 minutes rest, drink, information note"]],
    ["s", "Ask about", ["Medicines, vaccines, tooth pulled in 3 days", "Heart, lung, kidney, liver, thyroid, fits, pressure, cancer signs, tuberculosis", "Operation in 6 months; tattoo, rabies vaccine, blood received in a year", "Hepatitis, HIV, sexual infection, partners; malaria in 3 years, malaria area in 6 months", "Bleeding tendency; pregnant, breastfeeding, abortion"]]],
  flag: ["The questionnaire asks whether the donor has eaten in 8 hours **in one question** with “feeling well”: ask both separately."],
  cmp: [
    ["Haemoglobin", "12 for all", "WHO: many countries use 12 for women, **13 for men**", "A man with 12.0–12.9 is mildly anaemic: look for the cause", "diff", ["whodonor"]],
    ["Age", "From 16", "WHO: usually 18–65; some countries take 16 and 17 with consent", "Follow the Bhutan limit with the written consent", "diff", ["whodonor"]]] },

{ id: "defer", pg: "17, 47–49", pdf: 49, t: "Not now, or never",
  one: ["Most “no” is only **not today**. Say the reason and the date to come back."],
  b: [
    ["tb", "Wait", ["Reason", "How long"], [
      ["Aspirin, other medicines, antibiotics", "3 days after the last one; antibiotics course finished"],
      ["Vitamins, pill", "No wait"],
      ["Vaccine: hepatitis A or B, tetanus, rabies (without a bite: added)", "48 hours"],
      ["Rubella vaccine", "4 weeks"],
      ["Hepatitis B immunoglobulin", "12 months"],
      ["Tooth pulled", "1 week"],
      ["Fever, flu", "2 weeks"],
      ["Urine infection", "3 weeks"],
      ["Dengue, bronchitis, dysentery, gastroenteritis, typhoid", "4 weeks after recovery"],
      ["Small operation, small fracture", "3 months"],
      ["Big operation, big fracture, abortion, blood received", "6 months"],
      ["Childbirth, breastfeeding", "12 months after birth"],
      ["Malaria area visited", "6 months"],
      ["**Malaria**, or medicine for it", "**3 years**"],
      ["Jaundice; syphilis, gonorrhoea treated; prison over 72 hours", "12 months"],
      ["Risky sexual contact", "6 months (see below)"],
      ["Epilepsy", "3 years after treatment; none when only in childhood"],
      ["Tuberculosis", "5 years after recovery"]]],
    ["s", "Accept with", ["Light allergy, migraine, cold without fever, quiet gout or gallstones, stomach disease on diet or antacid", "Diabetes with diet or **one** tablet", "Hypothyroidism, 6 months stable", "Iron deficiency after treatment; asthma when free of medicine"]],
    ["red", "Never", ["**Hepatitis B, C or HIV**; injected drugs", "Cancer, bleeding disease, other anaemias than iron deficiency", "Insulin or damage from diabetes; steroids for asthma; epilepsy", "High pressure with damage, heart disease; chronic kidney or liver disease; overactive thyroid"]]],
  flag: ["Tattoo and piercing: **6 months** on page 48, **12 months** on page 49 and in the questionnaire. Use 12 until the ministry decides.",
    "Risky sexual contact: “must not donate” (page 17), 6 months (page 48), one year (page 44).",
    "Epilepsy stands in both lists: 3 years (47) and never (48).",
    "Page 17 excludes all men who have sex with men, page 14 forbids discrimination. Several countries now ask every donor the same questions about recent behaviour instead."],
  rel: [["blood-donation", "Blood donation"]] },

{ id: "collect", pg: "17–23, 46", pdf: 19, t: "Taking the blood",
  one: ["**Check the name twice, number, never the name on the bag, finish in 8–12 minutes, rest 15 minutes.**"],
  b: [
    ["do", "Steps", ["Name and unit number agree", "Bag: date, clear fluid, no leak", "Clean the skin; one puncture; a second only when the donor agrees", "**350 mL** in a single bag (whole blood), **450 mL** in double or triple bags (components)", "Mix with CPDA-1, 1 part to 7 parts of blood", "Samples from the needle, **not from the bag**: 3 mL EDTA, 6 mL plain; label at once", "Seal the tube", "Over 12 minutes: no platelets from this bag"]],
    ["s", "Unit number", ["Begins with V (voluntary), R (family, replacement) or M (mobile camp)"]],
    ["s", "Label", ["Number, group, Rh, date taken, expiry, component, volume, test results", "Colours: **A yellow, B pink, O light blue, AB white**; black letters"]],
    ["s", "Tell the donor", ["Drink much; no heavy or dangerous work today; no smoking for 1 hour; plaster stays on for the day", "**“If you think your blood may not be safe, call us.”**"]],
    ["s", "Donor feels faint (added)", ["Stop, lie flat, legs up, talk, drink; slow pulse and low pressure that stay: doctor, fluid"]],
    ["s", "Records", ["Name, address, date, volume, time taken, group, haemoglobin, illness, tests, refusals, reactions, bags thrown away", "Serum of each donor: 2 mL at −20 °C for one year"]],
    ["s", "Blood taken as treatment", ["Doctor’s order; **never used for others**"]]] },

{ id: "auto", pg: "19–20", pdf: 21, t: "Own blood before an operation",
  one: ["Only for planned operations: from **35 days** to **72 hours** before, one bag every 5–7 days, haemoglobin at least **11**."],
  b: [["s", "Rules", ["Same questions and the same infection tests as for others", "Iron tablets", "Written consent if the bag may later go to somebody else"]]],
  cmp: [["Is it still useful?", "Described as a method", "Rarely advised today: the patient goes to the operation with less blood, half of the bags are thrown away", "Better: find and treat anaemia weeks before, tranexamic acid, careful surgery", "diff", ["whopbm"]]] },

{ id: "test", pg: "24–25", pdf: 26, t: "Testing the donor’s blood",
  one: ["**No bag leaves before all tests are negative**: HIV 1 and 2, hepatitis B, hepatitis C, syphilis, and malaria in malaria districts."],
  b: [
    ["tb", "What is looked for", ["Infection", "Test"], [
      ["HIV 1, 2", "Antibody"], ["Hepatitis B", "HBsAg"], ["Hepatitis C", "Antibody"], ["Syphilis", "Treponemal antibody"], ["Malaria", "Antigen, all four species"]]],
    ["s", "Method", ["**ELISA for every bag**", "Rapid test only when blood is needed now and none is there; **test again with ELISA afterwards**"]],
    ["s", "Group of the bag", ["Cells and serum, in the tube", "Rh negative: look for **weak D**. Weak D found: the bag counts as **Rh positive**"]],
    ["s", "Donor with a positive test", ["The bag is destroyed", "Talk in private: a screening test can be falsely positive; confirm at the counselling centre", "No donation meanwhile"]],
    ["s", "Donor with negative tests", ["Praise, invite again, stay at low risk"]]],
  flag: ["Page 24 speaks of “four infections” and then lists five: malaria is the fifth, for the malaria districts."],
  cmp: [["The window after infection", "HIV antibody alone is the minimum", "WHO: better a test for **antigen and antibody** together; rich countries add the search for the virus (NAT), which shortens the window", "No test finds an infection of yesterday: honest donors protect more than any machine", "adds", ["whoscreen"]]] },

{ id: "parts", pg: "26–27", pdf: 28, t: "The components: how much, how to keep",
  one: ["**Red cells 5 mL/kg raise haemoglobin by 1–1.5. Plasma 15 mL/kg. Platelets 1 bag for 10 kg.**"],
  b: [
    ["tb", "Dose", ["Component", "Volume", "Dose", "Effect"], [
      ["Whole blood", "350 mL", "**10 mL/kg**", "Haemoglobin +1–1.5 g/dL"],
      ["**Packed red cells**", "250 mL", "**5 mL/kg**", "Haemoglobin +1–1.5 g/dL"],
      ["**Fresh frozen plasma**", "200–220 mL", "**15 mL/kg**", "All clotting factors; 70% of the unstable ones"],
      ["**Platelets**", "50–70 mL", "**1 bag for 10 kg**", "+10,000–20,000/µL"],
      ["Liquid plasma", "200–220 mL", "", "Stable factors only"]]],
    ["tb", "Keeping", ["Component", "Store", "Lasts", "On the way"], [
      ["Whole blood, red cells", "**2–6 °C**", "**35 days**; opened: 24 hours", "Under 10 °C, box with ice, under 24 hours"],
      ["Plasma, frozen", "Below −30 °C", "1 year", "Frozen"],
      ["Plasma, thawed", "2–6 °C", "4–6 hours", "1–10 °C"],
      ["**Platelets**", "**20–24 °C, moving**", "**5 days**; opened: 6 hours", "20–24 °C, **no ice**, up to 24 hours"],
      ["Liquid plasma", "2–6 °C", "40 days", "1–10 °C"]]],
    ["s", "Making them", ["From 450 mL; plasma and platelets within 8 hours; blood for platelets kept at 22 °C"]],
    ["s", "Bags from a camp", ["Cool to 10 °C; for platelets to 20 °C and in the centre within 6 hours"]],
    ["s", "Example", ["Adult of 50 kg, haemoglobin 5: 250 mL (one bag) brings about 6–6.5"]]],
  flag: ["The quality tables (37–38) give other numbers: red cells 280 mL with haematocrit 65–75% (page 27: 250 mL, 60–70%), whole blood haematocrit 30–40% (35–50%), plasma 220–250 mL (200–220).",
    "Printed “20,0000” platelets: 20,000 is meant.",
    "Plasma freezer: −30 °C in the table, “below −20 °C” in the equipment list (76)."],
  cmp: [["Thawed plasma", "4–6 hours", "Many countries now allow 24 hours at 2–6 °C, some 5 days for bleeding", "Follow your blood bank", "diff", ["bshplasma"]]] },

{ id: "request", pg: "28–29, 50–51", pdf: 30, t: "Asking for blood",
  one: ["**The deadliest mistake is the wrong name on the tube.** Ask the name, compare the wristband, label **at the bed**."],
  b: [
    ["do", "Steps", ["Is it really needed? Other ways?", "Consent in writing: benefit, risk, other ways, danger of refusing", "Form: full name, age, sex, hospital number, weight, illness, haemoglobin or platelets, earlier transfusions and reactions, pregnancies, which component, how many, when", "Sample with the same name and number", "No telephone order, except in a dire emergency"]],
    ["tb", "Tests on the patient", ["Test", "How"], [
      ["ABO", "Cells and serum"],
      ["**Rh**", "Anti-D negative: the patient counts as **Rh negative**, no search for weak D"],
      ["Cross-match", "Patient’s serum with the donor’s cells"],
      ["Antibodies", "National and regional centres; for planned operations “group, screen, hold”"]]],
    ["tb", "How urgent?", ["Need", "Give"], [
      ["Planned", "Cross-matched"],
      ["Within 1 hour", "Urgent cross-match"],
      ["**Dying**", "Group O red cells, or same group, or short cross-match; finish the tests while it runs"]]]],
  flag: ["The form offers only “group O”. **For girls and women who may still have children take O negative (added).**"] },

{ id: "need", pg: "15, 28", pdf: 30, t: "When is a transfusion needed? (added)",
  one: ["The booklet sends you to another guideline for this. The table shows the **newest international limits**."],
  b: [
    ["tb", "Adult, not bleeding, stable", ["Component", "Give below"], [
      ["**Red cells**", "**7 g/dL**; heart operation 7.5; heart disease or bone operation 8"],
      ["Platelets, bone marrow failure from chemotherapy", "10,000"],
      ["Platelets, lumbar puncture", "20,000"],
      ["Platelets, major operation", "50,000"],
      ["Platelets in dengue", "**Not for the number alone**; see <a href=\"#/bt/dengue\">dengue</a>"],
      ["Plasma", "Bleeding with bad clotting; **not** to correct a number, not for volume"]]],
    ["s", "Think", ["One bag, look, count, then decide about the next", "Chronic anaemia without distress: iron, B12, folate first", "Heart attack now: a higher limit may help (8–10)", "Massive bleeding: do not wait for haemoglobin"]]],
  cmp: [
    ["Red cells", "“Definite clinical benefit”, no number here", "AABB 2023: 7 for stable patients in hospital, 7.5 heart surgery, 8 bone surgery and heart disease", "Patient, not number: breathless, chest pain, bleeding", "adds", ["aabbrbc"]],
    ["Platelets", "No number here", "AABB 2025: 10,000 in chemotherapy, 20,000 lumbar puncture, 50,000 major surgery", "Lower limits are safe and save donors", "adds", ["aabbplt"]]],
  rel: [["transfusion-adult", "Transfusion in adults"], ["anaemia-adult", "Anaemia"]] },

{ id: "give", pg: "28–29, 52", pdf: 31, t: "Giving blood at the bed",
  one: ["**Two people, at the bed, compare patient, bag and form.** Stay for the first 15 minutes (time added)."],
  b: [
    ["do", "Steps", ["Trained staff, signed consent, line with filter set", "Ask the name; compare wristband, bag number, group, compatibility label, expiry", "Look: colour, clots, leak", "Temperature, pulse, pressure, breathing before", "Start slowly", "Watch during and after; write everything in the transfusion report", "Send the report back"]],
    ["s", "Added: times", ["Red cells: start within 30 minutes after they leave the refrigerator, end within **4 hours**", "Platelets and plasma: 30 minutes or so", "Measure at 0, 15 minutes, every hour, at the end", "Only normal saline in the same line; no glucose, no Ringer, no medicine", "Old, small, weak heart: slowly, one bag, think of furosemide"]],
    ["s", "Blood that comes back", ["Used again only under fixed rules of the centre; ring at once if you do not need it"]]] },

{ id: "react", pg: "29", pdf: 31, t: "Reaction to blood",
  one: ["**Any fever, shiver, rash, breathlessness, pain: STOP first**, then think."],
  b: [
    ["s", "In the booklet", ["Nurse tells the doctor, writes it down; the blood centre looks for the cause"]],
    ["do", "Added: first 5 minutes", ["**Stop. New set, saline**", "Airway, oxygen, pulse, pressure, temperature", "**Compare name and bag again**", "Call the doctor and the blood bank", "Keep the bag and set; new blood samples, first urine"]],
    ["tb", "Added: which reaction?", ["Picture", "Think of", "Do"], [
      ["Fever +1–2 °C, well", "Simple fever reaction", "Paracetamol; restart slowly when all is excluded"],
      ["Itching, wheals only", "Allergy", "Antihistamine; can go on slowly"],
      ["Wheeze, swelling, pressure falls", "**Anaphylaxis**", "**Adrenaline 0.5 mg into the thigh**"],
      ["Pain in back or vein, dark urine, shock", "**Wrong group**", "Fluid, watch urine, clotting; intensive care"],
      ["High fever, shivers, shock", "**Bacteria in the bag**", "Cultures, antibiotics at once"],
      ["Breathless, high pressure, full veins", "**Too much volume**", "Sit up, oxygen, furosemide"],
      ["Breathless, low pressure, no full heart", "**Lung injury (TRALI)**", "Oxygen, ventilation; no diuretic"]]]],
  flag: ["The reaction forms 7A and 7B are named in the contents but **missing in the PDF** (after page 52 comes annex 8). Ask your blood bank for them."],
  rel: [["transfusion-reactions", "Transfusion reactions"]] },

{ id: "quality", pg: "30–39", pdf: 32, t: "Quality: staff, rooms, checks",
  one: ["**Check the reagents every day of use, the components every month, write everything down, keep it 5 years.**"],
  b: [
    ["tb", "How often?", ["What", "How often"], [
      ["Grouping serum, test cells, anti-human globulin, saline, tube sealer, haemoglobin meter, shaker, spring scale", "Each day of use"],
      ["HIV, hepatitis, syphilis tests", "Each run"],
      ["Bovine albumin", "Each lot"],
      ["Time and volume of the blood monitor, electronic scale", "Monthly"],
      ["Whole blood, red cells, plasma", "4 bags a month"],
      ["Platelets", "4 bags or 1% a month, the larger number"]]],
    ["tb", "What is good?", ["Item", "Must show"], [
      ["Anti-A, anti-B", "3+ to 4+, within 10 seconds; titre 1:256"],
      ["Anti-D", "3+ to 4+; titre 1:64"],
      ["Platelets", "3.5 × 10¹⁰ or more in 75% of bags, pH 6–7, **swirling**, no germs"],
      ["Plasma", "Factor VIII 0.7 IU/mL, fibrinogen 200–400 mg"],
      ["Red cells", "No haemolysis, no germs"]]],
    ["s", "Staff", ["National and larger regional centres: a doctor of transfusion medicine; quality manager; technicians, donor recruiter", "Storage centre: one technician in rotation", "Skills tested regularly"]],
    ["s", "Rooms", ["At least 100 m², 50 m² more for components, 10 m² for apheresis", "Private room for the donor talk; tested and untested bags **apart**; power and water without break"]],
    ["s", "Checks from outside", ["Unknown samples from the national centre (groups) and the Public Health Laboratory (infections)", "Own inspection by the quality manager; inspection by the medicines authority"]],
    ["s", "Something went wrong", ["Recognise, find the cause, correct, prevent, report upwards"]]],
  flag: ["Table 12 and point 7.5.1.3 are missing in the printed book; the refrigerator, freezer and platelet incubator therefore have no check interval. Usual (added): read and write the temperature at least twice a day, alarm on."] },

{ id: "waste", pg: "40–42", pdf: 42, t: "Safety and waste",
  one: ["**Red bag: infectious. Yellow box: sharps. Green bag: household.** Never open or pour out a blood bag."],
  b: [
    ["tb", "Sorting", ["Waste", "Container"], [
      ["Bags, tubes, gloves, swabs with blood", "**Red** bag, “INFECTIOUS”"],
      ["Needles, lancets, broken glass", "**Yellow** hard box, “SHARPS”"],
      ["Paper, boxes", "**Green**"],
      ["Chemicals", "Apart"]]],
    ["s", "Positive bags", ["Autoclave **121 °C 30 minutes** or 138 °C 18 minutes, then bury", "Or incinerator over 1200 °C; neither there: secure landfill", "Do not inject disinfectant into the bag"]],
    ["s", "Staff", ["Hepatitis B vaccine before starting, then check the protection", "Apron, mask, gloves; no eating; clean surfaces before and after", "Camp waste comes back to the centre"]],
    ["red", "Needle prick", ["Wash with soap and water", "Report at once: <a href=\"#/bt/hiv\">HIV prevention</a> best within hours, at the latest 72; hepatitis B protection"]]],
  flag: ["Page 40 says “squeeze out the blood”. **Do not squeeze**: it helps nothing and hurts the tissue. Let it bleed, wash."],
  rel: [["occupational-blood-exposure", "Needle-stick injury"]] },

{ id: "lists", pg: "61–95", pdf: 63, t: "Tests, machines and reagents by centre",
  one: ["A storage centre needs grouping, cross-match, a blood refrigerator with alarm and a centrifuge."],
  b: [
    ["tb", "Who can do what", ["Test", "National, regional", "Storage"], [
      ["ABO, Rh, cross-match", "Yes", "**Yes**"],
      ["Work-up of a reaction, tests in pregnancy, reagent checks", "Yes", "**Yes**"],
      ["Donor tests, infections, weak D of donors", "Yes", "No"],
      ["Antibody search and naming, red cell types", "Yes", "No"]]],
    ["tb", "Machines", ["Machine", "Key number"], [
      ["Blood refrigerator", "2–6 °C, alarm with battery; full load stays under 6 °C for 30 minutes without power"],
      ["Ice-lined refrigerator, for weak power", "Under 10 °C up to 72 hours"],
      ["Plasma freezer", "−35 to −40 °C"],
      ["Platelet shaker", "22 ± 2 °C, 65–75 strokes a minute"],
      ["Plasma bath", "37 °C, thaws in under 20 minutes"],
      ["Cool box", "10–12 bags, under 10 °C for 130 hours at 43 °C"]]],
    ["s", "Test kits", ["Sensitivity from 99.5%; ELISA specificity over 99.8%, rapid over 98%; malaria from 150 parasites/µL"]],
    ["s", "Only at the national centre", ["Apheresis, card (gel) system, cryobath"]],
    ["s", "In the PDF", ["51 procedures to write down: page 67; forms: page 69; machines: from page 71; reagents: from page 88"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/blood.pdf", 2);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "blood", title: "Blood transfusion: Bhutan 2013", pdf: PDF, topics,
subtitle: "From the donor to the bed: selection, tests, components, safe transfusion",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["transfusion-adult", "transfusion-reactions", "blood-donation", "anaemia-adult", "occupational-blood-exposure"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Standards for blood banks and wards. “Added” means it is not in the book: the 2013 text gives rules for the service, less for the bedside.</p>
<div class="glance">
<div><h4>Donor</h4><p>16–60 years, 45 kg, haemoglobin 12, every 3 months.</p></div>
<div><h4>Tests</h4><p>HIV, hepatitis B and C, syphilis, malaria in malaria districts.</p></div>
<div><h4>Red cells</h4><p>5 mL/kg: +1–1.5 g/dL. 2–6 °C, 35 days.</p></div>
<div><h4>Plasma</h4><p>15 mL/kg.</p></div>
<div><h4>Platelets</h4><p>1 bag for 10 kg. 20–24 °C, never on ice, 5 days.</p></div>
<div><h4>At the bed</h4><p>Name, wristband, bag, form: two people.</p></div>
<div><h4>Reaction</h4><p>Stop first.</p></div>
<div><h4>Emergency</h4><p>Group O without cross-match; women O negative.</p></div>
</div>
${chart("From the arm of the donor to the patient", [s("Questions, look, haemoglobin"), a, d("Fit?"), b([["No", s("Explain, date to return, or refer")], ["Yes", s("Donation, number, samples"), a, s("Bag waits apart from the tested ones"), a, d("Infection tests"), b([["Reactive", e("Destroy the bag; private talk with the donor")], ["Negative", s("Label with group; store"), a, s("Request: grouping, cross-match"), a, d("Fits?"), b([["Yes", ok("Issue, two people check at the bed")], ["No", s("Another bag; look for antibodies")]])]])]])])}` },
top("system"),
top("donor", "", calc("donorcalc", "May this person donate?")),
top("defer"),
top("collect"),
top("auto"),
top("test", chart("Infection test of a bag", [s("First test"), a, d("Result?"), b([["Negative", ok("Release")], ["Positive", d("Which method?"), b([["ELISA", s("Repeat twice, same sample"), a, d("Results?"), b([["Both negative", ok("Release")], ["One or both positive", e("Destroy, send donor for counselling")]])], ["Rapid, emergency only", s("Repeat once"), a, d("Result?"), b([["Negative", s("Release; ELISA afterwards")], ["Positive", e("Destroy, counselling")]])]])]])])),
top("parts", "", drugs(["blood_products", "blood components"])),
top("request", chart("How fast is blood needed?", [d("Bleeding to death?"), b([["Yes", s("Sample first, takes seconds"), a, e("Group O red cells now (women: O negative)"), a, s("Then own group, then cross-matched")], ["Within 1 hour", s("Urgent: group and cross-match")], ["Planned", s("Group and antibody search days before; hold")]])])),
top("need", chart("Haemoglobin is low", [d("Bleeding, breathless, chest pain, shock?"), b([["Yes", e("Transfuse, stop the bleeding")], ["No", d("Haemoglobin?"), b([["Under 7", s("Usually transfuse 1 bag, look again")], ["7–8", d("Heart disease or operation?"), b([["Yes", s("Consider 1 bag")], ["No", ok("Treat the cause: iron, B12, folate")]])], ["Over 8", ok("Treat the cause")]])]])]), calc("mtpcalc", "Massive bleeding")),
top("give"),
top("react", chart("Something is wrong during the transfusion", [e("STOP. Saline, new set. Name and bag right?"), a, d("Main sign?"), b([["Wheeze, swelling, low pressure", e("Adrenaline 0.5 mg into the thigh")], ["Shock, pain, dark urine", e("Wrong group: fluid, laboratory, intensive care")], ["Shock, high fever", e("Cultures, antibiotics")], ["Breathless", d("Pressure?"), b([["High", s("Volume: sit, oxygen, furosemide")], ["Low", s("Lung injury: oxygen, ventilation")]])], ["Only itching or light fever", s("Treat; go on slowly when all else is excluded")]]), a, s("Bag, set, samples to the blood bank; report")]), calc("atrcalc", "Which reaction?") + drugs(["adrenaline_im", "adrenaline"], ["furosemide", "furosemide"], ["paracetamol", "paracetamol"], ["cetirizine", "cetirizine"])),
top("quality"),
top("waste"),
top("lists"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The rules for tests, storage and doses agree with WHO. What is missing is the number at which to transfuse; it became lower since 2013.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which infections are tested?", "HIV 1 and 2, hepatitis B, hepatitis C, syphilis; malaria in malaria districts.")}
${qa("Student", "Why must platelets not lie on ice?", "In the cold they change their shape and the body removes them quickly. They need 20–24 °C and movement.")}
${qa("Student", "What does the letter R in the unit number mean?", "Replacement: a relative or friend gave it for a patient.")}
${qa("Student", "Weak D: positive or negative?", "As donor: positive, so that no Rh negative patient gets it. As patient: treated as negative, the safe side.")}
${qa("Intern", "How much red cell concentrate for a child of 12 kg with haemoglobin 4?", "By the book 5 mL/kg = 60 mL for +1–1.5. Usual for children 10 mL/kg = 120 mL over 3–4 hours; see severe anaemia in the children’s guideline.")}
${qa("Intern", "The bag lay 50 minutes on the ward, not started.", "Do not put it back into the ward refrigerator. Ring the blood bank; if you start now, it must end within 4 hours after leaving the cold.")}
${qa("Intern", "Can I give calcium or glucose through the same line?", "No. Glucose bursts red cells, calcium makes clots. Only normal saline.")}
${qa("Intern", "Donor of 47 kg, wants to give 450 mL.", "No: 450 mL from 50 kg. 350 mL is allowed.")}
${qa("Doctor", "Woman, haemoglobin 6.8, iron deficiency, walks around well.", "Number alone is no order. Iron, into the vein if needed, search for the cause; blood only with symptoms, heart disease or operation soon.")}
${qa("Doctor", "INR 1.6, no bleeding, small operation. Plasma?", "No. It hardly changes this INR and has risks.")}
${qa("Doctor", "Patient refuses blood.", "Respect it when the patient understands. Write it down, use iron, tranexamic acid, careful surgery. For a child in danger: hospital leadership and law at once.")}
${qa("Case", "10 minutes after start: back pain, fever, pressure 80/50, red urine.", O(["Wrong group until excluded", "Stop, new set, saline fast", "Compare name and bag", "Samples: group, cross-match, haemolysis, kidney, clotting, potassium", "Urine output, intensive care", "Another patient may be getting the other bag: ring the wards"]))}
${qa("Case", "Woman of 72, 45 kg, second bag in 3 hours: sits up, wet lungs, 190/100.", O(["Too much volume", "Stop, sit up, oxygen", "Furosemide 20–40 mg into the vein", "Next time: 1 bag, 3–4 hours, check before the second"]))}
${qa("Case", "A donor telephones the next day: “I did not tell you, I had risky contact last week.”", O(["Thank, no blame", "Find the bag and all its parts, destroy them", "Already given? Doctor of the patient, prevention within 72 hours", "Test the donor now and after the window"]))}
${qa("Case", "Woman after birth, 2 litres lost, group unknown.", O(["Sample at once", "O negative red cells without waiting", "Uterotonics, tranexamic acid, compression", "Then own group; plasma and platelets early", "Warm the blood, calcium"]))}` },
refs("blood", ["whodonor", "whoscreen", "aabbrbc", "aabbplt", "bshplasma", "whopbm"])
]});
})();
