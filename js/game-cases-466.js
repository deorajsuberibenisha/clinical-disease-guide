/* Clinical Quest cases, set 466 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: crises of sugar, brain, birth and pressure.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "dry-as-paper-76m",
   "chapter": "hyperosmolar-hyperglycaemic-state",
   "chapterTitle": "Hyperosmolar hyperglycaemic state (HHS)",
   "title": "Dry as paper",
   "teaser": "A 76-year-old man has drunk and passed water day and night for two weeks. Since yesterday he only mumbles. The family thinks he is dying of old age.",
   "specialty": "Endocrinology / Emergency",
   "hue": 25,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Water Before Insulin",
   "diagnosis": "Hyperosmolar hyperglycaemic state set off by pneumonia",
   "patient": "Man, 76 years, 60 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "BP": "94/58",
    "Pulse": "118",
    "Temp": "38.1 °C",
    "GCS": "12"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His blood is thick, and clots can form."
   },
   "objectives": [
    {
     "t": "Name the crisis by numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give water first, slowly enough",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the harm of treatment",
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
   "intro": "<p>Two weeks of <b>great thirst and endless urine</b>. Now he only mumbles, and his mouth is <b>dry as paper</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Thirst, urine, known diabetes, drinks, fever, cough, weakness on one side, medicines, heart, last meal",
       "a": "<b>No known diabetes; drank sweet juice for the thirst; cough and fever for five days; no weakness on one side; no heart failure; no medicines.</b>",
       "k": "key",
       "min": 1,
       "why": "Sweet drinks for thirst add fuel. The cough points to the trigger.",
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
       "t": "Mouth, skin, neck veins, breathing, breath smell, lungs, limbs, heels, feet",
       "a": "<b>Tongue cracked; neck veins flat; breathing quiet, with no fruity smell; crackles at the right base; limbs equal; heels red.</b>",
       "k": "key",
       "min": 1,
       "why": "Quiet breathing without a fruity smell makes acid less likely. Red heels break down fast.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, ketones and blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 44 mmol/L (792 mg/dL); ketones 0.7 mmol/L; pH 7.36.</b>",
       "k": "key",
       "why": "Very high sugar with almost no ketones or acid separates this from ketoacidosis.",
       "sec": "invest"
      },
      {
       "t": "Sodium, urea, creatinine and potassium",
       "tier": 1,
       "tat": 30,
       "a": "<b>Sodium 146; urea 24 mmol/L; creatinine 2.0 mg/dL; potassium 4.3.</b>",
       "k": "key",
       "why": "With these you can work out how thick the blood is.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, ECG and cultures",
       "tier": 1,
       "tat": 25,
       "a": "<b>Right lower pneumonia; fast sinus rhythm; cultures taken.</b>",
       "k": "key",
       "why": "Always look for what set it off.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Numbers",
     "q": "How thick is his blood, and what is this state?",
     "sec": "glance",
     "teach": "Osmolality = 2 × sodium + glucose + urea = 2 × 146 + 44 + 24 = 360. It is HHS if 320 or more, glucose 30 or more, and few ketones or acid.",
     "options": [
      {
       "t": "360 mOsm/kg: a hyperosmolar state",
       "ok": true,
       "why": "292 + 44 + 24 = 360, far above 320, with ketones of only 0.7.",
       "ref": "HHS chapter, glance and evidence note"
      },
      {
       "t": "214 mOsm/kg: normal",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "You must double the sodium first."
      },
      {
       "t": "Ketoacidosis",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It needs ketones of 3 or more, and acid blood."
      },
      {
       "t": "A stroke alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The sugar explains his mind. Look again once he is treated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "BP is 94/58. What runs in the first hour?",
     "sec": "manage",
     "teach": "0.9% saline about 1 litre in the first hour, then 3–6 litres over 12 hours by response. Smaller amounts, with close checks, in heart failure or kidney disease.",
     "options": [
      {
       "t": "0.9% saline, 1 litre, with repeated checks of heart and lungs",
       "ok": true,
       "why": "He has lost many litres. Water lowers the sugar by itself.",
       "ref": "HHS chapter, manage"
      },
      {
       "t": "Insulin 10 units per hour first",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Sugar and water would rush into his cells, and his pressure would collapse."
      },
      {
       "t": "5% dextrose, 1 litre",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It adds sugar to a sugar of 44."
      },
      {
       "t": "Two glasses of water by mouth",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "He is drowsy and could choke, and it is far too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Insulin",
     "q": "After three litres the glucose stops falling, at 27 mmol/L. How much insulin now, for 60 kg?",
     "sec": "manage",
     "teach": "Start only when fluids alone stop working (or at once if ketones are above 1–3). 0.05 units/kg/h × 60 kg = 3 units per hour.",
     "options": [
      {
       "t": "3 units per hour",
       "ok": true,
       "why": "0.05 × 60 = 3. Low and late is the safe way.",
       "ref": "HHS chapter, manage"
      },
      {
       "t": "30 units per hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the rate could bring fatal shifts of water and potassium."
      },
      {
       "t": "6 units per hour, as in ketoacidosis",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "That is double the rate for this state, and drops the sugar too fast."
      },
      {
       "t": "None, ever",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Fluids have done their part. Now he needs a little insulin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speed",
     "q": "His osmolality falls from 360 to 330 in two hours. Is this good?",
     "sec": "glance",
     "teach": "Safe fall: 3–8 mOsm/kg each hour. Here (360 − 330) ÷ 2 = 15 an hour: too fast. Sodium: no more than 10 mmol/L down in 24 h. Glucose: no more than 5 mmol/L an hour.",
     "options": [
      {
       "t": "No: 15 an hour is too fast. Slow down and recheck every hour",
       "ok": true,
       "why": "The brain can swell or be damaged when its surroundings change too fast.",
       "ref": "HHS chapter, glance"
      },
      {
       "t": "Yes: the faster, the better",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Speed is the danger here."
      },
      {
       "t": "Yes, if the glucose is falling too",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Sugar and osmolality must both fall slowly."
      },
      {
       "t": "It does not matter",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is the most important number of the first day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "multi": true,
     "q": "What else prevents death in the next days? Select all.",
     "sec": "manage",
     "teach": "Treat the pneumonia; heparin injection to prevent clots; protect the heels; replace potassium by level; review diabetes care before discharge.",
     "options": [
      {
       "t": "Antibiotics for the pneumonia",
       "ok": true,
       "why": "The trigger keeps the crisis going.",
       "ref": "HHS chapter, manage"
      },
      {
       "t": "A daily low-dose heparin injection",
       "ok": true,
       "why": "Thick blood and bed rest invite clots.",
       "ref": "HHS chapter, manage and pearls"
      },
      {
       "t": "Raise the heels and check the feet every day",
       "ok": true,
       "why": "Heel ulcers can cost a leg in diabetes.",
       "ref": "HHS chapter, pearls"
      },
      {
       "t": "Fluid restriction",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He is short of many litres."
      },
      {
       "t": "Bed rest without turning",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The heels are already red."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old, drowsy, very dry: check glucose and work out the osmolality.</b></li><li>2 × sodium + glucose + urea: 320 or more is dangerous.</li><li>Saline first. Insulin low and late: 0.05 units/kg/h.</li><li>Fall of 3–8 each hour, never faster.</li></ul>"
  });

  add({
   "id": "three-weeks-of-headache-27f",
   "chapter": "tb-meningitis",
   "chapterTitle": "Tuberculous meningitis (TBM)",
   "title": "The slow headache",
   "teaser": "A 27-year-old student has had headache and evening fever for three weeks. Two antibiotics did nothing. Now she sees double and answers slowly.",
   "specialty": "Infectious disease / Neurology",
   "hue": 235,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Do Not Wait for Proof",
   "diagnosis": "Tuberculous meningitis",
   "patient": "Woman, 27 years, 45 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "38.3 °C",
    "Pulse": "78",
    "BP": "118/76",
    "GCS": "13"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each day without treatment costs brain."
   },
   "objectives": [
    {
     "t": "Hear the slow story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get enough fluid, and treat at once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch for the hidden dangers",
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
   "intro": "<p><b>Three weeks of headache and fever</b>. Now she <b>sees double</b> and forgets what day it is.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How it began, cough, weight, contact, HIV, raw milk, animals, ears, fits, pregnancy, medicines taken",
       "a": "<b>Slow start; lost 5 kg; roommate treated for TB last year; HIV test never done; no raw milk; no fits; not pregnant; took amoxicillin and azithromycin.</b>",
       "k": "key",
       "min": 1,
       "why": "Bacterial meningitis takes days, not weeks. The roommate is the clue.",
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
       "t": "Mind, neck, eye movements, back of the eye, limbs, chest, skin, lymph nodes",
       "a": "<b>Slow and disoriented; neck stiff; right eye cannot turn outward; optic discs slightly blurred; limbs strong; chest clear; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "The nerve that turns the eye outward (the sixth) is the one most often hit.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the brain before the needle",
       "tier": 2,
       "tat": 40,
       "a": "<b>Slightly enlarged fluid spaces; bright lining at the base; no mass.</b>",
       "k": "key",
       "why": "Drowsiness and blurred discs call for a scan first. The enlarged spaces need watching.",
       "sec": "invest"
      },
      {
       "t": "Spinal fluid, at least 6 mL: cells, protein, glucose, Xpert Ultra, culture, cryptococcal test",
       "tier": 2,
       "tat": 60,
       "a": "<b>Cells 210, mostly lymphocytes; protein 1.9 g/L; glucose 1.6 mmol/L (blood 6.2); cryptococcal test negative; Xpert Ultra negative.</b>",
       "k": "key",
       "why": "Low sugar with lymphocytes fits. 1.6 ÷ 6.2 = 0.26, well below half.",
       "sec": "invest"
      },
      {
       "t": "HIV test and sodium",
       "tier": 1,
       "tat": 20,
       "a": "<b>HIV negative; sodium 126.</b>",
       "k": "key",
       "why": "HIV changes the treatment. Low sodium is common here, and brings fits.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Think",
     "q": "Slow start, eye nerve palsy, lymphocytes, and low sugar in the fluid. What leads your list?",
     "sec": "presentation",
     "teach": "Weeks + lymphocytes + low glucose + high protein + nerve palsy = TB. Viral: normal glucose. Bacterial: hours to days, neutrophils. Always test for cryptococcus.",
     "options": [
      {
       "t": "Tuberculous meningitis",
       "ok": true,
       "why": "The story, the contact and the fluid agree.",
       "ref": "TB meningitis chapter, glance and presentation"
      },
      {
       "t": "Viral meningitis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It gets better in days, and the fluid glucose is usually normal."
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Migraine does not bring fever, a stiff neck and an eye palsy."
      },
      {
       "t": "Stress before examinations",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has lost 5 kg and her awareness is falling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Negative test",
     "q": "Xpert Ultra is negative. Culture needs weeks. What do you do tonight?",
     "sec": "scenarios",
     "teach": "A negative Xpert does not exclude it. Treat on suspicion, tonight. Delay is the strongest cause of death and disability that you control.",
     "options": [
      {
       "t": "Start TB treatment and a steroid now",
       "ok": true,
       "why": "The chance of TB is high, and waiting harms her brain.",
       "ref": "TB meningitis chapter, scenarios and pearls"
      },
      {
       "t": "Wait for the culture",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She may be dead or disabled before it grows."
      },
      {
       "t": "Try a third antibiotic for two weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Two have failed, and time is running out."
      },
      {
       "t": "Send her home with painkillers",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She is already drowsy, and could die within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "Which treatment is right for her?",
     "sec": "glance",
     "teach": "Four TB drugs (isoniazid, rifampicin, pyrazinamide, ethambutol) + dexamethasone or prednisolone for every grade, tapered over 6–8 weeks. 12 months in total for adults.",
     "options": [
      {
       "t": "Four TB drugs, 12 months in all, with a steroid reduced over 6–8 weeks",
       "ok": true,
       "why": "The brain needs longer treatment than the lungs, and steroids lower deaths.",
       "ref": "TB meningitis chapter, glance"
      },
      {
       "t": "Four TB drugs for 6 months, without a steroid",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "That is too short for an adult brain, and leaves out a life-saving drug."
      },
      {
       "t": "Isoniazid alone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "One drug breeds resistance and fails."
      },
      {
       "t": "A steroid alone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would calm the fever while the TB spreads."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "Which dangers do you check for each day? Select all.",
     "sec": "complications",
     "teach": "Hydrocephalus, stroke, low sodium, fits, loss of sight (from the disease or ethambutol), drug hepatitis. Any drop in awareness: scan again.",
     "options": [
      {
       "t": "Falling awareness: scan again for blocked fluid",
       "ok": true,
       "why": "A shunt or drain can save her.",
       "ref": "TB meningitis chapter, scenarios and complications"
      },
      {
       "t": "Sodium, corrected slowly",
       "ok": true,
       "why": "It is 126 now. Lower values bring fits.",
       "ref": "TB meningitis chapter, complications"
      },
      {
       "t": "Jaundice or vomiting from the medicines",
       "ok": true,
       "why": "Three of the four drugs can injure the liver.",
       "ref": "TB meningitis chapter, drugs; liver warning STANDARD"
      },
      {
       "t": "Nothing, once the treatment has begun",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Many patients worsen in the first weeks."
      },
      {
       "t": "Her height",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It has no bearing on this illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man with the same disease is newly found to have HIV. When do you start his HIV treatment?",
     "sec": "glance",
     "teach": "In TB meningitis, delay HIV treatment 4–8 weeks: starting early brings more severe reactions in the brain.",
     "options": [
      {
       "t": "After 4–8 weeks of TB treatment",
       "ok": true,
       "why": "An early start can cause dangerous swelling as defences recover.",
       "ref": "TB meningitis chapter, glance and pearls"
      },
      {
       "t": "On the same day",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "This is right for many infections, but not in the brain with TB."
      },
      {
       "t": "After 12 months, when TB is cured",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "He would be without protection for too long."
      },
      {
       "t": "Never, as the drugs clash",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They can be combined with care."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache and fever for weeks = TB meningitis until proved otherwise.</b></li><li>Take at least 6 mL of spinal fluid.</li><li>A negative Xpert does not exclude it: treat tonight.</li><li>Every grade gets a steroid, and adults need 12 months.</li></ul>"
  });

  add({
   "id": "no-sleep-since-birth-26f",
   "chapter": "postpartum-psychosis",
   "chapterTitle": "Postpartum (puerperal) psychosis",
   "title": "She has not slept since the birth",
   "teaser": "Six days after her first baby, a 26-year-old mother does not sleep, talks without stopping and says the baby 'has been exchanged'. The family has called a lama.",
   "specialty": "Psychiatry / Obstetrics",
   "hue": 290,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Alone With It",
   "diagnosis": "Postpartum psychosis",
   "patient": "Woman, 26 years, 52 kg",
   "setting": "Regional hospital maternity ward",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "98",
    "BP": "122/78",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her beliefs can make her harm herself or the baby."
   },
   "objectives": [
    {
     "t": "Recognise an emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude a physical cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep mother and baby safe",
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
   "intro": "<p><b>Day 6 after birth.</b> She has not slept for four nights, and says her baby <b>'has been exchanged'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sleep, mood, beliefs, voices, thoughts of harm, past illness, family, fever, headache, fits, bleeding, drugs",
       "a": "<b>Slept two hours in four nights; first very happy, now frightened; hears a voice telling her to 'send the baby back'; an aunt has bipolar disorder; no fever, headache, fits or drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "A voice giving orders about the baby is the most dangerous sentence. Ask about it directly and calmly.",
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
       "t": "Awareness, orientation, temperature, neck, reflexes, womb, wound, breasts, legs",
       "a": "<b>Knows the place and date; mood swings within minutes; neck soft; reflexes normal; womb and wound clean; calves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear awareness and no fever make delirium less likely, but tests are still needed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, sodium, calcium, glucose",
       "tier": 1,
       "tat": 30,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Infection, low sodium and high calcium can all copy this illness.",
       "sec": "invest"
      },
      {
       "t": "Thyroid test",
       "tier": 2,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "The thyroid often misbehaves after birth.",
       "sec": "invest"
      },
      {
       "t": "Blood pressure and urine protein",
       "tier": 1,
       "tat": 5,
       "a": "<b>122/78; no protein.</b>",
       "k": "key",
       "why": "Eclampsia can come after birth, and must not be missed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "The ward says, 'All new mothers cry on day 5.' What is this?",
     "sec": "presentation",
     "teach": "Baby blues: tearful, days 3–5, sleeps when she can, no false beliefs, passes in days (STANDARD). Psychosis: no sleep, swings, false beliefs, voices.",
     "options": [
      {
       "t": "Postpartum psychosis, a psychiatric emergency",
       "ok": true,
       "why": "False beliefs, voices and days without sleep are never 'blues'.",
       "ref": "Postpartum psychosis chapter, glance and pearls"
      },
      {
       "t": "Baby blues",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The blues bring tears, not voices."
      },
      {
       "t": "Ordinary tiredness",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Tired mothers sleep when they are given the chance."
      },
      {
       "t": "A spirit problem alone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Respect the family's belief, and treat the illness as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "What must happen tonight? Select all.",
     "sec": "glance",
     "teach": "Same-day psychiatric help; admission, with the baby if it can be done safely; one trained person with her all the time; never alone with the baby.",
     "options": [
      {
       "t": "A psychiatrist today, and admission",
       "ok": true,
       "why": "It can worsen within hours.",
       "ref": "Postpartum psychosis chapter, glance"
      },
      {
       "t": "Someone with her at every moment, and never alone with the baby",
       "ok": true,
       "why": "The voice speaks about the baby. Safety comes first, with kindness.",
       "ref": "Postpartum psychosis chapter, scenarios"
      },
      {
       "t": "Tell the family that it is an illness, and that it usually gets well",
       "ok": true,
       "why": "They will help more, and blame less.",
       "ref": "Postpartum psychosis chapter, Bhutan note"
      },
      {
       "t": "Send her home to rest",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At home nobody can watch her all night."
      },
      {
       "t": "Take the baby away for good",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Separation harms both. Care for them together, if it is safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Medicine",
     "q": "The psychiatrist is on the telephone. Which treatment do you expect?",
     "sec": "glance",
     "teach": "An antipsychotic (such as olanzapine), lorazepam for sleep, lithium by a specialist, ECT if severe or not eating. Lithium and ECT work very well here.",
     "options": [
      {
       "t": "Olanzapine, with lorazepam for sleep at first",
       "ok": true,
       "why": "It calms the false beliefs and restores sleep.",
       "ref": "Postpartum psychosis chapter, drugs"
      },
      {
       "t": "An antidepressant alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "In a bipolar type of illness it can push her higher. STANDARD."
      },
      {
       "t": "Sleeping tablets to take home",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The psychosis would go on, and she would have a stock of tablets."
      },
      {
       "t": "No medicine while she breastfeeds",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The illness is far more dangerous. Choose a suitable drug and watch the baby."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not psychosis",
     "q": "In the next bed, a mother on day 4 is confused, does not know where she is, and has 39.5 °C. The nurse says, 'The same illness.' What do you say?",
     "sec": "scenarios",
     "teach": "Fever + disorientation = delirium: sepsis until proved otherwise. Also eclampsia, a clot in the brain's veins, low sodium.",
     "options": [
      {
       "t": "No: treat for sepsis now, and look for the source",
       "ok": true,
       "why": "Fever with confusion is a body emergency first.",
       "ref": "Postpartum psychosis chapter, scenarios"
      },
      {
       "t": "Yes: give the same tablets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She could die of sepsis while calm."
      },
      {
       "t": "Wait for the psychiatrist",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The delay could kill her."
      },
      {
       "t": "Reassure the family",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Confusion with 39.5 °C is never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "She recovers. A year later she asks about another baby. What do you tell her?",
     "sec": "populations",
     "teach": "The risk of return is about 50%. A plan before birth, medicine after birth, and close visits lower it. Many also have bipolar disorder.",
     "options": [
      {
       "t": "About half have it again, so we make a plan with a psychiatrist before the birth",
       "ok": true,
       "why": "A plan and early medicine can prevent a second crisis.",
       "ref": "Postpartum psychosis chapter, populations"
      },
      {
       "t": "It never comes back",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does so in about half."
      },
      {
       "t": "You must never have another child",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The choice is hers, with good information."
      },
      {
       "t": "Come only if you become ill again",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "By then the danger has already arrived."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No sleep, mood swings and false beliefs after birth: a same-day emergency.</b></li><li>Ask directly about voices, and about harm to herself or the baby.</li><li>Fever or disorientation: look for sepsis first.</li><li>It usually gets well. Next pregnancy: about 50% risk, so plan.</li></ul>"
  });

  add({
   "id": "hot-lump-nursing-24f",
   "chapter": "breast-abscess",
   "chapterTitle": "Breast abscess (lactational and non-lactational)",
   "title": "Someone told her to stop feeding",
   "teaser": "A 24-year-old mother has a hot, throbbing breast. Antibiotics for four days have not helped. A neighbour told her to stop breastfeeding at once.",
   "specialty": "Surgery / Obstetrics",
   "hue": 335,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle, Not Knife",
   "diagnosis": "Breast abscess in a breastfeeding mother",
   "patient": "Woman, 24 years, 50 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "98",
    "BP": "110/70",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The skin over it can break down."
   },
   "objectives": [
    {
     "t": "Know when infection has become pus",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain it gently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep feeding, and spot the exception",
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
   "intro": "<p>Five weeks after birth, her <b>left breast is hot and throbbing</b>, and there is a lump that was not there last week.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Days, feeding, cracked nipple, medicines, allergy, past lumps, smoking, diabetes, family cancer",
       "a": "<b>Pain for six days; cracked nipple; stopped feeding on that side two days ago; cephalexin for four days; no allergy; no diabetes; does not smoke.</b>",
       "k": "key",
       "min": 1,
       "why": "No improvement after 48 hours of antibiotics means that you must look for pus.",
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
       "t": "Both breasts, skin, lump, nipple, armpit, baby's mouth and latch",
       "a": "<b>Lump of 4 cm that feels like a water balloon, very tender; skin red but strong; milk comes; baby holds only the nipple tip.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft, moving centre means fluid. A poor latch is how it started.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the breast",
       "tier": 1,
       "tat": 20,
       "a": "<b>One pocket of 3.5 cm, with no inner walls; skin over it of normal thickness.</b>",
       "k": "key",
       "why": "It confirms pus, and shows that a needle can empty it.",
       "sec": "invest"
      },
      {
       "t": "Culture of the pus",
       "tier": 1,
       "tat": 20,
       "a": "<b>Staphylococcus aureus.</b>",
       "k": "key",
       "why": "It guides the antibiotic if she does not improve.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Decide",
     "q": "Four days of antibiotics have failed. What is the next step?",
     "sec": "glance",
     "teach": "Mastitis not better in 48 hours, or a soft lump: ultrasound to look for pus.",
     "options": [
      {
       "t": "An ultrasound to look for pus",
       "ok": true,
       "why": "Antibiotics cannot clear a pocket of pus alone.",
       "ref": "Breast abscess chapter, glance"
      },
      {
       "t": "A second week of the same tablets",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "The pus would grow and break the skin."
      },
      {
       "t": "Tight binding of the breast",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It blocks the milk and makes it worse."
      },
      {
       "t": "A mammogram in six months",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "She is ill today, and pus will not wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "The pocket is 3.5 cm and the skin is healthy. How do you drain it?",
     "sec": "glance",
     "teach": "First choice: needle with ultrasound and local anaesthetic, repeated if it refills. Knife for very large ones, many pockets, or skin about to break.",
     "options": [
      {
       "t": "Needle drainage with ultrasound, repeated every few days if needed",
       "ok": true,
       "why": "Less pain and scarring, and she can go on feeding.",
       "ref": "Breast abscess chapter, glance and pearls"
      },
      {
       "t": "A large cut across the breast under general anaesthetic",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It scars, and milk can leak through the wound for weeks."
      },
      {
       "t": "Squeeze it hard",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It spreads the infection and hurts her."
      },
      {
       "t": "Hot oil and leaves",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They burn the skin and do not remove the pus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Medicine",
     "q": "Which antibiotic, and what about allergy?",
     "sec": "drugs",
     "teach": "Cloxacillin or flucloxacillin against staphylococci. Dose STANDARD: cloxacillin 500 mg four times a day. Clindamycin if allergic to penicillin.",
     "options": [
      {
       "t": "Cloxacillin 500 mg four times a day, or clindamycin if she is allergic to penicillin",
       "ok": true,
       "why": "It targets the usual germ, and she can breastfeed while taking it.",
       "ref": "Breast abscess chapter, drugs; dose STANDARD"
      },
      {
       "t": "Metronidazole alone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It does not act on staphylococci."
      },
      {
       "t": "Doxycycline for a month",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is not the first choice, above all while breastfeeding. STANDARD."
      },
      {
       "t": "None after drainage",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The tissue around it is still infected, and she has a fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "multi": true,
     "q": "What do you tell her about feeding? Select all.",
     "sec": "glance",
     "teach": "Continue on both sides. Empty the breast by baby, hand or pump. Fix the latch. The milk is safe for a healthy baby.",
     "options": [
      {
       "t": "Go on breastfeeding, from both sides",
       "ok": true,
       "why": "Still milk feeds the infection. Moving milk heals.",
       "ref": "Breast abscess chapter, glance and pearls"
      },
      {
       "t": "If it hurts too much on that side, empty it by hand or pump",
       "ok": true,
       "why": "What matters is that the milk leaves.",
       "ref": "Breast abscess chapter, manage; method STANDARD"
      },
      {
       "t": "Let me show you how he can take more of the breast into his mouth",
       "ok": true,
       "why": "A good latch heals the crack and prevents the next infection.",
       "ref": "Breast abscess chapter; latch STANDARD"
      },
      {
       "t": "Stop at once, as the milk is poison",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Stopping suddenly makes the abscess worse."
      },
      {
       "t": "Give the baby antibiotics too",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "He is well, and needs none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The exception",
     "q": "A woman of 50 has a red, heavy breast for a month, with no fever and no pocket on ultrasound. Antibiotics did not help. What do you fear?",
     "sec": "scenarios",
     "teach": "Red breast without fever or pus, not better with antibiotics = inflammatory cancer until proved otherwise. Triple assessment: examination, imaging, biopsy.",
     "options": [
      {
       "t": "Inflammatory breast cancer: urgent imaging and biopsy",
       "ok": true,
       "why": "It looks like an infection, and kills those who wait.",
       "ref": "Breast abscess chapter, scenarios"
      },
      {
       "t": "A stubborn infection: a third antibiotic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Each month of delay costs her chance of cure."
      },
      {
       "t": "A normal change of age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Redness and swelling on one side are never normal."
      },
      {
       "t": "An allergy to her clothes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would affect both sides."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Not better in 48 hours, or a soft lump: ultrasound.</b></li><li>Needle first, knife rarely.</li><li>Keep the milk moving: continue breastfeeding.</li><li>A red breast with no fever and no pus: exclude cancer.</li></ul>"
  });

  add({
   "id": "blurred-letters-shop-45m",
   "chapter": "hypertensive-emergency",
   "chapterTitle": "Hypertensive emergency and severe hypertension",
   "title": "The letters are swimming",
   "teaser": "A 45-year-old shopkeeper cannot read his own ledger. He has a pounding headache and is slow to answer. A friend has a capsule 'to bite and hold under the tongue'.",
   "specialty": "Cardiology / Emergency",
   "hue": 5,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Down, but Not Fast",
   "diagnosis": "Hypertensive emergency with brain and eye damage",
   "patient": "Man, 45 years, 72 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "226/134",
    "Pulse": "92",
    "SpO2": "97%",
    "Glucose": "112 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is swelling under the pressure."
   },
   "objectives": [
    {
     "t": "Separate an emergency from a high number",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Lower it at the right speed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the special cases",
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
   "intro": "<p><b>Pounding headache, blurred sight</b> and slow answers since this morning.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Past pressure, tablets, headache start, sight, chest or back pain, breath, urine, drugs, weakness, fits",
       "a": "<b>Told of high pressure three years ago, no treatment; headache grew over two days; no chest or back pain; no fits; no cocaine or amphetamine; dark urine.</b>",
       "k": "key",
       "min": 1,
       "why": "The danger is not the number alone but what it is doing to the organs.",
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
       "t": "Pressure in both arms, mind, back of the eye, limbs, heart, lungs, pulses",
       "a": "<b>226/134 right and 222/130 left; slow but orientated; eye: bleeding, white spots and swollen discs; limbs equal; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen discs prove that organs are being damaged. Equal arms make a tear in the aorta less likely.",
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
       "tier": 2,
       "tat": 25,
       "a": "<b>No bleeding or stroke.</b>",
       "k": "key",
       "why": "It must come first, as a bleed has other targets.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, urine, blood film",
       "tier": 1,
       "tat": 30,
       "a": "<b>Creatinine 2.2 mg/dL; potassium 3.4; blood and protein in the urine; a few broken red cells.</b>",
       "k": "key",
       "why": "The kidneys and the smallest vessels are suffering too.",
       "sec": "invest"
      },
      {
       "t": "ECG and troponin",
       "tier": 1,
       "tat": 15,
       "a": "<b>Thick left ventricle; troponin normal.</b>",
       "k": "key",
       "why": "It shows years of high pressure without a heart attack today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Emergency?",
     "q": "What makes this an emergency, and not only a very high pressure?",
     "sec": "glance",
     "teach": "Emergency = fresh organ damage: brain, eyes, heart, lungs, kidneys, aorta. Without it: tablets, observation and review within days.",
     "options": [
      {
       "t": "His eyes, brain and kidneys are being damaged now",
       "ok": true,
       "why": "That is the definition, whatever the exact number.",
       "ref": "Hypertensive emergency chapter, glance"
      },
      {
       "t": "The number 226",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A person can have 226 without damage, and then tablets are enough."
      },
      {
       "t": "The headache alone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Headache by itself does not prove damage."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not decide the treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speed",
     "q": "His mean pressure is about 165. What is the goal for the first two hours?",
     "sec": "manage",
     "teach": "Mean = diastolic + one third of the gap: 134 + (226 − 134) ÷ 3 ≈ 165. Lower by 20–25%: 165 × 0.8 = 132 and 165 × 0.75 = 124. Then 160/100 over 2–6 h.",
     "options": [
      {
       "t": "A mean pressure of about 124–132",
       "ok": true,
       "why": "20–25% less than 165, no more. His brain has adapted to high pressure.",
       "ref": "Hypertensive emergency chapter, manage"
      },
      {
       "t": "Normal, 120/80, within an hour",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The brain, heart and kidneys could lose their blood supply."
      },
      {
       "t": "No change until tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "His brain and eyes are being damaged now."
      },
      {
       "t": "A mean pressure of 60",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His brain would lose its blood supply."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Which drug and which place?",
     "sec": "manage",
     "teach": "An IV drug that can be turned up and down (labetalol, nicardipine), in HDU/ICU. Labetalol 20 mg slowly IV, then repeat or infuse (dose STANDARD).",
     "options": [
      {
       "t": "Labetalol IV in small steps, in a high-dependency bed",
       "ok": true,
       "why": "You can steer it minute by minute.",
       "ref": "Hypertensive emergency chapter, manage; dose STANDARD"
      },
      {
       "t": "The capsule under the tongue",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Short-acting nifedipine can crash the pressure and cause a stroke."
      },
      {
       "t": "Amlodipine 5 mg, and home",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It takes days to work fully, and he needs hours."
      },
      {
       "t": "Furosemide alone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He is often already short of fluid, and his lungs are clear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Special cases",
     "multi": true,
     "q": "Which pairs of problem and plan are right? Select all.",
     "sec": "manage",
     "teach": "Aortic tear: beta-blocker first, systolic below 120, pulse below 60. Wet lungs: GTN + furosemide. Pregnancy 160/110 or more: treat within an hour. Adrenal tumour: alpha-blocker before beta.",
     "options": [
      {
       "t": "Tear in the aorta: beta-blocker first, and systolic below 120",
       "ok": true,
       "why": "Slowing the pulse lowers the force on the tear.",
       "ref": "Hypertensive emergency chapter, manage"
      },
      {
       "t": "Flooded lungs: GTN with furosemide",
       "ok": true,
       "why": "It unloads the heart and clears the lungs.",
       "ref": "Hypertensive emergency chapter, manage"
      },
      {
       "t": "Pregnancy with 160/110 or more: treat within one hour",
       "ok": true,
       "why": "A stroke in the mother can follow.",
       "ref": "Hypertensive emergency chapter, populations"
      },
      {
       "t": "Adrenal tumour: beta-blocker first",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Without an alpha-blocker, the pressure can shoot higher."
      },
      {
       "t": "Every stroke from a clot: lower to 120 at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In a clot stroke without clot-busting, leave it unless above 220/120."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 60 has 210/118 at a health camp. She feels well. Eyes, urine and ECG are normal. What do you do?",
     "sec": "scenarios",
     "teach": "No organ damage = urgency. Tablets (such as amlodipine), rest, repeat the reading, review in 1–3 days, and lower over days.",
     "options": [
      {
       "t": "Start tablets today, explain, and see her again within 1–3 days",
       "ok": true,
       "why": "Slow lowering is safe. Fast lowering can harm.",
       "ref": "Hypertensive emergency chapter, scenarios"
      },
      {
       "t": "Emergency transfer with an IV drug",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She has no damage, and a fast fall could cause a stroke."
      },
      {
       "t": "A nifedipine capsule under the tongue",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The fall cannot be controlled."
      },
      {
       "t": "Nothing, as she feels well",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "This pressure needs treatment, only not in a hurry."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Look for damage: brain, eyes, heart, lungs, kidneys, aorta.</b></li><li>Damage: IV drug, and 20–25% lower in 1–2 hours.</li><li>No damage: tablets, and review in 1–3 days.</li><li>Never a nifedipine capsule under the tongue.</li></ul>"
  });
})();
