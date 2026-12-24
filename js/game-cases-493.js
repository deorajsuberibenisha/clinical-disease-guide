/* Clinical Quest cases, set 493 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: when the usual answer harms.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "nine-days-after-the-snake-26m",
   "chapter": "serum-sickness",
   "chapterTitle": "Serum Sickness and Serum Sickness-Like Reactions",
   "title": "Nine days after the snake",
   "teaser": "A 26-year-old farmer survived a snake bite. Nine days later he comes back with fever, wheals and sore knees. 'The poison is back,' says his father. A new antivenom is being considered.",
   "specialty": "Emergency / Allergy",
   "hue": 76,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Second Visit",
   "diagnosis": "Late reaction to antivenom (serum sickness)",
   "patient": "Man, 26 years, 58 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.6 °C",
    "Pulse": "96",
    "BP": "118/74",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong answer, more of the same serum, could be deadly."
   },
   "objectives": [
    {
     "t": "Count the days",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rule out the dangerous rashes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat simply, and write it down",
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
   "intro": "<p>Since yesterday he has <b>an itching rash, fever and painful knees</b>. The bite wound has <b>healed well</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of the bite, antivenom and how many vials, antibiotics, bleeding, wound, mouth sores, urine, throat, sex, ticks, earlier serum",
       "a": "<b>Bitten 9 days ago; 20 vials of antivenom from horse serum; no antibiotics; no bleeding; wound dry; mouth fine; urine normal.</b>",
       "k": "key",
       "min": 1,
       "why": "5–14 days after foreign protein: exactly the right time.",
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
       "t": "Rash, how long each spot lasts, mouth, eyes, genitals, blisters, joints, nodes, wound, throat",
       "a": "<b>Wheals that stay for days, in the bends and on the trunk; no blisters; mouth and eyes healthy; both knees and wrists swollen; soft nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "Healthy mouth and eyes, no blisters: not SJS.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Clotting test (20-minute whole blood)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clots normally.</b>",
       "k": "key",
       "why": "The poison is gone. Proven in 20 minutes.",
       "sec": "invest"
      },
      {
       "t": "Urine for protein and blood; creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>A trace of protein; creatinine normal.</b>",
       "k": "key",
       "why": "In rare cases the kidneys join in.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP",
       "tier": 2,
       "tat": 20,
       "a": "<b>White cells slightly up; CRP 42.</b>",
       "k": "key",
       "why": "Not specific. The story makes the diagnosis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Fever, wheals and sore joints nine days after antivenom. What is it?",
     "sec": "glance",
     "teach": "Serum sickness: 5–14 days. Immediate allergy: minutes. Poison effect: hours to a few days.",
     "options": [
      {
       "t": "A late reaction of the body against the horse protein",
       "ok": true,
       "why": "The time and the three signs fit.",
       "ref": "Serum sickness chapter, glance and scenarios"
      },
      {
       "t": "The poison is acting again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "His blood clots normally, and the wound is healed."
      },
      {
       "t": "A new infection: antibiotics",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They could bring the next reaction."
      },
      {
       "t": "Rheumatic fever",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The wheals and the serum explain more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Imitator",
     "multi": true,
     "q": "Which signs would make you think of something far more dangerous? Select all.",
     "sec": "ddx",
     "teach": "Sores in mouth/eyes/genitals, blisters, skin that hurts or peels: SJS/TEN. One hot joint: pus. Purple dots + sick: meningococcus.",
     "options": [
      {
       "t": "Sores in his mouth, and red eyes",
       "ok": true,
       "why": "Think of SJS, and refer at once.",
       "ref": "Serum sickness chapter, ddx and scenarios"
      },
      {
       "t": "Painful skin with blisters",
       "ok": true,
       "why": "It may peel off like a burn.",
       "ref": "Serum sickness chapter, ddx"
      },
      {
       "t": "One single joint, hot and unbearable",
       "ok": true,
       "why": "Such a joint could be full of pus.",
       "ref": "Serum sickness chapter, ddx"
      },
      {
       "t": "Itching",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is part of this harmless form."
      },
      {
       "t": "Two sore knees",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Several sore joints belong to this reaction."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "He feels rather ill, but his kidneys are fine. What do you give?",
     "sec": "manage",
     "teach": "Cetirizine 10 mg, ibuprofen 400 mg × 3 (kidneys fine) or paracetamol. Severe: prednisolone 0.5–1 mg/kg = 30–50 mg for 5–7 days. Well in 1–2 weeks.",
     "options": [
      {
       "t": "Cetirizine and ibuprofen, and for severe signs prednisolone 30–50 mg for 5–7 days",
       "ok": true,
       "why": "It passes by itself. You make it bearable.",
       "ref": "Serum sickness chapter, manage"
      },
      {
       "t": "Another ten vials of antivenom",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would feed the reaction."
      },
      {
       "t": "Ceftriaxone for ten days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There is no infection to be treated."
      },
      {
       "t": "Prednisolone for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A week is enough, and a year does harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The record",
     "q": "What must be written in his papers?",
     "sec": "pearls",
     "teach": "Which serum, which day, what happened. Next bite: antivenom is NOT forbidden if his life is at risk: with adrenaline ready (STANDARD).",
     "options": [
      {
       "t": "'Serum sickness after horse antivenom.' If his life is in danger, he may still get it, with adrenaline drawn up",
       "ok": true,
       "why": "The entry warns, and does not take away his rescue.",
       "ref": "Serum sickness chapter, manage and pearls; future use STANDARD"
      },
      {
       "t": "'Never antivenom again'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The next cobra would kill him."
      },
      {
       "t": "Nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next doctor would guess again."
      },
      {
       "t": "'Allergic to snakes'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not name the serum, and helps nobody."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At discharge",
     "q": "What should everyone hear who goes home after antivenom or horse rabies serum?",
     "sec": "glance",
     "teach": "'Within two weeks fever, rash or joint pain may come. It is seldom dangerous. Come back to us, and do not take antibiotics.' Sores or blisters: at once.",
     "options": [
      {
       "t": "'If you get fever, rash or sore joints within two weeks, come back and tell us about the serum'",
       "ok": true,
       "why": "A sentence that spares fear and wrong drugs.",
       "ref": "Serum sickness chapter, Bhutan note"
      },
      {
       "t": "'You are healed, all the best'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He would come back thinking that the poison was rising."
      },
      {
       "t": "'Take these antibiotics in reserve'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They could cause the next rash."
      },
      {
       "t": "'Do not eat eggs'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has nothing to do with it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever, wheals and sore joints 5–14 days after a serum: serum sickness.</b></li><li>Look into mouth and eyes: sores mean danger.</li><li>Antihistamine, ibuprofen, a short steroid if severe.</li><li>Warn at discharge, and write it in the papers.</li></ul>"
  });

  add({
   "id": "coughs-blood-kidneys-stop-23m",
   "chapter": "anti-gbm-disease",
   "chapterTitle": "Anti-GBM disease (Goodpasture disease)",
   "title": "Two organs, one week",
   "teaser": "A 23-year-old smoker coughs a little blood. In five days his creatinine has tripled. The lungs are treated as pneumonia. The biopsy is planned for next Thursday.",
   "specialty": "Nephrology",
   "hue": 6,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Do Not Wait for Thursday",
   "diagnosis": "Antibodies against lung and kidney (anti-GBM disease)",
   "patient": "Man, 23 years, 61 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "88%",
    "RR": "30",
    "BP": "158/96",
    "Pulse": "110"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "What is lost this week in his kidneys never comes back."
   },
   "objectives": [
    {
     "t": "Connect lung and kidney",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start before the proof",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Judge honestly when it is too late for the kidneys",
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
   "intro": "<p>For a week he has been <b>coughing up blood</b>. He passes <b>little, cola-coloured urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Blood, how much, urine, smoking, petrol and solvents, infection before, joints, rash, nose, weight, cocaine, TB contact, tablets, dialysis",
       "a": "<b>Two spoonfuls a day; urine dark for a week; 15 cigarettes a day, works with petrol; a cold two weeks ago; no rash, joints or nose trouble; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Smoke and solvents open the lung to the antibodies.",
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
       "t": "Lungs, skin, nose, joints, legs, pressure, colour",
       "a": "<b>Crackles on both sides; very pale; no rash; no nose crusts; ankles a little swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Paler than two spoonfuls explain: he is bleeding INTO his lungs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine under the microscope",
       "tier": 1,
       "tat": 10,
       "a": "<b>Red cells in casts, misshapen.</b>",
       "k": "key",
       "why": "It proves that the kidney filters are inflamed. It takes ten minutes.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.8 to 5.6 mg/dL in five days; Hb 7.4, last week 11.0; potassium 5.7.</b>",
       "k": "key",
       "why": "Falling Hb: hidden bleeding in the lung.",
       "sec": "invest"
      },
      {
       "t": "Anti-GBM and ANCA, TODAY, before steroid",
       "tier": 1,
       "tat": 60,
       "a": "<b>Anti-GBM strongly positive; ANCA negative.</b>",
       "k": "key",
       "why": "If both are positive, relapses follow.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray; sputum for TB",
       "tier": 1,
       "tat": 30,
       "a": "<b>Shadows on both sides around the middle; TB negative.</b>",
       "k": "key",
       "why": "Three days of antibiotics changed nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One picture",
     "q": "Bleeding lungs and kidneys failing within days. How do you think?",
     "sec": "glance",
     "teach": "Lung + kidney = emergency: anti-GBM, ANCA disease, lupus. Send all three today.",
     "options": [
      {
       "t": "An immune attack on lung and kidney: an emergency",
       "ok": true,
       "why": "Anti-GBM, ANCA disease or lupus. All three need the same first dose.",
       "ref": "Anti-GBM chapter, glance and ddx"
      },
      {
       "t": "Pneumonia with a little kidney trouble",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The casts in the urine say something else."
      },
      {
       "t": "TB, and wait for the culture",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "TB does not triple creatinine in five days."
      },
      {
       "t": "Too little to drink",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then there are no red cell casts."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thursday",
     "q": "The biopsy is next Thursday. When do you begin treatment?",
     "sec": "pearls",
     "teach": "Today. Methylprednisolone 500–1,000 mg IV × 3 (STANDARD). The biopsy comes when pressure and clotting allow.",
     "options": [
      {
       "t": "Today: methylprednisolone IV, while the biopsy is prepared",
       "ok": true,
       "why": "Each day costs him filters for ever.",
       "ref": "Anti-GBM chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "After the biopsy",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then he would need dialysis for life."
      },
      {
       "t": "When dialysis is needed",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Then it is usually too late for the kidneys."
      },
      {
       "t": "Only when both tests are back from abroad",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That takes weeks, and he has days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three parts",
     "multi": true,
     "q": "Anti-GBM is positive. Which parts belong to his treatment? Select all.",
     "sec": "manage",
     "teach": "Plasma exchange daily (about 14 days or until antibodies are gone, STANDARD) + steroid + cyclophosphamide 2–3 months + cotrimoxazole against lung infection. No plasma exchange here: refer today.",
     "options": [
      {
       "t": "Plasma exchange",
       "ok": true,
       "why": "It washes out the antibodies.",
       "ref": "Anti-GBM chapter, glance, manage and Bhutan note"
      },
      {
       "t": "Cyclophosphamide",
       "ok": true,
       "why": "It stops the making of new ones.",
       "ref": "Anti-GBM chapter, manage and drugs"
      },
      {
       "t": "Steroid, and cotrimoxazole as protection",
       "ok": true,
       "why": "One calms the inflammation, the other protects the lungs.",
       "ref": "Anti-GBM chapter, drugs"
      },
      {
       "t": "Ibuprofen for the chest pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would destroy the rest of his kidneys."
      },
      {
       "t": "Heparin in full dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His lungs are bleeding, and heparin feeds that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too late?",
     "q": "A man of 60 needs dialysis; in the biopsy ALL filters are destroyed; his lungs do NOT bleed. Same treatment?",
     "sec": "scenarios",
     "teach": "No bleeding + dialysis + 100% crescents: kidneys do not come back, treatment only brings danger. But lung bleeding: ALWAYS treat.",
     "options": [
      {
       "t": "Rather not: his kidneys will not return, and the drugs could kill him. If his lungs bled, then yes",
       "ok": true,
       "why": "Honest judgement is part of good care.",
       "ref": "Anti-GBM chapter, glance and scenarios"
      },
      {
       "t": "Yes, always, whatever the cost",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He would carry the risk, without the gain."
      },
      {
       "t": "No, and the young man with bleeding lungs not either",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Bleeding lungs would kill him within days."
      },
      {
       "t": "Double the dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Dead filters do not wake up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "q": "He recovers with half of his kidney function. What is the most important thing that he himself can do?",
     "sec": "populations",
     "teach": "Never smoke again, avoid petrol and solvents. Pressure, urine, creatinine for life. Relapse seldom, unless ANCA too. Transplant only when antibodies have been gone for 6 months (STANDARD).",
     "options": [
      {
       "t": "Never smoke again, avoid solvents, and come for checks",
       "ok": true,
       "why": "Smoke brought the bleeding into his lungs.",
       "ref": "Anti-GBM chapter, populations; follow-up STANDARD"
      },
      {
       "t": "Smoke only light cigarettes",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For his lungs there is no light one."
      },
      {
       "t": "Drink six litres a day",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not repair filters."
      },
      {
       "t": "Nothing: he is healed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Half his kidneys need care for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Coughs blood + kidneys fail within days = emergency today.</b></li><li>Urine under the microscope, anti-GBM, ANCA.</li><li>Do not wait for the biopsy: steroid, plasma exchange, cyclophosphamide.</li><li>Bleeding lungs are always treated. Never smoke again.</li></ul>"
  });

  add({
   "id": "drank-at-every-stop-29f",
   "chapter": "exercise-associated-hyponatraemia",
   "chapterTitle": "Exercise-associated hyponatraemia (EAH)",
   "title": "She drank at every stop",
   "teaser": "On day two of a high trek a 29-year-old visitor is confused and vomits. 'Dehydrated,' says the guide, who has been pushing bottles on her. The helper hangs up a litre of saline.",
   "specialty": "Emergency / Mountain medicine",
   "hue": 188,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Much Water",
   "diagnosis": "Low sodium from drinking too much on a trek",
   "patient": "Woman, 29 years, 52 kg",
   "setting": "BHU at 3,400 m",
   "vitals": {
    "Pulse": "88",
    "BP": "132/80",
    "SpO2": "89%",
    "Glucose": "94 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her brain is swelling. A litre of the wrong fluid could push it over the edge."
   },
   "objectives": [
    {
     "t": "Question 'dehydrated'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give little, but strong salt",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of the height as well",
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
   "intro": "<p>She walked for nine hours and <b>drank eight litres of water</b>. Now she has a <b>severe headache, vomits and is confused</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How much she drank and passed, food and salt, weight, rings and shoes tight, painkillers, height gained, headache since when, fever, head injury, tablets",
       "a": "<b>8 L water, hardly any food; passed little urine; rings are tight; two ibuprofen; from 2,600 to 3,400 m in two days; headache since the afternoon; no fall.</b>",
       "k": "key",
       "min": 1,
       "why": "Tight rings after nine hours of sweat: she has too MUCH water. Ibuprofen holds it back.",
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
       "t": "Mouth, skin, temperature, pupils, walking a straight line, lungs, neck veins, awareness",
       "a": "<b>Mouth moist; hands puffy; 36.9 °C; pupils equal; sways; lungs clear; does not know the day.</b>",
       "k": "key",
       "min": 1,
       "why": "Moist mouth and puffy hands do not fit with thirst. 36.9 °C: no heatstroke.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, on the spot",
       "tier": 1,
       "tat": 2,
       "a": "<b>119 mmol/L.</b>",
       "k": "key",
       "why": "One number changes the whole treatment.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>94 mg/dL.</b>",
       "k": "key",
       "why": "In every confused person.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dehydrated?",
     "q": "What speaks against 'dehydrated'?",
     "sec": "ddx",
     "teach": "Drank a lot, puffy, moist mouth, weight UP. Look-alikes: heatstroke (over 40 °C), low sugar, brain swelling from height, head injury.",
     "options": [
      {
       "t": "She drank eight litres, her mouth is moist and her rings are tight",
       "ok": true,
       "why": "She has too much water, not too little.",
       "ref": "Exercise hyponatraemia chapter, glance, ddx and pearls"
      },
      {
       "t": "Nothing: every trekker is dehydrated",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This belief kills healthy young people."
      },
      {
       "t": "Her age",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It says nothing about it."
      },
      {
       "t": "She walked for nine hours",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It fits with both, too little and too much water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drip",
     "q": "A litre of 0.9% saline is hanging. Do you open it?",
     "sec": "pearls",
     "teach": "No: her kidneys keep the water and pass the salt. Sodium can fall further. No water by mouth either.",
     "options": [
      {
       "t": "No. She must not get normal saline or water now",
       "ok": true,
       "why": "It can lower sodium further, and swell her brain.",
       "ref": "Exercise hyponatraemia chapter, glance and pearls"
      },
      {
       "t": "Yes, quickly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She could get fits, and die."
      },
      {
       "t": "Yes, but with glucose 5%",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That is pure water for the brain."
      },
      {
       "t": "Yes, two litres",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is twice as harmful as one litre."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The right salt",
     "q": "Sodium 119, confused. What do you give?",
     "sec": "glance",
     "teach": "3% saline 100 mL IV over 10 min, up to 3 times. Only 23.4%/10%? 10%: 30 mL (= 3 g salt, STANDARD). Goal: awake, +4–6 mmol/L.",
     "options": [
      {
       "t": "100 mL of 3% saline over about ten minutes, and repeat up to twice if she does not improve",
       "ok": true,
       "why": "Little volume with much salt draws the water out of the brain.",
       "ref": "Exercise hyponatraemia chapter, glance and drugs"
      },
      {
       "t": "One litre of 3% saline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could destroy nerve sheaths, and overload her."
      },
      {
       "t": "A pinch of salt under the tongue",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is too little for a confused person."
      },
      {
       "t": "Furosemide only",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It works too slowly, and is not the first step."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The height",
     "q": "She is clear after two doses. She climbed 800 m in two days, and has 89%. What else?",
     "sec": "populations",
     "teach": "Brain swelling from height (HACE) may be there too: descend, oxygen, dexamethasone 8 mg, then 4 mg every 6 h (STANDARD). Do not argue about which: treat both.",
     "options": [
      {
       "t": "Go down with her, give oxygen, and dexamethasone if there is any doubt",
       "ok": true,
       "why": "Both swell the brain, and may come together.",
       "ref": "Exercise hyponatraemia chapter, populations; dose STANDARD"
      },
      {
       "t": "Climb on tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At greater height she could die."
      },
      {
       "t": "Leave her alone to sleep",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nobody would notice a relapse."
      },
      {
       "t": "Acetazolamide and climb on",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It does not make a sick person fit for climbing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The guide",
     "multi": true,
     "q": "What do you teach the guide, so that it does not happen again? Select all.",
     "sec": "glance",
     "teach": "Drink when THIRSTY. Salty food. Weight or tight rings: warning. No ibuprofen on the way. Confused: sodium and glucose before a drip; 3% saline in the kit.",
     "options": [
      {
       "t": "'Drink when thirsty, not by the clock'",
       "ok": true,
       "why": "Thirst is an exact guide.",
       "ref": "Exercise hyponatraemia chapter, glance and Bhutan note"
      },
      {
       "t": "'Eat salty food on the way, and avoid ibuprofen'",
       "ok": true,
       "why": "Soup and salted snacks help. Ibuprofen holds water back.",
       "ref": "Exercise hyponatraemia chapter; STANDARD"
      },
      {
       "t": "'Someone who gets heavier or puffier on the trek has drunk too much'",
       "ok": true,
       "why": "It is the earliest sign of too much water.",
       "ref": "Exercise hyponatraemia chapter, glance"
      },
      {
       "t": "'A litre an hour, for everyone'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is exactly how it happened."
      },
      {
       "t": "'Drink nothing until evening'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then real dehydration comes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Confused after long effort: did she drink a lot? Then too MUCH water.</b></li><li>Measure sodium before any drip.</li><li>3% saline 100 mL, up to three times. Never normal saline or water.</li><li>On a mountain: go down as well. Teach: drink when thirsty.</li></ul>"
  });

  add({
   "id": "only-lying-flat-helps-41f",
   "chapter": "spontaneous-intracranial-hypotension",
   "chapterTitle": "Spontaneous intracranial hypotension (spinal CSF leak)",
   "title": "Only flat on the floor",
   "teaser": "For three weeks a 41-year-old teacher has been teaching lying on a mat. Standing up brings unbearable headache. CT shows fluid on both sides of her brain. The surgeon plans to drill.",
   "specialty": "Neurology",
   "hue": 226,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop the Leak",
   "diagnosis": "Leak of spinal fluid with too little pressure in the head",
   "patient": "Woman, 41 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/74",
    "Pulse": "76",
    "Temp": "36.6 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The fluid on the brain is a result. Whoever drills treats the wrong end."
   },
   "objectives": [
    {
     "t": "Ask about position",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not puncture, do not drill",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the leak early",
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
   "intro": "<p><b>Within minutes of standing up</b> her head and neck ache. <b>Lying flat</b>, it is gone after ten minutes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Lying and standing, start, needle in the back, fall, cough, stretching, ears, sight, fever, pregnancy, blood thinner, joints, awake?",
       "a": "<b>Began after lifting a sack; no needle in the back, no fall; ears feel blocked, humming; no fever; no blood thinner; very flexible joints; clear in mind.</b>",
       "k": "key",
       "min": 1,
       "why": "No blow and no blood thinner. So why fluid on both sides of the brain?",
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
       "t": "Lying and after ten minutes standing; eyes, back of the eye, neck, nerves, awareness, joints",
       "a": "<b>Standing: 8 of 10; lying: 1 of 10; pupils normal; back of the eye normal; neck a bit stiff; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A swollen optic disc would mean the opposite: too MUCH pressure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the brain with contrast",
       "tier": 1,
       "tat": 45,
       "a": "<b>Skin of the brain lights up all around; the brain sags; thin fluid on both sides; veins full.</b>",
       "k": "key",
       "why": "Four signs of too little pressure. (Normal does not exclude it.)",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 2,
       "tat": 45,
       "a": "<b>Fluid outside the sac at T8.</b>",
       "k": "key",
       "why": "It shows the place where the fluid leaks out.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It would make another hole.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Which question makes the diagnosis?",
     "sec": "glance",
     "teach": "Worse within minutes of standing, better lying: too little pressure. Worse lying/in the morning, vomiting: too much pressure.",
     "options": [
      {
       "t": "'What happens when you lie down?'",
       "ok": true,
       "why": "It is the key to every headache of this kind.",
       "ref": "Intracranial hypotension chapter, glance and pearls"
      },
      {
       "t": "'Do you have worries?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Worries do not depend on lying or standing."
      },
      {
       "t": "'Do you wear glasses?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They do not explain a sagging brain."
      },
      {
       "t": "'Do others in the family have migraine?'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Migraine does not go within ten minutes of lying down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drill",
     "q": "There is fluid on both sides. The surgeon wants to drill holes. What do you say?",
     "sec": "pearls",
     "teach": "The brain sags, and fluid fills the gap. Drilling: it returns and sags more. First close the leak. Only with coma/falling awareness: surgeon at once, together.",
     "options": [
      {
       "t": "'Please wait: she is awake, and the cause is a leak in the spine. Let us close it first'",
       "ok": true,
       "why": "Without the leak the fluid goes by itself.",
       "ref": "Intracranial hypotension chapter, Bhutan note, scenarios and pearls"
      },
      {
       "t": "'Yes, today'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The fluid would come back, and the brain sag further."
      },
      {
       "t": "'Yes, and a needle in the back as well'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be two mistakes at the same time."
      },
      {
       "t": "'No, she only needs rest for a year'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It can be treated within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof by needle?",
     "q": "A colleague wants to measure the pressure with a needle in the back. Is it needed?",
     "sec": "invest",
     "teach": "No: another hole, and the pressure is often normal. MRI with contrast first.",
     "options": [
      {
       "t": "No: it can worsen the leak, and the MRI has already shown it",
       "ok": true,
       "why": "A test must not feed the disease.",
       "ref": "Intracranial hypotension chapter, invest and pearls"
      },
      {
       "t": "Yes, it is always needed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The pressure is even normal in many."
      },
      {
       "t": "Yes, and drain some fluid",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She has too little of it."
      },
      {
       "t": "Yes, three times",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would make three more holes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The patch",
     "multi": true,
     "q": "What do you order for the leak now? Select all.",
     "sec": "manage",
     "teach": "Early: 20 mL or more of her own blood into the epidural space (clean, by an anaesthetist). Then lie flat for some hours, no lifting for 4–6 weeks (STANDARD). Meanwhile: flat, drinks, coffee, paracetamol.",
     "options": [
      {
       "t": "A blood patch: about 20 mL or more of her own blood beside the sac, done by an anaesthetist",
       "ok": true,
       "why": "It seals the leak, and often helps within hours.",
       "ref": "Intracranial hypotension chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Strong opioids for months",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They hide it, and make her dependent."
      },
      {
       "t": "Steroid for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Steroid does not close a hole."
      },
      {
       "t": "Until then: lie flat, drink, coffee, and paracetamol",
       "ok": true,
       "why": "It eases the days before the patch, but does not replace it.",
       "ref": "Intracranial hypotension chapter, manage and drugs"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The day after",
     "q": "The day after the patch she is well standing, but now has a headache LYING DOWN, with vomiting. What is it?",
     "sec": "scenarios",
     "teach": "Too much pressure now (rebound): sit up, acetazolamide, look at the eyes. It passes within days or weeks. Fever or weak legs: infection/bleeding in the spine: MRI today.",
     "options": [
      {
       "t": "Now the pressure is too high for a while: raise the head, and give acetazolamide",
       "ok": true,
       "why": "The reversed sign shows the reversed pressure.",
       "ref": "Intracranial hypotension chapter, manage and scenarios"
      },
      {
       "t": "The leak is back: a second patch at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would raise the pressure further."
      },
      {
       "t": "Lie flat for a week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Lying flat raises the pressure further."
      },
      {
       "t": "It is imagination",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Position tells the truth."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache only when upright: too little pressure in the head.</b></li><li>MRI with contrast. No lumbar puncture.</li><li>Fluid on both sides without a blow: think of a leak before drilling.</li><li>Early blood patch. Afterwards worse lying: too much pressure.</li></ul>"
  });

  add({
   "id": "pressure-gone-after-the-antibiotic-37f",
   "chapter": "perioperative-anaphylaxis",
   "chapterTitle": "Perioperative anaphylaxis",
   "title": "No rash under the sheets",
   "teaser": "Three minutes after going to sleep for a gallbladder operation, a 37-year-old woman has a pressure of 48. 'Too much anaesthetic,' says someone. Nobody sees a rash.",
   "specialty": "Anaesthesia",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat the Pressure",
   "diagnosis": "Severe allergic reaction under anaesthesia",
   "patient": "Woman, 37 years, 56 kg",
   "setting": "Regional hospital operating theatre",
   "vitals": {
    "BP": "48/20",
    "Pulse": "138",
    "SpO2": "90%",
    "ETCO₂": "16 mmHg"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under anaesthesia nobody can say 'I feel unwell'. The monitor speaks for her."
   },
   "objectives": [
    {
     "t": "Think of it without a rash",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use adrenaline in the right dose, through the vein",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make sure that it never happens again",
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
   "intro": "<p>She got <b>an antibiotic, a sleeping drug and a muscle relaxant</b>. Then <b>her pressure fell away</b>, and the lungs became stiff.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Every drug with its exact time, skin wash, gloves, dye, earlier anaesthetics, allergies, asthma, beta-blocker, blood loss",
       "a": "<b>10:02 cefazolin; 10:04 propofol, fentanyl; 10:05 atracurium; 10:07 chlorhexidine on the skin; 10:08 pressure 48. Not cut yet. No known allergy, no beta-blocker.</b>",
       "k": "key",
       "min": 1,
       "why": "The most common triggers: antibiotic, muscle relaxant, chlorhexidine.",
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
       "t": "Tube position, both lungs, airway pressure, neck, skin UNDER the sheets, eyelids, pulse",
       "a": "<b>Tube right; both sides wheeze; pressure 42; under the sheets slightly red; eyelids begin to swell.</b>",
       "k": "key",
       "min": 1,
       "why": "Lift the sheets. But never wait for a rash.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ETCO₂ and ECG",
       "tier": 1,
       "tat": 1,
       "a": "<b>16 mmHg; fast, regular.</b>",
       "k": "key",
       "why": "Low CO₂ with a correct tube: hardly any blood is flowing.",
       "sec": "invest"
      },
      {
       "t": "Tryptase: now to 1 h, 2–4 h and after 24 h",
       "tier": 2,
       "tat": 5,
       "a": "<b>Taken; later 48, 31 and 4 µg/L.</b>",
       "k": "key",
       "why": "High and then normal proves it. The third value is part of it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "BP 48 two minutes after drugs, no blood loss, no rash. What do you treat?",
     "sec": "glance",
     "teach": "Think: anaphylaxis. Look quickly: bleeding, high spinal, collapsed lung, clot, heart. In doubt treat as anaphylaxis.",
     "options": [
      {
       "t": "Anaphylaxis, until something else is proved",
       "ok": true,
       "why": "In many the pressure is the first and only sign.",
       "ref": "Perioperative anaphylaxis chapter, glance, scenarios and pearls"
      },
      {
       "t": "Too much sleeping drug: wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Stiff lungs and CO₂ of 16 say something else."
      },
      {
       "t": "It cannot be, without a rash",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without blood flow the skin cannot turn red."
      },
      {
       "t": "A monitor fault",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Pulse, CO₂ and lungs all fit together."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Adrenaline",
     "q": "She has a drip and a monitor. How much adrenaline into the VEIN?",
     "sec": "glance",
     "teach": "50 µg = 0.5 mL of 1:10,000 (0.1 mg/mL). Repeat every 1–2 min; after three: drip. No experience/no monitor: 0.5 mg into the thigh muscle.",
     "options": [
      {
       "t": "50 micrograms (0.5 mL of 1:10,000), repeated, and then as a drip",
       "ok": true,
       "why": "Small steps through the vein, watched on the monitor.",
       "ref": "Perioperative anaphylaxis chapter, glance; dilution STANDARD"
      },
      {
       "t": "1 mg at once into the vein",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is the dose for a heart that has stopped: 20 times too much."
      },
      {
       "t": "5 micrograms",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is ten times too little."
      },
      {
       "t": "Antihistamine and hydrocortisone first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "They do not raise her pressure in time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the same time",
     "multi": true,
     "q": "What happens at the same time? Select all.",
     "sec": "manage",
     "teach": "Shout, stop all suspected drugs, 100% oxygen, legs up, 20 mL/kg = about 1,100 mL fast, repeat. Pressure under 50: chest compressions (NAP6). Do not operate.",
     "options": [
      {
       "t": "Stop suspected drugs, call for help, and give 100% oxygen",
       "ok": true,
       "why": "The trigger must not go on running in.",
       "ref": "Perioperative anaphylaxis chapter, glance"
      },
      {
       "t": "About 1 litre of fluid, fast, with raised legs",
       "ok": true,
       "why": "20 × 56 = 1,120 mL. The vessels are wide and leaky.",
       "ref": "Perioperative anaphylaxis chapter, glance"
      },
      {
       "t": "Chest compressions if the pressure stays under 50",
       "ok": true,
       "why": "It is too low for heart and brain.",
       "ref": "Perioperative anaphylaxis chapter; STANDARD (NAP6)"
      },
      {
       "t": "Begin the operation quickly",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The gallbladder can wait. She cannot."
      },
      {
       "t": "Give more muscle relaxant",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It may be the trigger itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not enough",
     "q": "In another patient, who takes a beta-blocker, six doses of adrenaline have no effect. What helps?",
     "sec": "scenarios",
     "teach": "Glucagon 1–2 mg IV slowly (STANDARD), then vasopressin, noradrenaline, more fluid. Look for chlorhexidine still on the skin or on a catheter.",
     "options": [
      {
       "t": "Glucagon, as it works around the beta-blocker",
       "ok": true,
       "why": "The blocked door is bypassed.",
       "ref": "Perioperative anaphylaxis chapter, scenarios and drugs; dose STANDARD"
      },
      {
       "t": "A beta-blocker",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would finish his heart."
      },
      {
       "t": "Stop trying",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Such patients often survive long resuscitation."
      },
      {
       "t": "Diazepam",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It lowers pressure further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "q": "She survives. What protects her in future?",
     "sec": "pearls",
     "teach": "Letter with ALL drugs and times + tryptase values, warning card, clear label in the file, tests abroad after 4–6 weeks. Until then: avoid all suspects, tell every doctor.",
     "options": [
      {
       "t": "A letter with every drug and its time, a warning card, and allergy tests before the next planned operation",
       "ok": true,
       "why": "Without a name for the trigger every anaesthetic is a gamble.",
       "ref": "Perioperative anaphylaxis chapter, Bhutan note and pearls; timing STANDARD"
      },
      {
       "t": "'She is allergic to anaesthesia'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It names nothing, and helps nobody."
      },
      {
       "t": "Repeat the operation tomorrow with the same drugs",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The same drug could kill her tomorrow."
      },
      {
       "t": "Nothing, as it is over",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Next time the reaction may be faster."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pressure falls away under anaesthesia: anaphylaxis, even without a rash.</b></li><li>Adrenaline 50 micrograms IV, repeated, and fluid 20 mL/kg.</li><li>Beta-blocker: glucagon.</li><li>Tryptase three times, letter, card, allergy test.</li></ul>"
  });
})();
