/* Clinical Quest cases, set 455 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: joints, bones and food.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "thiamine-monks-shoshin-polished-rice-furosemide",
   "chapter": "thiamine-adult",
   "chapterTitle": "Thiamine Deficiency: Beriberi & Wernicke",
   "title": "Swollen legs in the monastery",
   "teaser": "Fourteen young monks in a monastery in Bumthang have swollen, numb legs. One, aged 16, is now cold and gasping, with a pressure of 70/40. His kidneys and heart 'have failed', and furosemide and dopamine have not helped. They eat white rice three times a day.",
   "specialty": "Medicine / Public health",
   "hue": 45,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The White Rice Winter",
   "diagnosis": "Shoshin beriberi (acute thiamine deficiency) in an outbreak",
   "patient": "Boy, 16 (44 kg)",
   "setting": "District hospital",
   "vitals": {
    "BP": "70/40",
    "Pulse": "136",
    "Lactate": "13.4",
    "RR": "38"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart has no fuel, though it is full of blood."
   },
   "objectives": [
    {
     "t": "Recognise the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the vitamin first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the whole monastery",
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
   "intro": "<p><b>Swollen numb legs</b> in 14 monks, <b>white rice</b> only, and one in shock.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Food for 3 months, how rice is washed, walking, cramps, fever, urine, diarrhoea, others, alcohol",
       "a": "<b>White rice and thin tea; rice is washed three times; cannot climb stairs for 3 weeks; no fever; 13 others with numb legs; no alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "Many people with the same food and signs means a missing nutrient or a poison; washing removes the vitamin.",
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
       "t": "Neck veins, hands and feet, liver, squat test, reflexes, calves, voice, eye movements",
       "a": "<b>Neck veins full, liver 4 cm, legs swollen, hands cold and blue; cannot rise from squatting; ankle reflexes absent; calves tender; eye movements full.</b>",
       "k": "key",
       "min": 1,
       "why": "Heart failure with nerve damage in the young is wet beriberi; full eye movements exclude Wernicke.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate and gas",
       "tier": 1,
       "tat": 8,
       "a": "<b>Lactate 13.4; pH 7.02.</b>",
       "k": "key",
       "why": "Without thiamine cells make only lactate; so high a value without infection is the clue.",
       "sec": "invest"
      },
      {
       "t": "Bedside echo, ECG, urine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Right heart large, pumping fast; no fluid around the heart; urine without protein.</b>",
       "k": "key",
       "why": "No protein excludes kidney disease as the cause of swelling.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Wet beriberi: adolescents on polished rice: swelling, breathlessness, neuropathy. Shoshin: sudden collapse with lactic acidosis.",
     "options": [
      {
       "t": "Shoshin beriberi: severe thiamine deficiency",
       "ok": true,
       "why": "Food, nerves, heart and lactate fit together.",
       "ref": "Thiamine chapter, forms"
      },
      {
       "t": "Septic shock",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no fever or infection."
      },
      {
       "t": "Rheumatic heart failure in all 14",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not strike 14 at once."
      },
      {
       "t": "Nephritis outbreak",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The urine has no protein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you give in the next minute?",
     "sec": "manage",
     "teach": "Thiamine IV at once: 100–500 mg by form: shoshin: 200–500 mg IV slowly, repeat 8-hourly. Response within hours is diagnostic. Take blood first only if immediate.",
     "options": [
      {
       "t": "Thiamine 500 mg IV slowly now, repeated every 8 hours",
       "ok": true,
       "why": "It can restore his pressure within hours.",
       "ref": "Thiamine chapter, drugs and manage; repeat interval STANDARD"
      },
      {
       "t": "Dextrose 50% first",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Sugar without thiamine makes the lactate worse."
      },
      {
       "t": "More furosemide",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "His pressure is 70, and it wastes more thiamine."
      },
      {
       "t": "Wait for a blood thiamine level",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The result takes weeks to come back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six hours later",
     "q": "BP is 108/64 and lactate 3. What does this mean?",
     "sec": "invest",
     "teach": "Response confirms. Continue 100 mg daily, then oral; watch K, phosphate, magnesium (cofactor) with refeeding.",
     "options": [
      {
       "t": "It proves the diagnosis; continue thiamine, and check magnesium, potassium and phosphate",
       "ok": true,
       "why": "Magnesium is needed for thiamine to work.",
       "ref": "Thiamine chapter, tests; electrolytes STANDARD"
      },
      {
       "t": "The dopamine worked at last",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It had failed for hours before."
      },
      {
       "t": "Stop thiamine, as he is well",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "His stores are still empty."
      },
      {
       "t": "Send him back to the same food",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would return in weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other 13",
     "multi": true,
     "q": "What do you do for the monastery? Select all.",
     "sec": "manage",
     "teach": "Treat all at risk: oral thiamine; those with heart signs 100 mg IV/IM; report to DHO; food: red/parboiled rice, pulses, eggs, meat, less washing; follow up.",
     "options": [
      {
       "t": "Oral thiamine for everyone, injection for those with breathlessness",
       "ok": true,
       "why": "The others are weeks behind him.",
       "ref": "Thiamine chapter, typical patient and outbreak"
      },
      {
       "t": "Red or parboiled rice, pulses, eggs and vegetables; wash rice once",
       "ok": true,
       "why": "The vitamin is in the outer layer that is polished away.",
       "ref": "Thiamine chapter, outbreak"
      },
      {
       "t": "Report to the district health office",
       "ok": true,
       "why": "Other schools may have the same store of rice.",
       "ref": "Thiamine chapter, typical patient"
      },
      {
       "t": "Close the monastery as infectious",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It does not spread from person to person."
      },
      {
       "t": "Ibuprofen for the leg pain",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It treats the pain, and misses the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Baby",
     "scene": "<p>Next: a <b>3-month-old</b> breastfed baby has lost his voice, vomits, and is in sudden heart failure. His mother eats only white rice and salt since birth.</p>",
     "q": "What do you do?",
     "sec": "presentation",
     "teach": "Infantile beriberi (2–6 months): silent cry, heart failure. Thiamine IV/IM at once (25–50 mg slow IV; STANDARD); treat the mother; keep breastfeeding.",
     "options": [
      {
       "t": "Thiamine injection for the baby now, thiamine for the mother, continue breastfeeding",
       "ok": true,
       "why": "Recovery within hours is dramatic.",
       "ref": "Thiamine chapter, infantile form and manage"
      },
      {
       "t": "Stop breastfeeding for ever",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Her milk is good once she is treated."
      },
      {
       "t": "Antibiotics only",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The silent cry and diet give the answer."
      },
      {
       "t": "Heart surgery referral first",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He could die on the road, and one injection may cure him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swollen + numb legs in a group eating white rice = beriberi.</b></li><li>Shock with very high lactate and no infection: thiamine, before sugar.</li><li>Response within hours is the test.</li><li>One case means a kitchen to change.</li></ul>"
  });

  add({
   "id": "cauda-equina-33m-porter-diclofenac-retention",
   "chapter": "lbp-adult",
   "chapterTitle": "Low Back Pain & Sciatica — Adults",
   "title": "Another injection for the back",
   "teaser": "A 33-year-old porter from Gasa has had back pain for years. Three days ago, lifting a load, pain shot down both legs. He is given his fourth diclofenac injection. Shyly he says that he 'cannot feel the saddle', and has not passed urine since last night.",
   "specialty": "Orthopaedics / Emergency",
   "hue": 215,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask the Shy Question",
   "diagnosis": "Cauda equina syndrome from a disc prolapse",
   "patient": "Man, 33 (60 kg)",
   "setting": "District hospital",
   "vitals": {
    "Bladder": "820 mL",
    "Temp": "36.8 °C",
    "Pulse": "88",
    "BP": "128/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each hour of pressure makes the loss of bladder control permanent."
   },
   "objectives": [
    {
     "t": "Ask and examine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Move fast",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat simple back pain well",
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
   "intro": "<p>Pain in <b>both legs</b>, <b>numb saddle</b> and <b>no urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Both legs, saddle feeling, urine, bowels, sexual function, fever, weight, TB, cancer, injections",
       "a": "<b>Both legs burn; toilet paper feels like nothing; last urine 14 hours ago without feeling the need; no erection for 2 days; no fever or weight loss.</b>",
       "k": "key",
       "min": 1,
       "why": "These questions are embarrassing, but they decide his life; no fever or weight loss argues against TB and cancer.",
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
       "t": "Power, ankle reflexes, pinprick around the anus, anal tone, straight leg raise, bladder, spine",
       "a": "<b>Both ankles weak; ankle reflexes absent; no pinprick feeling in the saddle; weak anal squeeze; bladder up to the navel.</b>",
       "k": "key",
       "min": 1,
       "why": "Both-sided signs with a lost saddle and full bladder are cauda equina until MRI says otherwise.",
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
       "tat": 3,
       "a": "<b>820 mL without any wish to pass urine.</b>",
       "k": "key",
       "why": "A full bladder without pain is nerve failure.",
       "sec": "invest"
      },
      {
       "t": "MRI of the lower spine, today",
       "tier": 1,
       "tat": 60,
       "a": "<b>Large L4–5 disc filling the canal and crushing the nerves.</b>",
       "k": "key",
       "why": "It is the test that decides surgery, and must not wait for morning.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is happening?",
     "sec": "presentation",
     "teach": "Cauda equina: saddle numbness, new retention/incontinence, bowel dysfunction, bilateral sciatica: emergency.",
     "options": [
      {
       "t": "A disc is crushing the nerves to the bladder and legs",
       "ok": true,
       "why": "All four danger signs are there.",
       "ref": "Back pain chapter, cauda equina"
      },
      {
       "t": "Muscle strain",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A strain does not paralyse the bladder."
      },
      {
       "t": "Side effect of diclofenac",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not numb the saddle."
      },
      {
       "t": "Prostate disease",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He is 33, with weak ankles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Transfer",
     "q": "It is 5 pm. The MRI and surgeon are 5 hours away. When does he go?",
     "sec": "manage",
     "teach": "Now: MRI same day and decompression as early as possible (within 24–48 h of onset of bladder signs; earlier is better, STANDARD). Phone the surgeon.",
     "options": [
      {
       "t": "Tonight, with a call to the surgeon and a catheter in place",
       "ok": true,
       "why": "Hours decide if he will ever control his bladder.",
       "ref": "Back pain chapter, cauda equina; timing STANDARD"
      },
      {
       "t": "Tomorrow, by the morning bus",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Twelve hours of pressure can make it permanent."
      },
      {
       "t": "In 6 weeks if not better",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "That rule is for simple sciatica."
      },
      {
       "t": "After a course of physiotherapy",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Exercise cannot remove a disc from the canal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before",
     "multi": true,
     "q": "What do you do before he leaves? Select all.",
     "sec": "manage",
     "teach": "Catheter (record volume and sensation), pain relief (paracetamol + small opioid), nil by mouth, written neuro findings, lie comfortable. No more NSAID IM into... no manipulation.",
     "options": [
      {
       "t": "Catheter, and write down the volume and feeling",
       "ok": true,
       "why": "A stretched bladder is damaged further.",
       "ref": "STANDARD (not in chapter): cauda equina care"
      },
      {
       "t": "Write exact power, feeling and anal tone with the time",
       "ok": true,
       "why": "It tells the surgeon how fast it is changing.",
       "ref": "STANDARD (not in chapter): neurological record"
      },
      {
       "t": "Spinal manipulation by a healer",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can push the disc further."
      },
      {
       "t": "Tight traction for 3 days",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It delays the only treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Consent",
     "q": "He asks, 'Will I be normal after surgery?' What do you say?",
     "sec": "complications",
     "teach": "Honest: pain usually improves; bladder, bowel and sexual function may recover slowly (1–2 years) or not; better when done early. Offer continence and sexual health help.",
     "options": [
      {
       "t": "Pain usually improves; bladder and sexual function may take months to recover, or stay partly weak; we will help",
       "ok": true,
       "why": "Honest words now prevent anger and despair later.",
       "ref": "STANDARD (not in chapter): outcome of cauda equina"
      },
      {
       "t": "Yes, by next week",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It is a promise that nobody can keep."
      },
      {
       "t": "No, never",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Many people regain much of it."
      },
      {
       "t": "Avoid the question",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He has a right to know before he signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple back",
     "scene": "<p>Next: a <b>40-year-old</b> farmer has had low back pain for 5 days after digging. Power, feeling and bladder are normal, and there is no fever.</p>",
     "q": "What does he need?",
     "sec": "manage",
     "teach": "No red flag: explain, stay active, ibuprofen 400 mg TDS ≤ 1–2 weeks, no X-ray, no bed rest. Warn of cauda equina signs.",
     "options": [
      {
       "t": "Explanation, keep moving, ibuprofen 400 mg three times daily for a week, and the list of danger signs",
       "ok": true,
       "why": "Most are better within 6 weeks.",
       "ref": "Back pain chapter, manage"
      },
      {
       "t": "X-ray and bed rest for 3 weeks",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Rest weakens the back, and the X-ray adds nothing."
      },
      {
       "t": "Tramadol for 3 months",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It brings dependence without cure."
      },
      {
       "t": "Steroid injection weekly",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It has no place in simple back pain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Back pain with both legs: ask about saddle, urine, bowel and sex.</b></li><li>Numb saddle or no urine: MRI and surgeon tonight.</li><li>Catheter and exact notes before transfer.</li><li>No red flags: keep moving, no X-ray.</li></ul>"
  });

  add({
   "id": "ra-methotrexate-daily-mouth-ulcers-wbc-900-trimethoprim",
   "chapter": "ra-adult",
   "chapterTitle": "Rheumatoid Arthritis — Adults",
   "title": "One tablet every day",
   "teaser": "A 58-year-old woman from Mongar with rheumatoid arthritis has a mouth full of ulcers and fever. The label on her box says 'methotrexate, take as told'. She has taken 15 mg every day for nine days. Last week she got co-trimoxazole for a bladder infection.",
   "specialty": "Rheumatology / Emergency",
   "hue": 275,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Once a Week",
   "diagnosis": "Methotrexate poisoning with bone marrow failure",
   "patient": "Woman, 58 (48 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "BP": "92/54",
    "WBC": "0.9",
    "Creatinine": "2.3"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With no white cells she can die of infection tonight."
   },
   "objectives": [
    {
     "t": "Recognise the poisoning",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the antidote and antibiotics",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next error",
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
   "intro": "<p><b>Daily methotrexate</b>, mouth ulcers, fever and <b>WBC 900</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact tablets each day, folic acid, other drugs, bleeding, breath, urine, diarrhoea, kidney disease",
       "a": "<b>Six 2.5 mg tablets every day for 9 days (135 mg in all, instead of 30 mg at most); no folic acid; co-trimoxazole and ibuprofen; diarrhoea; little urine.</b>",
       "k": "key",
       "min": 1,
       "why": "Co-trimoxazole blocks folate too, and ibuprofen with poor kidneys keeps methotrexate in the body: three hits at once.",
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
       "t": "Mouth, skin, breath, chest, joints, bleeding, hydration",
       "a": "<b>Raw mouth; dots on the legs; chest clear; joints quiet; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Dots mean low platelets; quiet joints show that this is not an arthritis flare; a clear chest argues against methotrexate lung.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC, creatinine, liver tests, cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>WBC 0.9, neutrophils 0.2; platelets 19,000; Hb 7.6; creatinine 2.3; ALT 160.</b>",
       "k": "key",
       "why": "All three cell lines have failed, and poor kidneys keep the drug in.",
       "sec": "invest"
      },
      {
       "t": "Methotrexate level if possible",
       "tier": 3,
       "tat": 60,
       "a": "<b>Sent abroad.</b>",
       "k": "key",
       "why": "It never delays the antidote; low levels do not exclude poisoning.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What has happened?",
     "sec": "populations",
     "teach": "Methotrexate daily = fatal toxicity. Mouth ulcers + falling white cells: stop, FBC, folinic acid.",
     "options": [
      {
       "t": "Methotrexate poisoning from daily use, made worse by co-trimoxazole and her kidneys",
       "ok": true,
       "why": "Ulcers, marrow failure and the box explain it.",
       "ref": "RA chapter, emergency row and pitfalls"
      },
      {
       "t": "Thrush",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Thrush does not empty the marrow."
      },
      {
       "t": "A flare of rheumatoid arthritis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Her joints are quiet today."
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The drug history explains all three cell lines."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "What is the antidote?",
     "sec": "populations",
     "teach": "Folinic acid (leucovorin), not folic acid: 15–25 mg IV/oral 6-hourly (STANDARD) until counts recover. Alkaline fluids, stop NSAID/co-trimoxazole/PPI.",
     "options": [
      {
       "t": "Folinic acid 15–25 mg IV every 6 hours now; stop methotrexate, co-trimoxazole and ibuprofen",
       "ok": true,
       "why": "It goes round the block that the drug has made.",
       "ref": "RA chapter, folinic acid; dose STANDARD"
      },
      {
       "t": "Folic acid 5 mg tablet",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It cannot pass the block when poisoning is present."
      },
      {
       "t": "Wait for the level",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Each hour of delay kills more marrow."
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It adds infection risk without an antidote effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever",
     "multi": true,
     "q": "She has fever with neutrophils of 200. What do you do? Select all.",
     "sec": "complications",
     "teach": "Febrile neutropenia: pip-taz 4.5 g IV within 1 hour after cultures; fluids 30 mL/kg = 1.44 L; platelets if bleeding or < 10; isolation; G-CSF by specialist. (STANDARD)",
     "options": [
      {
       "t": "Cultures, then piperacillin–tazobactam 4.5 g IV within the hour",
       "ok": true,
       "why": "She has no white cells to fight with.",
       "ref": "STANDARD (not in chapter): febrile neutropenia"
      },
      {
       "t": "IV fluid with bicarbonate to keep urine alkaline",
       "ok": true,
       "why": "Methotrexate crystals block kidneys in acid urine.",
       "ref": "STANDARD (not in chapter): methotrexate toxicity"
      },
      {
       "t": "Amoxicillin tablets",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Tablets are too weak, and her gut is raw."
      },
      {
       "t": "Gentamicin for good kill",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It harms her injured kidneys and slows methotrexate removal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later",
     "q": "She recovers in 3 weeks. How should methotrexate be written, if it is used again?",
     "sec": "manage",
     "teach": "'Methotrexate 7.5 mg ONCE A WEEK on Monday', one strength (2.5 mg), folic acid 5 mg on another day (e.g. Thursday), CBC/LFT/creatinine 2-weekly at first; stop with infection or vomiting; no co-trimoxazole.",
     "options": [
      {
       "t": "Only after her kidneys recover: lowest dose, once a week on a named day, folic acid on another day, regular blood tests",
       "ok": true,
       "why": "A named weekday prevents the fatal mistake.",
       "ref": "RA chapter, manage and pitfalls"
      },
      {
       "t": "Take as told",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This label nearly killed her."
      },
      {
       "t": "1 mg every day, as it is gentler",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Daily use is what poisons."
      },
      {
       "t": "No blood tests if she feels well",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Marrow fails before she feels it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Young woman",
     "scene": "<p>Next: a <b>29-year-old</b> with rheumatoid arthritis on methotrexate wants a baby.</p>",
     "q": "What do you advise?",
     "sec": "populations",
     "teach": "Stop methotrexate 3 months before conception (reliable contraception until then); hydroxychloroquine and low-dose prednisolone are compatible.",
     "options": [
      {
       "t": "Stop methotrexate 3 months before trying, contraception until then, change to hydroxychloroquine",
       "ok": true,
       "why": "It causes loss and malformations.",
       "ref": "RA chapter, populations"
      },
      {
       "t": "Continue until the test is positive",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Damage occurs in the first weeks."
      },
      {
       "t": "She must never have children",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "With planning, most have healthy babies."
      },
      {
       "t": "Stop all drugs, as pregnancy cures it",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Many flare, and some drugs are safe."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Methotrexate: ONCE a week, on a named day.</b></li><li>Mouth ulcers on methotrexate = blood count today.</li><li>Antidote: folinic acid, not folic acid. Never add co-trimoxazole.</li><li>Neutropenia with fever: IV antibiotics within the hour.</li></ul>"
  });

  add({
   "id": "sle-21f-fever-confusion-steroid-flare-or-infection",
   "chapter": "sle-adult",
   "chapterTitle": "Systemic Lupus Erythematosus (SLE)",
   "title": "Flare or infection?",
   "teaser": "A 21-year-old woman from Samtse with lupus takes prednisolone 30 mg. She stopped hydroxychloroquine 'because I felt well'. She now has fever, swollen legs, foamy urine and a cough. The team is split: pulse steroids today, or antibiotics?",
   "specialty": "Rheumatology / Nephrology",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Fires at Once",
   "diagnosis": "Lupus nephritis flare with pneumonia",
   "patient": "Woman, 21 (46 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "38.8 °C",
    "BP": "164/102",
    "SpO2": "92%",
    "Creatinine": "2.4 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Wrong steroid timing could kill her by infection, and delay could kill her kidneys."
   },
   "objectives": [
    {
     "t": "Separate the two",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat both in order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan life with lupus",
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
   "intro": "<p>Lupus with <b>fever</b>, <b>foamy urine</b>, high pressure and a cough.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drugs stopped, rash, joints, mouth, clots, pregnancy, TB contact, cough, urine, fits, periods",
       "a": "<b>Off hydroxychloroquine for 4 months; new face rash, mouth ulcers; foamy urine for 3 weeks; cough with green sputum for 3 days; period 7 weeks ago; one past miscarriage.</b>",
       "k": "key",
       "min": 1,
       "why": "Stopping hydroxychloroquine invites a flare; a late period changes every drug choice.",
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
       "t": "Skin, joints, chest, heart, swelling, neck, mind, legs for clots",
       "a": "<b>Red cheeks sparing the folds; crackles left base; swollen legs both sides; no rub; mind clear; calves soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Rash means active lupus; one-sided crackles mean infection; both can be true.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine and kidneys: protein, sediment, creatinine; C3, C4, anti-dsDNA",
       "tier": 1,
       "tat": 40,
       "a": "<b>Protein ratio 5.8 g/g, red cell casts; C3 low, anti-dsDNA high; creatinine 2.4 (0.7 last year).</b>",
       "k": "key",
       "why": "Casts with low C3 mean active nephritis, which needs biopsy.",
       "sec": "invest"
      },
      {
       "t": "CRP, blood culture, chest X-ray, Xpert",
       "tier": 1,
       "tat": 40,
       "a": "<b>CRP 146; left lower shadow; Xpert negative.</b>",
       "k": "key",
       "why": "Lupus alone seldom raises CRP this much; a high CRP points to infection.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test; antiphospholipid antibodies",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pregnancy negative; lupus anticoagulant positive.</b>",
       "k": "key",
       "why": "It decides cyclophosphamide and shows the risk of clots.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which",
     "q": "What explains her fever and her urine?",
     "sec": "populations",
     "teach": "Fever in SLE on steroids: infection first (cultures, TB), then flare. CRP high → infection; low C3 + casts → flare. Both here.",
     "options": [
      {
       "t": "Both: pneumonia, and a severe kidney flare",
       "ok": true,
       "why": "CRP with a shadow, and casts with low C3.",
       "ref": "SLE chapter, emergency row and tests"
      },
      {
       "t": "Only a flare",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The CRP and X-ray show pneumonia."
      },
      {
       "t": "Only infection",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Casts and creatinine show kidney attack."
      },
      {
       "t": "Malaria",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The test pattern does not fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What is first?",
     "sec": "manage",
     "teach": "Antibiotics within the hour; do not stop prednisolone (adrenal): stress dose hydrocortisone if shocked; pulses methylprednisolone 500 mg × 3 after 24–48 h of control when kidneys threatened (STANDARD timing).",
     "options": [
      {
       "t": "Antibiotics now, keep her usual steroid, then methylprednisolone pulses within a day or two as infection is controlled",
       "ok": true,
       "why": "Infection kills first, and kidneys cannot wait for weeks.",
       "ref": "SLE chapter, manage; timing STANDARD"
      },
      {
       "t": "Stop prednisolone, as she is infected",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Her own hormone is suppressed, so she could collapse."
      },
      {
       "t": "Pulses only",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Untreated pneumonia would spread."
      },
      {
       "t": "Neither until the biopsy",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Pneumonia and kidneys both worsen each day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kidneys",
     "multi": true,
     "q": "What else protects her kidneys and life? Select all.",
     "sec": "manage",
     "teach": "Biopsy (> 0.5 g/day); MMF or low-dose cyclophosphamide; restart HCQ 5 mg/kg = 230 mg → 200 mg/day (reduce in low eGFR); ACE inhibitor when creatinine is stable; BP < 130/80; co-trimoxazole prophylaxis (STANDARD).",
     "options": [
      {
       "t": "Kidney biopsy, then mycophenolate or cyclophosphamide",
       "ok": true,
       "why": "It shows the class, and steroids alone are not enough.",
       "ref": "SLE chapter, tests and severe disease"
      },
      {
       "t": "Hydroxychloroquine 200 mg daily, for life",
       "ok": true,
       "why": "5 mg/kg × 46 kg = 230 mg, so 200 mg; it prevents flares and deaths.",
       "ref": "SLE chapter, all patients"
      },
      {
       "t": "Pressure control below 130/80",
       "ok": true,
       "why": "High pressure scars the kidneys.",
       "ref": "SLE chapter, all patients; target STANDARD"
      },
      {
       "t": "Ibuprofen for joint pain",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It can shut down these kidneys."
      },
      {
       "t": "Prednisolone 60 mg for a year",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Steroids are a bridge, not a plan."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Legs",
     "q": "On day 5 her left calf swells and is painful. Lupus anticoagulant is positive. What do you do?",
     "sec": "complications",
     "teach": "Antiphospholipid + nephrotic: DVT: LMWH then warfarin (INR 2–3), long-term; DOACs avoided in APS (STANDARD). Kidney function: dose.",
     "options": [
      {
       "t": "Ultrasound, heparin, then warfarin with INR 2–3 for the long term",
       "ok": true,
       "why": "With this antibody warfarin protects better than the newer tablets.",
       "ref": "SLE chapter, complications; drug choice STANDARD"
      },
      {
       "t": "Rivaroxaban for 3 months",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It fails more often in this syndrome."
      },
      {
       "t": "Aspirin only",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It is too weak for a clot."
      },
      {
       "t": "Massage and rest",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can send the clot to her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Baby",
     "q": "She asks when she can have a baby.",
     "sec": "populations",
     "teach": "Quiet ≥ 6 months; continue HCQ; change mycophenolate → azathioprine; no ACE inhibitor; aspirin + LMWH (antiphospholipid); anti-Ro test → fetal heart watch. Contraception now without oestrogen.",
     "options": [
      {
       "t": "After at least 6 quiet months, with drugs changed first; until then contraception without oestrogen",
       "ok": true,
       "why": "Mycophenolate harms babies, and oestrogen brings clots.",
       "ref": "SLE chapter, populations"
      },
      {
       "t": "Now, as pregnancy heals lupus",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It could cost her kidneys and the baby."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Many women with quiet lupus have healthy babies."
      },
      {
       "t": "Combined pill until then",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Oestrogen with this antibody makes clots."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lupus + fever: look for infection first; CRP helps.</b> Both can be true.</li><li>Never stop long-term steroid suddenly.</li><li>Hydroxychloroquine for life, even when well.</li><li>Foamy urine or casts: biopsy. Plan pregnancy after 6 quiet months.</li></ul>"
  });

  add({
   "id": "osteoporosis-vertebral-fracture-myeloma-alendronate-esr",
   "chapter": "osteoporosis-adult",
   "chapterTitle": "Osteoporosis & Fragility Fractures",
   "title": "Just old bones",
   "teaser": "A 67-year-old woman from Trashigang has sudden back pain after lifting a pot. X-ray shows two crushed vertebrae. She is given calcium and told 'old bones'. She is very tired, thirsty, constipated and passes foamy urine.",
   "specialty": "Endocrinology / Haematology",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Tests More",
   "diagnosis": "Multiple myeloma presenting as 'osteoporotic' fractures",
   "patient": "Woman, 67 (50 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Hb": "7.9 g/dL",
    "Calcium": "13.4 mg/dL",
    "Creatinine": "2.8 mg/dL",
    "ESR": "128"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "High calcium and protein are destroying her kidneys."
   },
   "objectives": [
    {
     "t": "Ask why the bone broke",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the emergency",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat true osteoporosis safely",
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
   "intro": "<p><b>Crushed vertebrae</b> with <b>anaemia</b>, thirst and foamy urine.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain at night, weight, infections, thirst, constipation, bleeding, steroids, menopause, legs, bladder, painkillers",
       "a": "<b>Pain wakes her; lost 6 kg; two pneumonias this year; thirsty for a month; ibuprofen daily; menopause at 44; legs and bladder normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Night pain, infections and thirst do not belong to osteoporosis; ibuprofen adds harm to her kidneys.",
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
       "t": "Spine, height, power, reflexes, saddle, nodes, breasts, thyroid, hydration, tongue",
       "a": "<b>Tender over T11 and L2; 5 cm shorter; power and saddle normal; breasts and thyroid normal; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal legs and saddle exclude cord pressure today; breast and thyroid are common sources of bone cancer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, creatinine, CBC, ESR, albumin, ALP",
       "tier": 1,
       "tat": 40,
       "a": "<b>Calcium 13.4; creatinine 2.8; Hb 7.9; ESR 128; ALP normal; total protein 10.8, albumin 2.9.</b>",
       "k": "key",
       "why": "A protein gap of 7.9 (10.8 − 2.9) with normal ALP points to myeloma, not to metastases.",
       "sec": "invest"
      },
      {
       "t": "Protein electrophoresis, light chains, skeletal imaging, marrow",
       "tier": 1,
       "tat": 60,
       "a": "<b>IgG kappa band of 5.2 g/dL; many holes in the skull; 45% plasma cells.</b>",
       "k": "key",
       "why": "Together these prove myeloma.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Question",
     "q": "Is it 'just old bones'?",
     "sec": "ddx",
     "teach": "Vertebral fracture: always CBC, ESR, calcium, creatinine, protein electrophoresis. Myeloma: CRAB: calcium, renal, anaemia, bone.",
     "options": [
      {
       "t": "No: high calcium, kidney failure, anaemia and broken bone together mean myeloma until excluded",
       "ok": true,
       "why": "Osteoporosis never does this to blood or kidneys.",
       "ref": "Osteoporosis chapter, differential and tests"
      },
      {
       "t": "Yes, she is 67 with early menopause",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It explains the bone, but not the blood."
      },
      {
       "t": "Osteomalacia",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Its calcium is low or normal, and ALP is high."
      },
      {
       "t": "TB of the spine",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The calcium and protein band do not fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calcium",
     "multi": true,
     "q": "Calcium is 13.4 with creatinine 2.8. What do you do today? Select all.",
     "sec": "manage",
     "teach": "Corrected Ca = 13.4 + 0.8 × (4 − 2.9) = 14.3. 0.9% saline 3–4 L/24 h, stop calcium/vit D and NSAID; dexamethasone; bisphosphonate dose by kidney or denosumab; haematology. (STANDARD)",
     "options": [
      {
       "t": "0.9% saline about 200 mL/hour with urine watched",
       "ok": true,
       "why": "It washes calcium out and protects the kidneys.",
       "ref": "STANDARD (not in chapter): hypercalcaemia"
      },
      {
       "t": "Stop calcium, vitamin D and ibuprofen",
       "ok": true,
       "why": "Each makes calcium or kidneys worse.",
       "ref": "STANDARD (not in chapter): hypercalcaemia"
      },
      {
       "t": "Call haematology; dexamethasone starts to treat the myeloma",
       "ok": true,
       "why": "It lowers calcium and kills plasma cells.",
       "ref": "STANDARD (not in chapter): myeloma kidney"
      },
      {
       "t": "Double the calcium tablets",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More calcium could stop her heart."
      },
      {
       "t": "Thiazide for swelling",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It holds calcium in the body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alendronate",
     "q": "The nurse asks, 'Shall I start alendronate 70 mg weekly?' What do you say?",
     "sec": "drugs",
     "teach": "Not with eGFR < 35 and before the cause is treated. Later bone-strengthening by haematology with dental check.",
     "options": [
      {
       "t": "Not now: kidneys are too weak, and the diagnosis is different",
       "ok": true,
       "why": "It is cleared by the kidneys.",
       "ref": "Osteoporosis chapter, drugs; kidney limit STANDARD"
      },
      {
       "t": "Yes, today",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can harm these kidneys and her gullet."
      },
      {
       "t": "Yes, 70 mg every day",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is a weekly drug, so this is seven times the dose."
      },
      {
       "t": "Yes, and lie flat after",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Lying flat burns the gullet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Legs",
     "q": "Two nights later her legs are weak, and she cannot pass urine. What now?",
     "sec": "complications",
     "teach": "Cord compression: dexamethasone 16 mg, MRI whole spine, surgery/radiotherapy within 24 h. (STANDARD)",
     "options": [
      {
       "t": "Dexamethasone 16 mg, whole-spine MRI and surgical or radiotherapy call tonight",
       "ok": true,
       "why": "Legs that still move tonight can be saved.",
       "ref": "STANDARD (not in chapter): cord compression"
      },
      {
       "t": "Physiotherapy",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It delays the only chance to walk."
      },
      {
       "t": "A brace and review on Monday",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could be paralysed by Monday."
      },
      {
       "t": "Constipation explains it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Constipation does not weaken legs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True osteoporosis",
     "scene": "<p>Next: a <b>68-year-old</b> woman broke her wrist from a trip at home. All blood tests are normal.</p>",
     "q": "What do you start?",
     "sec": "manage",
     "teach": "Alendronate 70 mg weekly × 5 years; calcium 1,000–1,200 mg, vitamin D 800 IU; exercise; falls check. Take fasting, full glass of water, upright 30 min.",
     "options": [
      {
       "t": "Alendronate 70 mg once a week, with water, upright for 30 minutes; calcium, vitamin D and falls check",
       "ok": true,
       "why": "The first fragile break is the warning for the hip.",
       "ref": "Osteoporosis chapter, manage and drugs"
      },
      {
       "t": "Only a plaster",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It misses the chance to prevent a hip fracture."
      },
      {
       "t": "Calcium alone",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It is too weak after a fracture."
      },
      {
       "t": "Bed rest",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Bed rest weakens bone further."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before 'old bones', ask for CBC, ESR, calcium, creatinine and protein electrophoresis.</b></li><li>Calcium high + kidney + anaemia + bone = myeloma.</li><li>High calcium: saline, stop calcium and NSAID.</li><li>True osteoporosis: weekly alendronate after the first break.</li></ul>"
  });
})();
