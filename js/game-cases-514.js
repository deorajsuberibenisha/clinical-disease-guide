/* Clinical Quest cases, set 514 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: do not take the easy name.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "yellow-without-pain-63m",
   "chapter": "igg4-related-disease",
   "chapterTitle": "IgG4-related disease",
   "title": "Yellow, no pain, 'cancer'",
   "teaser": "A 63-year-old man turns yellow without pain. The head of his pancreas is swollen. The family has already been told: 'cancer, nothing to be done'. Nobody noticed that the glands under his jaw are swollen too.",
   "specialty": "Gastroenterology / Rheumatology",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Prove It First",
   "diagnosis": "IgG4-related pancreatitis that looks like cancer",
   "patient": "Man, 63 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "82",
    "BP": "128/78",
    "Glucose": "214 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Called cancer wrongly, he loses hope or half his belly. Called harmless wrongly, he loses his only chance of an operation."
   },
   "objectives": [
    {
     "t": "Notice what does not fit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove instead of believing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Test the answer to steroid honestly",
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
   "intro": "<p>For three weeks <b>yellow eyes, dark urine, itching</b>. He has <b>lost four kilos</b>, and <b>needs sugar tablets for the first time</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Yellow: since when, pain, itching, stool colour; weight; alcohol, stones; allergy, asthma; dry mouth, eyes, swollen glands; back pain, urine; new medicines; cancer in the family",
       "a": "<b>Stool pale; no alcohol; hay asthma for years; glands under the jaw swollen for a year, painless; eyelids thick.</b>",
       "k": "key",
       "min": 1,
       "why": "Glands and lids on both sides for a year: that is not how pancreatic cancer behaves.",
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
       "t": "Skin, eyes, lids, glands under the jaw and at the ear, nodes, liver, gall bladder, belly, kidneys",
       "a": "<b>Yellow; both glands under the jaw like firm walnuts; upper lids swollen; no hard nodes above the collar bone; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "On both sides, firm, painless: the second and third organ.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bilirubin, ALP, INR, glucose",
       "tier": 1,
       "tat": 15,
       "a": "<b>Bilirubin 11.2; ALP four times; INR 1.3.</b>",
       "k": "key",
       "why": "The bile is blocked. INR rises for lack of vitamin K.",
       "sec": "invest"
      },
      {
       "t": "CT/MRI of pancreas and bile ducts",
       "tier": 1,
       "tat": 40,
       "a": "<b>Whole pancreas swollen like a sausage, with a dark rim; duct narrow over a long stretch, NOT widened behind it.</b>",
       "k": "key",
       "why": "Cancer: mostly one lump, duct behind it wide.",
       "sec": "invest"
      },
      {
       "t": "IgG4, CA 19-9",
       "tier": 1,
       "tat": 15,
       "a": "<b>IgG4 five times normal; CA 19-9 slightly raised.</b>",
       "k": "key",
       "why": "IgG4 is also raised in some cancers. CA 19-9 rises with every blocked bile.",
       "sec": "invest"
      },
      {
       "t": "Sample: gland under the jaw, and pancreas by endoscope",
       "tier": 1,
       "tat": 40,
       "a": "<b>Dense IgG4 plasma cells, scar like a cartwheel; no cancer cells.</b>",
       "k": "key",
       "why": "Only tissue can answer the question 'cancer or not'.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What does not fit",
     "q": "Which finding makes you doubt 'cancer of the pancreas'?",
     "sec": "presentation",
     "teach": "Sausage-shaped pancreas with a rim, long narrow duct + glands/lids/kidney/aorta involved = IgG4 disease possible. Asthma/allergy often.",
     "options": [
      {
       "t": "Swollen salivary glands and lids for a year, and a pancreas swollen like a sausage",
       "ok": true,
       "why": "Several organs swell slowly and without pain.",
       "ref": "IgG4 chapter, glance and presentation"
      },
      {
       "t": "He is yellow without pain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Just that is typical of cancer."
      },
      {
       "t": "He has lost weight",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Both cancer and this illness can do that."
      },
      {
       "t": "His sugar has risen",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "New diabetes also occurs with cancer of the pancreas."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof",
     "q": "IgG4 is five times normal. 'So it is clear: start steroid.' What do you say?",
     "sec": "pearls",
     "teach": "IgG4 alone does not prove it. Tissue + imaging first. If the endoscope is only available abroad: sample of the swollen gland here first.",
     "options": [
      {
       "t": "First a tissue sample: IgG4 can be raised in cancer as well",
       "ok": true,
       "why": "The gland under the jaw can be reached here with a small operation.",
       "ref": "IgG4 chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Yes, start today",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A cancer could be overlooked for weeks."
      },
      {
       "t": "No sample: straight to the large pancreas operation",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Half the belly would be removed for nothing."
      },
      {
       "t": "No sample: comfort care only",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He may have an illness that melts away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Yellow",
     "q": "Tonight: 39.2 °C, shivers, bilirubin 13. What comes first?",
     "sec": "manage",
     "teach": "Blocked + infected bile: cultures, ceftriaxone 2 g + metronidazole 500 mg, vitamin K 10 mg IV, ERCP with stent within 24 h. Steroid only after that.",
     "options": [
      {
       "t": "Antibiotics now, and drain the bile with a small tube within a day",
       "ok": true,
       "why": "Pus under pressure kills faster than any tumour.",
       "ref": "IgG4 chapter, manage; antibiotics and timing STANDARD"
      },
      {
       "t": "Prednisolone alone",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would let the infection run through him."
      },
      {
       "t": "Paracetamol, and wait for the biopsy",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then he would have blood poisoning."
      },
      {
       "t": "Fasting until Monday",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Infected bile does not wait until Monday."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "Tissue: IgG4 disease, no cancer. 58 kg. What is the treatment, and how do you check it honestly?",
     "sec": "manage",
     "teach": "Prednisolone 0.6 mg/kg = 35 mg a day for 2–4 weeks, then down over 3–6 months. After 2–4 weeks picture + bilirubin: must be clearly better. If NOT: think of cancer again. Glucose!",
     "options": [
      {
       "t": "Prednisolone 35 mg a day, and after two to four weeks a new picture: without a clear answer the diagnosis falls",
       "ok": true,
       "why": "Its quick melting is the last test.",
       "ref": "IgG4 chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Prednisolone 35 mg for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He would pay with bones, sugar and eyes."
      },
      {
       "t": "Prednisolone, and no more pictures",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "An overlooked cancer would grow behind it."
      },
      {
       "t": "Azathioprine alone today",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It would take months to work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "He is well after three months. What do you still think of? Select all.",
     "sec": "scenarios",
     "teach": "Relapse is frequent, often in another organ. Check: ALP, creatinine, IgG4, urine, belly picture. Relapse: steroid again + rituximab/azathioprine. Pancreas: insulin, enzymes. Hepatitis B before rituximab.",
     "options": [
      {
       "t": "Tell him that it can return: yellow eyes, back pain, thick lids",
       "ok": true,
       "why": "So he comes in time when it returns.",
       "ref": "IgG4 chapter, glance, scenarios and pearls"
      },
      {
       "t": "Look at kidneys, aorta and bile ducts as well",
       "ok": true,
       "why": "The illness can show itself in almost any organ.",
       "ref": "IgG4 chapter, presentation and invest"
      },
      {
       "t": "Follow his sugar, and see whether he needs insulin",
       "ok": true,
       "why": "A swollen pancreas and steroid both raise it.",
       "ref": "IgG4 chapter, manage and populations"
      },
      {
       "t": "Never see him again: he is healed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Many relapse within three years."
      },
      {
       "t": "Yearly chemotherapy, to be safe",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He has no cancer, so it would only harm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow without pain: cancer is likely, but it must be proved.</b></li><li>Glands, lids and sausage pancreas: think of IgG4.</li><li>Tissue before steroid. Fever with yellow eyes: drain first.</li><li>If steroid does not melt it, the diagnosis is wrong.</li></ul>"
  });

  add({
   "id": "the-headmaster-who-stole-sweets-57m",
   "chapter": "frontotemporal-dementia",
   "chapterTitle": "Frontotemporal dementia",
   "title": "The headmaster who steals sweets",
   "teaser": "A 57-year-old headmaster, always correct, steals sweets from a shop and jokes at a funeral. 'Alcohol? A mid-life crisis?' His memory test is perfect: 29 out of 30. And yet his brain is shrinking.",
   "specialty": "Neurology / Psychiatry",
   "hue": 278,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Test Was Normal",
   "diagnosis": "Frontotemporal dementia, behavioural form",
   "patient": "Man, 57 years, 74 kg",
   "setting": "National referral hospital memory clinic",
   "vitals": {
    "BP": "126/80",
    "Pulse": "72",
    "Temp": "36.6 °C",
    "Glucose": "104 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He could lose job, money and freedom, for an illness nobody has named."
   },
   "objectives": [
    {
     "t": "Listen to the family",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude what is curable",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Help, without the wrong tablets",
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
   "intro": "<p>His wife says: <b>'He is no longer my husband.'</b> He says: <b>'I am perfectly well.'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Wife, alone: since when, how slowly; feelings for others, shame; habits, repeats; food; money, driving; memory, way, speech; mood, sleep; alcohol; head injury; family: dementia, muscle wasting; sexual risk",
       "a": "<b>Slowly for two years; did not comfort her when her mother died; eats only sweets, 14 kilos more; walks the same round five times a day; gave away 200,000 Nu.; no alcohol; his mother 'became strange' at 60.</b>",
       "k": "key",
       "min": 1,
       "why": "Loss of feeling for others and sweet craving: this is not the way depression looks.",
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
       "t": "Behaviour, speech, naming; tests of planning and stopping; frontal signs; strength, tongue, twitching; eyes, steps",
       "a": "<b>Laughs at the wrong moment; cannot switch between two rules; finds words well; strength normal, no twitching.</b>",
       "k": "key",
       "min": 1,
       "why": "Twitching and weakness would mean: motor neurone disease along with it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "B12, TSH, syphilis, HIV, calcium, glucose, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Syphilis can look just like this, and be cured.",
       "sec": "invest"
      },
      {
       "t": "MRI of the brain",
       "tier": 1,
       "tat": 30,
       "a": "<b>Shrunken at the front and at the front temples; no tumour, no water, no bleeding.</b>",
       "k": "key",
       "why": "A tumour of the forehead would also change the person.",
       "sec": "invest"
      },
      {
       "t": "Memory test 29/30, planning test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Planning: clearly ill.</b>",
       "k": "key",
       "why": "The usual short test asks about memory, not about the forehead.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "29 of 30",
     "q": "'29 of 30: so no dementia.' What do you answer?",
     "sec": "pearls",
     "teach": "The usual test is normal in the early stage. Ask for: shame, empathy, drive, rituals, sweets, planning. Usual age 45–65.",
     "options": [
      {
       "t": "The test measures memory. His illness begins in judgement and feeling",
       "ok": true,
       "why": "The wife's story counts more than the points.",
       "ref": "Frontotemporal dementia chapter, glance and pearls"
      },
      {
       "t": "Right, he is healthy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would lose everything before the points fall."
      },
      {
       "t": "Then he is doing it on purpose",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He cannot see it himself."
      },
      {
       "t": "Repeat the same test each week",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He would only learn it by heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not too quickly",
     "q": "What must you exclude before you give it this name?",
     "sec": "ddx",
     "teach": "Tumour, syphilis, HIV, B12, thyroid, alcohol, bleeding, late mania/depression, medicines, Huntington. MRI + bloods.",
     "options": [
      {
       "t": "Brain tumour, syphilis, HIV, lack of B12, thyroid, alcohol and mania",
       "ok": true,
       "why": "Each of them can be treated.",
       "ref": "Frontotemporal dementia chapter, ddx and invest"
      },
      {
       "t": "Nothing: with 57 it is clear",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One would miss what is curable."
      },
      {
       "t": "Only high cholesterol",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not change the person."
      },
      {
       "t": "Only a slipped disc",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has nothing to do with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Donepezil",
     "q": "A colleague wants to give donepezil, 'as in every dementia'. What do you say?",
     "sec": "glance",
     "teach": "NO donepezil, no memantine: no gain, often more restless. For cravings, impulses: SSRI (sertraline 50 mg, citalopram). Sleep/restless: trazodone 25–50 mg.",
     "options": [
      {
       "t": "No: here it does not help, and can make him more restless. A drug such as sertraline can ease the cravings",
       "ok": true,
       "why": "Here the messenger that is missing is a different one.",
       "ref": "Frontotemporal dementia chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Yes, in double dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Double the side effects, no effect."
      },
      {
       "t": "Haloperidol daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "These patients become stiff very easily."
      },
      {
       "t": "Diazepam three times a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He would be less inhibited, and fall."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The shop",
     "q": "The shopkeeper wants to go to the police, the ministry wants to dismiss him. What can you do?",
     "sec": "scenarios",
     "teach": "With consent/family: written diagnosis: it is an illness. Pay for the goods, accompany him. Sick leave/pension instead of dismissal.",
     "options": [
      {
       "t": "With the family's consent certify that he is ill, and look for a solution without punishment",
       "ok": true,
       "why": "He has lost his inner brake, not his honour.",
       "ref": "Frontotemporal dementia chapter, manage and scenarios; certificate STANDARD"
      },
      {
       "t": "Nothing: law is law",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then an ill man would be punished."
      },
      {
       "t": "Advise his wife to hide it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would explode at the next incident."
      },
      {
       "t": "Tell the village everything",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is his private illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Everyday life",
     "multi": true,
     "q": "What does the family need now? Select all.",
     "sec": "manage",
     "teach": "No driving. Bank: second signature, small cash. Sweets locked, fixed round for walks, same daily plan. His wife: support, rest, not her fault. Swallowing, weakness: motor neurone? Genetic advice: mother.",
     "options": [
      {
       "t": "Protect money, and do not let him drive",
       "ok": true,
       "why": "Both can be destroyed in one afternoon.",
       "ref": "Frontotemporal dementia chapter, Bhutan note and manage"
      },
      {
       "t": "A firm daily plan, sweets out of sight, and a companion for his walks",
       "ok": true,
       "why": "One changes the surroundings, not him.",
       "ref": "Frontotemporal dementia chapter, manage; tips STANDARD"
      },
      {
       "t": "Support for his wife, and tell her it is not her fault",
       "ok": true,
       "why": "She mourns for someone who is still alive.",
       "ref": "Frontotemporal dementia chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Explain to him each day what he does wrong",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He cannot use it, and both despair."
      },
      {
       "t": "A wine in the evening to relax",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It takes away his last brake."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Character changes in middle age, memory good: think of the front of the brain.</b></li><li>Normal memory points do not exclude it.</li><li>First exclude what is curable. No donepezil.</li><li>Protect money, car and family.</li></ul>"
  });

  add({
   "id": "she-can-no-longer-climb-the-stairs-7f",
   "chapter": "juvenile-dermatomyositis",
   "chapterTitle": "Juvenile dermatomyositis (JDM)",
   "title": "She sits down in the middle of the stairs",
   "teaser": "A 7-year-old girl has had 'eczema' on her eyelids and knuckles for months. Now she sits down on the stairs. Teacher: 'She has become lazy.' Yesterday she choked on water. That is the alarm.",
   "specialty": "Paediatrics / Rheumatology",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lazy Is Not a Diagnosis",
   "diagnosis": "Juvenile dermatomyositis with weak swallowing",
   "patient": "Girl, 7 years, 20 kg",
   "setting": "Regional hospital, then national referral hospital",
   "vitals": {
    "SpO2": "96%",
    "RR": "24",
    "Temp": "37.7 °C",
    "Pulse": "110"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The muscles that protect her windpipe are failing."
   },
   "objectives": [
    {
     "t": "Read skin and muscle together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Check swallowing before anything else",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat strongly enough, early enough",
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
   "intro": "<p>She <b>can no longer comb her hair or get up from the floor</b>. She is <b>irritable and tired</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stairs, floor, hair, since when; choking, voice through the nose, cough; rash: sun; fever, joints; belly pain, black stool; dark urine; walking late, family; medicines; vaccines",
       "a": "<b>For four months slowly weaker; before that ran and climbed well; voice nasal for a week; rash worse in the sun; steroid ointment of little help; urine clear.</b>",
       "k": "key",
       "min": 1,
       "why": "She could do everything before: so it is not an inborn muscle illness.",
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
       "t": "Rise from the floor, lift head, arms up, reflexes; eyelids, knuckles, elbows, nail folds; swallow a sip of water under supervision; lungs, joints, skin ulcers, lumps",
       "a": "<b>Climbs up her own legs with her hands; cannot lift her head; lilac lids; flat red papules on the knuckles; red threads at the nail folds; coughs at the first sip.</b>",
       "k": "key",
       "min": 1,
       "why": "The lilac lids and the knuckles give the name.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, LDH, AST, ALT",
       "tier": 1,
       "tat": 15,
       "a": "<b>CK 2,900; LDH and AST raised.</b>",
       "k": "key",
       "why": "High ALT is muscle here, not liver. CK can also be normal.",
       "sec": "invest"
      },
      {
       "t": "MRI of the thighs",
       "tier": 1,
       "tat": 40,
       "a": "<b>Bright patches in the muscles.</b>",
       "k": "key",
       "why": "It often spares a sample from the muscle.",
       "sec": "invest"
      },
      {
       "t": "Myositis antibodies (sent away)",
       "tier": 2,
       "tat": 15,
       "a": "<b>NXP2 positive.</b>",
       "k": "key",
       "why": "It warns of chalk lumps later. MDA5 would warn of the lungs.",
       "sec": "invest"
      },
      {
       "t": "Lung function, chest X-ray, ECG",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Lungs and heart can be affected without a complaint.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lazy?",
     "q": "Rash on lids and knuckles, cannot get up from the floor, for four months. What is it?",
     "sec": "glance",
     "teach": "Lilac lids + knuckle papules + weak hips/shoulders + raised muscle enzymes. In children: hardly ever with cancer (unlike adults).",
     "options": [
      {
       "t": "Juvenile dermatomyositis: her defence inflames skin and muscle",
       "ok": true,
       "why": "Two signs that belong together were treated apart.",
       "ref": "Juvenile dermatomyositis chapter, glance and presentation"
      },
      {
       "t": "Eczema and laziness",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Eczema does not make a head too heavy to lift."
      },
      {
       "t": "Duchenne",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It affects boys, from early childhood, without a rash."
      },
      {
       "t": "Growing pains",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do not take away strength."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One sip",
     "q": "She coughs with a sip of water, her voice is nasal. What do you do NOW?",
     "sec": "scenarios",
     "teach": "Nothing by mouth, sitting up, suction, feeding tube, swallow test. Breathing: vital capacity, head lift. Near ICU. Choking at night kills.",
     "options": [
      {
       "t": "Nothing by mouth, a feeding tube, watch her breathing, and transfer",
       "ok": true,
       "why": "The throat is muscle too.",
       "ref": "Juvenile dermatomyositis chapter, glance, scenarios and pearls"
      },
      {
       "t": "Let her drink small sips more often",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Each one can run into her lungs."
      },
      {
       "t": "Prednisolone tablets with water to take at home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She cannot swallow them safely, and the gut takes them up badly."
      },
      {
       "t": "Cough syrup",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It runs down the same wrong way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Strong enough",
     "q": "20 kg, cannot swallow. Which treatment do you begin with the specialist?",
     "sec": "manage",
     "teach": "Methylprednisolone 30 mg/kg = 600 mg/day IV × 3 (max 1 g), then prednisolone 1–2 mg/kg = 20–40 mg, slowly down over months. FROM THE START methotrexate 15 mg/m² ≈ 12 mg once a WEEK + folic acid. Severe: immunoglobulin 2 g/kg.",
     "options": [
      {
       "t": "Methylprednisolone 600 mg a day by vein for three days, then prednisolone, and methotrexate once a WEEK from the beginning",
       "ok": true,
       "why": "Quick control prevents chalk lumps and lasting weakness.",
       "ref": "Juvenile dermatomyositis chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "Prednisolone 5 mg, so that it does no harm",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too little leaves the muscles to be destroyed."
      },
      {
       "t": "Methotrexate 12 mg every day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Daily it would destroy her marrow."
      },
      {
       "t": "Wait until all antibodies are back",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "They take weeks, and she is choking today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The teacher",
     "q": "Her teacher asks: 'Should she do sport again?' What do you answer?",
     "sec": "manage",
     "teach": "No forced sport in the acute phase; early gentle movement with a physiotherapist prevents stiff joints; later sport is good. Sun: hat, long sleeves, SPF 50. School with a chair, ground floor.",
     "options": [
      {
       "t": "First gentle exercise with the physiotherapist, then step by step more. And sun protection every day",
       "ok": true,
       "why": "Rest alone makes joints stiff, and sun wakes the illness.",
       "ref": "Juvenile dermatomyositis chapter, manage; plan STANDARD"
      },
      {
       "t": "Half an hour of running as a punishment",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would hurt inflamed muscles, and her trust."
      },
      {
       "t": "Never sport again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Later movement is a part of the healing."
      },
      {
       "t": "Bed rest for a year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Joints and bones would suffer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The years",
     "multi": true,
     "q": "What do you watch for in the coming years? Select all.",
     "sec": "presentation",
     "teach": "Chalk lumps under the skin, ulcers (vessels: severe), black stool/belly pain (gut vessels), breath. Drugs: height, sugar, pressure, eyes, bones, liver, blood. No live vaccines with these drugs. Many heal in 2–3 years.",
     "options": [
      {
       "t": "Hard lumps under the skin and ulcers",
       "ok": true,
       "why": "They show that the illness is still working.",
       "ref": "Juvenile dermatomyositis chapter, presentation and scenarios"
      },
      {
       "t": "Belly pain or black stool: hospital at once",
       "ok": true,
       "why": "The inflamed vessels can tear the bowel.",
       "ref": "Juvenile dermatomyositis chapter, presentation; gut warning STANDARD"
      },
      {
       "t": "Height, eyes, pressure, blood and liver because of the drugs",
       "ok": true,
       "why": "The drugs help, and need watching.",
       "ref": "Juvenile dermatomyositis chapter, manage; checks STANDARD"
      },
      {
       "t": "Stop the drugs as soon as she climbs stairs",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The rash and the weakness would come back."
      },
      {
       "t": "Search for cancer every month",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That is for adults with this illness."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child with lilac lids and knuckle papules who cannot get up: not eczema, not laziness.</b></li><li>Coughs when drinking: nothing by mouth, transfer.</li><li>Strong steroid + weekly methotrexate, early.</li><li>Sun protection, gentle movement, years of follow-up.</li></ul>"
  });

  add({
   "id": "blisters-that-start-at-the-navel-30f",
   "chapter": "pregnancy-dermatoses",
   "chapterTitle": "Skin rashes specific to pregnancy",
   "title": "It began at the navel",
   "teaser": "At 31 weeks everything itches. 'Pregnancy itch, it's normal.' But it started right at the navel, and now blisters rise. One look at the navel tells which itch harms the child.",
   "specialty": "Obstetrics / Dermatology",
   "hue": 326,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Navel",
   "diagnosis": "Pemphigoid gestationis",
   "patient": "Woman, 30 years, 62 kg, 31 weeks pregnant",
   "setting": "Regional hospital antenatal clinic",
   "vitals": {
    "BP": "114/70",
    "Temp": "36.8 °C",
    "Pulse": "90",
    "Child's heart": "142"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The same antibodies sit in the placenta. The child can grow too little, and be born too soon."
   },
   "objectives": [
    {
     "t": "Tell harmless itch from dangerous itch",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it, and relieve her",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch over the child, now and after birth",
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
   "intro": "<p>For ten days <b>itching red patches</b> have spread <b>from the navel over belly and arms</b>. Since yesterday <b>tight blisters</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where it began, blisters, palms at night, yellow eyes, dark urine; new medicines; does the family itch; herpes, chickenpox; earlier pregnancies, pill; thyroid; child's movements",
       "a": "<b>Began at the navel; nobody else itches; no new medicine; in the second pregnancy with the SAME partner nothing; the third is with a new partner; moves well.</b>",
       "k": "key",
       "min": 1,
       "why": "It often starts or returns with a new pregnancy, earlier and stronger.",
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
       "t": "Navel, stretch marks, palms, finger webs, mouth, genitals; blisters: tight or limp; belly height",
       "a": "<b>Navel in the middle of the rash; tight blisters on red patches; mouth free; finger webs free; belly height two weeks small.</b>",
       "k": "key",
       "min": 1,
       "why": "Harmless PEP: in the stretch marks, navel LEFT OUT. Scabies: finger webs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bile acids and liver values",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "With every itch in pregnancy: the liver form can kill the child without any rash.",
       "sec": "invest"
      },
      {
       "t": "Skin sample beside a blister, with special staining",
       "tier": 1,
       "tat": 20,
       "a": "<b>A line of C3 along the border of the skin layers.</b>",
       "k": "key",
       "why": "It proves it. Tell the laboratory what you suspect.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the child with Doppler",
       "tier": 1,
       "tat": 20,
       "a": "<b>Growth on the 9th percentile, cord flow normal.</b>",
       "k": "key",
       "why": "Small, but still supplied well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The navel",
     "q": "Why does the navel matter so much?",
     "sec": "glance",
     "teach": "PEP: stretch marks, navel spared, last weeks, harmless. Pemphigoid: starts AT the navel, blisters, risk to the child. Liver form: palms at night, NO rash.",
     "options": [
      {
       "t": "The harmless rash leaves the navel out. The one that begins there can harm the child",
       "ok": true,
       "why": "A glance costs nothing, and points the way.",
       "ref": "Pregnancy dermatoses chapter, glance, presentation and scenarios"
      },
      {
       "t": "It does not matter: every itch is the same",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One of them causes stillbirths."
      },
      {
       "t": "It shows whether it is a boy",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That is a belief, not medicine."
      },
      {
       "t": "It must be cleaned better",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Dirt does not make a line of C3."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which test always",
     "q": "Next door another woman's palms itch at night, 34 weeks, NO rash at all. Which test must she have today?",
     "sec": "invest",
     "teach": "Bile acids + liver values. 40 µmol/L or more: closer watch; 100 or more: stillbirth risk, birth about 35–36 weeks. Vitamin K if stool is pale (STANDARD).",
     "options": [
      {
       "t": "Bile acids and liver values",
       "ok": true,
       "why": "Without a rash it can be a blocked bile flow, dangerous for the child.",
       "ref": "Pregnancy dermatoses chapter, glance, invest, scenarios and pearls; limits STANDARD"
      },
      {
       "t": "None: no rash, no illness",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Just this one has no rash."
      },
      {
       "t": "A skin sample from the palm",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The skin is healthy, the liver is not."
      },
      {
       "t": "An allergy test",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "It would lose days that the child may not have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Blisters on belly, arms and legs, she does not sleep. 62 kg. What do you give?",
     "sec": "manage",
     "teach": "Few patches: strong steroid cream. Widespread: prednisolone 0.5 mg/kg = 30 mg in the morning, lowest dose that stops new blisters; cetirizine 10 mg; glucose + pressure weekly. Blisters: do not tear.",
     "options": [
      {
       "t": "Prednisolone about 30 mg in the morning, strong steroid cream and cetirizine",
       "ok": true,
       "why": "The placenta breaks down most prednisolone: little reaches the child.",
       "ref": "Pregnancy dermatoses chapter, manage and drugs; dose STANDARD"
      },
      {
       "t": "Nothing, because of the pregnancy",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Untreated skin and sleep harm both of them."
      },
      {
       "t": "Methotrexate",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It kills or deforms the child."
      },
      {
       "t": "Permethrin for the whole family",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is right for scabies, but her finger webs are free."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The child",
     "q": "The child is small, 9th percentile. What do you arrange?",
     "sec": "manage",
     "teach": "Growth every 2 weeks, Doppler weekly, movements daily. Birth in hospital with newborn unit; vaginal is possible; before 37 only for a reason. Newborn: 1 in 10 mild blisters, gone in weeks.",
     "options": [
      {
       "t": "Growth every two weeks, Doppler, watch movements, and birth where there is a newborn unit",
       "ok": true,
       "why": "The placenta is under attack too.",
       "ref": "Pregnancy dermatoses chapter, glance, manage and pearls; intervals STANDARD"
      },
      {
       "t": "Caesarean today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The flow is good, each week inside helps."
      },
      {
       "t": "Nothing: the skin is hers, not the child's",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The antibodies cross the placenta."
      },
      {
       "t": "Birth at home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The child may need help with weight or skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After birth",
     "multi": true,
     "q": "What do you tell her for the time after the birth? Select all.",
     "sec": "populations",
     "teach": "Often FLARES in the first days after birth: do not stop prednisolone too soon. Pill with oestrogen can wake it. Next pregnancy: often again, earlier: book early. Breastfeeding is possible. Thyroid test.",
     "options": [
      {
       "t": "It can flare up in the first days: go on with the tablets and lower them slowly",
       "ok": true,
       "why": "Those who know this do not panic.",
       "ref": "Pregnancy dermatoses chapter, populations; flare STANDARD"
      },
      {
       "t": "No combined pill: choose another method",
       "ok": true,
       "why": "Oestrogen can bring it back.",
       "ref": "Pregnancy dermatoses chapter, populations"
      },
      {
       "t": "In the next pregnancy come early",
       "ok": true,
       "why": "It often comes back, and sooner.",
       "ref": "Pregnancy dermatoses chapter, populations"
      },
      {
       "t": "Do not breastfeed",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "With this dose of prednisolone she may."
      },
      {
       "t": "The child will have this illness for life",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If it has blisters, they go in weeks."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Itch in pregnancy: look at the navel, and always test bile acids.</b></li><li>Navel spared, stretch marks: harmless. Begins at the navel with blisters: pemphigoid.</li><li>Palms, no rash: the liver.</li><li>Prednisolone helps. Watch the child's growth.</li></ul>"
  });

  add({
   "id": "the-runner-with-the-odd-wave-24m",
   "chapter": "arrhythmogenic-cardiomyopathy",
   "chapterTitle": "Arrhythmogenic cardiomyopathy (ARVC)",
   "title": "The best runner in the district",
   "teaser": "A 24-year-old marathon runner faints at kilometre 30. 'Too little to drink.' His ECG shows waves upside down in three places. His brother died asleep at 25. Training is what is making him ill.",
   "specialty": "Cardiology / Sports medicine",
   "hue": 6,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Sport Is the Fuel",
   "diagnosis": "Arrhythmogenic right ventricular cardiomyopathy",
   "patient": "Man, 24 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "54",
    "BP": "116/70",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Fat and scar are replacing his heart muscle. The next faint may not end by itself."
   },
   "objectives": [
    {
     "t": "Take a faint during effort seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the ECG beyond 'athlete's heart'",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop what drives it, and protect him",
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
   "intro": "<p>He <b>collapsed WHILE running, without warning</b>, and came to after half a minute. He <b>often feels extra beats at night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before, during or after effort; warning, colour, seconds, fit; earlier faints; extra beats; drugs, doping, energy drinks; family: sudden deaths, drowned, defibrillator; breath, legs; fever lately",
       "a": "<b>In the middle of running, no warning; third time in a year; no doping; brother died at 25 in his sleep, uncle 'fell in the field' at 40; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Fainting DURING effort and two early deaths: two red flags.",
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
       "t": "Heart, pulse, murmur, veins, lungs, legs; pressure lying and standing",
       "a": "<b>All normal, a few extra beats.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination calms wrongly. The ECG speaks.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at rest",
       "tier": 1,
       "tat": 5,
       "a": "<b>T waves upside down in V1–V3, a small notch after the QRS in V1.</b>",
       "k": "key",
       "why": "In an adult this goes beyond the usual athlete's ECG.",
       "sec": "invest"
      },
      {
       "t": "ECG for 24 hours",
       "tier": 1,
       "tat": 10,
       "a": "<b>2,400 extra beats; one run of 9 beats at 190.</b>",
       "k": "key",
       "why": "The number over a day counts: more than 500 is suspicious.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound, then MRI (abroad if needed)",
       "tier": 1,
       "tat": 40,
       "a": "<b>Right chamber wide, a part of the wall bulges and does not move; scar.</b>",
       "k": "key",
       "why": "A normal ultrasound does not exclude it.",
       "sec": "invest"
      },
      {
       "t": "Troponin, electrolytes, thyroid",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It excludes other reasons for the rhythm.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too little to drink?",
     "q": "He fainted at kilometre 30. Which detail speaks against 'too little to drink'?",
     "sec": "presentation",
     "teach": "DURING effort + no warning + family death = heart until the opposite is proved. Harmless faint: after stopping, with dizziness, sweating.",
     "options": [
      {
       "t": "It happened in the middle of running, without warning, and his brother died at 25",
       "ok": true,
       "why": "A harmless faint comes mostly after stopping, and announces itself.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, Bhutan note, presentation and scenarios"
      },
      {
       "t": "That it was hot",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Heat would rather speak for it."
      },
      {
       "t": "That he is slim",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It tells nothing about the cause."
      },
      {
       "t": "Nothing: runners faint",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This sentence stands before many deaths."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Athlete's heart",
     "q": "'The ECG is only an athlete's heart.' What do you say?",
     "sec": "invest",
     "teach": "Training: slow pulse, tall waves: normal. T upside down in V1–V3 at 24 + faint + extra beats: NOT. Think of this illness, then ultrasound, MRI, 24-h ECG.",
     "options": [
      {
       "t": "Slow pulse yes, but upside-down T waves in V1 to V3 with a faint need a full heart check",
       "ok": true,
       "why": "One must not explain away what one has not examined.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, glance, ddx and scenarios"
      },
      {
       "t": "Agreed: congratulations",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would run until he drops."
      },
      {
       "t": "The leads were surely mixed up, no repeat",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If in doubt one repeats it, and then believes it."
      },
      {
       "t": "Only a problem over 60",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It strikes young people, in sport above all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The marathon",
     "q": "The race of his life is in four weeks. What do you tell him?",
     "sec": "manage",
     "teach": "NO competition, no hard endurance sport for life: stretch tears weak cell joints, scar grows, rhythm triggers. Allowed: walking, light activity by the cardiologist.",
     "options": [
      {
       "t": "No racing any more: hard endurance sport feeds this illness, and can kill him",
       "ok": true,
       "why": "It is a loss. One must mourn it with him.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, glance, manage and pearls"
      },
      {
       "t": "One last race, with a doctor at the finish",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At kilometre 30 nobody would be there."
      },
      {
       "t": "Run, but drink more",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Water does not mend a scar."
      },
      {
       "t": "Sprint instead of marathon",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Sudden effort is just as dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "q": "Faint, short racing runs, wide right chamber. Which protection do you discuss?",
     "sec": "manage",
     "teach": "Bisoprolol 2.5–5 mg (pulse 54: carefully). Implanted defibrillator: after faint + runs: heart centre abroad, SOON. Until then monitored/not alone, family CPR. Racing: amiodarone, ablation.",
     "options": [
      {
       "t": "A beta-blocker, and an implanted defibrillator through a heart centre abroad, soon",
       "ok": true,
       "why": "Tablets lower the danger, only the device can end a stopped heart.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, Bhutan note and manage; doses STANDARD"
      },
      {
       "t": "Salt tablets and support stockings",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They help in a harmless faint."
      },
      {
       "t": "Only bisoprolol, and see him in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He has the signs of high danger."
      },
      {
       "t": "Flecainide without a look at his heart",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In a scarred heart it can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "Who and what else? Select all.",
     "sec": "manage",
     "teach": "Parents, brothers, sisters, children: ECG, ultrasound, 24-h ECG, gene test if his is found; repeat every 1–3 years, also if normal. Gene carriers: no endurance sport. Defibrillator at the sports ground.",
     "options": [
      {
       "t": "Examine his parents, brothers and sisters, even if they feel well",
       "ok": true,
       "why": "The first sign can be the last.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, invest, manage and scenarios"
      },
      {
       "t": "Repeat it every few years, even after a normal result",
       "ok": true,
       "why": "It often shows itself only after puberty.",
       "ref": "Arrhythmogenic cardiomyopathy chapter, populations; interval STANDARD"
      },
      {
       "t": "Teach his family to resuscitate",
       "ok": true,
       "why": "They are the ones who sleep beside him.",
       "ref": "Sudden cardiac death chapter, Bhutan note"
      },
      {
       "t": "Tell his sister that women do not get it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do, only often later."
      },
      {
       "t": "No one: do not frighten them",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Silence has already cost two of them their lives."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fainting DURING effort, or young deaths in the family: heart check before the next training.</b></li><li>Upside-down T waves in V1 to V3 with a faint are not 'athlete's heart'.</li><li>Hard endurance sport feeds this illness.</li><li>Beta-blocker, defibrillator, examine the family.</li></ul>"
  });
})();
