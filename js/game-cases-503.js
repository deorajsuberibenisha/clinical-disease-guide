/* Clinical Quest cases, set 503 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the drug behind it.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "vomiting-since-the-new-antibiotic-67m",
   "chapter": "theophylline-toxicity",
   "chapterTitle": "Theophylline (aminophylline) toxicity",
   "title": "An old tablet, a new one",
   "teaser": "A 67-year-old man with COPD has vomited for two days. His hands tremble, his heart races. 'Stomach flu,' says the ward. On Monday someone gave him a second tablet for his chest.",
   "specialty": "Toxicology / Respiratory",
   "hue": 84,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Second Tablet",
   "diagnosis": "Theophylline poisoning after ciprofloxacin was added",
   "patient": "Man, 67 years, 50 kg",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "142",
    "BP": "98/54",
    "RR": "26",
    "Glucose": "232 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "First comes vomiting. Then come fits and a deadly heart rhythm."
   },
   "objectives": [
    {
     "t": "Find the poison in his own bag",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not trust the first level",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the fits with the right drug",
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
   "intro": "<p>He <b>vomits without stopping, trembles and cannot sleep</b>. He <b>has had no diarrhoea and no fever</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "All tablets, since when, new ones, doses, extra tablets in breathlessness; coffee, smoking stopped?; vomiting, stool, fever; fits; liver, heart; wish to die",
       "a": "<b>Theophylline slow-release 300 mg twice a day for years; CIPROFLOXACIN 500 mg twice a day for five days; stopped smoking two weeks ago; no extra tablets; no wish to die.</b>",
       "k": "key",
       "min": 1,
       "why": "Two traps at once: ciprofloxacin slows the breakdown, and so does giving up smoking.",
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
       "t": "Awareness, tremor, heart rhythm, lungs, belly, skin, neck (thyroid), reflexes",
       "a": "<b>Awake, restless; coarse tremor; pulse irregular; light wheeze; belly soft; thyroid normal.</b>",
       "k": "key",
       "min": 1,
       "why": "No diarrhoea, no fever, soft belly: this is not stomach flu.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Theophylline level now, and again every 2–4 hours",
       "tier": 1,
       "tat": 20,
       "a": "<b>58 mg/L, after three hours 66 mg/L (wanted 10–20).</b>",
       "k": "key",
       "why": "Slow-release tablets go on giving off the drug: it can still climb.",
       "sec": "invest"
      },
      {
       "t": "Potassium, glucose, creatinine, lactate",
       "tier": 1,
       "tat": 15,
       "a": "<b>Potassium 2.7; glucose 232; creatinine 1.3.</b>",
       "k": "key",
       "why": "Low potassium with high sugar: the picture of this poisoning.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Fast, irregular, many extra beats.</b>",
       "k": "key",
       "why": "It must run all the time.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stomach flu?",
     "q": "What is the most likely reason for all of it?",
     "sec": "glance",
     "teach": "Ciprofloxacin, erythromycin/clarithromycin, liver, heart failure, fever, giving up smoking: level rises. New drug + old theophylline = ask at once.",
     "options": [
      {
       "t": "Theophylline has risen to poisonous levels, because ciprofloxacin slows its breakdown",
       "ok": true,
       "why": "Vomiting, trembling, fast heart, low potassium: all of it fits.",
       "ref": "Theophylline chapter, glance, Bhutan note and presentation"
      },
      {
       "t": "Stomach flu",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has no diarrhoea, and stomach flu does not give extra beats."
      },
      {
       "t": "His COPD is worse",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It explains neither vomiting nor low potassium."
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear does not make potassium 2.7."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Get it out",
     "q": "He is awake and can swallow. How do you get the poison out?",
     "sec": "manage",
     "teach": "Charcoal 50 g, then 25 g every 4 h (STANDARD): it also draws the drug out of the blood. Ondansetron 4–8 mg first. Drowsy: tube only with safe airway.",
     "options": [
      {
       "t": "Charcoal by mouth again and again, with a strong drug against vomiting",
       "ok": true,
       "why": "One dose is not enough: the tablets go on giving off drug.",
       "ref": "Theophylline chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Make him vomit more",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He could breathe the vomit into his lungs."
      },
      {
       "t": "Water tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It leaves through the liver, not in the urine."
      },
      {
       "t": "Wait: it goes by itself",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The level is still rising."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium",
     "q": "Potassium 2.7. How much do you give?",
     "sec": "pearls",
     "teach": "It sits in the cells, and comes back. Give carefully: 10 mmol/h (STANDARD) with ECG, check every 2–4 h, goal about 3.5–4.",
     "options": [
      {
       "t": "Slowly, with ECG, and measure again every few hours",
       "ok": true,
       "why": "Later it streams back from the cells: too much could stop his heart.",
       "ref": "Theophylline chapter, glance and pearls; rate STANDARD"
      },
      {
       "t": "80 mmol in one hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At such a speed his heart could stop."
      },
      {
       "t": "None: it comes back by itself",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "At 2.7 with extra beats he needs some."
      },
      {
       "t": "Salbutamol by mask as well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It pushes potassium lower, and the heart faster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He has a fit",
     "q": "He has a fit that goes on. Which drug?",
     "sec": "pearls",
     "teach": "Diazepam 5–10 mg IV or midazolam; again; then phenobarbital/propofol + breathing tube. NOT phenytoin. A fit = dialysis.",
     "options": [
      {
       "t": "Diazepam or midazolam, if needed phenobarbital, and arrange dialysis",
       "ok": true,
       "why": "These fits hardly stop as long as the poison is there.",
       "ref": "Theophylline chapter, glance, manage, scenarios and pearls; doses STANDARD"
      },
      {
       "t": "Phenytoin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not work here, and can harm."
      },
      {
       "t": "Hold him down, and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Every minute costs brain and heart."
      },
      {
       "t": "More theophylline for his breath",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Theophylline is the poison here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dialysis, and after",
     "multi": true,
     "q": "When is dialysis needed, and what must change afterwards? Select all that are right.",
     "sec": "glance",
     "teach": "Dialysis: over 100 mg/L (single overdose), over 60 when taken for long (over 50 if very old or young), fits, shock, dangerous rhythm. 66 today = refer now.",
     "options": [
      {
       "t": "Refer him for dialysis now: over 60 in long-term use",
       "ok": true,
       "why": "The road takes hours, so do not wait for the first fit.",
       "ref": "Theophylline chapter, glance and Bhutan note"
      },
      {
       "t": "Inhalers in place of theophylline from now on",
       "ok": true,
       "why": "They help more, and the danger is smaller.",
       "ref": "Theophylline chapter; COPD choice STANDARD"
      },
      {
       "t": "Write 'theophylline: no ciprofloxacin, no erythromycin' in his book",
       "ok": true,
       "why": "Two good drugs together became a poison.",
       "ref": "Theophylline chapter, Bhutan note"
      },
      {
       "t": "Only above 200 mg/L",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could be dead by then."
      },
      {
       "t": "He should begin smoking again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would lower the level, and destroy his lungs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Theophylline + vomiting, tremor, fast heart, low potassium: poisoning.</b></li><li>Ask about ciprofloxacin, erythromycin, and giving up smoking.</li><li>Level every 2–4 hours. Charcoal again and again.</li><li>Fits: diazepam, not phenytoin. Dialysis early.</li></ul>"
  });

  add({
   "id": "the-click-has-gone-soft-41f",
   "chapter": "prosthetic-heart-valves",
   "chapterTitle": "Prosthetic heart valves: anticoagulation and follow-up",
   "title": "The clock has stopped ticking",
   "teaser": "For nine years a 41-year-old woman's husband has heard her heart tick at night. Since Sunday it is quiet. She cannot lie flat any more. In town they changed her blood thinner to 'something modern'.",
   "specialty": "Cardiology",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listen for the Tick",
   "diagnosis": "Clot on a mechanical mitral valve",
   "patient": "Woman, 41 years, 53 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "88/60",
    "Pulse": "128",
    "SpO2": "85%",
    "RR": "34"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One leaf of the valve is stuck. If the second one sticks, her heart stops."
   },
   "objectives": [
    {
     "t": "Hear what is missing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the one drug that protects",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Act before the second leaf sticks",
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
   "intro": "<p>She has <b>been getting more breathless for five days</b>. She has a <b>metal valve since rheumatic disease</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which valve, when, INR book, last INR, drugs changed: when, why; fever, teeth; speech, arm, leg, eye; bleeding; pregnancy; last meal",
       "a": "<b>Metal mitral valve; warfarin until six weeks ago, then rivaroxaban 'because no blood tests are needed'; no fever; ten minutes without speech on Friday; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "The speech on Friday was a small clot from the valve: a warning.",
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
       "t": "Heart: click, murmur; lungs, neck veins, legs, liver, nerves, pulses, skin, nails",
       "a": "<b>Click MUFFLED; soft sound in diastole; crackles up to the top; neck veins full; nerves normal; no spots in the skin.</b>",
       "k": "key",
       "min": 1,
       "why": "A healthy metal valve clicks sharply, often heard without a stethoscope.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound, best through the gullet",
       "tier": 1,
       "tat": 20,
       "a": "<b>One leaf does not move, clot of 12 mm, pressure step 18 mmHg.</b>",
       "k": "key",
       "why": "It is urgent, within the hour.",
       "sec": "invest"
      },
      {
       "t": "INR, blood count, creatinine, blood group",
       "tier": 1,
       "tat": 15,
       "a": "<b>INR 1.1; Hb 11.4; creatinine 1.2.</b>",
       "k": "key",
       "why": "INR says nothing about rivaroxaban, but shows that warfarin is missing.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures, three",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative later.</b>",
       "k": "key",
       "why": "An infected valve looks similar. Always take them with fever.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tick",
     "q": "Metal valve, muffled click, breathless. What do you think of first?",
     "sec": "glance",
     "teach": "New breathlessness, stroke, fever or altered click with an artificial valve = echo the same hour. Clot, tissue growth, infection, leak at the rim.",
     "options": [
      {
       "t": "A clot on the valve, until ultrasound shows something else",
       "ok": true,
       "why": "The missing sound is the most important finding.",
       "ref": "Artificial valve chapter, glance, presentation and scenarios"
      },
      {
       "t": "Pneumonia: antibiotics, and wait",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "No fever, and the click is gone."
      },
      {
       "t": "Asthma",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her neck veins are full, and the click is muffled."
      },
      {
       "t": "The valve has settled in well",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "After nine years it should tick as on the first day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Something modern",
     "q": "Why was the change to rivaroxaban so dangerous?",
     "sec": "pearls",
     "teach": "Metal valve: warfarin only, for life. Aortic INR 2.5 (with risk 3.0), mitral 3.0. New tablets: more clots and strokes in trials. Tissue valve: different.",
     "options": [
      {
       "t": "On metal valves only warfarin protects. The new tablets led to more clots and strokes",
       "ok": true,
       "why": "'No blood tests' was the wrong reason.",
       "ref": "Artificial valve chapter, glance and pearls"
      },
      {
       "t": "The dose was too small",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "At any dose it is the wrong drug."
      },
      {
       "t": "It was not dangerous, only chance",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It has been shown in trials."
      },
      {
       "t": "Aspirin alone would have been right",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not protect a metal valve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "88/60, SpO₂ 85%, one leaf stuck. What is to be done?",
     "sec": "scenarios",
     "teach": "Heparin IV + oxygen/CPAP + careful furosemide. At once: surgery OR clot-dissolving drug (e.g. alteplase 25 mg slowly over 6–25 h: STANDARD), decided with the heart surgeon. No surgeon near + shock: dissolve.",
     "options": [
      {
       "t": "Heparin into the vein, and at once decide with the heart centre: surgery or a drug that dissolves the clot",
       "ok": true,
       "why": "This woman has hours, not days.",
       "ref": "Artificial valve chapter, glance and scenarios; treatment STANDARD"
      },
      {
       "t": "Begin warfarin, and look again in five days",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Warfarin needs days, and she does not have them."
      },
      {
       "t": "Two litres of fluid for the pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her lungs are already full."
      },
      {
       "t": "Metoprolol for the fast pulse only",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It takes away her last reserve while the clot stays."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Goals",
     "multi": true,
     "q": "She survives. What belongs into her INR book? Select all.",
     "sec": "glance",
     "teach": "Goal in numbers. INR every 1–4 weeks. Antibiotics, TB drugs, herbs change it. Vomits for 2 days: check. INR too high without bleeding: do not give large vitamin K.",
     "options": [
      {
       "t": "'Metal mitral valve: warfarin for life, INR goal 3.0. No new tablets'",
       "ok": true,
       "why": "Every doctor and every pharmacy sees it.",
       "ref": "Artificial valve chapter, glance and Bhutan note"
      },
      {
       "t": "Amoxicillin 2 g one hour before a tooth is pulled",
       "ok": true,
       "why": "So germs from the mouth do not settle on the valve.",
       "ref": "Artificial valve chapter, drugs; time STANDARD"
      },
      {
       "t": "Fever: three blood cultures BEFORE any antibiotic",
       "ok": true,
       "why": "Otherwise nobody finds the germ on the valve.",
       "ref": "Artificial valve chapter, scenarios and pearls"
      },
      {
       "t": "Stop warfarin before each small procedure",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It opens the door to the next clot."
      },
      {
       "t": "No green vegetables ever again",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The same amount each week is right."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A wish",
     "q": "She asks, 'Can I have another child?' What do you say?",
     "sec": "populations",
     "teach": "High risk. Plan BEFORE: warfarin can harm the baby in weeks 6–12, heparin protects the valve less well. Heart centre + obstetrician. Until then contraception without oestrogen.",
     "options": [
      {
       "t": "'Please plan it with the heart centre first. Warfarin can harm the child, and without it your valve is in danger'",
       "ok": true,
       "why": "Both dangers must be weighed before, not after the test.",
       "ref": "Artificial valve chapter, populations; weeks STANDARD"
      },
      {
       "t": "'Stop warfarin as soon as you are pregnant'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without protection the valve would clot again."
      },
      {
       "t": "'No problem'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The danger for her and the child is high."
      },
      {
       "t": "'Never talk about it again'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then she would do it without help."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Metal valve: the click is muffled, or she is breathless: ultrasound within the hour.</b></li><li>Only warfarin, for life. Never the new tablets.</li><li>Clot: heparin, and at once surgery or dissolving.</li><li>Fever: cultures before antibiotics.</li></ul>"
  });

  add({
   "id": "four-days-after-the-heart-attack-56m",
   "chapter": "left-ventricular-thrombus",
   "chapterTitle": "Left ventricular thrombus",
   "title": "Quiet in the tip of the heart",
   "teaser": "Four days after a large heart attack a 56-year-old man feels well and packs his bag. The last ultrasound before he goes home shows something round in the tip of the heart. It moves.",
   "specialty": "Cardiology",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before He Packs",
   "diagnosis": "Clot in the left heart chamber after a heart attack",
   "patient": "Man, 56 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "112/70",
    "Pulse": "78",
    "SpO2": "97%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If it breaks away, it flies to the brain, a leg or the bowel."
   },
   "objectives": [
    {
     "t": "Look before he goes home",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Add the right thing, not too much",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Set an end date",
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
   "intro": "<p>He had an infarct of the front wall and got <b>a stent on the first day</b>. He takes <b>aspirin and clopidogrel</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hours until the stent, breath, chest pain; speech, arm, leg, belly pain; bleeding: stomach, stool, head; kidneys, alcohol; other tablets; who counts his tablets",
       "a": "<b>11 hours from pain to stent; no breathlessness; nerves and legs always fine; stomach ulcer eight years ago; one beer on Sundays; daughter fills the tablet box.</b>",
       "k": "key",
       "min": 1,
       "why": "11 hours: much muscle was lost. Ulcer: watch out for bleeding.",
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
       "t": "Heart, lungs, legs: pulses, skin; nerves, belly, wrist where the stent went in",
       "a": "<b>Soft third sound; lungs clear; all pulses good; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Pulses today are the comparison for tomorrow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound, if possible with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Tip does not move; clot 17 mm, moving; ejection fraction 32%.</b>",
       "k": "key",
       "why": "Without contrast up to half of them are missed. In doubt: MRI.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 13.8; creatinine 1.0; liver normal.</b>",
       "k": "key",
       "why": "It decides whether he may have a blood thinner, and how much.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why there",
     "q": "Why did a clot form in this place?",
     "sec": "glance",
     "teach": "Large front wall infarct + tip stands still + EF under 40%. Blood pools like in a dead river bend. Look before discharge in every one.",
     "options": [
      {
       "t": "The tip no longer moves, so blood stands still there and clots",
       "ok": true,
       "why": "Damaged wall and still water: both are there.",
       "ref": "Ventricular thrombus chapter, glance and invest"
      },
      {
       "t": "The stent has closed",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He has no pain, and the clot lies in the chamber."
      },
      {
       "t": "He slept too much",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It lies in the heart, not in a leg."
      },
      {
       "t": "It is a tumour",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A tumour does not grow in four days after an infarct."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is it enough",
     "q": "'He already takes aspirin and clopidogrel. That is thin enough.' What do you say?",
     "sec": "manage",
     "teach": "Those hold platelets (stent). For the clot: blood thinner in FULL dose: apixaban 5 mg × 2 or warfarin INR 2–3 (heparin until reached). Low dose: treated too little.",
     "options": [
      {
       "t": "No: he needs a real blood thinner in full dose as well",
       "ok": true,
       "why": "Platelet tablets protect the stent, not from this clot.",
       "ref": "Ventricular thrombus chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "Yes, it is enough",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In one of ten it flies to the brain."
      },
      {
       "t": "Apixaban in a quarter of the dose, to be careful",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too little protects neither brain nor heart."
      },
      {
       "t": "Dissolve it with alteplase",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could break into pieces."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three at once",
     "q": "Aspirin, clopidogrel AND apixaban. How long may he take all three?",
     "sec": "pearls",
     "teach": "One week, at most one month. Then apixaban + clopidogrel. Omeprazole → better pantoprazole with clopidogrel (STANDARD). No ibuprofen.",
     "options": [
      {
       "t": "About a week, at most a month, then without aspirin, and with stomach protection",
       "ok": true,
       "why": "With three he bleeds two to three times as often. His ulcer!",
       "ref": "Ventricular thrombus chapter, Bhutan note, manage and pearls"
      },
      {
       "t": "A year",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He would bleed sooner than clot."
      },
      {
       "t": "Leave out clopidogrel from today",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The four-day-old stent could close."
      },
      {
       "t": "All for life",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would harm more than it helps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The leg",
     "q": "Next morning he shouts: the right leg is ice-cold, white, without pulse. What now?",
     "sec": "presentation",
     "teach": "Clot has flown into the leg: 6 hours. Heparin at once, surgeon pulls it out. Do not warm, do not raise.",
     "options": [
      {
       "t": "The clot has flown into his leg: heparin, and the surgeon at once",
       "ok": true,
       "why": "After about six hours the muscle dies.",
       "ref": "Ventricular thrombus chapter, presentation; time and steps STANDARD"
      },
      {
       "t": "Hot-water bottle",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Skin without blood burns easily."
      },
      {
       "t": "Raise the leg, and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Even less blood would reach it."
      },
      {
       "t": "Ultrasound tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tomorrow the leg will be lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The end date",
     "multi": true,
     "q": "What stands in his letter when he goes home? Select all.",
     "sec": "glance",
     "teach": "Ultrasound after 3 months: gone + heart better: stop blood thinner. Still there: go on. Heart failure tablets: ACE inhibitor, beta-blocker, spironolactone...",
     "options": [
      {
       "t": "'Ultrasound after three months, then decide whether the blood thinner stops'",
       "ok": true,
       "why": "Without a date he would take it for ever, or stop too early.",
       "ref": "Ventricular thrombus chapter, glance, manage and pearls"
      },
      {
       "t": "'Aspirin stops on [date]' written out for the daughter",
       "ok": true,
       "why": "She fills the box, so she must know.",
       "ref": "Ventricular thrombus chapter, pearls; STANDARD"
      },
      {
       "t": "Tablets that help the weak heart recover",
       "ok": true,
       "why": "When the tip moves again, no new clot forms.",
       "ref": "Ventricular thrombus chapter, manage"
      },
      {
       "t": "'Stop everything when you feel well'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He has felt well the whole time."
      },
      {
       "t": "'Strict bed rest for three months'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It weakens him, and brings clots in the legs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Large front wall infarct: look for a clot before discharge.</b></li><li>Blood thinner in full dose for about three months.</li><li>All three together only for a week to a month, with stomach protection.</li><li>Ultrasound after three months decides.</li></ul>"
  });

  add({
   "id": "back-from-the-clinic-abroad-29f",
   "chapter": "ovarian-hyperstimulation",
   "chapterTitle": "Ovarian hyperstimulation syndrome (OHSS)",
   "title": "She has kept it a secret",
   "teaser": "A 29-year-old woman has gained six kilos in five days. Her belly is tight, she passes hardly any urine. She will say where she was last week only when her mother-in-law has left the room.",
   "specialty": "Gynaecology",
   "hue": 312,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Kilos in Five Days",
   "diagnosis": "Severe ovarian hyperstimulation after fertility treatment",
   "patient": "Woman, 29 years, 48 kg before",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "118",
    "BP": "94/58",
    "SpO2": "93%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Water leaves her blood and fills belly and chest. What stays behind clots."
   },
   "objectives": [
    {
     "t": "Ask in private",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give water, do not chase it away",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the clot",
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
   "intro": "<p>She <b>vomits, is breathless when lying</b>, and <b>has passed 250 mL of urine since yesterday</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: injections for a child, egg collection when, how many, embryos put back; last period, pain on one side, bleeding, fever; arm, neck, leg; breath; earlier illness, cysts on ovaries",
       "a": "<b>Egg collection in India eight days ago, 24 eggs, one embryo put back; many small cysts known; no fever; no pain on one side; both legs the same.</b>",
       "k": "key",
       "min": 1,
       "why": "24 eggs and many cysts: a high risk. She must not feel ashamed of it.",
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
       "t": "Belly gently, WITHOUT pressing deep; girth, weight; lungs, legs, neck, arms; awareness",
       "a": "<b>Belly tense with water, not hard; no breath sound at the right base; calves and neck normal; dry mouth.</b>",
       "k": "key",
       "min": 1,
       "why": "The ovaries are as large as oranges, and can tear under hard pressure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count: haematocrit, white cells",
       "tier": 1,
       "tat": 10,
       "a": "<b>Haematocrit 52%, white cells 23.</b>",
       "k": "key",
       "why": "Over 45 severe, over 55 life-threatening. The blood is as thick as syrup.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, creatinine, albumin, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>129; 5.3; 1.3; albumin 2.4.</b>",
       "k": "key",
       "why": "Kidneys get too little blood.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both ovaries 12 cm, much water in the belly, some at the right lung.</b>",
       "k": "key",
       "why": "It also shows blood flow: twisted ovary?",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test",
       "tier": 2,
       "tat": 5,
       "a": "<b>Too early, repeat in a week.</b>",
       "k": "key",
       "why": "If she is pregnant, it lasts longer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Fertile age, swollen belly, water, thick blood. What must you ask?",
     "sec": "glance",
     "teach": "Any injections for a child or abroad in the last weeks? Alone! Otherwise: twisted ovary, ectopic pregnancy, infection, bleeding, liver, TB.",
     "options": [
      {
       "t": "In private: 'Have you had injections to have a child?'",
       "ok": true,
       "why": "Without this question she would be treated for liver disease.",
       "ref": "Hyperstimulation chapter, glance, Bhutan note and ddx"
      },
      {
       "t": "In front of all: 'Are you pregnant?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In front of the family she would say nothing."
      },
      {
       "t": "Nothing: water in the belly is TB",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "TB does not come in five days."
      },
      {
       "t": "How much alcohol she drinks, and no more",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It would lead the wrong way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water",
     "q": "Pressure 94/58, haematocrit 52, hardly any urine, belly full of water. Furosemide?",
     "sec": "pearls",
     "teach": "No! Ringer's/saline 1 L over an hour, then by urine and haematocrit; not helping: albumin 20% 100–200 mL (STANDARD). Furosemide only when the vessels are full.",
     "options": [
      {
       "t": "No: first fluid into the vein, and albumin if that is not enough",
       "ok": true,
       "why": "The water is in the wrong place: her vessels are empty.",
       "ref": "Hyperstimulation chapter, manage and pearls; amounts STANDARD"
      },
      {
       "t": "Yes, 80 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The blood would become thicker still: stroke."
      },
      {
       "t": "Nothing to drink, no drip",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without fluid her kidneys would fail."
      },
      {
       "t": "Eight litres in one night",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would run into belly and lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tense belly",
     "q": "In the evening she can hardly breathe, and passes 10 mL an hour. What helps?",
     "sec": "manage",
     "teach": "Needle under ultrasound (ovaries!), 1–2 L or more slowly, with fluid/albumin alongside. Urine often flows within the hour.",
     "options": [
      {
       "t": "Let water out of the belly with a needle under ultrasound",
       "ok": true,
       "why": "The pressure weighs on kidneys and lungs.",
       "ref": "Hyperstimulation chapter, glance, manage and scenarios; amount STANDARD"
      },
      {
       "t": "A needle without ultrasound",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could go into a large ovary: heavy bleeding."
      },
      {
       "t": "Take out both ovaries",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would destroy her hope for a child, and is dangerous."
      },
      {
       "t": "Wait until morning",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her kidneys are failing tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two tablets",
     "multi": true,
     "q": "What do you order for the coming days? Select all.",
     "sec": "manage",
     "teach": "Enoxaparin 40 mg daily (STANDARD), for weeks if pregnant. Paracetamol, ondansetron. Weight, girth, urine, haematocrit each day. Pregnancy goes on normally. No deep pressing, no sex, no sport.",
     "options": [
      {
       "t": "Enoxaparin each day against clots",
       "ok": true,
       "why": "Thick blood and hormones: clots, even in arm and neck.",
       "ref": "Hyperstimulation chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "Paracetamol, and no ibuprofen or diclofenac",
       "ok": true,
       "why": "Those would finish off her kidneys.",
       "ref": "Hyperstimulation chapter, glance, drugs and pearls"
      },
      {
       "t": "Weight, girth, urine and haematocrit each day",
       "ok": true,
       "why": "These four numbers tell better than her face how she is doing.",
       "ref": "Hyperstimulation chapter, invest"
      },
      {
       "t": "Another injection with hCG",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is the match that lit the fire."
      },
      {
       "t": "Strict bed rest, without moving her legs",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Lying still invites the next clot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks later",
     "q": "She is pregnant and well. Now the left arm is thick, and her neck hurts. What is it?",
     "sec": "scenarios",
     "teach": "After fertility treatment: arm + neck veins! Doppler. Enoxaparin 1 mg/kg × 2 through the pregnancy and at least 6 weeks after (STANDARD). No warfarin, no new tablets.",
     "options": [
      {
       "t": "A clot in the arm or neck vein: ultrasound, and full-dose heparin",
       "ok": true,
       "why": "In this illness clots like these unusual places.",
       "ref": "Hyperstimulation chapter, presentation and scenarios; duration STANDARD"
      },
      {
       "t": "Slept badly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Tomorrow it could be in the lung."
      },
      {
       "t": "Warfarin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It harms the child in the first weeks."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can go on under treatment."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young woman, swollen belly in days: ask in private about fertility treatment.</b></li><li>Thick blood: fluid and albumin, no furosemide.</li><li>Tense and no urine: needle under ultrasound.</li><li>Heparin against clots. No ibuprofen.</li></ul>"
  });

  add({
   "id": "thinner-with-his-heart-tablet-68m",
   "chapter": "amiodarone-thyroid-dysfunction",
   "chapterTitle": "Amiodarone-associated thyroid dysfunction",
   "title": "The heart tablet that hit the neck",
   "teaser": "For two years amiodarone kept a 68-year-old man's heart in rhythm. Now it is racing again. 'Then we double it,' says the clinic. He has lost nine kilos, and his hands are warm and wet.",
   "specialty": "Endocrinology / Cardiology",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Which Kind of Fire",
   "diagnosis": "Overactive thyroid from amiodarone (type 2, by destruction)",
   "patient": "Man, 68 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "136",
    "BP": "142/68",
    "Temp": "37.5 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His weak heart cannot stand this speed for long."
   },
   "objectives": [
    {
     "t": "Do not double the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find out which kind it is",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the heart meanwhile",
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
   "intro": "<p>For six weeks he <b>has been trembling, sweating and losing weight although he eats</b>. His <b>heart stumbles again</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Amiodarone: dose, since when; last thyroid test; weight, sweating, stool, sleep; neck pain, lump; iodine salt, contrast; breath, legs; blood thinner, bleeding; eyes",
       "a": "<b>200 mg daily for two years; no thyroid test for 19 months; no neck pain; never a goitre; breathless on stairs for two weeks; warfarin, INR rising.</b>",
       "k": "key",
       "min": 1,
       "why": "The thyroid test is due every six months. The INR rises because the thyroid runs too fast.",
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
       "t": "Neck: size, lumps, tender, humming; eyes, hands, heart, lungs, legs, muscles",
       "a": "<b>Thyroid small, no lumps, not tender, no humming; eyes normal; fine tremor; warm hands; irregular pulse; ankles swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "No goitre, no eye signs: against Graves and lumps.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, free T4, free T3",
       "tier": 1,
       "tat": 20,
       "a": "<b>TSH under 0.01; free T4 5.9 (0.8–1.8); T3 high.</b>",
       "k": "key",
       "why": "A slightly raised T4 with NORMAL TSH would be harmless on amiodarone.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the thyroid with colour Doppler",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal size, NO blood flow.</b>",
       "k": "key",
       "why": "No flow: destroyed (type 2). Much flow: overworking (type 1).",
       "sec": "invest"
      },
      {
       "t": "Antibodies (TRAb)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It excludes Graves disease.",
       "sec": "invest"
      },
      {
       "t": "INR, liver, ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>INR 4.4; liver normal; atrial fibrillation 136.</b>",
       "k": "key",
       "why": "Lower the warfarin dose, otherwise he bleeds.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Double it?",
     "q": "'The heart is racing again, so we double amiodarone.' What do you say?",
     "sec": "glance",
     "teach": "New fast rhythm on amiodarone: TSH first. 200 mg holds about 75 mg of iodine, many hundred times the daily need.",
     "options": [
      {
       "t": "First TSH and free T4: amiodarone can itself be the reason",
       "ok": true,
       "why": "It is more than a third iodine.",
       "ref": "Amiodarone thyroid chapter, glance and presentation"
      },
      {
       "t": "Yes, 400 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would pour oil on the fire."
      },
      {
       "t": "Yes, and digoxin too",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Digoxin works badly here, and amiodarone raises its level."
      },
      {
       "t": "Old age makes one thin",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nine kilos in six weeks have a cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which kind",
     "q": "Small thyroid, no lumps, no blood flow in Doppler. Which kind is it, and what treats it?",
     "sec": "glance",
     "teach": "Type 1: goitre, much flow, makes too much: carbimazole 40 mg+. Type 2: normal gland, no flow, leaks: prednisolone 0.5 mg/kg = about 30 mg, taper over 3 months (STANDARD). Unclear: both.",
     "options": [
      {
       "t": "Type 2, the gland is falling apart and leaking: prednisolone",
       "ok": true,
       "why": "Carbimazole stops making, but here the store is running out.",
       "ref": "Amiodarone thyroid chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "Type 1: carbimazole alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It would hardly act for weeks."
      },
      {
       "t": "Radioactive iodine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The gland is full of iodine, and takes up none."
      },
      {
       "t": "Levothyroxine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He already has far too much of it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heart",
     "q": "How do you protect his heart in the meantime?",
     "sec": "manage",
     "teach": "Propranolol 20–40 mg × 3, or bisoprolol in a weak heart, start low; furosemide if water. Stays blood-thinned, INR now 4.4: leave out a dose, lower, check in days.",
     "options": [
      {
       "t": "A beta-blocker in small steps, treat the water, and lower the warfarin because of the INR of 4.4",
       "ok": true,
       "why": "With a fast thyroid less warfarin is needed.",
       "ref": "Amiodarone thyroid chapter, manage and drugs; details STANDARD"
      },
      {
       "t": "Nothing until the thyroid is calm",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It takes weeks, and he is already failing."
      },
      {
       "t": "Go on with warfarin as before",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He could bleed into the brain."
      },
      {
       "t": "Shock the heart into rhythm at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would hardly last as long as the thyroid races."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop amiodarone?",
     "q": "Does amiodarone have to go?",
     "sec": "scenarios",
     "teach": "Decide with the heart doctor. It stays in the body for months. For dangerous rhythms sometimes on. Not under control + heart failing: take out the thyroid.",
     "options": [
      {
       "t": "Decide it together with the heart doctor: what does he need it for, and is there something else?",
       "ok": true,
       "why": "Even when stopped it acts for months. For some it saves lives.",
       "ref": "Amiodarone thyroid chapter, glance, manage and scenarios"
      },
      {
       "t": "Always stop at once, alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A deadly rhythm could come back."
      },
      {
       "t": "Never stop",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Here there may be a better way."
      },
      {
       "t": "Take it every second hour",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would become a poisoning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other way round",
     "multi": true,
     "q": "What is true for all who take amiodarone? Select all.",
     "sec": "pearls",
     "teach": "Before: TSH, liver, chest X-ray, ECG, eyes. Every 6 months TSH + liver, and up to 1–2 years after stopping. Cough/breathless: lung.",
     "options": [
      {
       "t": "TSH before starting, every six months, and for one to two years after stopping",
       "ok": true,
       "why": "The iodine stays in the body for a long time.",
       "ref": "Amiodarone thyroid chapter, glance, invest and pearls"
      },
      {
       "t": "If the thyroid becomes too SLOW, give levothyroxine and go on with amiodarone",
       "ok": true,
       "why": "It is easily treated, and he keeps his heart protected.",
       "ref": "Amiodarone thyroid chapter, glance and pearls"
      },
      {
       "t": "T4 slightly up with normal TSH: only check again",
       "ok": true,
       "why": "It is an expected effect.",
       "ref": "Amiodarone thyroid chapter, ddx and scenarios"
      },
      {
       "t": "No test needed if one feels well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It begins before one feels it."
      },
      {
       "t": "No iodised salt for the whole village",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The village needs it, and one tablet holds far more."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>On amiodarone and suddenly fast again, thin or trembling: TSH, not a double dose.</b></li><li>Doppler: no flow = prednisolone, much flow = carbimazole.</li><li>Check the INR: it rises.</li><li>TSH every six months, and for up to two years after stopping.</li></ul>"
  });
})();
