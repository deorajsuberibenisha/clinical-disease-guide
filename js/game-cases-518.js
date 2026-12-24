/* Clinical Quest cases, set 518 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the messenger, not the cause.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "liver-values-of-seven-thousand-56f",
   "chapter": "hypoxic-hepatitis",
   "chapterTitle": "Hypoxic (ischaemic) hepatitis",
   "title": "ALT 7,400",
   "teaser": "ALT 7,400. 'Acute hepatitis!' The whole ward hunts for a virus. But the 56-year-old woman's hands are ice-cold, and her pulse is flying at 160. Her liver is not ill. It is suffocating.",
   "specialty": "Cardiology / Hepatology",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Liver Is the Messenger",
   "diagnosis": "Hypoxic hepatitis from a failing heart",
   "patient": "Woman, 56 years, 48 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "82/54",
    "Pulse": "158, irregular",
    "SpO2": "90%",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every hour of too little flow kills liver, kidney and bowel. The virus test will not save her."
   },
   "objectives": [
    {
     "t": "Read the pattern of the numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the circulation, not the number",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Exclude the one poison with an antidote",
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
   "intro": "<p>She has had <b>a narrow heart valve since rheumatic fever</b>. For two days <b>she has been breathless, dizzy, and hardly passes urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last days: faint, breath, heart racing, fever, bleeding; valve; missed tablets; PARACETAMOL: how much, how long; mushrooms, herbs, TB drugs; hepatitis contact, transfusions; alcohol; urine",
       "a": "<b>Heart has raced for two days; ran out of metoprolol a week ago; paracetamol 500 mg twice, nothing else; no herbs, no contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Tablets ran out, heart races, narrow valve: the pump has no time to fill.",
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
       "t": "Hands, skin, neck veins, lungs, heart, liver, legs, awareness",
       "a": "<b>Hands cold, marbled knees; neck veins full; crackles; low rumbling after the beat; liver large and sore; a little confused.</b>",
       "k": "key",
       "min": 1,
       "why": "Cold + full veins: the pump is failing, not the filling.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ALT, AST, LDH, bilirubin, INR",
       "tier": 1,
       "tat": 15,
       "a": "<b>ALT 7,400; AST 9,800; LDH 11,000; bilirubin 2.6; INR 2.4.</b>",
       "k": "key",
       "why": "LDH as high as this: lack of blood. In a virus LDH is much lower.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine",
       "tier": 1,
       "tat": 5,
       "a": "<b>7.8; 2.9.</b>",
       "k": "key",
       "why": "The kidney is suffocating with it.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level, hepatitis A, B, C, E",
       "tier": 1,
       "tat": 15,
       "a": "<b>Not measurable; all negative.</b>",
       "k": "key",
       "why": "The antidote exists only for one of the causes: so always ask and measure.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound with liver veins",
       "tier": 1,
       "tat": 20,
       "a": "<b>Mitral valve 0.8 cm², left atrium very large, liver veins wide and OPEN.</b>",
       "k": "key",
       "why": "Open veins exclude a clot in the liver veins.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "ALT 7,400, LDH 11,000, cold hands, 82/54. What has happened to the liver?",
     "sec": "glance",
     "teach": "In thousands: lack of flow/oxygen, paracetamol, virus, (mushroom, drug, liver vein clot). Shock + LDH huge = lack of flow. 80%: heart failure behind it.",
     "options": [
      {
       "t": "It has received too little blood and oxygen, because the heart fails",
       "ok": true,
       "why": "The number is a cry for help from the circulation.",
       "ref": "Hypoxic hepatitis chapter, glance and pearls"
      },
      {
       "t": "Viral hepatitis: isolate, and rest",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Rest would let her die of heart failure."
      },
      {
       "t": "Fatty liver",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It never reaches thousands."
      },
      {
       "t": "Gallstones",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They would raise bilirubin and ALP first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The poison",
     "q": "Which question and which test must never be missing with such values?",
     "sec": "pearls",
     "teach": "Paracetamol: amount, days, combination products, low weight + fasting. Level. If unclear: acetylcysteine 150 mg/kg in 1 h: harms little.",
     "options": [
      {
       "t": "Paracetamol: ask, count the tablets, and measure the level",
       "ok": true,
       "why": "It is the only frequent cause with an antidote.",
       "ref": "Hypoxic hepatitis chapter, glance, scenarios and pearls"
      },
      {
       "t": "Cholesterol",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not help tonight."
      },
      {
       "t": "Vitamin D",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has nothing to do with this."
      },
      {
       "t": "None, as the virus tests are running",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The antidote works best early."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat what?",
     "q": "82/54, pulse 158 irregular, valve 0.8 cm², crackles. Which treatment saves the liver?",
     "sec": "manage",
     "teach": "UNSTABLE by the rhythm: shock 120–200 J synchronised under light sedation + heparin; then rate slow (pulse 60–80 gives time to fill), furosemide when pressure allows, noradrenaline, valve centre. NOT litres of saline.",
     "options": [
      {
       "t": "Slow the heart: an electric shock now, as she is unstable, then rate control, and get the valve opened",
       "ok": true,
       "why": "Only a slower heart can fill through the narrow door.",
       "ref": "Hypoxic hepatitis chapter, glance and manage; rhythm treatment STANDARD"
      },
      {
       "t": "Liver protection tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They do not bring blood to the liver."
      },
      {
       "t": "Three litres of saline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her lungs would drown behind the narrow valve."
      },
      {
       "t": "Salbutamol for her breath",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It drives the pulse even higher."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "Day three: warm hands, urine flows. ALT 2,100, LDH 900. 'So the hepatitis is healing.' What does the course prove?",
     "sec": "invest",
     "teach": "Typical: peak on day 1–3, then half each day. A virus needs weeks. If it does not fall: circulation still bad, or another cause. INR + awareness decide the outlook.",
     "options": [
      {
       "t": "This steep fall once the blood flows again proves the diagnosis",
       "ok": true,
       "why": "A virus would take weeks for this way.",
       "ref": "Hypoxic hepatitis chapter, glance and Bhutan note"
      },
      {
       "t": "It proves a mild virus",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No virus falls like this within two days."
      },
      {
       "t": "It means that the liver is dead",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then INR would rise, and she would fall asleep."
      },
      {
       "t": "Nothing: stop measuring",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "INR and ALT must be followed until safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "What prevents the next collapse? Select all.",
     "sec": "scenarios",
     "teach": "Narrow mitral valve + AF: WARFARIN (not apixaban), INR 2–3. Beta-blocker never run out: 3-month supply. Valve: balloon/operation NOW. Penicillin every 3–4 weeks. Fever, pregnancy, altitude: early check.",
     "options": [
      {
       "t": "Open the valve as soon as she is stable",
       "ok": true,
       "why": "It is the root of everything.",
       "ref": "Hypoxic hepatitis chapter, Bhutan note and manage; valve plan STANDARD"
      },
      {
       "t": "A supply of her rate-slowing tablet that never runs out, and warfarin",
       "ok": true,
       "why": "One empty box began all this.",
       "ref": "Hypoxic hepatitis chapter, manage; warfarin STANDARD"
      },
      {
       "t": "Tell her: racing heart and breathlessness mean hospital the same day",
       "ok": true,
       "why": "Two days were two days too long.",
       "ref": "Hypoxic hepatitis chapter, populations; STANDARD"
      },
      {
       "t": "No paracetamol ever again, even in small doses",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "In normal doses it was not to blame."
      },
      {
       "t": "A liver diet for life",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Her liver was only the messenger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>ALT in the thousands: first look at pressure, pulse and hands.</b></li><li>LDH very high and a steep fall: the liver lacked blood.</li><li>Always ask about and measure paracetamol.</li><li>Treat the heart, and the liver heals.</li></ul>"
  });

  add({
   "id": "one-arm-does-not-startle-0d",
   "chapter": "neonatal-brachial-plexus-palsy",
   "chapterTitle": "Neonatal brachial plexus palsy (Erb palsy)",
   "title": "One arm does not startle",
   "teaser": "A heavy newborn, a stuck shoulder, a hard pull. Now one arm lies limp beside him. 'It will come back by itself.' Mostly that is true. But there is a date by which you must know if it is not.",
   "specialty": "Newborn care / Physiotherapy",
   "hue": 140,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Three-Month Date",
   "diagnosis": "Nerve injury of the arm at birth (Erb palsy)",
   "patient": "Boy, 6 hours old, 4.4 kg",
   "setting": "District hospital",
   "vitals": {
    "RR": "48",
    "SpO2": "97%",
    "Pulse": "142",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Overlooked, he will never be able to put his hand to his mouth."
   },
   "objectives": [
    {
     "t": "Examine arm, eye and breath",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell nerve from bone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach exercises, and know the date",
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
   "intro": "<p>The right arm <b>lies straight, turned inwards, the hand bent like a waiter hiding a tip</b>. The <b>fingers move</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth: how long was the shoulder stuck, which arm, pulled; mother's sugar; weight; cry; breathing, feeding; earlier heavy children; fever, waters",
       "a": "<b>Shoulder stuck for three minutes, right arm in front; mother's sugar never tested; feeds well.</b>",
       "k": "key",
       "min": 1,
       "why": "Heavy child, sugar never tested: the next pregnancy has already begun here.",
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
       "t": "Startle test on both sides; elbow, wrist, fingers; collar bone and upper arm; eyelids and pupils; breathing movements of the belly; the other arm, legs",
       "a": "<b>Right arm does not startle, elbow does not bend, hand grips well; collar bone: no step, not sore; lids and pupils equal; belly moves evenly.</b>",
       "k": "key",
       "min": 1,
       "why": "Hand grips: upper nerves (C5–C6). Better outlook.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of collar bone and upper arm",
       "tier": 1,
       "tat": 10,
       "a": "<b>No break.</b>",
       "k": "key",
       "why": "A break hurts, and lies about a palsy. Both can exist together.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the diaphragm if he breathes with effort",
       "tier": 2,
       "tat": 10,
       "a": "<b>Both sides move.</b>",
       "k": "key",
       "why": "The nerve of the diaphragm comes from nearby.",
       "sec": "invest"
      },
      {
       "t": "Glucose of the child",
       "tier": 1,
       "tat": 2,
       "a": "<b>54 mg/dL.</b>",
       "k": "key",
       "why": "A heavy child of a mother with sugar can fall low.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three looks",
     "q": "The arm is limp. Which three other things do you examine right away?",
     "sec": "glance",
     "teach": "Bone (collar bone, upper arm), EYE (drooping lid + small pupil = Horner = roots torn out), BREATH (diaphragm). Hand grip: yes = upper; no = whole plexus.",
     "options": [
      {
       "t": "Collar bone and upper arm, the eyelid and pupil on the same side, and his breathing",
       "ok": true,
       "why": "Each of them changes the plan.",
       "ref": "Brachial plexus palsy chapter, glance, presentation and ddx"
      },
      {
       "t": "Ears, navel, foot",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Useful in every newborn, but not for this question."
      },
      {
       "t": "Nothing else: it is clear",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A break or a paralysed diaphragm would be missed."
      },
      {
       "t": "Pull hard on the arm to test it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could tear what is only stretched."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The warning",
     "q": "In another child the WHOLE arm is limp, no grip, and the eyelid on that side droops. What does it mean?",
     "sec": "scenarios",
     "teach": "Roots torn from the cord: does not heal by itself: specialist in the first WEEKS, surgery at about 3 months. Breathing difficulty: diaphragm.",
     "options": [
      {
       "t": "The nerves have probably been torn out at the root: to the specialist team now, not in three months",
       "ok": true,
       "why": "Torn-out nerves do not grow back by themselves.",
       "ref": "Brachial plexus palsy chapter, presentation and scenarios"
      },
      {
       "t": "The same: wait three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The best time for an operation would pass."
      },
      {
       "t": "The eyelid is a coincidence",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is the most important sign."
      },
      {
       "t": "A stroke in the child",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would affect the leg, not lid and pupil like this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mother",
     "q": "The mother dares not touch the arm. What do you teach her?",
     "sec": "manage",
     "teach": "First 1–2 weeks: gentle, pin sleeve in front, do not pull. Then at EACH nappy: shoulder up and OUT, elbow, wrist, 5–10 times, not painful. Never lift by the arms. Skin contact on both sides.",
     "options": [
      {
       "t": "Protect it gently for the first days, then move all joints softly at each nappy change, and never pull him up by the arms",
       "ok": true,
       "why": "So the shoulder does not stiffen while the nerve grows.",
       "ref": "Brachial plexus palsy chapter, glance, Bhutan note, manage and pearls; timing STANDARD"
      },
      {
       "t": "Bind the arm to the body for three months",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The shoulder would become stiff for life."
      },
      {
       "t": "Strong massage and pulling",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It could harm the stretched nerve."
      },
      {
       "t": "Do nothing, and look away",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In half a year one could not turn the shoulder outwards."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The date",
     "q": "Which date do you write in red into the child's book?",
     "sec": "pearls",
     "teach": "See the team by 1 MONTH if not clearly better. Bends the elbow against gravity by 3 MONTHS? No = consider nerve operation abroad (best 3–6/9 months). Most recover by 3 months.",
     "options": [
      {
       "t": "By one month to the specialist team if it is not clearly better, and at three months: does he bend his elbow?",
       "ok": true,
       "why": "If the elbow does not bend at three months, one must think of an operation.",
       "ref": "Brachial plexus palsy chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "His first birthday",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The muscles would have withered by then."
      },
      {
       "t": "When he starts school",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It would be years too late."
      },
      {
       "t": "No date: it always heals",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It mostly heals, not always."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next child",
     "multi": true,
     "q": "What do you record and plan for this mother? Select all.",
     "sec": "presentation",
     "teach": "Honest talk: the manoeuvre saved his life. Sugar test at 6 weeks + in the next pregnancy early. Next birth: hospital, plan (repeat risk about 10%+), experienced team, weight estimate, caesarean discussed. Team drill.",
     "options": [
      {
       "t": "Test her for diabetes, now and early in the next pregnancy",
       "ok": true,
       "why": "Sugar makes children broad at the shoulders.",
       "ref": "Brachial plexus palsy chapter, glance; sugar test STANDARD"
      },
      {
       "t": "Plan the next birth in a hospital with an experienced team",
       "ok": true,
       "why": "A stuck shoulder can happen again.",
       "ref": "Brachial plexus palsy chapter; STANDARD"
      },
      {
       "t": "Speak openly about what happened",
       "ok": true,
       "why": "Silence breeds suspicion.",
       "ref": "Brachial plexus palsy chapter; STANDARD"
      },
      {
       "t": "Write 'cause unknown' into the file",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would harm the next child."
      },
      {
       "t": "Tell her never to have children again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With a good plan she can have more children."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Newborn does not startle with one arm: look at bone, eyelid and breath.</b></li><li>Drooping lid and no grip: torn roots, specialist at once.</li><li>Move it gently every day, never pull.</li><li>At three months the elbow must bend. If not: operation?</li></ul>"
  });

  add({
   "id": "glasses-did-not-help-the-headache-19f",
   "chapter": "vitamin-toxicity",
   "chapterTitle": "Vitamin toxicity (hypervitaminosis A, D, B6 and others)",
   "title": "The vitamin for beautiful skin",
   "teaser": "A 19-year-old sees double and has had headaches for six weeks, worst in the morning. The CT is normal. New glasses did not help. For clear skin she swallows something 'natural' every day. She has not told anyone how much.",
   "specialty": "Neurology / Toxicology",
   "hue": 42,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Natural Is Not Harmless",
   "diagnosis": "Vitamin A poisoning with raised brain pressure",
   "patient": "Woman, 19 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "114/70",
    "Pulse": "76",
    "Temp": "36.6 °C",
    "BMI": "21"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The pressure is crushing her optic nerves. And if she became pregnant, the child would be at great risk."
   },
   "objectives": [
    {
     "t": "Look into the back of the eye",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask about capsules without blame",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect sight and a possible child",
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
   "intro": "<p>In the morning <b>vomiting, a rushing sound in the ears, and grey veils when bending down</b>. Her <b>lips crack and her hair is falling out</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache: lying, morning, coughing; sight; ears; fever; pill, clots; tetracycline, isotretinoin, steroid; VITAMINS: name, units, how many, since when; liver dishes; period, pregnancy; weight gained",
       "a": "<b>Capsules from the internet with 50,000 IU of vitamin A, two a day for five months; no antibiotic, no pill; period two weeks ago; a boyfriend, no contraception.</b>",
       "k": "key",
       "min": 1,
       "why": "100,000 IU a day. A woman needs about 2,300.",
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
       "t": "Back of BOTH eyes, sight, fields, eye movements, pupils, neck, strength; skin, lips, hair, liver, bones",
       "a": "<b>Both discs swollen; left eye does not turn fully outwards; sight 6/9; skin dry, lips cracked; liver just felt.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen discs: this is what glasses can never explain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT or MRI WITH the veins",
       "tier": 1,
       "tat": 30,
       "a": "<b>No tumour, no water on the brain, veins open.</b>",
       "k": "key",
       "why": "A clot in the brain veins looks exactly the same: exclude it.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture after the picture, with PRESSURE",
       "tier": 1,
       "tat": 20,
       "a": "<b>36 cm of water; fluid clear and normal.</b>",
       "k": "key",
       "why": "Over 25 is too high. Letting off fluid already helps today.",
       "sec": "invest"
      },
      {
       "t": "Calcium, liver, triglycerides, retinol",
       "tier": 1,
       "tat": 15,
       "a": "<b>Calcium 2.8; ALT 88; retinol three times normal.</b>",
       "k": "key",
       "why": "Vitamin A also dissolves bone, and harms the liver.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It decides how the next talk goes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Into the eye",
     "q": "Headache worst in the morning, double sight, veils on bending. Which examination is missing?",
     "sec": "glance",
     "teach": "Back of the eye (discs). Swollen = raised pressure: same day picture WITH veins. No lumbar puncture before that.",
     "options": [
      {
       "t": "A look at the optic discs with the ophthalmoscope",
       "ok": true,
       "why": "It takes one minute, and saves sight.",
       "ref": "Vitamin toxicity chapter, glance; eye check STANDARD"
      },
      {
       "t": "A third pair of glasses",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do not lower any pressure."
      },
      {
       "t": "A dental X-ray",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Teeth do not make veils on bending."
      },
      {
       "t": "None: it is exam stress",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Stress does not make discs swell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Picture and veins are normal, pressure 36. What do you ask about by name?",
     "sec": "pearls",
     "teach": "Vitamin A, isotretinoin, doxycycline/tetracycline, growth hormone, steroid stopped, weight gain. 'Capsules, powder, teas, from the internet?' Have them brought.",
     "options": [
      {
       "t": "Vitamins and skin remedies: 'Bring every box and bag you take'",
       "ok": true,
       "why": "She says 'no medicines', as for her these are none.",
       "ref": "Vitamin toxicity chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Nothing: 'cause unknown'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She would go on swallowing the cause."
      },
      {
       "t": "How much salt she eats",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not explain a pressure of 36."
      },
      {
       "t": "Whether she reads in the dark",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make the pressure rise."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What does she need now?",
     "sec": "manage",
     "teach": "STOP all vitamin A + liver dishes. Acetazolamide 250–500 mg × 2 (not in sulfa allergy/pregnancy early), eye doctor weekly: sight + FIELDS. Sight falls: operation within days. NEVER doxycycline for her acne together.",
     "options": [
      {
       "t": "Stop the capsules, acetazolamide, and check sight and fields of vision every week",
       "ok": true,
       "why": "The body needs weeks to months to empty its stores.",
       "ref": "Vitamin toxicity chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Halve the capsules",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Even half is twenty times her need."
      },
      {
       "t": "Doxycycline for the acne",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It raises the pressure in the brain as well."
      },
      {
       "t": "Painkillers, and see in three months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then she could be blind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A child",
     "q": "She asks: 'May I become pregnant? And may I have the strong acne tablet, isotretinoin?' What do you answer?",
     "sec": "populations",
     "teach": "Vitamin A over 10,000 IU/day + isotretinoin: severe malformations. Vitamin A stored: wait several months after stopping. Isotretinoin: NOT now (pressure!), later only with pregnancy tests + two contraceptives, a month after.",
     "options": [
      {
       "t": "Not yet: vitamin A in this amount and isotretinoin can badly harm a child. Safe contraception now, and another acne treatment",
       "ok": true,
       "why": "Both are the same family of substance.",
       "ref": "Vitamin toxicity chapter, glance, populations and pearls; waiting time STANDARD"
      },
      {
       "t": "Yes, natural vitamins never harm a child",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is one of the surest causes of malformations."
      },
      {
       "t": "Isotretinoin today",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would raise the pressure even more."
      },
      {
       "t": "Never children",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After months without it she can plan calmly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "What else do people swallow too much of 'for their health'? Select the correct pairs.",
     "sec": "presentation",
     "teach": "D: calcium high, stones, confusion (60,000 IU daily). B6 over 50–100 mg for months: numb feet. C grams: kidney stones. Niacin: flush, liver. Child: vitamin A campaign dose twice: vomiting, bulging head: book!",
     "options": [
      {
       "t": "Vitamin D: too much calcium, thirst, confusion, kidney damage",
       "ok": true,
       "why": "The effect lasts for months, as it is stored in fat.",
       "ref": "Vitamin toxicity chapter, glance and scenarios"
      },
      {
       "t": "Vitamin B6 for months: numb feet and unsteady walk",
       "ok": true,
       "why": "It is the vitamin people take FOR their nerves.",
       "ref": "Vitamin toxicity chapter, glance and scenarios"
      },
      {
       "t": "Vitamin C in grams: kidney stones",
       "ok": true,
       "why": "The body turns much of it into oxalate.",
       "ref": "Vitamin toxicity chapter, glance"
      },
      {
       "t": "Vitamin B12: paralysis",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Too much of it hardly harms."
      },
      {
       "t": "Children should not get vitamin A in the campaign",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In the right dose it saves sight and lives."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Morning headache and veils on bending: look into the back of the eye.</b></li><li>Ask by name about vitamins and skin remedies.</li><li>Vitamin A too high: brain pressure, liver, malformations.</li><li>Stop, acetazolamide, check the sight weekly.</li></ul>"
  });

  add({
   "id": "he-is-not-confused-he-is-full-73m",
   "chapter": "postoperative-urinary-retention",
   "chapterTitle": "Postoperative urinary retention (POUR)",
   "title": "He is not confused. He is full.",
   "teaser": "Six hours after a hernia operation a 73-year-old man climbs out of bed, swears and pulls at everything. 'Post-operative delirium: haloperidol!' Nobody has asked when he last passed urine.",
   "specialty": "Surgery / Nursing",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "When Did He Last Pass Urine?",
   "diagnosis": "Full bladder after spinal anaesthesia",
   "patient": "Man, 73 years, 60 kg",
   "setting": "District hospital surgical ward",
   "vitals": {
    "BP": "178/98",
    "Pulse": "104",
    "SpO2": "96%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every hour of overstretching damages the bladder muscle, sometimes for good."
   },
   "objectives": [
    {
     "t": "Ask the right question first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Empty it the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid it with the next patient",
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
   "intro": "<p><b>Operated on at ten this morning with spinal anaesthesia</b>. He <b>got two litres of fluid and morphine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last urine: when, how much; pain; prostate, weak stream before; medicines: morphine, promethazine, amitriptyline, oxybutynin; fluid given; stool; hearing aid, glasses; alcohol; earlier confusion",
       "a": "<b>Last urine at 8 this morning; for two years weak stream, up four times a night; promethazine for nausea; clear in his mind before the operation.</b>",
       "k": "key",
       "min": 1,
       "why": "Ten hours without urine, spinal, morphine, promethazine, prostate: five reasons.",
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
       "t": "Lower belly: look, tap, press; legs: feeling, strength; wound, groin; lungs; prostate later",
       "a": "<b>Dull up to the navel, pressing makes him moan; legs move again; wound dry.</b>",
       "k": "key",
       "min": 1,
       "why": "But a normal finding by hand does not exclude it: the hand misses many.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder scan (or ultrasound; if neither: a catheter once, measuring)",
       "tier": 1,
       "tat": 2,
       "a": "<b>910 mL.</b>",
       "k": "key",
       "why": "From 600 mL he needs help, even without pain.",
       "sec": "invest"
      },
      {
       "t": "Glucose, oxygen, creatinine, sodium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; creatinine 1.2; sodium 136.</b>",
       "k": "key",
       "why": "With every sudden confusion the simple causes come first.",
       "sec": "invest"
      },
      {
       "t": "Urine test",
       "tier": 3,
       "tat": 5,
       "a": "<b>Clean.</b>",
       "k": "key",
       "why": "So there is no infection behind it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "He is restless and wants out of bed. What do you ask before you reach for haloperidol?",
     "sec": "glance",
     "teach": "Last urine? Pain? Oxygen? Sugar? Full bowel? No urine 6–8 h after surgery: SCAN. Old men show it as confusion.",
     "options": [
      {
       "t": "'When did he last pass urine?', and a scan of the bladder",
       "ok": true,
       "why": "He is trying to tell you, in his way.",
       "ref": "Postoperative retention chapter, glance, presentation and populations"
      },
      {
       "t": "Which dose of haloperidol?",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He would lie still, with a bladder about to be damaged."
      },
      {
       "t": "Where are the bed straps?",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would fight harder, and hurt himself."
      },
      {
       "t": "Nothing: old men are like that at night",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He was clear this morning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which catheter",
     "q": "910 mL, he is in pain. What do you do?",
     "sec": "manage",
     "teach": "600 mL or more or pain: once in, empty, OUT. Over 1,000 or again: leave it in 1–3 days. Measure amount! Afterwards watch pressure, urine amount.",
     "options": [
      {
       "t": "Empty it once with a clean catheter, take it out again, write down the amount, and scan again after a few hours",
       "ok": true,
       "why": "Each day with a tube brings germs.",
       "ref": "Postoperative retention chapter, glance, manage and scenarios"
      },
      {
       "t": "Leave a catheter in for two weeks, to be safe",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It invites infection, and he would go home with a bag."
      },
      {
       "t": "A water tablet",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The bladder is already bursting."
      },
      {
       "t": "Wait until tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The stretched muscle may not recover."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Little in it",
     "q": "The next man: 7 hours without urine, no complaints, the scan shows 320 mL. What do you do?",
     "sec": "scenarios",
     "teach": "Under 600 without discomfort: no tube: stand up, privacy, running water, warm, walk, less opioid; scan again in 2 h. Scan nearly EMPTY = no urine being made: dry/kidney!",
     "options": [
      {
       "t": "No catheter: help him to stand up, give him peace, and scan again in two hours",
       "ok": true,
       "why": "Most men manage it standing and in peace.",
       "ref": "Postoperative retention chapter, glance; steps STANDARD"
      },
      {
       "t": "Catheter at once",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Without need it brings germs and injuries."
      },
      {
       "t": "Two litres of fluid by drip",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It fills him faster than he can empty."
      },
      {
       "t": "Send him home without another check",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He could be back in the night with a litre."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It returns",
     "q": "Our man has 650 mL again after five hours, and his old weak stream. What now?",
     "sec": "drugs",
     "teach": "Tube 1–3 days + tamsulosin 0.4 mg at night (dizzy on standing: careful) then try without. Stop promethazine/morphine → paracetamol 1 g × 4 (60 kg ok), ibuprofen if kidneys good. Stool soft. Fails twice: urologist.",
     "options": [
      {
       "t": "Leave the catheter in for one to three days, tamsulosin, stop promethazine and morphine if possible, then try without",
       "ok": true,
       "why": "It gives the muscle and the prostate time.",
       "ref": "Postoperative retention chapter, glance, manage and drugs; dose STANDARD"
      },
      {
       "t": "Oxybutynin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It paralyses the bladder even more."
      },
      {
       "t": "Prostate operation tonight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "First one tries without a tube."
      },
      {
       "t": "Catheter for life",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most pass urine again within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next patient",
     "multi": true,
     "q": "How do you spare the next man this night? Select all.",
     "sec": "pearls",
     "teach": "BEFORE: ask about stream, empties bladder before theatre. DURING: little fluid for a small operation, short spinal, less opioid, local block. AFTER: time of last urine on the chart, scan at 6 h, before discharge.",
     "options": [
      {
       "t": "Before the operation ask about a weak stream and let him pass urine",
       "ok": true,
       "why": "One question finds most of those at risk.",
       "ref": "Postoperative retention chapter, glance; STANDARD"
      },
      {
       "t": "For a small operation not two litres of fluid, and pain relief with little opioid",
       "ok": true,
       "why": "Full bladder and sleeping nerve do not go together.",
       "ref": "Postoperative retention chapter, glance and pearls"
      },
      {
       "t": "Write 'last urine' on the chart, and do not discharge without it",
       "ok": true,
       "why": "What is written down gets asked.",
       "ref": "Postoperative retention chapter, Bhutan note and pearls"
      },
      {
       "t": "Give everybody a catheter for three days",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Many would be harmed so as to help a few."
      },
      {
       "t": "Let nobody drink for 24 hours before",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would be dry, and the kidneys suffer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Restless after an operation: ask about the last urine before haloperidol.</b></li><li>6–8 hours without: scan. 600 mL or pain: empty it once.</li><li>Over 1,000 mL or again: catheter 1–3 days, tamsulosin.</li><li>Less fluid, less opioid, note the time.</li></ul>"
  });

  add({
   "id": "it-ran-over-his-foot-34m",
   "chapter": "centipede-spider-bites",
   "chapterTitle": "Centipede and Spider Bites",
   "title": "It ran across his foot",
   "teaser": "In the monsoon a 34-year-old farmer from the south is bitten in the dark. He roars with pain. 'Snake? Antivenom!' There are two marks. On the kitchen floor lies what did it, with very many legs.",
   "specialty": "Emergency / Toxicology",
   "hue": 98,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Count the Legs",
   "diagnosis": "Centipede bite",
   "patient": "Man, 34 years, 60 kg",
   "setting": "BHU in the southern hills",
   "vitals": {
    "BP": "142/88",
    "Pulse": "106",
    "SpO2": "98%",
    "Temp": "36.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The bite itself seldom kills. A missed snake bite or a missed heart attack does."
   },
   "objectives": [
    {
     "t": "Exclude the snake",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the pain seriously",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not blame every sore on a spider",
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
   "intro": "<p>It happened <b>40 minutes ago, burning like fire at once</b>. The foot is <b>red and slightly swollen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Animal seen, photo, dead animal (do not touch); time; where; tied, cut?; allergy, wheals, breath; chest pain, sweating; eyelids, speech, bleeding; tetanus; heart; children nearby",
       "a": "<b>Dead centipede 18 cm in the bag; no tying, no cutting; no bleeding, eyes and speech normal; last tetanus 12 years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "The animal in the bag is worth more than any test. Never catch a living one.",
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
       "t": "Two marks, swelling: mark the edge with the time; lids, swallowing, breath; gums; nodes; wheals; heart, pressure",
       "a": "<b>Two marks 8 mm apart; swelling 5 cm, not advancing; lids open; gums dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Snake: swelling moves on, bleeding, lids sink.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "If the animal was NOT seen: clotting test in a glass tube, 20 minutes, repeated",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clots normally, also after 6 hours.</b>",
       "k": "key",
       "why": "A quarter of an hour, a clean glass, and the snake becomes unlikely.",
       "sec": "invest"
      },
      {
       "t": "ECG, if chest pain, sweating or over 40",
       "tier": 2,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Rarely the poison cramps the heart arteries.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Snake?",
     "q": "Two marks, great pain. How do you make sure that it was no snake?",
     "sec": "ddx",
     "teach": "Animal seen/photo. Else: lids, swallowing, breath, bleeding, edge of the swelling every 30 min, 20-minute clotting test at 0 and 6 h: watch 24 h like a snake bite.",
     "options": [
      {
       "t": "Look at the animal, the eyelids, bleeding and the edge of the swelling. If not seen, watch him like a snake bite",
       "ok": true,
       "why": "Antivenom without need can itself be deadly.",
       "ref": "Centipede chapter, ddx; snake check STANDARD"
      },
      {
       "t": "Antivenom at once, certain is certain",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could cause anaphylaxis, for nothing."
      },
      {
       "t": "Cut and suck out the wound",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It brings germs and bleeding."
      },
      {
       "t": "Tie the leg off tightly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without blood flow the foot could die."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pain",
     "q": "He roars. What helps against this pain?",
     "sec": "manage",
     "teach": "Wash. Warm water up to 45 °C (test with the healthy hand!) 20–30 min or ice in a cloth; paracetamol 1 g + ibuprofen 400 mg; not enough: lidocaine 1% around it, max 3 mg/kg = 180 mg = 18 mL; morphine.",
     "options": [
      {
       "t": "Warm water up to 45 °C or ice in a cloth, paracetamol with ibuprofen, and if needed a local anaesthetic",
       "ok": true,
       "why": "It is one of the worst pains there is, and it can be relieved.",
       "ref": "Centipede chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Boiling water, as hot as possible",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The burn would be worse than the bite."
      },
      {
       "t": "'Men do not cry over an insect'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is a real, violent pain."
      },
      {
       "t": "Lidocaine 100 mL",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "So much lidocaine could stop his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "q": "The pain is easing. What still belongs to the treatment?",
     "sec": "manage",
     "teach": "Td if over 10 years (dirty: over 5). Cetirizine. Look at him for 4–6 h: anaphylaxis, chest. NO antibiotics to prevent. Come back: pus, redness grows after day 2, dark urine.",
     "options": [
      {
       "t": "Tetanus vaccine, watch for some hours, and tell him when to come back",
       "ok": true,
       "why": "His last vaccine is 12 years old.",
       "ref": "Centipede chapter, manage and drugs; hours STANDARD"
      },
      {
       "t": "Ten days of antibiotics",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "There is no infection to treat."
      },
      {
       "t": "Prednisolone for a month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not help against the poison."
      },
      {
       "t": "Nothing: he may walk home at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "An allergic reaction could hit him on the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next door",
     "q": "A woman of 58: bitten as well, two hours later pressure in the chest, cold sweat. 'That's the fright.' What do you do?",
     "sec": "scenarios",
     "teach": "ECG within 10 minutes, troponin, aspirin 300 mg: treat as a heart attack until excluded: the poison or fear can set it off.",
     "options": [
      {
       "t": "ECG within ten minutes, and treat it as a heart attack until it is excluded",
       "ok": true,
       "why": "Bite and heart attack can come in the same night.",
       "ref": "Centipede chapter, invest, scenarios and pearls; timing STANDARD"
      },
      {
       "t": "A calming tea",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At 58 with cold sweat this is dangerous."
      },
      {
       "t": "Another warm foot bath",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not open a heart artery."
      },
      {
       "t": "Cetirizine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not help a heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'A spider'",
     "multi": true,
     "q": "Three weeks later a neighbour shows a pus-filled sore. 'A spider bit me in the night.' Nobody has seen one. What do you think, and what do you advise all? Select all.",
     "sec": "pearls",
     "teach": "Usually a bacterial abscess (staph, MRSA): open, culture, sugar test. Prevention: shake shoes + bedding, net, light, tidy wood away from the house, shoes in the dark, gaps closed.",
     "options": [
      {
       "t": "Mostly it is a bacterial abscess: open it and send pus",
       "ok": true,
       "why": "The unseen spider gets the blame for many germs.",
       "ref": "Centipede chapter, glance, ddx, scenarios and pearls"
      },
      {
       "t": "Test his sugar",
       "ok": true,
       "why": "Abscesses often reveal diabetes.",
       "ref": "Centipede chapter; STANDARD"
      },
      {
       "t": "Shake out shoes and bedding, wear shoes and use a light at night",
       "ok": true,
       "why": "So neither centipede nor snake nor scorpion meets the foot.",
       "ref": "Centipede chapter; prevention STANDARD"
      },
      {
       "t": "Spider antivenom",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is not here, and there was probably no spider."
      },
      {
       "t": "Cut out the whole area widely",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "An abscess needs opening, not carving out."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Two marks and great pain: look at the animal, exclude the snake.</b></li><li>Warm water up to 45 °C, painkillers, tetanus.</li><li>Chest pain after a bite: ECG at once.</li><li>A 'spider bite' with pus is mostly a bacterial abscess.</li></ul>"
  });
})();
