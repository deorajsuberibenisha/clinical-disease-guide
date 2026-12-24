/* Clinical Quest cases, set 501 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: what does not hurt.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "foam-in-the-toilet-24f",
   "chapter": "lupus-nephritis",
   "chapterTitle": "Lupus nephritis",
   "title": "Foam that nobody asked about",
   "teaser": "A 24-year-old teacher has lupus. Her joints are fine, her skin has cleared, she feels well. Only the foam in the toilet will not go. 'We will look at the kidneys next time.'",
   "specialty": "Rheumatology / Nephrology",
   "hue": 304,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Silent Kidney",
   "diagnosis": "Lupus attacking the kidneys (class IV nephritis)",
   "patient": "Woman, 24 years, 50 kg",
   "setting": "National referral hospital clinic",
   "vitals": {
    "BP": "148/94",
    "Pulse": "82",
    "Temp": "36.8 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This attack does not hurt. Without treatment she could need dialysis in a few years."
   },
   "objectives": [
    {
     "t": "Measure what does not hurt",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get tissue before strong drugs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect kidneys, and a future pregnancy",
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
   "intro": "<p>She comes for a <b>routine check</b>. Asked, she mentions <b>foamy urine for two months</b> and <b>tighter shoes in the evening</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Foam, blood, swelling, headache; tablets really taken; painkillers; joints, skin, mouth sores, fits; clots, miscarriages; contraception, wish for children",
       "a": "<b>Stopped hydroxychloroquine half a year ago, 'I felt well'; ibuprofen at times; no clots; just married, wants children 'some day', uses nothing.</b>",
       "k": "key",
       "min": 1,
       "why": "Stopping hydroxychloroquine invites the attack. And no contraception: decisive for the choice of drug.",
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
       "t": "Pressure again, legs, face, skin, joints, mouth, heart, lungs",
       "a": "<b>150/94; legs swollen to mid-shin; no rash; joints and heart normal.</b>",
       "k": "key",
       "min": 1,
       "why": "New high pressure at 24 is a kidney sign.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine: protein/creatinine, and under the microscope",
       "tier": 1,
       "tat": 15,
       "a": "<b>2.4 g/g; red cells and red-cell casts.</b>",
       "k": "key",
       "why": "Casts are formed only in the inflamed kidney.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, C3, C4, anti-dsDNA, clot antibodies",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.3 (0.7 last year); C3 and C4 low; anti-dsDNA high; clot antibodies negative.</b>",
       "k": "key",
       "why": "1.3 looks harmless, but is almost double.",
       "sec": "invest"
      },
      {
       "t": "Kidney biopsy",
       "tier": 2,
       "tat": 40,
       "a": "<b>Class IV, active, few scars.</b>",
       "k": "key",
       "why": "The class decides the treatment. Few scars: much can still be saved.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time?",
     "q": "'She feels well. We will look at the kidneys next time.' What do you say?",
     "sec": "glance",
     "teach": "Every visit: pressure + urine protein/creatinine + sediment + creatinine. Protein from 0.5 g/day (or casts, rising creatinine): biopsy soon.",
     "options": [
      {
       "t": "Today: 2.4 g of protein, casts and a doubled creatinine need a biopsy this week",
       "ok": true,
       "why": "The kidney does not hurt until it is too late.",
       "ref": "Lupus nephritis chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Agreed: in three months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then half of the filters could be scars."
      },
      {
       "t": "Only a water tablet for her legs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It dries the legs, not the inflammation."
      },
      {
       "t": "A urine infection: antibiotics",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Red-cell casts do not come from it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why biopsy",
     "q": "She asks, 'Why a needle, when you know it is lupus?' What do you answer?",
     "sec": "invest",
     "teach": "Class III/IV: strong drugs. V: other. Only scars: no strong drugs. Clots (APS): blood thinner. First lower the pressure (under 140/90, STANDARD), check platelets.",
     "options": [
      {
       "t": "'It shows which kind it is, and how much can still be saved. The treatment depends on it'",
       "ok": true,
       "why": "The same lupus, but quite different drugs.",
       "ref": "Lupus nephritis chapter, glance, ddx and invest"
      },
      {
       "t": "'It is a rule'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "She deserves a reason, not a rule."
      },
      {
       "t": "'It heals the kidney'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It only shows; it does not heal."
      },
      {
       "t": "'Then let us leave it, and give everything'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Strong drugs without a reason harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "Class IV. What belongs to the first treatment?",
     "sec": "manage",
     "teach": "Methylprednisolone 250–500 mg IV × 1–3 (STANDARD), prednisolone low and falling; mycophenolate 2–3 g/day OR cyclophosphamide 500 mg every 2 weeks × 6; hydroxychloroquine up to 5 mg/kg = 250 mg (STANDARD). Belimumab or voclosporin if obtainable.",
     "options": [
      {
       "t": "Steroid in a falling dose with mycophenolate or low-dose cyclophosphamide, and hydroxychloroquine again",
       "ok": true,
       "why": "One stops the fire, the other keeps it from returning.",
       "ref": "Lupus nephritis chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Prednisolone 60 mg alone for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms bones and sugar, and saves fewer kidneys."
      },
      {
       "t": "Hydroxychloroquine alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is the base, but not enough for class IV."
      },
      {
       "t": "Ibuprofen for the joints as well",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It takes blood from the kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Children",
     "multi": true,
     "q": "She wants children some day. What must be cleared BEFORE the first tablet? Select all.",
     "sec": "populations",
     "teach": "Mycophenolate: malformations; stop at least 6 weeks before. Cyclophosphamide: ovaries. Pregnancy after 6 calm months on azathioprine + hydroxychloroquine, aspirin. ACE inhibitor stop when pregnant.",
     "options": [
      {
       "t": "A pregnancy test, and safe contraception without oestrogen",
       "ok": true,
       "why": "Mycophenolate damages the child in the first weeks.",
       "ref": "Lupus nephritis chapter, pearls; method STANDARD"
      },
      {
       "t": "'You can have children: after at least six calm months, and with other tablets'",
       "ok": true,
       "why": "Hope keeps her on her treatment.",
       "ref": "Lupus nephritis chapter, populations and scenarios"
      },
      {
       "t": "Tell her that cyclophosphamide in high doses can harm the ovaries",
       "ok": true,
       "why": "She should share the decision.",
       "ref": "Lupus nephritis chapter; STANDARD"
      },
      {
       "t": "'Women with lupus must never have children'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is wrong, and breaks trust."
      },
      {
       "t": "Nothing: she said 'some day'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She uses nothing, so it could be next month."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "q": "What else protects her kidneys over the years?",
     "sec": "manage",
     "teach": "Pressure under 130/80, ACE inhibitor/ARB, hydroxychloroquine for life, eye check, treatment at least 3 years, vaccines (no live ones), no ibuprofen, sun protection.",
     "options": [
      {
       "t": "Pressure under 130/80 with enalapril or losartan, hydroxychloroquine for life, and treatment for at least three years",
       "ok": true,
       "why": "Most relapses come after stopping too early.",
       "ref": "Lupus nephritis chapter, glance, manage and pearls"
      },
      {
       "t": "Stop everything when the foam has gone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This is exactly how she lost control."
      },
      {
       "t": "Drink five litres a day",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not calm the inflammation."
      },
      {
       "t": "Vitamin C in high dose",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not protect, and can form stones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lupus: urine protein, sediment, creatinine and pressure at EVERY visit.</b></li><li>From 0.5 g or casts: biopsy soon.</li><li>Steroid short, mycophenolate or cyclophosphamide, hydroxychloroquine for life.</li><li>Contraception before the first tablet.</li></ul>"
  });

  add({
   "id": "four-tablets-still-one-seventy-52m",
   "chapter": "resistant-hypertension",
   "chapterTitle": "Resistant hypertension",
   "title": "The fifth tablet",
   "teaser": "A 52-year-old driver takes four blood pressure tablets and still has 172/104. The next one is already written down. No one has asked him two simple questions.",
   "specialty": "General medicine",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before the Fifth",
   "diagnosis": "Resistant high blood pressure from salt, ibuprofen, alcohol and sleep apnoea",
   "patient": "Man, 52 years, 84 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "172/104",
    "Pulse": "76",
    "SpO2": "97%",
    "Glucose": "118 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart wall is already thick. Yet what drives his pressure can be taken away."
   },
   "objectives": [
    {
     "t": "Ask before you add",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Notice the small number",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove what works against the tablets",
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
   "intro": "<p>He <b>feels nothing</b>. In four years he has got <b>one more tablet each year</b>: amlodipine, losartan, hydrochlorothiazide, atenolol.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablets TODAY and yesterday, forgotten doses, reason; salt, suja, alcohol, painkillers, cold remedies, liquorice; snoring, sleepy at the wheel; cramps, passing urine at night; pressure at home; family, stroke young",
       "a": "<b>He shows empty strips: takes them all; suja 6 cups, dried meat, 3 beers a day; ibuprofen for his back almost daily; snores loudly, wife sees pauses; cramps in the legs.</b>",
       "k": "key",
       "min": 1,
       "why": "Four brakes against the tablets: salt, beer, ibuprofen, snoring. And cramps: potassium?",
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
       "t": "Pressure 3 times sitting, right cuff size, both arms, eyes, pulses in the groin, belly sounds, neck, moon face",
       "a": "<b>170/102 with a LARGE cuff, both arms equal; vessels in the eye narrow; groin pulses good; no belly sound; no moon face.</b>",
       "k": "key",
       "min": 1,
       "why": "A small cuff on a big arm shows up to 20 too much.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pressure at home for a week, or 24-hour measuring",
       "tier": 1,
       "tat": 10,
       "a": "<b>Average 161/98.</b>",
       "k": "key",
       "why": "So it is real. In about half it is only the clinic, or forgotten tablets.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine, urine protein",
       "tier": 1,
       "tat": 15,
       "a": "<b>Potassium 3.1; creatinine 1.1; protein slightly raised.</b>",
       "k": "key",
       "why": "3.1: 'from the water tablet'? Perhaps more.",
       "sec": "invest"
      },
      {
       "t": "Aldosterone and renin, after potassium is replaced",
       "tier": 2,
       "tat": 30,
       "a": "<b>Both in the normal range.</b>",
       "k": "key",
       "why": "So no gland is behind it. The low potassium comes from the water tablet and little fruit.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Thick heart wall.</b>",
       "k": "key",
       "why": "He has had high pressure for years.",
       "sec": "invest"
      },
      {
       "t": "Sleep test at home for one night",
       "tier": 2,
       "tat": 30,
       "a": "<b>38 pauses an hour; oxygen falls to 79%.</b>",
       "k": "key",
       "why": "Severe sleep apnoea: each pause pushes the pressure up.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First questions",
     "q": "172/104 on four tablets. What comes BEFORE the fifth?",
     "sec": "glance",
     "teach": "1) Really taken? 2) Measured correctly, at home? 3) Salt, alcohol, painkillers, snoring? 4) Doses and water tablet right?",
     "options": [
      {
       "t": "Ask whether he takes them, measure at home, and look for salt, alcohol, ibuprofen and snoring",
       "ok": true,
       "why": "In about half the cases the solution is there.",
       "ref": "Resistant hypertension chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Write the fifth tablet",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The four brakes would go on acting."
      },
      {
       "t": "Send him to the emergency room",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He has no pain, and no failing organ."
      },
      {
       "t": "Give nifedipine under the tongue",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A sudden fall can cause a stroke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three point one",
     "q": "Potassium 3.1. 'From the water tablet,' says a colleague. What do you think?",
     "sec": "pearls",
     "teach": "Resistant pressure OR low potassium: aldosterone/renin ratio. Found in about one of five with resistant pressure (STANDARD). First replace potassium; spironolactone distorts the test.",
     "options": [
      {
       "t": "It could be too much aldosterone: measure it with renin",
       "ok": true,
       "why": "It must be asked in everyone like him, even if the answer here is no.",
       "ref": "Resistant hypertension chapter, scenarios and pearls"
      },
      {
       "t": "Eat bananas, and it is settled",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It covers up the clue without reading it."
      },
      {
       "t": "A laboratory error",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He has cramps to go with it."
      },
      {
       "t": "Double the water tablet",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Potassium would fall to a dangerous level."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fourth drug",
     "q": "Which tablet is the best one to add?",
     "sec": "glance",
     "teach": "Spironolactone 25 mg, potassium + creatinine after 1–2 weeks and 4 weeks (STANDARD). Potassium over 5.0 or weak kidneys: caution. Breasts swell: eplerenone/amiloride. Atenolol was not the best fourth.",
     "options": [
      {
       "t": "Spironolactone 25 mg, and check potassium after one to two weeks",
       "ok": true,
       "why": "In a large trial it beat the other choices, and it holds back potassium.",
       "ref": "Resistant hypertension chapter, glance, manage and drugs; checks STANDARD"
      },
      {
       "t": "Enalapril on top of losartan",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Two of the same kind harm the kidneys."
      },
      {
       "t": "A second beta-blocker",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The pulse would fall dangerously."
      },
      {
       "t": "Spironolactone 250 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times the starting dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brakes",
     "multi": true,
     "q": "What works against his tablets, and must change? Select all.",
     "sec": "manage",
     "teach": "Salt under 5 g (suja without salt, less dried meat, cheese). Beer down: slowly at 3 a day. Ibuprofen → paracetamol. Snoring + pauses: sleep test, breathing mask; do not drive when sleepy.",
     "options": [
      {
       "t": "Suja without salt, less dried meat and salted cheese",
       "ok": true,
       "why": "Salt cancels the effect of the tablets.",
       "ref": "Resistant hypertension chapter, glance and Bhutan note"
      },
      {
       "t": "Paracetamol instead of ibuprofen",
       "ok": true,
       "why": "Ibuprofen holds back salt and water.",
       "ref": "Resistant hypertension chapter; STANDARD"
      },
      {
       "t": "Less beer, and a sleep test for the pauses",
       "ok": true,
       "why": "He is a driver: sleepiness at the wheel can kill others too.",
       "ref": "Resistant hypertension chapter, Bhutan note; sleep test STANDARD"
      },
      {
       "t": "Give up driving for ever",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "When he is treated he can work."
      },
      {
       "t": "No water after noon",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not lower his pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months later",
     "q": "He uses the breathing mask, drinks suja without salt, and takes no ibuprofen. At home 118/74, and he is dizzy on standing. What now?",
     "sec": "scenarios",
     "teach": "Measure standing too. Take away ONE tablet at a time, atenolol first, slowly over 2 weeks (STANDARD). Home values again. Goal under 130/80. Fewer tablets = more taken.",
     "options": [
      {
       "t": "Take away one tablet at a time, slowly, and go on measuring at home",
       "ok": true,
       "why": "The brakes are off, so the tablets now work too strongly.",
       "ref": "Resistant hypertension chapter, scenarios; steps STANDARD"
      },
      {
       "t": "Go on with all five: never change a success",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He could faint at the wheel."
      },
      {
       "t": "Stop them all today",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His pressure would shoot up, and stopping atenolol suddenly is dangerous."
      },
      {
       "t": "More salt against the dizziness",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would bring back the old trouble."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before each new tablet: taken? measured at home? salt, beer, painkiller, snoring?</b></li><li>Low potassium: measure aldosterone and renin.</li><li>The best fourth tablet is spironolactone, with potassium checks.</li><li>Brakes off: take tablets away again, one at a time.</li></ul>"
  });

  add({
   "id": "always-a-little-wet-6f",
   "chapter": "neurogenic-bladder",
   "chapterTitle": "Neurogenic bladder (neurogenic lower urinary tract dysfunction)",
   "title": "Always a little wet",
   "teaser": "A six-year-old girl was operated on her back as a baby. She walks with splints, laughs a lot, and is always a little wet. 'It belongs to it,' everyone says. No one has looked at her kidneys for four years.",
   "specialty": "Paediatrics / Urology",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet Pressure",
   "diagnosis": "High-pressure bladder in spina bifida, harming the kidneys",
   "patient": "Girl, 6 years, 17 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "118/78",
    "Pulse": "96",
    "Temp": "36.9 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a bladder that cannot empty, pressure climbs up to the kidneys. It does not hurt."
   },
   "objectives": [
    {
     "t": "Do not accept 'it belongs to it'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Save the kidneys first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give her a dry day at school",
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
   "intro": "<p>The school asks for <b>diapers</b>. Her mother mentions <b>three fevers this year</b>, each treated with syrup.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How is she wet: drops, streams; does she ever empty; fevers, urine tests; bowels; back operation, water on the brain, shunt; legs lately worse; growth; last kidney picture; gloves and balloons: rash; who helps her",
       "a": "<b>Drops all day, never a stream; three fevers, urine never tested; bowels every five days; shunt, no headache; legs unchanged; last ultrasound at two years; lips swelled up once from a balloon.</b>",
       "k": "key",
       "min": 1,
       "why": "Three fevers without a urine test. And the balloon: latex allergy.",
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
       "t": "Pressure compared with her age, growth, belly, back scar, spine, legs, skin under the splints",
       "a": "<b>118/78 is too high at six; short for her age; bladder felt up to the navel; hard stool; skin intact.</b>",
       "k": "key",
       "min": 1,
       "why": "High pressure and short stature: perhaps the kidneys already.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of kidneys and bladder",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both kidneys dammed, bladder wall thick, 280 mL left after passing.</b>",
       "k": "key",
       "why": "At six the bladder holds about 240 mL in all (age + 2, times 30 mL).",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood gas, urine test with culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Creatinine 0.8; urine: white cells, no fever now.</b>",
       "k": "key",
       "why": "0.8 is normal in an adult. In her it means about half of the kidney work.",
       "sec": "invest"
      },
      {
       "t": "Pressure test of the bladder (urodynamics), if it can be reached",
       "tier": 2,
       "tat": 40,
       "a": "<b>52 cm of water at filling.</b>",
       "k": "key",
       "why": "Over 40 the kidneys suffer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It belongs to it?",
     "q": "'Wetness belongs to spina bifida.' What do you answer?",
     "sec": "glance",
     "teach": "Wet + never a stream = overflow. Goal 1: kidneys. Goal 2: dry. Ultrasound + creatinine + pressure every year (small children every half year).",
     "options": [
      {
       "t": "'It is the overflow of a bladder that never empties. Let us look at her kidneys today'",
       "ok": true,
       "why": "Drops outside, pressure inside.",
       "ref": "Neurogenic bladder chapter, glance and pearls"
      },
      {
       "t": "'Yes: better diapers'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They would hide how the kidneys die."
      },
      {
       "t": "'She must learn to hold it'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her nerves do not tell her."
      },
      {
       "t": "'It will grow out'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Nerves do not grow back here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Main step",
     "q": "Both kidneys are dammed, 280 mL left behind. What is the most important step?",
     "sec": "scenarios",
     "teach": "Thin catheter 4–6 times a day by the mother, later by herself (from about 6–8 years). First days: catheter to drain, watch salts and urine flow (STANDARD).",
     "options": [
      {
       "t": "Empty the bladder with a thin catheter four to six times a day, taught to mother and child",
       "ok": true,
       "why": "Good care like this keeps the kidneys in up to nine of ten children.",
       "ref": "Neurogenic bladder chapter, glance, manage and scenarios"
      },
      {
       "t": "A lasting catheter until she is grown up",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Infection, stones and sores for years."
      },
      {
       "t": "Press on the bladder by hand",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It drives urine up into the kidneys."
      },
      {
       "t": "Drink less",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The pressure stays, and the kidneys suffer more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm the bladder",
     "q": "The pressure is 52. Which drug is added?",
     "sec": "manage",
     "teach": "Oxybutynin about 0.2 mg/kg per dose, 2–3 times = 3.4 mg, so about 3 mg × 2–3 (STANDARD). Only TOGETHER with emptying. Dry mouth, constipation, heat. Not enough: botulinum toxin, larger bladder by surgery.",
     "options": [
      {
       "t": "Oxybutynin, together with the catheter",
       "ok": true,
       "why": "It makes the muscle soft, so the pressure falls.",
       "ref": "Neurogenic bladder chapter, glance, manage and scenarios; dose STANDARD"
      },
      {
       "t": "Oxybutynin alone, without emptying",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Even more urine would stay behind."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It fills the bladder faster."
      },
      {
       "t": "Oxybutynin 30 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times her dose: confusion, fever, racing heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "White cells",
     "q": "She empties by catheter now. Bacteria and white cells in the urine, no fever, she is lively. Antibiotic?",
     "sec": "scenarios",
     "teach": "No symptoms: do not treat. Fever, pain, foul smell WITH illness, newly wet: culture + treat. Clean, not sterile; the catheter may be washed or used once.",
     "options": [
      {
       "t": "No: treat only when she is ill, but then with a culture at once",
       "ok": true,
       "why": "Bacteria live in nearly all who use a catheter.",
       "ref": "Neurogenic bladder chapter, manage, scenarios and pearls"
      },
      {
       "t": "Yes, each time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "In a year no antibiotic would work."
      },
      {
       "t": "Yes, and stop the catheter",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is how the kidneys would be lost."
      },
      {
       "t": "No, not even with fever",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "With fever each hour counts for the kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "School",
     "multi": true,
     "q": "What does she need for a good life at school? Select all.",
     "sec": "manage",
     "teach": "Latex-free gloves/catheters for life (STANDARD). Bowels: daily toilet after meals, macrogol. Clean private toilet + helper. Worse legs/bladder: tethered cord, shunt: at once.",
     "options": [
      {
       "t": "Latex-free catheters and gloves, noted on her file",
       "ok": true,
       "why": "Her swollen lips from the balloon were the warning.",
       "ref": "Neurogenic bladder chapter; latex rule STANDARD"
      },
      {
       "t": "Soft daily stool",
       "ok": true,
       "why": "A full bowel presses on the bladder.",
       "ref": "Neurogenic bladder chapter, manage"
      },
      {
       "t": "A clean, private place at school, and one person who knows",
       "ok": true,
       "why": "So she is dry, and can sit beside her friends.",
       "ref": "Neurogenic bladder chapter; STANDARD"
      },
      {
       "t": "Teach her at home, away from others",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She belongs to the children of her class."
      },
      {
       "t": "Ultrasound only if something hurts",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The damage to the kidneys will never hurt."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Spina bifida and always wet: a bladder that never empties. Look at the kidneys.</b></li><li>Thin catheter four to six times a day, with oxybutynin if the pressure is high.</li><li>Bacteria without illness: no antibiotic.</li><li>Latex-free. Soft stool. Kidney ultrasound every year.</li></ul>"
  });

  add({
   "id": "the-goldsmith-with-the-beating-neck-38m",
   "chapter": "aortic-regurgitation",
   "chapterTitle": "Aortic regurgitation",
   "title": "He feels wonderful",
   "teaser": "A 38-year-old goldsmith feels wonderful. His customers notice how his head nods in time with his pulse. His heart is on the point of breaking, and he is the last to know.",
   "specialty": "Cardiology",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Fifty-Two Millimetres",
   "diagnosis": "Severe leaking aortic valve without symptoms",
   "patient": "Man, 38 years, 62 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "158/48",
    "Pulse": "86",
    "SpO2": "98%",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The heart pays in silence. When he feels it, part of the damage is for ever."
   },
   "objectives": [
    {
     "t": "Read the two pressure numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide by the echo, not by his word",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the wrong heart tablet",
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
   "intro": "<p>He comes for a <b>health certificate</b>. He climbs stairs without trouble. <b>He had rheumatic fever at the age of eleven.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath on hills, at night, chest pain, racing heart, fainting; rheumatic fever, injections until when; fever, teeth; back pain, long limbs in the family; tablets",
       "a": "<b>No complaints; injections stopped at 18 on his own; last echo five years ago; no fever; nobody tall with sudden death; atenolol from a pharmacy for 'pressure'.</b>",
       "k": "key",
       "min": 1,
       "why": "The injections stopped too early, and atenolol: two errors.",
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
       "t": "Pulse, neck, nails, heart leaning forward and breathing out, apex, lungs, legs, joints, eyes",
       "a": "<b>Pulse hits hard and falls away; neck beats visibly; soft blowing sound early after the second tone at the left edge; apex displaced outwards; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Only leaning forward and with the breath out is this sound heard.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Severe leak; ejection fraction 52%; left chamber at end of beat 52 mm; root 38 mm.</b>",
       "k": "key",
       "why": "Limits for surgery: EF under 50–55% or over 50 mm. He is over one.",
       "sec": "invest"
      },
      {
       "t": "ECG, chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Thick left wall; large heart.</b>",
       "k": "key",
       "why": "The heart has been working for two for years.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures?",
       "tier": 3,
       "tat": 10,
       "a": "<b>No fever, CRP normal: not needed.</b>",
       "k": "key",
       "why": "With fever and this valve they would be a must.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "158 over 48",
     "q": "What do the numbers 158/48 tell you?",
     "sec": "presentation",
     "teach": "Wide gap (110): much goes out, much runs back. Also with fever, overactive thyroid, anaemia. Diastolic sound = always ill, always echo.",
     "options": [
      {
       "t": "Blood runs back into the heart after each beat: listen while he leans forward",
       "ok": true,
       "why": "The low second number is the clue, not the high first.",
       "ref": "Aortic regurgitation chapter, glance and presentation"
      },
      {
       "t": "Simple high pressure: one more tablet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The valve would remain undiscovered."
      },
      {
       "t": "A broken device",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The neck beats in front of your eyes."
      },
      {
       "t": "He is fit, like a sportsman",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A sportsman has no sound in diastole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No complaints",
     "q": "'I feel wonderful. Why an operation?' What do you say?",
     "sec": "glance",
     "teach": "Severe + ANY of: symptoms, EF under 50% (guidelines up to 55), chamber over 50 mm at end of beat (over 25 mm/m²). Then the heart recovers.",
     "options": [
      {
       "t": "'Your heart has stretched beyond the limit at which it can still recover. Now it can become healthy again'",
       "ok": true,
       "why": "After symptoms begin, part of it stays weak.",
       "ref": "Aortic regurgitation chapter, glance, scenarios and pearls"
      },
      {
       "t": "'You are right, come when you feel something'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then it could be too late for a full recovery."
      },
      {
       "t": "'In ten years perhaps'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He will not have that long with this valve."
      },
      {
       "t": "'With tablets it will close'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "No tablet closes a valve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Atenolol",
     "q": "What about the atenolol?",
     "sec": "pearls",
     "teach": "Slow pulse = longer pause = more runs back. Better: enalapril/losartan or amlodipine. Exception: Marfan/dissection (specialist). Not abruptly: over days (STANDARD).",
     "options": [
      {
       "t": "Replace it with a drug that widens the vessels, such as enalapril",
       "ok": true,
       "why": "The longer the pause between beats, the more leaks back.",
       "ref": "Aortic regurgitation chapter, manage, drugs and pearls"
      },
      {
       "t": "Double it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Even more blood would run back."
      },
      {
       "t": "Leave it: it does not matter",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It makes his leak worse with each beat."
      },
      {
       "t": "Give digoxin for strength",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It slows the pulse too, and does not help here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "The operation abroad is in six weeks. What do you arrange until then? Select all.",
     "sec": "manage",
     "teach": "Benzathine penicillin 1.2 million units every 4 (3) weeks: until 40 or for life with valve damage (STANDARD). Dentist before the operation. No heavy lifting. Come at once: breathless, fever, chest pain.",
     "options": [
      {
       "t": "Rheumatic protection again: benzathine penicillin every four weeks",
       "ok": true,
       "why": "A new attack would harm the next valve.",
       "ref": "Aortic regurgitation chapter, Bhutan note and manage; dose STANDARD"
      },
      {
       "t": "A dentist, before the new valve is put in",
       "ok": true,
       "why": "Pus in the mouth could settle on it.",
       "ref": "Aortic regurgitation chapter, manage; timing STANDARD"
      },
      {
       "t": "Talk about the kind of valve: metal needs warfarin for life",
       "ok": true,
       "why": "He works with sharp tools, and must choose.",
       "ref": "Aortic regurgitation chapter; STANDARD"
      },
      {
       "t": "Training for the heart: lift weights",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The pressure would tear at the valve."
      },
      {
       "t": "Nothing: six weeks are short",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Fever or breathlessness must bring him at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other leak",
     "q": "In the emergency room: a man of 60, tearing chest pain for one hour, pulse weaker on the left, new leaking sound. What is it?",
     "sec": "scenarios",
     "teach": "Torn great artery (dissection) until excluded: CT at once. No heparin, no clot-dissolving, no balloon pump. Surgery.",
     "options": [
      {
       "t": "A tear in the great artery: CT at once, surgeon, no blood thinner",
       "ok": true,
       "why": "The tear has pulled the valve open.",
       "ref": "Aortic regurgitation chapter, scenarios and pearls; drugs STANDARD"
      },
      {
       "t": "An infarct: heparin at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could bleed to death inside."
      },
      {
       "t": "The same as the goldsmith: echo next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "This man has hours, not weeks."
      },
      {
       "t": "A balloon pump",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With this leak it drives blood back into the heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wide gap between the numbers + soft sound in diastole: leaking aortic valve.</b></li><li>Operate BEFORE symptoms when EF falls or the chamber passes 50 mm.</li><li>No atenolol: vessels wide, not pulse slow.</li><li>New leak with chest pain: great artery torn until excluded.</li></ul>"
  });

  add({
   "id": "two-illnesses-one-prescription-55m",
   "chapter": "tb-diabetes",
   "chapterTitle": "TB and diabetes comorbidity",
   "title": "The tablets quarrel",
   "teaser": "A 55-year-old man has had tuberculosis treatment for six weeks. His sugar was good. Now it is 380, though he eats less than before. 'He cheats,' says the note in his file.",
   "specialty": "TB / Endocrinology",
   "hue": 62,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quarrel",
   "diagnosis": "Diabetes out of control through rifampicin during TB treatment",
   "patient": "Man, 55 years, 48 kg",
   "setting": "District hospital TB clinic",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "92",
    "BP": "118/74",
    "Glucose": "380 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "High sugar slows the healing of his lungs. TB drives his sugar. Each one feeds the other."
   },
   "objectives": [
    {
     "t": "Do not blame him, look at the drugs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat both illnesses together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect his nerves and his family",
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
   "intro": "<p>He is <b>thirsty, passes much urine and has lost 3 kg more</b>. He takes <b>gliclazide, and all TB tablets every day</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablets, when, others; food; thirst, vomiting, breath; feet: tingling, wounds; sight; cough, sputum; family: cough, sugar; alcohol; kidneys",
       "a": "<b>Gliclazide 80 mg twice as always; TB tablets six weeks; eats little; does not vomit; feet have tingled for two weeks; cough better; mother-in-law and two grandchildren in the house; no vitamin prescribed.</b>",
       "k": "key",
       "min": 1,
       "why": "Sugar rose after rifampicin started. Tingling: diabetes or isoniazid?",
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
       "t": "Awareness, breath, water loss, lungs, feet with a thread, eyes, weight",
       "a": "<b>Clear, breath normal; dry mouth; some crackles on top; does not feel the thread at the toes; no wounds; 48 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "Deep breathing and vomiting would mean acid: hospital at once.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ketones, sodium, potassium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Ketones slight; creatinine 1.0.</b>",
       "k": "key",
       "why": "No acid in the blood: no emergency tonight.",
       "sec": "invest"
      },
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 15,
       "a": "<b>11.4%.</b>",
       "k": "key",
       "why": "In someone so thin: insulin.",
       "sec": "invest"
      },
      {
       "t": "Sputum at two months",
       "tier": 2,
       "tat": 10,
       "a": "<b>Will be taken in two weeks.</b>",
       "k": "key",
       "why": "With diabetes it stays positive for longer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Does he cheat?",
     "q": "What is the most likely reason for the rise?",
     "sec": "glance",
     "teach": "Rifampicin speeds the liver: gliclazide, DPP-4 tablets, also warfarin, the pill, HIV drugs, prednisolone lose effect. Plus infection stress.",
     "options": [
      {
       "t": "Rifampicin breaks gliclazide down so quickly that it hardly works",
       "ok": true,
       "why": "He took everything as he was told.",
       "ref": "TB and diabetes chapter, glance, scenarios and pearls"
      },
      {
       "t": "He eats sweets in secret",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He eats little and is losing weight."
      },
      {
       "t": "The device is broken",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He is thirsty and thin: it is true."
      },
      {
       "t": "The cough syrup",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Its sugar does not explain 380."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which one gives way",
     "q": "Which drug do you change?",
     "sec": "scenarios",
     "teach": "Rifampicin stays! Gliclazide out: insulin, 0.2 units/kg = 10 units NPH in the evening, raise by 2 units every 3 days (STANDARD); metformin 500 mg with food if kidneys + weight allow.",
     "options": [
      {
       "t": "Gliclazide goes, insulin comes, and rifampicin stays",
       "ok": true,
       "why": "Without rifampicin the TB would last much longer, or return.",
       "ref": "TB and diabetes chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Stop rifampicin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is the heart of the TB treatment."
      },
      {
       "t": "Gliclazide four times as much",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "When rifampicin ends, he would fall into low sugar."
      },
      {
       "t": "Leave out the TB tablets every other day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Skipping days breeds resistant TB."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ten or a hundred",
     "q": "The nurse asks, 'How many units?' You have written 10U. What must be done?",
     "sec": "drugs",
     "teach": "Never 'U': 10U is read as 100. Write 'units'. Right syringe (100 per mL). Low sugar: teach shaking, sweating, sugar drink. When rifampicin ends: insulin need falls.",
     "options": [
      {
       "t": "Write out '10 units', and show him the syringe and the signs of low sugar",
       "ok": true,
       "why": "A 'U' can look like a nought: 100 units would kill him.",
       "ref": "TB and diabetes chapter; STANDARD safety rule"
      },
      {
       "t": "Leave it: everybody knows it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This very error has killed people."
      },
      {
       "t": "Draw it up in an ordinary 2 mL syringe",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The marks on it are millilitres, not units."
      },
      {
       "t": "He should guess by his sugar",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Without a plan he is in danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tingling feet",
     "multi": true,
     "q": "His feet tingle and feel less. What do you do? Select all.",
     "sec": "pearls",
     "teach": "Pyridoxine 25–50 mg daily (10 mg to prevent: STANDARD). Feet daily: look, shoes. Eyes. Ethambutol: sight + colour test each month.",
     "options": [
      {
       "t": "Pyridoxine each day: he should have had it from the start",
       "ok": true,
       "why": "Isoniazid uses up this vitamin.",
       "ref": "TB and diabetes chapter, glance and drugs; dose STANDARD"
      },
      {
       "t": "Look at his feet at each visit, and give advice on shoes",
       "ok": true,
       "why": "He would not notice a nail in his sole.",
       "ref": "TB and diabetes chapter; STANDARD"
      },
      {
       "t": "Test sight and colours while he takes ethambutol",
       "ok": true,
       "why": "Diabetes AND ethambutol can both harm his eyes.",
       "ref": "TB and diabetes chapter; STANDARD"
      },
      {
       "t": "Stop isoniazid at once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "With the vitamin he can go on taking it."
      },
      {
       "t": "Warm foot baths",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He does not feel heat: burns."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Both ways",
     "q": "What should your clinic do for everybody from now on?",
     "sec": "glance",
     "teach": "Every TB patient: HbA1c/glucose at start and after 3 months (stress sugar). Every diabetic: cough, fever, weight loss asked: sputum. Contacts: grandchildren under 5: preventive treatment.",
     "options": [
      {
       "t": "Test each TB patient for sugar, ask each diabetic about cough and weight, and examine his household",
       "ok": true,
       "why": "With diabetes TB is about three times as frequent.",
       "ref": "TB and diabetes chapter, glance, Bhutan note and pearls; contacts STANDARD"
      },
      {
       "t": "Test only fat people",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He weighs 48 kg, and has diabetes himself."
      },
      {
       "t": "Two clinics that know nothing of each other",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "This is how he fell through the gap."
      },
      {
       "t": "Treat every diabetic for TB, to be safe",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without illness the drugs only harm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Rifampicin makes gliclazide useless. Not cheating, but a quarrel of drugs.</b></li><li>Rifampicin stays, insulin comes. Write 'units' in full.</li><li>Pyridoxine from day one. Feet and eyes at each visit.</li><li>Test TB patients for sugar, and diabetics for TB.</li></ul>"
  });
})();
