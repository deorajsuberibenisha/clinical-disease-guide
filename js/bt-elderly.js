/* Bhutan guidelines: Manual for Integrated Community Based Screening for Elderly People in Bhutan, Elderly Care Program, May 2020. Our own summary; pages are printed page numbers (PDF page = printed + 5) */
(function () {
const topics = [
{ id: "how", pg: "1–2, 30–32", pdf: 6, t: "Whom, how often, with what aim",
  one: ["**Everyone in old age, once a year**, at home or in the health centre. At the end stands a **written plan** together with the person and the family."],
  b: [
    ["s", "Why", ["5.9% of Bhutan was over 65 in 2017 (43,064 people), 4.7% in 2005", "80% of them have one lasting illness, 50% two or more"]],
    ["s", "Attitude", ["Dignity; the person decides", "Treatment by need, **never refused because of age**"]],
    ["s", "Eleven checks", ["Mobility, falls", "Memory, mood", "Sugar, blood pressure", "Joints", "Eyes, ears", "Teeth, mouth", "Urine", "Alcohol, tobacco, doma", "Food", "Other illness; also loneliness, social help, menopause, cancer screening"]],
    ["do", "Visit", ["Form: person, carer and phone, past work, schooling", "Complaints, past illness, **all medicines** (also traditional), allergy, vaccines", "Pulse, pressure, weight, height, sugar; heart, lungs", "The 14 parts of the questionnaire", "**Plan**: what the person will do, who helps, where sent, when seen again"]]],
  flag: ["The booklet gives no age at which screening begins. Its numbers are for “over 65”, the blood pressure part speaks of “over 60 to 65”. Many figures in the text come from the USA."] },

{ id: "move", pg: "2–6", pdf: 7, t: "Mobility: chair test, then SPPB",
  one: ["Stand up from a chair **5 times without arms within 14 seconds**. Not possible: SPPB, exercise, look for the cause."],
  b: [
    ["do", "Chair test", ["Ask: “Do you feel safe to do this?” Show it", "Chair without wheels against the wall (added). Arms crossed on the chest", "Fully up, sit down, 5 times, as fast as possible", "Over 14 seconds or not possible → SPPB"]],
    ["tb", "SPPB, 0–12 points", ["Test", "Points"], [
      ["Feet side by side 10 seconds", "1; not held 0, stop the balance part"],
      ["One foot half in front, 10 seconds", "1; not held 0, stop"],
      ["One foot right in front of the other", "10 seconds 2; 3–9.99 seconds 1; less 0"],
      ["Walk 4 metres", "Under 4.82 s: 4. To 6.20: 3. To 8.70: 2. Longer: 1. Not possible 0"],
      ["Chair 5 times", "Under 11.2 s: 4. To 13.69: 3. To 16.69: 2. To 59.9: 1. 60 or not possible 0"]]],
    ["tb", "Result", ["Points", "Do"], [["10–12", "Exercise at home, encourage"], ["**0–9**", "Exercise under supervision, physiotherapy, more protein, walking aid"]]],
    ["s", "Look for", ["Too many medicines, pain", "Joints, thin bones", "Frailty, loss of muscle", "House: light, rails, steps, free floor, safe path"]],
    ["s", "Exercise = several kinds together", ["Strength of back, belly, thigh; balance; walking. Fitted to the person"]]],
  flag: ["Page 5: send on if the points are “**less than 9**”. The chart on page 6: 0–**9** is limited mobility. Take 9 as limited too."],
  cmp: [["Mobility", "Chair test 14 seconds, then SPPB 0–9", "WHO ICOPE: the source of this path; second edition 2025", "Same", "same", ["icope25"]]],
  rel: [["frailty", "Frailty"], ["sarcopenia", "Loss of muscle"]] },

{ id: "memory", pg: "7–11, 34", pdf: 12, t: "Memory: three words, day, place",
  one: ["Three words, date, place. **Suddenly confused = delirium = emergency**, not dementia."],
  b: [
    ["do", "Test", ["“Remember: flower, door, rice”", "“What is the full date today? Where are you now?”", "After some minutes: “Which three words?”", "**Fail**: date or place wrong, **or** not all three words"]],
    ["tb", "Delirium or dementia?", ["", "Delirium", "Dementia"], [["Start", "Hours, days", "Months, years"], ["Course", "Comes and goes during the day", "Steady"], ["Attention", "**Lost**", "Kept for long"], ["Do", "Today: infection, sugar, sodium, water, medicine, alcohol", "Planned"]]],
    ["s", "Can be cured", ["Too little water, poor food, vitamin B12, thyroid", "Infection", "**Medicines**: sleeping and calming tablets first of all", "Depression, bad hearing and sight"]],
    ["s", "After failing", ["Body and nerves, B12, thyroid (TSH), mood", "CT or MRI of the head at the beginning", "Stroke or TIA before: prevent the next", "After a large operation? Tell the anaesthetist before the next one"]],
    ["s", "Help", ["Move, stop smoking, treat pressure and sugar, weight", "**Training of the mind**: up to 14 meetings of 45 minutes, twice a week: childhood, money, faces; “what do these have in common?”, no school tests", "Family: say day, weather, names; clock, photos, radio; signs on toilet and bedroom door; friends; safe house", "Carer tired? Ask"]]],
  flag: ["Two limits: page 10 and the chart need **all three** words; page 8 and the form (page 34) call 2 words normal. The stricter one finds more people and needs only a second look."],
  rel: [["dementia-adult", "Dementia"], ["delirium-adult", "Delirium"]] },

{ id: "mood", pg: "11–17, 34", pdf: 16, t: "Mood: two questions",
  one: ["“Down or without hope? No joy?” One yes: eight more questions. **Always ask about suicide**: old people do it almost twice as often."],
  b: [
    ["s", "Eight more, last 2 weeks", ["Sleep; tired; appetite; guilt, failure", "Concentration; slow; restless", "**Better dead? Harm yourself?**"]],
    ["tb", "Yes to one of the two, and…", ["More signs", "Do"], [["0–2", "**Depressive symptoms**: talking treatment, exercise, breathing exercise, company"], ["3 or more", "**Depression**: specialist care, mhGAP"], ["Thoughts of suicide with a plan", "Do not leave alone, send today (added)"]]],
    ["tb", "Talking treatments", ["Name", "In short"], [["Cognitive behavioural", "Find wrong dark thoughts, change them"], ["Problem solving", "Cut the problem into small steps"], ["Activation", "Do pleasant things again; easiest to learn"], ["Life review", "Look back on life, make peace"], ["Mindfulness", "Watch the breath, here and now"]]],
    ["s", "Look for", ["Loss in the last 6 months, mania before", "Memory, hearing, sight, pain, carer burden", "Anaemia, poor food, thyroid", "Medicines"]],
    ["red", "Medicine", ["The booklet advises against antidepressants by doctors without training in mental health"]]],
  rel: [["depression-adult", "Depression"]] },

{ id: "sugar", pg: "17–18, 34", pdf: 22, t: "Sugar",
  one: ["Random sugar **over 140** or on treatment → fasting test. Fasting **126 or more, twice** = diabetes."],
  b: [
    ["tb", "Fasting, 8 hours without food", ["mg/dL (mmol/L)", "Means"], [["Under 100 (5.6)", "Normal"], ["100–125 (5.6–6.9)", "Before diabetes"], ["**126 (7.0) and more**", "Diabetes, repeat on another day"]]],
    ["s", "Then", ["Food, weight, movement", "Hospital: eyes, feet, kidney; treatment", "Old people with diabetes: more falls, memory loss, urine loss, pain, many tablets"]],
    ["s", "Added", ["Frail person: **avoid low sugar**, softer goal"]]],
  flag: ["Page 17 has the vessels the wrong way round: infarct, stroke and leg arteries are **macro**vascular, eyes, nerves and kidneys **micro**vascular.",
    "For the newer steps and limits use the Bhutan pages on diabetes (2025) and on community screening (2024)."] },

{ id: "bp", pg: "18–19, 36", pdf: 23, t: "Blood pressure",
  one: ["Sitting, again after 15–30 minutes, take the middle. **140/90 or more** → treat. Then also **standing**."],
  b: [
    ["s", "In old age", ["60–80% have high pressure, most often only the **upper** number (over 140, lower up to 90)", "Upper number: 2–4 times more infarct and stroke"]],
    ["s", "Follow-up", ["Less salt, weight, movement; are tablets taken?", "Kidney, sodium, potassium", "**Pressure and pulse after standing up**: fall of 20 (upper) or 10 (lower) is too much (numbers added)", "Walk, falls"]]],
  flag: ["Two definitions in one paragraph for the upper number alone: 160 and 140. Use 140."] },

{ id: "mouth", pg: "19–20", pdf: 24, t: "Teeth and mouth",
  one: ["Look with a light: **sore over 2 weeks, white or red patch, lump** → dentist. Doma and tobacco: every time."],
  b: [
    ["s", "Look", ["Missing, sharp, rotten teeth, roots, dentures", "Stains of doma, tartar, gums (also thick from medicines)", "Sores, swelling; submucous fibrosis, lichen, white and red patches, cancer", "Dry mouth, smooth tongue, pale", "Lightning pain in the face"]],
    ["s", "Why", ["Without teeth: soft fatty food, no fibre, weight loss, less company", "Bad gums go with diabetes, heart, lung, stroke"]],
    ["s", "Added", ["Dentures out at night, clean every day"]]] },

{ id: "senses", pg: "20–22", pdf: 25, t: "Eyes and ears",
  one: ["Eye technician every 1–2 years. **Whisper test** for each ear."],
  b: [
    ["s", "Eyes", ["Glasses, cataract, macula: the usual causes", "Cataract operation improves sight, mood and even memory", "Asking alone finds little: chart"]],
    ["do", "Whisper test", ["Stand an arm’s length **behind**", "Close the other ear, rub it", "Whisper letters and numbers, let them be repeated", "Not right: look for **wax** (added), ENT"]],
    ["s", "Hearing aid", ["From a loss of 40 dB in the high tones; age-related loss cannot be cured"]]],
  rel: [["cataract", "Cataract"], ["hearing-loss", "Hearing loss"]] },

{ id: "alcohol", pg: "22, 36–37", pdf: 27, t: "Alcohol, tobacco, doma",
  one: ["**CAGE**: two yes = problem. Never stop heavy drinking at once without help: fits, delirium."],
  b: [
    ["s", "CAGE", ["**C**ut down? **A**nnoyed by others? **G**uilty? **E**ye-opener in the morning?"]],
    ["s", "Also ask", ["More than 2 cups of beer (500 mL) or half a cup of ara (100 mL) a day?", "Tobacco, chewing too; doma: now, before, never"]],
    ["s", "Do", ["Less, best none; short talks; withdrawal by the protocol", "Behind it: grief, depression, pain", "**Alcohol with sleeping tablets**: falls, breathing stops"]]],
  rel: [["alcohol-adult", "Alcohol use disorder"]] },

{ id: "urine", pg: "23, 38", pdf: 28, t: "Losing urine",
  one: ["Ask, because nobody tells: “Have you leaked urine in the last 3 months?” Half of old women, a third of old men."],
  b: [
    ["tb", "Which kind?", ["Kind", "Sign", "First help"], [["Urge", "Sudden need, too late", "Bladder training (added)"], ["Stress", "Cough, laugh, lift", "**Pelvic floor exercise**"], ["Mixed", "Both", "Both"], ["Does not empty", "Weak stream, drops, at night", "Rest urine; men: prostate"]]],
    ["s", "Look for", ["Infection, sugar, calcium, kidney, B12", "**Hard stool**, prostate, heart failure, nerves", "Alcohol, water tablets and others", "Blood in the urine: send"]],
    ["red", "Today", ["New loss with weak legs or numb seat: spinal cord (added)"]]],
  rel: [["urinary-incontinence-adult", "Urinary incontinence"]] },

{ id: "food", pg: "23–24, 38", pdf: 28, t: "Food and weight",
  one: ["BMI **under 18.5** or losing weight: too thin is more dangerous than a little too heavy."],
  b: [
    ["tb", "BMI", ["", "Means"], [["Under 18.5 (page 24: 19)", "Thin: dietician, MNA test"], ["18.5–24.9", "Normal"], ["25–29.9", "Too heavy"], ["30 and more", "Obese"]]],
    ["s", "Ask", ["Full meals a day; milk or cheese daily; eggs or pulses twice a week; meat or fish daily; fruit and vegetables twice a day", "Weight lost (added: over 5% in 6 months)"]],
    ["s", "Advise", ["Fresh food, milk, fruit, vegetables, enough water", "Less salt, fat, sugar", "**More protein** when ill or with pressure sores"]],
    ["s", "Thin: why?", ["Teeth, mood, memory, alone, poverty, cancer, thyroid, tuberculosis (added)"]]],
  flag: ["Thin is under 19 on page 24 and under 18.5 on page 38. For Asian people the danger from weight starts lower (23 and 27.5, WHO)."],
  rel: [["malnutrition-older", "Malnutrition in old age"]] },

{ id: "social", pg: "25–29, 33–36", pdf: 30, t: "Help at home, loneliness, abuse",
  one: ["Seven daily tasks, 11 questions, circle of friends. **Bruises without explanation: ask alone.**"],
  b: [
    ["tb", "Daily tasks, each 0–3, sum 21", ["Task", "Points"], [["Walk; stairs; eat; toilet; bath; dress; wash and comb hair", "3 alone, 2 sometimes help, 1 only with help, 0 not"], ["**Less than 21**", "Needs care"]]],
    ["tb", "Needs", ["Question", "Help"], [
      ["In the house, toilet, dress, bath, look, eat", "Change the house, aids, family, day care; **how is the carer?**"],
      ["House", "Safe, repaired, near? Social welfare"],
      ["Money", "Until the end of the month? Advice, protection against cheating"],
      ["Lonely", "Family, temple, groups, telephone"],
      ["Work, faith, hobby", "What hinders: cost, way, chance?"]]],
    ["s", "Circle (Lubben, 6 questions, 0–30)", ["Relatives and friends: see or hear monthly, talk about private things, call for help", "None 0, one 1, two 2, 3–4 3, 5–8 4, 9 and more 5", "**Under 12: danger of isolation**"]],
    ["red", "Abuse?", ["Bruises, burns, bite marks, wounds of genitals or anus", "Pressure sores, BMI under 17.5 without a reason", "Afraid of the carer; money gone", "Ask alone, direct; danger now: social work, police"]],
    ["s", "At the end", ["Happy? Health, family, friends, money, satisfied with life? What makes you happy, what not?"]]],
  rel: [["elder-abuse", "Abuse of old people"]] },

{ id: "falls", pg: "29–30, 37", pdf: 34, t: "Falls",
  one: ["Every third falls each year, over 80 every second. **Balance exercise and fewer medicines** help most."],
  b: [
    ["tb", "One yes = danger", ["Check", "Limit"], [["Fell in the last month", "Yes"], ["Medicines", "**More than 3**, or any for mind and sleep"], ["Up from the armchair, walk, turn, sit (TUG)", "**Over 16 seconds**"], ["Reach forward along the wall without a step", "**Under 15 cm**"]]],
    ["do", "Do", ["What happened? Fainting = heart (added)", "Medicines: sleeping, calming, against pressure, against allergy", "Pressure lying and standing", "Eyes, feet, shoes (added), light, rails, floor", "Exercise with balance", "Anaemia, joints, stroke, thin bones"]],
    ["dose", "Bones, by the booklet", [["Vitamin D", [["Daily", "800–1,000 IU"]]], ["Calcium", [["Daily", "1.2 g with the food"]]]]]],
  flag: ["The booklet says vitamin D lowers falls by 22%. Later large trials did not show this for people without a lack; the American USPSTF advised against it for falls in 2018 and is reviewing it. Give it for proven lack or thin bones.",
    "TUG: 3 metres are usual; the booklet says only “a fixed distance”. Its form asks about falls in **one month**, other guidelines about **one year**."],
  cmp: [
    ["Prevention", "Exercise with balance, medicines, house", "USPSTF 2024: exercise for all in danger; a full programme case by case", "Same", "same", ["uspstffall"]],
    ["Vitamin D for falls", "800–1,000 IU for all", "USPSTF 2018: not for falls; under review", "Only for a reason", "diff", ["uspstffall"]]],
  rel: [["falls-older-adults", "Falls in old age"], ["polypharmacy-deprescribing", "Too many medicines"]] },

{ id: "women", pg: "27–28", pdf: 32, t: "After the menopause, cancer screening",
  one: ["Dry, hot, cannot sleep: can be treated. **Any blood after one year without period is a warning sign.**"],
  b: [
    ["s", "Ask", ["Hot flushes, night sweat, chills", "Dry vagina, sleep, mood, weight"]],
    ["s", "Help", ["Oestrogen works best against flushes", "Added: only after a check. **Not** after breast cancer, clots, stroke, infarct, liver disease. With a womb: together with progestogen. Best begun before 60 or within 10 years", "Only dry: cream in the vagina"]],
    ["s", "Cancer", ["Stomach, breast, cervix: <a href=\"#/bt/cascr\">Cancer screening</a>"]]],
  flag: ["The list on page 27 names “irregular periods” as a sign **after** the menopause. By its own definition there is no more bleeding: blood then means examination of the womb."],
  rel: [["menopause-adult", "Menopause"], ["postmenopausal-bleeding", "Bleeding after the menopause"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/elderly.pdf", 5);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "elderly", title: "Health check for old people: Bhutan manual 2020", pdf: PDF, topics,
subtitle: "Mobility, memory, mood, sugar, pressure, mouth, eyes, ears, urine, food, falls, help at home",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["falls-older-adults", "frailty", "dementia-adult", "depression-adult", "polypharmacy-deprescribing", "malnutrition-older"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One visit a year with simple tests, no machine needed except for sugar and pressure. This page keeps the whole content of the manual. Lines with “Added” are not in it.</p>
<div class="glance">
<div><h4>Legs</h4><p>Chair 5 times in 14 seconds.</p></div>
<div><h4>Memory</h4><p>3 words, date, place.</p></div>
<div><h4>Mood</h4><p>Down? No joy?</p></div>
<div><h4>Numbers</h4><p>Pressure 140/90, random sugar 140, BMI 18.5.</p></div>
<div><h4>Ears</h4><p>Whisper from behind.</p></div>
<div><h4>Alcohol</h4><p>CAGE 2.</p></div>
<div><h4>Falls</h4><p>TUG over 16 seconds, over 3 medicines.</p></div>
<div><h4>Circle</h4><p>Lubben under 12.</p></div>
</div>
${chart("The yearly visit", [s("Form, complaints, all medicines"), a, d("Emergency? Suddenly confused, suicide, abuse, weak legs with urine loss"), b([["Yes", e("Hospital today")], ["No", s("Questionnaire and tests"), a, d("Something found?"), b([["No", ok("Praise, food, movement, vaccines, next year")], ["Yes", s("Look for a cause that can be cured, medicines first"), a, s("Written plan with person and family"), a, ok("Send on, date of the next visit")]])]])])}` },
top("how"),
top("move", chart("Legs", [d("Chair 5 times in 14 seconds?"), b([["Yes", ok("General advice")], ["No", s("SPPB"), b([["10–12", s("Exercise at home")], ["0–9", s("Exercise with help, physiotherapy, protein, aid"), a, s("Medicines, pain, joints, bones, frailty, house")]])]])])),
top("memory", chart("Memory", [d("Suddenly, or up and down during the day?"), b([["Yes", e("Delirium: find the cause today")], ["No", d("Date, place and 3 words right?"), b([["Yes", ok("General advice")], ["No", s("Food, water, B12, thyroid, medicines, mood, stroke, ears, eyes"), a, s("CT or MRI, doctor"), a, ok("Mind training, exercise, pressure, help for the carer")]])]])]), calc("cogscreen", "Calculator: memory test")),
top("mood", chart("Mood", [d("Down or no joy, 2 weeks?"), b([["No", ok("General advice")], ["Yes", s("8 more questions"), a, d("Suicide?"), b([["Yes", e("Do not leave alone, send today")], ["No", d("3 or more signs?"), b([["No", s("Talk, exercise, company; again in 2–4 weeks")], ["Yes", e("Depression: specialist")]])]])]])]), calc("phq9", "Calculator: PHQ-9")),
top("sugar", "", drugs(["metformin", "metformin"]) + `<p>More: <a href="#/bt/dm">Diabetes, Bhutan 2025</a>, <a href="#/bt/ncds">Screening for pressure and sugar</a>.</p>`),
top("bp", "", drugs(["amlodipine", "amlodipine"], ["losartan", "losartan"], ["enalapril", "enalapril"], ["hydrochlorothiazide", "hydrochlorothiazide"]) + `<p>More: <a href="#/bt/htn">High blood pressure, Bhutan 2025</a>.</p>`),
top("mouth"),
top("senses"),
top("alcohol", "", calc("audit", "Calculator: AUDIT") + drugs(["thiamine", "thiamine"], ["diazepam", "diazepam"], ["lorazepam", "lorazepam"])),
top("urine"),
top("food"),
top("social", "", calc("elderabuse", "Calculator: signs of abuse")),
top("falls", "", calc("fallcalc", "Calculator: danger of falling") + drugs(["alendronate", "alendronate"], ["calcium_carbonate", "calcium carbonate"])),
top("women"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The manual takes over the WHO paths for old people (ICOPE, 2019): mobility, memory, mood, social help. WHO published the second edition in 2025; it adds a path for losing urine.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why no fixed treatment by age?", "Two people of 80 can be very different. What counts is what they can do.")}
${qa("Student", "Which medicines disturb memory and balance most?", "Sleeping and calming tablets, old allergy tablets, bladder and depression medicines with anticholinergic effect.")}
${qa("Student", "Delirium or dementia: the most important difference?", "Delirium starts within hours or days, and the attention is lost.")}
${qa("Student", "Four letters of CAGE?", "Cut down, annoyed, guilty, eye-opener.")}
${qa("Student", "Why test the pressure standing?", "A fall of pressure on standing causes falls, often through tablets.")}
${qa("Student", "What does TUG mean?", "Timed up and go: stand up, walk 3 metres, turn, back, sit.")}
${qa("Intern", "Chair test 17 seconds, SPPB 9.", "Limited mobility: exercise under supervision, look for the cause.")}
${qa("Intern", "She remembers 2 of 3 words, date and place right.", "By the chart failed. Ask the family, look for hearing and mood, test again or a longer test.")}
${qa("Intern", "Random sugar 160.", "Fasting sugar on another day. No diagnosis from this alone.")}
${qa("Intern", "148/84, after 20 minutes 144/82.", "Middle 146/83: too high, upper number alone. Standing, kidney, treatment by the protocol.")}
${qa("Intern", "He does not repeat whispered numbers on the right.", "Look into the ear: wax. Clean, test again, then ENT.")}
${qa("Doctor", "Woman, 82, seven medicines, fell twice.", "Which tablet has no more reason? Sleep, pressure, allergy tablets first, one at a time. Standing pressure, eyes, balance exercise, bones.")}
${qa("Doctor", "Fails the memory test, low mood for 3 months.", "Depression can look like dementia. Treat the mood, test again.")}
${qa("Doctor", "Woman, 68, flushes, asks for hormones, had a clot in the leg.", "No oestrogen tablets. Cool, light clothing, talk treatment; other medicines by the specialist.")}
${qa("Doctor", "Spots of blood, last period 12 years ago.", "Ultrasound and sample of the womb, look at cervix and vagina. Never “only old age”.")}
${qa("Case", "Man, 76, since yesterday confused, sees insects, is dry, has a new allergy tablet.", O(["Delirium", "Sugar, oxygen, temperature, pressure, urine passed?", "Stop the tablet", "Infection, sodium, kidney", "Water, light, family, glasses, no straps", "Hospital"]))}
${qa("Case", "Widow, 72, lives alone, BMI 17.8, Lubben 6, no joy, wants to join her husband.", O(["Ask directly: thoughts of suicide, plan, means", "Plan: do not leave alone, send today", "Depression questions, B12, thyroid, lung X-ray, teeth", "Meals, neighbours, temple, call every week", "Written plan, next visit in 1 week"]))}
${qa("Case", "Woman, 85, bedridden, sores, daughter answers for her, bruises on both arms.", O(["Talk with her alone", "Write down and draw what you see", "Neglect or worn-out carer? Ask the daughter kindly too", "Sores: turning, protein, clean dressing", "Danger: social work, police; no danger: help at home, rest for the daughter"]))}` },
refs("elderly", ["icope25", "uspstffall"])
]});
})();
