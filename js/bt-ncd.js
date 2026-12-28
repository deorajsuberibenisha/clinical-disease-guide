/* Bhutan guidelines: the three one-page protocols (hypertension v3.5, diabetes v3.5, stroke v2.0). Our own summary; format in js/bt.js */
(function () {
const topics = [
{ id: "protocol", pg: "1", pdf: 1, t: "High blood pressure: protocol v3.5",
  one: ["Treat at **140/90**. Treat at **130/80** if the patient has stroke, diabetes, kidney or coronary disease, or is 65 or older. Start **hydrochlorothiazide 25 mg**, then add **losartan 25 mg**. Target 120–130 over 70–80."],
  b: [
    ["p", "Who to check", "Every adult from 18 years. At least 2 readings, one week apart."],
    ["tb", "What the number means", ["Blood pressure", "Do"], [
      ["Under 130/80", "Check again every 6 months"],
      ["130/80 or more, **no** high-risk condition", "Follow up with readings and lifestyle advice"],
      ["130/80 or more, **with** a high-risk condition", "Start treatment"],
      ["140/90 or more", "Start treatment"],
      ["160/100 or more at first", "See again within **one week**"]]],
    ["s", "High-risk conditions", ["Stroke, diabetes, chronic kidney disease, coronary disease", "Age 65 or older"]],
    ["do", "Treatment steps", ["Hydrochlorothiazide 25 mg once a day.", "Within 1 month: fasting and after-meal glucose, lipids, kidney and liver tests, ECG, urine, eye check.", "Not at target after a month: add losartan 25 mg once a day.", "Still not at target: ask the higher centre.", "At target: every 2 months. Not at target: every month.", "Aim to reach the target within 3 months, falling by at least 20/10 each month."]],
    ["red", "Refer at once", ["Any reading of **180/110 or more**", "Seizure, confusion, new severe headache", "Breathless, lasting chest pain, swelling", "Paralysis", "**Pregnancy**"]],
    ["ref", "Refer to a specialist centre", ["Stroke, heart disease, eye damage", "Raised creatinine or protein in the urine", "Not controlled on 3 medicines, or a second cause suspected"]],
    ["s", "Say it at every visit", ["Do not stop the medicine unless a doctor says so", "Under 5 g of salt a day: less ezay and pickle, dry fish, processed food", "Fruit and vegetables; 30 minutes of activity, 5 days a week", "Stop smoking and alcohol; keep a normal weight"]],
    ["p", "Every year", "ECG, eye check, urine albumin."]],
  cmp: [
    ["When to treat", "140/90; or 130/80 at high risk", "WHO: 140/90, or systolic 130 with heart disease. Europe: 130 to 139 at high risk, after lifestyle change", "Nearly the same", "same", ["whohtn21", "eschtn24"]],
    ["First drug", "Hydrochlorothiazide", "Any of three groups: thiazide, ACE inhibitor or ARB, long-acting calcium blocker", "A thiazide is a sound first choice. Prefer losartan or enalapril in diabetes with albumin in the urine, or kidney disease", "same", ["whohtn21"]],
    ["One drug or two", "One, then add", "Europe: two drugs in one tablet for most", "Consider two early if 160/100 or more", "diff", ["eschtn24"]],
    ["Emergency", "180/110 or more: refer", "**Organ damage**, not the number, makes it an emergency", "High number and well: tablets and early review. High number with symptoms: emergency", "adds", ["eschtn24"]]],
  flag: ["Losartan 25 mg is a **starting** dose. The protocol does not say how to raise it; the high blood pressure chapter does.", "Check sodium and potassium in older patients on hydrochlorothiazide. The protocol lists kidney tests but not salts."],
  rel: [["htn-adult", "High blood pressure"], ["hypertensive-emergency", "Hypertensive emergency"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/htn.pdf", 0);
const D = (k, t) => dr(k, t);
CDG_BT.chapter({ g: "htn", title: "High blood pressure: Bhutan protocol 2025", pdf: PDF, topics,
subtitle: "Protocol v3.5 explained box by box, checked against WHO and Europe, with flowcharts, drug steps and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["htn-adult", "hypertensive-emergency"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">High blood pressure gives no warning until the stroke. <b>Measure every adult, treat to target, never let the tablets run out.</b></p>
<div class="glance">
<div><h4>Measure</h4><p>All from 18 years. 2 readings, a week apart.</p></div>
<div><h4>Treat at 140/90</h4><p>High risk or 65 and older: <b>130/80</b>.</p></div>
<div><h4>Start</h4><p>${D("hydrochlorothiazide", "Hydrochlorothiazide")} 25 mg once a day.</p></div>
<div><h4>Add</h4><p>${D("losartan", "Losartan")} 25 mg once a day. Not in pregnancy.</p></div>
<div><h4>Target</h4><p>120–130 over 70–80, within 3 months.</p></div>
<div><h4>Refer now</h4><p><b>180/110</b>, danger sign or pregnancy.</p></div>
</div>
${chart("Blood pressure in an adult", [s("Two readings, at least a week apart"), a, d("180/110 or more, a danger sign, or pregnant?"), a, b([["Yes, any", e("Refer urgently")], ["None", d("Which level?"), b([["Under 130/80", ok("Check every 6 months")], ["130–139 or 80–89", d("Stroke, diabetes, kidney or coronary disease, or 65+?"), s("High risk: treat. Others: lifestyle, check again")], ["140/90 or more", s("Hydrochlorothiazide 25 mg + lifestyle")]])]]), a, s("Within 1 month: tests, doctor’s review"), a, d("At target after a month?"), a, b([["At target", ok("Every 2 months. Do not stop the tablet")], ["Not yet", s("Taking it? Then add losartan 25 mg. Every month"), e("Still high: ask the higher centre")]])])}
<p>${P(1)}</p>` },
{ id: "measure", title: "Measure it right", html: `<p>A bad reading leads to a wrong treatment. The protocol says “as per standard”; this is the usual standard.</p>${O(["No coffee, smoking or exercise for 30 minutes. Empty bladder.", "Sit 5 minutes, back supported, feet flat, no talking.", "Arm bare, at heart level. Cuff that fits: the bladder goes round 80% of the arm.", "Two readings, 1–2 minutes apart. Write both.", "First visit: both arms. Use the higher one after that.", "Old, dizzy or diabetic: also after 1–3 minutes standing."])}<h3>High only in the clinic?</h3><p>Fear can raise it. If you can, measure at home or over 24 hours. At home, <b>135/85</b> is already high.</p>` },
{ top: "protocol" },
{ id: "drugs", title: "The drugs, step by step", html: `
${tbl(["Drug", "Start", "Usual most", "Watch"], [[D("hydrochlorothiazide", "Hydrochlorothiazide"), "25 mg once, morning; 12.5 mg if old or frail", "25 mg", "Low sodium and potassium, gout, glucose"], [D("losartan", "Losartan"), "25–50 mg once", "100 mg", "Potassium, creatinine. <b>Never in pregnancy</b>"], [D("enalapril", "Enalapril"), "5 mg once", "20 mg, up to 40 mg", "Dry cough, lip swelling. Never in pregnancy; never with losartan"], [D("amlodipine", "Amlodipine"), "5 mg once; 2.5 mg if frail", "10 mg", "Swollen ankles"]])}
<p>Only the first two starting doses are in the protocol. The rest is general practice; see the <a href="#/d/htn-adult">high blood pressure chapter</a>.</p>
<h3>Which drug for whom?</h3>${tbl(["Patient", "Good choice", "Avoid"], [["Diabetes with albumin in the urine, kidney disease", "Losartan or enalapril", "Both together"], ["Pregnant or may become so", "Labetalol, nifedipine or methyldopa, by a doctor", "Losartan, enalapril"], ["Gout", "Losartan, amlodipine", "Hydrochlorothiazide"], ["Heart failure", "Enalapril or losartan, and others", "Diltiazem, verapamil"], ["Older, or low sodium", "Amlodipine", "Thiazide without blood tests"]])}
<h3>After starting losartan or enalapril</h3><p>Creatinine and potassium after 1–2 weeks. A creatinine rise up to 30% is accepted. Stop and call if potassium is over 5.5.</p>
${chart("Still high on two drugs", [d("Does the patient take them every day?"), a, b([["Misses doses", s("Find out why. One time of day, fewer tablets, family help")], ["Takes them all", d("Salt, alcohol, painkillers, steroids, contraceptive pill?"), s("Remove the cause. Raise the dose, or add amlodipine")]]), a, d("High on 3 drugs?"), a, e("Specialist: look for a second cause")])}` },
{ id: "crisis", title: "180/110 or more", html: `
${chart("Very high reading", [s("Rest 5–10 minutes, measure again"), a, d("Fits, confusion, new severe headache, breathless, chest pain, weakness, swelling?"), a, b([["Any danger sign", e("Emergency: organ damage. Oxygen if low, IV line, refer now")], ["None", d("Pregnant?"), b([["Pregnant", e("Pre-eclampsia until proved otherwise. Refer now")], ["Not pregnant", s("Restart missed tablets or start treatment. Refer the same day by the protocol. Never crash the pressure")]])]])])}
${L(["<b>No nifedipine under the tongue.</b> A sudden fall can cause a stroke.", "In most emergencies the first fall is no more than a quarter in the first hour.", "Stroke has its own limit: 220/110 in the Bhutan stroke protocol. Do not treat below it before the scan.", "Pregnancy: 160/110 is already an emergency."])}` },
{ id: "second", title: "When to look for another cause", html: tbl(["Clue", "Think of"], [["Under 30–40 years, or sudden start", "Kidney or artery disease, hormones"], ["Low potassium without a diuretic", "Too much aldosterone"], ["Attacks of headache, sweating, fast heart", "Phaeochromocytoma"], ["Snoring, sleepy by day, heavy", "Sleep apnoea"], ["Weak leg pulses in a young person", "Narrow aorta"], ["Blood or protein in the urine", "Kidney disease"], ["Painkillers, steroids, pill, cold medicine", "The drug itself"]]) },
{ id: "patient", title: "What to tell the patient", html: L(["You may feel well. The pressure still harms brain, heart, eyes and kidneys.", "One tablet every day, usually for life. Good numbers mean it works, not that you can stop.", "Salt under 5 g a day: one level teaspoon in <b>all</b> food. Suja, ezay, pickle, dry fish and noodles are full of it.", "Half an hour of brisk walking, 5 days a week.", "No tobacco, no doma with tobacco, no alcohol.", "Come before the tablets are finished.", "Weak face or arm, chest pain, breathless, worst headache: hospital at once."]) },
{ id: "compare", title: "Bhutan compared with WHO and Europe", html: `<p>Compared with the WHO guideline 2021 and the European guideline 2024.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "From what age do you measure everyone?", "18 years.")}
${qa("Student", "Man of 45, healthy, 134/84 twice. Tablet?", "No. Lifestyle and check again.")}
${qa("Student", "Same reading, but he has diabetes?", "Treat: high risk starts at 130/80.")}
${qa("Student", "Woman of 68, 132/82 twice, no disease?", "The protocol counts 65 or older as high risk: treat. Think of frailty and falls.")}
${qa("Student", "First and second drug?", "Hydrochlorothiazide 25 mg, then losartan 25 mg.")}
${qa("Intern", "What tests in the first month?", "Glucose fasting and after food, lipids, kidney, liver, ECG, urine, eye check. Add sodium and potassium.")}
${qa("Intern", "Woman of 28 on losartan misses a period. What now?", "Pregnancy test. Positive: stop losartan, change to a safe drug, refer.")}
${qa("Intern", "Reading 162/104 on the first visit. When do you see them again?", "Within one week.")}
${qa("Doctor", "Can losartan and enalapril go together?", "No. More kidney failure and high potassium, no gain.")}
${qa("Doctor", "Losartan started, creatinine from 1.0 to 1.2. Stop?", "No. Up to 30% is accepted. Check again.")}
${qa("Doctor", "Woman of 80 on hydrochlorothiazide, now confused. Which test first?", "Sodium, with glucose. Thiazides cause low sodium.")}
${qa("Doctor", "190/112, no symptoms, stopped tablets 2 weeks ago. Emergency?", "Not an organ emergency. Restart tablets, no fast drop, and refer the same day as the protocol asks.")}
${qa("Case", "Farmer of 58: 156/98 and 152/96 a week apart, fasting glucose 118, drinks ara daily. Plan?", O(["High blood pressure: over 140/90 twice.", "Hydrochlorothiazide 25 mg once a day. Salt, alcohol, walking.", "Glucose is in the range before diabetes: do a 2-hour test, repeat every 6 months.", "Lipids, kidney, salts, ECG, urine, eyes within a month.", "Next month over 130/80: add losartan 25 mg. Creatinine and potassium after 1–2 weeks."]))}` },
refs("htn", ["whohtn21", "eschtn24"])
]});
})();
(function () {
const topics = [
{ id: "protocol", pg: "1", pdf: 1, t: "Diabetes: protocol v3.5",
  one: ["Screen from **40 years**, or earlier with risk. Diabetes is fasting **126 mg/dL** or more, or 2-hour **200 mg/dL** or more. Start **metformin 500 mg twice a day**. Target HbA1c under 7%."],
  b: [
    ["s", "Who to screen", ["Thirst, passing much urine, hunger, weight loss", "Age 40 or older; high blood pressure; high lipids", "BMI over 25", "Parent, brother or sister with diabetes, if over 30 years", "Past diabetes in pregnancy"]],
    ["do", "How", ["Fasting finger-prick glucose.", "Under 126 mg/dL: check every year.", "126 mg/dL or more: refer to a secondary centre for a laboratory test."]],
    ["tb", "Laboratory result (mg/dL)", ["", "Fasting", "2 hours after 75 g glucose or a meal", "Do"], [
      ["Normal", "Under 100", "**and** under 140", "Every year"],
      ["Before diabetes", "100 to 125", "or 140 to 199", "Every 6 months, with lifestyle advice"],
      ["Diabetes", "126 or more", "or 200 or more", "Treat"]]],
    ["p", "Random glucose", "200 mg/dL or more **with symptoms** is diabetes. Without symptoms, do the fasting and 2-hour tests."],
    ["do", "Treatment steps", ["Metformin 500 mg twice a day.", "Lipids, kidney and liver tests, ECG, urine and eye check as early as possible.", "Not at target: the doctor adds pioglitazone, glipizide or insulin.", "At target: every 2 months. Not at target: every month."]],
    ["tb", "Targets", ["Test", "Target"], [["Fasting", "80 to 130 mg/dL"], ["2 hours after a meal", "140 to 180 mg/dL"], ["HbA1c", "Under 7%"]]],
    ["red", "High sugar emergency: random over 250 mg/dL with any of these", ["Breathless, fever, vomiting or belly pain", "Little urine, confusion", "Pressure under 90/60", "Pregnancy", "**Do:** saline 1 L over 2 hours, then 1 L every 4 hours, and refer"]],
    ["red", "Low sugar: under 70 mg/dL", ["Dizzy, sweating, hungry, fits, odd behaviour, unconscious", "**Awake:** 1 to 2 teaspoons of sugar, or sweets", "**Not awake:** IV dextrose 25% until the glucose is normal", "Then call the secondary hospital"]],
    ["ref", "Refer to a specialist centre", ["Stroke, heart disease, eye damage", "Raised creatinine or protein in the urine", "Not controlled on tablets and insulin"]],
    ["p", "Every year", "ECG, urine albumin, eye check."]],
  cmp: [
    ["Age to start screening", "40 years", "America: 35 years for everyone, earlier with risk. For Asians, BMI from **23**", "Screen a heavy patient earlier: diabetes comes at a lower weight here", "diff", ["ada26"]],
    ["Drugs for heart or kidney disease", "Metformin, then pioglitazone, glipizide or insulin", "An SGLT2 inhibitor and/or GLP-1 drug **whatever the HbA1c**, if there is heart failure, heart or kidney disease", "Ask the doctor about dapagliflozin early. Avoid pioglitazone in heart failure", "diff", ["ada26", "kdigo22"]],
    ["HbA1c target", "Under 7%", "Under 7% for most adults, looser for the frail", "The same; relax it in old, frail patients", "same", ["ada26"]],
    ["Sugar by mouth when low", "1 to 2 teaspoons of sugar", "**15 g** of quick sugar, test again after 15 minutes, repeat", "1 to 2 teaspoons is only about 4 to 8 g. **Give 3 to 4 teaspoons and test again**", "diff", ["msdhypo"]]],
  flag: ["The saline rate has no version for children or for heart or kidney failure. In a child with diabetic ketoacidosis, 1 litre over 2 hours can be dangerous.", "It calls anything below 70 mg/dL “severe”. In most guidelines, severe means the patient needs help from others.", "Foot examination is missing from the yearly checks."],
  rel: [["dm-adult", "Diabetes, adults"], ["dka-adult", "Diabetic ketoacidosis, adults"], ["hypoglycaemia-adult", "Hypoglycaemia, adults"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/dm.pdf", 0);
const D = (k, t) => dr(k, t);
CDG_BT.chapter({ g: "dm", title: "Diabetes: Bhutan protocol 2025", pdf: PDF, topics,
subtitle: "Protocol v3.5 explained box by box, checked against ADA and KDIGO, with flowcharts, drug steps, both emergencies and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["dm-adult", "dka-adult", "hypoglycaemia-adult", "dka-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Find it early, treat glucose <b>and</b> blood pressure <b>and</b> lipids, look at feet, eyes and kidneys every year.</p>
<div class="glance">
<div><h4>Screen</h4><p>From 40 years, or with a risk. Fasting finger-prick.</p></div>
<div><h4>Diabetes</h4><p>Fasting <b>126</b>, 2-hour <b>200</b>, or random 200 with symptoms.</p></div>
<div><h4>Before diabetes</h4><p>Fasting 100–125, or 2-hour 140–199.</p></div>
<div><h4>Start</h4><p>${D("metformin", "Metformin")} 500 mg twice a day.</p></div>
<div><h4>Target</h4><p>Fasting 80–130, after food 140–180, HbA1c under 7%.</p></div>
<div><h4>Over 250 and ill</h4><p>Saline, refer. Think of ketoacidosis.</p></div>
<div><h4>Under 70</h4><p>Sugar now. Not awake: IV dextrose.</p></div>
</div>
${chart("Who has diabetes?", [d("40 or older, BMI over 25, high pressure or lipids, family, past diabetes in pregnancy, or symptoms?"), a, s("Fasting finger-prick glucose"), a, b([["Under 126", ok("Again every year")], ["126 or more", s("Secondary centre: fasting and 2-hour laboratory test"), b([["Under 100 and under 140", ok("Normal. Every year")], ["100–125 or 140–199", s("Before diabetes. Lifestyle. Every 6 months")], ["126 or more, or 200 or more", e("Diabetes. Start treatment")]])]])])}
<p>${P(1)}. All values are mg/dL. To get mmol/L, divide by 18.</p>` },
{ top: "protocol", post: `<h3>How to take the sample</h3>${tbl(["Test", "How"], [["Fasting", "No food, drink or diabetes medicine for 8–10 hours. Water is allowed in general practice"], ["2 hours after 75 g glucose", "Drink it in a glass of water, wait 2 hours, take blood"], ["After a meal", "Tablets, usual breakfast, wait 2 hours, take blood"], ["After a meal, on insulin", "Insulin, wait 30 minutes, usual breakfast, wait 2 hours, take blood"]])}
<p>One high test without symptoms should be repeated on another day before you give the name for life.</p>` },
{ id: "drugs", title: "The drugs, step by step", html: `
${chart("Glucose above target", [s("Metformin 500 mg twice a day with food"), a, d("Target after 1 month?"), a, b([["At target", ok("Every 2 months")], ["Not at target", d("Heart failure, heart or kidney disease?"), b([["One of these", s("Ask about dapagliflozin")], ["None", s("Raise metformin. Then add glipizide, or pioglitazone if no heart failure")]])]]), a, d("Fasting still over 130, losing weight, or very high at the start?"), a, e("Insulin: doctor starts it")])}
${tbl(["Drug", "Start", "Usual most", "Watch"], [[D("metformin", "Metformin"), "500 mg twice a day with food", "2000 mg a day", "Loose stool. eGFR 30–45: half the dose. <b>Under 30: stop</b>. Stop in severe illness"], [D("glipizide", "Glipizide"), "2.5–5 mg before breakfast", "20 mg a day", "<b>Low glucose</b>, more so in the old"], [D("pioglitazone", "Pioglitazone"), "15 mg once", "30–45 mg", "<b>Not in heart failure.</b> Swelling, broken bones, bladder cancer history"], [D("dapagliflozin", "Dapagliflozin"), "10 mg once", "10 mg", "Genital thrush. Stop when ill or before surgery: ketoacidosis with near-normal glucose"], [D("insulin_nph", "NPH insulin"), "10 units, or 0.1–0.2 units/kg, at bedtime", "By fasting glucose: up 2 units every 3 days until 80–130", "Low glucose at night"]])}
<p>The protocol gives a dose only for metformin. The other doses are general practice; check the drug card.</p>
<h3>Also protect heart and kidney</h3>${L(["Blood pressure to 120–130 over 70–80. Losartan or enalapril if there is albumin in the urine", "A statin for most from 40 years: atorvastatin", "No tobacco. Aspirin only if there has been a stroke or heart disease"])}` },
{ id: "high", title: "Emergency: glucose over 250 and ill", html: `
${chart("Random glucose over 250 mg/dL", [d("Breathless, fever, vomiting, belly pain, little urine, confused, BP under 90/60, or pregnant?"), a, b([["Any", e("Emergency. Glucose, ketones, potassium if you can"), s("Adult: saline 1 L over 2 hours, then 1 L every 4 hours"), e("Refer now")], ["None", ok("Same-week review. Drink water. Adjust treatment")]])])}
${L(["<b>Child:</b> do not use the adult rate. Call the paediatrician. In shock, small boluses.", "<b>Old, weak heart or kidneys:</b> smaller amounts, listen to the lungs.", "<b>Insulin before potassium is known can stop the heart.</b> Under 3.5 mmol/L: potassium first.", "Look for the cause: infection, missed insulin, heart attack.", "Very high glucose, dry and drowsy without ketones: hyperosmolar state. Slower correction."])}
<p>Full steps: <a href="#/d/dka-adult">diabetic ketoacidosis</a>.</p>` },
{ id: "low", title: "Emergency: glucose under 70", html: `
${chart("Low glucose", [e("Shaky, sweating, hungry, odd, fits, unconscious: measure. Cannot measure: treat"), a, d("Awake and able to swallow?"), a, b([["Awake", s("15 g sugar: 3–4 teaspoons in water, or half a glass of juice"), s("Test after 15 minutes. Still under 70: again"), ok("Then a meal")], ["Not awake", e("Nothing by mouth. IV dextrose 25%: 50–100 mL, adult"), s("No vein: glucagon 1 mg IM if you have it"), s("Test every 15 minutes, then a dextrose drip if needed")]]), a, d("On glipizide, or kidney failure?"), a, e("Admit and watch at least 24 hours: it comes back")])}
<p>The protocol gives dextrose 25% “until normal”, without a volume. 50–100 mL gives 12.5–25 g, the usual adult dose. Children: 2 mL/kg of dextrose <b>10%</b> first.</p>` },
{ id: "yearly", title: "Every year", html: tbl(["Check", "Why"], [["Eyes: fundoscopy", "Blindness gives no early sign"], ["Urine albumin, creatinine", "Early kidney damage"], ["<b>Feet:</b> look, pulses, monofilament", "Missing in the protocol. Numb feet lead to ulcer and amputation"], ["ECG, lipids", "Heart"], ["Blood pressure, weight", "At every visit"], ["HbA1c", "Every 3–6 months if available"], ["Teeth, mood, vaccines", "Good practice"]]) },
{ id: "patient", title: "What to tell the patient", html: L(["Half the plate vegetables, a quarter rice, a quarter egg, fish, meat, dal or cheese.", "Red rice is better than white, but the amount counts most.", "No sweet tea, juice or cold drinks. Alcohol can cause a dangerous low.", "Walk 30 minutes, 5 days a week.", "Look at your feet every evening. Never walk barefoot. Dry between the toes.", "Carry sugar if you use insulin or glipizide.", "Ill and vomiting? Do not stop insulin. Drink. Come the same day.", "Planning a baby? Come first."]) },
{ id: "compare", title: "Bhutan compared with ADA and KDIGO", html: `<p>Compared with the American standards 2026, KDIGO 2022 and the MSD Manual.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Fasting 118 mg/dL. What is it?", "Before diabetes. Lifestyle, repeat every 6 months.")}
${qa("Student", "Fasting 96, 2-hour 212. What is it?", "Diabetes. One of the two is enough.")}
${qa("Student", "Random 230, no symptoms. Diabetes?", "Not yet. Do the fasting and 2-hour tests.")}
${qa("Student", "First drug and dose?", "Metformin 500 mg twice a day.")}
${qa("Student", "Targets?", "Fasting 80–130, after food 140–180, HbA1c under 7%.")}
${qa("Intern", "Metformin and eGFR 25?", "Stop it.")}
${qa("Intern", "Which drug do you avoid in heart failure?", "Pioglitazone.")}
${qa("Intern", "Man of 60 kg starts bedtime NPH. Dose?", "10 units (0.1–0.2 units/kg is 6–12). Up 2 units every 3 days by fasting glucose.")}
${qa("Intern", "Glucose 52, awake. What do you give?", "15 g of sugar, 3–4 teaspoons. Test after 15 minutes. One teaspoon is too little.")}
${qa("Doctor", "Old man on glipizide, glucose 38, wakes after dextrose. Home?", "No. Glipizide acts for many hours, longer with bad kidneys. Admit and test often.")}
${qa("Doctor", "Vomiting on dapagliflozin, glucose 190, breathing deep. Diagnosis?", "Ketoacidosis with near-normal glucose. Check ketones and blood gas.")}
${qa("Doctor", "Albumin in the urine, BP 128/78. Which drug helps?", "Losartan or enalapril; think of dapagliflozin.")}
${qa("Doctor", "HbA1c target in a frail woman of 82?", "Looser, about 8%. Low glucose is the bigger danger.")}
${qa("Case", "Man of 19, 5 kg lost in 3 weeks, thirst, vomiting, glucose 412, breathing deep. Plan?", O(["Diabetic ketoacidosis, probably type 1. Metformin is wrong here.", "Saline 1 L over 2 hours. Potassium before insulin.", "Refer now, with a chart of fluids.", "Insulin for life, never stopped."]))}
${qa("Case", "Woman of 46, BMI 27, BP 138/86, fasting 142 twice. Plan?", O(["Diabetes. Metformin 500 mg twice a day.", "Pressure is over 130/80 with diabetes: treat it too.", "Statin. Lipids, kidney, liver, ECG, urine albumin, eyes, feet.", "Glucose again in a month."]))}` },
refs("dm", ["ada26", "kdigo22", "msdhypo"])
]});
})();
(function () {
const topics = [
{ id: "protocol", pg: "1", pdf: 1, t: "Stroke: protocol v2.0",
  one: ["Face, arm, speech: note **when it started** and phone the nearest centre with a **CT scanner**. Under **4.5 hours** the transfer is urgent."],
  b: [
    ["s", "Recognise it", ["Face pulled to one side", "Weak arm or leg", "Slurred speech", "Blurred or double vision, dizziness, trouble walking, loss of consciousness"]],
    ["tb", "First steps", ["Check", "Do"], [
      ["Time", "Write down when the patient was last well. Call the CT centre"],
      ["GCS and pupils", "Record"],
      ["Head", "Raise it 30°"],
      ["SpO₂", "Oxygen if 94% or less"],
      ["Glucose", "Under 50 mg/dL: IV dextrose 25%"],
      ["Pressure", "Lower it **only if above 220/110**"],
      ["Line", "IV line, 0.9% saline"],
      ["Mouth", "Nothing by mouth; stomach tube if possible"]]],
    ["tb", "Where to send", ["Since the start", "Do"], [["Under 4.5 hours", "**Urgent** transfer to the nearest CT centre"], ["4.5 hours or more", "Transfer to a CT centre as early as possible"]]],
    ["s", "Afterwards, at the health centre", ["Check what the patient can do, and continue rehabilitation", "Never let the medicines run out: pressure, diabetes, aspirin, atorvastatin", "Stop smoking and alcohol, less salt, 30 minutes of activity on 5 days a week"]]],
  cmp: [
    ["Pressure before a clot-dissolving drug", "Treat only above 220/110", "**Under 185/110** before, and under 180/105 after thrombolysis. Otherwise treat only above 220/120", "Tell the CT centre the pressure when you call. They will say if it must come down", "adds", ["ahastr26", "eso21"]],
    ["Low glucose", "Treat under 50 mg/dL", "Low glucose starts at 70 mg/dL and can look exactly like a stroke", "Treat under 70 in a patient with stroke signs, then examine again", "diff", ["msdhypo"]],
    ["Later than 4.5 hours", "Transfer as early as possible", "Clot removal by catheter up to 24 hours in chosen patients", "Late does not mean hopeless. Still send early", "adds", ["ahastr26"]],
    ["Aspirin before the scan", "Not mentioned", "Only after a scan has ruled out bleeding", "**No aspirin before the CT**", "adds", ["ahastr26"]]],
  flag: ["The glucose limit here is 50 mg/dL, but the diabetes protocol of the same ministry says 70."],
  rel: [["stroke-adult", "Stroke"], ["stroke-rehab", "Stroke rehabilitation"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stroke.pdf", 0);
const D = (k, t) => dr(k, t);
CDG_BT.chapter({ g: "stroke", title: "Stroke: Bhutan protocol 2023", pdf: PDF, topics,
subtitle: "Protocol v2.0 explained box by box, with what the CT centre does next, checked against AHA/ASA 2026 and ESO, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["stroke-adult", "stroke-rehab"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Time is brain. <b>When was the patient last well? Call the CT centre while you do the rest.</b></p>
<div class="glance">
<div><h4>See it</h4><p>Face, arm, speech. Also double vision, dizzy, cannot walk.</p></div>
<div><h4>Time</h4><p>Last seen well, not when found.</p></div>
<div><h4>Glucose</h4><p>Low glucose looks like a stroke.</p></div>
<div><h4>Oxygen</h4><p>Only if 94% or less.</p></div>
<div><h4>Pressure</h4><p>Treat only above 220/110.</p></div>
<div><h4>Mouth</h4><p>Nothing. No aspirin before the CT.</p></div>
<div><h4>Under 4.5 hours</h4><p><b>Urgent transfer.</b></p></div>
</div>
${chart("Suspected stroke at a PHC", [e("Face down, arm weak, speech slurred, sudden"), a, e("Last seen well? Phone the CT centre"), a, s("Airway, GCS, pupils, SpO₂, glucose, pressure"), a, b([["Glucose low", s("IV dextrose 25%, examine again")], ["SpO₂ 94% or less", s("Oxygen")], ["Over 220/110", s("Ask the CT centre, lower gently")]]), a, s("Head up 30°, IV line with saline, nothing by mouth"), a, d("Since last well?"), a, b([["Under 4.5 hours", e("Urgent transfer to CT now")], ["4.5 hours or more", s("Transfer to CT as early as possible")]])])}
<p>${P(1)}</p>` },
{ id: "exam", title: "Examine: how bad, and what else could it be?", html: `
<h3>Quick test</h3>${tbl(["Ask", "Stroke sign"], [["“Show your teeth”", "One side stays down"], ["“Hold both arms up, eyes shut, 10 seconds”", "One arm drifts"], ["“Say your name and village”", "Slurred, wrong or no words"]])}
<h3>Level of consciousness</h3><div class="calc" data-calc="gcs"></div>
<h3>Stroke scale</h3><div class="calc" data-calc="nihss"></div>
<h3>Look-alikes</h3>${tbl(["Illness", "Clue"], [["Low glucose", "Diabetes tablets or insulin: test everyone"], ["After a fit", "Witness saw jerking; weakness clears in hours"], ["Bell’s palsy", "Forehead is weak too; arm normal"], ["Migraine", "Slow spread, flashing lights, known before"], ["Brain infection", "Fever, stiff neck"], ["Bleed after a fall", "Head injury, warfarin"]])}
<h3>Who gets a stroke?</h3><p>High blood pressure, diabetes, heart disease, smoking, alcohol. Also an irregular pulse: atrial fibrillation.</p>` },
{ top: "protocol" },
{ id: "handover", title: "What to tell the CT centre", html: `${O(["Name, age, phone number of a relative.", "<b>Last seen well at …</b>", "What is weak. GCS, pupils.", "Pressure, glucose, SpO₂, pulse regular or not.", "On warfarin or another blood thinner? Last dose?", "Operation, bleeding or head injury in the last 3 months?", "When you leave, when you arrive."])}<p>Send a relative who saw the start. On the way: pressure and GCS every 15 minutes, suction ready.</p>` },
{ id: "hospital", title: "At the hospital with CT", html: `
<p>The Bhutan page says only “follow the acute stroke protocol”. This is the international practice.</p>
${chart("After the CT", [d("Blood on the CT?"), a, b([["Bleed", e("Stop and reverse blood thinners. Systolic to about 140, gently. Surgeon")], ["No bleed", d("Under 4.5 hours and no reason against?"), b([["Yes to both", e("Pressure under 185/110, then thrombolysis")], ["Too late or not allowed", s("Aspirin 160–300 mg after a swallow test")]]), d("Large artery blocked, under 24 hours?"), s("Ask about removing the clot in a referral centre")]]), a, s("Stroke unit: swallow test, glucose, fever, early sitting, clots in the legs")])}
${tbl(["Drug", "Dose"], [[D("tenecteplase", "Tenecteplase"), "0.25 mg/kg IV once, most 25 mg"], [D("alteplase", "Alteplase"), "0.9 mg/kg, most 90 mg: 10% at once, the rest over 60 minutes"]])}
<h3>Pressure limits</h3>${tbl(["Situation", "Limit"], [["No thrombolysis", "Treat above 220/120 (Bhutan page: 220/110)"], ["Before thrombolysis", "Under 185/110"], ["24 hours after it", "Under 180/105"], ["Bleed", "Systolic about 140; not under 130"]])}
<h3>No thrombolysis if</h3>${L(["Bleed on CT, or a brain bleed ever", "Pressure stays above 185/110", "Severe head injury or stroke in the last 3 months", "INR over 1.7, a new blood thinner within 48 hours, platelets under 100,000", "Glucose under 50 that explains the signs"])}
<p><b>No aspirin for 24 hours after thrombolysis</b>, and not before a second scan.</p>` },
{ id: "after", title: "After the stroke", html: `
${chart("Follow-up at the health centre", [s("What can the patient do? Walk, dress, eat, speak"), a, s("Exercises, taught to the family"), a, d("Low mood, no interest, for 2 weeks?"), a, s("If so: depression is common after stroke. Refer"), a, s("Refill every month: pressure, glucose, aspirin, atorvastatin"), a, ok("Pressure 120–130 over 70–80, no tobacco, no alcohol")])}
${tbl(["Problem", "Do"], [["Swallowing", "Sit upright, thick food, small bites. Cough or wet voice: stop, refer"], ["Pressure sores", "Turn every 2 hours, look at heels and hips"], ["Weak shoulder", "Support the arm. Never pull it"], ["Bladder", "Regular toilet times. Avoid a catheter"], ["Speech", "Short questions, give time"], ["Caring family", "Ask how they are"]])}
<h3>Prevent the next one</h3>${L(["Clot stroke: aspirin 75–100 mg a day and atorvastatin.", "<b>Bleed: no aspirin</b> unless a specialist says so.", "Atrial fibrillation: a blood thinner, not aspirin.", "A small stroke that cleared: the next days are dangerous. Refer the same day."])}
<h3>Risk after a stroke that cleared</h3><div class="calc" data-calc="abcd2"></div><p>Do not use a low score as a reason to wait.</p>` },
{ id: "patient", title: "What to tell families", html: L(["Face, arm, speech: call 112 at once. Do not wait to see if it goes away.", "Note the time.", "No food, water, aspirin or home remedy.", "Drowsy: lay on the side.", "Most recovery comes in the first 3 months. Practice every day helps."]) },
{ id: "compare", title: "Bhutan compared with America and Europe", html: `<p>Compared with AHA/ASA 2026, the European guideline 2021 and the MSD Manual.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "The three quick signs?", "Face, arm, speech.")}
${qa("Student", "He woke at 6 am with weakness and was well at 11 pm. When did it start?", "Count from 11 pm, when last seen well.")}
${qa("Student", "First bedside test?", "Glucose.")}
${qa("Student", "SpO₂ 97%. Oxygen?", "No.")}
${qa("Intern", "BP 196/104, stroke 1 hour ago, at a PHC. Lower it?", "No, not at the PHC. It is under 220/110. Tell the CT centre: they need it under 185/110 before thrombolysis.")}
${qa("Intern", "Relative gives aspirin before the scan. Right?", "No. It could be a bleed.")}
${qa("Intern", "Six hours have passed. Still hurry?", "Yes. The clot may still be removed up to 24 hours in chosen patients, and care prevents harm.")}
${qa("Doctor", "Alteplase for 70 kg?", "0.9 × 70 = 63 mg: 6.3 mg at once, 56.7 mg over 60 minutes.")}
${qa("Doctor", "Tenecteplase for 70 kg?", "0.25 × 70 = 17.5 mg once.")}
${qa("Doctor", "Pulse irregular, clot stroke. Long-term drug?", "A blood thinner for atrial fibrillation; the specialist chooses when to start.")}
${qa("Doctor", "Forehead weak too, arm strong. Stroke?", "Probably Bell’s palsy.")}
${qa("Case", "Woman of 62, sudden right weakness and no speech 50 minutes ago. PHC, 2 hours from the CT. Glucose 58, BP 178/96. Steps?", O(["Phone the CT centre now.", "Glucose is under 70 with stroke signs: IV dextrose, examine again.", "Still weak: it is a stroke. Head up 30°, line, nothing by mouth.", "Do not touch the pressure.", "Leave at once: she can arrive before 3 hours."]))}` },
refs("stroke", ["ahastr26", "eso21", "msdhypo"])
]});
})();
