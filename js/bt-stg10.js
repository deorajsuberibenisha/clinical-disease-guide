/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 10 (Mental health), pages 195 to 230, and annexure pages 453 to 468. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "start", pg: "195–199", pdf: 218, t: "First steps with every patient",
  one: ["Privacy, listen, do not judge. **Exclude an illness of the body. Ask everyone about suicide.** Explain, treat, give a date to come back."],
  b: [
    ["tb", "Why people fall ill (all three work together)", ["Body", "Mind", "Life around"], [["Family, alcohol and drugs, illness, hormones (pregnancy, menopause), infection, medicines", "Violence, grief, neglect, temperament, hard childhood", "No support, poverty, customs, disaster, abuse"]]],
    ["do", "Do", ["Make the person comfortable, in a private place.", "History now and before, also illness and operations. **Examine the body.**", "Mental status examination (next section).", "Screen: MERIT; **suicide questions for everyone**.", "Teach patient and family.", "Refer to the next level when needed; write everything down.", "Date for the next visit: the worse, the sooner."]],
    ["s", "Secrecy", ["Ask before you share anything", "**Break it only when there is danger** for the person or for others"]],
    ["s", "What to teach", ["It can happen to anybody; it is not catching; it can be treated", "Family and daily routine help", "Tablets and visits go on, also when well", "The safety plan, if there is one"]],
    ["s", "Help by phone in Bhutan", ["**112**, or 1010: the PEMA helpline gives information, advice and referral", "**1098**: protection of women and children"]]],
  flag: ["The PEMA helpline is **1010** in the text and **1100** in the table on the same page. 112 stands in both: use 112 when unsure.", "The book prints private phone numbers of staff. They are left out here; see the original page."],
  rel: [["depression-adult", "Depression"], ["psychosis-adult", "Psychosis"]] },
{ id: "mse", pg: "453–455", pdf: 476, t: "Mental status examination",
  one: ["Look, listen, ask, in the same order each time. Always finish with **danger, insight, judgement**."],
  b: [
    ["tb", "The form", ["Part", "What to write"], [
      ["Appearance", "Neat, untidy, strange, not fitting"],
      ["Behaviour", "Helps, demanding, passive, threatening, hostile, provoking, guarded, silly, impulsive, fearful, withdrawn, crying, absent, torn, restless, strange"],
      ["Movement", "Normal, slow, sleepy, restless, pacing, too much, mannerisms, repeats, tremor, tics, clumsy"],
      ["Eye contact", "Good, avoids, fixed, stares into space"],
      ["Speech", "By itself or only when asked; little, fast, **pressed**, slow, loud, soft, mute, muddled, stutter, slurred, one tone, late answers"],
      ["Affect (what you see)", "Fits, narrow, changes fast, flat, does not fit the words"],
      ["Mood (what they feel)", "Happy, very happy, calm, anxious, angry, irritable, sad, suspicious"],
      ["Orientation", "Person, place, object, time, self"],
      ["Memory", "Three words (**Jigme, sun, black**): say now, again later; old events"],
      ["Attention", "Count down by 7 or by 3; days of the week backwards; follows the talk?"],
      ["Intellect, abstract thinking", "Below, average, above. What is the same in apple and orange, car and bicycle?"],
      ["Perception", "Voices, sights, touch, taste, smell; things look unreal, oneself feels strange, time is odd, illusions"],
      ["Thinking", "Goes off the point, in circles, **jumps**, stops, no link, invents, repeats. False beliefs: which?"],
      ["Danger", "**Suicide: thoughts, plan, attempt. Self-harm. Violence, plan to kill**"],
      ["Insight, judgement", "Good, fair, little, none"]]]],
  flag: ["In the printed form some mood words stand in the orientation row (a layout error); here they are sorted."] },
{ id: "screen", pg: "456–468", pdf: 479, t: "Screening tools",
  one: ["MERIT for the household, CAGE-AID and AUDIT for alcohol, PHQ-9 for depression, ASQ for suicide. **A tool is a door, not a diagnosis.**"],
  b: [
    ["tb", "MERIT: ask for the whole family (last weeks or months)", ["Topic", "Question"], [
      ["Alcohol, tobacco", "Drinking? Has it harmed health, work, family? Tobacco right after waking?"],
      ["Fear", "Worry or tension that cannot be stopped, for little or no reason?"],
      ["Sadness, body complaints", "Sad or tired without reason? Many complaints although the doctor finds nothing?"],
      ["Disorganised", "Hears or sees what others do not, laughs or talks alone? Suspicious, special powers? Does not wash, wanders? Too happy, talks too much?"],
      ["Suicide", "Thoughts or an attempt, now or before?"]]],
    ["s", "CAGE-AID (alcohol and drugs): one yes is enough", ["Thought you should **cut down**?", "**Annoyed** by criticism?", "Felt **guilty**?", "Needed one in the **morning**?"]],
    ["tb", "AUDIT, with the limits printed in the STG", ["Points", "Zone", "Do"], [["0 to 3", "Low", "Praise, explain safe limits"], ["4 to 9", "Risky", "Short talk of 5 to 15 minutes, drink less"], ["10 to 13", "Harmful", "Talks (1 to 5 times, 15 to 60 minutes), see again in 2 to 4 weeks"], ["14 and more", "Severe", "Talk so that they accept referral; stop completely"]]],
    ["tb", "One unit, by the STG", ["Drink", "Strength", "One unit", "Whole bottle or can"], [
      ["Ara", "40 to 63%", "45 mL", ""], ["Bhutan Grain Whisky, Old Monk", "42.8%", "40 mL", "Bottle 18"], ["K5, Raven Vodka", "40%", "45 mL", "Bottle 17"], ["Rockbee", "30 to 60%", "60 mL", "Bottle 20"], ["Vintra, Raven (wine)", "13.5%", "125 mL", "Bottle 6"], ["ZumZin", "12%", "140 mL", "Bottle 5"], ["Takin", "16%", "110 mL", "Bottle 6.5"], ["Druk Lager, Foster", "4%", "", "Bottle 1.5, can 1"], ["11000, 15000", "8%", "", "Bottle 3, can 2"], ["Glory Amber Ale, Dragon Stout", "5%", "", "Can 1.5"], ["Red Panda, Druk Supreme, Dragon Frost", "5%", "", "Bottle 2"], ["The Bhutanese beers", "5%", "", "Bottle 1"]]],
    ["tb", "PHQ-9", ["Points", "Depression", "Do"], [["0 to 4", "None or very little", "Nothing"], ["5 to 9", "Mild", "Watch, repeat"], ["10 to 14", "Moderate", "Plan; medicine if not better in 4 weeks"], ["15 to 19", "Rather severe", "Medicine and talks more often"], ["20 to 27", "Severe", "Safety plan, medicine, higher centre"]]],
    ["do", "ASQ: suicide", ["Last weeks: wished to be dead?", "Last weeks: you or the family better off if you were dead?", "Last week: thoughts of killing yourself?", "Ever tried? How? When?", "**Any yes or no answer: “Are you thinking of it right now?”**"]],
    ["s", "Reading the ASQ", ["All no: finished, but your own judgement counts more", "**Any yes, or refuses to answer: positive, act at once**"]]],
  cmp: [
    ["AUDIT limits", "4, 10, 14", "WHO manual: **8, 16, 20**", "The STG limits come from an American programme and catch more people. Write which limits you used", "diff", ["whoaudit"]],
    ["PHQ-9 question 9", "Counts to the total", "Any answer above 0: ask about suicide now, whatever the total", "", "adds", ["asq"]]],
  flag: ["AUDIT question 3 is printed as “five or more drinks”. The WHO form says **six**.", "The PHQ-9 table was copied from an American company and speaks of its message service; ignore that part.", "The strengths and units of some drinks do not fit together exactly (a unit is about 14 g of alcohol)."] },
{ id: "talk", pg: "211, 227, 457–459", pdf: 234, t: "Talking treatments anyone can start",
  one: ["Ready to change: **5 A**. Not ready: **5 R**. After suicide or shock: listen, bring in family, refer, follow."],
  b: [
    ["tb", "Short talk about alcohol, tobacco, drugs", ["Ready: 5 A", "Not ready: 5 R"], [["**Ask** at each visit", "**Relevance**: why is it important for you?"], ["**Advise** clearly to stop", "**Risks** you see"], ["**Assess**: ready now?", "**Rewards** of stopping"], ["**Assist**: plan, medicine", "**Roadblocks** in the way"], ["**Arrange**: visit in the first week", "**Repetition** each time; most people need several tries"]]],
    ["s", "Advice for all treatments", ["The medicine needs **2 to 3 weeks**", "Go on after you feel well, as long as the doctor says", "Never stop suddenly", "Side effects? Tell us"]],
    ["s", "Stopped the tablets?", ["No anger, no blame. Why? Help with that", "Signs again? See the doctor soon"]],
    ["do", "First aid after a suicide attempt", ["**Hours or a day ago: hospital now**, also if the person looks well.", "Let them talk.", "Tell the family: no blame, listen, stay near.", "Doctor.", "Visit again afterwards."]],
    ["s", "To calm an angry person", ["Kind, no fight, clear limits; ask what they want and how urgent", "Seat, food, drink, quiet; treat pain", "No threatening posture, no long stare", "Family, friends, senior staff"]]],
  cmp: [["Means of suicide", "Not mentioned", "**Take pesticide, rope, tablets, weapons out of reach**", "One of the few things proved to save lives", "adds", ["mhgap23"]]],
  flag: ["In the 5 A table the texts of “Assess” and “Advise” are exchanged. Here they are in the right place."],
  rel: [["suicide-self-harm", "Suicide and self-harm"], ["tobacco-dependence", "Tobacco"]] },
{ id: "drugs", pg: "199–205", pdf: 222, t: "Drug use",
  one: ["**Small pupils, sleepy, slow breathing: opioid. Give naloxone.** Otherwise watch until the drug has worn off, treat complaints, talk, follow for 1 to 2 years."],
  b: [
    ["s", "Words", ["**Intoxication**: change soon after taking", "**Tolerance**: needs more for the same effect", "**Withdrawal**: ill after stopping", "**Use disorder**: long illness of the brain; goes on in spite of harm; relapses"]],
    ["tb", "What people take in Bhutan", ["Group", "Examples"], [["Opioids", "**Tramadol (SP+)**, dextropropoxyphene (SP, Relipin), codeine syrup (Corex, Phensedyl), heroin (brown sugar), morphine, pethidine"], ["Cannabis", "Marijuana, hashish"], ["Stimulants", "Ecstasy, ice, yaba, ephedrine in cold tablets, methylphenidate"], ["Sleeping tablets", "**Nitrazepam (N10)**, diazepam"], ["Sniffed", "Dendrite glue, correction fluid, thinner, petrol"], ["Others", "Alcohol, tobacco, doma (areca nut), coffee, tea"]]],
    ["tb", "Signs", ["Drug", "Taken", "Stopped"], [
      ["Opioid", "**Small pupils**, drowsy to coma, slurred, high then flat, poor attention. Very severe overdose: pupils wide", "Wide pupils, gooseflesh, sweat, yawning, running eyes and nose, vomiting, diarrhoea, aches, fever, no sleep"],
      ["Cannabis", "**Red eyes**, hungry, dry mouth, fast pulse, slow time, anxious, clumsy", "Angry, restless, no sleep, bad dreams, no appetite, sad; pain, shaking, sweat, fever, headache"],
      ["Sleeping tablets", "Slurred, unsteady, eyes flicker, poor memory, coma", "Pulse over 100, sweat, tremor, vomiting, sees things, **seizure**"],
      ["Sniffed", "Dizzy, eyes flicker, unsteady, slow, weak, double vision, high, coma", "Nothing typical"],
      ["Tobacco", "Nothing typical", "Angry, anxious, restless, hungry, sad, no sleep"],
      ["Stimulants", "**Wide pupils**, pulse and pressure high or low, sweat, vomiting, chest pain, rhythm, confusion, seizure, coma", "Tired, sad, bad dreams, sleeps much or little, hungry"]]],
    ["do", "Care", ["Vital signs, examine. Unstable: treat as poisoning.", "Stable: wait and watch. Most can stay at home.", "Treat the complaints (table).", "Ready to stop? Family, short talk, work and home.", "See after 1 to 2 weeks, then for **1 to 2 years**."]],
    ["dose", "For the complaints", [["Amitriptyline", [["For", "Sleep, mood"], ["Dose", "25 to 100 mg at night, 1 to 2 weeks"]]], ["Ibuprofen", [["For", "Pain"], ["Dose", "400 mg, up to 3 times a day, 3 to 5 days"]]], ["Dicyclomine", [["For", "Cramps"], ["Dose", "10 mg, up to 3 times a day, 3 to 5 days"]]], ["Metoclopramide", [["For", "Vomiting"], ["Dose", "10 mg, up to 3 times a day, 3 to 5 days"]]], ["ORS", [["For", "Diarrhoea"]]]]],
    ["ref", "Refer", ["Another illness of mind or body", "Rehabilitation programme"]]],
  cmp: [
    ["Opioid dependence", "Only the complaints", "**Methadone or buprenorphine for a long time** saves lives", "Refer. After a pause, the old dose can kill: warn", "adds", ["mhgap23"]],
    ["Opioid overdose", "See poisoning", "**Naloxone**, breathe for the patient; give naloxone to families", "Repeat: the drug outlasts naloxone", "adds", ["mhgap23"]],
    ["Sleeping tablets", "Not separate", "**Never stop at once**: go down step by step over weeks", "Seizures", "adds", ["mhgap23"]]],
  rel: [["substance-use-adult", "Drug use"], ["opioid-use-disorder", "Opioid dependence"], ["opioid-overdose", "Opioid overdose"], ["volatile-substance-misuse", "Glue sniffing"]] },
{ id: "alcohol", pg: "206–210", pdf: 229, t: "Alcohol",
  one: ["Screen everybody. Dependent: planned withdrawal with **diazepam over 8 days + thiamine**. Seizure, confusion or seeing things: hospital."],
  b: [
    ["s", "Who is ill", ["**Harmful**: drinks on although health, family or money suffer", "**Dependent**: strong urge + tolerance + withdrawal"]],
    ["tb", "After the last drink", ["Hours", "What comes"], [["6 to 24", "Sweat, pulse over 100, tremor, fear, vomiting, no sleep"], ["12 to 24", "**Seizures**, one or several"], ["12 to 48", "Sees or hears things, mostly short"], ["**48 to 72**", "**Delirium tremens**: confused, now clear, now not; frightening small figures; restless; pressure, pulse, breathing up"]]],
    ["tb", "Diazepam by mouth", ["Days", "Dose"], [["1 and 2", "15 mg 3 times a day"], ["3 and 4", "10 mg 3 times a day"], ["5 and 6", "5 mg 3 times a day"], ["7 and 8", "5 mg at night"]]],
    ["dose", "More", [["Severe, delirium", [["Diazepam IV", "5 to 10 mg over 3 to 5 minutes, again after 30 minutes; most 40 mg a day"], ["or by mouth", "5 to 10 mg, at most 3 to 4 extra doses"], ["Watch", "Not too sleepy"]]], ["Thiamine", [["Dose", "100 mg IV at once, then 75 mg by mouth 2 to 3 times a day, up to 3 months"]]], ["No sleep", [["Amitriptyline", "25 to 100 mg at night, 1 to 2 weeks"]]]]],
    ["do", "Also", ["Every 6 to 8 hours: pressure, pulse, SpO₂, coma scale, orientation.", "Fluid, medicine for vomiting.", "Look from head to toe for injury; infection of lung, wound, urine; bleeding from the gut.", "Family stays day and night: falls, wandering.", "At home only with a good family; see every **3 to 4 days**."]],
    ["s", "Not to fall back", ["Write the drinking story, for and against", "Find triggers and train answers", "New hobbies, sport; Alcoholics Anonymous", "Visits for 1 to 2 years"]],
    ["red", "Never any alcohol", ["Pregnancy; dependence before; fear, depression, psychosis", "Heart, high pressure, diabetes", "Driving, machines, swimming, sport"]],
    ["ref", "Refer", ["Seizure, delirium, seeing things that stays", "Other illness; rehabilitation"]]],
  cmp: [
    ["Confused, eye movement, unsteady (Wernicke)", "100 mg once, then tablets", "High dose IV, commonly **500 mg 3 times a day** for some days; no agreed dose", "One of the three signs is enough. Give before or with glucose", "diff", ["wern23"]],
    ["Prevention", "100 mg IV once", "100 mg IV or IM for 3 to 5 days", "Tablets are taken up badly", "diff", ["wern23"]],
    ["Bad liver, old", "The same diazepam", "**Lorazepam**, smaller dose, by the signs", "Diazepam stays for days", "adds", ["mhgap23"]],
    ["Later", "Talks", "Also acamprosate, naltrexone, disulfiram", "Disulfiram is dangerous with any drink", "adds", ["mhgap23"]]],
  flag: ["The diazepam plan starts with **45 mg a day**. Too much for a small, old or yellow patient: lower, and look before each dose."],
  rel: [["alcohol-withdrawal", "Alcohol withdrawal"], ["alcohol-adult", "Alcohol"], ["wernicke-encephalopathy", "Wernicke"]] },
{ id: "anxiety", pg: "211–213", pdf: 234, t: "Anxiety and panic",
  one: ["Exclude thyroid, heart, drugs, alcohol. Explain, breathing and relaxation, **fluoxetine**. Diazepam only 2 to 3 days."],
  b: [
    ["tb", "Three kinds", ["Name", "Sign"], [["Social", "Fear of being judged; avoids people"], ["**Panic**", "Sudden fear, top within minutes, comes back; fear of the next"], ["General", "Worry nearly every day for **6 months**"]]],
    ["s", "Signs", ["Restless, dry mouth, heart pounding, choking, cold tingling hands, vomiting, tired, dizzy, bad sleep, cannot think"]],
    ["dose", "Medicine", [["Amitriptyline", [["Dose", "12.5 to 100 mg at night; 25 mg more each week"], ["When", "Bad sleep, over 1 month, life disturbed"]]], ["or Fluoxetine", [["Dose", "20 mg in the morning after food"]]], ["Diazepam", [["Dose", "5 mg when needed, **2 to 3 days** only"], ["When", "Very strong fear"]]], ["How long", [["", "As long as the illness lasted, at least 6 months"]]]]],
    ["s", "Without medicine", ["Psychological first aid, teaching, relaxation"]],
    ["s", "Visits", ["After 2 to 4 weeks, raise the dose, again 2 to 4 weeks, then each month for 6 months"]],
    ["ref", "Refer", ["Severe and not better; not better after the second visit"]]],
  cmp: [["Diazepam", "2 to 3 days", "WHO: **not as treatment** of general anxiety or panic", "Dependence within weeks", "diff", ["whoanx"]], ["First choice", "Tablets first", "Talking treatment (cognitive behavioural) or SSRI", "Fluoxetine before amitriptyline", "diff", ["whoanx"]]],
  rel: [["anxiety-adult", "Anxiety"]] },
{ id: "depression", pg: "213–216", pdf: 236, t: "Depression",
  one: ["Sad or no joy for **2 weeks or more**. PHQ-9, **ask about suicide, ask about mania before**. Fluoxetine and talks for at least 6 months."],
  b: [
    ["s", "Signs", ["Sad, empty, irritable; no interest, no strength, aches", "Appetite, weight, sleep: more or less", "Cannot think, alone, no self-worth, **guilt, no hope, thoughts of death**"]],
    ["dose", "Medicine", [["Amitriptyline", [["Dose", "12.5 to 100 mg at night; 25 mg more each week"], ["When", "Bad sleep"]]], ["or Fluoxetine", [["Dose", "20 to 40 mg in the morning after food; 20 mg more after 2 weeks"], ["When", "Students; sleeps or eats too much"]]], ["How long", [["", "As long as the illness lasted, at least 6 months"]]]]],
    ["red", "Mania before (bipolar)", ["**Never an antidepressant alone**: together with an antipsychotic"]],
    ["s", "Also", ["First aid, teaching, relaxation. Visits after 2 to 4 weeks, then each month for 6 months"]],
    ["ref", "Refer", ["Suicide, psychosis, does not move or speak", "**Pregnant or after birth**; 18 years or younger", "Alcohol or drugs; not better after raising the dose"]]],
  cmp: [
    ["Which tablet", "Either", "WHO: SSRI or amitriptyline; talking treatment first or together", "**Amitriptyline kills in overdose.** Thoughts of suicide: fluoxetine, few tablets, family keeps them", "adds", ["mhgap23"]],
    ["First weeks", "Not mentioned", "Restless and more thoughts of suicide possible, first of all under 25 years", "Call or see after 1 week", "adds", ["mhgap23"]],
    ["How long", "At least 6 months", "At least 6 months **after recovery**", "Then down slowly", "same", ["mhgap23"]]],
  rel: [["depression-adult", "Depression"], ["antidepressant-discontinuation", "Stopping antidepressants"]] },
{ id: "mania", pg: "216–217", pdf: 239, t: "Mania and bipolar disorder",
  one: ["**Little sleep and not tired, talks fast, great ideas, spends.** Stop antidepressants. Risperidone. Refer the first episode."],
  b: [
    ["s", "Signs", ["Feels great and important; talks much, ideas jump, cannot stay on one thing", "Very active; risky money, sex"]],
    ["dose", "Medicine", [["Risperidone", [["Start", "2 to 6 mg a day in 3 doses"], ["Raise", "2 mg every 3 days, most 12 mg a day"], ["Then", "Lowest dose that works"]]], ["Chlorpromazine", [["Dose", "100 to 300 mg at night, 2 to 4 weeks (no sleep)"]]], ["Refuses, violent", [["Haloperidol IM", "5 to 10 mg"], ["or Chlorpromazine IM", "100 mg"]]], ["Diazepam", [["Dose", "5 to 10 mg, 2 to 3 days"]]]]],
    ["tb", "How long", ["Episode", "At least"], [["First", "1 year"], ["2 to 3", "5 years"], ["More than 3", "For life"]]],
    ["red", "Do not", ["**No amitriptyline or fluoxetine for sleep in mania or bipolar disorder**"]],
    ["s", "Stopped the tablets", ["Ask why. Start the old medicine again, slowly up to the old dose"]],
    ["ref", "Refer", ["First episode; danger for self or others"]]],
  cmp: [
    ["Medicine to stay well", "Not mentioned", "**Lithium**, valproate, or an antipsychotic", "Specialist. Lithium needs blood tests", "adds", ["mhgap23"]],
    ["Women who can become pregnant", "Not mentioned", "**No valproate**: harm to the child", "", "adds", ["mhgap23"]]],
  rel: [["bipolar-adult", "Bipolar disorder"]] },
{ id: "psychosis", pg: "221–224", pdf: 244, t: "Psychosis and schizophrenia",
  one: ["Voices, false beliefs, muddled. **First exclude the body, drugs, childbirth.** Risperidone, small first dose. Refer the first episode."],
  b: [
    ["tb", "Kinds", ["Short (under 1 month)", "Schizophrenia"], [["Alone, or from drugs or withdrawal, **steroids, TB medicines**, Parkinson, lupus, birth, infection of the brain", "Signs over 1 month, life disturbed over **6 months**, begins from the teens to the late 20s"]]],
    ["s", "Signs", ["**False beliefs** that nobody can change", "**Voices**, sights, touch, smell, taste that are not there", "Muddled speech and acts; flat face, no drive; restless or slow; violent"]],
    ["dose", "Medicine", [["Risperidone", [["Start", "2 to 6 mg a day in 3 doses"], ["Raise", "2 mg every 3 days, most 12 mg"]]], ["Chlorpromazine", [["Dose", "100 to 300 mg at night (no sleep)"]]], ["Refuses, violent", [["Haloperidol IM", "5 to 10 mg"], ["or Chlorpromazine IM", "100 mg"]]], ["Diazepam", [["Dose", "5 to 10 mg, 2 to 3 days"]]]]],
    ["tb", "How long", ["Episode", "At least"], [["First", "1 year"], ["2 to 3", "5 years"], ["More, or schizophrenia", "For life"]]],
    ["s", "Visits", ["After 1 week, raise the dose, again 1 week; at least a year without signs"]],
    ["ref", "Refer", ["First episode, danger, other illness, not better"]]],
  cmp: [
    ["Risperidone dose", "Up to 12 mg, 3 times a day", "Label: start 2 mg, aim **4 to 8 mg**, once or twice a day", "First episode: 1 to 2 mg, often 2 to 4 mg is enough. Stiffness = too much", "diff", ["risplab"]],
    ["Watch", "Not mentioned", "**Weight, waist, glucose, fats, pressure**, movements", "Before, after 3 months, each year", "adds", ["mhgap23"]],
    ["Not better after two medicines", "Refer", "Clozapine, with blood counts", "Specialist", "adds", ["mhgap23"]]],
  flag: ["The printed haloperidol lines are doubled (10 mg, then 5 to 10 mg).", "The flowchart ends in “schizophrenia” without asking about drugs or illness of the body, although the text does."],
  rel: [["psychosis-adult", "Psychosis"], ["schizophrenia", "Schizophrenia"], ["antipsychotic-adverse-effects", "Harm of antipsychotics"]] },
{ id: "body", pg: "217–219", pdf: 240, t: "Body complaints from the mind",
  one: ["**The complaint is real.** Examine once, well; explain; fixed visits; no endless tests."],
  b: [
    ["s", "What it is", ["Great worry about body complaints, with or without an illness. “We found nothing” alone is not the diagnosis"]],
    ["s", "Complaints", ["Head, chest, belly, back, everywhere; breath, swallowing, vomiting, loose stool, rash, urine often, burning of the body"]],
    ["dose", "Medicine", [["Amitriptyline", [["Dose", "12.5 to 100 mg at night; 25 mg more each week"]]], ["or Fluoxetine", [["Dose", "20 mg in the morning; 40 mg after 2 weeks"]]]]],
    ["s", "Also", ["Reassure after a careful examination; relaxation; recovery is slow", "Visit after 4 weeks, raise, again 4 weeks. Refer if not better"]]],
  cmp: [["Tablets", "For all", "WHO: **no antidepressant** when there is no depression or anxiety", "First explain and treat stress", "diff", ["mhgap23"]]],
  rel: [["somatic-symptom-adult", "Body complaints"], ["health-anxiety", "Fear of illness"]] },
{ id: "stress", pg: "219–221", pdf: 242, t: "After shock, loss and stress",
  one: ["Listen, safety, family, sleep. **Do not force them to tell the story.** Longer than a month with flashbacks: PTSD, refer."],
  b: [
    ["s", "After what", ["Attack, rape, disaster, accident, severe illness", "Divorce, loss of work or money, exams, death in the family"]],
    ["s", "Signs", ["Fear, sad, irritable, headache, bad sleep, **jumps at noises**, cannot work or be with people"]],
    ["dose", "Medicine", [["Diazepam", [["Dose", "5 mg, a few days, only when very upset"]]], ["Amitriptyline", [["Dose", "12.5 to 50 mg at night, 2 to 4 weeks"], ["When", "Signs for a week or more"]]]]],
    ["s", "Also", ["First aid, teaching, relaxation, people who help, offices that help; visits every 1 to 2 weeks"]],
    ["ref", "Refer", ["Cannot live normally, suicide, psychosis, other illness"]]],
  cmp: [["Diazepam", "A few days", "WHO: **do not offer** in the first month for stress signs", "It may slow recovery", "diff", ["whostress"]], ["PTSD", "Not separate", "Talking treatment about the trauma, or EMDR", "Refer", "adds", ["whostress"]]],
  rel: [["ptsd-adult", "PTSD"]] },
{ id: "suicide", pg: "224–225", pdf: 247, t: "Danger of suicide",
  one: ["**Ask directly: it does not plant the idea.** Do not leave the person alone. Remove poison and rope. 112. Refer."],
  b: [["s", "Danger", ["Thoughts, plan, gesture, attempt. **A worked-out plan is the worst sign**"]], ["do", "Do", ["Somebody stays, all the time.", "Call 112.", "Nearest place with a doctor or counsellor.", "ASQ questions."]]],
  cmp: [["Safety plan", "Mentioned, no text", "Written together: my warning signs, what helps, whom I call, safe home", "Contact within a week", "adds", ["asq"]]],
  rel: [["suicide-self-harm", "Suicide and self-harm"], ["pesticide-poisoning", "Pesticide"]] },
{ id: "violent", pg: "225–227", pdf: 248, t: "Violent or very restless patient",
  one: ["**Your safety, then sugar, oxygen, injury.** Talk first. Haloperidol + promethazine. **Alcohol: only diazepam, no haloperidol.**"],
  b: [
    ["do", "Do", ["Arm’s length away; others out of the room; get help.", "Talk, distract, offer a seat and a drink.", "Tablets first, then injection.", "Hold only with enough trained people, as short as possible.", "Weapon: close off, police.", "Tell doctor and administration; write a report. Refer."]],
    ["dose", "Medicine (adult)", [["Haloperidol IM", [["Dose", "10 mg, again after 1 hour, most 3 a day"]]], ["Promethazine IM", [["Dose", "25 to 50 mg, with haloperidol or alone"]]], ["or Chlorpromazine IM", [["Dose", "50 to 100 mg, every 6 hours"], ["Watch", "Pressure falls on standing"]]], ["Diazepam IV", [["Dose", "5 to 10 mg over 3 to 5 minutes, again after 30 minutes"]]], ["By mouth", [["Diazepam", "10 mg every 6 hours"], ["Risperidone", "2 mg every 8 hours"]]]]]],
  cmp: [
    ["First injection", "Haloperidol 10 mg", "NICE: **lorazepam**, or haloperidol **with** promethazine; no haloperidol without ECG or with heart disease", "Start with 5 mg; old people 0.5 to 1 mg", "diff", ["ng10"]],
    ["Afterwards", "Before and after diazepam", "Pulse, pressure, breathing, SpO₂, waking: every 15 minutes, then each hour", "**Never face down**", "adds", ["ng10"]]],
  flag: ["The steps for holding and for injection contradict each other: each one is named as the answer when the other fails."],
  rel: [["neuroleptic-malignant-syndrome", "Neuroleptic malignant syndrome"]] },
{ id: "special", pg: "225, 227–228", pdf: 248, t: "Catatonia, childbirth, cramps from medicines",
  one: ["Three that are often missed: **does not move or speak; ill in the head after birth; neck and eyes twisted after an injection.**"],
  b: [
    ["tb", "Compare", ["", "Catatonia", "Around birth", "Acute dystonia"], [
      ["Signs", "No reaction, does not eat or drink, holds strange postures, stiff, mute, does the opposite or obeys all", "Depression or psychosis in pregnancy or **up to a year after birth**", "**Cramps of neck, face, eyes, limbs, throat** soon after haloperidol, risperidone, metoclopramide, prochlorperazine or a higher dose"],
      ["Danger", "Dry, infection, kidney failure, injury", "Suicide, harm to the baby", "**Throat: hoarse, tight: airway!**"],
      ["Do", "Refer now", "Emergency: refer now, mother not alone with the baby", "Airway. **Promethazine 25 mg IM**, or diazepam 10 mg IV slowly; better in 10 to 30 minutes. Then trihexyphenidyl 2 mg 3 times a day, 1 week"]]]],
  cmp: [["Catatonia", "Refer", "**Lorazepam 1 to 2 mg** as test and treatment, then electric treatment; careful with antipsychotics", "Fluid, clots, bladder", "adds", ["bapcat"]], ["Fever and stiffness on an antipsychotic", "Not mentioned", "**Neuroleptic malignant syndrome**: stop it, cool, fluid, CK", "ICU", "adds", ["ng10"]]],
  rel: [["catatonia", "Catatonia"], ["postpartum-psychosis", "Psychosis after birth"], ["dystonia", "Dystonia"]] },
{ id: "delirium", pg: "228–230", pdf: 251, t: "Delirium",
  one: ["**Suddenly confused, changes by the hour, worse at night: an illness of the body.** Find the cause. Sugar, oxygen, infection, drugs, bladder."],
  b: [
    ["s", "Causes", ["Medicines: sleeping, seizure and Parkinson medicines, digoxin, opioids; **withdrawal**", "Kidney, liver, lung, heart failure; salts, dryness", "Sepsis, pneumonia, meningitis, encephalitis, tumour, head injury", "**Low sugar**, vitamins, epilepsy"]],
    ["s", "Signs", ["Not awake or not clear, does not know where; forgets the last hours", "Cries, irritable, suspicious, wanders or lies still; sees things; day and night exchanged"]],
    ["do", "Do", ["ABCDE, examine all, find and treat the cause.", "Safe room, dangerous things away, a relative beside.", "**Light on**, not a dark room.", "Fluid, food (tube if needed), clean, turn every 2 hours, catheter if needed.", "Fever and pain."]],
    ["dose", "Only if very violent", [["Haloperidol IM", [["Dose", "5 to 15 mg a day, in parts"]]], ["Alcohol", [["Give", "Diazepam and thiamine, not haloperidol"]]]]]],
  cmp: [["Haloperidol", "5 to 15 mg a day", "**0.5 to 1 mg** at first, as short as possible", "5 mg is far too much for old people", "diff", ["nicedel"]], ["Tying, catheter", "“If needed”", "Avoid: both make delirium worse", "Glasses, hearing aid, clock, family, sleep", "diff", ["nicedel"]]],
  rel: [["delirium-adult", "Delirium"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg10", title: "Mental health: STG 2024, chapter 10", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Alcohol, drugs, depression, psychosis, suicide, violence, delirium, and all screening tools, compared with WHO and NICE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["depression-adult", "alcohol-withdrawal", "psychosis-adult", "suicide-self-harm", "delirium-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suicide</h4><p>Ask, stay, remove the means, 112.</p></div>
<div><h4>Suddenly confused</h4><p>Body, not mind: sugar, oxygen, infection.</p></div>
<div><h4>Shaking after last drink</h4><p>Diazepam and thiamine.</p></div>
<div><h4>Small pupils, slow breath</h4><p>Naloxone.</p></div>
<div><h4>Sad for 2 weeks</h4><p>PHQ-9, mania before? Fluoxetine.</p></div>
<div><h4>Voices, false beliefs</h4><p>Exclude the body; risperidone.</p></div>
<div><h4>Violent</h4><p>Talk, haloperidol + promethazine; alcohol: diazepam.</p></div>
<div><h4>Ill after birth</h4><p>Emergency.</p></div>
</div>
${chart("Strange behaviour: what is it?", [e("Safe? Glucose, SpO₂, temperature, pulse, pressure, head injury"), a, d("Confused, not clear, changes by the hour?"), a, b([
 ["Confused", e("Delirium: find the cause"), a, d("Alcohol stopped in the last days?"), b([["Stopped", s("Diazepam, thiamine")], ["Not alcohol", s("Infection, salts, drugs, brain")]])],
 ["Clear", d("Voices or false beliefs?"), b([
   ["Yes", d("Which is true?"), b([["Birth in the last year", e("Refer today")], ["Drugs, steroid, TB medicine, brain or body ill", s("Treat that")], ["Too happy, no sleep, now or before", s("Mania: risperidone, refer")], ["Longer than 6 months", s("Schizophrenia: risperidone, refer")], ["Short, first time", s("Short psychosis: refer")]])],
   ["No", d("What stands out?"), b([["Sad, no joy", s("Depression")], ["Fear, worry", s("Anxiety")], ["After a shock", s("Stress")], ["Body complaints", s("Examine, explain")], ["Alcohol or drugs", s("AUDIT, CAGE-AID")]])]])]]), a, e("Everybody: ask about suicide")])}` },
top("start"), top("mse"),
top("screen", "", calc("audit", "Calculator: AUDIT") + calc("phq9", "Calculator: PHQ-9") + calc("gad7", "Calculator: GAD-7 (anxiety; not in the STG)")),
top("talk"),
top("drugs", "", drugs(["naloxone", "naloxone"], ["amitriptyline", "amitriptyline"], ["ibuprofen", "ibuprofen"], ["dicyclomine", "dicyclomine"], ["metoclopramide", "metoclopramide"]) + calc("cowscalc", "Calculator: opioid withdrawal (COWS)")),
top("alcohol", chart("Alcohol withdrawal", [e("Glucose, pulse, SpO₂, coma scale, head injury?"), a, e("Thiamine IV, before or with glucose"), a, d("Seizure, confused, seeing things, fever, very ill?"), a, b([
 ["One of these", e("Hospital. Diazepam IV 5 to 10 mg, repeat"), a, d("Eyes, gait or mind disturbed?"), b([["Yes: Wernicke", e("High dose thiamine IV")], ["No", s("Go on, look for infection and bleeding")]]), a, e("Not calm: ICU")],
 ["None", d("Good family, no seizure before?"), b([["Yes", s("Home: 8-day diazepam, visit every 3 to 4 days")], ["No", s("Admit, the same plan")]])]]), a, ok("After it: talks, triggers, group, visits 1 to 2 years")]), drugs(["diazepam", "diazepam"], ["lorazepam", "lorazepam"], ["thiamine", "thiamine"], ["disulfiram", "disulfiram"]) + calc("ciwacalc", "Calculator: alcohol withdrawal (CIWA-Ar)")),
top("anxiety", "", drugs(["fluoxetine", "fluoxetine"], ["amitriptyline", "amitriptyline"], ["diazepam", "diazepam"])),
top("depression", chart("Sad or no joy for 2 weeks", [e("Suicide? Plan? Then do not leave alone, refer"), a, d("Ever a time with little sleep, too much energy, too happy?"), a, b([["Yes", e("Bipolar: no antidepressant alone, refer")], ["No", d("Body: thyroid, blood, TB, alcohol, medicines?"), b([["Found", s("Treat it too")], ["Nothing", s("PHQ-9")]])]]), a, d("PHQ-9"), a, b([["Under 10", s("Talks, activity, see in 2 weeks")], ["10 to 19", s("Talks and fluoxetine 20 mg")], ["20 or more", e("Fluoxetine, safety plan, refer")]]), a, d("Better after 4 weeks?"), a, b([["Better", ok("Go on at least 6 months after recovery")], ["Not better", s("Tablets taken? Raise; then refer")]])]), drugs(["fluoxetine", "fluoxetine"], ["amitriptyline", "amitriptyline"])),
top("mania", "", drugs(["risperidone", "risperidone"], ["chlorpromazine", "chlorpromazine"], ["haloperidol", "haloperidol"], ["valproate", "valproate"])),
top("psychosis", "", drugs(["risperidone", "risperidone"], ["olanzapine", "olanzapine"], ["haloperidol", "haloperidol"])),
top("body"), top("stress"),
top("suicide", "", calc("suicrisk", "Tool: danger of suicide (help for your judgement, never a proof of safety)")),
top("violent", chart("Violent patient", [e("Distance, help, others out. Weapon: police"), a, s("Calm voice, seat, water, what do you want?"), a, d("Calmer?"), a, b([["Calmer", ok("Tablet, talk, find the cause")], ["Not calmer", d("Alcohol or sleeping tablets?"), b([["Yes", e("Diazepam IV slowly. No haloperidol")], ["No or unknown", e("Haloperidol 5 to 10 mg + promethazine 25 to 50 mg IM; heart disease: a benzodiazepine")]])]]), a, e("Every 15 minutes: breathing, SpO₂, pulse, pressure. On the side"), a, s("Glucose, head, infection, drugs. Report, refer")]), drugs(["haloperidol", "haloperidol"], ["promethazine", "promethazine"], ["diazepam", "diazepam"], ["lorazepam", "lorazepam"], ["chlorpromazine", "chlorpromazine"])),
top("special", "", drugs(["promethazine", "promethazine"], ["trihexyphenidyl", "trihexyphenidyl"], ["lorazepam", "lorazepam"]) + calc("epds", "Calculator: Edinburgh scale for depression after birth (not in the STG)")),
top("delirium"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The international guidelines were read as summaries; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Delirium or dementia?", "Delirium: hours to days, changes, not clear. Dementia: months to years, clear.")}
${qa("Student", "Delusion or hallucination?", "Delusion: a false belief. Hallucination: sensing what is not there.")}
${qa("Student", "Mood or affect?", "Mood is what the person feels. Affect is what you see.")}
${qa("Student", "When does delirium tremens come?", "Mostly 48 to 72 hours after the last drink.")}
${qa("Student", "The three marks of alcohol dependence in the STG?", "Urge, tolerance, withdrawal.")}
${qa("Intern", "Does asking about suicide make it worse?", "No. It often relieves.")}
${qa("Intern", "Man in withdrawal is violent. Haloperidol?", "No. It lowers the seizure limit. Diazepam and thiamine.")}
${qa("Intern", "Neck twisted, eyes up, an hour after metoclopramide?", "Acute dystonia. Promethazine 25 mg IM. Check the airway.")}
${qa("Intern", "Bipolar patient cannot sleep. Amitriptyline 25 mg?", "No, it can start mania.")}
${qa("Intern", "Patient begs you to keep the suicide plan secret?", "You cannot. Say it kindly, then tell the family and the doctor.")}
${qa("Doctor", "Depression, thinks of death. Amitriptyline for 2 months?", "No. An overdose can stop the heart. Fluoxetine, a few tablets, family keeps them, visit in a week.")}
${qa("Doctor", "Risperidone 8 mg, stiff, shaking, still hears voices?", "Lower it. Tablets taken? Drugs? Another medicine; after two, clozapine.")}
${qa("Doctor", "On haloperidol: 40 °C, stiff as wood, confused?", "Neuroleptic malignant syndrome. Stop, cool, fluid, CK, ICU.")}
${qa("Doctor", "AUDIT 9: which zone?", "STG: risky (4 to 9). WHO: also risky (8 to 15). At 5 they differ: STG risky, WHO low.")}
${qa("Case", "Man of 45, ara every day, operated 2 days ago, now sees insects, 38 °C, pulse 130.", O(["Delirium tremens, but look for infection.", "Glucose, SpO₂, salts, wound, chest.", "Thiamine IV first.", "Diazepam 5 to 10 mg IV, repeat, watch breathing.", "Light, relative, fluid.", "Not calm: ICU."]))}
${qa("Case", "Mother of 24, 10 days after birth, does not sleep, says the baby is a demon.", O(["Psychosis after birth: emergency.", "Never alone with the baby.", "Fever? Seizure? Pressure? Exclude infection and eclampsia.", "Refer today with the family; antipsychotic after talking to the psychiatrist.", "Good outlook with treatment; high risk in the next pregnancy."]))}
${qa("Case", "Girl of 17, 20 paracetamol tablets 5 hours ago, feels fine, wants to go home.", O(["Hospital now. Feeling fine means nothing.", "Paracetamol level or treat by dose: acetylcysteine.", "Talk alone, without blame. ASQ.", "Somebody stays with her.", "Safety plan, tablets and poison away, visit within a week.", "Under 18: refer."]))}
${qa("Case", "Student of 20, 3 weeks: neighbours send messages through the TV, does not wash.", O(["Drugs? Fever? Head? Thyroid, HIV, syphilis.", "Suicide or violence?", "First episode: refer.", "Risperidone 1 to 2 mg at first.", "Teach the family; at least 1 year.", "Weight, glucose, fats now."]))}` },
refs("stg10", ["mhgap23", "whoaudit", "asq", "wern23", "whoanx", "whostress", "risplab", "ng10", "bapcat", "nicedel"])
]});
})();
