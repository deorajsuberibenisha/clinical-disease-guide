/* Clinical Quest cases, set 97 (17 Dec 2026, session 4df039a6): DISTRICT MEDICAL OFFICER band 3, set D.
   A forgetful old man on aspirin (chronic subdural), a tearful new mother, a breathless pregnant woman with a diastolic
   murmur, an older woman's Colles fracture, and a drowsy man with lung cancer and a high calcium.
   Every threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references.
   Laboratory values in the scenes are illustrative patient data on the correct side of the chapter's thresholds. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Chronic subdural haematoma ===================== */
  add({
    id: "csdh-mongar-aspirin", chapter: "chronic-subdural-adult", chapterTitle: "Chronic Subdural Haematoma",
    title: "Forgetful for three weeks", teaser: "A 76-year-old on aspirin who drinks daily has become forgetful and unsteady, and now his right hand is weak. His family says it is old age. It may be one of the most treatable causes of 'dementia'.", specialty: "Neurosurgery", hue: 240, level: 2, diff: 3, band: 3,
    badge: "Scan the Confusion", diagnosis: "Symptomatic chronic subdural haematoma on aspirin",
    patient: "Man, 76 years", setting: "District hospital, Mongar",
    vitals: { GCS: "14", Pulse: "78", BP: "148/86", Hand: "weak (right)" }, start: 55, target: 132,
    decay: { grace: 127, every: 10, drop: 3, why: "An enlarging collection pushes the brain further." },
    objectives: [
      { t: "Suspect chronic subdural, image it and treat it correctly", stages: [3, 4, 5] },
      { t: "Stop antithrombotics and keep him safe before transfer", stages: [6, 7] },
      { t: "Know observation, recurrence, infants and alcohol care", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "old-age", t: "Labelling it dementia or 'old age' without a CT." },
      { id: "dexa", t: "Giving dexamethasone." },
      { id: "continue-aspirin", t: "Continuing aspirin or warfarin." }
    ],
    intro: "<p>A <b>76-year-old man on aspirin</b>, who <b>drinks daily</b>, has been <b>more forgetful and unsteady for 3 weeks</b>. Today his <b>right hand is weak</b>. His family thinks it is old age.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Any fall or bump to the head", a: "<b>Slipped in the kitchen a month ago.</b>", k: "key", min: 1, why: "The injury is often trivial or forgotten.", sec: "overview" },
        { t: "Medicines and alcohol", a: "<b>Aspirin daily; drinks daily.</b>", k: "key", min: 1, why: "Antiplatelets and alcohol (atrophy) are risk factors.", sec: "overview" },
        { t: "How the change came on", a: "Gradually over weeks, worse some days.", k: "ok", min: 1, why: "Fluctuating change over weeks fits a chronic subdural; sudden onset suggests stroke.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS and pupils", a: "<b>E4 V4 M6 = 14</b>; pupils equal and reactive.", k: "key", min: 1, why: "Record GCS and pupils as a baseline for change.", sec: "presentation" },
        { t: "Limbs and gait", a: "<b>Weak right hand; unsteady gait.</b>", k: "key", min: 1, why: "Gait change and one-sided weakness are features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, sodium, FBC, platelets, INR", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Exclude metabolic causes and check clotting.", sec: "invest" },
        { t: "Non-contrast CT head (at the referral hospital)", tier: 3, tat: 120, a: "<b>14 mm left hypodense crescent-shaped collection with midline shift.</b>", k: "key", why: "CT shows the hypodense or mixed crescent of a chronic subdural.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "His family says: 'It is just old age.'", sec: "pearls",
        teach: "Chronic subdural haematoma mimics dementia, stroke or delirium and is one of the most treatable causes. Get a CT for any new confusion with falls or focal signs.",
        options: [
          { t: "Symptomatic chronic subdural haematoma: a treatable cause, found because we scanned", ok: true, why: "New confusion with a fall and focal weakness needs a CT, which shows the collection.", ref: "Chapter" },
          { t: "Dementia: no further action", ok: false, harm: 30, pit: "old-age", why: "Labelling it dementia without a CT misses a treatable cause." },
          { t: "A stroke: aspirin is enough", ok: false, harm: 25, why: "The CT shows a subdural, and aspirin makes it worse." },
          { t: "Alcohol-related confusion only", ok: false, harm: 20, why: "The focal weakness and CT show a structural cause." }
        ] },
      { type: "choose", tag: "Treat", q: "What is the treatment for a symptomatic collection with midline shift?", sec: "manage",
        teach: "Symptomatic collection with mass effect: neurosurgical referral for burr-hole drainage with a subdural drain, which halves recurrence and lowers mortality.",
        options: [
          { t: "Neurosurgical referral for burr-hole drainage with a subdural drain", ok: true, why: "A drain after burr holes halves recurrence and lowers mortality.", ref: "Santarius 2009 (Lancet)" },
          { t: "Observe at home", ok: false, harm: 25, why: "A symptomatic collection with shift needs surgery." },
          { t: "Aspirin and physiotherapy", ok: false, harm: 30, pit: "continue-aspirin", why: "Aspirin enlarges the bleed." },
          { t: "Burr holes without a drain whenever possible", ok: false, harm: 10, why: "A drain should be used when safe." }
        ] },
      { type: "choose", tag: "Steroids?", q: "A colleague suggests dexamethasone to shrink it.", sec: "drugs",
        teach: "Do not give dexamethasone for chronic subdural haematoma: it worsened 6-month outcomes in a large trial.",
        options: [
          { t: "No dexamethasone: it worsened outcomes in a large trial", ok: true, why: "The trial showed worse 6-month outcomes with dexamethasone.", ref: "Hutchinson 2020 (NEJM)" },
          { t: "Dexamethasone instead of surgery", ok: false, harm: 25, pit: "dexa", why: "Dexamethasone worsens outcomes." },
          { t: "Dexamethasone with surgery", ok: false, harm: 20, pit: "dexa", why: "It is not used at all for chronic subdural." },
          { t: "Mannitol daily", ok: false, harm: 15, why: "Mannitol is not the treatment; drainage is." }
        ] },
      { type: "choose", tag: "Aspirin", q: "What about his aspirin?", sec: "manage",
        teach: "Stop antiplatelets and anticoagulants and check clotting; reverse warfarin with vitamin K and plasma if needed. When to restart is a joint decision weighing clot risk.",
        options: [
          { t: "Stop aspirin now; neurosurgery and his doctors decide when to restart", ok: true, why: "Continuing antiplatelets risks expansion and recurrence.", ref: "Chapter" },
          { t: "Continue aspirin for his heart", ok: false, harm: 25, pit: "continue-aspirin", why: "Aspirin promotes expansion and recurrence." },
          { t: "Switch to warfarin", ok: false, harm: 35, why: "Anticoagulation would worsen the bleed." },
          { t: "Double the aspirin", ok: false, harm: 35, why: "More antiplatelet worsens bleeding." }
        ] },
      { type: "choose", tag: "Before transfer", q: "While waiting for transfer, what do you do?", sec: "glance",
        teach: "While arranging transfer: stop antithrombotics, check clotting, reverse warfarin if needed, and monitor GCS and pupils. A falling GCS or pupil change means late deterioration.",
        options: [
          { t: "Regular GCS and pupil checks, with urgent action if they change", ok: true, why: "A falling GCS or pupil change means the collection is enlarging.", ref: "Chapter" },
          { t: "A sedative to keep him calm on the road", ok: false, harm: 20, why: "Sedation hides deterioration." },
          { t: "No monitoring needed: it is chronic", ok: false, harm: 20, why: "Chronic subdurals can deteriorate quickly." },
          { t: "Send him home until a bed is free", ok: false, harm: 25, why: "A symptomatic collection with shift needs supervised transfer." }
        ] },
      { type: "choose", tag: "Recurrence", q: "Two months after drainage his confusion returns.", sec: "scenarios",
        teach: "Recurrence after drainage: re-image and refer to neurosurgery for redrainage or middle meningeal artery embolisation.",
        options: [
          { t: "Re-image and refer to neurosurgery", ok: true, why: "Recurrence needs a scan and possibly redrainage or embolisation.", ref: "Chapter" },
          { t: "It is dementia now", ok: false, harm: 25, pit: "old-age", why: "New confusion after drainage may be recurrence." },
          { t: "Restart aspirin", ok: false, harm: 25, pit: "continue-aspirin", why: "Aspirin promotes recurrence." },
          { t: "Dexamethasone", ok: false, harm: 20, pit: "dexa", why: "Dexamethasone worsens outcomes." }
        ] },
      { type: "choose", tag: "Small", q: "A different patient has a small chronic subdural and no symptoms.", sec: "manage",
        teach: "A small, symptom-free collection: observe with repeat CT and neurological review, with neurosurgical advice.",
        options: [
          { t: "Observe with repeat CT and neurological review, with neurosurgical advice", ok: true, why: "Small asymptomatic collections can be watched.", ref: "Chapter" },
          { t: "Immediate burr holes", ok: false, harm: 10, why: "Small asymptomatic collections are often observed." },
          { t: "Discharge without follow-up", ok: false, harm: 15, why: "It needs repeat imaging and review." },
          { t: "Dexamethasone", ok: false, harm: 20, pit: "dexa", why: "Not used for chronic subdural." }
        ] },
      { type: "choose", tag: "Infant", q: "A 4-month-old has subdural collections on a scan.", sec: "populations",
        teach: "In infants, subdural collections raise concern for abusive head trauma: child protection assessment.",
        options: [
          { t: "Child protection assessment for possible abusive head trauma", ok: true, why: "Subdurals in infants raise concern for abuse.", ref: "Chapter; child abuse chapter" },
          { t: "Normal for infants", ok: false, harm: 25, why: "Subdurals in infants are never normal." },
          { t: "Treat as a chronic subdural of old age", ok: false, harm: 20, why: "Infants need a different, safeguarding approach." },
          { t: "Dexamethasone", ok: false, harm: 20, why: "Steroids are not the treatment." }
        ] },
      { type: "choose", tag: "Prevention", multi: true, q: "Before he goes home, what else? Select all that apply.", sec: "manage",
        teach: "Falls prevention, alcohol support and thiamine where relevant.",
        options: [
          { t: "Falls prevention", ok: true, why: "Falls cause chronic subdurals.", ref: "Chapter" },
          { t: "Alcohol support", ok: true, why: "Alcohol causes atrophy and falls." },
          { t: "Thiamine", ok: true, why: "Thiamine protects a heavy drinker from Wernicke's." },
          { t: "Restart aspirin on discharge automatically", ok: false, harm: 20, pit: "continue-aspirin", why: "Restarting is a joint decision, not automatic." }
        ] }
    ],
    debrief: "<ul><li>Older age, alcohol, antithrombotics, falls + subacute confusion, gait change or weakness → CT.</li><li>Symptomatic with mass effect: burr-hole drainage with a drain.</li><li>No dexamethasone. Stop aspirin/anticoagulants; reverse warfarin.</li><li>Monitor GCS and pupils; recurrence → re-image. Small asymptomatic: observe with CT.</li><li>Infants with subdurals: child protection.</li></ul>"
  });

  /* ===================== 2. Postnatal depression ===================== */
  add({
    id: "ppd-gelephu-mother", chapter: "ppd-preg", chapterTitle: "Postpartum Depression & Postpartum Psychosis",
    title: "A failure as a mother", teaser: "Six weeks after her baby was born, a young mother cries every day and cannot sleep even when the baby sleeps. Is this the 'blues', depression — and which signs would mean an emergency?", specialty: "Psychiatry", hue: 270, level: 2, diff: 3, band: 3,
    badge: "Ask Every Mother", diagnosis: "Postnatal depression",
    patient: "Woman, 28 years, 6 weeks postpartum", setting: "District hospital MCH clinic, Gelephu",
    vitals: { Pulse: "84", BP: "112/70", EPDS: "16", Breastfeeding: "yes" }, start: 60, target: 22,
    decay: { grace: 17, every: 4, drop: 3, why: "Untreated depression deepens, and risk can rise." },
    objectives: [
      { t: "Classify postnatal mood and ask about risk", stages: [2, 3] },
      { t: "Treat depression while breastfeeding continues", stages: [4, 5, 6, 7] },
      { t: "Recognise postpartum psychosis and plan ahead", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-risk", t: "Not asking about self-harm or harming the baby." },
      { id: "stop-bf", t: "Stopping breastfeeding because of an SSRI." },
      { id: "psychosis-home", t: "Sending a mother with postpartum psychosis home." }
    ],
    intro: "<p>A <b>28-year-old</b>, <b>6 weeks after delivery</b>, <b>cries every day</b>, cannot sleep even when the baby sleeps, and says she is a <b>failure as a mother</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "How long, and how she feels", a: "<b>Low mood and no pleasure for over 4 weeks</b>; guilt.", k: "key", min: 1, why: "Over 2 weeks distinguishes depression from the blues.", sec: "overview" },
        { t: "Sleep", a: "<b>Cannot sleep even when the baby sleeps.</b>", k: "key", min: 1, why: "Sleep loss beyond the baby's needs suggests depression.", sec: "overview" },
        { t: "Support and safety at home", a: "Husband supportive; no violence.", k: "ok", min: 1, why: "Screen safely for domestic violence.", sec: "invest" }
      ] },
      { type: "tests", q: "Screen and check.", items: [
        { t: "EPDS questionnaire", tier: 1, tat: 10, a: "<b>Score 16; item 10 (self-harm) = 0.</b>", k: "key", why: "EPDS 13 or more suggests depression.", sec: "invest" },
        { t: "Hb and TSH", tier: 2, tat: 60, a: "Hb 11.8; TSH normal.", k: "ok", why: "Anaemia and postpartum thyroiditis can mimic depression.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Over 4 weeks of low mood, EPDS 16. What is it?", sec: "overview",
        teach: "Baby blues: up to 80%, days 3–10, mild, resolves by 2 weeks. Postnatal depression: 10–15%, low mood, anhedonia, guilt, sleep loss beyond the baby's needs, over 2 weeks (EPDS 13 or more). Postpartum psychosis: 1–2 per 1000, confusion, mania, delusions in the first weeks.",
        options: [
          { t: "Postnatal depression", ok: true, why: "Over 2 weeks with EPDS 16 is depression, not the blues.", ref: "Chapter" },
          { t: "Baby blues: reassure", ok: false, harm: 20, why: "The blues settle by 2 weeks; she has had over 4 weeks." },
          { t: "Postpartum psychosis", ok: false, harm: 10, why: "She has no confusion, delusions or mania." },
          { t: "Normal tiredness", ok: false, harm: 20, why: "Guilt, anhedonia and EPDS 16 are depression." }
        ] },
      { type: "choose", tag: "Risk", q: "What must you ask directly?", sec: "presentation",
        teach: "Ask about self-harm, suicidal thoughts and plans, thoughts of harming the baby, neglect and psychosis. Suicide is a leading cause of death in young Bhutanese women.",
        options: [
          { t: "Thoughts of self-harm or suicide, and thoughts of harming the baby", ok: true, why: "Asking directly finds risk that would otherwise be missed.", ref: "Chapter" },
          { t: "Nothing: asking might upset her", ok: false, harm: 25, pit: "no-risk", why: "Not asking misses risk; asking is safe." },
          { t: "Only her husband", ok: false, harm: 15, why: "Ask her directly and privately." },
          { t: "Only her sleep", ok: false, harm: 15, pit: "no-risk", why: "Risk to herself and the baby must be asked about." }
        ] },
      { type: "choose", tag: "Treat", q: "Moderate depression, no risk. Which plan?", sec: "manage",
        teach: "Moderate–severe postnatal depression: CBT or interpersonal therapy plus an SSRI (fluoxetine 20 mg on the NEML; sertraline is not), continued for 6–12 months after remission; family help; review in 2 weeks.",
        options: [
          { t: "Supportive counselling, family help, fluoxetine 20 mg daily, review in 2 weeks", ok: true, why: "Therapy plus an SSRI treats moderate depression.", ref: "Chapter" },
          { t: "Fluoxetine 200 mg daily", ok: false, harm: 30, why: "That is ten times the dose." },
          { t: "Diazepam to help her sleep long term", ok: false, harm: 20, why: "Benzodiazepines do not treat depression." },
          { t: "No treatment: it will pass", ok: false, harm: 20, why: "Depression beyond 2 weeks needs treatment." }
        ] },
      { type: "choose", tag: "Breastfeeding", q: "She asks whether she must stop breastfeeding to take fluoxetine.", sec: "pearls",
        teach: "SSRIs are compatible with breastfeeding; stopping breastfeeding for an SSRI causes unnecessary harm.",
        options: [
          { t: "No: fluoxetine is compatible with breastfeeding", ok: true, why: "Stopping breastfeeding is unnecessary.", ref: "Chapter" },
          { t: "Yes, stop breastfeeding", ok: false, harm: 20, pit: "stop-bf", why: "Stopping breastfeeding for an SSRI is unnecessary harm." },
          { t: "Breastfeed only at night", ok: false, harm: 10, why: "There is no need to restrict feeds." },
          { t: "Stop fluoxetine to breastfeed", ok: false, harm: 15, why: "She can take fluoxetine and breastfeed together." }
        ] },
      { type: "choose", tag: "How long", q: "She feels well after 3 months. Can she stop fluoxetine?", sec: "manage",
        teach: "Continue the SSRI for 6–12 months after remission.",
        options: [
          { t: "Continue for 6–12 months after remission", ok: true, why: "Stopping early risks relapse.", ref: "Chapter" },
          { t: "Stop today", ok: false, harm: 15, why: "Stopping early risks relapse." },
          { t: "Stop when she stops breastfeeding", ok: false, harm: 10, why: "Duration depends on remission, not feeding." },
          { t: "Continue for life", ok: false, harm: 5, why: "The usual course is 6–12 months after remission." }
        ] },
      { type: "choose", tag: "Blues", q: "A different woman on day 5 is tearful and moody but coping and sleeping.", sec: "overview",
        teach: "Baby blues: days 3–10, mild, resolves by 2 weeks: reassure.",
        options: [
          { t: "Baby blues: reassure, and review if it lasts beyond 2 weeks", ok: true, why: "The blues are common and self-limiting.", ref: "Chapter" },
          { t: "Start fluoxetine", ok: false, harm: 10, why: "The blues need reassurance, not medication." },
          { t: "Admit to psychiatry", ok: false, harm: 15, why: "Mild, early, self-limiting mood change does not need admission." },
          { t: "Stop breastfeeding", ok: false, harm: 15, why: "This harms the baby and does not help the blues." }
        ] },
      { type: "choose", tag: "Psychosis", q: "Another mother, 10 days after delivery, is confused and says her baby is evil.", sec: "scenarios",
        teach: "Postpartum psychosis is an emergency: ensure the baby's safety, admit (with the baby if possible), and give an antipsychotic (olanzapine 5–10 mg), with a mood stabiliser per specialist.",
        options: [
          { t: "Emergency: make the baby safe, admit, and give an antipsychotic", ok: true, why: "Postpartum psychosis puts mother and baby at grave risk.", ref: "Chapter" },
          { t: "Send her home with her family", ok: false, harm: 35, pit: "psychosis-home", why: "Psychosis with delusions about the baby is an emergency." },
          { t: "Reassure: it is the blues", ok: false, harm: 35, why: "Confusion and delusions are psychosis, not blues." },
          { t: "Fluoxetine and review in 2 weeks", ok: false, harm: 30, why: "Psychosis needs admission and an antipsychotic." }
        ] },
      { type: "choose", tag: "Mood stabiliser", q: "The specialist plans a mood stabiliser. Which should be avoided in a woman of child-bearing potential?", sec: "manage",
        teach: "Avoid valproate in women of child-bearing potential.",
        options: [
          { t: "Valproate", ok: true, why: "Valproate carries a high risk to future pregnancies.", ref: "Chapter" },
          { t: "Olanzapine", ok: false, harm: 10, why: "Olanzapine is the recommended antipsychotic here." },
          { t: "Lorazepam", ok: false, harm: 5, why: "Lorazepam is used short term for agitation." },
          { t: "None needs avoiding", ok: false, harm: 15, why: "Valproate must be avoided." }
        ] },
      { type: "choose", tag: "Next pregnancy", q: "She plans another baby next year.", sec: "populations",
        teach: "A history of postpartum psychosis or bipolar disorder means a high recurrence risk: a specialist plan before the next birth.",
        options: [
          { t: "A specialist plan before the next birth because recurrence is high", ok: true, why: "Planning lowers the risk of a repeat psychosis.", ref: "Chapter" },
          { t: "No special plan", ok: false, harm: 20, why: "Recurrence risk is high without a plan." },
          { t: "Advise never to have children", ok: false, harm: 10, why: "With a plan, many have healthy pregnancies." },
          { t: "Valproate through pregnancy", ok: false, harm: 30, why: "Valproate is avoided because it harms the fetus." }
        ] }
    ],
    debrief: "<ul><li>Blues: days 3–10, mild, gone by 2 weeks. Depression: over 2 weeks, EPDS 13+. Psychosis: confusion, delusions in the first weeks.</li><li>Always ask about self-harm and harming the baby.</li><li>Depression: therapy + fluoxetine 20 mg; keep breastfeeding; continue 6–12 months after remission. Check Hb and TSH.</li><li>Psychosis: emergency admission, baby safe, olanzapine; avoid valproate; plan the next pregnancy.</li></ul>"
  });

  /* ===================== 3. Mitral stenosis in pregnancy ===================== */
  add({
    id: "ms-pregnant-28wk", chapter: "heart-disease-pregnancy", chapterTitle: "Heart disease in pregnancy",
    title: "Breathless at 28 weeks", teaser: "A pregnant woman at 28 weeks is breathless lying flat. Everyone has called her murmur a 'flow murmur'. It is diastolic.", specialty: "Obstetrics", hue: 350, level: 2, diff: 3, band: 3,
    badge: "Listen in Diastole", diagnosis: "Rheumatic mitral stenosis decompensating in pregnancy",
    patient: "Woman, 24 years, 28 weeks pregnant", setting: "District hospital",
    vitals: { Pulse: "112", BP: "108/68", RR: "24", SpO2: "94%" }, start: 50, target: 76,
    decay: { grace: 70, every: 5, drop: 3, why: "Tachycardia worsens her pulmonary congestion." },
    objectives: [
      { t: "Recognise mitral stenosis and why pregnancy decompensates it", stages: [3, 4] },
      { t: "Treat with a beta-blocker and diuretic and avoid harmful drugs", stages: [5, 6, 7] },
      { t: "Plan a safe delivery and watch after birth", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "flow", t: "Calling every murmur a flow murmur." },
      { id: "ergometrine", t: "Ergometrine in heart disease." },
      { id: "discharge-day1", t: "Discharging on day 1 after delivery." }
    ],
    intro: "<p>A <b>24-year-old at 28 weeks</b> is <b>breathless walking uphill and when lying flat</b>. Her murmur was called a 'flow murmur' at booking.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathlessness and orthopnoea", a: "<b>Breathless lying flat; sleeps on two pillows.</b>", k: "key", min: 1, why: "Orthopnoea is not normal pregnancy breathlessness.", sec: "presentation" },
        { t: "Childhood joint pains or sore throats", a: "<b>Painful joints as a child; injections stopped years ago.</b>", k: "key", min: 1, why: "Rheumatic heart disease is still seen in young Bhutanese women.", sec: "glance" },
        { t: "Palpitations or fainting", a: "Palpitations sometimes.", k: "ok", min: 1, why: "Palpitations may mean AF.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart sounds", a: "<b>Low rumbling diastolic murmur at the apex.</b>", k: "key", min: 1, why: "A diastolic murmur is never a flow murmur.", sec: "pearls" },
        { t: "Chest", a: "<b>Crackles at both bases.</b>", k: "key", min: 1, why: "Crackles mean pulmonary congestion.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "Sinus tachycardia 112.", k: "key", why: "An ECG is done in all; it looks for AF.", sec: "invest" },
        { t: "Echocardiogram (referral hospital)", tier: 3, tat: 60, a: "<b>Moderate–severe mitral stenosis.</b>", k: "key", why: "Echo every murmur with symptoms, and every diastolic murmur.", sec: "invest" }
      ] },
      { type: "choose", tag: "Murmur", q: "Is this a flow murmur?", sec: "pearls",
        teach: "Flow murmurs are systolic; a diastolic murmur is pathological and needs an echo. Calling all murmurs 'flow' misses mitral stenosis.",
        options: [
          { t: "No: a diastolic murmur with orthopnoea is mitral stenosis until proven otherwise", ok: true, why: "Diastolic murmurs are never flow murmurs.", ref: "Chapter" },
          { t: "Yes: murmurs are common in pregnancy", ok: false, harm: 25, pit: "flow", why: "Flow murmurs are systolic; this is diastolic." },
          { t: "Anaemia murmur: give iron", ok: false, harm: 15, why: "Anaemia causes a systolic flow murmur, not a diastolic rumble." },
          { t: "Recheck after delivery", ok: false, harm: 25, why: "She is decompensating now." }
        ] },
      { type: "choose", tag: "Why now?", q: "Why has she become breathless now?", sec: "glance",
        teach: "Cardiac output rises 30–50% in pregnancy. In mitral stenosis, tachycardia and volume load cause pulmonary oedema.",
        options: [
          { t: "Pregnancy raises output 30–50%; tachycardia and extra volume push a tight mitral valve into pulmonary oedema", ok: true, why: "Faster rates shorten filling time across the narrowed valve.", ref: "Merck" },
          { t: "The baby presses on her lungs", ok: false, harm: 10, why: "Orthopnoea and crackles mean pulmonary congestion." },
          { t: "Anxiety", ok: false, harm: 15, why: "Crackles and orthopnoea are not anxiety." },
          { t: "Normal at 28 weeks", ok: false, harm: 20, why: "Orthopnoea and crackles are not normal." }
        ] },
      { type: "choose", tag: "Treat", q: "Which treatment?", sec: "manage",
        teach: "Mitral stenosis in pregnancy: metoprolol or bisoprolol to slow the rate; furosemide if congested; valvotomy if severe. Continue benzathine penicillin prophylaxis.",
        options: [
          { t: "Metoprolol (or bisoprolol) to slow the rate, furosemide for congestion, and restart benzathine prophylaxis", ok: true, why: "Slowing the heart lengthens filling time; furosemide clears the lungs.", ref: "Merck; chapter" },
          { t: "Fluid boluses for her tachycardia", ok: false, harm: 25, why: "Extra volume worsens pulmonary oedema." },
          { t: "Salbutamol for breathlessness", ok: false, harm: 20, why: "Salbutamol speeds the heart and worsens mitral stenosis." },
          { t: "Bed rest only", ok: false, harm: 15, why: "She needs rate control and diuresis." }
        ] },
      { type: "choose", tag: "Avoid", q: "A different pregnant woman with heart failure is on enalapril.", sec: "manage",
        teach: "ACE inhibitors and ARBs are contraindicated in pregnancy: stop them.",
        options: [
          { t: "Stop enalapril: ACE inhibitors are contraindicated in pregnancy", ok: true, why: "ACE inhibitors harm the fetus.", ref: "Merck" },
          { t: "Continue it", ok: false, harm: 25, why: "ACE inhibitors are contraindicated in pregnancy." },
          { t: "Switch to losartan", ok: false, harm: 25, why: "ARBs are also contraindicated." },
          { t: "Double the dose", ok: false, harm: 30, why: "It must be stopped, not increased, in pregnancy." }
        ] },
      { type: "choose", tag: "AF", q: "She develops atrial fibrillation.", sec: "manage",
        teach: "AF in pregnancy with heart disease: rate control (beta-blocker, digoxin) and LMWH.",
        options: [
          { t: "Rate control with a beta-blocker (or digoxin) and LMWH", ok: true, why: "AF with mitral stenosis needs rate control and anticoagulation.", ref: "Merck" },
          { t: "No anticoagulation in pregnancy", ok: false, harm: 25, why: "AF with mitral stenosis carries a high clot risk; LMWH is used." },
          { t: "Warfarin through pregnancy as first choice", ok: false, harm: 15, why: "The chapter uses LMWH in pregnancy." },
          { t: "Ignore it", ok: false, harm: 25, why: "AF worsens congestion and risks stroke." }
        ] },
      { type: "choose", tag: "Labour", q: "How should she labour?", sec: "manage",
        teach: "Labour with heart disease: epidural, assisted second stage, careful fluids and slow oxytocin; deliver high-risk women at JDWNRH.",
        options: [
          { t: "At the referral hospital: epidural, assisted second stage, careful fluids", ok: true, why: "Epidural and an assisted second stage reduce cardiac strain.", ref: "Merck; chapter" },
          { t: "A long pushing second stage", ok: false, harm: 20, why: "Prolonged pushing strains the heart." },
          { t: "Large fluid boluses in labour", ok: false, harm: 20, why: "Fluids are given carefully." },
          { t: "Home birth", ok: false, harm: 30, why: "High-risk heart disease needs a referral hospital." }
        ] },
      { type: "choose", tag: "Third stage", q: "Which uterotonic for the third stage?", sec: "pearls",
        teach: "Avoid ergometrine in heart disease (it causes pulmonary oedema); use oxytocin, given slowly.",
        options: [
          { t: "Oxytocin, given slowly", ok: true, why: "Oxytocin avoids the surge that ergometrine causes.", ref: "Chapter" },
          { t: "Ergometrine", ok: false, harm: 25, pit: "ergometrine", why: "Ergometrine causes pulmonary oedema in heart disease." },
          { t: "Syntometrine", ok: false, harm: 25, pit: "ergometrine", why: "Syntometrine contains ergometrine." },
          { t: "No uterotonic", ok: false, harm: 15, why: "Haemorrhage prevention is still needed; oxytocin is used." }
        ] },
      { type: "choose", tag: "After birth", q: "She delivers well. When can she go home?", sec: "scenarios",
        teach: "Do not discharge on day 1: heart failure often appears after birth. Pulmonary oedema 1 day postpartum: furosemide, oxygen and cardiology.",
        options: [
          { t: "Observe for several days: heart failure often appears after birth", ok: true, why: "Fluid shifts after birth can cause pulmonary oedema.", ref: "Chapter" },
          { t: "Day 1, as she feels well", ok: false, harm: 20, pit: "discharge-day1", why: "Postpartum heart failure is common in the first days." },
          { t: "Stop all her heart drugs at birth", ok: false, harm: 20, why: "Treatment continues after birth." },
          { t: "Give a fluid bolus to help milk come in", ok: false, harm: 20, why: "Extra fluid risks pulmonary oedema." }
        ] },
      { type: "choose", tag: "Late failure", q: "A different woman, 3 months after birth, develops heart failure with no previous heart disease.", sec: "populations",
        teach: "Peripartum cardiomyopathy: heart failure from the last month of pregnancy to 5 months after birth; it can recur in later pregnancies.",
        options: [
          { t: "Think peripartum cardiomyopathy: echo and cardiology", ok: true, why: "New heart failure up to 5 months after birth suggests peripartum cardiomyopathy.", ref: "Merck" },
          { t: "Normal postpartum tiredness", ok: false, harm: 20, why: "Heart failure is not normal tiredness." },
          { t: "Asthma", ok: false, harm: 15, why: "This is heart failure in the peripartum period." },
          { t: "No future pregnancy risk", ok: false, harm: 15, why: "It can recur in later pregnancies." }
        ] }
    ],
    debrief: "<ul><li>Output rises 30–50%: mitral stenosis decompensates with tachycardia and volume.</li><li>A diastolic murmur is never a flow murmur: echo.</li><li>Metoprolol/bisoprolol, furosemide if congested; continue benzathine; stop ACE inhibitors and ARBs; AF → rate control + LMWH.</li><li>Labour at the referral hospital: epidural, assisted second stage, careful fluids, oxytocin (no ergometrine).</li><li>Do not discharge on day 1. New failure up to 5 months postpartum: peripartum cardiomyopathy.</li></ul>"
  });

  /* ===================== 4. Colles fracture ===================== */
  add({
    id: "colles-ice-woman", chapter: "wrist-fractures", chapterTitle: "Wrist fractures (distal radius and scaphoid)",
    title: "A dinner-fork wrist", teaser: "A 70-year-old fell on her outstretched hand on an icy path. Her wrist looks like a dinner fork. Reduce it — but first, which nerve do you check?", specialty: "Orthopaedics", hue: 200, level: 2, diff: 3, band: 3,
    badge: "Check the Median Nerve", diagnosis: "Dorsally displaced distal radius (Colles) fracture",
    patient: "Woman, 70 years", setting: "District hospital",
    vitals: { Pulse: "88", BP: "142/82", Pain: "severe", Wrist: "dinner-fork" }, start: 60, target: 40,
    decay: { grace: 35, every: 5, drop: 3, why: "A displaced fracture swells and is harder to reduce with time." },
    objectives: [
      { t: "Recognise a Colles fracture and check nerves and vessels", stages: [3, 4] },
      { t: "Reduce under haematoma block and judge the result", stages: [5, 6, 7] },
      { t: "Handle scaphoid, buckle and intra-articular fractures, and bone health", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "no-nerve", t: "Not checking the median nerve before and after reduction." },
      { id: "snuffbox-home", t: "Sending home a tender snuffbox with a normal X-ray." },
      { id: "no-bone", t: "Not treating the osteoporosis." },
      { id: "dose-error", t: "Wrong local anaesthetic choice or dose." }
    ],
    intro: "<p>A <b>70-year-old woman</b> fell on her <b>outstretched hand on an icy path</b>. Her wrist is swollen and shaped like a <b>dinner fork</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "How she fell", a: "<b>Fall on an outstretched hand</b>; a simple slip.", k: "key", min: 1, why: "A low-energy fall causing a fracture suggests osteoporosis.", sec: "overview" },
        { t: "Numbness or tingling in the fingers", a: "None.", k: "key", min: 1, why: "Median nerve symptoms need checking and recording.", sec: "presentation" },
        { t: "Other injuries", a: "Elbow and shoulder sore? No.", k: "ok", min: 1, why: "Examine the elbow and shoulder for associated injuries.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Median nerve: index fingertip sensation, thumb opposition", a: "<b>Normal.</b>", k: "key", min: 1, why: "Document median nerve function before reduction.", sec: "presentation" },
        { t: "Radial pulse, capillary refill, skin", a: "Pulse present; refill normal; skin intact.", k: "key", min: 1, why: "Broken skin would mean an open fracture.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Wrist X-ray AP and lateral", tier: 2, tat: 30, a: "<b>Extra-articular distal radius fracture, dorsal tilt 20°.</b>", k: "key", why: "AP and lateral views show the displacement.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Dinner-fork deformity, dorsal tilt 20°, joint not involved.", sec: "overview",
        teach: "Colles fracture: dorsally displaced distal radius after a fall on an outstretched hand; commonest in older adults. Smith: volar displacement after a fall on a flexed wrist.",
        options: [
          { t: "Colles fracture (dorsally displaced, extra-articular)", ok: true, why: "Dorsal displacement after a fall on the outstretched hand is a Colles fracture.", ref: "Merck" },
          { t: "Smith fracture", ok: false, harm: 10, why: "Smith is volar displacement." },
          { t: "Scaphoid fracture", ok: false, harm: 10, why: "The X-ray shows a distal radius fracture." },
          { t: "Sprain", ok: false, harm: 20, why: "The X-ray shows a displaced fracture." }
        ] },
      { type: "choose", tag: "Nerve", q: "When must the median nerve be checked?", sec: "pearls",
        teach: "Check and document the median nerve (index fingertip sensation, thumb opposition) before and after reduction; missing it misses acute carpal tunnel syndrome.",
        options: [
          { t: "Before and after reduction, and record both", ok: true, why: "Reduction or swelling can compress the median nerve.", ref: "Merck; chapter" },
          { t: "Only if she complains", ok: false, harm: 15, pit: "no-nerve", why: "Check and document it routinely, not only on complaint." },
          { t: "Only after the cast is on", ok: false, harm: 15, pit: "no-nerve", why: "A baseline is needed before reduction." },
          { t: "Never: it is a bone injury", ok: false, harm: 20, pit: "no-nerve", why: "Missing acute carpal tunnel causes lasting damage." }
        ] },
      { type: "choose", tag: "Reduce", q: "How do you reduce it?", sec: "manage",
        teach: "Dorsally displaced: closed reduction under a haematoma block (10 mL of 1% plain lidocaine into the fracture, aspirating blood first) or Bier's block (prilocaine or lidocaine only; never bupivacaine); finger-trap traction helps; immobilise in 15–30° extension in a volar or sugar-tong splint.",
        options: [
          { t: "Haematoma block with 10 mL of 1% plain lidocaine, reduce, then a sugar-tong splint", ok: true, why: "A haematoma block gives good analgesia for reduction.", ref: "Merck; NICE NG38" },
          { t: "Bier's block with bupivacaine", ok: false, harm: 30, pit: "dose-error", why: "Bupivacaine is never used for Bier's block." },
          { t: "Lidocaine with adrenaline into the fracture", ok: false, harm: 15, pit: "dose-error", why: "Plain lidocaine is used for a haematoma block." },
          { t: "Reduce without anaesthesia", ok: false, harm: 20, why: "Reduction is very painful without a block." }
        ] },
      { type: "choose", tag: "Position", q: "Post-reduction X-ray: dorsal tilt 5°, shortening 2 mm. Acceptable?", sec: "invest",
        teach: "Rough guide for adults after reduction: radial shortening under 3 mm, dorsal tilt under 10°, intra-articular step under 2 mm. Fracture clinic within 1 week.",
        options: [
          { t: "Acceptable: splint and fracture clinic within 1 week", ok: true, why: "Tilt under 10° and shortening under 3 mm are acceptable.", ref: "Chapter" },
          { t: "Unacceptable: operate now", ok: false, harm: 10, why: "The position is within the acceptable range." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "She is reviewed within 1 week, as fractures can slip." },
          { t: "Full cast including the elbow and fingers", ok: false, harm: 10, why: "Fingers, elbow and shoulder should be exercised." }
        ] },
      { type: "choose", tag: "Tingling", q: "An hour later her index finger tingles, and it is getting worse.", sec: "scenarios",
        teach: "Rising tingling after reduction: loosen the splint and recheck; urgent orthopaedic review if worse (acute carpal tunnel).",
        options: [
          { t: "Loosen the splint, recheck, and get urgent orthopaedic review if it worsens", ok: true, why: "Swelling under a tight splint can compress the median nerve.", ref: "Chapter" },
          { t: "Reassure: tingling is normal", ok: false, harm: 25, pit: "no-nerve", why: "Rising tingling may be acute carpal tunnel." },
          { t: "Tighten the splint", ok: false, harm: 25, why: "That worsens nerve compression." },
          { t: "Review in 1 week", ok: false, harm: 20, why: "Nerve compression needs attention now." }
        ] },
      { type: "choose", tag: "Scaphoid", q: "A young man has a tender anatomical snuffbox after a fall; the X-ray is normal and there is no MRI.", sec: "scenarios",
        teach: "Scaphoid fractures are missed in about 30% on the first X-ray: suspected fracture with a normal X-ray → thumb spica splint, and MRI or a repeat X-ray at 10–14 days. Missed fractures risk avascular necrosis and non-union.",
        options: [
          { t: "Thumb spica splint and repeat X-ray at 10–14 days", ok: true, why: "A normal first X-ray does not exclude a scaphoid fracture.", ref: "Merck; NICE NG38" },
          { t: "Reassure and send home without a splint", ok: false, harm: 25, pit: "snuffbox-home", why: "Missed scaphoid fractures cause non-union and avascular necrosis." },
          { t: "Crepe bandage only", ok: false, harm: 15, why: "A thumb spica immobilises the scaphoid." },
          { t: "Operate today", ok: false, harm: 10, why: "Undisplaced or unconfirmed fractures are immobilised first." }
        ] },
      { type: "choose", tag: "Child", q: "A child's X-ray shows a buckle (torus) fracture.", sec: "populations",
        teach: "Torus (buckle) fracture in a child: removable splint and discharge; no follow-up needed. Displaced or physeal fractures need orthopaedic care.",
        options: [
          { t: "Removable splint and discharge without follow-up", ok: true, why: "Buckle fractures are stable and heal well.", ref: "NICE NG38" },
          { t: "Full plaster cast for 6 weeks", ok: false, harm: 10, why: "Casting a buckle fracture adds visits and skin problems." },
          { t: "Manipulation under anaesthesia", ok: false, harm: 15, why: "Buckle fractures are not displaced." },
          { t: "No treatment at all", ok: false, harm: 5, why: "A removable splint gives comfort." }
        ] },
      { type: "choose", tag: "Into the joint", q: "Another patient has a fracture line into the joint with a 3 mm step.", sec: "manage",
        teach: "Intra-articular fractures with a step: CT and referral for fixation within 72 hours (extra-articular unstable fractures within 7 days).",
        options: [
          { t: "CT and referral for fixation within 72 hours", ok: true, why: "A joint step over 2 mm needs fixation.", ref: "NICE NG38" },
          { t: "Cast and review in 6 weeks", ok: false, harm: 20, why: "An intra-articular step causes arthritis if not fixed." },
          { t: "Physiotherapy only", ok: false, harm: 20, why: "A joint step needs fixation, not physiotherapy alone." },
          { t: "Fixation within 3 months", ok: false, harm: 15, why: "Fixation is done within 72 hours." }
        ] },
      { type: "choose", tag: "Bone health", q: "She is 70 and broke her wrist in a simple fall. What else?", sec: "manage",
        teach: "Over 50 with a low-energy wrist fracture: assess for osteoporosis; calcium and vitamin D and alendronate as indicated. The next fracture may be the hip.",
        options: [
          { t: "Assess for osteoporosis; calcium, vitamin D and alendronate as indicated", ok: true, why: "A fragility wrist fracture predicts a hip fracture.", ref: "Chapter" },
          { t: "Nothing: the wrist will heal", ok: false, harm: 15, pit: "no-bone", why: "Untreated osteoporosis leads to the next fracture." },
          { t: "Steroids for the bones", ok: false, harm: 20, why: "Steroids weaken bone and worsen osteoporosis." },
          { t: "Bed rest for 6 weeks", ok: false, harm: 15, why: "Immobility worsens bone loss and causes stiffness." }
        ] }
    ],
    debrief: "<ul><li>Colles: dorsal displacement after a fall on the outstretched hand; check the median nerve before and after.</li><li>Haematoma block: 10 mL 1% plain lidocaine (aspirate first); never bupivacaine for Bier's block; sugar-tong splint in 15–30° extension.</li><li>Acceptable: tilt under 10°, shortening under 3 mm, step under 2 mm; clinic within 1 week. Rising tingling: loosen, recheck.</li><li>Tender snuffbox + normal X-ray: thumb spica, repeat X-ray 10–14 days. Buckle: removable splint. Intra-articular step: CT, fix within 72 h.</li><li>Fragility fracture: bone health.</li></ul>"
  });

  /* ===================== 5. Hypercalcaemia and other cancer emergencies ===================== */
  add({
    id: "hypercalcaemia-lungca", chapter: "oncology-emergencies", chapterTitle: "Oncology emergencies: tumour lysis, hypercalcaemia, SVC obstruction",
    title: "Thirsty, constipated, drowsy", teaser: "A man with lung cancer has been thirsty and constipated, and now he is drowsy. His calcium is high — but is the number you see the real one?", specialty: "Oncology", hue: 120, level: 2, diff: 3, band: 3,
    badge: "Saline Before Furosemide", diagnosis: "Hypercalcaemia of malignancy (squamous lung cancer)",
    patient: "Man, 64 years", setting: "District hospital ward",
    vitals: { Pulse: "104", BP: "102/66", Mental: "drowsy", Hydration: "dry" }, start: 50, target: 70,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated hypercalcaemia deepens drowsiness and kidney injury." },
    objectives: [
      { t: "Correct the calcium and treat hypercalcaemia in the right order", stages: [3, 4, 5, 6] },
      { t: "Prevent and treat tumour lysis safely", stages: [7, 8, 9] },
      { t: "Handle SVC obstruction without losing the diagnosis", stages: [10] }
    ],
    pitfalls: [
      { id: "furosemide-first", t: "Furosemide before fluids in hypercalcaemia." },
      { id: "alkalinise", t: "Alkalinising the urine in tumour lysis." },
      { id: "blind-steroids", t: "Steroids before biopsy in SVC obstruction." },
      { id: "calcium-asymptomatic", t: "Giving calcium for asymptomatic low calcium in tumour lysis." }
    ],
    intro: "<p>A <b>64-year-old man with squamous lung cancer</b> has been <b>thirsty, passing lots of urine and constipated</b> for a week. Today he is <b>drowsy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Thirst, urine, bowels", a: "<b>Very thirsty; passing lots of urine; constipated.</b>", k: "key", min: 1, why: "Thirst, polyuria and constipation are features of hypercalcaemia.", sec: "presentation" },
        { t: "Calcium, vitamin D or thiazide use", a: "Takes a calcium tablet.", k: "key", min: 1, why: "Calcium, vitamin D and thiazides must be stopped.", sec: "manage" },
        { t: "His wishes and goals of care", a: "Wants to be comfortable and at home if possible.", k: "ok", min: 1, why: "Hypercalcaemia can be a terminal event; discuss goals.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration and alertness", a: "<b>Dry mouth; drowsy but rousable.</b>", k: "key", min: 1, why: "Polyuria dehydrates him, which raises calcium further.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Calcium and albumin", tier: 2, tat: 60, a: "<b>Calcium 3.4 mmol/L; albumin 30 g/L.</b>", k: "key", why: "Calcium must be corrected for albumin.", sec: "invest" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Raised.", k: "ok", why: "Hypercalcaemia and dehydration injure the kidneys.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 10, a: "Short QT.", k: "ok", why: "Hypercalcaemia shortens the QT.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Correct it", q: "Measured calcium 3.4 mmol/L, albumin 30 g/L. What is the corrected calcium?", sec: "invest",
        teach: "Corrected calcium (mmol/L) = measured + 0.02 × (40 − albumin g/L): 3.4 + 0.02 × 10 = 3.6 mmol/L. Over 3.5 is severe: admit and give IV saline.",
        options: [
          { t: "3.6 mmol/L: severe", ok: true, why: "3.4 + 0.02 × (40 − 30) = 3.6.", ref: "Chapter" },
          { t: "3.4 mmol/L: no correction needed", ok: false, harm: 10, why: "Low albumin means the true calcium is higher." },
          { t: "3.2 mmol/L", ok: false, harm: 10, why: "Correction adds when albumin is low, it does not subtract." },
          { t: "5.4 mmol/L", ok: false, harm: 10, why: "That miscalculates the formula." }
        ] },
      { type: "choose", tag: "First", q: "What is the first treatment?", sec: "manage",
        teach: "Hypercalcaemia: 0.9% saline 1–2 L over 2–4 hours, then 200–300 mL/h to keep urine output about 100–150 mL/h. Furosemide only after volume repletion, if overloaded.",
        options: [
          { t: "0.9% saline 1–2 L over 2–4 hours, then 200–300 mL/h", ok: true, why: "He is dry; saline restores volume and increases calcium excretion.", ref: "Merck" },
          { t: "Furosemide first to flush out calcium", ok: false, harm: 25, pit: "furosemide-first", why: "Furosemide before fluids worsens dehydration and calcium." },
          { t: "Oral calcium tablets", ok: false, harm: 30, why: "Calcium is stopped, not given." },
          { t: "No fluids, as he has cancer", ok: false, harm: 20, why: "Treating hypercalcaemia can relieve symptoms; discuss goals but rehydrate if appropriate." }
        ] },
      { type: "choose", tag: "Bisphosphonate", q: "After rehydration, which drug, and when does it work?", sec: "manage",
        teach: "Zoledronic acid 4 mg IV over 15 minutes (reduced in kidney failure) or pamidronate 60–90 mg IV; the effect starts in 2–4 days. Calcitonin gives a fast, short effect. Zoledronic acid is available at the national referral hospital.",
        options: [
          { t: "Zoledronic acid 4 mg IV over 15 minutes (dose reduced in kidney failure); effect in 2–4 days", ok: true, why: "Bisphosphonates lower calcium over days and last weeks.", ref: "Merck" },
          { t: "Zoledronic acid 40 mg", ok: false, harm: 30, why: "That is ten times the dose." },
          { t: "Expect calcium to normalise within an hour", ok: false, harm: 10, why: "Bisphosphonates take 2–4 days." },
          { t: "Thiazide diuretic", ok: false, harm: 25, why: "Thiazides raise calcium and must be stopped." }
        ] },
      { type: "choose", tag: "Also", multi: true, q: "What else? Select all that apply.", sec: "manage",
        teach: "Stop calcium, vitamin D and thiazides; treat the cancer; consider palliative goals. In lymphoma or myeloma (calcitriol-mediated) prednisolone 20–40 mg daily helps.",
        options: [
          { t: "Stop his calcium tablet", ok: true, why: "Calcium supplements worsen hypercalcaemia.", ref: "Merck" },
          { t: "Discuss goals of care with him and his family", ok: true, why: "Hypercalcaemia may be a terminal event; treat if it relieves symptoms." },
          { t: "Refer for treatment of the cancer if appropriate", ok: true, why: "Treating the cancer controls calcium longer term." },
          { t: "Start vitamin D", ok: false, harm: 20, why: "Vitamin D raises calcium." }
        ] },
      { type: "choose", tag: "Tumour lysis", q: "A different patient: a child with new ALL, white count 180, potassium 5.8, high urate.", sec: "scenarios",
        teach: "Tumour lysis (Cairo-Bishop): 2 or more of high urate, potassium or phosphate or low calcium after starting treatment. Give IV fluids (no potassium, phosphate or calcium in the bags), allopurinol, a cardiac monitor and urgent referral. Never alkalinise the urine.",
        options: [
          { t: "IV fluids without potassium, allopurinol, cardiac monitor, and urgent referral", ok: true, why: "Fluids and allopurinol limit kidney injury from urate.", ref: "Long 2026" },
          { t: "Sodium bicarbonate to alkalinise the urine", ok: false, harm: 25, pit: "alkalinise", why: "Alkalinisation causes calcium-phosphate precipitation." },
          { t: "Maintenance fluid with potassium chloride", ok: false, harm: 30, why: "No potassium in the fluids during tumour lysis." },
          { t: "Wait for chemotherapy before any fluids", ok: false, harm: 25, why: "Tumour lysis prevention starts now, before chemotherapy." }
        ] },
      { type: "choose", tag: "Rasburicase", q: "The referral hospital plans rasburicase. What must be checked first?", sec: "populations",
        teach: "Rasburicase 0.2 mg/kg IV: check G6PD first (it causes haemolysis and methaemoglobinaemia); contraindicated in pregnancy and breastfeeding; anaphylaxis risk.",
        options: [
          { t: "G6PD status (and pregnancy)", ok: true, why: "Rasburicase causes haemolysis in G6PD deficiency.", ref: "Long 2026" },
          { t: "Nothing", ok: false, harm: 20, why: "G6PD must be checked, or haemolysis may follow." },
          { t: "His blood group only", ok: false, harm: 10, why: "G6PD status is the key check." },
          { t: "Liver tests only", ok: false, harm: 10, why: "G6PD status is the key check." }
        ] },
      { type: "choose", tag: "Low calcium", q: "In tumour lysis his calcium is low, but he has no symptoms.", sec: "pearls",
        teach: "Treat low calcium in tumour lysis only if symptomatic (tetany, seizure, arrhythmia): calcium for asymptomatic low calcium precipitates in the kidneys.",
        options: [
          { t: "Do not give calcium unless he has symptoms", ok: true, why: "Calcium for asymptomatic low calcium precipitates in the kidneys.", ref: "Chapter" },
          { t: "IV calcium now", ok: false, harm: 20, pit: "calcium-asymptomatic", why: "It is given only for symptoms." },
          { t: "Oral calcium tablets", ok: false, harm: 15, pit: "calcium-asymptomatic", why: "Asymptomatic low calcium is not treated." },
          { t: "Bicarbonate", ok: false, harm: 20, pit: "alkalinise", why: "Alkalinisation worsens precipitation." }
        ] },
      { type: "choose", tag: "SVC", q: "A man has a swollen face and arms, dilated chest veins, worse lying flat, and no diagnosis yet. No stridor.", sec: "scenarios",
        teach: "SVC obstruction: sit up, oxygen; get a contrast CT and a tissue diagnosis first if stable, because treatment depends on the tumour. Avoid blind steroids (they can destroy a lymphoma diagnosis). Stridor or airway compromise: urgent senior help and dexamethasone. Radiotherapy is not available in Bhutan.",
        options: [
          { t: "Sit him up, oxygen, CT chest and biopsy first; no blind steroids", ok: true, why: "Steroids before biopsy can lose a lymphoma diagnosis.", ref: "Merck; chapter" },
          { t: "High-dose dexamethasone at once", ok: false, harm: 20, pit: "blind-steroids", why: "Steroids before biopsy can destroy the diagnosis." },
          { t: "Lie him flat", ok: false, harm: 15, why: "Lying flat worsens his breathing and swelling." },
          { t: "Furosemide and discharge", ok: false, harm: 25, why: "He needs a diagnosis and specialist treatment." }
        ] }
    ],
    debrief: "<ul><li>Corrected calcium = measured + 0.02 × (40 − albumin): 3.4 with albumin 30 = 3.6 (severe).</li><li>Saline 1–2 L over 2–4 h first; furosemide only if overloaded after fluids; zoledronic acid 4 mg (2–4 days); stop calcium, vitamin D, thiazides; discuss goals.</li><li>Tumour lysis: fluids without potassium, allopurinol, monitor; never alkalinise; calcium only if symptomatic; G6PD before rasburicase.</li><li>SVC obstruction: sit up, CT, biopsy before steroids unless stridor.</li></ul>"
  });
})();
