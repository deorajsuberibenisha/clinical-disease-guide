/* Clinical Quest cases, set 454 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: salts, clots and blood.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sodium-thiazide-76f-na-104-saline-water-diuresis",
   "chapter": "sodium-adult",
   "chapterTitle": "Hyponatraemia & Hypernatraemia",
   "title": "Too good, too fast",
   "teaser": "A 76-year-old woman from Punakha takes a thiazide water tablet. She was admitted with a sodium of 104 and one fit. She got hypertonic saline, and the fit stopped. This morning she looks better, passes litres of clear urine, and her sodium is already 121. The team celebrates.",
   "specialty": "Medicine / Nephrology",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Slow Is Safe",
   "diagnosis": "Severe thiazide hyponatraemia with overcorrection",
   "patient": "Woman, 76 (46 kg)",
   "setting": "High-dependency unit",
   "vitals": {
    "Sodium": "104 to 121 in 14 h",
    "Urine": "450 mL/h clear",
    "GCS": "15",
    "K": "2.7"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a few days she could wake up locked in, unable to move or speak."
   },
   "objectives": [
    {
     "t": "Treat the fit right",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the overcorrection",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next one",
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
     "t": "Unsafe drug, dose or speed."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Sodium up by <b>17 in 14 hours</b>, with <b>litres of clear urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Water tablet since, diet, vomiting, drinking, alcohol, liver, other drugs, time of illness",
       "a": "<b>Thiazide started 3 weeks ago; tea and rice soup only; weak for 10 days; ara every evening; on sertraline too.</b>",
       "k": "key",
       "min": 1,
       "why": "Ten days of illness means that the brain has adapted; alcohol, poor food and low potassium raise the risk of brain damage from speed.",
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
       "t": "Volume, mind, reflexes, power, speech, swallow",
       "a": "<b>Dry yesterday, well filled now; alert; speech and swallowing normal; power full.</b>",
       "k": "key",
       "min": 1,
       "why": "Full power now is the baseline; damage would appear in 2–6 days.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine osmolality and sodium, repeated",
       "tier": 1,
       "tat": 20,
       "a": "<b>Yesterday 480; now 90 mOsm/kg.</b>",
       "k": "key",
       "why": "Dilute urine means that she is losing pure water, so sodium will race upwards.",
       "sec": "invest"
      },
      {
       "t": "Sodium every 2 hours; potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>104 → 111 → 121; potassium 2.7.</b>",
       "k": "key",
       "why": "Giving potassium raises sodium as well, so it must be counted.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "Looking back: what was right for the fit?",
     "sec": "manage",
     "teach": "Severe symptoms: 3% saline 150 mL (2 mL/kg; 92 mL for 46 kg) over 10–20 min, repeat until Na up 5 mmol/L or symptoms stop, then STOP.",
     "options": [
      {
       "t": "3% saline 100–150 mL in 10–20 minutes, repeated until up by 5 or the fit stops, then stop",
       "ok": true,
       "why": "A rise of about 5 is enough to save the brain.",
       "ref": "Sodium chapter, manage and drugs"
      },
      {
       "t": "Continue 3% saline until sodium is normal",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is how damage is done."
      },
      {
       "t": "Water restriction only during a fit",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It is far too slow for a fitting brain."
      },
      {
       "t": "5% dextrose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would push her sodium still lower."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Celebrate?",
     "q": "Sodium is up by 17 in 14 hours. What do you think?",
     "sec": "complications",
     "teach": "Limit: 8–10 mmol/L in 24 h; ≤ 6–8 if high risk (alcohol, malnutrition, low K, liver, Na ≤ 105) (STANDARD numbers). Overcorrection → osmotic demyelination.",
     "options": [
      {
       "t": "Dangerous: well over her safe limit of about 8 in 24 hours",
       "ok": true,
       "why": "She has every risk factor for brain damage.",
       "ref": "Sodium chapter, complications; limit STANDARD"
      },
      {
       "t": "Excellent: she is alert",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Damage appears days after such a good morning."
      },
      {
       "t": "Still too low; speed it up",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would make the damage certain."
      },
      {
       "t": "Fine if it stays below 135",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The speed matters, not the final number."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rescue",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "manage",
     "teach": "Stop saline; desmopressin 2 µg IV + 5% dextrose 3 mL/kg/h (138 mL/h), re-lower towards 112; Na 2-hourly; specialist. (Doses STANDARD)",
     "options": [
      {
       "t": "Stop all saline; give 5% dextrose with desmopressin, and check sodium every 2 hours",
       "ok": true,
       "why": "It holds back the water, and brings sodium down gently.",
       "ref": "Sodium chapter, overcorrection; doses STANDARD"
      },
      {
       "t": "Replace potassium, and count it as sodium",
       "ok": true,
       "why": "Each unit of potassium raises sodium as well.",
       "ref": "STANDARD (not in chapter): potassium and sodium correction"
      },
      {
       "t": "Thiamine",
       "ok": true,
       "why": "Alcohol and poor food make her short of it.",
       "ref": "STANDARD (not in chapter): thiamine in malnutrition"
      },
      {
       "t": "More 0.9% saline to match the urine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would push sodium higher."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It adds to the loss of water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 4",
     "q": "Another patient corrected too fast is now slurring, cannot swallow and has weak limbs on day 4. CT is normal. What is it?",
     "sec": "complications",
     "teach": "Osmotic demyelination: 2–6 days later; MRI may be normal at first; support, swallow care, rehab: some recover.",
     "options": [
      {
       "t": "Osmotic demyelination: MRI, protect the airway, rehabilitation",
       "ok": true,
       "why": "CT cannot show it, and some improve over months.",
       "ref": "Sodium chapter, complications"
      },
      {
       "t": "A new stroke; thrombolysis",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Both sides are weak after a sodium jump."
      },
      {
       "t": "Hysteria",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is real injury of the brainstem."
      },
      {
       "t": "Low potassium only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Slurred speech and swallowing trouble point to the brainstem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "What do you change before home?",
     "sec": "manage",
     "teach": "Never a thiazide again; change sertraline if possible; amlodipine for BP; food with protein and salt; Na at 1 week; alcohol help.",
     "options": [
      {
       "t": "No thiazide ever again, another pressure drug, review of sertraline, better food, sodium in a week",
       "ok": true,
       "why": "Thiazide hyponatraemia comes back on re-use.",
       "ref": "Sodium chapter, typical patient; drug review STANDARD"
      },
      {
       "t": "Half the thiazide dose",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Even a small dose can repeat this."
      },
      {
       "t": "Drink 4 litres of water a day",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It would lower her sodium."
      },
      {
       "t": "No change, as she is well",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The cause is still in her tablet box."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fit with low sodium: 3% saline, up by 5, then stop.</b></li><li>Then no more than about 8 in 24 hours. Watch for clear urine: it means a race upwards.</li><li>Too fast: dextrose + desmopressin the same day.</li><li>Thiazide + old + poor food: check sodium in the first weeks.</li></ul>"
  });

  add({
   "id": "pe-massive-36f-plaster-pill-shock-lysis",
   "chapter": "vte-adult",
   "chapterTitle": "DVT & Pulmonary Embolism — Adults",
   "title": "Collapse at the bathroom door",
   "teaser": "A 36-year-old woman has had her leg in plaster for three weeks, and takes the contraceptive pill. She collapses at the bathroom door in the ward in Thimphu. She is grey, with a pressure of 74/50. Her chest is clear. The intern says, 'Chest infection,' and starts antibiotics.",
   "specialty": "Emergency / Medicine",
   "hue": 250,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clear Chest, Grey Face",
   "diagnosis": "High-risk (massive) pulmonary embolism",
   "patient": "Woman, 36 (70 kg)",
   "setting": "Orthopaedic ward",
   "vitals": {
    "BP": "74/50",
    "Pulse": "138",
    "SpO2": "82%",
    "RR": "36"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her right heart is failing against the clot."
   },
   "objectives": [
    {
     "t": "Think of the clot",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open the lung artery",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent another",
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
     "t": "Unsafe drug, dose or speed."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Plaster</b>, the <b>pill</b>, sudden collapse, a <b>clear chest</b> and BP 74/50.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, chest pain, leg swelling, pill, surgery, past clots, pregnancy, bleeding, head injury, stroke",
       "a": "<b>Sudden; calf ached under the plaster for 4 days; fracture without surgery; no bleeding, stroke or head injury; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "A calf that ached was the warning; no recent surgery or bleeding makes thrombolysis possible.",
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
       "t": "Neck veins, chest, heart, leg after opening the plaster, pregnancy",
       "a": "<b>Neck veins full; chest clear; loud second heart sound; left calf 4 cm bigger.</b>",
       "k": "key",
       "min": 1,
       "why": "Full neck veins with a clear chest and shock: clot, tamponade or tension; the leg decides.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bedside echo",
       "tier": 1,
       "tat": 3,
       "a": "<b>Right heart large and barely moving, left heart small; no fluid around it; lung slides on both sides.</b>",
       "k": "key",
       "why": "It confirms strain, and excludes tamponade and tension in 3 minutes.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin, lactate, pregnancy test",
       "tier": 1,
       "tat": 8,
       "a": "<b>Fast sinus rhythm with right strain; troponin raised; lactate 5.8; not pregnant.</b>",
       "k": "key",
       "why": "No heart attack pattern; lactate shows shock.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "High-risk PE: SBP < 90 for ≥ 15 min. Too unstable for CT: echo with RV strain is enough to treat.",
     "options": [
      {
       "t": "Massive clot in the lung artery",
       "ok": true,
       "why": "Risk, big calf, clear chest and right heart strain.",
       "ref": "VTE chapter, presentation"
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The chest is clear, and it started in a second."
      },
      {
       "t": "Fat embolism",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That comes 1–3 days after a fracture, not 3 weeks."
      },
      {
       "t": "Faint",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A faint recovers at once on lying down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "CT?",
     "q": "The CT room is 400 metres away. BP is 74/50. What do you do?",
     "sec": "manage",
     "teach": "Unstable: do not move; treat on echo. Noradrenaline, oxygen, small fluid only (250–500 mL).",
     "options": [
      {
       "t": "Do not move her; treat on the echo, with oxygen, noradrenaline and only a small fluid bolus",
       "ok": true,
       "why": "She could die in the corridor.",
       "ref": "VTE chapter, unstable PE; support STANDARD"
      },
      {
       "t": "CT first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The answer is already at the bedside."
      },
      {
       "t": "Three litres of saline",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It stretches a failing right heart."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Her left heart is already empty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Open it",
     "q": "What treatment opens the artery?",
     "sec": "manage",
     "teach": "UFH 80 units/kg bolus = 5,600 units, then 18 units/kg/h = 1,260 units/h; alteplase 100 mg over 2 h (10 mg bolus + 90 mg). If arrest: 50 mg bolus, CPR 60–90 min (STANDARD).",
     "options": [
      {
       "t": "Heparin 5,600 units IV then 1,260 units/hour, and alteplase 100 mg over 2 hours",
       "ok": true,
       "why": "80 and 18 units/kg × 70 kg; shock is the reason for thrombolysis.",
       "ref": "VTE chapter, unstable PE"
      },
      {
       "t": "Heparin 56,000 units",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the bolus."
      },
      {
       "t": "Apixaban tablets only",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "They do not open an artery in shock."
      },
      {
       "t": "A filter in the vein",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It does not remove the clot in her lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "multi": true,
     "q": "She recovers. What is the plan? Select all.",
     "sec": "manage",
     "teach": "Provoked: 3 months: apixaban 10 mg BD × 7 days, then 5 mg BD. Stop combined pill: non-oestrogen contraception. Review at 3 months. Breathless later: CTEPH.",
     "options": [
      {
       "t": "Apixaban 10 mg twice daily for 7 days, then 5 mg twice daily, for 3 months",
       "ok": true,
       "why": "Her cause was temporary: plaster and pill.",
       "ref": "VTE chapter, confirmed PE and duration"
      },
      {
       "t": "Stop the combined pill for good; offer an implant, copper coil or progestogen pill",
       "ok": true,
       "why": "Oestrogen makes clots more likely.",
       "ref": "STANDARD (not in chapter): contraception after VTE"
      },
      {
       "t": "Warfarin for life without review",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "The cause of her clot has gone."
      },
      {
       "t": "Aspirin instead",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It prevents too few clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnant",
     "scene": "<p>Next: a woman <b>26 weeks pregnant</b> has sudden breathlessness and a swollen left leg. BP is 118/70. Weight 64 kg.</p>",
     "q": "What do you do?",
     "sec": "populations",
     "teach": "Pregnancy: enoxaparin 1 mg/kg = 64 mg (60 mg) 12-hourly now; leg ultrasound first; no DOAC, no warfarin; ≥ 6 weeks postpartum and ≥ 3 months total.",
     "options": [
      {
       "t": "Enoxaparin 60 mg every 12 hours now, leg ultrasound first; continue to at least 6 weeks after birth",
       "ok": true,
       "why": "A clot in the leg proves the need without X-rays.",
       "ref": "VTE chapter, populations"
      },
      {
       "t": "Apixaban",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is not used in pregnancy."
      },
      {
       "t": "Warfarin",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Warfarin harms the unborn baby."
      },
      {
       "t": "Wait for D-dimer",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It is raised in every normal pregnancy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden shock + clear chest + swollen leg = clot in the lung.</b></li><li>Too unstable for CT: echo at the bedside, then heparin and alteplase.</li><li>Leg in plaster: assess clot risk and look for a sore calf.</li><li>Provoked: 3 months. No oestrogen again.</li></ul>"
  });

  add({
   "id": "warfarin-mitral-valve-inr-9-metronidazole-headache",
   "chapter": "warfarin-inr-management",
   "chapterTitle": "Warfarin and high INR",
   "title": "A small headache on warfarin",
   "teaser": "A 46-year-old woman from Trongsa has a metal mitral valve and takes warfarin. She had a dental infection and was given metronidazole. Her INR is 9.2, with no bleeding. The intern draws up vitamin K 10 mg. An hour later she says that her head hurts.",
   "specialty": "Cardiology / Medicine",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Balance on a Valve",
   "diagnosis": "High INR with a mechanical valve, then an intracranial bleed",
   "patient": "Woman, 46 (54 kg)",
   "setting": "Referral hospital",
   "vitals": {
    "INR": "9.2",
    "BP": "156/88",
    "GCS": "15",
    "Pulse": "82"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Too little reversal and her brain floods; too much and her valve may clot."
   },
   "objectives": [
    {
     "t": "Find why it rose",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Reverse in proportion",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Restart safely",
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
     "t": "Unsafe drug, dose or speed."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>INR <b>9.2</b> with a <b>metal mitral valve</b>, and now a <b>headache</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dose, new drugs, food, bleeding, fall, headache, vision, target INR, alcohol",
       "a": "<b>Warfarin 4 mg; metronidazole for 6 days; not eating because of the tooth; headache began 20 minutes ago, worst she has had; no fall; target 3.0.</b>",
       "k": "key",
       "min": 1,
       "why": "Metronidazole and poor eating raise INR together; a new severe headache on warfarin is a bleed until excluded.",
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
       "t": "GCS, pupils, power, speech, gums, skin, valve click, urine",
       "a": "<b>GCS 15, slight left arm drift; valve click clear; gums ooze; bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "The drift is new and small; a clear click means that the valve works.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head, now",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.5 cm bleed deep in the right brain.</b>",
       "k": "key",
       "why": "A normal examination does not exclude a bleed at INR 9.",
       "sec": "invest"
      },
      {
       "t": "Repeat INR, Hb, group",
       "tier": 1,
       "tat": 20,
       "a": "<b>INR 9.4; Hb 11.2.</b>",
       "k": "key",
       "why": "It is still rising, and the target after reversal is 1.3–1.5.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before pain",
     "q": "One hour ago: INR 9.2, no bleeding, metal valve. What was right?",
     "sec": "manage",
     "teach": "INR > 8 without bleeding: hold warfarin, vitamin K ORAL 1–5 mg; with a mechanical valve use the smallest (1–2 mg; STANDARD), INR next day. Stop metronidazole.",
     "options": [
      {
       "t": "Hold warfarin, stop metronidazole, and give a small oral dose of vitamin K (1–2 mg)",
       "ok": true,
       "why": "It lowers INR gently, without clotting the valve.",
       "ref": "Warfarin chapter, manage; low end for valves STANDARD"
      },
      {
       "t": "Vitamin K 10 mg IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It makes warfarin useless for a week, and can clot her valve."
      },
      {
       "t": "Only reduce the next dose",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "At INR 9 she bleeds easily."
      },
      {
       "t": "Nothing, as she has a valve",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A valve does not protect her brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "CT shows a brain bleed. What now, with the metal valve?",
     "sec": "manage",
     "teach": "Life-threatening bleed: reverse fully whatever the valve: PCC 25–50 U/kg (1,350–2,700 U) + vitamin K 5–10 mg IV; FFP 15 mL/kg = 810 mL if no PCC. INR check at 30 min. BP systolic about 140 (STANDARD).",
     "options": [
      {
       "t": "Prothrombin complex 1,350–2,700 units with vitamin K 5–10 mg IV, or 810 mL of plasma if there is none",
       "ok": true,
       "why": "25–50 units/kg × 54 kg; her brain comes first today.",
       "ref": "Warfarin chapter, manage"
      },
      {
       "t": "Hold back, as the valve could clot",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Risk of a valve clot in a week is small; the bleed grows now."
      },
      {
       "t": "Oral vitamin K 1 mg",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It takes about a day to work."
      },
      {
       "t": "Platelets",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Her platelets are not the problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "With it",
     "multi": true,
     "q": "What else in the first hour? Select all.",
     "sec": "manage",
     "teach": "BP to about 140 systolic, head up 30°, neurosurgeon, repeat INR 30 min after PCC, GCS hourly. (STANDARD)",
     "options": [
      {
       "t": "Lower systolic pressure to about 140, head up, neurosurgeon, hourly checks",
       "ok": true,
       "why": "High pressure feeds the bleed.",
       "ref": "STANDARD (not in chapter): brain bleed care"
      },
      {
       "t": "Repeat INR 30 minutes after treatment",
       "ok": true,
       "why": "It shows whether more is needed.",
       "ref": "STANDARD (not in chapter): reversal target 1.3–1.5"
      },
      {
       "t": "Aspirin to protect the valve",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would make the bleed worse."
      },
      {
       "t": "Heparin at once",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can restart the bleeding today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Restart",
     "q": "The bleed is stable on day 7. When do you restart?",
     "sec": "complications",
     "teach": "Team decision: mechanical mitral: usually heparin infusion about day 7–14 after a stable CT, then warfarin (STANDARD). DOACs contraindicated with metal valves.",
     "options": [
      {
       "t": "Team decision after a stable CT, usually between days 7 and 14, starting with adjustable heparin",
       "ok": true,
       "why": "It balances valve against brain, and heparin can be stopped quickly.",
       "ref": "STANDARD (not in chapter): restarting with a metal valve"
      },
      {
       "t": "Never again",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A metal mitral valve clots without it."
      },
      {
       "t": "Apixaban, as it is safer",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It has failed and harmed people with metal valves."
      },
      {
       "t": "Double warfarin on day 2",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is too early and too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next course",
     "q": "How do you prevent this in the next patient on warfarin who needs an antibiotic?",
     "sec": "drugs",
     "teach": "Metronidazole, co-trimoxazole, fluconazole, macrolides raise INR. Choose amoxicillin where it fits; INR in 3–5 days; eat normally; carry the book.",
     "options": [
      {
       "t": "Choose an antibiotic with little effect, check INR in 3–5 days, and teach the patient to show the warfarin book",
       "ok": true,
       "why": "Most such bleeds follow a new drug.",
       "ref": "Warfarin chapter, tests and drugs"
      },
      {
       "t": "INR at the usual date in 8 weeks",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Eight weeks would be too late."
      },
      {
       "t": "Stop warfarin during antibiotics",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It leaves the valve unprotected."
      },
      {
       "t": "Co-trimoxazole is safe",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is one of the worst offenders."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache on warfarin = CT now.</b></li><li>High INR, no bleeding: small oral vitamin K. Big bleed: full reversal, even with a metal valve.</li><li>No DOAC with a metal valve.</li><li>New antibiotic: INR in 3–5 days.</li></ul>"
  });

  add({
   "id": "transfusion-wrong-blood-same-name-dark-urine",
   "chapter": "transfusion-adult",
   "chapterTitle": "Blood Transfusion & Transfusion Reactions",
   "title": "Fifteen minutes into the bag",
   "teaser": "Two women named Tshering Dema are on the ward in Phuentsholing. One, aged 31, started a blood transfusion ten minutes ago. She says that her back hurts and 'something is wrong'. The nurse is told to slow the drip and give paracetamol for fever.",
   "specialty": "Medicine / Transfusion",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Women, One Name",
   "diagnosis": "Acute haemolytic reaction from the wrong blood",
   "patient": "Woman, 31 (50 kg)",
   "setting": "Medical ward",
   "vitals": {
    "Temp": "39.1 °C",
    "BP": "84/50",
    "Pulse": "132",
    "Urine": "red-brown"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each drop of wrong blood raises the risk of death."
   },
   "objectives": [
    {
     "t": "Stop and recognise",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect kidneys and clotting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fix the system",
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
     "t": "Unsafe drug, dose or speed."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Back pain</b>, fever and fear ten minutes into a bag. <b>Same name</b> in the next bed.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, volume given, symptoms, name, number, group, allergy, past transfusion, who checked",
       "a": "<b>10 minutes, about 40 mL; burning along the vein, back pain, 'I will die'; her wristband number is not the one on the bag; checked by one nurse at the desk.</b>",
       "k": "key",
       "min": 1,
       "why": "A feeling of doom is a true warning sign; the wrong number shows the cause.",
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
       "t": "Airway, wheeze, rash, chest, bleeding from drip sites, urine colour",
       "a": "<b>No wheeze or rash; oozing at the drip site; red-brown urine.</b>",
       "k": "key",
       "min": 1,
       "why": "No wheeze or rash argues against allergy; oozing means that clotting is failing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bag, giving set, new group and direct antibody test; free haemoglobin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bag group B; patient group O; direct antibody test positive; plasma pink.</b>",
       "k": "key",
       "why": "It proves the mismatch and the breakdown of red cells.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, clotting, Hb",
       "tier": 1,
       "tat": 20,
       "a": "<b>K 5.8; INR 1.9; platelets 70,000; Hb 6.4.</b>",
       "k": "key",
       "why": "Burst red cells release potassium and start clotting failure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What do you do in the next 30 seconds?",
     "sec": "manage",
     "teach": "STOP; clamp; new giving set with saline, keep the vein; do not flush the blood in the line. ABC.",
     "options": [
      {
       "t": "Stop the blood, change the whole line, and run saline",
       "ok": true,
       "why": "The dose of wrong blood decides if she lives.",
       "ref": "Transfusion chapter, reactions"
      },
      {
       "t": "Slow it and give paracetamol",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That is for a mild fever, in a stable patient."
      },
      {
       "t": "Finish it quickly",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The rest of the bag could kill her."
      },
      {
       "t": "Flush the line with saline into her",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It pushes more wrong blood in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other bed",
     "q": "What is the second urgent action on the ward?",
     "sec": "manage",
     "teach": "The other patient with the same name may be about to get the wrong unit too: stop, check, call the blood bank.",
     "options": [
      {
       "t": "Stop the transfusion of the other Tshering Dema, and call the blood bank",
       "ok": true,
       "why": "Identity mistakes often come in pairs.",
       "ref": "Transfusion chapter, bedside check; paired error STANDARD"
      },
      {
       "t": "Write an incident form first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A second woman could be dying."
      },
      {
       "t": "Tell nobody, to avoid blame",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It puts another life at risk."
      },
      {
       "t": "Give the bag to the other woman, as it is hers",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Opened blood that has been used is never given."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What treatment does she need? Select all.",
     "sec": "manage",
     "teach": "Saline to keep urine about 1 mL/kg/h (50 mL/h) or more; noradrenaline if needed; treat K; plasma/platelets if bleeding; correct O blood when needed; ICU, nephrology.",
     "options": [
      {
       "t": "Saline to keep urine at 50 mL/hour or more, with a catheter",
       "ok": true,
       "why": "Free haemoglobin blocks the kidneys.",
       "ref": "Transfusion chapter, manage; urine target STANDARD"
      },
      {
       "t": "ECG and treatment for potassium; plasma if she bleeds; ICU",
       "ok": true,
       "why": "Heart rhythm and clotting are the next dangers.",
       "ref": "Transfusion chapter, complications; STANDARD"
      },
      {
       "t": "Correct group O blood, carefully checked, if she still needs it",
       "ok": true,
       "why": "Hb is 6.4, and she is group O.",
       "ref": "STANDARD (not in chapter): transfusion after mismatch"
      },
      {
       "t": "Furosemide first, without fluid",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "She is in shock and needs fluid first."
      },
      {
       "t": "The rest of the bag tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is the wrong group for her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other reactions",
     "scene": "<p>Next: a man with heart failure becomes breathless at the end of the <b>second</b> bag. BP 188/104, crackles, neck veins full. No fever.</p>",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "TACO: overload: stop, sit up, oxygen, furosemide 40 mg IV. TRALI: low BP, fever, white lungs within 6 h, no diuretic benefit. Prevent: one unit at a time, slow.",
     "options": [
      {
       "t": "Overload: stop, sit him up, oxygen, furosemide 40 mg IV",
       "ok": true,
       "why": "High pressure and full neck veins mean too much volume.",
       "ref": "Transfusion chapter, drugs"
      },
      {
       "t": "Lung injury from antibodies",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "That lowers pressure and brings fever."
      },
      {
       "t": "Allergy: adrenaline",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "He has no rash, wheeze or low pressure."
      },
      {
       "t": "Third bag quickly",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More volume would drown him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "System",
     "q": "How do you prevent this?",
     "sec": "manage",
     "teach": "Two people, at the bedside, ask the patient to say name and date of birth, wristband number vs bag; label sample at the bedside; stay 15 min; alert for same names. Tell her the truth.",
     "options": [
      {
       "t": "Two people check number and spoken name at the bedside, stay for 15 minutes, same-name alert, honest talk with her",
       "ok": true,
       "why": "Most deaths come from identity errors, not from the laboratory.",
       "ref": "Transfusion chapter, bedside check"
      },
      {
       "t": "Check at the nurses' desk",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This is exactly how it happened."
      },
      {
       "t": "Dismiss the nurse, and change nothing",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The next nurse would make the same error."
      },
      {
       "t": "Trust the bed number",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Patients often change beds."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First 15 minutes: back pain, fever, 'something is wrong' = stop the blood.</b></li><li>Change the line. Then ask: who else is getting the wrong bag?</li><li>Fluids for the kidneys, ECG for potassium.</li><li>Identity at the bedside, by two people, every bag.</li></ul>"
  });

  add({
   "id": "itp-24f-platelets-6-im-injection-headache-vs-tablets",
   "chapter": "itp",
   "chapterTitle": "Immune Thrombocytopenia (ITP) — adults & children",
   "title": "Purple dots and a painkiller injection",
   "teaser": "A 24-year-old woman from Dagana has purple dots on her legs, and has bled heavily with her period for two weeks. Her platelets are 6,000. The BHU gave a diclofenac injection for period pain. Dengue was blamed. She is otherwise well, until tonight, when she has a severe headache.",
   "specialty": "Haematology",
   "hue": 295,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Thousand",
   "diagnosis": "Immune thrombocytopenia with intracranial bleeding",
   "patient": "Woman, 24 (50 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Platelets": "6,000",
    "Hb": "8.2 g/dL",
    "BP": "138/80",
    "GCS": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A bleed in her brain is growing."
   },
   "objectives": [
    {
     "t": "Know the disease",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the deadly bleed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the quiet cases gently",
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
     "t": "Unsafe drug, dose or speed."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Well, no fever, <b>platelets 6,000</b>, and tonight a <b>severe headache</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, bone pain, weight, drugs, joints, rash in sun, pregnancy, family, liver, injury, vision",
       "a": "<b>No fever, weight loss or bone pain; no joints or sun rash; not pregnant; no family bleeding; diclofenac injection yesterday; headache for 2 hours.</b>",
       "k": "key",
       "min": 1,
       "why": "No fever or bone pain argues against dengue and leukaemia; diclofenac stops the few platelets that she has.",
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
       "t": "Skin, mouth, spleen, nodes, injection site, eyes, nervous system",
       "a": "<b>Flat dots on both legs, blood blisters in the mouth; no spleen or nodes; large bruise at the injection site; left arm slightly weak.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood blisters in the mouth predict serious bleeding; no spleen or nodes fits ITP.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood film",
       "tier": 1,
       "tat": 20,
       "a": "<b>Few, large platelets; white and red cells normal; no blasts, no broken cells.</b>",
       "k": "key",
       "why": "It excludes leukaemia, clumping and TTP, where platelets must not be given.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 15,
       "a": "<b>2 cm bleed in the right brain.</b>",
       "k": "key",
       "why": "Any new headache with this count needs a scan.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy, HIV, hepatitis B and C, clotting",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative; clotting normal.</b>",
       "k": "key",
       "why": "These change treatment and may be the cause.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is the underlying disease?",
     "sec": "ddx",
     "teach": "ITP: isolated low platelets, well patient, normal film otherwise. Dengue: fever, low WBC, haematocrit. Leukaemia: blasts, bone pain, spleen. TTP: broken cells.",
     "options": [
      {
       "t": "Immune thrombocytopenia",
       "ok": true,
       "why": "Only the platelets are low, and she is otherwise well.",
       "ref": "ITP chapter, presentation and differential"
      },
      {
       "t": "Dengue",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "No fever, and white cells are normal."
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "There are no blasts, nodes or spleen."
      },
      {
       "t": "Clotting factor disease",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Dots in the skin are a platelet problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Brain bleed",
     "multi": true,
     "q": "She has a brain bleed at 6,000. What do you give now? Select all.",
     "sec": "manage",
     "teach": "Life-threatening: IV methylprednisolone 1 g (or dexamethasone 40 mg), platelets immediately (repeat/continuous), IVIg 1 g/kg = 50 g if obtainable, tranexamic acid; neurosurgery. (Doses STANDARD)",
     "options": [
      {
       "t": "Platelets now, repeated",
       "ok": true,
       "why": "They last for minutes to hours, but can stop this bleed.",
       "ref": "ITP chapter, life-threatening bleeding"
      },
      {
       "t": "Methylprednisolone 1 g IV (or dexamethasone 40 mg), and IVIg if it can be obtained",
       "ok": true,
       "why": "They stop the destruction of platelets.",
       "ref": "ITP chapter, life-threatening bleeding; dose STANDARD"
      },
      {
       "t": "Tranexamic acid, and call the neurosurgeon",
       "ok": true,
       "why": "It protects the small clots she can make.",
       "ref": "ITP chapter, life-threatening bleeding"
      },
      {
       "t": "No platelets, as they are destroyed in ITP",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "This rule does not apply to a brain bleed."
      },
      {
       "t": "Prednisolone tablets and review in a week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could die of this bleed tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never",
     "q": "What should never have been given at a count this low?",
     "sec": "manage",
     "teach": "No NSAIDs, aspirin, IM injections; no contact sports. Paracetamol for pain. Period: tranexamic acid 1 g TDS, progestogen.",
     "options": [
      {
       "t": "Diclofenac, and any injection into muscle",
       "ok": true,
       "why": "One stops platelets working; the other makes a deep bleed.",
       "ref": "ITP chapter, everyone"
      },
      {
       "t": "Paracetamol",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "It is the safe pain drug here."
      },
      {
       "t": "Tranexamic acid for her period",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "It is helpful, if there is no blood in the urine."
      },
      {
       "t": "Food by mouth",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Eating does not harm her at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later",
     "q": "She recovers; platelets are 64,000 on prednisolone. How long do you continue it?",
     "sec": "manage",
     "teach": "Adults: prednisolone 0.5–2 mg/kg/day, whole course ≤ 6 weeks with taper. Then TPO agonist, rituximab. Watch BP, glucose, mood, bones.",
     "options": [
      {
       "t": "Taper off within 6 weeks in total; if it falls again, a second-line drug",
       "ok": true,
       "why": "Long steroids harm more than ITP does.",
       "ref": "ITP chapter, adults"
      },
      {
       "t": "Prednisolone for life",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It destroys bones and raises infection."
      },
      {
       "t": "Stop suddenly today",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The count could crash within days."
      },
      {
       "t": "Remove her spleen this month",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is a late choice, after about a year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A child",
     "scene": "<p>Next: a <b>4-year-old</b> boy had a cold 2 weeks ago. He has dots and bruises but no bleeding, runs around happily, and has platelets of <b>9,000</b>.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Child, skin bleeding only: observe whatever the count: no steroids, no IVIg, no marrow if typical. About 80% recover within 6 months. Advice: no aspirin/NSAID, head injury → return.",
     "options": [
      {
       "t": "Watch at home with advice, blood count weekly, return for head injury or mouth bleeding",
       "ok": true,
       "why": "Most recover alone within months.",
       "ref": "ITP chapter, children"
      },
      {
       "t": "Platelets today",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He is not bleeding, and they would last minutes."
      },
      {
       "t": "Prednisolone for 3 months",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is not given for skin bleeding only."
      },
      {
       "t": "Bone marrow test at once",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is not needed when the picture is typical."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Well person + dots + only platelets low = ITP.</b> Look at the film.</li><li>Headache at a very low count: CT. Brain bleed: platelets + steroid + IVIg.</li><li>No NSAID, no aspirin, no IM injection.</li><li>Children with skin dots only: watch, do not treat the number.</li></ul>"
  });
})();
