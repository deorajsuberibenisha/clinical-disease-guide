/* Clinical Quest cases, set 426 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — mental health 2
   (batch 4, set 6). Diazepam for months for anxiety, eating disorders reassured by 'normal bloods' and refed too fast,
   sleeping tablets instead of CBT-I, domestic violence asked about with the husband in the room, and cannabis
   hyperemesis scanned repeatedly. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); sertraline's absence from the NEML and the STG's tricyclic-first option are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Anxiety ===================== */
  add({
    id: "hod-anxiety-gad7-fluoxetine-no-long-benzo-cardiac-first", chapter: "anxiety-adult", chapterTitle: "Anxiety and panic — adults",
    title: "Three years of diazepam", teaser: "Your psychiatry and medical OPDs prescribe diazepam for weeks to months for 'tension'. A woman has taken 10 mg daily for 3 years; a 52-year-old smoker's 'panic' on climbing stairs was angina; a suicidal patient received 100 mg amitriptyline tablets for a month; and patients doing well on fluoxetine stop at 4 weeks and relapse.", specialty: "Psychiatry / Leadership", hue: 290, level: 3, diff: 5, band: 7,
    badge: "Diazepam Days Not Months", diagnosis: "Anxiety care failures",
    patient: "An outpatient anxiety service", setting: "Regional referral hospital",
    vitals: { "Long-term diazepam": "many", "Angina called panic": "1", "Large TCA supply to suicidal patient": "1", "Stopped SSRI at 4 weeks": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Dependence, missed cardiac disease and overdose risk accumulate." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Benzodiazepine dependence", stages: [7] }
    ],
    pitfalls: [
      { id: "diag", t: "Missing physical causes or alcohol." },
      { id: "drug", t: "Long benzodiazepines, unsafe TCAs or short SSRI courses." }
    ],
    intro: "<p><b>Diazepam for months</b>, angina called panic, and amitriptyline to a suicidal patient.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The angina", a: "<b>52, smoker, 'panic' with chest pain on stairs.</b>", k: "key", min: 1, why: "Not panic until cardiac disease excluded — ECG, troponin.", sec: "scenarios" },
        { t: "The overdose risk", a: "<b>Suicidal patient given a month of amitriptyline.</b>", k: "key", min: 1, why: "Fatal in overdose — small supplies, prefer fluoxetine.", sec: "pearls" }
      ] },
      { type: "exam", q: "Prescribing check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Benzodiazepines", a: "<b>Diazepam for weeks to years.</b>", k: "key", min: 1, why: "2–3 days at most; dependence and worse outcomes.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Fluoxetine 20 mg listed; sertraline not.</b>", k: "key", why: "Fluoxetine is the listed SSRI.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "Farmer with headaches and constant worry for a year.", sec: "glance",
        teach: "GAD-2 then GAD-7: 10 or more suggests clinically important anxiety. GAD: excessive worry most days for 6+ months; panic: unexpected attacks peaking in minutes. Ask about alcohol every time. Minimum tests, clear explanation.",
        options: [
          { t: "GAD-2 then GAD-7 (10 or more suggests a disorder), ask about alcohol, and limit tests to the minimum", ok: true, why: "Names the problem; endless tests feed fear.", ref: "NICE CG113" },
          { t: "Order every test to reassure", ok: false, harm: 10, pit: "diag", why: "Each new test feeds the fear." },
          { t: "GAD-7 of 100 needed", ok: false, harm: 15, pit: "diag", why: "Tenfold the cut-off of 10; maximum is 21." },
          { t: "Skip alcohol questions", ok: false, harm: 10, pit: "diag", why: "Withdrawal mimics anxiety." }
        ] },
      { type: "choose", tag: "Chest pain", q: "Smoker, 52, 'panic' with chest pain on exertion.", sec: "scenarios",
        teach: "Not panic until cardiac disease is excluded — ECG, troponin pathway.",
        options: [
          { t: "Exclude cardiac disease first with ECG and the troponin pathway", ok: true, why: "Exertional pain suggests angina.", ref: "anxiety-adult chapter" },
          { t: "Diazepam for panic", ok: false, harm: 20, pit: "diag", why: "Diazepam misses the angina." },
          { t: "Fluoxetine and review in a month", ok: false, harm: 20, pit: "diag", why: "Cardiac risk unaddressed." },
          { t: "Reassure — he's anxious", ok: false, harm: 20, pit: "diag", why: "Reassurance misses cardiac disease." }
        ] },
      { type: "choose", tag: "Treat", q: "GAD with impaired function.", sec: "glance",
        teach: "Stepped: education → guided self-help → CBT/applied relaxation or SSRI. Bhutan: fluoxetine 20 mg each morning (sertraline not on NEML — flag) or amitriptyline at night (overdose risk). Students starting fluoxetine: review at 1 week and weekly for a month.",
        options: [
          { t: "Education and relaxation, plus fluoxetine 20 mg each morning, reviewed within 2–4 weeks (weekly for young people)", ok: true, why: "Safe, listed SSRI with psychological care.", ref: "NICE CG113; STG §10.2.3" },
          { t: "Fluoxetine 200 mg each morning", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 20 mg dose." },
          { t: "Antipsychotic for anxiety", ok: false, harm: 15, pit: "drug", why: "Not for anxiety in primary care." },
          { t: "Amitriptyline first in a suicidal patient", ok: false, harm: 20, pit: "drug", why: "Tricyclics are fatal in overdose." }
        ] },
      { type: "choose", tag: "Duration", multi: true, q: "Prescribing standards — select all.", sec: "pearls",
        teach: "Continue 6–12 months after recovery, then taper (STG: at least as long as illness or 6 months). Diazepam 5 mg for 2–3 days only for severe restlessness. Small TCA supplies.",
        options: [
          { t: "Continue fluoxetine 6–12 months after recovery, then taper", ok: true, why: "Stopping at 4 weeks causes relapse.", ref: "NICE CG113" },
          { t: "Diazepam only 2–3 days for severe restlessness", ok: true, why: "A short course avoids dependence.", ref: "STG §10.2.3" },
          { t: "Small supplies of amitriptyline when there is any risk", ok: true, why: "Tricyclics are fatal in overdose.", ref: "anxiety-adult chapter" },
          { t: "Diazepam as maintenance treatment", ok: false, harm: 20, pit: "drug", why: "Dependence; worse outcomes." }
        ] },
      { type: "choose", tag: "Dependence", q: "Diazepam 10 mg daily for 3 years.", sec: "scenarios",
        teach: "Do not stop abruptly; plan a slow taper with support.",
        options: [
          { t: "Plan a slow, supported taper — never stop abruptly", ok: true, why: "Abrupt stopping risks withdrawal and seizures.", ref: "anxiety-adult chapter" },
          { t: "Stop today", ok: false, harm: 25, pit: "drug", why: "Abrupt stopping risks withdrawal seizures." },
          { t: "Increase to 20 mg", ok: false, harm: 15, pit: "drug", why: "A higher dose deepens dependence." },
          { t: "Switch to clonazepam long-term", ok: false, harm: 15, pit: "drug", why: "Clonazepam has the same dependence problem." }
        ] }
    ],
    debrief: `<ul><li>GAD-2/GAD-7 (≥10); ask alcohol; exertional 'panic' → <b>exclude cardiac first</b>.</li>
      <li>Stepped care; <b>fluoxetine 20 mg</b> (sertraline not on NEML — flagged); continue 6–12 months after recovery.</li>
      <li><b>Diazepam 2–3 days only</b>; small TCA supplies; slow taper for long-term users.</li></ul>`
  });

  /* ===================== 2. Eating disorders ===================== */
  add({
    id: "hod-eating-disorder-hr-qtc-refeeding-phosphate-not-bmi", chapter: "eating-disorders", chapterTitle: "Eating Disorders — Anorexia, Bulimia, Binge Eating",
    title: "'Her bloods are normal'", teaser: "A 17-year-old with weight loss and stopped periods was sent home because her blood tests were normal; her heart rate was 38. Another patient was refed rapidly on the medical ward and became confused and oedematous on day 3. A young woman's potassium of 2.6 was put down to 'gastritis', and a diabetic teenager's rising HbA1c was never explored.", specialty: "Psychiatry / Medicine / Leadership", hue: 310, level: 3, diff: 5, band: 7,
    badge: "Heart Rate Before BMI", diagnosis: "Eating disorder care failures",
    patient: "Medical and psychiatry services", setting: "JDWNRH",
    vitals: { "Sent home with HR 38": "1", "Refeeding syndrome": "1", "Low K called gastritis": "1", "Insulin restriction missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Bradycardia, low electrolytes and refeeding can kill." },
    objectives: [
      { t: "Suspect and assess risk", stages: [3, 4] },
      { t: "Refeed safely", stages: [5] },
      { t: "Treatment and special groups", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "risk", t: "Reassurance by bloods or BMI alone." },
      { id: "feed", t: "Unsafe refeeding or wrong treatment." }
    ],
    intro: "<p><b>'Normal bloods'</b> with a heart rate of 38, and refeeding syndrome on the ward.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The teenager", a: "<b>Weight loss, amenorrhoea; HR 38; 'bloods normal'.</b>", k: "key", min: 1, why: "Tests may stay normal until late — judge by HR, BP, rate of loss, ECG.", sec: "pearls" },
        { t: "The refeeding", a: "<b>Rapid high-calorie feeds; day 3 confusion, oedema, phosphate 0.4.</b>", k: "key", min: 1, why: "Refeeding syndrome — slow feeds, replace phosphate/K/Mg.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Case review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Low potassium", a: "<b>K 2.6 called gastritis; no question about vomiting.</b>", k: "key", min: 1, why: "Ask about vomiting and laxatives; ECG; replace K.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Services", tier: 1, tat: 60, a: "<b>No STG chapter; limited specialist services; medical ward for stabilisation.</b>", k: "key", why: "Refer to the national psychiatry service.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "A teenager's family describes 'weakness' and 'gastric'.", sec: "glance",
        teach: "Suspect: weight loss, amenorrhoea, worried family, vomiting, low potassium, dental erosion, unexplained hypoglycaemia. Families may describe only 'weakness' or 'gastric' — ask about eating, vomiting and weight worries directly. Never rely on BMI or a screening tool alone.",
        options: [
          { t: "Ask directly about eating, vomiting and weight worries, and check heart rate, BP and ECG", ok: true, why: "Families describe vague symptoms; risk is physical.", ref: "NICE NG69" },
          { t: "Treat the 'gastric' with a PPI", ok: false, harm: 15, pit: "risk", why: "Misses the eating disorder." },
          { t: "Rely on a screening tool alone", ok: false, harm: 10, pit: "risk", why: "Never rely on a screening tool alone." },
          { t: "Reassure if BMI is normal", ok: false, harm: 15, pit: "risk", why: "Bulimia occurs at normal weight." }
        ] },
      { type: "choose", tag: "Danger", multi: true, q: "Danger signs — select all.", sec: "glance",
        teach: "HR under 40, long QT, fainting, low K or phosphate, loss over 1 kg/week, weight under ~75% expected. NICE: no absolute BMI threshold — use the whole risk picture (MEED).",
        options: [
          { t: "Heart rate under 40 or a long QT", ok: true, why: "Risk of arrhythmia and death.", ref: "NICE NG69; Merck" },
          { t: "Low potassium or phosphate, or fainting", ok: true, why: "These signal cardiac danger.", ref: "eating-disorders chapter" },
          { t: "Weight loss over 1 kg a week or under about 75% of expected", ok: true, why: "Rapid weight loss is dangerous.", ref: "eating-disorders chapter" },
          { t: "A single BMI threshold decides admission", ok: false, harm: 15, pit: "risk", why: "Misses rapid loss and arrhythmia." }
        ] },
      { type: "choose", tag: "Refeed", q: "Admitted 40 kg patient with anorexia.", sec: "pearls",
        teach: "Start 30–40 kcal/kg/day (1,200–1,600 kcal for 40 kg), check phosphate; thiamine before refeeding; replace K, phosphate, Mg; cardiac monitoring. Refeeding syndrome on day 3: slow feeds, replace, monitor.",
        options: [
          { t: "Start about 1,200–1,600 kcal a day (30–40 kcal/kg) with thiamine, daily phosphate, potassium and magnesium, and cardiac monitoring", ok: true, why: "Prevents refeeding syndrome.", ref: "Merck; eating-disorders chapter" },
          { t: "Rapid high-calorie feeding without monitoring", ok: false, harm: 25, pit: "feed", why: "Rapid feeding causes refeeding syndrome." },
          { t: "12,000–16,000 kcal a day", ok: false, harm: 25, pit: "feed", why: "That is tenfold the starting energy." },
          { t: "Skip phosphate checks", ok: false, harm: 15, pit: "feed", why: "Phosphate falls in refeeding." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment approach.", sec: "glance",
        teach: "AN: restore weight with eating-disorder psychotherapy; family-based treatment for young people. BN/BED: CBT-ED / guided self-help. SSRI alone for bulimia less effective — psychotherapy first; fluoxetine may help with CBT. Olanzapine (specialist) may aid weight gain in AN; not sole treatment.",
        options: [
          { t: "Family-based treatment for young people with anorexia; CBT-ED for bulimia with fluoxetine as an add-on", ok: true, why: "Psychotherapy is first line.", ref: "NICE NG69" },
          { t: "Fluoxetine alone for bulimia", ok: false, harm: 10, pit: "feed", why: "Less effective than psychotherapy." },
          { t: "Olanzapine as the sole treatment", ok: false, harm: 10, pit: "feed", why: "Medicine is not the sole treatment." },
          { t: "Advise the family to stay out of it", ok: false, harm: 10, pit: "feed", why: "Family-based treatment helps young people." }
        ] },
      { type: "choose", tag: "Special", q: "Teen with type 1 diabetes, rising HbA1c, weight loss; another refuses admission with HR 36.", sec: "scenarios",
        teach: "Consider insulin restriction as an eating disorder. Refusing admission with HR 36: assess capacity, involve family, use mental health law if needed.",
        options: [
          { t: "Consider insulin restriction as an eating disorder; for the refusal, assess capacity, involve family and use mental health law if needed", ok: true, why: "Both are life-threatening.", ref: "NICE NG69" },
          { t: "Increase insulin and blame non-compliance", ok: false, harm: 15, pit: "risk", why: "Misses insulin restriction." },
          { t: "Let her go home with HR 36", ok: false, harm: 25, pit: "risk", why: "HR 36 carries a risk of arrest." },
          { t: "Force-feed without assessing capacity", ok: false, harm: 15, pit: "risk", why: "Assess capacity and use the law." }
        ] }
    ],
    debrief: `<ul><li>Ask directly; families say 'weakness' or 'gastric'.</li>
      <li>Danger: <b>HR &lt;40, long QT, low K/phosphate, fainting, &gt;1 kg/week loss</b>; no BMI-only or bloods-only reassurance.</li>
      <li>Refeed <b>30–40 kcal/kg/day</b> with thiamine and phosphate monitoring.</li>
      <li>Family-based treatment / CBT-ED first; think insulin restriction in diabetes; capacity and law for refusals.</li></ul>`
  });

  /* ===================== 3. Insomnia ===================== */
  add({
    id: "hod-insomnia-cbti-stimulus-sleep-restriction-no-long-benzo", chapter: "insomnia-adult", chapterTitle: "Insomnia — Adults",
    title: "A leaflet and lorazepam", teaser: "Patients with poor sleep in your OPD get a sleep-hygiene leaflet and lorazepam or promethazine. An elderly woman on nightly diazepam fell and broke her hip; a loud snorer given diazepam became drowsier by day; and a man with insomnia and suicidal thoughts got sleeping tablets without a mental health assessment.", specialty: "Psychiatry / Primary care / Leadership", hue: 240, level: 3, diff: 5, band: 7,
    badge: "CBT-I Before Pills", diagnosis: "Insomnia care failures",
    patient: "A medical OPD", setting: "Regional referral hospital",
    vitals: { "Hypnotic prescribing": "routine", "Fall on diazepam": "1 hip fracture", "Sedative for snorer": "1", "Suicidality missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Long-term hypnotics cause falls and dependence." },
    objectives: [
      { t: "Define and find causes", stages: [3, 4] },
      { t: "Treat with CBT-I", stages: [5, 6] },
      { t: "Drugs and dependence", stages: [7] }
    ],
    pitfalls: [
      { id: "cause", t: "Missing OSA, depression or substances." },
      { id: "drug", t: "Hypnotics or leaflets instead of CBT-I." }
    ],
    intro: "<p><b>Leaflets and lorazepam</b> — and a hip fracture.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The fall", a: "<b>Elderly woman, nightly diazepam; fell; hip fracture.</b>", k: "key", min: 1, why: "Long-term benzodiazepines cause falls and dependence.", sec: "pearls" },
        { t: "The snorer", a: "<b>Loud snoring + insomnia + sleepiness; given diazepam.</b>", k: "key", min: 1, why: "Suspect OSA — no sedatives.", sec: "scenarios" }
      ] },
      { type: "exam", q: "OPD check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Treatment", a: "<b>Sleep-hygiene leaflet only, then hypnotics.</b>", k: "key", min: 1, why: "Sleep hygiene alone is ineffective; CBT-I is first line.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>No Z-drugs or low-dose doxepin; benzodiazepines, promethazine, mirtazapine, amitriptyline listed.</b>", k: "key", why: "All listed options carry risks.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "Chronic insomnia means?", sec: "glance",
        teach: "Difficulty starting or maintaining sleep (or early waking) on ≥3 nights/week for ≥3 months with daytime impairment despite opportunity. Look for causes: depression, anxiety, pain, alcohol/caffeine/doma, drugs, OSA, restless legs, shift work.",
        options: [
          { t: "Poor sleep 3 or more nights a week for 3 months with daytime impairment — then look for depression, pain, alcohol, doma, OSA and shift work", ok: true, why: "Defines it and finds treatable causes.", ref: "DSM-5; insomnia-adult chapter" },
          { t: "Any single bad night", ok: false, harm: 5, pit: "cause", why: "Chronic insomnia needs duration." },
          { t: "Skip asking about alcohol and doma", ok: false, harm: 10, pit: "cause", why: "Substances disturb sleep." },
          { t: "30 nights a week for 3 months", ok: false, harm: 5, pit: "cause", why: "Tenfold the 3-night threshold; impossible." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Before treating — select all.", sec: "scenarios",
        teach: "Loud snoring + sleepiness: suspect OSA — no sedatives, refer. Insomnia with suicidal thoughts: urgent mental health assessment.",
        options: [
          { t: "Ask about snoring and apnoeas", ok: true, why: "Sedatives worsen sleep apnoea.", ref: "insomnia-adult chapter" },
          { t: "Screen for depression and suicidal thoughts", ok: true, why: "Needs urgent mental health assessment.", ref: "insomnia-adult chapter" },
          { t: "Ask about night-shift work and caffeine", ok: true, why: "These are common treatable causes.", ref: "insomnia-adult chapter" },
          { t: "Sedate snorers to help sleep", ok: false, harm: 20, pit: "cause", why: "Sedatives make OSA breathing worse." }
        ] },
      { type: "choose", tag: "CBT-I", q: "First-line treatment with few therapists.", sec: "glance",
        teach: "Multicomponent CBT-I (strong); stimulus control, sleep restriction, relaxation (conditional). Sleep hygiene alone not recommended. Brief CBT-I by doctor/nurse.",
        options: [
          { t: "Brief CBT-I by a trained doctor or nurse — stimulus control, sleep restriction and relaxation", ok: true, why: "CBT-I is first line, not pills.", ref: "AASM" },
          { t: "Sleep-hygiene leaflet alone", ok: false, harm: 10, pit: "drug", why: "Sleep hygiene is ineffective alone." },
          { t: "Lorazepam nightly", ok: false, harm: 15, pit: "drug", why: "Causes dependence and falls." },
          { t: "Melatonin for chronic insomnia", ok: false, harm: 5, pit: "drug", why: "AASM advises against melatonin." }
        ] },
      { type: "choose", tag: "Drugs", q: "If a drug is unavoidable.", sec: "glance",
        teach: "Only short-term, lowest dose; avoid trazodone, antihistamines, melatonin for chronic insomnia (AASM). Mirtazapine 15 mg if depression coexists; amitriptyline if pain/depression.",
        options: [
          { t: "Short course at the lowest dose, or mirtazapine 15 mg if depression coexists, alongside CBT-I", ok: true, why: "Limits dependence and treats comorbidity.", ref: "AASM; insomnia-adult chapter" },
          { t: "Promethazine nightly long-term", ok: false, harm: 10, pit: "drug", why: "Antihistamines not advised." },
          { t: "Mirtazapine 150 mg", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 15 mg dose." },
          { t: "Diazepam indefinitely", ok: false, harm: 20, pit: "drug", why: "Causes dependence and falls." }
        ] },
      { type: "choose", tag: "Taper", q: "On diazepam nightly for years.", sec: "scenarios",
        teach: "Gradual taper with CBT-I; do not stop abruptly.",
        options: [
          { t: "Gradual taper supported by CBT-I", ok: true, why: "Avoids withdrawal and relapse.", ref: "insomnia-adult chapter" },
          { t: "Stop abruptly", ok: false, harm: 25, pit: "drug", why: "Abrupt stopping risks withdrawal seizures." },
          { t: "Continue — it works", ok: false, harm: 15, pit: "drug", why: "Long-term use causes falls and dependence." },
          { t: "Add a second benzodiazepine", ok: false, harm: 20, pit: "drug", why: "Compounds dependence and falls." }
        ] }
    ],
    debrief: `<ul><li>Chronic insomnia = ≥3 nights/week, ≥3 months, daytime impairment; find causes (OSA, depression, alcohol, doma, shift work).</li>
      <li><b>CBT-I first</b> (stimulus control, sleep restriction); leaflets alone don't work.</li>
      <li>Drugs short-term only; no sedatives in OSA; suicidal thoughts → urgent assessment.</li>
      <li>Taper long-term benzodiazepines gradually.</li></ul>`
  });

  /* ===================== 4. Intimate partner violence ===================== */
  add({
    id: "hod-ipv-ask-alone-lives-strangulation-danger-document", chapter: "intimate-partner-violence", chapterTitle: "Intimate partner violence (domestic violence)",
    title: "The husband stayed in the room", teaser: "A woman with bruised forearms told your ED she fell while her husband answered for her; a week later she came back hoarse after being strangled. Your audit finds family members used as interpreters, women told to 'just leave', couple counselling offered, children's exposure ignored and injuries recorded as 'multiple bruises'.", specialty: "Emergency / Obstetrics / Leadership", hue: 340, level: 3, diff: 5, band: 7,
    badge: "Ask Alone, Safety Plan", diagnosis: "Domestic violence response failures",
    patient: "An emergency and antenatal service", setting: "Regional referral hospital",
    vitals: { "Asked alone": "rarely", "Strangulation return": "1", "Family interpreters": "common", "Body maps": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed high-risk violence can end in homicide." },
    objectives: [
      { t: "Ask safely", stages: [3, 4] },
      { t: "Assess danger and respond", stages: [5, 6] },
      { t: "Document and protect children", stages: [7] }
    ],
    pitfalls: [
      { id: "ask", t: "Asking with the partner or family present." },
      { id: "respond", t: "Missing danger, pushing to leave or poor records." }
    ],
    intro: "<p><b>Asked with the husband present</b> — she returned strangled.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The first visit", a: "<b>Bruised forearms; 'fell'; husband stayed and answered.</b>", k: "key", min: 1, why: "Find a reason to see her alone and ask directly.", sec: "scenarios" },
        { t: "The return", a: "<b>Strangled last night; hoarse.</b>", k: "key", min: 1, why: "Strangulation marks high homicide risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Record check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Documentation", a: "<b>'Multiple bruises'; no body map or her own words.</b>", k: "key", min: 1, why: "Body map, quotes and dates support legal protection.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Local services", tier: 1, tat: 60, a: "<b>DV Prevention Act 2013; NCWC; RENEW; RBP Women and Child Protection Units.</b>", k: "key", why: "Shelter, counselling and protection orders exist.", sec: "glance" }
      ] },
      { type: "choose", tag: "Ask", q: "Husband won't leave the room.", sec: "scenarios",
        teach: "Find a reason to see her alone (weighing, urine sample); ask directly. Always see alone; professional interpreter, not family. Ask routinely in antenatal, injury, mental health and alcohol care.",
        options: [
          { t: "Find a reason to see her alone, such as weighing or a urine sample, and ask directly with a professional interpreter if needed", ok: true, why: "Disclosure is unsafe with the partner present.", ref: "NICE PH50" },
          { t: "Ask in front of her husband", ok: false, harm: 20, pit: "ask", why: "Danger and no disclosure." },
          { t: "Use her mother-in-law as interpreter", ok: false, harm: 15, pit: "ask", why: "Breaches confidentiality." },
          { t: "Accept 'fell' and discharge", ok: false, harm: 15, pit: "ask", why: "Accepting 'fell' misses abuse." }
        ] },
      { type: "choose", tag: "Danger", multi: true, q: "High homicide risk — select all.", sec: "glance",
        teach: "Strangulation, weapons, threats to kill, escalating violence, pregnancy, recent separation.",
        options: [
          { t: "Strangulation", ok: true, why: "Strongly predicts homicide.", ref: "Merck" },
          { t: "Weapons or threats to kill", ok: true, why: "These mark high homicide danger.", ref: "intimate-partner-violence chapter" },
          { t: "Pregnancy, escalating violence or recent separation", ok: true, why: "Homicide risk rises sharply.", ref: "Merck" },
          { t: "Only visible fractures count", ok: false, harm: 15, pit: "respond", why: "Strangulation may leave few marks." }
        ] },
      { type: "choose", tag: "Respond", q: "She discloses abuse.", sec: "glance",
        teach: "WHO LIVES: listen, inquire about needs, validate, enhance safety, support/refer. Telling her to leave now raises danger; respect her pace. No couple counselling. Refuses help: respect choice; safety info; follow-up.",
        options: [
          { t: "Listen, ask about needs, validate, make a safety plan and offer referral at her pace", ok: true, why: "WHO LIVES first-line support.", ref: "WHO LIVES" },
          { t: "Tell her to leave today", ok: false, harm: 15, pit: "respond", why: "Leaving suddenly raises danger." },
          { t: "Couple counselling", ok: false, harm: 15, pit: "respond", why: "Couple counselling can increase risk." },
          { t: "Refuse further care if she won't leave", ok: false, harm: 15, pit: "respond", why: "Respect her choice; offer follow-up." }
        ] },
      { type: "choose", tag: "Strangled", q: "Strangled last night, now hoarse.", sec: "scenarios",
        teach: "High danger; neck assessment; shelter today; police with consent. After sexual assault: emergency contraception (levonorgestrel 1.5 mg within 72 h), HIV PEP within 72 h, hepatitis B vaccine, STI prophylaxis.",
        options: [
          { t: "Assess the neck urgently, arrange shelter today and police with her consent", ok: true, why: "Strangulation means high danger.", ref: "intimate-partner-violence chapter" },
          { t: "Hoarseness will pass — discharge", ok: false, harm: 25, pit: "respond", why: "Airway injury and homicide risk." },
          { t: "Call the husband to collect her", ok: false, harm: 25, pit: "respond", why: "Calling him returns her to danger." },
          { t: "Levonorgestrel 15 mg if assaulted", ok: false, harm: 20, pit: "respond", why: "That is tenfold the 1.5 mg dose." }
        ] },
      { type: "choose", tag: "Record", q: "Documentation and children.", sec: "pearls",
        teach: "Body map, her own words, dates. Children witnessing violence: child protection referral; explain to the mother. Adults: share with consent unless life in danger.",
        options: [
          { t: "Body map with her own words and dates, and child protection referral where children are exposed", ok: true, why: "Supports legal protection and protects children.", ref: "intimate-partner-violence chapter" },
          { t: "Record 'multiple bruises'", ok: false, harm: 10, pit: "respond", why: "Weakens legal protection." },
          { t: "Ignore the children", ok: false, harm: 20, pit: "respond", why: "Children are often also abused." },
          { t: "Report adults to police without consent routinely", ok: false, harm: 10, pit: "respond", why: "Consent unless life is in danger." }
        ] }
    ],
    debrief: `<ul><li><b>Always ask alone</b>; professional interpreter; routine enquiry in antenatal, injury, mental health, alcohol care.</li>
      <li>High risk: <b>strangulation</b>, weapons, threats, pregnancy, separation.</li>
      <li>LIVES; safety plan at her pace; no couple counselling; shelter and police with consent.</li>
      <li>Body map and her words; child protection referral.</li></ul>`
  });

  /* ===================== 5. Cannabis ===================== */
  add({
    id: "hod-cannabis-chs-hot-showers-capsaicin-psychosis-youth", chapter: "cannabis-use", chapterTitle: "Cannabis (marijuana) use",
    title: "Fifth admission for vomiting", teaser: "A young man has been admitted five times with cyclical vomiting; he has had two CT scans and an endoscopy, and loves hot showers — nobody asked about cannabis. Your audit also finds first-episode psychosis without cannabis history, judgemental notes that make patients hide use, and a drowsy toddler who had eaten cannabis cookies sent home without a safety review.", specialty: "Psychiatry / Emergency / Leadership", hue: 110, level: 3, diff: 5, band: 7,
    badge: "Ask About Hot Showers", diagnosis: "Cannabis-related care failures",
    patient: "An emergency and psychiatry service", setting: "Regional referral hospital",
    vitals: { "CHS admissions": "5", "Scans": "2 CT + endoscopy", "Cannabis history in psychosis": "rare", "Toddler safety review": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed CHS and psychosis keep patients returning." },
    objectives: [
      { t: "Intoxication", stages: [3] },
      { t: "CHS", stages: [4, 5] },
      { t: "Psychosis, youth and children", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss", t: "Not asking about cannabis." },
      { id: "mgmt", t: "Wrong management or judgemental approach." }
    ],
    intro: "<p><b>Five admissions and three investigations</b> for undiagnosed cannabinoid hyperemesis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The vomiting", a: "<b>Cyclical vomiting; relieved by hot showers; never asked about cannabis.</b>", k: "key", min: 1, why: "Cannabinoid hyperemesis syndrome.", sec: "glance" },
        { t: "The psychosis", a: "<b>First episode; cannabis history not taken.</b>", k: "key", min: 1, why: "Ask and advise — relapse risk.", sec: "pearls" }
      ] },
      { type: "exam", q: "Notes check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Approach", a: "<b>Judgemental language; patients deny use.</b>", k: "key", min: 1, why: "Confidential, respectful approach.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Local context", tier: 1, tat: 60, a: "<b>Grows wild; illegal; BNCA treatment and drop-in centres.</b>", k: "key", why: "Treat health problems confidentially; know referral routes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Intoxication", q: "18-year-old with paranoia after smoking.", sec: "scenarios",
        teach: "Intoxication: euphoria, anxiety, paranoia, red eyes, dry mouth, hunger, fast pulse — supportive care (STG). Calm, observe; diazepam for panic/agitation; follow up for psychosis. Driving impaired for 24 h.",
        options: [
          { t: "Calm and observe, diazepam if agitated, advise no driving for 24 hours, and follow up for psychosis", ok: true, why: "Supportive care with psychosis follow-up.", ref: "STG 1.4.15" },
          { t: "Haloperidol for everyone intoxicated", ok: false, harm: 10, pit: "mgmt", why: "Supportive care comes first." },
          { t: "Discharge to drive home", ok: false, harm: 20, pit: "mgmt", why: "Driving is impaired for 24 hours." },
          { t: "No follow-up", ok: false, harm: 10, pit: "mgmt", why: "Psychosis may follow intoxication." }
        ] },
      { type: "choose", tag: "CHS", q: "Fifth admission for vomiting, loves hot showers.", sec: "scenarios",
        teach: "CHS: fluids, antiemetics, haloperidol, capsaicin 0.075% cream, and stopping cannabis. Repeated scans miss CHS — ask about cannabis and hot showers.",
        options: [
          { t: "Recognise CHS — fluids, antiemetics, capsaicin 0.075% cream or haloperidol, and stopping cannabis", ok: true, why: "Only stopping cannabis ends it.", ref: "Merck" },
          { t: "Another CT", ok: false, harm: 10, pit: "miss", why: "Repeated scans keep missing CHS." },
          { t: "Ondansetron alone, discharge", ok: false, harm: 10, pit: "mgmt", why: "Doesn't address the cause." },
          { t: "Capsaicin 0.75% cream", ok: false, harm: 15, pit: "mgmt", why: "Tenfold the 0.075% strength." }
        ] },
      { type: "choose", tag: "Ask", multi: true, q: "Ask about cannabis in — select all.", sec: "pearls",
        teach: "Unexplained cyclical vomiting; first-episode psychosis; adolescents (psychosis, depression, cognitive harm); pregnancy (avoid).",
        options: [
          { t: "Unexplained cyclical vomiting", ok: true, why: "Think cannabinoid hyperemesis.", ref: "cannabis-use chapter" },
          { t: "First-episode psychosis", ok: true, why: "Cannabis worsens relapse.", ref: "cannabis-use chapter" },
          { t: "Adolescents and pregnant women", ok: true, why: "Lasting harm; avoid in pregnancy.", ref: "Merck" },
          { t: "Only patients who look like users", ok: false, harm: 10, pit: "miss", why: "Stereotyping misses users." }
        ] },
      { type: "choose", tag: "Youth", q: "Talking to young people.", sec: "glance",
        teach: "Adolescent use raises psychosis, depression and cognitive harm. Inform honestly; confidential, respectful; BNCA treatment and drop-in centres.",
        options: [
          { t: "Confidential, honest advice about psychosis and cognitive harm, with referral to BNCA services if wanted", ok: true, why: "Respect encourages disclosure.", ref: "cannabis-use chapter" },
          { t: "Threaten police", ok: false, harm: 15, pit: "mgmt", why: "Threats make patients hide use." },
          { t: "Say cannabis is harmless", ok: false, harm: 15, pit: "mgmt", why: "Psychosis, CHS, cognitive harm." },
          { t: "Offer medical cannabis", ok: false, harm: 10, pit: "mgmt", why: "Not available; limited use." }
        ] },
      { type: "choose", tag: "Toddler", q: "Drowsy toddler after eating cookies.", sec: "scenarios",
        teach: "Cannabis edible: observe; airway; child safety review. Activated charcoal per Merck for ingestion.",
        options: [
          { t: "Observe and protect the airway, then a child safety review", ok: true, why: "Children are at risk at home.", ref: "cannabis-use chapter" },
          { t: "Send home immediately", ok: false, harm: 20, pit: "mgmt", why: "Airway risk; safety unaddressed." },
          { t: "No safety review needed", ok: false, harm: 15, pit: "mgmt", why: "Child protection required." },
          { t: "Sedate the toddler", ok: false, harm: 25, pit: "mgmt", why: "Sedation worsens airway risk." }
        ] }
    ],
    debrief: `<ul><li>Intoxication: supportive; diazepam if agitated; no driving 24 h; follow up for psychosis.</li>
      <li><b>Cyclical vomiting + hot showers = CHS</b>: fluids, antiemetics, capsaicin/haloperidol, stop cannabis — not more scans.</li>
      <li>Ask in psychosis, adolescents, pregnancy; confidential, honest; BNCA services.</li>
      <li>Toddler edibles: observe, airway, child safety review.</li></ul>`
  });
})();
