/* Clinical Quest cases, set 93 (17 Dec 2026, session 4df039a6): CONSULTANT band 6, set 3 — care that needs judgement.
   Elder abuse and carer strain, procedural sedation in a child, care in the last days of life at home,
   breathlessness in advanced cancer, and malignant bowel obstruction.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   the palliative chapters give no doses, so these cases test choices, not numbers. Points the chapter marks
   EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Elder abuse ===================== */
  add({
    id: "elder-abuse-grandmother", chapter: "elder-abuse", chapterTitle: "Elder abuse and neglect",
    title: "Her son answers every question", teaser: "An 81-year-old grandmother with dementia has grip-mark bruises on both arms and has lost weight. Her son does all the talking. Her land was transferred to him last month.", specialty: "Geriatrics", hue: 30, level: 3, diff: 5, band: 6,
    badge: "See Her Alone", diagnosis: "Suspected elder abuse (physical, financial, neglect) in a woman with dementia",
    patient: "Woman, 81 years, dementia", setting: "District hospital OPD",
    vitals: { Pulse: "92", BP: "108/64", Weight: "38 kg (was 44 kg)", Hydration: "dry" }, start: 60, target: 72,
    decay: { grace: 67, every: 4, drop: 3, why: "Every visit that ends without action sends her back to the same home." },
    objectives: [
      { t: "Recognise the warning signs and exclude mimics", stages: [2, 3] },
      { t: "Interview alone, assess capacity and document", stages: [4, 5, 6] },
      { t: "Keep her safe, protect her assets and support the carer", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "carer-present", t: "Interviewing with the carer present." },
      { id: "all-falls", t: "Calling every bruise a fall." },
      { id: "ignore-carer", t: "Ignoring carer strain." }
    ],
    intro: "<p>An <b>81-year-old grandmother with dementia</b> is brought by her son for 'weakness'. She has <b>bruises on both upper arms</b> and has <b>lost 6 kg</b>. Her son answers every question. A neighbour mentions that her <b>land was transferred to him last month</b>.</p>",
    stages: [
      { type: "exam", q: "Examine her fully.", hint: "Each step takes about 1 minute.", items: [
        { t: "Arms and skin", a: "<b>Grip-mark bruises of different ages on both upper arms</b>.", k: "key", min: 1, why: "Grip marks and bruises of different ages are warning signs.", sec: "presentation" },
        { t: "Pressure areas and hygiene", a: "<b>Early sacral pressure sore</b>; poor hygiene.", k: "key", min: 1, why: "Pressure sores and poor hygiene suggest neglect.", sec: "presentation" },
        { t: "Hydration and weight", a: "Dry mouth; weight 38 kg (44 kg a year ago).", k: "key", min: 1, why: "Dehydration and weight loss suggest neglect.", sec: "presentation" },
        { t: "Forearms", a: "Thin skin with flat purple patches on the backs of the forearms.", k: "ok", min: 1, why: "Senile purpura on the forearms is a mimic, unlike grip marks on the upper arms.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Weight, albumin, electrolytes, urea", tier: 2, tat: 60, a: "Albumin 28; urea raised.", k: "key", why: "These document neglect and dehydration.", sec: "invest" },
        { t: "Cognitive screen", tier: 1, tat: 10, a: "Moderate dementia.", k: "key", why: "A cognitive screen informs capacity, and dementia raises the risk of neglect and financial abuse.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "What do these findings suggest?", sec: "glance",
        teach: "Suspect abuse with delay in care, stories that differ or do not fit, unexplained bruises, malnutrition, pressure sores or missing money; a carer who answers for the patient is a behavioural clue. Cognitive impairment raises the risk.",
        options: [
          { t: "Suspected abuse: physical (grip marks), neglect (weight loss, sore) and possible financial abuse", ok: true, why: "Grip marks, neglect and a land transfer in dementia are classic warning signs.", ref: "Merck" },
          { t: "Falls from dementia: nothing more to do", ok: false, harm: 25, pit: "all-falls", why: "Grip marks on the upper arms do not fit falls, and neglect signs are present." },
          { t: "Normal ageing", ok: false, harm: 20, why: "Pressure sores, weight loss and grip marks are not normal ageing." },
          { t: "Senile purpura explains everything", ok: false, harm: 15, why: "Forearm purpura is a mimic, but grip marks on the upper arms are not." }
        ] },
      { type: "choose", tag: "Mimics", q: "Which could mimic abuse here?", sec: "ddx",
        teach: "Mimics: genuine falls (consistent story), bruising from anticoagulants, steroids or thin skin (forearm senile purpura), dementia-related weight loss, and self-neglect from depression.",
        options: [
          { t: "Bruising from anticoagulants, steroids or thin skin, and dementia-related weight loss", ok: true, why: "These are the mimics to check before concluding abuse.", ref: "Chapter" },
          { t: "None: abuse is certain", ok: false, harm: 10, why: "Mimics are excluded, though they do not explain grip marks." },
          { t: "Only infection", ok: false, harm: 10, why: "Infection is not the listed mimic for these findings." },
          { t: "Mongolian spots", ok: false, harm: 10, why: "Mongolian spots are a birthmark in infants, not a finding in older adults." }
        ] },
      { type: "choose", tag: "Interview", q: "Her son will not leave her side. What do you do?", sec: "manage",
        teach: "Interview the older person alone, ask directly, and document in their own words. Interviewing with the carer present leads to silence.",
        options: [
          { t: "Find a way to see her alone and ask her directly", ok: true, why: "She may not speak freely with her son present.", ref: "Merck" },
          { t: "Interview her with her son translating", ok: false, harm: 20, pit: "carer-present", why: "Interviewing with the carer present silences her." },
          { t: "Skip the interview because she has dementia", ok: false, harm: 15, why: "People with dementia can often still say what happens to them." },
          { t: "Accuse the son immediately", ok: false, harm: 15, why: "Assess calmly first; confrontation can increase danger." }
        ] },
      { type: "choose", tag: "Capacity", q: "Alone, she says she is frightened but wants to stay at home. Her land papers were signed 'with her thumb'.", sec: "manage",
        teach: "Assess capacity: a competent person may decline help, so respect her choice, offer follow-up and a safety plan. With dementia and a land transfer, assess capacity and involve the authorities.",
        options: [
          { t: "Assess her capacity for this decision; involve the authorities about the land transfer", ok: true, why: "A land transfer in dementia needs a capacity assessment and help from the authorities.", ref: "Chapter (local adaptation)" },
          { t: "Ignore her wishes and remove her from home immediately", ok: false, harm: 15, why: "Respect a competent person's wishes; act on danger with the team." },
          { t: "Accept the land transfer as a family matter", ok: false, harm: 20, why: "Financial abuse is a type of elder abuse and needs action." },
          { t: "Leave capacity to the son to judge", ok: false, harm: 15, why: "The clinician assesses capacity, not the possible abuser." }
        ] },
      { type: "choose", tag: "Document", q: "How do you document?", sec: "invest",
        teach: "Full skin examination with a body map and photographs; document her words and the findings.",
        options: [
          { t: "A body map and photographs, her own words, weight and blood results", ok: true, why: "Clear documentation supports protection and any legal action.", ref: "Merck" },
          { t: "'Bruises, likely falls'", ok: false, harm: 15, pit: "all-falls", why: "Writing 'falls' without evidence hides the abuse." },
          { t: "Nothing, to avoid trouble for the family", ok: false, harm: 20, why: "Without records she cannot be protected." },
          { t: "Only the son's account", ok: false, harm: 15, why: "Her own words are what matter." }
        ] },
      { type: "choose", tag: "Safety", q: "She is dehydrated with a pressure sore. Where is she safest tonight?", sec: "manage",
        teach: "Safety first: treat injuries and admit if unsafe at home. Involve the social worker, trusted family and the police or authorities when needed.",
        options: [
          { t: "Admit her for fluids, nutrition and pressure care, and involve the social worker", ok: true, why: "She is dehydrated and neglected; admission treats her and buys time to plan.", ref: "Chapter (expert opinion)" },
          { t: "Send her home with oral fluids", ok: false, harm: 20, why: "She is unsafe at home while neglect and abuse are assessed." },
          { t: "Refer only to the police, without treatment", ok: false, harm: 15, why: "Her dehydration and sore need treatment now." },
          { t: "Leave her in the OPD corridor until her son decides", ok: false, harm: 15, why: "Her safety is decided by the team, not the possible abuser." }
        ] },
      { type: "choose", tag: "Carer", q: "Her son breaks down: he cares for her alone, drinks every night and has no help.", sec: "patho",
        teach: "Carer strain, alcohol, mental illness and financial dependence are risk factors. Support carers with respite and home help, and treat carer depression or alcohol use, while keeping her safe.",
        options: [
          { t: "Offer him support (respite, home help, help with alcohol) while keeping her safe", ok: true, why: "Ignoring carer strain lets neglect continue; supporting him protects her.", ref: "Merck" },
          { t: "Ignore his problems: he is not the patient", ok: false, harm: 15, pit: "ignore-carer", why: "Carer strain drives neglect; ignoring it means it continues." },
          { t: "Tell him he is a bad son", ok: false, harm: 15, why: "Blame does not keep her safe; support and safeguarding do." },
          { t: "Send her home with him since he is sorry", ok: false, harm: 20, why: "An apology does not make her safe; a plan does." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Before discharge, what follow-up is planned?", sec: "followup",
        teach: "Planned home visits by health workers check safety; gewog officials and trusted family can help protect assets.",
        options: [
          { t: "Planned home visits by health workers, with trusted family and gewog officials involved", ok: true, why: "Home visits check her safety after discharge.", ref: "Chapter (expert opinion)" },
          { t: "No follow-up once she is rehydrated", ok: false, harm: 20, why: "The risks at home remain after rehydration." },
          { t: "Follow-up only if the son asks", ok: false, harm: 15, why: "A possible abuser should not control follow-up." },
          { t: "A sedative to help her settle at home", ok: false, harm: 15, why: "Avoid unnecessary sedatives in dementia; over-sedation is itself a form of abuse." }
        ] }
    ],
    debrief: "<ul><li>Warning signs: grip marks, bruises of different ages, weight loss, pressure sores, missing money or land, carer answering for her.</li><li>Exclude mimics (purpura, anticoagulants, dementia weight loss).</li><li>See her alone; assess capacity; document her words, body map, photographs.</li><li>Admit if unsafe; social worker, authorities for financial abuse; support the carer; home visits.</li></ul>"
  });

  /* ===================== 2. Procedural sedation in a child ===================== */
  add({
    id: "sedation-forearm-child", chapter: "procedural-sedation", chapterTitle: "Procedural sedation and analgesia",
    title: "He ate two hours ago", teaser: "A 6-year-old has a displaced forearm fracture that needs reducing now. He ate two hours ago. Ketamine is ready — but who watches his airway while you pull?", specialty: "Emergency medicine", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Separate Eyes on the Airway", diagnosis: "Ketamine sedation for fracture reduction in a child",
    patient: "Boy, 6 years, 20 kg", setting: "District hospital emergency room",
    vitals: { Pulse: "110", RR: "22", SpO2: "99%", Weight: "20 kg" }, start: 60, target: 14,
    decay: { grace: 9, every: 4, drop: 3, why: "A displaced fracture with a pale hand cannot wait long." },
    objectives: [
      { t: "Assess, decide on fasting and choose the right sedation level", stages: [1, 2, 3] },
      { t: "Dose ketamine correctly with the right team and monitoring", stages: [4, 5] },
      { t: "Manage airway problems and discharge safely", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "operator-monitors", t: "The operator also monitoring the sedation." },
      { id: "dose-error", t: "A tenfold dose error." },
      { id: "delay-fasting", t: "Delaying an urgent procedure for strict fasting." }
    ],
    intro: "<p>A <b>6-year-old boy (20 kg)</b> fell from a tree. His <b>forearm is displaced</b> and needs reducing now. He <b>ate 2 hours ago</b>. You plan ketamine sedation.</p>",
    stages: [
      { type: "history", q: "Pre-sedation assessment.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medical history, previous anaesthesia, allergies", a: "Healthy (ASA I); no problems before; no allergies.", k: "key", min: 1, why: "ASA grade and previous problems decide who should sedate.", sec: "presentation" },
        { t: "Airway: snoring, tonsils, small jaw", a: "<b>No snoring; normal airway.</b>", k: "key", min: 1, why: "A difficult airway means an anaesthetist instead.", sec: "ddx" },
        { t: "Last food and drink", a: "<b>Rice 2 hours ago.</b>", k: "key", min: 1, why: "Fasting is weighed against the urgency of the procedure.", sec: "conflicts" },
        { t: "Consent and explanation to child and parent", a: "Mother agrees; the boy is told what will happen.", k: "ok", min: 1, why: "Consent and explanation are part of the assessment.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Who sedates", q: "He is ASA I with a normal airway. Can he be sedated in the ED?", sec: "ddx",
        teach: "ASA III–V, infants and difficult airways go to an anaesthetist. A healthy child with a normal airway can be sedated in the ED by a trained team.",
        options: [
          { t: "Yes: a healthy ASA I child with a normal airway can be sedated in the ED by a trained team", ok: true, why: "ED sedation suits healthy children with normal airways.", ref: "Chapter (expert opinion); NICE CG112" },
          { t: "No: every child needs an anaesthetist", ok: false, harm: 5, why: "Trained ED teams can sedate healthy children with normal airways." },
          { t: "Yes, even if he had a difficult airway", ok: false, harm: 20, why: "A difficult airway needs an anaesthetist." },
          { t: "No sedation: just pull it", ok: false, harm: 20, why: "Reducing a fracture without sedation or analgesia is cruel and unsafe." }
        ] },
      { type: "choose", tag: "Fasting", q: "He ate 2 hours ago. The procedure is urgent.", sec: "conflicts",
        teach: "Strict 6-hour fasting is an old rule. Fasting is risk-based; urgent procedures should not be delayed. Fasting is not needed for minimal sedation, nitrous oxide or moderate sedation with verbal contact.",
        options: [
          { t: "Weigh the risk and proceed with ketamine because it is urgent; keep the airway ready", ok: true, why: "Urgent procedures are not delayed for strict fasting; ketamine preserves airway reflexes.", ref: "Chapter (expert opinion); NICE CG112" },
          { t: "Wait 6 hours whatever happens", ok: false, harm: 15, pit: "delay-fasting", why: "A strict 6-hour wait delays an urgent reduction." },
          { t: "Give a general anaesthetic without an anaesthetist", ok: false, harm: 25, why: "General anaesthesia needs an anaesthetist." },
          { t: "Make him vomit first", ok: false, harm: 20, why: "Inducing vomiting is not recommended and distresses the child." }
        ] },
      { type: "choose", tag: "Drug", q: "Which sedation suits a painful fracture reduction?", sec: "patho",
        teach: "For painful procedures: nitrous oxide and/or oral or intranasal midazolam; if unsuitable, ketamine IV or IM, plus local anaesthetic. Ketamine gives dissociative sedation with analgesia and usually preserves airway reflexes.",
        options: [
          { t: "Ketamine IV, with local anaesthetic where possible", ok: true, why: "Ketamine gives analgesia and amnesia and usually preserves airway reflexes.", ref: "NICE CG112" },
          { t: "Chloral hydrate", ok: false, harm: 10, why: "Chloral hydrate is for painless imaging, not a painful reduction." },
          { t: "IV midazolam alone, repeated quickly until he is still", ok: false, harm: 20, why: "Stacking midazolam causes oversedation without analgesia." },
          { t: "Propofol given by the orthopaedic surgeon", ok: false, harm: 20, why: "Propofol needs anaesthetic-level skills and a separate sedationist." }
        ] },
      { type: "choose", tag: "Dose", q: "Ketamine IV for 20 kg?", sec: "drugs",
        teach: "Ketamine IV 1–1.5 mg/kg (20 kg = 20–30 mg) or IM 4 mg/kg; titrate. Side effects: laryngospasm, vomiting, emergence reactions.",
        options: [
          { t: "20–30 mg IV (1–1.5 mg/kg)", ok: true, why: "1–1.5 mg/kg for 20 kg is 20–30 mg.", ref: "Chapter (expert opinion)" },
          { t: "200–300 mg IV", ok: false, harm: 30, pit: "dose-error", why: "That is a tenfold overdose." },
          { t: "2–3 mg IV", ok: false, harm: 15, pit: "dose-error", why: "That is a tenfold underdose." },
          { t: "80 mg IV", ok: false, harm: 20, why: "4 mg/kg is the IM dose, not the IV dose." }
        ] },
      { type: "choose", tag: "Team and kit", multi: true, q: "Before you start. Select all that apply.", sec: "manage",
        teach: "A separate trained person monitors the sedation while the operator does the procedure. Equipment: oxygen, suction, bag-mask, airway adjuncts, SpO₂ monitoring and reversal drugs. Monitor depth, breathing, SpO₂ and heart rate.",
        options: [
          { t: "A separate trained person monitors him", ok: true, why: "An operator who is also monitoring misses hypoxia.", ref: "NICE CG112" },
          { t: "Oxygen, suction, bag-mask and airway adjuncts ready", ok: true, why: "Airway rescue kit must be at hand before sedation." },
          { t: "Pulse oximeter on; breathing and depth watched", ok: true, why: "Moderate and deeper sedation needs SpO₂ and breathing monitoring." },
          { t: "You reduce the fracture and watch the monitor yourself", ok: false, harm: 25, pit: "operator-monitors", why: "The operator cannot watch the airway while pulling a fracture." }
        ] },
      { type: "choose", tag: "Laryngospasm", q: "During the reduction he develops stridor and his SpO₂ falls: laryngospasm.", sec: "scenarios",
        teach: "Laryngospasm on ketamine: jaw thrust and CPAP with the bag-mask; suxamethonium if it persists (expert opinion).",
        options: [
          { t: "Jaw thrust and CPAP with the bag-mask; call for help if it persists", ok: true, why: "Jaw thrust and CPAP break most laryngospasm.", ref: "Chapter (expert opinion)" },
          { t: "Give more ketamine", ok: false, harm: 25, why: "More ketamine does not treat laryngospasm." },
          { t: "Carry on with the reduction", ok: false, harm: 25, why: "The airway comes first: stop and treat the laryngospasm." },
          { t: "Give naloxone", ok: false, harm: 15, why: "Naloxone reverses opioids; ketamine laryngospasm needs airway manoeuvres." }
        ] },
      { type: "choose", tag: "Another child", q: "A different child: SpO₂ falls to 85% after midazolam and fentanyl.", sec: "scenarios",
        teach: "Stimulate, jaw thrust, oxygen, bag-mask, and naloxone (10 micrograms/kg, maximum 0.4 mg) for opioid reversal; flumazenil for benzodiazepine reversal.",
        options: [
          { t: "Stimulate, jaw thrust, oxygen, bag-mask, and naloxone 10 micrograms/kg", ok: true, why: "Airway support plus opioid reversal treats sedation-related hypoxia.", ref: "Chapter" },
          { t: "Give more fentanyl for comfort", ok: false, harm: 30, why: "More opioid worsens respiratory depression." },
          { t: "Naloxone 10 mg/kg", ok: false, harm: 25, pit: "dose-error", why: "Naloxone is 10 micrograms/kg (maximum 0.4 mg), not milligrams." },
          { t: "Wait for it to improve", ok: false, harm: 25, why: "SpO₂ of 85% needs immediate airway support." }
        ] },
      { type: "choose", tag: "Discharge", multi: true, q: "When can he go home? Select all that apply.", sec: "followup",
        teach: "Discharge criteria: normal vital signs, awake or at baseline, no pain or nausea, a responsible adult, and written advice.",
        options: [
          { t: "Normal vital signs and back to baseline", ok: true, why: "He must be fully recovered before discharge.", ref: "NICE CG112" },
          { t: "No pain or nausea", ok: true, why: "Pain or vomiting needs treatment before discharge." },
          { t: "A responsible adult and written advice", ok: true, why: "Someone must watch him at home with clear advice." },
          { t: "As soon as the reduction is done, even if drowsy", ok: false, harm: 20, why: "A drowsy child can obstruct his airway on the way home." }
        ] }
    ],
    debrief: "<ul><li>Assess: history, ASA, airway, fasting, consent; ASA III–V, infants, difficult airways → anaesthetist.</li><li>Fasting is risk-based; do not delay urgent procedures.</li><li>Painful procedures: N₂O/midazolam, else ketamine IV 1–1.5 mg/kg (IM 4 mg/kg) + local anaesthetic.</li><li>Separate monitor, airway kit, SpO₂. Laryngospasm: jaw thrust, CPAP. Opioid hypoxia: support + naloxone 10 µg/kg.</li><li>Discharge only when criteria are met.</li></ul>"
  });

  /* ===================== 3. Last days of life at home ===================== */
  add({
    id: "lastdays-home-phowa", chapter: "last-days-of-life", chapterTitle: "Care in the last days of life",
    title: "Home for the phowa", teaser: "A man with end-stage liver cancer is dying. His family wants him home for prayers and the phowa. Tonight he is restless and his breathing rattles. What will keep him comfortable?", specialty: "Palliative care", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Comfort to the End", diagnosis: "Care of a dying man in the last days of life",
    patient: "Man, 70 years", setting: "District hospital ward, then home",
    vitals: { Pulse: "112", BP: "92/58", RR: "26", Intake: "sips only" }, start: 50, target: 14,
    decay: { grace: 9, every: 4, drop: 3, why: "Uncontrolled symptoms in a dying man cause suffering every hour." },
    objectives: [
      { t: "Recognise dying and talk honestly", stages: [1, 2] },
      { t: "Find reversible causes and use the right drug for each symptom", stages: [3, 4, 5] },
      { t: "Choose the route, plan for home and support the family", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "im", t: "Giving medicines by IM injection." },
      { id: "missed-retention", t: "Missing urinary retention as a cause of agitation." },
      { id: "tests", t: "Investigations that will not change care." }
    ],
    intro: "<p>A <b>70-year-old man with end-stage liver cancer</b> has stopped eating, sleeps most of the day and his hands are mottled. His family wants him <b>home for prayers and the phowa</b>.</p>",
    stages: [
      { type: "exam", q: "Assess him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathing and colour", a: "<b>Irregular breathing; mottled hands and knees.</b>", k: "key", min: 1, why: "Breathing changes and mottling are signs of dying.", sec: "patho" },
        { t: "Bladder", a: "<b>Distended to the umbilicus.</b>", k: "key", min: 1, why: "Urinary retention is a reversible cause of agitation.", sec: "ddx" },
        { t: "Mouth", a: "Dry, coated tongue.", k: "ok", min: 1, why: "Mouth care relieves distress.", sec: "manage" },
        { t: "Secretions", a: "Rattling breathing when lying flat.", k: "ok", min: 1, why: "Noisy secretions distress families.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Recognise", q: "What is happening?", sec: "glance",
        teach: "Reduced intake, drowsiness, breathing changes and mottling suggest dying. Recognise it, talk honestly, agree an individual plan and review at least daily.",
        options: [
          { t: "He is dying: recognise it, talk honestly with the family and agree a plan", ok: true, why: "Recognising dying lets the family prepare and care focus on comfort.", ref: "NICE NG31" },
          { t: "He is just tired: carry on as usual", ok: false, harm: 20, why: "Unrecognised dying leads to poor communication and needless interventions." },
          { t: "Send him to ICU", ok: false, harm: 20, why: "ICU will not reverse end-stage cancer; comfort is the goal." },
          { t: "Order a CT to look for a cause", ok: false, harm: 15, pit: "tests", why: "Avoid investigations unlikely to change care." }
        ] },
      { type: "choose", tag: "Stop and continue", multi: true, q: "Review his care. Select all that apply.", sec: "manage",
        teach: "Stop what does not help; continue comfort. Assess physical, psychological, social and spiritual needs at least daily. Avoid tests that will not change care.",
        options: [
          { t: "Stop unhelpful medicines and routine blood tests", ok: true, why: "Tests and tablets that will not change care add burden.", ref: "NICE NG31" },
          { t: "Mouth care and sips as he wishes", ok: true, why: "Mouth care relieves thirst and distress." },
          { t: "Assess spiritual needs; involve a lama if the family wishes", ok: true, why: "Spiritual care is part of daily needs assessment." },
          { t: "Daily blood tests to monitor his liver", ok: false, harm: 15, pit: "tests", why: "Blood tests will not change his care now." }
        ] },
      { type: "choose", tag: "Agitation", q: "Tonight he is restless and pulling at his sheets. His bladder is distended.", sec: "ddx",
        teach: "Look for reversible causes of agitation first: urinary retention (catheter), pain, constipation, hyponatraemia or kidney failure.",
        options: [
          { t: "Catheterise him: urinary retention is a reversible cause", ok: true, why: "A distended bladder causes restlessness; a catheter relieves it.", ref: "NICE NG31" },
          { t: "Sedate him with midazolam straight away", ok: false, harm: 20, pit: "missed-retention", why: "Sedating without relieving the bladder leaves the cause untreated." },
          { t: "Restrain him in bed", ok: false, harm: 20, why: "Restraint distresses him and misses the cause." },
          { t: "Ignore it: restlessness is normal when dying", ok: false, harm: 15, pit: "missed-retention", why: "Reversible causes must be looked for first." }
        ] },
      { type: "choose", tag: "Symptoms", q: "Match the drug to the symptom. Which is right?", sec: "overview",
        teach: "Anticipatory medicines: morphine for pain or breathlessness, midazolam (benzodiazepine) for agitation, haloperidol (antipsychotic) for delirium or nausea, an anticholinergic (hyoscine, glycopyrronium or atropine) for distressing secretions.",
        options: [
          { t: "Morphine for pain; midazolam for agitation; haloperidol for delirium; an anticholinergic for secretions", ok: true, why: "Each symptom has its own first-line drug.", ref: "NICE NG31" },
          { t: "Haloperidol for pain", ok: false, harm: 15, why: "Morphine treats pain; haloperidol is for delirium and nausea." },
          { t: "Midazolam for secretions", ok: false, harm: 10, why: "An anticholinergic treats secretions." },
          { t: "Morphine for everything, in high doses", ok: false, harm: 20, why: "Each symptom needs its own drug; morphine is reduced in kidney failure." }
        ] },
      { type: "choose", tag: "Secretions", q: "His family is distressed by his rattling breathing.", sec: "scenarios",
        teach: "Reassure the family, reposition him, and give an anticholinergic for distressing secretions.",
        options: [
          { t: "Reassure the family, reposition him and give an anticholinergic", ok: true, why: "Repositioning and an anticholinergic reduce the rattle and the family's distress.", ref: "NICE NG31" },
          { t: "Deep suction every hour", ok: false, harm: 15, why: "Repeated deep suction distresses a dying patient." },
          { t: "IV fluids to loosen secretions", ok: false, harm: 15, why: "Extra fluid can increase secretions." },
          { t: "Tell the family he is choking", ok: false, harm: 15, why: "This frightens them; explain and reassure." }
        ] },
      { type: "choose", tag: "Route", q: "He cannot swallow. He has needed morphine 4 times today.", sec: "manage",
        teach: "Give medicines SC or IV, not IM. Use a syringe pump if more than 2–3 PRN doses are needed in 24 hours.",
        options: [
          { t: "SC medicines, and a syringe pump because he needs more than 2–3 doses a day", ok: true, why: "Four PRN doses in a day means a syringe pump; SC avoids painful injections.", ref: "NICE NG31" },
          { t: "IM injections every 4 hours", ok: false, harm: 15, pit: "im", why: "IM injections are painful; use SC." },
          { t: "Oral tablets crushed into his mouth", ok: false, harm: 15, why: "He cannot swallow; the SC route is used." },
          { t: "Stop morphine since he is sleepy", ok: false, harm: 15, why: "Pain still needs control; give it continuously by pump." }
        ] },
      { type: "choose", tag: "Hydration", q: "His son asks for a drip so he does not die thirsty.", sec: "conflicts",
        teach: "Clinically assisted hydration may help thirst or delirium but may not prolong life: offer a trial and review it.",
        options: [
          { t: "Discuss honestly; a hydration trial may help thirst, reviewed daily; mouth care continues", ok: true, why: "A trial with review respects the family while being honest about benefit.", ref: "NICE NG31" },
          { t: "Refuse all fluids flatly", ok: false, harm: 10, why: "A hydration trial may help some symptoms; discuss it." },
          { t: "Give 3 L a day to prolong his life", ok: false, harm: 15, why: "Hydration may not prolong life, and large volumes can cause distress." },
          { t: "Insert a feeding tube", ok: false, harm: 15, why: "A feeding tube adds burden in the last days." }
        ] },
      { type: "choose", tag: "Home", multi: true, q: "The family takes him home for the phowa. What do they need? Select all that apply.", sec: "glance",
        teach: "Many Bhutanese families prefer death at home with prayers and the phowa: plan the medicines, teach the family and give contact numbers. Home teams can run SC syringe drivers.",
        options: [
          { t: "Anticipatory medicines and a plan for giving them", ok: true, why: "Medicines at home prevent crises at night.", ref: "Chapter (local adaptation)" },
          { t: "Family teaching and contact numbers", ok: true, why: "The family knows what to expect and whom to call." },
          { t: "Bereavement support afterwards", ok: true, why: "Bereavement support is part of follow-up." },
          { t: "An ambulance on standby to bring him back for CPR", ok: false, harm: 15, why: "CPR is not the plan for an expected death at home." }
        ] }
    ],
    debrief: "<ul><li>Recognise dying; talk honestly; review daily; stop what does not help.</li><li>Reversible agitation: urinary retention, pain, constipation.</li><li>Morphine (pain, breathlessness), midazolam (agitation), haloperidol (delirium), anticholinergic (secretions).</li><li>SC not IM; syringe pump if more than 2–3 PRN doses a day; hydration trial with review.</li><li>Home with prayers: medicines, teaching, numbers, bereavement support.</li></ul>"
  });

  /* ===================== 4. Breathlessness in advanced cancer ===================== */
  add({
    id: "breathless-lungca-fan", chapter: "palliative-breathlessness", chapterTitle: "Breathlessness in advanced illness",
    title: "Saturations are fine, but she can't breathe", teaser: "A woman with advanced lung cancer is terrified and breathless at rest. Her SpO₂ is 95%. The family asks for oxygen and fears morphine. What actually helps?", specialty: "Palliative care", hue: 175, level: 3, diff: 5, band: 6,
    badge: "Fan, Position, Morphine", diagnosis: "Refractory breathlessness in advanced lung cancer",
    patient: "Woman, 62 years", setting: "District hospital ward",
    vitals: { Pulse: "104", RR: "28", SpO2: "95% on air", Anxiety: "severe" }, start: 55, target: 12,
    decay: { grace: 7, every: 4, drop: 3, why: "Untreated breathlessness and panic feed each other." },
    objectives: [
      { t: "Look for reversible causes first", stages: [1] },
      { t: "Use the fan and position; give oxygen only for hypoxaemia", stages: [2, 3] },
      { t: "Use low-dose morphine and treat panic", stages: [4, 5, 6, 7] }
    ],
    pitfalls: [
      { id: "oxygen-all", t: "Oxygen for everyone, whatever the saturation." },
      { id: "withhold-morphine", t: "Withholding morphine out of fear." }
    ],
    intro: "<p>A <b>62-year-old woman with advanced lung cancer</b> is breathless at rest and frightened. Her <b>SpO₂ is 95% on air</b>. Her family asks for oxygen and says morphine will 'stop her breathing'.</p>",
    stages: [
      { type: "exam", q: "Look for reversible causes.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest: effusion, wheeze, crackles", a: "Clear chest; no effusion; no wheeze.", k: "key", min: 1, why: "An effusion, infection or bronchospasm would be treated directly.", sec: "overview" },
        { t: "Pallor and oedema", a: "Not pale; no oedema.", k: "key", min: 1, why: "Anaemia and oedema are reversible causes.", sec: "overview" },
        { t: "SpO₂", a: "<b>95% on air.</b>", k: "key", min: 1, why: "Oxygen is for hypoxaemia only.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Reversible?", q: "No effusion, infection, anaemia, oedema or wheeze. What next?", sec: "overview",
        teach: "Treat reversible causes (drain an effusion, diuretic for oedema, antibiotic for infection, transfusion for anaemia, bronchodilator for bronchospasm). When none is found, treat the breathlessness itself.",
        options: [
          { t: "Treat the breathlessness itself, as no reversible cause is found", ok: true, why: "With causes excluded, symptom treatment is the goal.", ref: "Chapter (expert opinion)" },
          { t: "Drain her chest anyway", ok: false, harm: 20, why: "There is no effusion to drain." },
          { t: "Give a blood transfusion", ok: false, harm: 15, why: "She is not anaemic, so a transfusion will not help." },
          { t: "Order a CT to search further", ok: false, harm: 10, why: "Investigate only if it changes management." }
        ] },
      { type: "choose", tag: "First steps", multi: true, q: "Simple measures. Select all that apply.", sec: "manage",
        teach: "A fan to the face and positioning (sitting upright) are the first non-drug measures.",
        options: [
          { t: "A hand-held fan blowing on her face", ok: true, why: "Air on the face reduces the sensation of breathlessness.", ref: "Merck" },
          { t: "Sit her upright", ok: true, why: "Sitting upright eases breathing." },
          { t: "Lie her flat to rest", ok: false, harm: 10, why: "Lying flat worsens breathlessness." },
          { t: "Close the windows to keep the room warm and still", ok: false, harm: 5, why: "Moving air helps; a fan is recommended." }
        ] },
      { type: "choose", tag: "Oxygen", q: "Her SpO₂ is 95%. The family asks for oxygen.", sec: "conflicts",
        teach: "Do not start oxygen routinely unless she is hypoxaemic; it has no benefit if she is not hypoxic. A fan is the alternative.",
        options: [
          { t: "No oxygen: she is not hypoxaemic; use the fan and explain why", ok: true, why: "Oxygen helps only hypoxaemia; a fan helps breathlessness.", ref: "NICE NG31" },
          { t: "High-flow oxygen at 15 L/min", ok: false, harm: 15, pit: "oxygen-all", why: "Oxygen does not help breathlessness without hypoxaemia." },
          { t: "Oxygen to keep the family happy", ok: false, harm: 10, pit: "oxygen-all", why: "Routine oxygen without hypoxaemia brings no benefit." },
          { t: "Intubate and ventilate", ok: false, harm: 30, why: "Invasive ventilation does not fit advanced cancer care goals." }
        ] },
      { type: "choose", tag: "Morphine", q: "Her family fears morphine will stop her breathing.", sec: "glance",
        teach: "Low-dose morphine relieves breathlessness without harmful respiratory depression. It blunts the brain's response to CO₂ and oxygen changes and reduces anxiety. Families often fear it; explain that it is safe at these doses.",
        options: [
          { t: "Explain that low-dose morphine relieves breathlessness safely, and start it", ok: true, why: "Low-dose morphine eases breathlessness without harmful respiratory depression.", ref: "Merck" },
          { t: "Agree to avoid morphine", ok: false, harm: 20, pit: "withhold-morphine", why: "Withholding morphine leaves her suffering." },
          { t: "Give a high dose to make sure it works", ok: false, harm: 20, why: "Low doses are used for breathlessness." },
          { t: "Wait until she is dying to use it", ok: false, harm: 15, pit: "withhold-morphine", why: "Morphine helps breathlessness now, not only in the last hours." }
        ] },
      { type: "choose", tag: "Panic", q: "She has panic attacks with the breathlessness.", sec: "scenarios",
        teach: "Benzodiazepines (lorazepam or midazolam) are used for anxiety with breathlessness; lorazepam sublingually for panic.",
        options: [
          { t: "A benzodiazepine (lorazepam sublingual) for the panic", ok: true, why: "Benzodiazepines relieve the anxiety that worsens breathlessness.", ref: "Merck" },
          { t: "Tell her to calm down", ok: false, harm: 10, why: "Panic with breathlessness needs treatment." },
          { t: "Salbutamol for the panic", ok: false, harm: 10, why: "There is no bronchospasm; salbutamol does not treat panic." },
          { t: "Oxygen for the panic", ok: false, harm: 10, pit: "oxygen-all", why: "She is not hypoxaemic; oxygen does not treat panic." }
        ] },
      { type: "choose", tag: "Already on opioids", q: "A different patient is already on regular morphine for pain and now becomes breathless.", sec: "drugs",
        teach: "For a patient already on opioids, the morphine dose for breathlessness is often double the usual dose. Watch for nausea, constipation and sedation.",
        options: [
          { t: "The breathlessness dose is often double the usual dose", ok: true, why: "Opioid-tolerant patients need larger doses to relieve breathlessness.", ref: "Merck" },
          { t: "Stop the morphine", ok: false, harm: 20, why: "Stopping leaves both pain and breathlessness untreated." },
          { t: "Give the same tiny starting dose as an opioid-naive patient", ok: false, harm: 10, why: "Opioid-tolerant patients need more." },
          { t: "Switch to oxygen alone", ok: false, harm: 10, pit: "oxygen-all", why: "Oxygen helps only hypoxaemia." }
        ] },
      { type: "choose", tag: "Side effects", q: "Which side effects should you plan for when starting morphine?", sec: "complications",
        teach: "Opioid side effects: nausea, constipation and sedation. Plan for them, and review daily.",
        options: [
          { t: "Nausea, constipation and sedation: plan for them and review daily", ok: true, why: "Anticipating these keeps her comfortable and on treatment.", ref: "Merck" },
          { t: "Respiratory arrest at low doses", ok: false, harm: 10, why: "Low-dose morphine does not cause harmful respiratory depression." },
          { t: "None", ok: false, harm: 10, why: "Constipation and nausea are common and need planning." },
          { t: "Diarrhoea", ok: false, harm: 5, why: "Opioids cause constipation, not diarrhoea." }
        ] }
    ],
    debrief: "<ul><li>Reverse what you can: effusion, oedema, infection, anaemia, bronchospasm.</li><li>Fan to the face, sit upright.</li><li>Oxygen only if hypoxaemic.</li><li>Low-dose morphine is safe and effective; double the usual dose if already on opioids; benzodiazepine for panic.</li><li>Plan for nausea, constipation, sedation; review daily.</li></ul>"
  });

  /* ===================== 5. Malignant bowel obstruction ===================== */
  add({
    id: "mbo-ovarian-home", chapter: "malignant-bowel-obstruction", chapterTitle: "Malignant bowel obstruction",
    title: "Colic, vomiting, and a tube she hates", teaser: "A woman with advanced ovarian cancer has colic and large vomits. She is not fit for surgery and wants the nasogastric tube out. Which drugs, in what order?", specialty: "Palliative care", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Hyoscine, Then Octreotide", diagnosis: "Inoperable malignant bowel obstruction (ovarian cancer)",
    patient: "Woman, 58 years", setting: "District hospital ward",
    vitals: { Pulse: "100", BP: "104/66", Vomiting: "large, 4 times today", Abdomen: "distended" }, start: 55, target: 12,
    decay: { grace: 7, every: 4, drop: 3, why: "Colic and vomiting continue every hour without the right drugs." },
    objectives: [
      { t: "Decide between surgery and medical care, and exclude mimics", stages: [1, 2] },
      { t: "Use hyoscine first, then octreotide, with the right antiemetic", stages: [3, 4, 5] },
      { t: "Remove the NG tube and plan care at home", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stimulant", t: "Stimulant laxatives in complete obstruction." },
      { id: "metoclopramide", t: "Metoclopramide with colic or complete obstruction." },
      { id: "long-ng", t: "A long-term nasogastric tube." }
    ],
    intro: "<p>A <b>58-year-old woman with advanced ovarian cancer</b> has <b>colic and large vomits</b>. CT shows obstruction at several levels from peritoneal disease. She is <b>not fit for surgery</b>, has an <b>NG tube</b> she hates, and wants to go home.</p>",
    stages: [
      { type: "history", q: "Assess.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain: colicky or continuous", a: "<b>Colicky cramps</b> and a constant ache.", k: "key", min: 1, why: "Colic is bowel spasm; continuous pain comes from tumour or distension.", sec: "overview" },
        { t: "Bowels and medicines", a: "No stool for 5 days; on senna and codeine.", k: "key", min: 1, why: "Constipation and opioid ileus are mimics; stimulant laxatives cause colic.", sec: "ddx" },
        { t: "Her goals", a: "<b>'I want this tube out and to go home.'</b>", k: "key", min: 1, why: "Goals of care shape the plan.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Surgery?", q: "Obstruction at several levels from peritoneal disease; she is not fit for surgery.", sec: "conflicts",
        teach: "Fit patients with a single site may benefit from surgery or a stent. When surgery or a stent is not possible, use medical management: hyoscine, then octreotide, an antiemetic and a dexamethasone trial.",
        options: [
          { t: "Medical management: she is unfit, with obstruction at several levels", ok: true, why: "Surgery or a stent suits fit patients with a single site.", ref: "Chapter (expert opinion)" },
          { t: "Emergency laparotomy", ok: false, harm: 20, why: "Several sites of peritoneal disease in an unfit patient make surgery unsuitable." },
          { t: "Daily CT scans", ok: false, harm: 10, why: "CT is only for when surgery or a stent is considered." },
          { t: "Nil by mouth with the NG tube for weeks", ok: false, harm: 15, pit: "long-ng", why: "A long-term NG tube is uncomfortable; octreotide usually avoids it." }
        ] },
      { type: "choose", tag: "Mimics", q: "Before blaming the tumour, what else should you check?", sec: "ddx",
        teach: "Exclude constipation or impaction (rectal examination), opioid ileus (drugs) and hypercalcaemia (calcium).",
        options: [
          { t: "Rectal examination for impaction, her opioids, and calcium", ok: true, why: "Impaction, opioid ileus and hypercalcaemia mimic obstruction and are treatable.", ref: "Chapter (expert opinion)" },
          { t: "Nothing: it is obviously the tumour", ok: false, harm: 10, why: "Treatable mimics are checked first." },
          { t: "A colonoscopy", ok: false, harm: 15, why: "Colonoscopy is not part of the work-up here." },
          { t: "Increase the senna", ok: false, harm: 20, pit: "stimulant", why: "Stimulant laxatives in complete obstruction cause colic." }
        ] },
      { type: "choose", tag: "First drug", q: "Her colic is the worst symptom. Which drug first?", sec: "glance",
        teach: "Hyoscine butylbromide SC is first line in obstructive bowel disorders; octreotide is added if not improved in 24 hours. Stop stimulant laxatives in complete obstruction.",
        options: [
          { t: "Hyoscine butylbromide SC, and stop the senna", ok: true, why: "Hyoscine is first line and relieves colic.", ref: "NICE NG31" },
          { t: "More senna to get things moving", ok: false, harm: 20, pit: "stimulant", why: "Stimulant laxatives worsen colic in complete obstruction." },
          { t: "Metoclopramide to push the bowel", ok: false, harm: 20, pit: "metoclopramide", why: "Avoid metoclopramide with colic or complete obstruction." },
          { t: "Octreotide alone first", ok: false, harm: 5, why: "Hyoscine is first line; octreotide is added after 24 hours if needed." }
        ] },
      { type: "choose", tag: "Day 2", q: "After 24 hours of hyoscine, the colic is better but large vomits continue.", sec: "manage",
        teach: "Add octreotide if not improved in 24 hours: it reduces secretions, and with antiemetics usually avoids NG suction.",
        options: [
          { t: "Add octreotide to reduce secretions", ok: true, why: "Octreotide is added if not improved in 24 hours.", ref: "NICE NG31; Merck" },
          { t: "Stop all drugs and keep the NG tube", ok: false, harm: 15, pit: "long-ng", why: "Octreotide usually avoids NG suction." },
          { t: "Double the senna", ok: false, harm: 20, pit: "stimulant", why: "Stimulant laxatives cause colic in obstruction." },
          { t: "Add metoclopramide", ok: false, harm: 15, pit: "metoclopramide", why: "Metoclopramide is avoided with colic or complete obstruction." }
        ] },
      { type: "choose", tag: "Nausea", q: "Which antiemetic, and is there anything else to try?", sec: "manage",
        teach: "Haloperidol for nausea; a dexamethasone trial may relieve obstruction temporarily; morphine for pain.",
        options: [
          { t: "Haloperidol for nausea, a dexamethasone trial, and morphine for pain", ok: true, why: "These are the chapter's drugs for nausea, the obstruction and pain.", ref: "Merck" },
          { t: "Metoclopramide for nausea", ok: false, harm: 15, pit: "metoclopramide", why: "Avoid metoclopramide with colic or complete obstruction." },
          { t: "No antiemetic: vomiting is expected", ok: false, harm: 10, why: "Nausea should be treated." },
          { t: "Stop her pain relief", ok: false, harm: 15, why: "Morphine for pain continues." }
        ] },
      { type: "choose", tag: "NG tube", q: "She asks again to have the NG tube removed.", sec: "scenarios",
        teach: "Start octreotide, then remove the NG tube; a long-term NG tube causes discomfort.",
        options: [
          { t: "Remove it now that octreotide controls the secretions", ok: true, why: "Octreotide makes NG suction usually unnecessary, as she wishes.", ref: "Chapter" },
          { t: "Keep it until she dies", ok: false, harm: 15, pit: "long-ng", why: "A long-term NG tube is uncomfortable and against her wishes." },
          { t: "Remove it and stop all drugs", ok: false, harm: 15, why: "Octreotide and the antiemetic are what allow the tube out." },
          { t: "Replace it with a larger tube", ok: false, harm: 15, why: "The aim is no tube, with secretions controlled by octreotide." }
        ] },
      { type: "choose", tag: "Home", q: "How can she go home?", sec: "populations",
        teach: "SC syringe pumps allow care at home; home palliative care teams can run them. Review daily and adjust the pump. Hyoscine butylbromide injection may need local procurement in Bhutan.",
        options: [
          { t: "SC syringe pump managed by the home palliative care team, reviewed daily", ok: true, why: "A syringe pump lets her drugs continue at home, as she wishes.", ref: "Chapter (local adaptation)" },
          { t: "She cannot go home while on injectable drugs", ok: false, harm: 15, why: "Home teams can run SC syringe drivers." },
          { t: "Home with oral tablets only", ok: false, harm: 15, why: "She is vomiting and cannot rely on tablets." },
          { t: "Home with the NG tube on free drainage", ok: false, harm: 15, pit: "long-ng", why: "The NG tube is not needed with octreotide." }
        ] }
    ],
    debrief: "<ul><li>Surgery or stent for fit patients with a single site; otherwise medical care.</li><li>Exclude impaction, opioid ileus, hypercalcaemia.</li><li>Hyoscine butylbromide SC first; add octreotide if no better in 24 h; haloperidol for nausea; dexamethasone trial; morphine for pain.</li><li>No stimulant laxatives; avoid metoclopramide with colic; octreotide lets the NG tube come out.</li><li>SC syringe pump at home with daily review.</li></ul>"
  });
})();
