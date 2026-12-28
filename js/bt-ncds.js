/* Bhutan guidelines: Guideline for community-based screening of non-communicable diseases, first edition 2024. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(function () {
const topics = [
{ id: "why", pg: "1–3", pdf: 10, t: "Why look for people who feel well?",
  one: ["Six of ten Bhutanese with high blood pressure or high sugar **do not know it**. Only 8 of 100 with high pressure are controlled."],
  b: [
    ["tb", "National Health Survey, percent of adults", ["What", "2019", "2023"], [["Tobacco, all forms", "24", "31"], ["Alcohol", "35", "36"], ["Too little movement", "6", "18"], ["Too few fruits and vegetables", "86", "75"], ["Raised blood pressure", "28", "30"], ["Raised sugar", "2", "6"], ["Obesity", "11", "13"], ["Abnormal fats", "11", "21"]]],
    ["s", "More from 2023", ["Doma or areca: 60%, daily 45%", "Salt: **8.5 g a day** (should be under 5)", "Overweight 33%, obese 12.5%", "Smokers 14%; they began at 18", "Danger of heart attack or stroke over 30% in 10 years: 6% of those over 40"]],
    ["tb", "Do they know, are they treated?", ["", "Do not know", "Controlled"], [["High blood pressure", "62%", "8%"], ["High sugar", "59%", "26%"], ["High cholesterol", "91%", "6%"]]],
    ["s", "Deaths", ["7 of 10 deaths in Bhutan: heart and vessels 28%, lungs 14%, cancer 11%, diabetes 5%", "23% die too early"]],
    ["s", "Goal **80-80-80**", ["80% screened, 80% of the ill treated, 80% of the treated controlled, by the end of the 13th plan"]],
    ["s", "Four things are looked for", ["Overweight", "High blood pressure", "High sugar", "Danger of heart attack and stroke in 10 years"]]],
  flag: ["Page 2 gives alcohol 40% (12 months) and 34.5% (30 days); the picture shows 36%. Different questions were asked."] },

{ id: "plan", pg: "4–6", pdf: 13, t: "Before the day: people, team, things",
  one: ["Everybody **from 18 years without known hypertension or diabetes**. Tell them: come **fasting for 8 hours** if you are 40 or older."],
  b: [
    ["s", "Whom to count", ["Household survey or town list, 18 and older", "Take away: known hypertension or diabetes on treatment", "Sugar test: from 40 years, and younger ones at risk"]],
    ["tb", "How to invite", ["Aim", "Whom", "How"], [["Everybody knows", "People, staff", "TV, radio, newspaper, SMS, social media, launch"], ["It runs well", "Leaders, staff", "Timetable, Desuups, toll-free number, letters"], ["People want it", "People", "Videos, talks, village health workers, elected leaders"], ["Reach more", "Schools, monasteries, army", "Go to them"]]],
    ["s", "Place", ["Easy to reach, signs, numbered stations, friendly staff", "Start each day with a health talk"]],
    ["s", "Take with you (add 5–10%)", ["Stethoscope, blood pressure device, height rod, scales: tested and working", "Glucometer, strips, lancets, cotton, **sharps box**", "Batteries for everything", "Register or laptop, forms, risk chart, pen, ruler"]]] },

{ id: "stations", pg: "7–10, 14", pdf: 16, t: "The six stations",
  one: ["Register → weigh → blood pressure and risk → sugar → **talk with the clinician** → write down."],
  b: [
    ["tb", "What happens", ["Station", "Do"], [["**1** Register", "Name, age, sex, CID, phone, address; tobacco, alcohol, doma"], ["**2** Body", "Height, weight, BMI"], ["**3** Pressure and risk", "Blood pressure all; risk from 40 years"], ["**4** Sugar", "Fasting, finger"], ["**5** Clinician", "Explain, advise, refer **in writing**, next date"], ["**6** Record", "Google sheet or ePIS"]]],
    ["s", "Not fasting?", ["Come again **the next day**, 8 hours without food; water is allowed"]]] },

{ id: "bp", pg: "8, 10, 19", pdf: 17, t: "Blood pressure: measure right, then decide",
  one: ["**140/90 or more, twice: hypertension.** 130–139 or 85–89 with a risk factor: refer too."],
  b: [
    ["do", "Measure", ["30 minutes before: no smoking, coffee, sport. Bladder empty", "Sit **3–5 minutes**, back and arm supported, feet flat, legs not crossed", "Cuff on the bare arm at heart height; bladder of the cuff round 75–100% of the arm", "**Nobody talks**", "140/90 or more: 2 more times, 1 minute between; write the mean of the **last two**"]],
    ["tb", "Mistakes that raise the number (mmHg)", ["Mistake", "Up to"], [["Cuff over clothes", "5–50"], ["Talking", "10"], ["Arm hangs", "10"], ["Full bladder", "10"], ["Cuff too small", "2–10"], ["Legs crossed", "2–8"], ["Back or feet not supported", "6"]]],
    ["tb", "What next?", ["Pressure", "Do"], [["Under 130 **and** under 85", "Again in 1 year"], ["130–139 or 85–89, no risk factor", "Lifestyle, again in 6 months"], ["130–139 or 85–89 **with** overweight, family, kidney disease or risk over 20%", "Refer"], ["140 or 90 and more", "Refer: confirm and treat"], ["Added: **180 or 110 and more**", "Same day to a doctor; headache, chest pain, breathless, weak side, sees badly: emergency"]]]],
  flag: ["Figure 4 says normal is under 130 “**or**” under 85. It must be **and**: 128/95 is not normal.",
    "The guideline has no line for very high values at the camp. Our added line follows the usual rule."],
  cmp: [["Limit of hypertension", "140/90, 2 occasions", "WHO 2021 and ESC 2024: 140/90, on different days", "The camp does not make the diagnosis; the health centre does", "same", ["whohtn21", "eschtn24"]],
    ["130–139", "High normal", "ESC 2024: “elevated” already from **120/70**", "Bhutan’s limit sends fewer people", "diff", ["eschtn24"]]],
  rel: [["htn-adult", "High blood pressure"], ["severe-asymptomatic-hypertension", "Very high pressure without symptoms"]] },

{ id: "sugar", pg: "9, 11–12", pdf: 18, t: "Sugar: whom, how, what next",
  one: ["Fasting finger blood. **Under 100: no diabetes. 100–109 with a risk factor, or 110 and more: test at the health centre.**"],
  b: [
    ["s", "Whom", ["All **from 40 years**", "Younger, if: BMI 25 or more; parent, brother, sister or child with diabetes (from 30 years); diabetes in a pregnancy"]],
    ["do", "How", ["Strip out, close the box at once (damp spoils strips)", "Wash hands", "Prick, press from the base of the finger, **wipe off the first drop**", "Second drop on the strip, read, write", "Lancet into the **sharps box**; never share anything"]],
    ["tb", "Result, mg/dL (mmol/L)", ["Fasting", "Do"], [["Under 100 (5.6)", "Healthy life, again in **3 years**"], ["100–109, no risk factor", "Added: lifestyle, again in 1 year"], ["100–109 with a risk factor", "Refer"], ["**110 (6.1) and more**", "Refer: vein blood fasting, 2 hours after food, or HbA1c"], ["Test at the centre normal", "Lifestyle, again in 1 year"], ["Diabetes confirmed", "NCD Dashboard or ePIS, start treatment"]]],
    ["s", "Added: when is it diabetes? (vein blood)", ["Fasting 126 (7.0), 2 hours after glucose 200 (11.1), HbA1c 6.5% or more. Without symptoms: **two** results", "Very thirsty, much urine, weight loss, vomiting: do not wait for a camp date. Ketones, hospital today"]]],
  flag: ["Exactly **110** falls between “100–109” and “over 110”. The form (page 22) counts 110–126 as raised. Refer from 110.",
    "Figure 6 gives no advice for 100–109 without a risk factor.",
    "Page 9 puts the lancet “in a **trash container**”. Wrong: sharps box, as in the list on page 18.",
    "Page 14 writes RBS (random sugar). Meant is the fasting value."],
  cmp: [["Age", "From 40; younger with a risk", "ADA: from **35** for all, younger with overweight and one risk", "Offer the test from 35 if you have strips", "diff", ["ada26"]],
    ["Overweight", "BMI 25", "ADA for Asians: **23**", "South Asians get diabetes at a lower weight", "diff", ["ada26", "whobmi04"]],
    ["Raised from", "110 (WHO limit); 100–109 with risk", "ADA: prediabetes from 100. WHO: from 110", "Between the two", "same", ["ada26", "whoheartsd"]]],
  rel: [["dm-adult", "Diabetes"], ["prediabetes", "Prediabetes"]] },

{ id: "bmi", pg: "10–11, 19", pdf: 19, t: "Weight and BMI",
  one: ["BMI = kilograms ÷ metres ÷ metres. **25 = overweight, 30 = obese.**"],
  b: [
    ["tb", "BMI", ["Value", "Means"], [["Under 18.5", "Too thin. Added: ask about cough, sugar, food, alcohol"], ["18.5–24.9", "Normal"], ["25–29.9", "Overweight"], ["30 and more", "Obese"]]],
    ["s", "Example", ["68 kg, 1.60 m: 68 ÷ 1.60 ÷ 1.60 = **26.6**"]],
    ["s", "Say it kindly", ["Tell the number and the danger, ask what the person wants to change"]]],
  flag: ["The formula on page 19 is printed without brackets. Divide by height **twice**; do not multiply at the end."],
  cmp: [["Asian limits", "25 and 30", "WHO experts 2004: for Asians act already at **23** and **27.5**, the old names stay", "Give advice from 23", "diff", ["whobmi04"]]],
  rel: [["obesity-adult", "Obesity"]] },

{ id: "cvd", pg: "8–9, 11, 19", pdf: 20, t: "Danger of heart attack and stroke in 10 years",
  one: ["From **40 years**: sex, age, smoking, upper blood pressure, BMI. No blood test needed. App: WHO PEN."],
  b: [
    ["do", "Read the chart", ["Man or woman", "Smoker or not", "Age box (55 → 55–59)", "Upper pressure and BMI: read the percent, write it down"]],
    ["tb", "What to do", ["Risk", "Name", "Do"], [
      ["Under 5%", "Low", "Advice; again in 12 months"],
      ["5 to 10%", "Mild", "Advice; every 3 months until the goals are met, then every 6–9"],
      ["10 to 20%", "Moderate", "Advice; pressure stays **140/90**: medicine; again in 3–6 months"],
      ["20 to 30%", "High", "Pressure stays **130/80**: medicine; atorvastatin 10–20 mg; every 3 months, refer if no better after 6"],
      ["**Over 30%**", "Very high", "**Doctor in the hospital first**; pressure 130/80: medicine; atorvastatin 40 mg; aspirin 75–150 mg (see below); every 3 months"]]],
    ["red", "No chart: the risk is already high", ["Heart attack, angina, stroke, TIA, bad leg arteries, aneurysm", "Diabetes over 60 years, or with protein in the urine; chronic kidney disease", "Cholesterol 8 mmol/L (320 mg/dL) or more", "Pressure 180 or 110 and more"]],
    ["s", "Who gives the medicine?", ["Doctor starts; health centre gives it each month (Form III)"]]],
  flag: ["**Aspirin for everybody over 30%** is out of date for people who never had a heart attack or stroke: bleeding eats up the benefit. Only a doctor decides, and rarely after 60.",
    "The boxes overlap (10%, 20%), and page 19 asks for a chart “with or without diabetes”. The WHO chart of 2019 without laboratory has no diabetes box: use the laboratory chart, or treat diabetes from 40 as high risk.",
    "The text calls the figure 4, it is figure 5."],
  cmp: [["Aspirin without disease", "75–150 mg over 30%", "USPSTF 2022: **do not start from 60**; 40–59 only one by one", "After a heart attack or stroke: yes, always", "diff", ["uspstfasa"]],
    ["Statin", "From 20%", "WHO HEARTS: from 20%; diabetes from 40 years at any risk", "Same", "same", ["whoheartsr"]]],
  rel: [["cardiovascular-risk-assessment", "Risk of heart attack and stroke"], ["lipids-adult", "Blood fats"]] },

{ id: "advice", pg: "13", pdf: 22, t: "What to tell people",
  one: ["**One or two small steps** that the person chooses. Then ask again next time."],
  b: [
    ["tb", "Advice", ["Topic", "Say"], [
      ["Move", "30 minutes brisk walk a day; or 150 minutes a week; or 75 minutes hard. Work and house count"],
      ["Salt", "Under **5 g**, one teaspoon a day, **for everything**. Cut by a third first. Added: ezay, suja, noodles, dried meat hide salt"],
      ["Food", "5 portions of fruit and vegetables (400–500 g), lean meat, fish; few sweet drinks, little factory food"],
      ["Fat", "Little butter, ghee, fat meat; no Dalda (vanaspati), margarine, fried street food, biscuits"],
      ["Weight", "Eat less **and** move more"],
      ["Tobacco", "Never start; stop all, also chewed. Added: doma too"],
      ["Alcohol", "Best none. **Nobody should start for health**"]]]],
  rel: [["obesity-adult", "Obesity"]] },

{ id: "after", pg: "14–16, 20–22", pdf: 23, t: "After the day: nobody gets lost",
  one: ["Same evening: **list of all with a raised value**. Within **1 week** somebody has called each of them."],
  b: [
    ["do", "Steps", ["Evening: look through the sheet, make the list", "Send name, phone, values to the NCD person of their hospital or centre", "**Within 1 week**: did they come? Confirm, treat", "Register hypertension and diabetes in the NCD Dashboard or ePIS", "Report: leader to the district in **3 working days**, district to the ministry in **2 weeks**"]],
    ["tb", "Who does what?", ["Who", "What"], [["Programme manager", "Whole country, numbers, reports"], ["District health officer", "Plan with the hospital, check, report"], ["Chief medical officer", "People, things, care afterwards"], ["Health workers", "Screen, record, follow"]]],
    ["tb", "What is counted?", ["Level", "Number"], [["Before", "Staff, equipment (twice a year)"], ["Work", "Talks, part of the people screened (every 3 months)"], ["Result", "Referred, treated, positive (every 3 months)"], ["**Effect**", "Controlled pressure, sugar, lower risk **within 9 months** (twice a year)"], ["Goal", "Fewer deaths from heart and kidney (yearly)"]]],
    ["s", "Forms", ["Page 20 for one person; 21 sheet with 4 visits in the year; 22 district report (sex, tobacco, alcohol, doma, BMI, sugar, risk 20% and more, new cases)"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/ncds.pdf", 9);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "ncds", title: "Screening for high blood pressure and diabetes: Bhutan guideline 2024", pdf: PDF, topics,
subtitle: "Screening days in the community: stations, blood pressure, sugar, BMI, heart risk, advice, follow-up",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["htn-adult", "dm-adult", "prediabetes", "cardiovascular-risk-assessment", "obesity-adult", "lipids-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">How to run a screening day and what to do with each number. This page keeps the whole content of the guideline. For the treatment afterwards open Bhutan’s protocols for <a href="#/bt/htn">high blood pressure</a> and <a href="#/bt/dm">diabetes</a>. Lines with “Added” are not in the guideline.</p>
<div class="glance">
<div><h4>Who</h4><p>18 years and older, not yet known to be ill.</p></div>
<div><h4>Sugar and heart risk</h4><p>From 40, sugar earlier with a risk.</p></div>
<div><h4>Come</h4><p>8 hours without food, water is fine.</p></div>
<div><h4>Pressure 140/90</h4><p>Refer.</p></div>
<div><h4>Sugar 110</h4><p>Refer.</p></div>
<div><h4>Risk over 30%</h4><p>Hospital doctor.</p></div>
<div><h4>All</h4><p>Salt, walking, tobacco, alcohol.</p></div>
<div><h4>Within 1 week</h4><p>Call everybody with a raised value.</p></div>
</div>
${chart("The screening day", [s("Health talk, register"), a, s("Height, weight, BMI"), a, s("Blood pressure"), a, d("40 years or older?"), b([["Yes", s("Heart risk and fasting sugar")], ["No", d("BMI 25, family, diabetes in pregnancy?"), b([["Yes", s("Fasting sugar")], ["No", s("No sugar test")]])]]), a, s("Clinician: explain, advise"), a, b([["All normal", ok("Pressure in 1 year, sugar in 3 years")], ["Something raised", e("Written referral, on the list, call within 1 week")]])])}` },
top("why"),
top("plan"),
top("stations"),
top("bp", chart("Blood pressure at the camp", [s("Rest 3–5 minutes, measure"), a, d("140 or 90 and more?"), b([["Yes", s("2 more times, mean of the last two"), b([["180 or 110", e("Doctor today (added)")], ["Still 140/90", e("Refer: confirm, treat")], ["Lower", s("Go on as below")]])], ["No", d("130–139 or 85–89?"), b([["No", ok("Again in 1 year")], ["Yes", d("Overweight, family, kidney, risk over 20%?"), b([["Yes", e("Refer")], ["No", s("Lifestyle, again in 6 months")]])]])]])]), calc("bpclass", "Calculator: blood pressure") + drugs(["amlodipine", "amlodipine"], ["losartan", "losartan"], ["hydrochlorothiazide", "hydrochlorothiazide"], ["metformin", "metformin"], ["atorvastatin", "atorvastatin"], ["aspirin", "aspirin"])),
top("sugar", chart("Fasting sugar from the finger", [d("mg/dL?"), a, b([["Under 100", ok("Again in 3 years")], ["100–109", d("BMI 25, family, diabetes in pregnancy?"), b([["Yes", e("Refer")], ["No", s("Lifestyle, 1 year (added)")]])], ["110 or more", e("Refer: fasting vein blood, after food, or HbA1c"), b([["Diabetes", e("Register, treat")], ["No diabetes", s("Lifestyle, 1 year")]])]])]), calc("predmcalc", "Calculator: prediabetes")),
top("bmi", "", calc("obesitycalc", "Calculator: weight")),
top("cvd", chart("Using the heart risk", [d("Already heart attack, stroke, kidney disease, pressure 180/110?"), a, b([["Yes", e("No chart. Refer: high risk")], ["No", s("Chart or WHO PEN app"), b([["Under 10%", ok("Advice")], ["10–20%", s("Medicine if 140/90 stays")], ["20–30%", s("Medicine if 130/80 stays, statin")], ["Over 30%", e("Hospital doctor, then the same + statin 40 mg")]])]])]), calc("cvrcalc", "Calculator: heart risk")),
top("advice"),
top("after"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The limits are those of WHO. Others start earlier: with age 35, and for Asians with BMI 23. One point is out of date: aspirin for healthy people.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is screening?", "Testing people without symptoms, to find an illness early. A raised value is not yet the diagnosis.")}
${qa("Student", "What does 80-80-80 mean?", "80% screened, 80% of the ill treated, 80% of the treated controlled.")}
${qa("Student", "Why wipe off the first drop?", "It is thinned by tissue fluid, and sugar on the skin makes the value false.")}
${qa("Student", "He ate a fruit this morning, value 122.", "The value cannot be used. Wash hands, come fasting tomorrow.")}
${qa("Student", "BMI of 72 kg and 1.55 m?", "72 ÷ 1.55 ÷ 1.55 = 30.0: obese.")}
${qa("Student", "How much is 5 g of salt?", "One level teaspoon for the whole day, everything together.")}
${qa("Intern", "128/92. Normal?", "No. The lower number is over 90: two more measurements, then refer if it stays.")}
${qa("Intern", "First 146/88, then 138/84 and 134/82.", "Mean of the last two: 136/83. High normal: look for risk factors.")}
${qa("Intern", "Sugar exactly 110.", "Refer. The guideline forgot this number; the report form counts it as raised.")}
${qa("Intern", "Finger value 131 fasting. Diabetes?", "Likely, not proven. Vein blood or HbA1c at the centre; without symptoms two results are needed.")}
${qa("Intern", "35 years, BMI 24, mother has diabetes.", "Family and over 30: test the sugar.")}
${qa("Intern", "Where does the lancet go?", "Sharps box, never the rubbish.")}
${qa("Doctor", "Man of 66, risk 32%, never ill. Aspirin?", "No. Statin, blood pressure, tobacco. Aspirin only after a heart attack or stroke.")}
${qa("Doctor", "Woman, 52, diabetes, risk by the chart 8%.", "The chart without laboratory does not know her diabetes. Statin anyway from 40 years.")}
${qa("Doctor", "Pressure 134/84, risk 24%.", "Repeat; if it stays over 130/80, medicine, and atorvastatin 10–20 mg.")}
${qa("Doctor", "Half of the referred people never came.", "Name one person who calls within a week, write the date on the paper, village health worker visits, offer the test at the nearest centre.")}
${qa("Case", "Farmer, 47 years, smokes, BMI 27, 152/96, sugar 118 fasting.", O(["2 more measurements: 148/94", "Refer for both: confirm, HbA1c, kidney, urine", "Heart risk by chart", "Two steps chosen by him: tobacco, salt in suja", "On the list, call within a week"]))}
${qa("Case", "Woman, 58 years, at the camp 196/118. Feels well.", O(["Ask: headache, chest, breath, eyes, weakness", "Rest, measure again on both arms", "Doctor today, not in a week", "No quick drops under the tongue: the brain may suffer", "Same-day tablets, see again in a few days"]))}
${qa("Case", "Man, 41 years, thirsty, passes much urine, lost 6 kg, meter shows 412.", O(["This is diabetes, no second test needed", "Ketones, vomiting, breathing, awake?", "Hospital today: insulin may be needed", "Thin and young: think of type 1, pancreas, TB"]))}
${qa("Case", "You plan a day for a gewog: 420 adults, 60 known on treatment, 190 of the rest over 40, 40 younger with a risk.", O(["To screen: 420 − 60 = 360", "Sugar tests: 190 + 40 = 230", "With 10% more: 253 strips and lancets", "Forms: 396", "Tell them early: 40 and older come fasting", "Tea and food after the finger test"]))}` },
refs("ncds", ["whohtn21", "eschtn24", "ada26", "whoheartsd", "whoheartsr", "whobmi04", "uspstfasa"])
]});
})();
