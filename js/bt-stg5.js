/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 5 (Endocrine disorder), pages 106 to 114. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "neck", pg: "106–107", pdf: 129, t: "Examining the neck and thyroid",
  one: ["Look, then stand **behind** the patient and feel. The thyroid lies just **below the cricoid cartilage** and moves up on swallowing."],
  b: [["do", "Steps", ["Patient sits, neck free. **Look**: lump, swelling, one side larger, skin, pulsation.", "**Feel each lobe** from behind with the finger pads. Head a little forward and tilted.", "Size, surface, lumps, tender? Ask for a swallow.", "**Nodes**: large, hard, tender, fixed?", "**Windpipe**: in the middle?", "**Listen** for a murmur."]]],
  cmp: [["A lump in the thyroid", "Feel and note it", "TSH and ultrasound; needle if the picture is suspicious", "Hard, fixed, fast growing, hoarse voice, nodes: refer quickly", "adds", ["ata16"]]],
  rel: [["thyroid-nodule", "Thyroid lump"], ["goitre", "Goitre"]] },
{ id: "hyper", pg: "107–108", pdf: 130, t: "Too much thyroid hormone (hyperthyroidism)",
  one: ["Thin in spite of hunger, hot, shaking, fast heart. **TSH low, T4 or T3 high.** Carbimazole + propranolol. **Fever or sore throat: stop carbimazole, blood count the same day.**"],
  b: [
    ["s", "Causes", ["**Graves’ disease**, many-lump goitre, inflamed thyroid, too many thyroid tablets"]],
    ["s", "Signs", ["Tired, hot, sweating, heart pounding, fast pulse, tremor", "Weight loss with good appetite, diarrhoea, few periods"]],
    ["s", "Tests", ["Blood count, thyroid tests"]],
    ["dose", "Medicines", [["Carbimazole", [["Dose", "15 to 60 mg a day, in 2 or 3 parts"]]], ["Propranolol", [["Dose", "40 mg once a day"], ["Not", "In asthma"]]]]],
    ["s", "Teach", ["Come for thyroid tests", "Not too much iodine; calcium and vitamin D food, movement, less stress"]]],
  cmp: [
    ["Carbimazole", "2 or 3 parts a day", "**Once a day** is enough for most; dose by how high T4 is", "Easier to take", "diff", ["ata16"]],
    ["Danger of carbimazole", "Not mentioned", "**Very few white cells**: fever, sore throat, mouth sores. Also liver damage", "Tell every patient, in writing", "adds", ["ata16"]],
    ["Pregnancy", "Not mentioned", "First 3 months: **propylthiouracil** instead of carbimazole", "Pregnancy test and contraception talk first; specialist", "adds", ["ata17"]],
    ["Propranolol", "40 mg once a day", "10 to 40 mg **3 to 4 times** a day; plain tablets last only hours", "Divide the dose", "diff", ["ata16"]],
    ["Inflamed thyroid", "Listed as a cause, same drugs", "Carbimazole does **not** help: only propranolol and pain relief", "Painful neck after a cold: think of it", "adds", ["ata16"]]],
  rel: [["thyroid-adult", "Thyroid disease"], ["thyroid-storm", "Thyroid storm"], ["thyroid-pregnancy", "Thyroid in pregnancy"]] },
{ id: "hypo", pg: "108–110", pdf: 131, t: "Too little thyroid hormone (hypothyroidism)",
  one: ["Tired, cold, dry skin, constipated, heavier, slow pulse. **TSH high, T4 low.** Thyroxine for life in most, on an **empty stomach**."],
  b: [
    ["s", "Causes", ["**Hashimoto**, inflamed thyroid, born with it", "After operation or radiation, too little iodine, medicines"]],
    ["s", "Signs", ["Tired, cold, dry skin, constipation, weight gain, sad mood", "Heavy or irregular periods, slow pulse"]],
    ["s", "Tests", ["Blood count, thyroid tests, blood fats"]],
    ["s", "Treat", ["Thyroxine; change the dose by the thyroid tests"]],
    ["s", "Teach", ["The book: less cauliflower, broccoli, cabbage, soya"]]],
  cmp: [
    ["Dose", "**Not given**", "About **1.6 micrograms/kg** a day if young and well. Over 60 or heart disease: start with 25 micrograms", "Use the calculator below", "adds", ["ata14"]],
    ["Next test", "“Regularly”", "TSH after **6 to 8 weeks**, then once a year", "Earlier tests mislead", "adds", ["ata14"]],
    ["How to take it", "Not given", "Empty stomach, water only, 30 to 60 minutes before breakfast. Iron and calcium **4 hours apart**", "The most common reason for a high TSH", "adds", ["ata14"]],
    ["Cabbage", "Less", "Normal amounts are fine when iodine is enough", "Iodised salt matters more", "diff", ["ata14"]]],
  flag: ["No thyroxine dose is given."],
  rel: [["thyroid-adult", "Thyroid disease"], ["myxoedema-coma", "Myxoedema coma"], ["subclinical-hypothyroidism", "Only TSH is high"]] },
{ id: "diabetes", pg: "110–112", pdf: 133, t: "Diabetes",
  one: ["Thirst, much urine, weight loss, or no signs. **Fasting 126 mg/dL or more, any time 200 or more with signs, HbA1c 6.5% or more.** Change of life + metformin."],
  b: [
    ["s", "Kinds", ["Type 1, type 2, diabetes in pregnancy"]],
    ["s", "Signs", ["Hungry, thirsty, much urine, thinner, blurred sight, tired, skin infections", "Emergency: very dry, fast breathing, belly pain, confused", "Late: heart, stroke, kidney, eyes, nerves, feet"]],
    ["tb", "Diagnosis", ["Test", "STG", "Correct limit"], [["Fasting glucose", "Over 126 mg/dL", "126 or more"], ["2 hours after food (or 75 g glucose)", "Over 200", "200 or more"], ["Any time", "Over 200", "200 or more **with signs**"], ["HbA1c", "“<7.0%”: this is the **aim**", "**6.5% or more**"]]],
    ["s", "Tests at the start", ["Blood count, urine, HbA1c, fats, kidney", "ECG, **eyes with a light**"]],
    ["dose", "Start", [["Metformin", [["Dose", "500 mg every 12 hours"]]], ["Insulin", [["When", "Type 1; type 2 when tablets fail"]]]]],
    ["s", "Every month", ["Glucose fasting and after food, pressure", "**Look at the feet**", "Change the medicine"]]],
  cmp: [
    ["Aim", "HbA1c under 7%", "The same for most; under 8% in the frail", "Agree it with the patient", "same", ["ada26"]],
    ["One high value, no signs", "Not mentioned", "**Two** abnormal results needed", "Repeat before a life-long diagnosis", "adds", ["ada26"]],
    ["Heart or kidney disease", "Metformin first", "Add an **SGLT2 inhibitor or GLP-1** medicine, whatever the HbA1c", "Ask the specialist", "adds", ["ada26"]]],
  flag: ["**HbA1c “<7.0%” stands in the list of diagnostic limits.** It is the treatment aim. Diabetes is diagnosed at 6.5% or more."],
  rel: [["type-1-diabetes-adult", "Type 1 diabetes"], ["diabeticfoot-adult", "Diabetic foot"], ["prediabetes", "Before diabetes"]] },
{ id: "dka", pg: "112–113", pdf: 135, t: "Diabetic ketoacidosis (DKA)",
  one: ["Vomiting, belly pain, deep breathing, sleepy, in a diabetic without insulin or with infection. **Fluid first, then potassium, then insulin. Refer.**"],
  b: [
    ["s", "Know it", ["Breathless, fever, vomiting, belly pain, little urine, confused", "Missed insulin or tablets; infection"]],
    ["s", "Tests", ["Glucose, **ketones in the urine**, urine, blood count, kidney, **salts**"]],
    ["do", "Treat", ["**20 mL/kg** at once, then maintenance fluid.", "**Refer.** Details: SCCI flow chart."]]],
  cmp: [
    ["Diagnosis", "Picture and ketones", "All three: glucose **200** or more **or known diabetes**; ketones 3 mmol/L or urine 2+; pH under 7.3 or bicarbonate under 18", "Glucose can be nearly normal, above all with SGLT2 tablets", "adds", ["dka24"]],
    ["Fluid", "20 mL/kg, then maintenance", "500 to 1000 mL an hour for 2 to 4 hours; **250 mL** steps in the old, heart or kidney failure", "Listen to the lungs", "same", ["dka24"]],
    ["Potassium", "Measure it", "**Under 3.5: potassium first, no insulin yet.** 3.5 to 5: add 10 to 20 mmol to each litre", "Insulin with low potassium can stop the heart", "adds", ["dka24"]],
    ["Insulin", "In the SCCI chart", "**0.1 unit/kg an hour**. Glucose under 250: add 5 to 10% glucose, 0.05 unit/kg an hour. Never stop early", "Stop only when the acid is gone and insulin under the skin has started 1 to 2 hours before", "adds", ["dka24"]]],
  flag: ["20 mL/kg at once is meant for shock. **Children** need slower fluid because of brain swelling: see the child page."],
  rel: [["dka-adult", "DKA, adults"], ["dka-child", "DKA, children"]] },
{ id: "hypogly", pg: "113–114", pdf: 136, t: "Low blood sugar (hypoglycaemia)",
  one: ["**Under 70 mg/dL.** Sweating, shaking, hungry, strange, then seizure and coma. Awake: sugar by mouth. **Not awake: glucose IV now.**"],
  b: [
    ["s", "Who", ["Insulin or sulfonylurea (glibenclamide, gliclazide)"]],
    ["tb", "Signs", ["Early", "Dangerous"], [["Headache, dizzy, hungry", "Confused, cannot walk straight"], ["Cross, afraid, tingling", "Drowsy, pale"], ["Heart pounding, sweating, trembling", "**Seizure, coma**"], ["Hard to speak", ""]]],
    ["s", "Treat", ["**Mild**: sweet drink, honey, jam, sugar, sweets", "**Severe**: 25% glucose IV until the sugar is steady"]]],
  cmp: [
    ["By mouth: how much", "Not given", "**15 to 20 g** sugar (150 to 200 mL juice, 3 to 4 teaspoons of sugar); again after 15 minutes; then a meal", "Test again, always", "adds", ["ada26", "jbdshypo"]],
    ["IV: how much", "25%, no amount", "15 to 20 g: **200 mL of 10%** or 100 mL of 20% in 15 minutes", "25%: 60 to 80 mL slowly in a large vein", "adds", ["jbdshypo"]],
    ["No vein", "Not given", "**Glucagon 1 mg** into the muscle; weak in hunger, alcohol, liver disease", "", "adds", ["jbdshypo"]],
    ["After sulfonylurea", "Not given", "It comes back for **24 hours or more**: admit", "Do not send home after one good value", "adds", ["jbdshypo"]]],
  flag: ["No amount is given for the IV glucose."],
  rel: [["hypoglycaemia-adult", "Low blood sugar"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg5", title: "Hormones and diabetes: STG 2024, chapter 5", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Thyroid, diabetes, ketoacidosis and low blood sugar, compared with the American Thyroid Association, ADA and British diabetes societies",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["thyroid-adult", "dka-adult", "hypoglycaemia-adult", "diabeticfoot-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Hot, thin, shaking</h4><p>TSH low: carbimazole, propranolol.</p></div>
<div><h4>Cold, heavy, slow</h4><p>TSH high: thyroxine 1.6 micrograms/kg.</p></div>
<div><h4>Fever on carbimazole</h4><p>Stop. Blood count today.</p></div>
<div><h4>Diabetes</h4><p>Fasting 126, any time 200, HbA1c 6.5%.</p></div>
<div><h4>DKA</h4><p>Fluid, potassium, insulin, in this order.</p></div>
<div><h4>Sugar under 70</h4><p>15 to 20 g sugar, or glucose IV.</p></div>
</div>
${chart("Diabetic patient, drowsy", [e("Glucose now"), a, b([
 ["Under 70 mg/dL", e("Glucose IV: 200 mL of 10%"), a, s("Test every 15 minutes. Sulfonylurea: admit")],
 ["70 to 200", s("Another reason? Stroke, infection, liver, kidney. Ketones too")],
 ["Over 200", d("Ketones 2+ and deep breathing?"), b([["Ketones", e("DKA: fluid, potassium, insulin")], ["No ketones, very high, very dry", e("HHS: slow fluid, refer")]])]])])}
<p>Bhutan has its own detailed diabetes protocol: see <a href="#/bt/dm">the diabetes chapter</a>.</p>` },
top("neck"),
top("hyper", chart("TSH is low", [d("T4 or T3 high?"), a, b([
 ["High", d("What fits?"), b([["Eyes, even goitre", s("Graves: carbimazole + propranolol")], ["Lumps", s("Toxic nodules: carbimazole, refer")], ["Painful, after a cold", s("Inflamed: propranolol, pain relief")]]), a, s("Thyroid tests after 4 to 6 weeks")],
 ["Normal", s("Again after 6 to 12 weeks")]]), a, d("Fever, confused, pulse over 140?"), a, b([["Any of these", e("Thyroid storm: refer now")], ["None of these", ok("Go on as outpatient")]])]),
 drugs(["carbimazole", "carbimazole"], ["propranolol", "propranolol"])),
top("hypo", "", calc("thyroxdose", "Calculator: thyroxine")),
top("diabetes", "", drugs(["metformin", "metformin"], ["insulin_soluble", "insulin"])),
top("dka", chart("DKA in an adult", [e("ABC, two lines, glucose, ketones, potassium, ECG"), a, e("0.9% saline 500 to 1000 mL in the first hour; 250 mL steps if old or weak heart"), a, d("Potassium?"), a, b([
 ["Under 3.5", e("Potassium first, wait with insulin")],
 ["3.5 to 5", s("Insulin 0.1 unit/kg an hour + potassium in each litre")],
 ["Over 5", s("Insulin; potassium again in 2 hours")]]), a, s("Glucose under 250: add 5 to 10% glucose, halve the insulin"), a, s("Search infection"), a, ok("Acid gone and eating: insulin under the skin, drip off 1 to 2 hours later")]),
 drugs(["insulin_soluble", "insulin"], ["dextrose", "glucose"]) + calc("dkaadult", "Calculator: DKA")),
top("hypogly", "", drugs(["dextrose", "glucose"], ["glucagon", "glucagon"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The international guidelines here were read as summaries.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "TSH low, T4 high: which disease?", "Hyperthyroidism, most often Graves’ disease.")}
${qa("Student", "Why does the thyroid move on swallowing?", "It is fixed to the windpipe.")}
${qa("Student", "HbA1c for the diagnosis, and as the aim?", "Diagnosis 6.5% or more. Aim under 7%.")}
${qa("Student", "Why do DKA patients breathe deeply?", "To blow off acid as carbon dioxide.")}
${qa("Intern", "On carbimazole, sore throat and 38.5 °C?", "Stop it, blood count now. White cells may be gone.")}
${qa("Intern", "TSH still high on 100 micrograms. More?", "First ask: empty stomach? Iron, calcium, antacid at the same time? Forgotten tablets?")}
${qa("Intern", "DKA, potassium 3.1. Insulin?", "No. Potassium first, until 3.5 or more.")}
${qa("Intern", "Glibenclamide, sugar 40, wakes after glucose. Home?", "No. Admit for 24 hours or more.")}
${qa("Doctor", "Woman of 27, Graves, wants a child?", "Tell her carbimazole can harm the baby in the first 3 months. Propylthiouracil then, or treat the thyroid for good before.")}
${qa("Doctor", "DKA with glucose 170?", "Yes, it exists: SGLT2 tablets, pregnancy, hunger. Give glucose with the insulin from the start.")}
${qa("Doctor", "Man of 74 with angina, TSH 60. Thyroxine dose?", "25 micrograms, raise every 4 to 6 weeks.")}
${qa("Case", "Girl of 19, vomiting, belly pain, breathing 32 deep, glucose 480, ketones 3+, potassium 4.2, 50 kg.", O(["DKA, maybe her first sign of type 1 diabetes.", "Saline 500 to 1000 mL in the first hour.", "Insulin 0.1 × 50 = 5 units an hour.", "Potassium into each litre; again after 2 hours.", "Glucose under 250: add glucose, 2.5 units an hour.", "Pregnancy test, infection, refer.", "Before home: insulin training, never stop insulin when ill."]))}
${qa("Case", "Man of 66 on insulin found confused and sweating, no meter at hand.", O(["Treat as low sugar at once.", "Cannot swallow: 200 mL of 10% glucose in 15 minutes.", "No vein: glucagon 1 mg into the muscle.", "Awake: juice, then a meal.", "Not awake after 15 minutes with normal sugar: stroke? Refer.", "Why? Missed meal, wrong dose, kidneys failing."]))}` },
refs("stg5", ["ata16", "ata14", "ata17", "ada26", "dka24", "jbdshypo"])
]});
})();
