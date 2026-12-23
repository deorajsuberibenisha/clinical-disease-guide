/* Clinical Quest cases, set 453 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: mind, balance and fainting.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "parkinson-nilbymouth-metoclopramide-rigid-fever",
   "chapter": "parkinsons-adult",
   "chapterTitle": "Parkinson's Disease — Adults",
   "title": "His tablets were not on the chart",
   "teaser": "A 73-year-old man from Paro with Parkinson's disease had a hernia repair two days ago. He has been 'nil by mouth', so his tablets were stopped. He had metoclopramide for nausea and haloperidol for confusion. Now he is stiff as a board with fever.",
   "specialty": "Medicine / Neurology",
   "hue": 255,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Missing Tablets",
   "diagnosis": "Parkinsonism-hyperpyrexia (like neuroleptic malignant syndrome) after stopping levodopa",
   "patient": "Man, 73 (62 kg)",
   "setting": "Surgical ward",
   "vitals": {
    "Temp": "40.3 °C",
    "BP": "178/70 to 96/50",
    "Pulse": "128",
    "CK": "7,400"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His muscles are breaking down and cooking his kidneys."
   },
   "objectives": [
    {
     "t": "Find the drug cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Restore dopamine and cool",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make hospital stays safe",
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
   "intro": "<p><b>Levodopa stopped</b>, haloperidol given, now <b>rigid with 40.3 °C</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Home dose and times, last dose, drugs given here, swallowing, infection signs, anaesthetic, alcohol",
       "a": "<b>Levodopa 250/25 half a tablet at 7, 12, 5 and 10; last dose 60 hours ago; metoclopramide three times, haloperidol 5 mg twice; swallows poorly; no alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "No dopamine for 60 hours, and two drugs that block it: this explains everything.",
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
       "t": "Tone, tremor, mind, chest, wound, belly, reflexes, clonus, bladder",
       "a": "<b>Lead-pipe stiffness of all limbs; hardly speaks; crackles right base; wound clean; belly soft; no clonus or fast reflexes.</b>",
       "k": "key",
       "min": 1,
       "why": "Lead-pipe stiffness without clonus favours this over serotonin poisoning; the chest may hold a second problem.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, creatinine, potassium, glucose",
       "tier": 1,
       "tat": 30,
       "a": "<b>CK 7,400; creatinine 2.1; K 5.4; glucose 118.</b>",
       "k": "key",
       "why": "Muscle breakdown is harming his kidneys.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, cultures",
       "tier": 1,
       "tat": 30,
       "a": "<b>Right lower shadow; cultures sent.</b>",
       "k": "key",
       "why": "Stiff patients inhale food; infection must be treated too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "What has caused this?",
     "sec": "manage",
     "teach": "Never stop levodopa suddenly: malignant syndrome risk. Dopamine blockers (haloperidol, metoclopramide) make it worse.",
     "options": [
      {
       "t": "Sudden loss of levodopa plus two dopamine blockers",
       "ok": true,
       "why": "Fever, rigidity and high CK after stopping it.",
       "ref": "Parkinson chapter, safety"
      },
      {
       "t": "Worse Parkinson's; nothing to do",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is a drug emergency that can be reversed."
      },
      {
       "t": "Wound infection only",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The wound is clean, and infection does not make a lead pipe."
      },
      {
       "t": "Malignant hyperthermia from anaesthesia",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "That comes within hours, not on day 2."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "manage",
     "teach": "Stop haloperidol + metoclopramide; give levodopa by nasogastric tube at home dose and times; cool; fluids; watch kidneys; ICU. Bromocriptine/dantrolene in severe cases (STANDARD).",
     "options": [
      {
       "t": "Restart levodopa by nasogastric tube now, at the home dose and times",
       "ok": true,
       "why": "His brain needs dopamine back today.",
       "ref": "Parkinson chapter, safety and populations"
      },
      {
       "t": "Stop haloperidol and metoclopramide",
       "ok": true,
       "why": "Both block the dopamine he has left.",
       "ref": "Parkinson chapter, management"
      },
      {
       "t": "Cool him, give IV fluids, treat the chest infection, ICU",
       "ok": true,
       "why": "Heat, muscle breakdown and infection each can kill.",
       "ref": "STANDARD (not in chapter): malignant syndrome care"
      },
      {
       "t": "More haloperidol for the confusion",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would make him stiffer and hotter."
      },
      {
       "t": "Double his usual levodopa at once",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It can cause confusion and low pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nausea",
     "q": "He needs something for nausea later. What is safe?",
     "sec": "manage",
     "teach": "Domperidone 10 mg (ECG for QT) or ondansetron. Never metoclopramide, prochlorperazine, promethazine.",
     "options": [
      {
       "t": "Domperidone, after checking the ECG",
       "ok": true,
       "why": "It hardly enters the brain.",
       "ref": "Parkinson chapter, manage; ECG check STANDARD"
      },
      {
       "t": "Metoclopramide at half dose",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It blocks dopamine in the brain at any dose."
      },
      {
       "t": "Prochlorperazine",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is also a dopamine blocker."
      },
      {
       "t": "Promethazine every night",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It confuses old people and blocks dopamine a little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Visions",
     "q": "A week later he is cool and moves well, but sees small children in the room. He is not upset. What do you do?",
     "sec": "drugs",
     "teach": "Look for infection, dehydration; reduce trihexyphenidyl first, then others; low-dose quetiapine if distressing. Never haloperidol, risperidone, olanzapine.",
     "options": [
      {
       "t": "Look for infection, remove anticholinergic drugs, reassure; low-dose quetiapine only if it distresses him",
       "ok": true,
       "why": "Gentle visions may need no drug.",
       "ref": "Parkinson chapter, non-motor and drugs"
      },
      {
       "t": "Haloperidol 5 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It started this disaster."
      },
      {
       "t": "Stop levodopa again",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This would bring the crisis back."
      },
      {
       "t": "Risperidone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It blocks dopamine and stiffens him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "How do you prevent it in the next patient?",
     "sec": "populations",
     "teach": "On admission: write exact home times, give even before surgery with sips, NG plan if nil by mouth, red alert: no metoclopramide/haloperidol. Tell family to bring tablets.",
     "options": [
      {
       "t": "Write exact home times on the chart, give tablets with a sip even before surgery, tube plan, and a red alert against the two drugs",
       "ok": true,
       "why": "Minutes matter in Parkinson's medicine.",
       "ref": "Parkinson chapter, populations"
      },
      {
       "t": "Stop tablets the day before surgery",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is exactly how it happened."
      },
      {
       "t": "Give them at ward rounds, when convenient",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Late doses leave him frozen."
      },
      {
       "t": "Tell families to keep silent about drugs",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It removes the best safety check."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Levodopa is never stopped suddenly.</b> Nil by mouth means a tube, not no tablets.</li><li>No haloperidol, no metoclopramide. Domperidone is safer.</li><li>Rigid + fever + high CK: restore dopamine, cool, fluids.</li><li>On time, every time, in hospital.</li></ul>"
  });

  add({
   "id": "vertigo-61m-epley-three-times-cerebellar",
   "chapter": "vertigo-adult",
   "chapterTitle": "Vertigo and Dizziness — Adults",
   "title": "The room will not stop",
   "teaser": "A 61-year-old man with diabetes from Gelephu has had non-stop spinning for nine hours. He cannot stand. He was diagnosed with 'ear stones', and three Epley manoeuvres have only made him vomit. His CT of the brain is normal.",
   "specialty": "Neurology / Emergency",
   "hue": 175,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Eye Tests",
   "diagnosis": "Cerebellar stroke mistaken for an ear problem",
   "patient": "Man, 61",
   "setting": "Emergency department",
   "vitals": {
    "BP": "178/98",
    "Glucose": "196 mg/dL",
    "Pulse": "84",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The cerebellum will swell and block the brain's drainage."
   },
   "objectives": [
    {
     "t": "Separate ear from brain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act on the stroke",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat true ear stones",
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
   "intro": "<p><b>Continuous</b> spinning for nine hours, <b>unable to stand</b>, normal CT.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Seconds or hours, trigger, hearing, double vision, speech, swallowing, neck pain, risk factors",
       "a": "<b>Constant, not only on turning; hearing dull on the right since the start; swallows badly; no neck pain; smoker, diabetes.</b>",
       "k": "key",
       "min": 1,
       "why": "Ear stones last under a minute; constant spinning with risk factors is a stroke until excluded; new deafness does not prove the ear.",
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
       "t": "HINTS: head impulse, nystagmus, cover test; walking; finger-nose; face",
       "a": "<b>Head impulse normal; nystagmus changes direction with gaze; eyes shift up and down on cover test; cannot sit without support; right hand clumsy.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal head impulse, changing nystagmus and vertical shift: any one of these means brain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose and ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Glucose 196; sinus rhythm.</b>",
       "k": "key",
       "why": "Low sugar and AF are checked in every stroke.",
       "sec": "invest"
      },
      {
       "t": "MRI with diffusion, or repeat CT and CT angiogram",
       "tier": 1,
       "tat": 60,
       "a": "<b>Fresh stroke of the right lower cerebellum; vertebral artery blocked.</b>",
       "k": "key",
       "why": "CT misses most cerebellar strokes in the first day.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What do these three eye tests say?",
     "sec": "invest",
     "teach": "HINTS (only in continuous vertigo with nystagmus): normal impulse, direction-changing nystagmus or skew = central. More sensitive than early MRI/CT.",
     "options": [
      {
       "t": "A brain cause: stroke of the cerebellum",
       "ok": true,
       "why": "All three point to the brain, and he cannot sit up.",
       "ref": "Vertigo chapter, tests and differential"
      },
      {
       "t": "Ear stones",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They cause seconds of spinning on movement."
      },
      {
       "t": "Neuritis of the ear nerve",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The head impulse would be abnormal."
      },
      {
       "t": "Normal CT, so not a stroke",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "CT misses most of these early."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "He is outside the time for clot-dissolving. What do you do? Select all.",
     "sec": "manage",
     "teach": "Treat as stroke: swallow test, aspirin 300 mg after bleeding is excluded, BP permissive to 220/120 (STANDARD), stroke unit/neurosurgery centre, hourly GCS for 3–4 days.",
     "options": [
      {
       "t": "Nil by mouth until a swallow test; aspirin 300 mg by a safe route",
       "ok": true,
       "why": "CT showed no bleed, and he swallows badly.",
       "ref": "Vertigo chapter, central; stroke doses STANDARD"
      },
      {
       "t": "Hourly consciousness checks near a neurosurgeon for several days",
       "ok": true,
       "why": "Swelling peaks on days 2–4.",
       "ref": "STANDARD (not in chapter): cerebellar stroke"
      },
      {
       "t": "Lower BP to 120/70 today",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It starves the brain around the stroke."
      },
      {
       "t": "A fourth Epley",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It cannot treat a stroke."
      },
      {
       "t": "Home with cinnarizine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could die at home of swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 3",
     "q": "On day 3 he is sleepy with a headache and slow pulse. What do you do?",
     "sec": "complications",
     "teach": "Cerebellar swelling, hydrocephalus: urgent CT, neurosurgery for drain and decompression: good recovery possible (STANDARD).",
     "options": [
      {
       "t": "Urgent CT and neurosurgeon: this is swelling that surgery can cure",
       "ok": true,
       "why": "Decompression saves life, often with a good recovery.",
       "ref": "STANDARD (not in chapter): cerebellar swelling"
      },
      {
       "t": "Let him sleep",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is losing consciousness from pressure."
      },
      {
       "t": "Dexamethasone for a week",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It does not help stroke swelling."
      },
      {
       "t": "Sedate for headache",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It hides the change and stops his breath."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ear stones",
     "scene": "<p>Next: a <b>58-year-old</b> woman spins for 20 seconds each time she rolls to the right. Between attacks she is normal. Dix-Hallpike to the right gives brief nystagmus.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "BPPV: Epley manoeuvre now (about 80% better after 1–2). No scan, no daily tablets. Teach home exercises.",
     "options": [
      {
       "t": "Epley manoeuvre in the clinic, now",
       "ok": true,
       "why": "It moves the crystals back, and most feel better that day.",
       "ref": "Vertigo chapter, BPPV"
      },
      {
       "t": "Cinnarizine for 3 months",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It slows recovery and causes falls and tremor."
      },
      {
       "t": "MRI of the brain",
       "ok": false,
       "harm": 15,
       "pit": "delay",
       "why": "The bedside test has given the diagnosis."
      },
      {
       "t": "Betahistine for life",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It does not move crystals."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Deafness",
     "q": "A nurse asks, 'Hearing loss means the ear, so it is safe, isn't it?' What do you answer?",
     "sec": "ddx",
     "teach": "New hearing loss + vertigo: AICA stroke possible: 'HINTS plus'. Labyrinthitis with sudden loss: urgent ENT as well.",
     "options": [
      {
       "t": "No: a stroke can block the ear's own artery; new deafness with vertigo is urgent",
       "ok": true,
       "why": "The artery to the ear comes from the brain's circulation.",
       "ref": "Vertigo chapter, labyrinthitis; stroke link STANDARD"
      },
      {
       "t": "Yes, always the ear",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This belief misses strokes."
      },
      {
       "t": "It is only wax",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Wax does not cause nine hours of spinning."
      },
      {
       "t": "Hearing has no meaning here",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "New deafness is a danger sign."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Seconds on turning = ear stones → Epley. Hours without stopping = do HINTS.</b></li><li>Normal impulse, changing nystagmus or vertical skew = brain. Cannot sit = brain.</li><li>A normal CT does not exclude a cerebellar stroke.</li><li>Watch days 2–4: drowsy = neurosurgeon.</li></ul>"
  });

  add({
   "id": "syncope-swimming-19f-long-qt-sister-drowned",
   "chapter": "syncope-adult",
   "chapterTitle": "Syncope (Fainting)",
   "title": "She fainted in the pool",
   "teaser": "A 19-year-old college student from Thimphu fainted while swimming, and was pulled out. She is well now. The clinic says 'heat and nerves'. Last month she fainted when the alarm rang. Her sister drowned at age 14, 'although she swam well'.",
   "specialty": "Cardiology / Emergency",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the ECG Yourself",
   "diagnosis": "Long QT syndrome (cardiac syncope)",
   "patient": "Woman, 19 (50 kg)",
   "setting": "Emergency department",
   "vitals": {
    "Pulse": "62",
    "BP": "112/70",
    "QTc": "520 ms",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her next faint may be her last."
   },
   "objectives": [
    {
     "t": "Pick out the deadly faint",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect her heart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look after the family",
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
   "intro": "<p>Faint during <b>swimming</b>, another with an <b>alarm</b>, and a sister who <b>drowned</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Warning, position, effort, palpitations, recovery, tongue, tablets, family deaths, pregnancy",
       "a": "<b>No warning; during effort; awake within a minute; no tongue bite; took erythromycin for acne this week; sister drowned, uncle died asleep at 30.</b>",
       "k": "key",
       "min": 1,
       "why": "No warning, effort and early family deaths are the three red flags; erythromycin lengthens QT.",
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
       "t": "Lying and standing BP, heart murmurs, pulses, nervous system, injuries",
       "a": "<b>112/70 lying, 110/72 standing; no murmur; nervous system normal.</b>",
       "k": "key",
       "min": 1,
       "why": "No drop on standing argues against simple low pressure; no murmur makes aortic or muscle disease less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, measured by hand",
       "tier": 1,
       "tat": 3,
       "a": "<b>QT 512 ms at 62 a minute: QTc about 520 ms; no block.</b>",
       "k": "key",
       "why": "Bazett: 512 ÷ √(60 ÷ 62) = 512 ÷ 0.984 = 520; over 500 means a high risk.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, calcium, pregnancy test",
       "tier": 1,
       "tat": 30,
       "a": "<b>K 3.3; Mg 0.7; Ca normal; not pregnant.</b>",
       "k": "key",
       "why": "Low potassium makes the danger worse, and can be fixed today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kind of faint",
     "q": "What kind of faint is this?",
     "sec": "presentation",
     "teach": "Cardiac: during effort or lying, no warning, palpitations, family sudden death, abnormal ECG. Reflex: standing, heat, pain, with warning.",
     "options": [
      {
       "t": "A heart rhythm faint: long QT",
       "ok": true,
       "why": "Swimming and alarms are its classic triggers.",
       "ref": "Syncope chapter, presentation; trigger pattern STANDARD"
      },
      {
       "t": "Simple faint from heat",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Simple faints happen standing, with a warning."
      },
      {
       "t": "Epilepsy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "She woke in a minute, without confusion."
      },
      {
       "t": "Panic attack",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Panic does not cause loss of consciousness in water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "multi": true,
     "q": "What do you do today? Select all.",
     "sec": "manage",
     "teach": "Admit, monitor; stop erythromycin; K to 4.5–5, Mg replace; beta-blocker (propranolol/nadolol) by cardiology; defibrillator near. (Drug detail STANDARD)",
     "options": [
      {
       "t": "Admit with a heart monitor and a defibrillator beside her",
       "ok": true,
       "why": "A deadly rhythm can come at any moment.",
       "ref": "Syncope chapter, cardiac"
      },
      {
       "t": "Stop erythromycin; replace potassium and magnesium",
       "ok": true,
       "why": "Each one shortens or lengthens her QT.",
       "ref": "Syncope chapter, drugs; targets STANDARD"
      },
      {
       "t": "Discharge: she feels well",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "People with this are well until they die."
      },
      {
       "t": "Ciprofloxacin in place of erythromycin",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It also lengthens the QT."
      },
      {
       "t": "Exercise test in the gym now",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Effort is what triggers her faints."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Attack",
     "q": "The monitor shows a twisting broad rhythm, and she is unconscious. What do you do?",
     "sec": "complications",
     "teach": "Torsades: no pulse → shock at once; magnesium 2 g IV. Avoid amiodarone (lengthens QT). (STANDARD)",
     "options": [
      {
       "t": "Defibrillate now, and give magnesium 2 g IV",
       "ok": true,
       "why": "Magnesium stops torsades from coming back.",
       "ref": "STANDARD (not in chapter): torsades de pointes"
      },
      {
       "t": "Amiodarone 300 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It lengthens the QT further."
      },
      {
       "t": "Wait: it often stops",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She has no pulse, so each second counts."
      },
      {
       "t": "Adrenaline infusion first",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It can feed this rhythm in long QT."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Long term",
     "q": "What is the long-term plan?",
     "sec": "manage",
     "teach": "Beta-blocker daily for life; ICD if events continue; no swimming alone, competitive sport by cardiologist; list of forbidden drugs; quiet alarm; family ECGs + gene test.",
     "options": [
      {
       "t": "Beta-blocker every day, no swimming alone, a list of drugs to avoid, cardiologist, ECG for parents and siblings",
       "ok": true,
       "why": "Missed doses are when people die.",
       "ref": "Syncope chapter, cardiac; details STANDARD"
      },
      {
       "t": "Beta-blocker only on sports days",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Alarms and sleep are dangers too."
      },
      {
       "t": "A pacemaker and forget the rest",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Drug safety and family screening remain needed."
      },
      {
       "t": "No plan until the next faint",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The next one may be fatal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A simple faint",
     "scene": "<p>Next: a <b>17-year-old</b> fainted in morning assembly after standing for an hour without breakfast. She felt hot and saw grey first. ECG and BP are normal.</p>",
     "q": "What does she need?",
     "sec": "manage",
     "teach": "Reflex syncope: reassurance, fluids 2–3 L, salt, breakfast, leg-crossing and hand-grip at warning, lie down. ECG is the only test for all.",
     "options": [
      {
       "t": "Explain, more water and breakfast, cross and tense the legs or lie down at the first warning",
       "ok": true,
       "why": "Warning, standing and a normal ECG make it safe.",
       "ref": "Syncope chapter, reflex"
      },
      {
       "t": "CT of the brain",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It finds nothing in simple faints."
      },
      {
       "t": "Phenytoin",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This was a faint, not epilepsy."
      },
      {
       "t": "No school for a month",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "She can go to school tomorrow."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Faint during effort, in water, lying down, without warning, or with young deaths in the family = heart.</b></li><li>Every faint gets an ECG; measure the QT by hand.</li><li>Long QT: stop erythromycin-type drugs, fix K and Mg, beta-blocker, screen the family.</li><li>Warning + standing + normal ECG: reassure.</li></ul>"
  });

  add({
   "id": "dementia-fast-72m-six-weeks-subdural",
   "chapter": "dementia-adult",
   "chapterTitle": "Dementia — Adults",
   "title": "He has become old in six weeks",
   "teaser": "A 72-year-old retired teacher from Tashi Yangtse taught chess until two months ago. Now he forgets his children's names, walks badly and wets himself. 'It is dementia,' says the clinic, and a sedative is prescribed for his restless nights.",
   "specialty": "Geriatrics / Neurology",
   "hue": 235,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Fast for Dementia",
   "diagnosis": "Chronic subdural haematoma presenting as rapid dementia",
   "patient": "Man, 72 (58 kg)",
   "setting": "District hospital",
   "vitals": {
    "GCS": "14",
    "BP": "142/84",
    "Glucose": "104 mg/dL",
    "MMSE": "15/30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Old blood is slowly crushing his brain."
   },
   "objectives": [
    {
     "t": "Notice the wrong speed",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find causes that can be cured",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Care well for true dementia",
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
   "intro": "<p><b>Six weeks</b> from chess teacher to confusion, with a bad walk.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speed, fall, blood thinners, alcohol, mood, tablets, thyroid, food, headache, fits, B12 risk",
       "a": "<b>Six weeks; hit his head on a door frame 2 months ago; aspirin daily; one glass of ara; headache each morning; eats well; not low in mood.</b>",
       "k": "key",
       "min": 1,
       "why": "Weeks instead of years, a small knock and aspirin point to slow bleeding.",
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
       "t": "Attention, power, arm drift, walk, eyes, primitive signs, thyroid, tremor",
       "a": "<b>Drowsy at times; left arm drifts down; walks with small unsteady steps; no tremor; thyroid normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Drowsiness that changes and one-sided drift do not fit simple dementia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the brain",
       "tier": 1,
       "tat": 20,
       "a": "<b>Dark crescent over the right brain, 18 mm thick, pushing the midline 9 mm.</b>",
       "k": "key",
       "why": "Structural imaging is part of every dementia work-up, and urgent with a fast course.",
       "sec": "invest"
      },
      {
       "t": "CBC, clotting, sodium, calcium, TSH, B12, glucose, syphilis and HIV tests",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal, with INR 1.0, platelets 210,000.</b>",
       "k": "key",
       "why": "These are the curable causes; clotting matters before surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speed",
     "q": "Why is this not simple dementia?",
     "sec": "ddx",
     "teach": "Dementia develops over years; weeks to months + focal signs, drowsiness or gait → look for reversible cause: subdural, tumour, hydrocephalus, infection, B12, thyroid, drugs.",
     "options": [
      {
       "t": "It took weeks, with drowsiness and a weak arm: a curable cause must be found",
       "ok": true,
       "why": "The speed is the best clue of all.",
       "ref": "Dementia chapter, presentation and tests"
      },
      {
       "t": "He is 72, so it is dementia",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Age alone is not a diagnosis."
      },
      {
       "t": "Depression",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A drifting arm is not depression."
      },
      {
       "t": "Normal ageing",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Nobody loses his children's names in 6 weeks from age."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the treatment?",
     "sec": "manage",
     "teach": "Symptomatic chronic subdural with shift: burr-hole drainage; hold aspirin (platelets by surgeon). (STANDARD)",
     "options": [
      {
       "t": "Stop aspirin, and drain it through small holes in the skull, soon",
       "ok": true,
       "why": "Most people recover their mind.",
       "ref": "STANDARD (not in chapter): chronic subdural haematoma"
      },
      {
       "t": "Donepezil and review in 6 months",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He may be dead within 6 months."
      },
      {
       "t": "Mannitol at home",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does not remove the blood."
      },
      {
       "t": "Watch, as he is old",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Age does not forbid a small operation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sedative",
     "q": "He was given diazepam 10 mg at night. What do you do?",
     "sec": "manage",
     "teach": "Stop sedatives and anticholinergics: hide deterioration, falls. Look for pain, bladder, noise.",
     "options": [
      {
       "t": "Stop it: it hides worsening and causes falls",
       "ok": true,
       "why": "A falling GCS would look like sleep.",
       "ref": "Dementia chapter, medicines"
      },
      {
       "t": "Double it, as nights are bad",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He could stop breathing at night."
      },
      {
       "t": "Change to promethazine",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It confuses old people even more."
      },
      {
       "t": "Tie him to the bed at night",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It causes injury and terror."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "multi": true,
     "q": "After drainage he beats his grandson at chess. What now? Select all.",
     "sec": "manage",
     "teach": "Repeat CT if headache/drowsy: about 10–20% recur; restart aspirin only if strong reason; fall prevention; warn family.",
     "options": [
      {
       "t": "Return at once for headache, drowsiness or weakness",
       "ok": true,
       "why": "It can come back in up to one in five.",
       "ref": "STANDARD (not in chapter): recurrence of subdural"
      },
      {
       "t": "Ask if he really needs aspirin; make his home safe from falls",
       "ok": true,
       "why": "He took it with no heart disease.",
       "ref": "STANDARD (not in chapter): aspirin and falls"
      },
      {
       "t": "Aspirin again tomorrow",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It can restart the bleeding."
      },
      {
       "t": "No follow-up",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A second bleed would be missed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True dementia",
     "scene": "<p>Next: an <b>80-year-old</b> woman has lost her memory over <b>5 years</b>. Her daughter, who has not slept for weeks, says that she hits people at bath time. Tests are normal.</p>",
     "q": "What helps most?",
     "sec": "manage",
     "teach": "Look for cause: pain, infection, constipation, cold water, fear. Personalised calm care; carer support and respite; antipsychotic only for danger, lowest dose, short.",
     "options": [
      {
       "t": "Look for pain, infection and constipation, change how she is bathed, and give her daughter rest and support",
       "ok": true,
       "why": "Hitting is often her only way to say that something hurts.",
       "ref": "Dementia chapter, distress and support"
      },
      {
       "t": "Haloperidol every night for life",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It raises stroke and death in dementia."
      },
      {
       "t": "Lock her in her room",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It brings terror and injury."
      },
      {
       "t": "Tell the daughter to be patient",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "She is near collapse herself."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dementia takes years. Weeks = look for something to cure.</b></li><li>CT for fast change, falls, drowsiness, one-sided signs or headache.</li><li>No sedatives in a confused old person.</li><li>In true dementia: search for pain, and care for the carer.</li></ul>"
  });

  add({
   "id": "bipolar-postpartum-day6-voices-baby-lithium",
   "chapter": "bipolar-adult",
   "chapterTitle": "Bipolar disorder — adults",
   "title": "The baby is a messenger",
   "teaser": "A 27-year-old woman gave birth six days ago in Mongar. She has not slept for four nights. She says that the baby is a messenger of the gods, and must be 'sent back'. Her husband thinks that it is joy. She was treated once for 'depression' with sertraline, and became very excited.",
   "specialty": "Psychiatry / Obstetrics",
   "hue": 305,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Alone Tonight",
   "diagnosis": "Postpartum psychosis with bipolar disorder",
   "patient": "Woman, 27, 6 days after birth (55 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "98",
    "BP": "118/72",
    "Sleep": "4 nights without"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Mother and baby could both be dead by morning."
   },
   "objectives": [
    {
     "t": "Recognise the emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep both safe and treat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the future",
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
   "intro": "<p><b>Day 6</b> after birth, no sleep, and a belief that the baby must be <b>'sent back'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "With her and family: voices, thoughts of harming the baby or herself, sleep, past highs, family, drugs, fever, headache, fits",
       "a": "<b>A voice orders her to put the baby in the river; high spirits after sertraline 3 years ago; aunt has bipolar illness; no fever, headache or drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "A voice that gives orders about the baby is the gravest sign; an antidepressant high reveals bipolar disorder.",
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
       "t": "Attention, mood, neck, womb, breasts, wound, legs, reflexes, thyroid",
       "a": "<b>Speaks fast, moods swing within minutes, attention comes and goes; womb and breasts normal; neck soft; reflexes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "No infection, meningitis or eclampsia is found; changing attention is common in this illness.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, CBC, sodium, TSH, urine, malaria if fever",
       "tier": 1,
       "tat": 40,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Sepsis, low sodium and thyroid storm can look the same.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is this?",
     "sec": "populations",
     "teach": "Postpartum psychosis: days 3–14, mania/mixed + delusions, confusion. Emergency: refer, admit. High risk in bipolar.",
     "options": [
      {
       "t": "Postpartum psychosis: a psychiatric emergency",
       "ok": true,
       "why": "Sleeplessness, false beliefs and orders about the baby on day 6.",
       "ref": "Bipolar chapter, populations"
      },
      {
       "t": "Baby blues",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Blues are tears that pass in days, without false beliefs."
      },
      {
       "t": "Joy and religious feeling",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Joy does not order a mother to drown her baby."
      },
      {
       "t": "Spirit possession; go home for a ritual",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Delay could cost two lives."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "manage",
     "teach": "Admit; a trained person with her always; baby never alone with her; calm room; breastfeeding by plan; tell family clearly.",
     "options": [
      {
       "t": "Admit now, with one person beside her day and night",
       "ok": true,
       "why": "Risk changes from minute to minute.",
       "ref": "Bipolar chapter, populations and management"
      },
      {
       "t": "Baby close, but never alone with her",
       "ok": true,
       "why": "It protects him and keeps the bond.",
       "ref": "STANDARD (not in chapter): postpartum psychosis safety"
      },
      {
       "t": "Leave the baby in her bed, as she loves him",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She loves him, and the voice still commands."
      },
      {
       "t": "Ask her to promise to be careful",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A promise cannot stop a commanding voice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Which first drug treatment?",
     "sec": "manage",
     "teach": "Antipsychotic: olanzapine 10 mg at night (NEML) or risperidone 2 mg; diazepam 5–10 mg short term for sleep. Stop or avoid antidepressant alone. Lithium by psychiatrist (breastfeeding caution).",
     "options": [
      {
       "t": "Olanzapine 10 mg at night, with a few nights of diazepam for sleep, watching the baby if he is breastfed",
       "ok": true,
       "why": "It treats the mood and the false beliefs, and brings sleep.",
       "ref": "Bipolar chapter, acute mania"
      },
      {
       "t": "Sertraline again",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It drives mania in bipolar disorder."
      },
      {
       "t": "Olanzapine 100 mg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Valproate, and she plans another baby soon",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It harms unborn babies severely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Refuses",
     "q": "She says, 'I am well,' and walks to the door with the baby. What do you do?",
     "sec": "manage",
     "teach": "Danger to baby and self: calm talk, call help, keep baby safe, treat under the hospital's protocol for involuntary care; IM haloperidol 5–10 mg + promethazine only if needed.",
     "options": [
      {
       "t": "Speak calmly, have a nurse take the baby, call the team, and treat her under the emergency protocol",
       "ok": true,
       "why": "The risk to life outweighs her refusal tonight.",
       "ref": "Bipolar chapter, agitation; Psychosis chapter, safety"
      },
      {
       "t": "Respect her wish and let them go",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She cannot weigh this choice while the voice commands."
      },
      {
       "t": "Four men hold her down at once",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Force first makes fear and injury."
      },
      {
       "t": "Argue that gods do not exist",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Arguing with a delusion raises danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Future",
     "q": "She recovers in 6 weeks. She asks about another child. What do you say?",
     "sec": "populations",
     "teach": "Most recover fully. Recurrence about 1 in 2 next birth; plan with psychiatrist, prevention from birth, sleep, contraception until ready; no valproate.",
     "options": [
      {
       "t": "You can, with a plan: psychiatrist before pregnancy, medicine around birth, protected sleep, close watch for 2 weeks",
       "ok": true,
       "why": "The risk is about one in two, and prevention works.",
       "ref": "Bipolar chapter, populations; risk figure STANDARD"
      },
      {
       "t": "Never have another child",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The choice is hers, with a good plan."
      },
      {
       "t": "It will not happen again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The risk is high, and she must know."
      },
      {
       "t": "Stop all medicine today",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Early stopping brings it back."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First two weeks after birth: no sleep + strange beliefs = emergency.</b> Ask about the baby, plainly.</li><li>Never alone; baby never alone with her. Admit.</li><li>An antidepressant 'high' means bipolar disorder: no antidepressant alone, no valproate.</li><li>She will recover. Plan the next birth.</li></ul>"
  });
})();
