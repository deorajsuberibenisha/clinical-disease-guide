/* Clinical Quest cases, set 515 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the test nobody ordered.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "short-fourth-finger-11f",
   "chapter": "pseudohypoparathyroidism",
   "chapterTitle": "Pseudohypoparathyroidism (PTH resistance)",
   "title": "Three fits and a short finger",
   "teaser": "An 11-year-old girl has had three fits this month. 'Epilepsy.' The tablets do not help. When she makes a fist one knuckle is missing. Nobody has measured her calcium.",
   "specialty": "Paediatrics / Endocrinology",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Missing Knuckle",
   "diagnosis": "Pseudohypoparathyroidism",
   "patient": "Girl, 11 years, 44 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "94",
    "BP": "108/68",
    "Glucose": "92 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With this little calcium the next spasm can close her throat, or stop her heart."
   },
   "objectives": [
    {
     "t": "Measure calcium in every fit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read four values together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat today, and for life",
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
   "intro": "<p>She <b>has tingling round her mouth and her hands cramp</b>. She is <b>small and round, and slow at school</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fits: what happens, awake?; cramps, tingling, noisy breathing; medicines; diarrhoea, food, sun; neck operation; kidneys; growth, school; tiredness, constipation; family: small, short fingers, fits",
       "a": "<b>Hands cramp while she is awake; phenytoin for three weeks: worse; no operation; kidneys never ill; her mother is small with short fingers, but never had a fit.</b>",
       "k": "key",
       "min": 1,
       "why": "Phenytoin breaks down vitamin D, and lowers calcium further.",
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
       "t": "Tap in front of the ear, cuff on the arm for 3 minutes, height, face, both fists, lumps under the skin, thyroid, breathing sound, heart",
       "a": "<b>Mouth corner twitches when tapped; hand cramps under the cuff; short, round face; fourth knuckle missing on both hands; small hard lumps under the skin; no noise on breathing.</b>",
       "k": "key",
       "min": 1,
       "why": "The short fourth finger bone and the lumps point to the cause.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, phosphate, magnesium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Calcium 1.58 mmol/L; phosphate 2.6 (high); magnesium and creatinine normal.</b>",
       "k": "key",
       "why": "Healthy kidneys and high phosphate: so it is not the kidneys.",
       "sec": "invest"
      },
      {
       "t": "PTH",
       "tier": 1,
       "tat": 15,
       "a": "<b>FOUR TIMES normal.</b>",
       "k": "key",
       "why": "The hormone shouts, but the body does not hear it.",
       "sec": "invest"
      },
      {
       "t": "Vitamin D, TSH",
       "tier": 1,
       "tat": 15,
       "a": "<b>Vitamin D slightly low; TSH 14.</b>",
       "k": "key",
       "why": "The thyroid hormone signal is not heard well either.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>QT long: 498 ms.</b>",
       "k": "key",
       "why": "Low calcium lengthens it: she needs a monitor.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first tube",
     "q": "Fits, cramps while awake, a tablet that makes it worse. What must be measured?",
     "sec": "glance",
     "teach": "Every fit: glucose, calcium, magnesium, sodium. Cramp of the hands while AWAKE = low calcium.",
     "options": [
      {
       "t": "Calcium, together with phosphate, magnesium and creatinine",
       "ok": true,
       "why": "Epilepsy does not cramp the hands of an awake child.",
       "ref": "Pseudohypoparathyroidism chapter, glance, Bhutan note and ddx"
      },
      {
       "t": "The phenytoin level only",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is just the drug that lowers calcium further."
      },
      {
       "t": "Nothing: raise the dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would make the cramps worse."
      },
      {
       "t": "Cholesterol",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Cholesterol does not cause fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "Calcium 1.58 mmol/L, QT 498, she cramps again. 44 kg. What do you give?",
     "sec": "manage",
     "teach": "Calcium gluconate 10%: 0.5 mL/kg = about 20 mL (max 20) over 10–20 min, ECG running, large vein; then drip. NOT with bicarbonate or phosphate, not into the muscle.",
     "options": [
      {
       "t": "Calcium gluconate 10%, 20 mL slowly over ten to twenty minutes with the ECG running, then a drip",
       "ok": true,
       "why": "Slowly helps, quickly stops the heart.",
       "ref": "Pseudohypoparathyroidism chapter, manage and scenarios; dose STANDARD"
      },
      {
       "t": "The same 20 mL in ten seconds",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The heart could stand still."
      },
      {
       "t": "Diazepam again and again",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It calms, but does not replace calcium."
      },
      {
       "t": "Calcium into the thigh muscle",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The muscle would die at this place."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four values",
     "q": "Calcium low, phosphate high, kidneys healthy, PTH high. Which illness is this?",
     "sec": "invest",
     "teach": "PTH low + phosphate high = glands missing. PTH high + phosphate LOW = lack of vitamin D. PTH high + phosphate HIGH + healthy kidneys = PSEUDO: the body is deaf to PTH.",
     "options": [
      {
       "t": "The body does not respond to the hormone, although there is plenty of it",
       "ok": true,
       "why": "A full voice, and deaf ears.",
       "ref": "Pseudohypoparathyroidism chapter, glance, ddx, invest and scenarios"
      },
      {
       "t": "The glands are missing",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "If the glands were missing, PTH would be low."
      },
      {
       "t": "Only lack of vitamin D",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then phosphate would be low."
      },
      {
       "t": "Kidney failure",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Her creatinine is normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "q": "What does she take from now on, and how high should calcium be?",
     "sec": "pearls",
     "teach": "Calcitriol 0.25 µg × 1–2 (rise) + calcium carbonate with food. Aim: normal calcium, PTH near the upper normal. Too much = stones, kidneys. Plain vitamin D alone is not enough. Stop phenytoin gradually by plan.",
     "options": [
      {
       "t": "Calcitriol with calcium, until calcium is normal, not above, with regular checks of blood and urine",
       "ok": true,
       "why": "Too much makes stones and harms the kidneys.",
       "ref": "Pseudohypoparathyroidism chapter, glance, manage, drugs and pearls; dose STANDARD"
      },
      {
       "t": "Calcium gluconate by drip each week",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It would only help for hours."
      },
      {
       "t": "As much calcitriol as possible",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her kidneys would fill with chalk."
      },
      {
       "t": "PTH injections, as she has too little",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She has four times too much, and does not hear it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rest",
     "multi": true,
     "q": "What else belongs to it? Select all.",
     "sec": "manage",
     "teach": "TSH 14: levothyroxine. Growth, puberty, weight. Hormones: more may be 'deaf'. Mother: same fingers, normal calcium: inherited; gene advice. Dentist, eyes. School: she was drowsy from calcium.",
     "options": [
      {
       "t": "Treat the thyroid",
       "ok": true,
       "why": "The same deafness affects this signal too.",
       "ref": "Pseudohypoparathyroidism chapter, glance, manage and pearls"
      },
      {
       "t": "Follow growth and weight",
       "ok": true,
       "why": "Early roundness and short height belong to it.",
       "ref": "Pseudohypoparathyroidism chapter, glance and manage"
      },
      {
       "t": "Test her mother, and offer genetic advice",
       "ok": true,
       "why": "The short finger bone runs in the family.",
       "ref": "Pseudohypoparathyroidism chapter, ddx and scenarios"
      },
      {
       "t": "Phenytoin for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The fits came from calcium."
      },
      {
       "t": "Cut out the lumps under the skin right away",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "They are bone in the skin, and can come back."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>In every fit measure calcium. Hand cramps while awake are the clue.</b></li><li>Calcium gluconate slowly, with ECG.</li><li>Low calcium, high phosphate, high PTH, healthy kidneys: the body is deaf to PTH.</li><li>Calcitriol, thyroid, family.</li></ul>"
  });

  add({
   "id": "only-one-line-is-missing-58f",
   "chapter": "pure-red-cell-aplasia",
   "chapterTitle": "Pure red cell aplasia (acquired)",
   "title": "Blood every three weeks",
   "teaser": "A 58-year-old woman needs blood every three weeks. Iron, B12, folate: all given, all useless. White cells and platelets are perfect. One test for a few coins was never done.",
   "specialty": "Haematology",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Cheap Test",
   "diagnosis": "Pure red cell aplasia with a thymoma",
   "patient": "Woman, 58 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "110",
    "BP": "108/64",
    "SpO2": "98%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each bag of blood brings iron into heart and liver. In her chest something is growing that nobody has seen."
   },
   "objectives": [
    {
     "t": "Count the young red cells",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search for the cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat it, and count the bags",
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
   "intro": "<p>She has been <b>getting paler for five months, and breathless when walking</b>. <b>No bleeding, no fever</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bleeding, black stool, diet; medicines: phenytoin, isoniazid, valproate, azathioprine, erythropoietin; kidneys; joint pain; rash, ill grandchildren; double sight, weakness in the evening; weight, nodes; bags so far",
       "a": "<b>No bleeding; no such drug; kidneys good; for two months double sight in the evening; no contact with a rash; 9 bags.</b>",
       "k": "key",
       "min": 1,
       "why": "Double sight in the evening: myasthenia. That also points to the thymus.",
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
       "t": "Skin, eyes, nodes, spleen, bruises; upward look for a minute; chest, neck veins; heart, liver",
       "a": "<b>Very pale, not yellow; no nodes, no spleen, no bruises; lids sink after 40 seconds of looking up.</b>",
       "k": "key",
       "min": 1,
       "why": "Not yellow: the cells are not being destroyed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and RETICULOCYTES",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 5.9; MCV 90; white cells 6.8; platelets 270; reticulocytes 0.1%.</b>",
       "k": "key",
       "why": "With such anaemia the marrow should be racing. It is silent.",
       "sec": "invest"
      },
      {
       "t": "B12, folate, ferritin, LDH, Coombs",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal, ferritin already 1,900.</b>",
       "k": "key",
       "why": "The iron comes from the bags.",
       "sec": "invest"
      },
      {
       "t": "Marrow",
       "tier": 1,
       "tat": 40,
       "a": "<b>Red cell precursors almost gone, all others normal.</b>",
       "k": "key",
       "why": "It gives the name: only ONE line is missing.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest",
       "tier": 1,
       "tat": 30,
       "a": "<b>5 cm mass behind the breastbone.</b>",
       "k": "key",
       "why": "It must be looked for in everybody with this illness.",
       "sec": "invest"
      },
      {
       "t": "Parvovirus PCR (sent away)",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "If positive, immunoglobulin would treat it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cheap test",
     "q": "Hb 5.9 without a known reason. Which cheap test tells whether cells are lost or not made?",
     "sec": "glance",
     "teach": "Reticulocytes: high = bleeding/destruction. Near zero = not being made. Do it BEFORE giving blood.",
     "options": [
      {
       "t": "The reticulocyte count: the young red cells",
       "ok": true,
       "why": "It splits all anaemias into two halves.",
       "ref": "Pure red cell aplasia chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Serum iron again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It has been measured four times."
      },
      {
       "t": "The bleeding time",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She does not bleed anywhere."
      },
      {
       "t": "None: give the next bag",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The question has waited for nine bags."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Only one line",
     "q": "Reticulocytes 0.1%, white cells and platelets normal. What does this mean?",
     "sec": "presentation",
     "teach": "Only red line missing = pure red cell aplasia. All three missing = aplastic anaemia. Odd cells/large = MDS.",
     "options": [
      {
       "t": "Only the making of red cells is blocked: pure red cell aplasia",
       "ok": true,
       "why": "Aplastic anaemia would empty all three lines.",
       "ref": "Pure red cell aplasia chapter, glance and ddx"
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "White cells and platelets would not be so perfect."
      },
      {
       "t": "Hidden bleeding from the bowel",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the young cells would be high."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Age does not lower Hb to 5.9."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "Which causes do you look for?",
     "sec": "invest",
     "teach": "THYMOMA (CT chest), parvovirus, LGL/CLL (flow), lupus, drugs, erythropoietin antibodies, pregnancy. In a child: often passes by itself.",
     "options": [
      {
       "t": "Tumour of the thymus by CT, parvovirus, blood cancer of lymphocytes, drugs, lupus",
       "ok": true,
       "why": "Some of them can be cured.",
       "ref": "Pure red cell aplasia chapter, glance, invest and pearls"
      },
      {
       "t": "None: ciclosporin at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The mass in the chest would remain unseen."
      },
      {
       "t": "Only worms",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Worms draw blood: the young cells would be high."
      },
      {
       "t": "A psychological cause",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A marrow without red cells is not in the mind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mass",
     "q": "5 cm behind the breastbone, and lids that sink in the evening. What must be known BEFORE the operation?",
     "sec": "scenarios",
     "teach": "Myasthenia! Antibodies, vital capacity, pyridostigmine, immunoglobulin before surgery, ICU after. Anaesthetist knows. No needle through a tumour that can be removed.",
     "options": [
      {
       "t": "That she has myasthenia: test her breathing strength, treat it first, and warn the anaesthetist",
       "ok": true,
       "why": "Otherwise she would not breathe after the operation.",
       "ref": "Pure red cell aplasia chapter, scenarios; myasthenia plan STANDARD"
      },
      {
       "t": "Nothing, only the blood group",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The ventilator could become her fate."
      },
      {
       "t": "Her blood type is enough with ten bags",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "More blood does not make breathing stronger."
      },
      {
       "t": "That she must first grow ten kilos heavier",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "Waiting for weight would only lose time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "The tumour is out, but the marrow still sleeps. What now? Select all.",
     "sec": "manage",
     "teach": "Often it does not wake by itself: ciclosporin (level, creatinine, pressure) ± prednisolone, 2–6 months. Blood by symptoms, Hb about 7–8. Over 15–20 bags/ferritin over 1,000: iron-binding drug. Infections.",
     "options": [
      {
       "t": "Ciclosporin with checks of level, kidneys and pressure",
       "ok": true,
       "why": "It takes the brake off the marrow, but takes weeks to months.",
       "ref": "Pure red cell aplasia chapter, manage and drugs; checks STANDARD"
      },
      {
       "t": "Count the bags, and remove iron with a drug when ferritin stays high",
       "ok": true,
       "why": "Iron silently destroys heart and liver.",
       "ref": "Pure red cell aplasia chapter, scenarios; limits STANDARD"
      },
      {
       "t": "Reticulocytes every week",
       "ok": true,
       "why": "They are the first to show waking up.",
       "ref": "Pure red cell aplasia chapter, glance; STANDARD"
      },
      {
       "t": "Iron tablets with it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She has far too much of it."
      },
      {
       "t": "Erythropoietin in a high dose for years",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The factory is closed, orders do not help."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Severe anaemia: reticulocytes first, before the bag.</b></li><li>Near zero, and the other lines normal: only the red line is asleep.</li><li>CT of the chest: look for a thymus tumour. Parvovirus, drugs, lymphocytes.</li><li>Ciclosporin. Count the bags, think of iron.</li></ul>"
  });

  add({
   "id": "spots-that-come-with-the-cold-51m",
   "chapter": "cryoglobulinaemic-vasculitis",
   "chapterTitle": "Cryoglobulinaemic vasculitis",
   "title": "Red spots from standing in the cold",
   "teaser": "Each winter, whenever he stands long in the cold, red spots shoot up on this 51-year-old man's shins. The laboratory: 'Sample normal.' But it cooled down in the car. The proof lay at the bottom of the tube.",
   "specialty": "Rheumatology / Hepatology",
   "hue": 216,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep It Warm",
   "diagnosis": "Cryoglobulin vasculitis from hepatitis C",
   "patient": "Man, 51 years, 62 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "168/102",
    "Pulse": "84",
    "Temp": "36.8 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The same proteins are now clogging his kidneys."
   },
   "objectives": [
    {
     "t": "Read spots that one can feel",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the sample properly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the virus, and save the kidney",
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
   "intro": "<p>He also has <b>aching joints, numb feet</b>, and for two weeks <b>foamy urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Spots: when, how long; joints, feet numb; fingers white; urine; dry eyes; blood transfusion, needles, tattoos, operations; liver illness, alcohol; medicines; fever, weight, nodes",
       "a": "<b>For three winters; feet numb since summer; blood transfusion after an accident in 1989; never tested for hepatitis; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood before testing began: a classic way for hepatitis C.",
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
       "t": "Press the spots, feel them; toes, fingers, ulcers; nerves of the feet; liver, spleen, nodes; heart murmur; swelling",
       "a": "<b>Raised spots do not fade when pressed; no black toes; feeling lowered like socks; liver firm; no nodes, no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "Raised and not fading: the vessel wall itself is inflamed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Complement C3 and C4, rheumatoid factor",
       "tier": 1,
       "tat": 15,
       "a": "<b>C4 almost zero, C3 nearly normal; rheumatoid factor very high.</b>",
       "k": "key",
       "why": "This pair points to it, even if the cryo test fails.",
       "sec": "invest"
      },
      {
       "t": "Cryoglobulins: tube kept at 37 °C until the clot is separated",
       "tier": 1,
       "tat": 20,
       "a": "<b>First 'negative' (carried cold). Repeated warm: POSITIVE.</b>",
       "k": "key",
       "why": "In the cold they fall to the bottom, and are thrown away with the clot.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis C antibody and RNA; hepatitis B, HIV",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hepatitis C RNA positive; others negative.</b>",
       "k": "key",
       "why": "This is the cause, and it can be cured.",
       "sec": "invest"
      },
      {
       "t": "Urine, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Red cell casts, protein 3 g a day; creatinine 1.8.</b>",
       "k": "key",
       "why": "The kidney filter is on fire.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Raised spots",
     "q": "Raised spots that do not fade, numb feet, C4 almost zero. What do you think of?",
     "sec": "presentation",
     "teach": "Raised purpura = inflamed vessels. C4 very low + rheumatoid factor high = cryoglobulins. Test hepatitis C, B, HIV. Do not forget an infected heart valve.",
     "options": [
      {
       "t": "Cryoglobulins: proteins that clump in the cold and inflame the vessels. Look for hepatitis C",
       "ok": true,
       "why": "The virus is behind most of these cases.",
       "ref": "Cryoglobulin vasculitis chapter, glance, Bhutan note and presentation"
      },
      {
       "t": "Flea bites",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They itch, and do not lower C4."
      },
      {
       "t": "Rheumatoid arthritis, as the factor is high",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The factor is high here for another reason."
      },
      {
       "t": "Frostbite",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It takes toes, not the shins, and does not make foamy urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tube",
     "q": "The laboratory says 'cryoglobulins negative'. What do you ask?",
     "sec": "pearls",
     "teach": "Warm syringe/tube at 37 °C (thermos with warm water, body warmth) until clotted AND spun. Then 4 °C for days. Cooled = false negative.",
     "options": [
      {
       "t": "'Was the tube kept at body temperature the whole way?' If not, repeat it",
       "ok": true,
       "why": "Most false results are born on the way to the laboratory.",
       "ref": "Cryoglobulin vasculitis chapter, glance, Bhutan note, scenarios and pearls"
      },
      {
       "t": "Nothing: negative is negative",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The proof was thrown away with the clot."
      },
      {
       "t": "'Was he fasting?'",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It does not matter for this test."
      },
      {
       "t": "'Put the next one on ice'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would be wrong again for certain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The kidney",
     "q": "Casts, 3 g of protein, creatinine rising. What does he need beside the virus tablets?",
     "sec": "manage",
     "teach": "Kidney/nerve/ulcer = severe: rituximab (hepatitis B FIRST!) + short steroid, AND antivirals (sofosbuvir-based, 12 weeks). Life in danger/thick blood: plasma exchange. Pressure: enalapril.",
     "options": [
      {
       "t": "Rituximab with a short course of steroid, and the hepatitis C tablets as well. Hepatitis B excluded first",
       "ok": true,
       "why": "The tablets put out the source, rituximab the fire.",
       "ref": "Cryoglobulin vasculitis chapter, glance, manage, populations and scenarios"
      },
      {
       "t": "Steroid for years, without tablets against the virus",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Under steroid alone the virus would thrive."
      },
      {
       "t": "Only a warm blanket",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His kidney is failing right now."
      },
      {
       "t": "Ibuprofen for the joints",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would harm the kidney even more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mild",
     "q": "His sister has hepatitis C too, with a few spots only, urine and nerves healthy. What does she need?",
     "sec": "glance",
     "teach": "Mild: tablets against hepatitis C ALONE, over 95% cured. Warm socks. Check C4, urine.",
     "options": [
      {
       "t": "The hepatitis C tablets alone, and checks of the urine",
       "ok": true,
       "why": "If the virus goes, the spots mostly go as well.",
       "ref": "Cryoglobulin vasculitis chapter, glance and manage; cure rate STANDARD"
      },
      {
       "t": "Rituximab as well, to be safe",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The risk is greater than the gain."
      },
      {
       "t": "Plasma exchange",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That is for danger to life."
      },
      {
       "t": "Nothing",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The virus would go on scarring her liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cured?",
     "multi": true,
     "q": "The virus is gone after 12 weeks. What do you still follow? Select all.",
     "sec": "pearls",
     "teach": "Cryoglobulins can remain for months to years: urine, creatinine, pressure. New nodes, weight loss, spleen: lymphoma. Liver: scarring? ultrasound every 6 months for cancer. Feet, cold protection.",
     "options": [
      {
       "t": "Urine, creatinine and pressure",
       "ok": true,
       "why": "The kidney can still flare up later.",
       "ref": "Cryoglobulin vasculitis chapter, invest and manage"
      },
      {
       "t": "Nodes, spleen and weight",
       "ok": true,
       "why": "This illness can turn into a lymphoma.",
       "ref": "Cryoglobulin vasculitis chapter, pearls"
      },
      {
       "t": "Liver ultrasound every six months, if it is already scarred",
       "ok": true,
       "why": "The virus is gone, the scar can still turn to cancer.",
       "ref": "Cryoglobulin vasculitis chapter; STANDARD"
      },
      {
       "t": "Nothing: cured is cured",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The virus is gone, its traces are not."
      },
      {
       "t": "He may donate blood now",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The antibodies remain, and rules forbid it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Raised spots after cold and standing, numb feet, C4 almost zero: cryoglobulins.</b></li><li>The sample must stay at 37 °C.</li><li>Look for hepatitis C, it can be cured.</li><li>Casts in the urine: act fast.</li></ul>"
  });

  add({
   "id": "foam-then-a-stabbing-chest-49m",
   "chapter": "membranous-nephropathy",
   "chapterTitle": "Membranous nephropathy",
   "title": "Foam in the pot, then a stab in the chest",
   "teaser": "A 49-year-old man has swollen legs and foamy urine. 'Kidneys: a water tablet, come back in three months.' Eleven days later he collapses, breathless. The clot could have been prevented.",
   "specialty": "Nephrology",
   "hue": 196,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Protein Out, Clots In",
   "diagnosis": "Membranous nephropathy with a lung clot",
   "patient": "Man, 49 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "88%",
    "Pulse": "122",
    "BP": "112/70",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Together with the protein his blood also loses what keeps it from clotting."
   },
   "objectives": [
    {
     "t": "Recognise the clot",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find out which form and why",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat by risk, not by habit",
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
   "intro": "<p>His <b>legs have swollen for six weeks</b>. This morning <b>a stab in the chest and shortness of breath</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Foam, swelling, weight; flank pain, blood in the urine; calf; hepatitis B; drugs: painkillers, traditional or skin-lightening creams with mercury; joints, rash; weight loss, cough, stool; smoking",
       "a": "<b>Nine kilos of water; no blood; left calf thicker for three days; no skin cream, no joint pain; smokes 10 a day; hepatitis B never tested.</b>",
       "k": "key",
       "min": 1,
       "why": "Mercury creams are a hidden cause. Here none.",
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
       "t": "Lungs, legs, both calves, flanks, belly, skin, nodes, pressure",
       "a": "<b>Swollen to the thighs, left calf sore and thicker; flanks free; lungs clear; no rash, no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear lungs and little oxygen: think of a clot.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the lung arteries",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clots in both lower lobes.</b>",
       "k": "key",
       "why": "Clots are the most dangerous companion of this kidney illness.",
       "sec": "invest"
      },
      {
       "t": "Urine protein, albumin, creatinine, cholesterol",
       "tier": 1,
       "tat": 10,
       "a": "<b>11 g a day; albumin 1.6 g/dL; creatinine 1.0; cholesterol 410 mg/dL.</b>",
       "k": "key",
       "why": "Albumin under 2–2.5: the blood clots easily.",
       "sec": "invest"
      },
      {
       "t": "Anti-PLA2R antibodies",
       "tier": 1,
       "tat": 15,
       "a": "<b>Clearly positive.</b>",
       "k": "key",
       "why": "It names the illness, often without a kidney needle.",
       "sec": "invest"
      },
      {
       "t": "HBsAg, hepatitis C, HIV, syphilis, ANA",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Hepatitis B would change the whole plan.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The stab",
     "q": "Foamy urine, albumin 1.6, now breathless with clear lungs. What is it, and what do you do?",
     "sec": "glance",
     "teach": "Lung clot: oxygen, enoxaparin 1 mg/kg = 70 mg every 12 h BEFORE the CT if likely. Low albumin: effect of heparin can be weaker. Then warfarin as long as albumin is low.",
     "options": [
      {
       "t": "A clot in the lung: oxygen and enoxaparin 70 mg every 12 hours, before the CT if it takes long",
       "ok": true,
       "why": "With the protein he also loses natural clot blockers.",
       "ref": "Membranous nephropathy chapter, glance and presentation; dose STANDARD"
      },
      {
       "t": "Water on the lungs: 120 mg of furosemide",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The lungs are clear, and thick blood clots even more."
      },
      {
       "t": "Pneumonia: antibiotic, and home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has no fever, but a thick calf."
      },
      {
       "t": "Heartburn",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not lower oxygen to 88%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It could be prevented",
     "q": "What should have been done at the first visit?",
     "sec": "pearls",
     "teach": "Albumin under 2–2.5 g/dL + low bleeding risk: preventive blood thinner. Discuss at EVERY visit. Legs, move, not too much water tablet.",
     "options": [
      {
       "t": "At an albumin of 1.6 a preventive blood thinner should have been discussed",
       "ok": true,
       "why": "In this kidney illness the risk is higher than in any other.",
       "ref": "Membranous nephropathy chapter, glance, manage and pearls"
      },
      {
       "t": "Nothing: nobody could have known",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The albumin told it eleven days before."
      },
      {
       "t": "Drink less",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Drier blood clots more easily."
      },
      {
       "t": "Vitamin K",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would have promoted clotting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which form",
     "q": "Anti-PLA2R positive, kidneys work normally. Must he have a kidney needle now, on a blood thinner?",
     "sec": "invest",
     "teach": "PLA2R positive + normal function + no other cause = needle can be spared. Needle if: negative, falling function, odd urine, lupus. Not positive over 60: search for cancer.",
     "options": [
      {
       "t": "Mostly not: this antibody almost proves the illness, and the needle could now bleed",
       "ok": true,
       "why": "It is as good as a sample in such a case.",
       "ref": "Membranous nephropathy chapter, glance and invest"
      },
      {
       "t": "Yes, today, with full enoxaparin",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A bleeding kidney is a real danger."
      },
      {
       "t": "Yes, and on both sides",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Twice the danger, no gain."
      },
      {
       "t": "No, and no other tests either",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Hepatitis B and cancer must be looked for."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How strong",
     "q": "11 g of protein, albumin 1.6, high antibody level. How is it treated?",
     "sec": "scenarios",
     "teach": "ALL: enalapril/losartan, little salt, statin, furosemide. Low risk: watch 6 months. High (as here): rituximab, or cyclophosphamide + steroid in turns over 6 months. Vaccines, cotrimoxazole.",
     "options": [
      {
       "t": "High risk: rituximab, or cyclophosphamide with steroid, in addition to enalapril, statin and little salt",
       "ok": true,
       "why": "With such loss it rarely heals by itself, and he has already had a clot.",
       "ref": "Membranous nephropathy chapter, glance, manage and scenarios"
      },
      {
       "t": "Watch for six months",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "That is right only at low risk."
      },
      {
       "t": "Prednisolone alone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Alone it hardly helps in this form."
      },
      {
       "t": "Dialysis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "His kidneys still filter well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His neighbour",
     "multi": true,
     "q": "Another man has the same illness, but HBsAg is POSITIVE. What is different for him? Select all.",
     "sec": "scenarios",
     "teach": "Virus is probably the cause: tenofovir/entecavir first, no rituximab without cover: deadly hepatitis. Family vaccination. Blood thinner by albumin just the same.",
     "options": [
      {
       "t": "Tablets against hepatitis B come first",
       "ok": true,
       "why": "Often the kidney heals with the virus gone.",
       "ref": "Membranous nephropathy chapter, Bhutan note and scenarios"
      },
      {
       "t": "No rituximab without protection against the virus",
       "ok": true,
       "why": "It could wake the virus, and destroy the liver.",
       "ref": "Membranous nephropathy chapter, Bhutan note and pearls"
      },
      {
       "t": "Test and vaccinate his family",
       "ok": true,
       "why": "Mostly the virus comes from birth or from home.",
       "ref": "Membranous nephropathy chapter; STANDARD"
      },
      {
       "t": "High-dose steroid as a first step",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It lets the virus multiply."
      },
      {
       "t": "He needs no thought about clots",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At low albumin he clots just as easily."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Foamy urine with an albumin under 2.5: think of clots at every visit.</b></li><li>Suddenly breathless: a lung clot.</li><li>Anti-PLA2R can replace the needle.</li><li>Test hepatitis B first. Treat by risk.</li></ul>"
  });

  add({
   "id": "two-weeks-after-the-cold-6m",
   "chapter": "adem-mogad",
   "chapterTitle": "ADEM and MOG antibody-associated disease (MOGAD)",
   "title": "Two weeks after a harmless cold",
   "teaser": "A 6-year-old boy had a harmless cold. Two weeks later he is confused, cannot walk, and cannot pass urine. Is it a germ in his brain, or his own defence? You must treat before you know.",
   "specialty": "Paediatrics / Neurology",
   "hue": 262,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Both Until You Know",
   "diagnosis": "Acute disseminated encephalomyelitis (MOG antibodies)",
   "patient": "Boy, 6 years, 20 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "124",
    "RR": "26",
    "GCS": "11"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If it is herpes, every hour without aciclovir costs brain. If it is his defence, every day without steroid."
   },
   "objectives": [
    {
     "t": "Cover germs first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find what tells the two apart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat long enough",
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
   "intro": "<p>He has been <b>drowsy and strange since yesterday</b>. He <b>sees badly, and his legs are weak</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cold, vaccine, when; fever, headache; behaviour, fits; sight; legs, bladder; travel, mosquito bites, pigs, rice fields (Japanese encephalitis); ticks; TB; medicines, poison; earlier episodes; family",
       "a": "<b>Cold 14 days ago, then well; since yesterday sleepy, says nonsense; no fit; no travel; Japanese encephalitis vaccine given; never before.</b>",
       "k": "key",
       "min": 1,
       "why": "A healthy gap between cold and illness: typical of a misled defence.",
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
       "t": "Awareness, neck, eyes: sight, discs; strength, reflexes, sole reflex; feeling level; bladder; skin; breathing",
       "a": "<b>GCS 11; neck slightly stiff; both optic discs swollen; legs weak, soles upwards; bladder full; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "Brain, eyes and spinal cord at once: many places.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, blood count, cultures, malaria",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal, negative.</b>",
       "k": "key",
       "why": "Low sugar and malaria must be excluded in minutes.",
       "sec": "invest"
      },
      {
       "t": "MRI of brain and spine with contrast",
       "tier": 1,
       "tat": 40,
       "a": "<b>Large, blurred, cloud-like patches on both sides, also deep; long stripe in the spinal cord.</b>",
       "k": "key",
       "why": "Herpes prefers one temple. MS: small sharp spots of different age.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture, after the picture",
       "tier": 1,
       "tat": 20,
       "a": "<b>38 cells, protein slightly raised; herpes and Japanese encephalitis negative.</b>",
       "k": "key",
       "why": "Only now may aciclovir be stopped.",
       "sec": "invest"
      },
      {
       "t": "MOG and AQP4 antibodies (sent away)",
       "tier": 2,
       "tat": 15,
       "a": "<b>MOG positive.</b>",
       "k": "key",
       "why": "It tells about the risk of relapse, treatment does not wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before you know",
     "q": "Confused, fever, GCS 11. The MRI takes four hours. What do you give now?",
     "sec": "glance",
     "teach": "Aciclovir 10–15 mg/kg every 8 h (child 3 mo–12 y: 10–15; here 200–300 mg) over 1 h with fluid + ceftriaxone 100 mg/kg/day = 2 g. Airway, glucose, bladder catheter. Then picture, then puncture.",
     "options": [
      {
       "t": "Aciclovir and ceftriaxone by vein now, secure breathing, and measure sugar",
       "ok": true,
       "why": "Herpes and meningitis destroy brain by the hour.",
       "ref": "ADEM chapter, Bhutan note, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Nothing until the MRI",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Four hours can cost him his memory."
      },
      {
       "t": "Lumbar puncture at once, before any picture",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With swollen discs it can be deadly."
      },
      {
       "t": "Oral amoxicillin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He could choke, and it does not reach the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which picture",
     "q": "Large cloud-like patches on both sides, two weeks after a cold, with confusion. What fits best?",
     "sec": "presentation",
     "teach": "ADEM: child, 1–4 weeks after infection, CONFUSION + many deficits, big blurred patches all of the same age. Without confusion: other forms.",
     "options": [
      {
       "t": "ADEM: his defence was meant for the cold, and attacks the nerve sheaths",
       "ok": true,
       "why": "The confusion and the large blurred patches belong together.",
       "ref": "ADEM chapter, glance and presentation"
      },
      {
       "t": "Multiple sclerosis",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is rare at 6, and does not usually make confused."
      },
      {
       "t": "A brain tumour in many places",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not grow in two weeks after a cold."
      },
      {
       "t": "School phobia",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not make the soles go upwards."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "Germs are excluded. 20 kg. What is the treatment?",
     "sec": "manage",
     "teach": "Methylprednisolone 30 mg/kg = 600 mg a day IV over 1–2 h × 3–5 (max 1 g), omeprazole, pressure, sugar. No better after 3–5 days: immunoglobulin 2 g/kg = 40 g in all or plasma exchange.",
     "options": [
      {
       "t": "Methylprednisolone 600 mg a day by vein for three to five days",
       "ok": true,
       "why": "Most wake up within days.",
       "ref": "ADEM chapter, glance and manage"
      },
      {
       "t": "Methylprednisolone 6 g a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times too much."
      },
      {
       "t": "Prednisolone 5 mg as a tablet",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Far too weak for a burning brain."
      },
      {
       "t": "Rest: it heals by itself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Some do, others stay blind or lame."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tail",
     "q": "After five days he laughs again. 'Stop the steroid, he is healthy.' What do you say?",
     "sec": "pearls",
     "teach": "Prednisolone 1–2 mg/kg then down over 4–6 WEEKS. Too quick = relapse, above all with MOG. Tell parents: sleepy, sight, limping = come.",
     "options": [
      {
       "t": "Lower it slowly over four to six weeks, and tell the parents the warning signs",
       "ok": true,
       "why": "Stopped too soon, it often returns.",
       "ref": "ADEM chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, stop today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The fire is out, but the embers are hot."
      },
      {
       "t": "The same dose for two years",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He would stop growing, and fall ill from the drug."
      },
      {
       "t": "Change to antibiotics",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No germ was found that needs one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The parents",
     "multi": true,
     "q": "'Is it MS? Is the vaccine to blame? Will he be healthy?' What do you answer honestly? Select all.",
     "sec": "manage",
     "teach": "Most recover well, over weeks to months; learning, attention, sight: check. New attack: new test. Vaccines: normally continue, the infections cause it far more often. MRI after 3–6 months.",
     "options": [
      {
       "t": "'Most children recover well, but it can take months'",
       "ok": true,
       "why": "It is true, and gives courage.",
       "ref": "ADEM chapter; outlook STANDARD"
      },
      {
       "t": "'It is usually a single event. We will watch, and do another MRI'",
       "ok": true,
       "why": "New patches later would change the name.",
       "ref": "ADEM chapter, glance, scenarios and pearls"
      },
      {
       "t": "'His vaccines are still important'",
       "ok": true,
       "why": "The infections they prevent harm the brain far more often.",
       "ref": "ADEM chapter; STANDARD"
      },
      {
       "t": "'It is certainly MS'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The label would be too early, and probably wrong."
      },
      {
       "t": "'He may never do sport again'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He should move, as soon as he can."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Confused child after an infection: aciclovir and ceftriaxone first, then the picture.</b></li><li>Large blurred patches in many places: his own defence.</li><li>Methylprednisolone high dose, then lower it over 4–6 weeks.</li><li>MOG antibodies: watch for relapses.</li></ul>"
  });
})();
