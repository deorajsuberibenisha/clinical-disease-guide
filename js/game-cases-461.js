/* Clinical Quest cases, set 461 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: acute hearts, brains and drains.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "neck-pounding-teacher-29f",
   "chapter": "supraventricular-tachycardia",
   "chapterTitle": "Supraventricular tachycardia (AVNRT, AVRT)",
   "title": "Pounding in the neck",
   "teaser": "A 29-year-old teacher's heart began to race in the middle of a lesson. Her colleagues say it is panic. She carries a blue inhaler.",
   "specialty": "Cardiology / Emergency",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Inhaler",
   "diagnosis": "Supraventricular tachycardia in a woman with asthma",
   "patient": "Woman, 29 years, 55 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "188",
    "BP": "118/74",
    "SpO2": "98%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A very fast heart fills poorly, and the pressure can fall."
   },
   "objectives": [
    {
     "t": "Read the rhythm and judge stability",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Slow it safely in asthma",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next attack",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Her heart <b>started racing in one second</b>, 40 minutes ago, while she was teaching.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How it began, how it feels, fainting, chest pain, past attacks, lungs, drugs, pregnancy",
       "a": "<b>Began and felt regular from the first beat; pounding in the neck; no faint or chest pain; three short attacks before; asthma, with a night in hospital last winter; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "A sudden start and neck pounding point to a circuit in the heart. The asthma will change the drug.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Consciousness, skin, pulse, blood pressure, lungs, legs, thyroid",
       "a": "<b>Alert, warm, regular pulse 188; mild wheeze at both bases; no leg swelling; thyroid normal.</b>",
       "k": "key",
       "min": 1,
       "why": "No shock, faint, ischaemia or heart failure means there is time to treat in steps.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "12-lead ECG now",
       "tier": 1,
       "tat": 5,
       "a": "<b>Regular, narrow complexes at 188 a minute, with no clear P waves.</b>",
       "k": "key",
       "why": "Record it during the attack: it is the best evidence of the rhythm you will get.",
       "sec": "invest"
      },
      {
       "t": "Potassium, haemoglobin and TSH",
       "tier": 1,
       "tat": 30,
       "a": "<b>Potassium 4.1; haemoglobin 12.8; TSH normal.</b>",
       "k": "key",
       "why": "Salts and the thyroid can set off attacks, but do not delay treatment for them.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rhythm",
     "q": "Regular, narrow, 188 a minute, and it began in one second. What is this rhythm?",
     "sec": "ddx",
     "teach": "Sudden start + regular + narrow = SVT. Sinus tachycardia builds up slowly. Atrial fibrillation is irregular. Flutter with 2:1 block sits near 150. VT is wide.",
     "options": [
      {
       "t": "Supraventricular tachycardia",
       "ok": true,
       "why": "A sudden, regular, narrow rhythm with neck pounding fits a circuit through the AV node.",
       "ref": "SVT chapter, presentation and differential"
      },
      {
       "t": "Panic with sinus tachycardia",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Sinus rhythm speeds up gradually, and P waves can be seen."
      },
      {
       "t": "Atrial fibrillation",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Atrial fibrillation is irregular. This is perfectly regular."
      },
      {
       "t": "Ventricular tachycardia",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "VT is usually wide. Her complexes are narrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First step",
     "q": "She is alert with BP 118/74. What do you do first?",
     "sec": "manage",
     "teach": "Stable: modified Valsalva first. Blow into a 10 mL syringe for 15 seconds, and then lie flat with the legs raised.",
     "options": [
      {
       "t": "Modified Valsalva: blow hard, then lie flat with the legs raised",
       "ok": true,
       "why": "It is quick and free, has no drug risk, and is the first step when stable.",
       "ref": "SVT chapter, glance and manage"
      },
      {
       "t": "Electric shock at once",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "A shock is for shock, faint, ischaemia or heart failure. She has none."
      },
      {
       "t": "Reassure her and send her home",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The heart is still at 188, and a treatable rhythm would be missed."
      },
      {
       "t": "Press both carotid arteries together",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Pressing both can cut the blood supply to the brain. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Two good attempts fail. She is still wheezing slightly. Which drug now?",
     "sec": "populations",
     "teach": "The usual next step is adenosine 6 mg fast IV, then 12, then 18 mg. In asthma it can close the airways: use verapamil. Verapamil 5 mg IV slowly over 2–3 minutes is STANDARD.",
     "options": [
      {
       "t": "Verapamil 5 mg IV slowly, with the monitor on",
       "ok": true,
       "why": "It slows the AV node without tightening the airways, which makes it the choice in asthma.",
       "ref": "SVT chapter, populations; dose STANDARD"
      },
      {
       "t": "Adenosine 6 mg fast IV",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is right for most patients, but it can bring on bronchospasm in asthma."
      },
      {
       "t": "Verapamil 50 mg IV",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That is ten times the dose. The heart may stop and the pressure collapse."
      },
      {
       "t": "Propranolol IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Beta-blockers can set off a severe asthma attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger",
     "multi": true,
     "q": "Which findings would make you shock her at once, synchronised? Select all.",
     "sec": "manage",
     "teach": "Unstable means shock, syncope, ischaemia or heart failure. Then use synchronised DC cardioversion, with sedation if she is awake (STANDARD).",
     "options": [
      {
       "t": "BP 70/40 with cold skin",
       "ok": true,
       "why": "Shock means the fast rhythm is failing the circulation.",
       "ref": "SVT chapter, manage"
      },
      {
       "t": "She faints on the trolley",
       "ok": true,
       "why": "Syncope means the brain is not getting enough blood.",
       "ref": "SVT chapter, manage"
      },
      {
       "t": "Lungs filling with fluid",
       "ok": true,
       "why": "Heart failure caused by the rhythm needs the rhythm to stop now.",
       "ref": "SVT chapter, manage"
      },
      {
       "t": "Heart rate over 180 alone",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "The number alone does not make her unstable. Look at the patient."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Fear is expected, and it is not a sign of poor blood flow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "She is back in normal rhythm at 82. This is her fourth attack this year. What do you advise?",
     "sec": "manage",
     "teach": "Repeat the ECG to look for pre-excitation. Ablation cures about 95%. If she is pre-excited and develops atrial fibrillation, AV-node blockers are dangerous.",
     "options": [
      {
       "t": "Repeat the ECG and refer her for catheter ablation",
       "ok": true,
       "why": "A resting ECG may show a hidden pathway, and ablation succeeds in about 95%.",
       "ref": "SVT chapter, investigations and manage"
      },
      {
       "t": "Nothing, because it has stopped",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Four attacks a year will go on, and a cure exists."
      },
      {
       "t": "Warfarin for life",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This rhythm by itself does not need a blood thinner. STANDARD."
      },
      {
       "t": "Metoprolol twice daily for life",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "She has asthma, and ablation avoids a lifelong drug that may harm her."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden + regular + narrow = supraventricular tachycardia.</b></li><li>Decide stable or unstable before you choose a treatment.</li><li>Ask about asthma before adenosine; use verapamil instead.</li><li>Record the ECG both during and after the attack.</li></ul>"
  });

  add({
   "id": "dropped-cup-driver-66m",
   "chapter": "transient-ischaemic-attack",
   "chapterTitle": "Transient ischaemic attack (TIA)",
   "title": "It has gone now, doctor",
   "teaser": "A 66-year-old driver dropped his cup and could not find his words. Twenty minutes later he was normal, and he wants to go back to work.",
   "specialty": "Neurology / Emergency",
   "hue": 215,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet Warning",
   "diagnosis": "Transient ischaemic attack from a tight left carotid artery",
   "patient": "Man, 66 years, 70 kg",
   "setting": "Hospital outpatient department",
   "vitals": {
    "BP": "164/92",
    "Pulse": "76",
    "Glucose": "118 mg/dL",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The highest risk of a full stroke is in the next few days."
   },
   "objectives": [
    {
     "t": "Recognise the warning",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start treatment today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find and fix the source",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>For 20 minutes his <b>right hand was weak and his words would not come</b>. Now he is normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact onset, how it spread, duration, headache, jerking, awareness, past attacks, smoking, drugs, bleeding",
       "a": "<b>All at once, no spread, no jerks or headache; awake throughout; one minute of blindness in the left eye last week; smokes 15 a day; no blood thinner; no bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Loss of function all at once suggests a blocked artery. The left eye and the right hand both point to the left carotid.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speech, face, arms, legs, vision, pulse, heart, neck",
       "a": "<b>All normal now; pulse regular; a soft whoosh over the left side of the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination is expected, and does not rule this out.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Capillary glucose",
       "tier": 1,
       "tat": 2,
       "a": "<b>118 mg/dL (6.6 mmol/L).</b>",
       "k": "key",
       "why": "Low sugar copies a stroke, so check it at once.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm at 76.</b>",
       "k": "key",
       "why": "Atrial fibrillation would change the treatment to a blood thinner.",
       "sec": "invest"
      },
      {
       "t": "Brain scan",
       "tier": 2,
       "tat": 45,
       "a": "<b>No bleeding and no visible stroke.</b>",
       "k": "key",
       "why": "MRI with diffusion is best. CT is for suspected bleeding or patients on blood thinners.",
       "sec": "invest"
      },
      {
       "t": "Carotid ultrasound",
       "tier": 2,
       "tat": 30,
       "a": "<b>Left carotid narrowed by 80%; right 30%.</b>",
       "k": "key",
       "why": "This is the source, and it can be repaired.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "His examination is now normal. What happened?",
     "sec": "ddx",
     "teach": "TIA: sudden loss, all at once, usually minutes. Migraine aura spreads slowly. A seizure adds jerks or shaking. Low sugar is excluded by the glucose.",
     "options": [
      {
       "t": "A transient ischaemic attack",
       "ok": true,
       "why": "Sudden loss of speech and hand power, with a normal glucose and full recovery.",
       "ref": "TIA chapter, presentation and differential"
      },
      {
       "t": "Migraine aura",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "An aura spreads over minutes and often adds bright or zigzag lights."
      },
      {
       "t": "A focal seizure",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "There was no jerking, and he remained aware."
      },
      {
       "t": "Tiredness from driving",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Tiredness does not take away words and hand power within a second."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "The scan shows no bleeding. What does he swallow today?",
     "sec": "manage",
     "teach": "Aspirin 300 mg at once, unless he has a bleeding disorder or takes a blood thinner. Then aspirin with clopidogrel for about 21 days, then clopidogrel alone.",
     "options": [
      {
       "t": "Aspirin 300 mg now",
       "ok": true,
       "why": "The risk of stroke is front-loaded, so the first dose is given immediately.",
       "ref": "TIA chapter, manage"
      },
      {
       "t": "Aspirin 30 mg",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "That is a tenth of the loading dose."
      },
      {
       "t": "Nothing until the clinic next month",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "Many of the strokes happen in the first days."
      },
      {
       "t": "Alteplase",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He has no weakness left to treat, so he would carry only the bleeding risk. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plan",
     "multi": true,
     "q": "What else belongs in his plan this week? Select all.",
     "sec": "manage",
     "teach": "Specialist review within 24 hours; about 21 days of two antiplatelets; atorvastatin 80 mg; BP below 130/80; stop smoking; driving advice.",
     "options": [
      {
       "t": "Specialist stroke review within 24 hours",
       "ok": true,
       "why": "Rapid review finds the cause while a stroke can still be prevented.",
       "ref": "TIA chapter, manage"
      },
      {
       "t": "Atorvastatin 80 mg daily",
       "ok": true,
       "why": "It lowers the risk from narrowed arteries.",
       "ref": "TIA chapter, manage"
      },
      {
       "t": "Advise him not to drive for now",
       "ok": true,
       "why": "A stroke at the wheel would endanger others too. Local rules set the period.",
       "ref": "TIA chapter, manage; period STANDARD"
      },
      {
       "t": "Aspirin with clopidogrel for life",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Long-term double treatment adds bleeding. It is used for about 21 days."
      },
      {
       "t": "Apixaban with a normal rhythm",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The blood thinner is for atrial fibrillation, which has not been found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Source",
     "q": "The left carotid is 80% narrowed. What gives him the most protection?",
     "sec": "manage",
     "teach": "Symptomatic narrowing of 50–99%: carotid endarterectomy, best within 2 weeks. The benefit falls with waiting.",
     "options": [
      {
       "t": "Refer now for carotid surgery within 2 weeks",
       "ok": true,
       "why": "Symptoms from a 50–99% narrowing are the reason to operate, and early surgery prevents more strokes.",
       "ref": "TIA chapter, manage"
      },
      {
       "t": "Operate on the right side first",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The right hand and the speech belong to the left side of the brain."
      },
      {
       "t": "Repeat the ultrasound in one year",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "He may have a stroke long before then."
      },
      {
       "t": "Tablets alone, as he feels well",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "He is well only between attacks, and the narrow artery remains."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 74 had the same attack, but her ECG shows atrial fibrillation. Her scan shows no bleeding. What prevents her stroke?",
     "sec": "manage",
     "teach": "Atrial fibrillation: anticoagulate, usually with a DOAC, once bleeding is excluded. Antiplatelets are a poor substitute.",
     "options": [
      {
       "t": "A blood thinner such as apixaban",
       "ok": true,
       "why": "Clots from the heart need an anticoagulant once a scan has excluded bleeding.",
       "ref": "TIA chapter, manage"
      },
      {
       "t": "Aspirin alone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It protects poorly against clots from the heart. STANDARD."
      },
      {
       "t": "Carotid surgery",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Her source is the heart unless a tight carotid is also found."
      },
      {
       "t": "A beta-blocker alone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It slows the pulse but does not stop clots."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Recovered does not mean safe: this is a warning of stroke.</b></li><li>Glucose first, then ECG and brain scan.</li><li>Aspirin 300 mg now, and a specialist within 24 hours.</li><li>Symptomatic carotid narrowing of 50–99%: surgery within 2 weeks.</li></ul>"
  });

  add({
   "id": "breakfast-stroke-call-72f",
   "chapter": "hypoglycaemia-adult",
   "chapterTitle": "Hypoglycaemia in adults (diabetic and non-diabetic)",
   "title": "The stroke call at breakfast",
   "teaser": "A 72-year-old grandmother will not wake for breakfast, and her right arm hardly moves. The family has diabetes tablets in a plastic bag.",
   "specialty": "Endocrinology / Emergency",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sugar Before Scan",
   "diagnosis": "Severe hypoglycaemia from glibenclamide with kidney disease",
   "patient": "Woman, 72 years, 48 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "108",
    "BP": "148/82",
    "Temp": "36.1 °C",
    "GCS": "8"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The brain is running out of fuel."
   },
   "objectives": [
    {
     "t": "Find the cause at the bedside",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right sugar by the right route",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop it coming back",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>She <b>cannot be woken</b>, is soaked in sweat, and her right arm is weak.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last seen well, meals, tablets, kidneys, alcohol, fits, fever, other illness",
       "a": "<b>Well at 9 pm; ate almost nothing for two days because of diarrhoea; took glibenclamide 5 mg twice daily as usual; creatinine was 'high'; no alcohol; no fit.</b>",
       "k": "key",
       "min": 1,
       "why": "No food, a long-acting tablet and weak kidneys together keep the sugar low for a long time.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Airway, breathing, skin, pupils, limbs, head injury, neck",
       "a": "<b>Airway clear; cold and wet with sweat; pupils equal; right arm weaker than left; no injury; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Low sugar can weaken one side and look exactly like a stroke.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Capillary glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>32 mg/dL (1.8 mmol/L).</b>",
       "k": "key",
       "why": "It takes a few seconds and explains everything. Send a laboratory sample if in doubt.",
       "sec": "invest"
      },
      {
       "t": "Creatinine and electrolytes",
       "tier": 1,
       "tat": 30,
       "a": "<b>Creatinine 2.6 mg/dL; sodium 137; potassium 4.4.</b>",
       "k": "key",
       "why": "Weak kidneys clear glibenclamide slowly.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Her right arm is weak and glucose is 32 mg/dL. What do you treat first?",
     "sec": "ddx",
     "teach": "Hypoglycaemia can mimic a stroke, a seizure or drunkenness. Correct the sugar, then examine again.",
     "options": [
      {
       "t": "The low sugar",
       "ok": true,
       "why": "It is proven and dangerous, and it can be reversed in minutes. The weakness may go with it.",
       "ref": "Hypoglycaemia chapter, presentation and differential"
      },
      {
       "t": "A stroke: send her for a CT first",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "The brain would stay without sugar during the journey."
      },
      {
       "t": "Sepsis from the diarrhoea",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It may be looked for later, but the glucose explains her state now."
      },
      {
       "t": "A sleeping tablet overdose",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no such drug in the bag, and the glucose is the answer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sugar",
     "q": "She cannot swallow. The cannula is in. What do you give?",
     "sec": "manage",
     "teach": "10% glucose 200 mL = 10 g per 100 mL × 2 = 20 g. 20% glucose 100 mL = 20 g. The same sugar, half the volume.",
     "options": [
      {
       "t": "10% glucose, 200 mL IV",
       "ok": true,
       "why": "200 mL × 10 g/100 mL = 20 g, given into the vein because she cannot swallow safely.",
       "ref": "Hypoglycaemia chapter, manage"
      },
      {
       "t": "Sweet tea by spoon",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She cannot protect her airway, and it may enter the lungs."
      },
      {
       "t": "50% glucose, 200 mL IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "200 mL × 50 g/100 mL = 100 g: five times too much, and it burns the vein."
      },
      {
       "t": "5% glucose, 20 mL IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "20 mL × 5 g/100 mL = 1 g. That is far too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stay",
     "q": "She wakes, the arm is strong and glucose is 126 mg/dL. The family wants to leave. What do you do?",
     "sec": "manage",
     "teach": "Sulfonylurea: admit, run a glucose infusion and monitor for 24 hours or more. In kidney disease it lasts longer. Octreotide is for sugar that keeps falling.",
     "options": [
      {
       "t": "Admit her, with a glucose infusion and regular checks for at least 24 hours",
       "ok": true,
       "why": "Glibenclamide goes on releasing insulin long after the first dose of glucose is used up.",
       "ref": "Hypoglycaemia chapter, manage"
      },
      {
       "t": "Home, now that she is awake",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The sugar is likely to fall again tonight, while everyone is asleep."
      },
      {
       "t": "Watch her for one hour",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "One hour is far too short for this tablet."
      },
      {
       "t": "Give insulin for the 126",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her sugar is normal, and insulin could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "multi": true,
     "q": "Before she goes home, what must change? Select all.",
     "sec": "populations",
     "teach": "Older people and kidney disease: avoid glibenclamide and relax the glucose target. Teach the family the signs and what to do.",
     "options": [
      {
       "t": "Stop glibenclamide for good",
       "ok": true,
       "why": "It is a poor choice in older people and in kidney disease.",
       "ref": "Hypoglycaemia chapter, populations"
      },
      {
       "t": "Relax her glucose target",
       "ok": true,
       "why": "At 72 with weak kidneys, a low sugar is more dangerous than a slightly high one.",
       "ref": "Hypoglycaemia chapter, populations"
      },
      {
       "t": "Teach the family: if awake, 15–20 g of fast sugar, and check again in 10–15 minutes",
       "ok": true,
       "why": "The next attack can then be stopped at home.",
       "ref": "Hypoglycaemia chapter, manage"
      },
      {
       "t": "Glibenclamide at half the dose",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The danger stays, because her kidneys still clear it slowly."
      },
      {
       "t": "Skip meals to keep the sugar low",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Missed meals helped to cause this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A thin man who drinks heavily is brought in with glucose 30 mg/dL. Glucagon 1 mg IM has done nothing. Why, and what now?",
     "sec": "populations",
     "teach": "Glucagon releases sugar stored in the liver. With heavy alcohol or starvation the store is empty. Give IV glucose, with thiamine.",
     "options": [
      {
       "t": "His liver has no stored sugar: give IV glucose, with thiamine",
       "ok": true,
       "why": "Glucagon can only release what is stored, and thiamine protects his brain.",
       "ref": "Hypoglycaemia chapter, populations"
      },
      {
       "t": "Repeat glucagon every five minutes",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The store is still empty, so it will fail again."
      },
      {
       "t": "The meter is wrong: wait for the laboratory",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Waiting at 30 mg/dL risks brain damage."
      },
      {
       "t": "Glucagon 10 mg IM",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Ten times the dose cannot release sugar that is not there."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Check the glucose of every patient who is confused, weak or unconscious.</b></li><li>200 mL of 10% glucose = 20 g.</li><li>A sulfonylurea keeps acting: observe for at least 24 hours.</li><li>Type 1 diabetes: treat the low sugar, but never leave out the insulin.</li></ul>"
  });

  add({
   "id": "yellow-shaking-shopkeeper-70m",
   "chapter": "acute-cholangitis",
   "chapterTitle": "Acute cholangitis",
   "title": "Yellow, shaking and confused",
   "teaser": "A 70-year-old shopkeeper has had shaking chills since last night. His eyes are yellow, and today he does not know his own shop.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Open the Duct",
   "diagnosis": "Severe acute cholangitis from a stone in the bile duct",
   "patient": "Man, 70 years, 62 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "118",
    "BP": "88/52",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Infected bile under pressure is entering his blood."
   },
   "objectives": [
    {
     "t": "Recognise an infected, blocked duct",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start the first-hour treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Open the duct in time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Shaking chills, yellow eyes</b>, pain under the right ribs and new confusion.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, chills, urine and stool colour, past gallstones, stent or surgery, drugs, alcohol, contacts",
       "a": "<b>Pain after fatty meals for a year; dark urine and pale stools for two days; no stent; no blood thinner; little alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "A year of gallstone pain, followed by dark urine and pale stools, means a stone has blocked the duct.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mind, skin, lungs, belly, liver edge, urine output",
       "a": "<b>Confused; warm, then cold hands; clear lungs; sore under the right ribs; no rigid belly; 20 mL of urine in one hour.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever, jaundice and pain, now with shock and confusion, show a severe attack.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, liver tests, lactate, clotting, creatinine",
       "tier": 1,
       "tat": 30,
       "a": "<b>White cells 21,000; bilirubin 8.2 mg/dL; ALP 540; lactate 4.6; INR 1.8; creatinine 1.9 mg/dL.</b>",
       "k": "key",
       "why": "Raised bilirubin and ALP show a blockage. Lactate, INR and creatinine show failing organs.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures before antibiotics",
       "tier": 1,
       "tat": 5,
       "a": "<b>Taken; result pending.</b>",
       "k": "key",
       "why": "They guide later treatment, but must not delay the first dose.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Gallstones; the bile duct is 13 mm wide; no liver abscess.</b>",
       "k": "key",
       "why": "A wide duct confirms that the bile cannot drain.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Fever, jaundice, right-sided pain, shock and confusion. What is wrong?",
     "sec": "ddx",
     "teach": "Charcot: fever + jaundice + pain. Add shock and confusion = Reynolds (names STANDARD). Cholecystitis alone rarely gives deep jaundice and a wide duct.",
     "options": [
      {
       "t": "Infection behind a blocked bile duct",
       "ok": true,
       "why": "He has the infection, the blocked-bile tests and the wide duct.",
       "ref": "Cholangitis chapter, presentation"
      },
      {
       "t": "Acute cholecystitis alone",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It does not explain bilirubin 8.2 with a 13 mm duct."
      },
      {
       "t": "Viral hepatitis",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Hepatitis does not widen the duct or cause this shock and high ALP."
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "His lungs are clear, and it would not explain pale stools."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "BP is 88/52 with lactate 4.6. What must be done within one hour? Select all.",
     "sec": "manage",
     "teach": "Cultures, IV fluid and antibiotics within 1 hour. STANDARD first fluid for shock: 30 mL/kg × 62 kg = 1,860 mL, checking him as it runs.",
     "options": [
      {
       "t": "Blood cultures, then IV antibiotics",
       "ok": true,
       "why": "Every hour of delay in shock costs lives.",
       "ref": "Cholangitis chapter, manage"
      },
      {
       "t": "IV crystalloid in repeated volumes, checking his response",
       "ok": true,
       "why": "30 mL/kg × 62 kg = 1,860 mL is the usual first amount.",
       "ref": "Cholangitis chapter, manage; volume STANDARD"
      },
      {
       "t": "Call the ERCP or drainage team now",
       "ok": true,
       "why": "Antibiotics reach a blocked duct poorly, so plan the drainage while you resuscitate him.",
       "ref": "Cholangitis chapter, manage"
      },
      {
       "t": "Wait for the culture result before antibiotics",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "That takes days, and he may be dead by then."
      },
      {
       "t": "Furosemide for the low urine output",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He is short of fluid, and this would worsen the shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which antibiotic treatment fits bowel bacteria in the bile?",
     "sec": "manage",
     "teach": "Piperacillin–tazobactam, or ceftriaxone + metronidazole, by local guide. Continue 4–7 days after the source is controlled.",
     "options": [
      {
       "t": "Ceftriaxone with metronidazole IV, for 4–7 days after drainage",
       "ok": true,
       "why": "Together they cover the bowel bacteria that climb into the duct.",
       "ref": "Cholangitis chapter, manage"
      },
      {
       "t": "Oral amoxicillin",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "He is in shock, so tablets are not reliable, and the cover is too narrow."
      },
      {
       "t": "Metronidazole alone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It misses the common bowel Gram-negative bacteria."
      },
      {
       "t": "Antibiotics for 6 weeks without drainage",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The blockage would remain, and the infection with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "After fluids he needs noradrenaline. INR is 1.8. When should the duct be drained?",
     "sec": "manage",
     "teach": "Severe (organ failure): urgent drainage once resuscitated. ERCP is preferred; through the liver (PTBD) if not possible. Correct INR with vitamin K; plasma if urgent (STANDARD).",
     "options": [
      {
       "t": "Urgently, as soon as he can be moved: ERCP, or a drain through the liver, with vitamin K for the INR",
       "ok": true,
       "why": "He has organ failure, and the infected bile must come out.",
       "ref": "Cholangitis chapter, manage"
      },
      {
       "t": "In two weeks, when the infection has cooled",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The infection will not cool while the duct is closed."
      },
      {
       "t": "Open gallbladder removal tonight",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A long operation in shock is far more dangerous than a drain."
      },
      {
       "t": "Not until the INR is normal on its own",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Bile cannot reach the gut, so vitamin K is not absorbed and the INR will not correct by itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "The stone is out and he is well. His gallbladder still holds stones. What now?",
     "sec": "manage",
     "teach": "Gallstones and fit: cholecystectomy in the same admission. A patient with a bile stent and new fever has a blocked stent until proved otherwise: replace it.",
     "options": [
      {
       "t": "Remove the gallbladder in this admission, if he is fit",
       "ok": true,
       "why": "More stones can fall into the duct and start this again.",
       "ref": "Cholangitis chapter, manage"
      },
      {
       "t": "Discharge without a plan",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The next stone may bring him back in shock."
      },
      {
       "t": "Antibiotics every month for life",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "They do not remove stones, and they breed resistance."
      },
      {
       "t": "A strict diet alone",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Diet does not clear stones from the gallbladder."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + jaundice + right upper pain = infection in a blocked duct.</b></li><li>Older people may have only confusion or shock.</li><li>Antibiotics within the hour, and then drainage: he needs both.</li><li>Remove the gallbladder in the same admission if he is fit.</li></ul>"
  });

  add({
   "id": "not-a-drop-farmer-68m",
   "chapter": "acute-urinary-retention",
   "chapterTitle": "Acute urinary retention",
   "title": "Not a drop since last night",
   "teaser": "A 68-year-old farmer has passed no urine for 14 hours. He paces the room holding his belly. The referral letter says 'kidney failure, give furosemide'.",
   "specialty": "Urology / Emergency",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Feel the Belly First",
   "diagnosis": "Acute urinary retention from an enlarged prostate and a cold remedy",
   "patient": "Man, 68 years, 64 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "104",
    "BP": "168/94",
    "Temp": "36.8 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The pressure is reaching his kidneys."
   },
   "objectives": [
    {
     "t": "Tell a full bladder from an empty one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain it and watch what follows",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>No urine for 14 hours</b>, with severe pain low in the belly.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stream before this, night urine, new medicines, bowels, blood, fever, back pain, leg weakness, numbness",
       "a": "<b>Weak stream for two years, up four times a night; started cold tablets yesterday; no stool for four days; no fever, blood, back pain, weakness or numbness.</b>",
       "k": "key",
       "min": 1,
       "why": "The cold remedy and hard stool turned a narrow outlet into a closed one. No numbness makes the nerves less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly, genitals, rectum, saddle feeling, leg power",
       "a": "<b>Tight, dull, tender dome up to the navel; foreskin normal; hard stool; large smooth prostate; feeling and power normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A dull dome above the pubis is a full bladder, which answers the letter.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder scan",
       "tier": 1,
       "tat": 5,
       "a": "<b>More than 900 mL.</b>",
       "k": "key",
       "why": "A full bladder means the urine cannot get out. In kidney failure without blockage it would be empty.",
       "sec": "invest"
      },
      {
       "t": "Creatinine and electrolytes",
       "tier": 1,
       "tat": 30,
       "a": "<b>Creatinine 1.9 mg/dL; potassium 5.0.</b>",
       "k": "key",
       "why": "Back pressure has begun to affect his kidneys.",
       "sec": "invest"
      },
      {
       "t": "Urine test, from the catheter",
       "tier": 1,
       "tat": 10,
       "a": "<b>No infection.</b>",
       "k": "key",
       "why": "Infection can cause retention or follow it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Problem",
     "q": "The letter says kidney failure. The scan shows 900 mL. What is the real problem?",
     "sec": "ddx",
     "teach": "Painful full bladder = retention. Empty bladder with no urine = anuria from kidney injury. Furosemide in retention adds pressure and pain.",
     "options": [
      {
       "t": "Acute urinary retention",
       "ok": true,
       "why": "The kidneys made the urine, but it cannot leave.",
       "ref": "Urinary retention chapter, presentation and differential"
      },
      {
       "t": "Primary kidney failure",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The bladder would be empty. The creatinine has risen from the blockage."
      },
      {
       "t": "A burst bladder",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no injury, and the scan shows a full, round bladder."
      },
      {
       "t": "Bowel obstruction",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "He is constipated, but the dull dome is the bladder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relieve",
     "q": "What relieves him now?",
     "sec": "manage",
     "teach": "Lignocaine gel, a urethral catheter, then write down the residual volume. STANDARD: inflate the balloon only when urine flows.",
     "options": [
      {
       "t": "Pass a urethral catheter with lignocaine gel, and record the volume",
       "ok": true,
       "why": "It ends the pain, protects the kidneys, and the volume guides the next step.",
       "ref": "Urinary retention chapter, manage and drugs"
      },
      {
       "t": "Furosemide 40 mg IV",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "More urine into a closed bladder gives more pain and pressure."
      },
      {
       "t": "Two litres of water by mouth",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It will only fill the bladder further."
      },
      {
       "t": "Tamsulosin and wait overnight",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "The tablet takes days, and he cannot wait. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the drain",
     "multi": true,
     "q": "1,100 mL drains. What do you watch for in the next day? Select all.",
     "sec": "complications",
     "teach": "Post-obstructive diuresis: large volumes of urine after relief. Measure hourly, and check salts and BP. The alert is more than 200 mL an hour.",
     "options": [
      {
       "t": "Very large urine volumes, with falling blood pressure",
       "ok": true,
       "why": "The recovering kidneys may lose too much salt and water.",
       "ref": "Urinary retention chapter, complications"
      },
      {
       "t": "Blood in the urine",
       "ok": true,
       "why": "It can follow relief of a very stretched bladder, and usually settles.",
       "ref": "Urinary retention chapter, complications"
      },
      {
       "t": "Creatinine and potassium",
       "ok": true,
       "why": "They should improve now. If not, look for another cause.",
       "ref": "Urinary retention chapter, complications"
      },
      {
       "t": "Nothing: remove the catheter in an hour",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The outlet is still narrow, so he would block again."
      },
      {
       "t": "Replace every mL of urine with saline for days",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This keeps the flood going. Replace only part, guided by the examination. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "How do you give him the best chance of passing urine without the catheter?",
     "sec": "manage",
     "teach": "Treat precipitants, start tamsulosin, then try without the catheter (TWOC). STANDARD: tamsulosin 0.4 mg daily, for 2–3 days before the trial. Failed trial: urology.",
     "options": [
      {
       "t": "Stop the cold tablets, clear the bowel, start tamsulosin 0.4 mg daily, and then try without the catheter",
       "ok": true,
       "why": "It removes both triggers and relaxes the outlet before the trial.",
       "ref": "Urinary retention chapter, manage; dose STANDARD"
      },
      {
       "t": "Tamsulosin 4 mg daily",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Ten times the dose may drop his pressure and make him fall."
      },
      {
       "t": "Finasteride alone, with a trial tomorrow",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It shrinks the prostate over months, not days. STANDARD."
      },
      {
       "t": "A catheter for life",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Most men deserve a trial first, and long-term catheters bring infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 41 cannot pass urine. She has back pain, weak legs and numbness where she sits. After the catheter, what next?",
     "sec": "invest",
     "teach": "Retention + numb saddle + weak legs = cauda equina until proved otherwise. Emergency MRI and spinal surgeon. In women, also look for a pelvic mass.",
     "options": [
      {
       "t": "Emergency MRI and a call to the spinal surgeon today",
       "ok": true,
       "why": "The nerves of the bladder are being crushed, and hours matter.",
       "ref": "Urinary retention chapter, investigations"
      },
      {
       "t": "Tamsulosin and a clinic visit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her outlet is not the problem. She could lose bladder and leg function for ever."
      },
      {
       "t": "Physiotherapy for back pain",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Numbness where she sits is a red flag, not simple back pain."
      },
      {
       "t": "Antibiotics for a urine infection",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "An infection does not make the legs weak."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No urine? Feel and scan the bladder before you blame the kidneys.</b></li><li>Drain, record the volume, then watch for too much urine.</li><li>Look for the trigger: cold remedies, constipation, infection.</li><li>Retention with a numb saddle or weak legs is a spinal emergency.</li></ul>"
  });
})();
