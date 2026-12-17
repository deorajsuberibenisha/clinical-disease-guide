/* Clinical Quest cases, set 92 (17 Dec 2026, session 4df039a6): CONSULTANT band 6, set 2 — hard judgement calls.
   Suspected abuse of an infant, a student after an insecticide overdose, a nurse's needlestick at night,
   brain death in the ICU, and a woman hurt by her partner.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Suspected physical abuse in an infant ===================== */
  add({
    id: "abuse-infant-phuentsholing", chapter: "child-abuse", chapterTitle: "Child Abuse & Neglect: Recognise and Respond",
    title: "She rolled off the bed", teaser: "A 4-month-old is brought in 'not feeding'. The mother says she rolled off the bed yesterday. There are small bruises on her cheek and ear — and she cannot roll yet.", specialty: "Paediatrics", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Notice, Protect, Report", diagnosis: "Suspected physical abuse in a non-mobile infant (subdural haemorrhage, healing rib fractures)",
    patient: "Girl, 4 months", setting: "Emergency room, Phuentsholing",
    vitals: { Pulse: "150", RR: "40", Temp: "36.8 °C", Weight: "6 kg" }, start: 60, target: 76,
    decay: { grace: 70, every: 5, drop: 4, why: "Every hour without protection leaves an injured baby, and her siblings, at risk." },
    objectives: [
      { t: "Recognise the features that make abuse a serious suspicion", stages: [2, 3] },
      { t: "Investigate an infant properly and exclude mimics", stages: [5] },
      { t: "Protect, record and report under Bhutan law", stages: [6, 7, 8] },
      { t: "Handle the siblings and follow-up", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "accept-story", t: "Accepting 'fell off the bed' for bruises in a baby who cannot move herself." },
      { id: "wait-proof", t: "Waiting to be sure before reporting." },
      { id: "investigate-self", t: "Trying to find out who did it, instead of protecting and reporting." },
      { id: "send-home", t: "Sending the baby home before the work-up." }
    ],
    intro: "<p>A <b>4-month-old girl</b> is brought to the emergency room because she is <b>'not feeding'</b>. Her mother says she <b>rolled off the bed yesterday</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "What can she do yet? (development)", a: "Smiles; <b>cannot roll over yet</b>.", k: "key", min: 1, why: "An explanation that does not fit the child's development is the key clue.", sec: "presentation" },
        { t: "Exactly when and how it happened", a: "First 'rolled off the bed'; later 'her brother dropped her'.", k: "key", min: 1, why: "Changing stories are a warning sign for maltreatment.", sec: "presentation" },
        { t: "Why they came today, not yesterday", a: "'We thought she was fine.'", k: "ok", min: 1, why: "Delay in seeking care is a warning sign.", sec: "presentation" },
        { t: "Who else lives at home", a: "A 3-year-old brother; father works away; mother very stressed.", k: "ok", min: 1, why: "Siblings may also be at risk, and carer stress is a risk factor.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine her fully, undressed.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face and ears", a: "<b>Three small bruises on the left cheek and ear</b>; <b>torn frenulum</b>.", k: "key", min: 1, why: "Bruises in a non-mobile baby, on the ear and face, and mouth injury are sentinel signs.", sec: "presentation" },
        { t: "Fontanelle and neurology", a: "Fontanelle full; drowsy between feeds.", k: "key", min: 1, why: "Head injury is the main cause of death from abuse in infants.", sec: "populations" },
        { t: "Lower back", a: "A flat blue-grey patch over the sacrum, unchanged per the mother since birth.", k: "ok", min: 1, why: "A Mongolian spot is a normal birthmark and must not be called a bruise.", sec: "ddx" },
        { t: "Growth chart", a: "Weight on the 25th centile.", k: "ok", min: 1, why: "Growth helps assess neglect.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "What do these findings mean?", sec: "glance",
        teach: "Any bruise in a baby who is not yet mobile, bruises on the ear, face or neck, a torn frenulum, a changing story and delay in seeking care mean suspected physical abuse (NICE CG89 'suspect').",
        options: [
          { t: "Suspected physical abuse: bruising in a non-mobile infant with a changing story", ok: true, why: "Bruises in a baby who cannot roll, with a story that changes, are a serious suspicion.", ref: "NICE CG89" },
          { t: "An accident: babies often fall off beds", ok: false, harm: 30, pit: "accept-story", why: "She cannot roll, so 'rolled off the bed' does not fit her development." },
          { t: "Mongolian spots", ok: false, harm: 15, why: "The sacral patch is a birthmark; the face and ear bruises are not." },
          { t: "Probably a bleeding disorder", ok: false, harm: 15, why: "A bleeding disorder is excluded with tests, but it does not explain a torn frenulum and a changing story." }
        ] },
      { type: "choose", tag: "Threshold", q: "You are not certain. What is your duty?", sec: "conflicts",
        teach: "Your duty is to notice, treat, protect, record and report, not to investigate or prove who did it. Bhutan's Child Care and Protection Act 2011 (s.60) asks for an opinion that a child is abused, not proof.",
        options: [
          { t: "Act on reasonable concern: protect, record and report; proof is not needed", ok: true, why: "The law asks for an opinion, not proof; waiting to be sure delays protection.", ref: "CCPA 2011 s.60; NICE CG89" },
          { t: "Wait until you are sure before telling anyone", ok: false, harm: 25, pit: "wait-proof", why: "Waiting to be sure delays protection and may return her to danger." },
          { t: "Question the mother until she admits what happened", ok: false, harm: 20, pit: "investigate-self", why: "Doctors do not investigate or prove who did it; that is for the police and welfare officer." },
          { t: "Do nothing unless the child discloses", ok: false, harm: 30, why: "A 4-month-old cannot disclose; the findings are the evidence." }
        ] },
      { type: "tests", q: "Investigations for suspected abuse in an infant.", items: [
        { t: "Full blood count, platelets, PT, APTT", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "Exclude a bleeding disorder in any child with unexplained bruising.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 60, a: "<b>Thin left subdural haemorrhage.</b>", k: "key", why: "CT head for suspected abuse under 1 year.", sec: "invest" },
        { t: "Skeletal survey", tier: 3, tat: 60, a: "<b>Two healing rib fractures.</b>", k: "key", why: "Skeletal survey for suspected physical abuse under 2 years.", sec: "invest" },
        { t: "Eye examination by an ophthalmologist", tier: 3, tat: 60, a: "Retinal haemorrhages on the left.", k: "ok", why: "Fundoscopy is part of the work-up after head injury in an infant.", sec: "invest" }
      ] },
      { type: "choose", tag: "Interpret", q: "Subdural haemorrhage, healing rib fractures, normal clotting.", sec: "presentation",
        teach: "Intracranial injury under 3 years without major accidental trauma, especially with retinal haemorrhages or rib fractures, and fractures of different ages, point to abuse. Normal clotting excludes the main medical mimic.",
        options: [
          { t: "Injuries of different ages with normal clotting: abuse is the likely explanation", ok: true, why: "A subdural with healing rib fractures and normal clotting fits repeated non-accidental injury.", ref: "NICE CG89" },
          { t: "A minor fall explains all of this", ok: false, harm: 30, pit: "accept-story", why: "Healing rib fractures mean earlier injury, and a minor fall does not explain them." },
          { t: "Osteogenesis imperfecta is certain", ok: false, harm: 15, why: "Bone disease is checked (calcium, phosphate, ALP), but it does not explain the subdural and bruises." },
          { t: "Repeat the skeletal survey before deciding anything", ok: false, harm: 15, why: "The repeat at 11–14 days adds information, but protection starts now." }
        ] },
      { type: "choose", tag: "Protect", q: "The family wants to take her home before the work-up is finished.", sec: "scenarios",
        teach: "Admit if the child is not safe to go home; 'for observation' is enough explanation at first. If the family insists, explain the medical need and involve the senior and the police or child welfare officer.",
        options: [
          { t: "Admit her: explain the medical need, and involve the police or child welfare officer if the family insists", ok: true, why: "She has a subdural and is not safe to go home until protection is arranged.", ref: "Chapter; CCPA 2011" },
          { t: "Let her go home and review tomorrow", ok: false, harm: 35, pit: "send-home", why: "Returning an injured infant to possible danger risks serious harm or death." },
          { t: "Accuse the parents in front of everyone", ok: false, harm: 15, why: "Stay calm and professional; accusation inflames the situation and risks staff safety." },
          { t: "Discharge to a relative without telling anyone", ok: false, harm: 25, why: "Protection is arranged with the welfare officer, not informally." }
        ] },
      { type: "choose", tag: "Record", multi: true, q: "What goes into the record? Select all that apply.", sec: "manage",
        teach: "Record who brought the child, the history in the carer's own words, times, a full examination with a body map and measurements, and photographs with consent; sign and date it.",
        options: [
          { t: "The history in the carer's own words, with times, including each version", ok: true, why: "Exact words and changing versions matter for protection and any legal case.", ref: "Chapter" },
          { t: "A body map with measurements of each bruise", ok: true, why: "A body map documents findings that will fade." },
          { t: "Photographs with consent", ok: true, why: "Photographs strengthen the record." },
          { t: "Signed and dated", ok: true, why: "A signed, dated record stands up as evidence." },
          { t: "Your opinion of who did it", ok: false, harm: 10, pit: "investigate-self", why: "Record findings, not accusations; proving who did it is not the doctor's role." }
        ] },
      { type: "choose", tag: "Report", q: "Who must be told?", sec: "manage",
        teach: "Discuss with the senior doctor and the hospital social worker or protection focal person, and inform the police or a child welfare officer (CCPA 2011 s.60); helpline 1098 for advice. Records are confidential (s.237).",
        options: [
          { t: "Senior doctor and social worker, and the police or a child welfare officer (CCPA s.60)", ok: true, why: "Bhutan law requires informing the police or a child welfare officer.", ref: "CCPA 2011 s.60; Bhutan STG 2024 (1098)" },
          { t: "No one: it is a family matter", ok: false, harm: 35, why: "Bhutan law requires reporting; silence returns her to danger." },
          { t: "Post a warning about the family on social media", ok: false, harm: 20, why: "Child protection records are confidential (CCPA s.237)." },
          { t: "Only the village headman", ok: false, harm: 20, why: "The law names the police or a child welfare officer." }
        ] },
      { type: "choose", tag: "Siblings", q: "What about her 3-year-old brother?", sec: "manage",
        teach: "Check the safety of siblings and other children in the home: abuse of siblings is a known complication of missed abuse.",
        options: [
          { t: "Check his safety too, and tell the welfare officer about him", ok: true, why: "Siblings are at risk when a child in the home is abused.", ref: "Chapter" },
          { t: "Nothing: he is not the patient", ok: false, harm: 20, why: "Missed abuse often extends to siblings." },
          { t: "Blame him because the mother said he dropped her", ok: false, harm: 15, why: "A changing story is a warning sign, not proof that a toddler caused these injuries." },
          { t: "Admit him for a skeletal survey without any concern about him", ok: false, harm: 10, why: "His safety is checked with the welfare officer; tests follow if there are concerns." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Which follow-up does she need?", sec: "followup",
        teach: "A joint plan with the child welfare officer, social worker and family where safe, and a repeat skeletal survey at 11–14 days.",
        options: [
          { t: "A joint plan with the welfare officer and social worker, and a repeat skeletal survey at 11–14 days", ok: true, why: "The repeat survey can show more fractures as they heal, and the joint plan keeps her safe.", ref: "Chapter" },
          { t: "None once she is feeding", ok: false, harm: 20, why: "Protection planning continues after the medical problem settles." },
          { t: "Repeat CT every week", ok: false, harm: 10, why: "Weekly CT is not the plan; the repeat skeletal survey is." },
          { t: "Return her home as soon as the bruises fade", ok: false, harm: 25, why: "Fading bruises do not mean she is safe; the protection plan decides." }
        ] }
    ],
    debrief: "<ul><li>Any bruise in a non-mobile baby, ear/face bruises, torn frenulum, changing story, delay = suspect abuse.</li><li>Infant work-up: FBC, platelets, clotting; CT head; skeletal survey (repeat 11–14 days); ophthalmology.</li><li>Notice, treat, protect, record (carer's words, body map, photographs) and report — not prove.</li><li>Bhutan CCPA 2011 s.60: inform police or a child welfare officer; helpline 1098; check siblings.</li></ul>"
  });

  /* ===================== 2. Self-harm by insecticide in a student ===================== */
  add({
    id: "selfharm-student-insecticide", chapter: "suicide-self-harm", chapterTitle: "Suicide risk and self-harm",
    title: "After the results", teaser: "A 19-year-old swallowed insecticide the day exam results came out. The poisoning is treated and he says he is fine now. Is he ready to go home?", specialty: "Psychiatry", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Ask, Keep Safe, Follow Up", diagnosis: "Self-poisoning with suicidal intent in a young man (after medical treatment)",
    patient: "Man, 19 years, student", setting: "District hospital ward, day 3",
    vitals: { Pulse: "78", BP: "118/74", RR: "14", Mood: "flat" }, start: 60, target: 14,
    decay: { grace: 9, every: 4, drop: 3, why: "An acutely suicidal person left without a plan is at risk every hour." },
    objectives: [
      { t: "Screen and assess suicide risk properly", stages: [1, 2] },
      { t: "Keep an acutely suicidal person safe and remove means", stages: [3, 4] },
      { t: "Discharge with a safety plan, treatment and early follow-up", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "medical-only", t: "Discharging after medical treatment without a psychosocial assessment." },
      { id: "calm", t: "Taking sudden calm as recovery." },
      { id: "contract", t: "Relying on a no-suicide contract." },
      { id: "big-supply", t: "Giving a month of tablets." }
    ],
    intro: "<p>A <b>19-year-old student</b> swallowed <b>insecticide</b> the day his exam results came out. The poisoning has been treated and on day 3 he is medically well. He says, <b>'I'm fine now. Can I go?'</b></p>",
    stages: [
      { type: "history", q: "Talk with him alone, then with his family.", hint: "Each step takes about 1 minute.", items: [
        { t: "The ASQ questions", a: "Yes to wishing he were dead and family better off without him; <b>thinking of killing himself this week</b>.", k: "key", min: 1, why: "The Bhutan STG asks for ASQ-3 screening; any 'yes' leads to the acuity question.", sec: "glance" },
        { t: "'Are you thinking of killing yourself right now?'", a: "<b>'Sometimes, yes.'</b>", k: "key", min: 1, why: "A yes to this question is an acute positive screen.", sec: "flows" },
        { t: "Means at home", a: "<b>Pesticide stored in the cowshed</b>; rope in the house.", k: "key", min: 1, why: "Access to lethal means is a major risk factor.", sec: "overview" },
        { t: "Alcohol, mood, losses", a: "Drinking more for 2 months; low mood; failed exams; girlfriend left.", k: "ok", min: 1, why: "Depression, alcohol and recent loss are risk factors.", sec: "overview" }
      ] },
      { type: "choose", tag: "Asking", q: "A junior doctor worries that asking about suicide will put the idea in his head.", sec: "conflicts",
        teach: "Asking about suicide is safe and necessary; it allows help. Screen everyone at risk with the ASQ-3.",
        options: [
          { t: "Asking is safe and necessary: it allows help", ok: true, why: "Asking does not increase risk; not asking misses it.", ref: "Bhutan STG 2024; Merck" },
          { t: "Never ask directly; hint instead", ok: false, harm: 15, why: "Hints miss risk; ask directly." },
          { t: "Ask only if he raises it", ok: false, harm: 15, why: "Many people do not raise it themselves; ask everyone at risk." },
          { t: "Ask his parents instead of him", ok: false, harm: 10, why: "Ask him directly and confidentially, then involve family." }
        ] },
      { type: "choose", tag: "Risk", q: "He is calm and smiling today. How do you read that?", sec: "scenarios",
        teach: "Sudden calm after severe distress can be a warning sign, not recovery: complete a full assessment. Risk scores predict poorly; use them for engagement, not to decide discharge.",
        options: [
          { t: "Sudden calm may be danger: complete a full assessment of intent, plan, means and protective factors", ok: true, why: "Sudden calm after severe distress is a warning sign, and he still has active thoughts.", ref: "Chapter; Merck" },
          { t: "He is better: discharge today", ok: false, harm: 30, pit: "calm", why: "He has active suicidal thoughts and easy access to pesticide." },
          { t: "Use a risk score to decide discharge", ok: false, harm: 15, why: "Risk scores predict suicide poorly; use them for engagement only." },
          { t: "Ask him to sign a no-suicide contract", ok: false, harm: 15, pit: "contract", why: "No-suicide contracts are not effective; use a safety plan." }
        ] },
      { type: "choose", tag: "Keep safe", multi: true, q: "He answered yes to 'right now'. What do you do on the ward? Select all that apply.", sec: "manage",
        teach: "An acute positive screen: never leave him alone (constant observation), remove means (belts, ropes, sharps, medicines), give psychological first aid and arrange urgent psychiatry.",
        options: [
          { t: "Constant observation: never leave him alone", ok: true, why: "An acutely suicidal person must not be left alone.", ref: "Bhutan STG 2024; Merck" },
          { t: "Remove belts, ropes, sharps and medicines from his area", ok: true, why: "Removing means saves lives; most deaths in Bhutan are by hanging." },
          { t: "Urgent psychiatric assessment", ok: true, why: "An acute positive screen needs urgent psychiatry." },
          { t: "Psychological first aid: listen, allow feelings, involve family non-critically", ok: true, why: "Psychological first aid supports him and the family after an attempt." },
          { t: "A side room with the door shut so he can rest alone", ok: false, harm: 25, why: "Leaving him alone and unobserved is dangerous." }
        ] },
      { type: "choose", tag: "Means", q: "His family asks what to do at home.", sec: "patho",
        teach: "Many attempts are impulsive and people rarely switch methods, so removing access to lethal means saves lives: lock pesticides away, and the family holds medicines.",
        options: [
          { t: "Lock the pesticide away (or remove it), remove the rope, and the family holds medicines", ok: true, why: "Removing easy lethal means saves lives because attempts are often impulsive.", ref: "Chapter (expert opinion); Merck" },
          { t: "Nothing: if he wants to, he will find a way", ok: false, harm: 20, why: "People rarely switch methods; restricting means works." },
          { t: "Hide the pesticide in his room", ok: false, harm: 20, why: "It must be locked away or removed, not near him." },
          { t: "Keep his tablets by his bed so he takes them", ok: false, harm: 15, why: "The family should hold medicines." }
        ] },
      { type: "choose", tag: "Safety plan", multi: true, q: "Before discharge, what goes into his safety plan? Select all that apply.", sec: "manage",
        teach: "A safety plan lists warning signs, coping strategies, people and places, professional contacts, and making the environment safe. It replaces 'no-suicide contracts'.",
        options: [
          { t: "His own warning signs and coping strategies", ok: true, why: "Recognising warning signs lets him act early.", ref: "Merck" },
          { t: "People and places that help, and professional contacts", ok: true, why: "He knows whom to call, including the helpline and services." },
          { t: "Making home safe: pesticides locked, family holds medicines", ok: true, why: "Means restriction is part of the plan." },
          { t: "A signed promise not to harm himself", ok: false, harm: 15, pit: "contract", why: "No-suicide contracts are not effective." }
        ] },
      { type: "choose", tag: "Treatment", q: "He has moderate depression. Psychiatry advises fluoxetine. How do you prescribe it?", sec: "drugs",
        teach: "Treat the underlying illness; dispense antidepressants in small quantities and monitor closely in the early weeks in young people. Address alcohol use.",
        options: [
          { t: "Fluoxetine in small supplies, close monitoring in the early weeks, and help with his drinking", ok: true, why: "Small supplies limit overdose risk, and young people need close early review.", ref: "Merck; chapter" },
          { t: "A month's supply so he need not come back", ok: false, harm: 25, pit: "big-supply", why: "A month of tablets can be used for overdose." },
          { t: "Diazepam to take home in a large supply", ok: false, harm: 25, pit: "big-supply", why: "Diazepam is only for short-term severe agitation; avoid large supplies." },
          { t: "No treatment: it was just exam stress", ok: false, harm: 15, why: "Depression and alcohol use are treatable drivers of risk." }
        ] },
      { type: "choose", tag: "Follow-up", q: "When is his first follow-up?", sec: "followup",
        teach: "Follow up within 7 days of discharge, then frequently for 3 months, the highest-risk period; a family member should come too.",
        options: [
          { t: "Within 7 days, with a family member, then frequently for 3 months", ok: true, why: "The weeks after discharge are the highest-risk period.", ref: "Merck" },
          { t: "In 3 months", ok: false, harm: 25, pit: "medical-only", why: "Three months misses the highest-risk weeks." },
          { t: "Only if he feels worse", ok: false, harm: 20, why: "He may not seek help; follow-up is planned within a week." },
          { t: "No follow-up: the poisoning is treated", ok: false, harm: 30, pit: "medical-only", why: "Medical treatment alone, without follow-up, risks a repeat attempt." }
        ] }
    ],
    debrief: "<ul><li>Ask: ASQ-3; any yes → 'right now?'. Asking is safe.</li><li>Acute: constant observation, remove means, urgent psychiatry. Sudden calm can be danger.</li><li>Means restriction saves lives: lock pesticides away; family holds medicines.</li><li>Safety plan, not a contract; small supplies of fluoxetine; treat alcohol use.</li><li>Follow up within 7 days, then often for 3 months.</li></ul>"
  });

  /* ===================== 3. Needlestick at night ===================== */
  add({
    id: "needlestick-nurse-night", chapter: "occupational-blood-exposure", chapterTitle: "Needlestick and blood exposure (post-exposure prophylaxis)",
    title: "A cannula in the dark", teaser: "At 2 a.m. a nurse pricks her finger on a used IV cannula needle. The patient's HIV status is unknown and the lab opens at 8. What happens in the next hour?", specialty: "Occupational health", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Start, Then Stop", diagnosis: "Percutaneous blood exposure from a source of unknown status",
    patient: "Nurse, 26 years, 55 kg", setting: "District hospital, night shift",
    vitals: { Time: "02:00", Injury: "deep needlestick", "Visible blood": "yes", "Hep B": "never completed" }, start: 60, target: 14,
    decay: { grace: 9, every: 4, drop: 3, why: "HIV PEP works best when started within hours." },
    objectives: [
      { t: "Give first aid and judge whether the exposure is significant", stages: [1, 2] },
      { t: "Start HIV PEP without waiting, with the right regimen", stages: [3, 4] },
      { t: "Manage hepatitis B and C by her immunity and the source", stages: [5, 6] },
      { t: "Follow up and prevent the next one", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "wait-source", t: "Waiting for the source's results before starting PEP." },
      { id: "squeeze", t: "Squeezing the wound or using bleach." },
      { id: "no-report", t: "Not reporting the exposure." },
      { id: "recap", t: "Recapping needles." }
    ],
    intro: "<p>At <b>2 a.m.</b> a <b>26-year-old nurse</b> pricks her finger deeply on a <b>used IV cannula needle</b> with visible blood. The patient's <b>HIV and hepatitis status are unknown</b>. The lab opens at 8.</p>",
    stages: [
      { type: "history", q: "Ask her.", hint: "Each step takes about 1 minute.", items: [
        { t: "The injury: device, depth, visible blood", a: "<b>Hollow-bore cannula needle, deep, visible blood.</b>", k: "key", min: 1, why: "Deep injury, visible blood and a hollow-bore needle raise the risk.", sec: "overview" },
        { t: "Her hepatitis B vaccination", a: "<b>Started but never completed</b>; no anti-HBs check.", k: "key", min: 1, why: "Her hepatitis B immunity decides the hepatitis B plan.", sec: "presentation" },
        { t: "Pregnancy, breastfeeding, medicines", a: "Not pregnant; no medicines.", k: "ok", min: 1, why: "These affect the PEP plan and interactions.", sec: "presentation" },
        { t: "How it happened", a: "<b>Recapping</b> the needle in a hurry.", k: "ok", min: 1, why: "Recapping is the commonest cause and must be stopped.", sec: "pearls" }
      ] },
      { type: "choose", tag: "First aid", q: "What does she do first?", sec: "manage",
        teach: "Wash the wound with soap and water and let it bleed freely; do not squeeze or use bleach. Flush mucous membranes with water or saline. Report to the supervisor or infection control.",
        options: [
          { t: "Wash with soap and water, let it bleed freely, and report it", ok: true, why: "Washing and free bleeding are the first aid, and reporting starts PEP.", ref: "Chapter (expert opinion); Merck" },
          { t: "Squeeze the finger hard and soak it in bleach", ok: false, harm: 15, pit: "squeeze", why: "Squeezing and bleach damage tissue and are not recommended." },
          { t: "Finish the shift and decide in the morning", ok: false, harm: 25, pit: "no-report", why: "Not reporting means no PEP, and hours are lost." },
          { t: "Keep it quiet to avoid blame", ok: false, harm: 25, pit: "no-report", why: "Reporting is no-blame and is how PEP and system change happen." }
        ] },
      { type: "choose", tag: "Significant?", q: "Is this a significant exposure?", sec: "ddx",
        teach: "Percutaneous injury with blood is a significant exposure. Blood on intact skin, and urine, saliva, vomit or faeces without visible blood, are not.",
        options: [
          { t: "Yes: a deep percutaneous injury with a blood-filled hollow needle", ok: true, why: "Percutaneous exposure to blood is significant, and the features raise the risk further.", ref: "Merck" },
          { t: "No: the risk is only 0.3%", ok: false, harm: 20, why: "A low per-exposure risk still warrants PEP after a significant exposure." },
          { t: "Only if the patient looks unwell", ok: false, harm: 15, why: "How the source looks does not decide significance." },
          { t: "No: she was wearing gloves", ok: false, harm: 15, why: "The needle went through the glove into her finger." }
        ] },
      { type: "choose", tag: "PEP now?", q: "The source cannot be tested until 8 a.m. What about HIV PEP?", sec: "manage",
        teach: "Start HIV PEP as soon as possible, ideally within hours and not after 72 hours; do not wait for source results or expert consultation. Stop it if the source tests HIV-negative.",
        options: [
          { t: "Start PEP now; stop it if the source tests negative in the morning", ok: true, why: "PEP works best within hours; waiting loses time, and it can be stopped later.", ref: "Merck; Bhutan HIV guideline" },
          { t: "Wait for the source's HIV result at 8 a.m.", ok: false, harm: 25, pit: "wait-source", why: "Waiting for source results loses the most effective hours." },
          { t: "Wait until her own test turns positive", ok: false, harm: 35, why: "PEP prevents infection; it is useless once infection is established." },
          { t: "Start PEP next week if she is worried", ok: false, harm: 30, why: "PEP is not effective after 72 hours." }
        ] },
      { type: "choose", tag: "Regimen", q: "Which regimen?", sec: "drugs",
        teach: "TLD (tenofovir + lamivudine + dolutegravir) one tablet daily for 28 days; the same regimen in pregnancy.",
        options: [
          { t: "TLD one tablet daily for 28 days", ok: true, why: "TLD is the Bhutan first-line PEP, taken for 28 days.", ref: "Bhutan NEML 2025; Merck" },
          { t: "TLD for 3 days", ok: false, harm: 25, why: "PEP lasts 28 days; 3 days is far too short." },
          { t: "A single dose of TLD", ok: false, harm: 25, why: "One dose does not prevent infection; the course is 28 days." },
          { t: "Zidovudine alone", ok: false, harm: 20, why: "PEP is two NRTIs plus an integrase inhibitor, not one drug." }
        ] },
      { type: "choose", tag: "Hepatitis B", q: "Her hepatitis B vaccination was never completed, and the source's status is unknown and high-risk.", sec: "manage",
        teach: "Unvaccinated person with an HBsAg-positive or unknown high-risk source: hepatitis B immunoglobulin 0.06 mL/kg within 24 hours, plus starting the vaccine. A known responder (anti-HBs 10 or more) needs nothing.",
        options: [
          { t: "HBIG 0.06 mL/kg (3.3 mL for 55 kg) within 24 hours, and start the hepatitis B vaccine", ok: true, why: "She is not protected, so she needs immunoglobulin and vaccination.", ref: "Chapter (expert opinion)" },
          { t: "Nothing: hepatitis B is rare", ok: false, harm: 20, why: "Hepatitis B transmission after needlestick can reach 30% in the unvaccinated." },
          { t: "HBIG 33 mL", ok: false, harm: 20, why: "That is a tenfold error: 0.06 mL/kg for 55 kg is about 3.3 mL." },
          { t: "Vaccine only next month", ok: false, harm: 15, why: "HBIG works best within 24 hours, with the vaccine started now." }
        ] },
      { type: "choose", tag: "Hepatitis C", q: "What can be done about hepatitis C?", sec: "manage",
        teach: "There is no PEP for hepatitis C: test, follow up, and treat early infection with direct-acting antivirals if it occurs.",
        options: [
          { t: "No PEP exists: test and follow up, and treat early infection if it occurs", ok: true, why: "Hepatitis C has no PEP; early detection allows treatment.", ref: "Chapter (expert opinion)" },
          { t: "Start direct-acting antivirals now as PEP", ok: false, harm: 10, why: "There is no PEP for hepatitis C." },
          { t: "Give hepatitis B immunoglobulin for hepatitis C", ok: false, harm: 10, why: "HBIG does not protect against hepatitis C." },
          { t: "Ignore it", ok: false, harm: 10, why: "Testing and follow-up catch early infection for treatment." }
        ] },
      { type: "choose", tag: "Follow-up", q: "The source tests HIV-negative at 8 a.m. Then?", sec: "followup",
        scene: "Rapid HIV test on the source (with consent): negative. HBsAg pending.",
        teach: "Stop PEP if the source is HIV-negative with no window-period risk. Review at 72 hours (source results, side effects), and test for HIV at 6 weeks and 3 months.",
        options: [
          { t: "Stop PEP if there is no window-period risk; review at 72 h and follow up as planned", ok: true, why: "A negative source allows PEP to stop; follow-up continues for hepatitis results.", ref: "Merck; chapter" },
          { t: "Continue PEP for 28 days anyway", ok: false, harm: 5, why: "PEP can stop when the source is negative with no window-period risk." },
          { t: "Stop everything, including the hepatitis B plan", ok: false, harm: 15, why: "Her hepatitis B protection is still needed." },
          { t: "No further tests are ever needed", ok: false, harm: 10, why: "Follow-up review and tests continue as planned." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "As the consultant, how do you prevent the next one? Select all that apply.", sec: "pearls",
        teach: "No recapping; sharps boxes at the point of use; vaccinate staff against hepatitis B and check anti-HBs; no-blame reporting with a register.",
        options: [
          { t: "No recapping; sharps boxes at the point of use", ok: true, why: "Recapping is the most common cause of needlesticks.", ref: "Chapter" },
          { t: "Hepatitis B vaccination for all staff with an anti-HBs check", ok: true, why: "Unvaccinated staff risk hepatitis B infection." },
          { t: "No-blame reporting and an exposure register", ok: true, why: "Reporting leads to PEP and system change." },
          { t: "Discipline staff who report injuries", ok: false, harm: 15, pit: "no-report", why: "Blame stops reporting, and unreported exposures get no PEP." }
        ] }
    ],
    debrief: "<ul><li>Wash with soap and water, let it bleed; no squeezing or bleach; report.</li><li>Start TLD × 28 days as soon as possible (within hours, not after 72 h); do not wait for the source; stop if the source is negative.</li><li>Hepatitis B by immunity: unvaccinated + unknown high-risk source → HBIG 0.06 mL/kg within 24 h + vaccine.</li><li>Hepatitis C: no PEP; test and follow up.</li><li>Prevent: no recapping, sharps boxes, vaccinate staff, no-blame reporting.</li></ul>"
  });

  /* ===================== 4. Brain death in the ICU ===================== */
  add({
    id: "braindeath-ich-icu", chapter: "brain-death", chapterTitle: "Brain death (death by neurological criteria)",
    title: "No reflexes, still on midazolam", teaser: "A man with a massive brain haemorrhage has GCS 3 and fixed pupils in the ICU. His family asks whether he has died. Can you say so yet?", specialty: "Critical care", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Certain Before Certifying", diagnosis: "Possible brain death after massive intracerebral haemorrhage",
    patient: "Man, 52 years", setting: "National referral hospital ICU",
    vitals: { GCS: "3", Pupils: "fixed, dilated", Temp: "35.4 °C", BP: "96/60 on noradrenaline" }, start: 50, target: 14,
    decay: { grace: 9, every: 5, drop: 3, why: "The family waits for an answer; a wrong one cannot be undone." },
    objectives: [
      { t: "Meet every prerequisite before testing", stages: [1, 2] },
      { t: "Examine the brainstem and test apnoea safely", stages: [3, 4] },
      { t: "Document, support the family and respect beliefs", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "too-early", t: "Testing too early or with confounders (drugs, cold, low BP)." },
      { id: "spinal", t: "Mistaking spinal reflexes for life." }
    ],
    intro: "<p>A <b>52-year-old man</b> had a <b>massive intracerebral haemorrhage</b> 14 hours ago. He is ventilated with <b>GCS 3 and fixed, dilated pupils</b>. He has been on a <b>midazolam infusion</b>. His family asks whether he has died.</p>",
    stages: [
      { type: "history", q: "Check the chart.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time since the injury", a: "<b>14 hours.</b>", k: "key", min: 1, why: "Wait at least 24 hours after injury before testing.", sec: "presentation" },
        { t: "Sedatives given", a: "<b>Midazolam infusion until 2 hours ago.</b>", k: "key", min: 1, why: "Drugs such as midazolam must be excluded as a cause of coma.", sec: "drugs" },
        { t: "Temperature and BP", a: "<b>35.4 °C</b>; BP 96/60 on noradrenaline.", k: "key", min: 1, why: "Hypothermia and hypotension are confounders.", sec: "overview" }
      ] },
      { type: "choose", tag: "Prerequisites", q: "Can you test for brain death now?", sec: "glance",
        teach: "Brain death requires a known catastrophic cause and exclusion of drugs, metabolic causes, hypothermia (temperature above 36 °C) and hypotension. Wait at least 24 hours after injury.",
        options: [
          { t: "Not yet: wait at least 24 hours, let the midazolam clear, warm him above 36 °C and correct the BP", ok: true, why: "Testing with drugs, cold or low BP, or too early, risks a false positive.", ref: "Merck" },
          { t: "Yes: GCS 3 with fixed pupils is enough", ok: false, harm: 30, pit: "too-early", why: "Confounders must be excluded first; testing too early gives false positives." },
          { t: "Yes, but skip the apnoea test", ok: false, harm: 25, pit: "too-early", why: "Prerequisites are not met, and the apnoea test is part of the determination." },
          { t: "Declare death and tell the family now", ok: false, harm: 40, pit: "too-early", why: "Death cannot be declared before the criteria are met." }
        ] },
      { type: "choose", tag: "Mimics", q: "Which conditions can mimic brain death?", sec: "ddx", multi: true,
        teach: "Mimics: sedative or alcohol effect (drug levels), locked-in syndrome (vertical eye movements), hypothermia, and severe Guillain–Barré.",
        options: [
          { t: "Sedative or alcohol effect", ok: true, why: "Drugs can abolish reflexes; drug levels and time exclude them.", ref: "Chapter (expert opinion)" },
          { t: "Locked-in syndrome", ok: true, why: "Locked-in patients are conscious; look for vertical eye movements." },
          { t: "Hypothermia", ok: true, why: "Cold depresses brain function; temperature must be above 36 °C." },
          { t: "A normal CT", ok: false, harm: 10, why: "A catastrophic cause must be known; a normal CT argues against brain death." }
        ] },
      { type: "choose", tag: "Brainstem", multi: true, q: "Next day, with prerequisites met, which reflexes must be absent? Select all that apply.", sec: "overview",
        scene: "36 hours after injury. Midazolam stopped; temperature 36.8 °C; BP 118/72.",
        teach: "All brainstem reflexes must be absent: pupil, corneal, oculocephalic, caloric, cough and gag; and there must be no response (coma).",
        options: [
          { t: "Pupillary and corneal reflexes", ok: true, why: "These brainstem reflexes must be absent.", ref: "Merck" },
          { t: "Oculocephalic and caloric reflexes", ok: true, why: "Absent eye movements on head turning and cold water are required." },
          { t: "Cough and gag reflexes", ok: true, why: "Absent cough and gag complete the brainstem examination." },
          { t: "Knee and ankle jerks", ok: false, harm: 10, pit: "spinal", why: "These are spinal reflexes and can persist after brain death." }
        ] },
      { type: "choose", tag: "Apnoea test", q: "During the apnoea test his SpO₂ falls and his BP drops sharply.", sec: "complications",
        teach: "Apnoea test risks are hypoxia, hypotension and arrhythmia: stop and take a blood gas. If the apnoea test or examination cannot be completed, use an ancillary test (EEG or perfusion).",
        options: [
          { t: "Stop the test, take a blood gas, and use an ancillary test (EEG or perfusion)", ok: true, why: "An unstable apnoea test is stopped; ancillary tests are used when it cannot be completed.", ref: "Merck" },
          { t: "Continue regardless until he breathes", ok: false, harm: 30, why: "Hypoxia and hypotension during the test must stop it." },
          { t: "Declare death anyway", ok: false, harm: 35, why: "The test was not completed; an ancillary test is needed." },
          { t: "Abandon the determination permanently", ok: false, harm: 10, why: "An ancillary test can complete the determination." }
        ] },
      { type: "choose", tag: "Time of death", q: "The determination is complete and positive. What is his time of death?", sec: "manage",
        teach: "Document the time of death as the time the determination was completed. Brain death equals death legally in most countries; ventilators only sustain circulation.",
        options: [
          { t: "The time the determination was completed", ok: true, why: "The time of death is recorded at completed determination.", ref: "Chapter (expert opinion)" },
          { t: "When the ventilator is switched off", ok: false, harm: 10, why: "Death is the completed determination; the ventilator only sustains circulation." },
          { t: "When the heart stops", ok: false, harm: 10, why: "Brain death is death even while the heart beats on the ventilator." },
          { t: "The time of the haemorrhage", ok: false, harm: 10, why: "Death is determined by the completed examination, not the injury time." }
        ] },
      { type: "choose", tag: "Family", q: "His family sees his leg move when touched and believes he is alive. They want a lama present.", sec: "pearls",
        teach: "Spinal reflexes can persist after brain death and must be explained. Religious beliefs about consciousness leaving the body matter to families in Bhutan: allow time and lama involvement. Withdraw ventilation with family support.",
        options: [
          { t: "Explain spinal reflexes gently, allow time and the lama, then withdraw ventilation with their support", ok: true, why: "Spinal reflexes can persist; time and religious practice help the family.", ref: "Chapter (local adaptation)" },
          { t: "Agree he may be alive and restart sedation", ok: false, harm: 20, pit: "spinal", why: "Spinal reflexes are not signs of life after brain death." },
          { t: "Refuse the lama to save ICU time", ok: false, harm: 15, why: "Families need time and religious involvement." },
          { t: "Switch off the ventilator immediately without explanation", ok: false, harm: 20, why: "Withdrawal is done with family support after explanation." }
        ] }
    ],
    debrief: "<ul><li>Prerequisites: known catastrophic cause; no drugs, metabolic cause, hypothermia (above 36 °C) or hypotension; at least 24 h after injury.</li><li>All brainstem reflexes absent, then a positive apnoea test; ancillary test if either cannot be completed.</li><li>Stop an unstable apnoea test and take a gas.</li><li>Time of death = completed determination. Explain spinal reflexes; allow time and a lama.</li></ul>"
  });

  /* ===================== 5. Intimate partner violence ===================== */
  add({
    id: "ipv-strangled-hoarse", chapter: "intimate-partner-violence", chapterTitle: "Intimate partner violence (domestic violence)",
    title: "She says she fell", teaser: "A woman with bruised forearms and a hoarse voice says she fell. Her husband stays in the room and answers for her. What do you do — and how dangerous is tonight?", specialty: "Emergency medicine", hue: 300, level: 3, diff: 5, band: 6,
    badge: "LIVES", diagnosis: "Intimate partner violence with strangulation (high danger)",
    patient: "Woman, 31 years", setting: "District hospital emergency room",
    vitals: { Pulse: "96", BP: "122/78", SpO2: "98%", Voice: "hoarse" }, start: 60, target: 16,
    decay: { grace: 11, every: 4, drop: 3, why: "Every hour without a safety plan after strangulation leaves her in danger." },
    objectives: [
      { t: "See her alone and ask directly", stages: [1, 2] },
      { t: "Recognise high danger and treat her injuries", stages: [3, 4] },
      { t: "Respond with LIVES, a safety plan and referral", stages: [5, 6, 7] },
      { t: "Protect the children and document well", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "partner-present", t: "Asking about violence with the partner in the room." },
      { id: "family-interpreter", t: "Using a family member as interpreter." },
      { id: "leave-now", t: "Telling her she must leave him now." },
      { id: "couple", t: "Recommending couple counselling." }
    ],
    intro: "<p>A <b>31-year-old woman</b> comes with <b>bruised forearms</b> and a <b>hoarse voice</b>. She says she <b>fell</b>. Her <b>husband stays in the room</b> and answers your questions for her.</p>",
    stages: [
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Forearms", a: "<b>Bruises of different ages on both forearms</b>; finger-shaped marks.", k: "key", min: 1, why: "Injuries of different ages and defensive forearm injuries are clues.", sec: "presentation" },
        { t: "Neck and voice", a: "<b>Red marks and petechiae on the neck</b>; voice hoarse since last night.", k: "key", min: 1, why: "Strangulation marks, petechiae and voice change mean strangulation.", sec: "presentation" },
        { t: "Breathing and swallowing", a: "Swallowing slightly painful; no stridor; SpO₂ 98%.", k: "ok", min: 1, why: "After strangulation with symptoms, assess the neck carefully.", sec: "invest" }
      ] },
      { type: "choose", tag: "Alone", q: "Her husband will not leave the room. How do you proceed?", sec: "scenarios",
        teach: "Always ask about violence in private. Find a reason to see her alone (for example weighing or a urine sample), then ask directly.",
        options: [
          { t: "Find a reason to see her alone (e.g. a urine sample), then ask directly", ok: true, why: "Asking with the partner present is dangerous and stops disclosure.", ref: "Chapter; Merck" },
          { t: "Ask her about violence now, with him present", ok: false, harm: 25, pit: "partner-present", why: "Asking in front of the partner puts her in danger." },
          { t: "Accept 'I fell' and treat the bruises", ok: false, harm: 20, why: "The injuries do not fit a fall, and strangulation signs need a direct question." },
          { t: "Confront the husband about abuse", ok: false, harm: 20, why: "Confrontation can increase danger to her and staff." }
        ] },
      { type: "choose", tag: "Ask", q: "Alone, she speaks Sharchopkha. Her sister offers to interpret.", sec: "pearls",
        teach: "Use a professional interpreter, not a family member: communities are small and confidentiality matters. Ask directly: 'Has your partner ever hit, choked or hurt you? Are you afraid of your partner?'",
        options: [
          { t: "Use a professional interpreter and ask directly about hitting, choking and fear", ok: true, why: "A professional interpreter protects confidentiality; direct questions allow disclosure.", ref: "NICE PH50; chapter" },
          { t: "Let her sister interpret", ok: false, harm: 15, pit: "family-interpreter", why: "Family interpreters breach confidentiality in small communities." },
          { t: "Ask vaguely whether things are 'OK at home'", ok: false, harm: 10, why: "Direct, specific questions are recommended." },
          { t: "Skip the questions to save time", ok: false, harm: 20, why: "Without asking, the violence and danger are missed." }
        ] },
      { type: "choose", tag: "Danger", q: "She discloses: last night he choked her until she nearly fainted, and threatened to kill her because she spoke of leaving.", sec: "glance",
        teach: "Strangulation, weapons, threats to kill, escalating violence, pregnancy and recent separation mark high risk of homicide. Leaving, or deciding to leave, is the most dangerous time.",
        options: [
          { t: "High danger: strangulation, threats to kill and plans to leave", ok: true, why: "These are the features that mark high risk of homicide.", ref: "Merck" },
          { t: "Low danger, because the bruises are minor", ok: false, harm: 30, why: "Strangulation is a high-danger sign even with minor visible injury." },
          { t: "Danger only if he uses a weapon", ok: false, harm: 25, why: "Strangulation and threats to kill are high-risk features by themselves." },
          { t: "Danger will fall once she leaves", ok: false, harm: 20, why: "Leaving is the most dangerous time." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Clinical care. Select all that apply.", sec: "manage",
        teach: "Treat injuries, give analgesia and tetanus as needed; assess the neck after strangulation with symptoms (neck imaging); assess mood and suicide risk.",
        options: [
          { t: "Neck assessment after strangulation, with imaging if symptoms persist", ok: true, why: "Hoarseness and painful swallowing after strangulation need neck assessment.", ref: "Chapter (expert opinion)" },
          { t: "Analgesia (paracetamol or ibuprofen)", ok: true, why: "Pain relief is part of treating her injuries." },
          { t: "Assess mood and suicide risk", ok: true, why: "Depression, PTSD and suicide are complications of violence." },
          { t: "A benzodiazepine to take home for her nerves", ok: false, harm: 15, why: "Avoid benzodiazepines; treat depression and PTSD properly." }
        ] },
      { type: "choose", tag: "Respond", q: "How do you respond to her disclosure?", sec: "manage",
        teach: "WHO LIVES: Listen with empathy; Inquire about needs and concerns; Validate ('it is not your fault'); Enhance safety; Support and connect to services.",
        options: [
          { t: "LIVES: listen, ask about her needs, say it is not her fault, plan safety, connect her to services", ok: true, why: "First-line support (LIVES) is the recommended response.", ref: "WHO LIVES 2014" },
          { t: "Tell her she must leave him today", ok: false, harm: 20, pit: "leave-now", why: "Leaving raises danger and may not be possible; respect her pace with a safety plan." },
          { t: "Advise couple counselling", ok: false, harm: 20, pit: "couple", why: "Couple counselling can increase risk while abuse continues." },
          { t: "Ask what she did to provoke him", ok: false, harm: 25, why: "Blame harms her; validate that it is not her fault." }
        ] },
      { type: "choose", tag: "Safety plan", multi: true, q: "What goes into her safety plan? Select all that apply.", sec: "manage",
        teach: "Safety plan: a safe place, emergency contacts, a packed bag (documents, money, medicines) and a code word. After strangulation with threats: offer shelter today and police with consent.",
        options: [
          { t: "A safe place to go and emergency contacts", ok: true, why: "She knows where to go and whom to call in danger.", ref: "Merck; NICE PH50" },
          { t: "A packed bag with documents, money and medicines", ok: true, why: "A ready bag makes leaving safer when she decides." },
          { t: "A code word with someone she trusts", ok: true, why: "A code word lets her signal danger safely." },
          { t: "Shelter today and police involvement with her consent", ok: true, why: "After strangulation and threats to kill, shelter today is advised." },
          { t: "Give her the written plan to keep in her handbag at home", ok: false, harm: 10, why: "Records and plans must be kept away from the partner." }
        ] },
      { type: "choose", tag: "Refer", q: "Who can help her in Bhutan?", sec: "manage",
        teach: "With consent, refer to specialist support: the NCWC, RENEW, the police Women and Child Protection Unit, and the One-Stop Crisis Centre. The Domestic Violence Prevention Act 2013 allows protection orders.",
        options: [
          { t: "With her consent: One-Stop Crisis Centre, RENEW, NCWC and the police WCPU", ok: true, why: "These services provide shelter, counselling and legal help in Bhutan.", ref: "Chapter (local adaptation); DVPA 2013" },
          { t: "Her husband's family, to sort it out", ok: false, harm: 20, why: "Family mediation can increase danger; refer to specialist services." },
          { t: "No one: adults must sort out their own problems", ok: false, harm: 20, why: "Specialist services and protection orders exist to help her." },
          { t: "Report to police against her wishes in every case", ok: false, harm: 10, why: "For adults, refer with consent unless a life is in danger." }
        ] },
      { type: "choose", tag: "Children", q: "Her two children, 5 and 8, saw the violence.", sec: "scenarios",
        teach: "Children who witness violence are often also abused: make a child protection referral and explain it to the mother.",
        options: [
          { t: "Make a child protection referral and explain it to her", ok: true, why: "Children exposed to violence need protection, which is referred, not optional.", ref: "Chapter; NICE PH50" },
          { t: "Nothing: they were not hit", ok: false, harm: 20, why: "Witnessing violence is emotional abuse and harms children." },
          { t: "Tell her to keep the children quiet", ok: false, harm: 15, why: "The children need protection and support." },
          { t: "Ask the husband about the children", ok: false, harm: 20, why: "Involving the abuser endangers her and the children." }
        ] },
      { type: "choose", tag: "Document", q: "How do you document?", sec: "manage",
        teach: "Document dates, her words in quotes, injuries with a body map and photographs (with consent), and keep records away from the partner.",
        options: [
          { t: "Dates, her words in quotes, a body map and photographs with consent; records kept from the partner", ok: true, why: "Careful documentation supports legal protection and keeps her safe.", ref: "Chapter; Merck" },
          { t: "'Fall at home'", ok: false, harm: 15, why: "Recording a false story weakens her protection." },
          { t: "Give the husband a copy of the notes", ok: false, harm: 25, why: "Records must be kept away from the partner." },
          { t: "No documentation, to protect her privacy", ok: false, harm: 15, why: "Poor documentation weakens legal protection." }
        ] }
    ],
    debrief: "<ul><li>See her alone; professional interpreter; ask directly.</li><li>High danger: strangulation, weapons, threats to kill, escalation, pregnancy, separation.</li><li>LIVES: listen, inquire, validate, enhance safety, support. No 'leave now', no couple counselling.</li><li>Safety plan: safe place, contacts, packed bag, code word; shelter today after strangulation; refer with consent (OSCC, RENEW, NCWC, WCPU).</li><li>Children → child protection; document her words, body map, photographs; keep records from the partner.</li></ul>"
  });
})();
