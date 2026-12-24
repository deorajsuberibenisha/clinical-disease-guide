/* Clinical Quest cases, set 495 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the question nobody asked.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "came-home-with-a-new-treatment-62m",
   "chapter": "immune-checkpoint-inhibitor-toxicity",
   "chapterTitle": "Immune checkpoint inhibitor toxicity (immune-related adverse events)",
   "title": "'It was not chemotherapy'",
   "teaser": "A 62-year-old man came home from treatment abroad. Now he has diarrhoea eight times a day. 'A traveller's bug,' says the clinic. On his card is a drug name nobody has looked up.",
   "specialty": "Oncology / Emergency",
   "hue": 112,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Card",
   "diagnosis": "Bowel inflamed by cancer immunotherapy",
   "patient": "Man, 62 years, 60 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "108",
    "BP": "104/62",
    "Temp": "37.6 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His own defence, let off the leash, is attacking his bowel. It can burst."
   },
   "objectives": [
    {
     "t": "Ask the one question",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Grade it, and act by the grade",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the silent organs",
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
   "intro": "<p>For six days he has had <b>watery, now bloody stools eight times a day</b>, and cramps. He was treated for <b>skin cancer abroad</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Treatment: name, last dose, 'immune'; stool by day and night, blood, food, antibiotics, fever, breath, headache, tiredness, thirst, weakness, eyelids",
       "a": "<b>Pembrolizumab, last dose five weeks ago; before that one stool a day; no antibiotics; nobody else ill; no headache; no breathlessness.</b>",
       "k": "key",
       "min": 1,
       "why": "It can begin weeks or even months after the last dose.",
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
       "t": "Belly, mouth, skin, eyes, lungs, muscles, eyelids",
       "a": "<b>Belly sore, soft, no guarding; dry; a faint rash; lungs clear; strength normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A hard belly would mean: it has burst.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool: culture, Clostridioides difficile, parasites; CMV if possible",
       "tier": 1,
       "tat": 30,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Infection must be excluded, but do not wait days for it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, potassium, liver, CRP",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 3.0; creatinine 1.4; liver normal; CRP 88.</b>",
       "k": "key",
       "why": "Potassium must be replaced.",
       "sec": "invest"
      },
      {
       "t": "TSH, CORTISOL, glucose, troponin, ECG",
       "tier": 1,
       "tat": 30,
       "a": "<b>TSH and cortisol normal; glucose 104; troponin normal.</b>",
       "k": "key",
       "why": "Before steroid: afterwards cortisol can no longer be read.",
       "sec": "invest"
      },
      {
       "t": "Camera of the lower bowel",
       "tier": 2,
       "tat": 40,
       "a": "<b>Red, bleeding lining.</b>",
       "k": "key",
       "why": "From grade 2 upwards, if quickly possible.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Which question makes the diagnosis?",
     "sec": "glance",
     "teach": "'Did you get immunotherapy (name ending in -mab; -nivo-, -pembro-, -ipi-)?' Any new sign in anyone who did: think of it first.",
     "options": [
      {
       "t": "'Which cancer drug did you get, and was it immunotherapy?'",
       "ok": true,
       "why": "Then diarrhoea has a completely different meaning.",
       "ref": "Checkpoint inhibitor chapter, glance and Bhutan note"
      },
      {
       "t": "'What did you eat on the plane?'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That was five weeks ago, and it is no longer the point."
      },
      {
       "t": "'Do you wash your hands?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not explain blood for six days."
      },
      {
       "t": "'Are you nervous?'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nerves do not make a bowel bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The grade",
     "q": "Seven more stools than usual each day, with blood. How serious is it, and what do you give?",
     "sec": "manage",
     "teach": "1: under 4 more. 2: 4–6 more: stop it, prednisolone 0.5–1 mg/kg. 3: 7 or more, or blood/hospital: methylprednisolone 1–2 mg/kg = 60–120 mg IV daily. (Grades by CTCAE.)",
     "options": [
      {
       "t": "Grade 3: admit him, methylprednisolone 60–120 mg IV a day, and no further immunotherapy",
       "ok": true,
       "why": "Without steroid the bowel can burst.",
       "ref": "Checkpoint inhibitor chapter, glance and manage; stool counts STANDARD (CTCAE)"
      },
      {
       "t": "Grade 1: rice water at home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At home he could die of a burst bowel."
      },
      {
       "t": "Ciprofloxacin for five days",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No germ is found, and time is lost."
      },
      {
       "t": "Loperamide in high doses",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hides the danger, and can widen the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Third day",
     "q": "After three days of steroid he is no better. What next?",
     "sec": "scenarios",
     "teach": "No better in 48–72 h: infliximab 5 mg/kg = 300 mg (TB and hepatitis B tests first, STANDARD) or vedolizumab. For the LIVER: mycophenolate, never infliximab.",
     "options": [
      {
       "t": "Infliximab, after checking TB and hepatitis B, and a surgeon informed",
       "ok": true,
       "why": "Waiting longer raises the danger of a burst bowel.",
       "ref": "Checkpoint inhibitor chapter, glance and manage; tests STANDARD"
      },
      {
       "t": "The same for two more weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The bowel would not last."
      },
      {
       "t": "Stop steroid, as it does not work",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The inflammation would flare up fully."
      },
      {
       "t": "Another dose of pembrolizumab",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This drug is the cause of his illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Silent organs",
     "multi": true,
     "q": "Which signs in people on this treatment are emergencies too? Select all.",
     "sec": "presentation",
     "teach": "Pituitary: headache, tired, low sodium/pressure: hydrocortisone. Heart: troponin, eyelids drooping: highest-dose steroid. Lungs: new breathlessness. Sugar crisis. Endocrine: replace for life.",
     "options": [
      {
       "t": "Headache, great tiredness and low sodium",
       "ok": true,
       "why": "The pituitary may have failed: give hydrocortisone.",
       "ref": "Checkpoint inhibitor chapter, scenarios and glance"
      },
      {
       "t": "Chest pain with drooping eyelids",
       "ok": true,
       "why": "Heart and muscles are attacked: often deadly.",
       "ref": "Checkpoint inhibitor chapter, scenarios"
      },
      {
       "t": "New breathlessness",
       "ok": true,
       "why": "Inflamed lungs: CT and steroid today.",
       "ref": "Checkpoint inhibitor chapter, glance and presentation"
      },
      {
       "t": "Mild itching without a rash",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Cream is enough, and treatment may go on."
      },
      {
       "t": "White hair",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "White hair from the treatment is harmless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "He is well after five days. How does steroid end?",
     "sec": "pearls",
     "teach": "Slowly over at least 4–6 weeks. Cotrimoxazole against lung infection, protect stomach and bones, watch sugar. Call the cancer clinic. Card always with him.",
     "options": [
      {
       "t": "Lower it slowly over at least four to six weeks, with protection against lung infection",
       "ok": true,
       "why": "If stopped too fast, it returns, often worse.",
       "ref": "Checkpoint inhibitor chapter, manage and pearls"
      },
      {
       "t": "Stop tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The inflammation is only sleeping."
      },
      {
       "t": "The full dose for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would do more harm than good."
      },
      {
       "t": "Halve it each day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would be gone within a week: much too fast."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ask everyone with cancer: did you get immunotherapy?</b></li><li>Every new sign can be its effect, even months later.</li><li>Stop it, steroid by grade, no better in 3 days: next step.</li><li>Cortisol before steroid. Lower slowly over weeks.</li></ul>"
  });

  add({
   "id": "nose-will-not-stop-bleeding-31m",
   "chapter": "acute-myeloid-leukaemia",
   "chapterTitle": "Acute myeloid leukaemia (AML)",
   "title": "The nosebleed that is not a nosebleed",
   "teaser": "On Friday evening a 31-year-old man has bled from nose and gums for two days. The film shows strange cells full of needles. 'Marrow on Monday,' it says. He may not see Monday.",
   "specialty": "Haematology",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before the Gene",
   "diagnosis": "Promyelocytic leukaemia (APL) with bleeding",
   "patient": "Man, 31 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "116",
    "BP": "106/62",
    "Temp": "37.9 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "It is the most curable leukaemia of all, for those who survive the first week."
   },
   "objectives": [
    {
     "t": "Recognise it in the film",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the vitamin-like drug tonight",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Hold the blood together",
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
   "intro": "<p>For three weeks he has been <b>pale and weak</b>. For two days <b>nose and gums have been bleeding</b>, and bruises come by themselves.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bleeding, headache, sight, stool, fever, weight, tablets, alcohol, chemicals, brothers and sisters",
       "a": "<b>No headache, sight normal; stool brown; mild fever for two days; no tablets or alcohol; two healthy sisters.</b>",
       "k": "key",
       "min": 1,
       "why": "Headache would be an alarm: bleeding in the head is the main cause of death.",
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
       "t": "Skin, gums, nodes, spleen, eyes, nerves, sites of puncture",
       "a": "<b>Tiny dots and plates of blue; blood oozes from the drip site; nodes and spleen not enlarged; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Oozing at the drip: clotting is falling apart (DIC).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and film",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 6.8; platelets 14,000; white cells 2.1; abnormal promyelocytes with bundles of needles (Auer rods).</b>",
       "k": "key",
       "why": "The film is enough to act. White cells may even be low.",
       "sec": "invest"
      },
      {
       "t": "INR, fibrinogen, D-dimer",
       "tier": 1,
       "tat": 20,
       "a": "<b>INR 1.9; fibrinogen 78 mg/dL; D-dimer very high.</b>",
       "k": "key",
       "why": "Under 150 he bleeds. Check every 6 hours at first.",
       "sec": "invest"
      },
      {
       "t": "Marrow and gene test (PML::RARA)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Positive, on Wednesday.</b>",
       "k": "key",
       "why": "It proves it, but nobody may wait for it.",
       "sec": "invest"
      },
      {
       "t": "Potassium, uric acid, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Uric acid 8.4; creatinine normal.</b>",
       "k": "key",
       "why": "Fluid and allopurinol protect the kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Friday evening",
     "q": "The film looks like APL. The gene test comes on Wednesday. What do you do tonight?",
     "sec": "glance",
     "teach": "ATRA 45 mg/m² a day in two doses (about 70 mg: 40 + 30 mg, STANDARD) at the first suspicion. If it turns out wrong, one stops: hardly any harm.",
     "options": [
      {
       "t": "Give ATRA tonight, on suspicion",
       "ok": true,
       "why": "It stops the bleeding tendency within days.",
       "ref": "AML chapter, glance, Bhutan note, manage and pearls; dose STANDARD"
      },
      {
       "t": "Wait for the gene",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Most early deaths happen in exactly these days."
      },
      {
       "t": "Marrow on Monday, then we will see",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could bleed into his head on Sunday."
      },
      {
       "t": "Pack the nose, and send him home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The nose is only the window."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hold it together",
     "multi": true,
     "q": "What do you give tonight against bleeding? Select all.",
     "sec": "scenarios",
     "teach": "Platelets: keep above 30–50 thousand. Fibrinogen above 150: cryoprecipitate or plasma. Red cells if Hb under 7. Check every 6 h. No heparin, no IM, no central line, no lumbar puncture (limits STANDARD).",
     "options": [
      {
       "t": "Platelets, to stay above 30,000–50,000",
       "ok": true,
       "why": "In this illness the usual limit of 10,000 is too low.",
       "ref": "AML chapter, manage and scenarios; limits STANDARD"
      },
      {
       "t": "Cryoprecipitate or plasma for fibrinogen",
       "ok": true,
       "why": "78 mg/dL cannot make a clot.",
       "ref": "AML chapter, manage and scenarios"
      },
      {
       "t": "Repeat the clotting tests every six hours",
       "ok": true,
       "why": "It is used up faster than you think.",
       "ref": "AML chapter; STANDARD"
      },
      {
       "t": "Heparin in full dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With fibrinogen of 78 he would bleed to death."
      },
      {
       "t": "Aspirin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It paralyses his last platelets."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day six",
     "q": "On day six he is breathless, has fever, has gained 5 kg, and white cells are 32. What is it?",
     "sec": "manage",
     "teach": "Differentiation syndrome: dexamethasone 10 mg twice daily at the FIRST suspicion (STANDARD). Exclude infection, treat it as well. ATRA is paused only in severe cases.",
     "options": [
      {
       "t": "The ripening cells flood the lungs: dexamethasone at once",
       "ok": true,
       "why": "The drug works, and this is its dangerous side.",
       "ref": "AML chapter, manage and drugs; dose STANDARD"
      },
      {
       "t": "Pneumonia only: antibiotics alone",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He needs them too, but without steroid he can die."
      },
      {
       "t": "Too much food",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "5 kg in six days is water."
      },
      {
       "t": "ATRA has failed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is a sign that it works."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another film",
     "q": "In another man: white cells 180, breathless, confused, Hb 6.5. What must you NOT do at once?",
     "sec": "pearls",
     "teach": "Blood is as thick as syrup. Red cells make it thicker: wait. First hydroxycarbamide 50–100 mg/kg (STANDARD), fluid, blood washing (not in APL).",
     "options": [
      {
       "t": "Give red cells quickly",
       "ok": true,
       "why": "They thicken his blood, and may block the brain.",
       "ref": "AML chapter, manage, scenarios and pearls"
      },
      {
       "t": "Fluid through the vein",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It thins the blood: do it."
      },
      {
       "t": "Hydroxycarbamide",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It quickly lowers the cells: do it."
      },
      {
       "t": "Call the specialist",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is right, and must happen at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word",
     "q": "His mother hears 'leukaemia', and asks whether to take him home to die. What do you say?",
     "sec": "manage",
     "teach": "APL: about 9 of 10 cured with ATRA + arsenic (STANDARD). The first two weeks are dangerous. Then months of treatment.",
     "options": [
      {
       "t": "'It is dangerous this week, and yet most people with this form are cured. Please let us treat him now'",
       "ok": true,
       "why": "Danger and hope, both in one sentence, and both true.",
       "ref": "AML chapter, glance and manage; cure rate STANDARD"
      },
      {
       "t": "'Yes, take him home'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be the death of a curable man."
      },
      {
       "t": "'He will surely be healed'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The first week can still kill him."
      },
      {
       "t": "'Speak with the ministry'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His mother needs an answer now, from you."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pale, bleeding, cells with needles: APL until proved otherwise.</b></li><li>ATRA tonight, before the gene test.</li><li>Platelets above 30–50 thousand, fibrinogen above 150.</li><li>Breathless and heavier in week one: dexamethasone.</li></ul>"
  });

  add({
   "id": "white-fingers-and-a-hard-face-47f",
   "chapter": "systemic-sclerosis",
   "chapterTitle": "Systemic sclerosis (scleroderma)",
   "title": "The headache of the woman with white fingers",
   "teaser": "A 47-year-old woman with tight skin has a new headache, and her pressure is 196. Creatinine rises after the first tablet. 'Stop it,' says the doctor. This would cost her both kidneys.",
   "specialty": "Rheumatology / Nephrology",
   "hue": 236,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep the ACE",
   "diagnosis": "Kidney crisis in systemic sclerosis (scleroderma)",
   "patient": "Woman, 47 years, 50 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "196/114",
    "Pulse": "98",
    "SpO2": "95%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated, she needs dialysis within weeks, or dies."
   },
   "objectives": [
    {
     "t": "Recognise the crisis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the one drug that saves",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remember lungs, heart and fingers",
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
   "intro": "<p>For a year her <b>fingers have turned white in the cold and her skin has become tight</b>. For four days she has had <b>headache and blurred sight</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Raynaud, skin, how fast, steroid dose, usual pressure, urine, breath, cough, swallowing, heartburn, fingertips, fits, pregnancy, tablets",
       "a": "<b>Skin tight up to the upper arms within a year; prednisolone 40 mg for five weeks for sore joints; usual pressure 112/70; little urine; heartburn; breathless on stairs; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Fast skin disease + prednisolone over 15 mg: the two great triggers.",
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
       "t": "Hands, face, mouth opening, nails, lungs, heart, back of the eye, nerves, legs",
       "a": "<b>Hard skin, small mouth, pitted fingertips; fine crackles below on both sides; bleeding at the back of the eye; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Crackles like velcro: the lungs are affected as well.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, potassium, urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>2.4 mg/dL (0.7 two months ago); little protein, few cells.</b>",
       "k": "key",
       "why": "In lupus or ANCA disease the urine would be full of cells.",
       "sec": "invest"
      },
      {
       "t": "Blood count, film, LDH",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 8.9; platelets 92,000; broken red cells.</b>",
       "k": "key",
       "why": "Red cells are torn in the narrow kidney vessels.",
       "sec": "invest"
      },
      {
       "t": "Lung CT, lung function, heart ultrasound",
       "tier": 3,
       "tat": 45,
       "a": "<b>Scarring at the bottom; moderate loss; lung pressure normal.</b>",
       "k": "key",
       "why": "It should have been done at diagnosis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Tight skin, new pressure of 196, creatinine 2.4, broken red cells. What is it?",
     "sec": "presentation",
     "teach": "Renal crisis. New pressure over 140/90 or 30 above usual in anyone with scleroderma: today. (In a tenth pressure is normal: STANDARD.)",
     "options": [
      {
       "t": "A kidney crisis of systemic sclerosis",
       "ok": true,
       "why": "Kidney vessels close, and the pressure shoots up.",
       "ref": "Systemic sclerosis chapter, glance, presentation and scenarios"
      },
      {
       "t": "Ordinary high pressure",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It was 112/70 two months ago."
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not raise creatinine."
      },
      {
       "t": "Stress",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not tear red cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The one drug",
     "q": "Which drug saves the kidneys?",
     "sec": "manage",
     "teach": "Captopril 6.25–12.5 mg, up every 6–8 h (STANDARD). Goal: 20 mmHg lower per day, normal within 72 h. Not too fast.",
     "options": [
      {
       "t": "Captopril, a small dose at once, raised every few hours",
       "ok": true,
       "why": "Since ACE inhibitors most patients survive, before that hardly any.",
       "ref": "Systemic sclerosis chapter, glance, manage and scenarios; steps STANDARD"
      },
      {
       "t": "Metoprolol",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It worsens the white fingers, and does not reach the cause."
      },
      {
       "t": "Furosemide alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It activates the very hormone that drives the crisis."
      },
      {
       "t": "Methylprednisolone 1 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could make the crisis deadly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Creatinine rises",
     "q": "On day two pressure is 150, but creatinine is 3.1. 'Stop captopril,' says a colleague. What do you do?",
     "sec": "pearls",
     "teach": "GO ON, even up to dialysis and during it. Many get off dialysis again within 6–18 months (STANDARD). Watch potassium.",
     "options": [
      {
       "t": "Go on with it, watch potassium, and add amlodipine if needed",
       "ok": true,
       "why": "This is the one crisis in which it must stay.",
       "ref": "Systemic sclerosis chapter, pearls and scenarios"
      },
      {
       "t": "Stop it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The vessels would close completely."
      },
      {
       "t": "Halve it, and wait a week",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Pressure would shoot up again."
      },
      {
       "t": "Change to ibuprofen",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would destroy what is left of her kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prednisolone",
     "q": "She takes 40 mg prednisolone for her joints. What about it?",
     "sec": "pearls",
     "teach": "Over 15 mg can trigger the crisis. Lower quickly but not suddenly (5 weeks: the adrenals sleep). Joints/skin/lungs: mycophenolate.",
     "options": [
      {
       "t": "Lower it to below 15 mg in steps, and use mycophenolate instead",
       "ok": true,
       "why": "It probably triggered the crisis. Suddenly stopping would be dangerous too.",
       "ref": "Systemic sclerosis chapter, manage and pearls; steps STANDARD"
      },
      {
       "t": "Raise it to 80 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "High doses feed the crisis in her kidneys."
      },
      {
       "t": "Stop it today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "After five weeks her body cannot do without."
      },
      {
       "t": "It does not matter",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is one of the main triggers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The whole body",
     "multi": true,
     "q": "She survives. What belongs to her care from now on? Select all.",
     "sec": "invest",
     "teach": "Home pressure daily, lungs: function every 3–6 months at first, heart ultrasound yearly, nifedipine for fingers, gloves, no smoking, omeprazole, moist skin, exercises for hands and mouth.",
     "options": [
      {
       "t": "Lung function and heart ultrasound regularly",
       "ok": true,
       "why": "Lungs and heart now decide about her life.",
       "ref": "Systemic sclerosis chapter, glance, invest and pearls"
      },
      {
       "t": "Measure pressure at home, and call if it rises",
       "ok": true,
       "why": "A crisis can be caught within a day.",
       "ref": "Systemic sclerosis chapter, Bhutan note"
      },
      {
       "t": "Warm gloves, nifedipine and no smoking",
       "ok": true,
       "why": "Warmth and open vessels save her fingertips.",
       "ref": "Systemic sclerosis chapter, manage"
      },
      {
       "t": "Cut off the white fingers",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Warmth and drugs can save them."
      },
      {
       "t": "A pregnancy at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "First the disease must be quiet, and drugs changed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Scleroderma + new high pressure = kidney crisis, today.</b></li><li>Captopril, raise it, and go on even if creatinine rises.</li><li>Prednisolone over 15 mg can trigger it.</li><li>Lungs and heart: check from the first day.</li></ul>"
  });

  add({
   "id": "someone-else-answers-19f",
   "chapter": "human-trafficking",
   "chapterTitle": "Human trafficking: recognition and response in health care",
   "title": "He answers for her",
   "teaser": "A 19-year-old woman with a burned hand says nothing. A man answers every question. He has her papers in his pocket, and looks at his watch.",
   "specialty": "Emergency / Social medicine",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Closed Door",
   "diagnosis": "Signs of human trafficking",
   "patient": "Woman, 19 years, 41 kg",
   "setting": "Regional hospital emergency room near the border",
   "vitals": {
    "Pulse": "104",
    "BP": "98/60",
    "Temp": "37.2 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Perhaps this is the only time she will ever sit in front of someone who can help."
   },
   "objectives": [
    {
     "t": "Notice the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Win a moment alone, safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Help without taking away her choice",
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
   "intro": "<p>Her <b>right hand was burned five days ago</b>. The companion says, 'She works in our kitchen. <b>She does not speak.</b>'</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "First only general questions in his presence; ALONE, with a trained interpreter: sleep, food, papers, pay, may she leave, is she afraid, pain, periods, sex against her will",
       "a": "<b>Alone: works 16 hours, sleeps in the store, no pay for eight months, passport taken away; 'He says I have debts.' The cook held her hand to the pot. Period six weeks late.</b>",
       "k": "key",
       "min": 1,
       "why": "Do not press. She decides how much she tells.",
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
       "t": "Burn, older marks, weight, teeth, belly, infections: with her consent, by a woman, step by step",
       "a": "<b>Deep burn 2%, infected edge; round old scars on the back; very thin.</b>",
       "k": "key",
       "min": 1,
       "why": "Describe and draw exactly what you see. Photos only if she agrees.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, HIV, hepatitis B, syphilis, TB: each explained, each with consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pregnancy test positive; the others negative.</b>",
       "k": "key",
       "why": "Tell her the result ALONE, not in his presence.",
       "sec": "invest"
      },
      {
       "t": "Tetanus vaccine: known?",
       "tier": 1,
       "tat": 5,
       "a": "<b>Unknown: given.</b>",
       "k": "key",
       "why": "Every burn is a wound that tetanus can enter.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "multi": true,
     "q": "What makes you prick up your ears? Select all.",
     "sec": "glance",
     "teach": "Someone answers, holds papers, does not leave; late with an injury; story does not fit; fear, no address; repeated STIs/pregnancies; work injuries.",
     "options": [
      {
       "t": "He answers every question, and does not leave her side",
       "ok": true,
       "why": "Control is the core of it.",
       "ref": "Human trafficking chapter, glance"
      },
      {
       "t": "He keeps her papers",
       "ok": true,
       "why": "Without papers she cannot leave.",
       "ref": "Human trafficking chapter, glance"
      },
      {
       "t": "A deep burn, shown only after five days",
       "ok": true,
       "why": "Someone decided that it could wait.",
       "ref": "Human trafficking chapter, glance and presentation; delay STANDARD"
      },
      {
       "t": "She is young",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Many healthy young people come here."
      },
      {
       "t": "She works in a kitchen",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A job in a kitchen alone is no sign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alone",
     "q": "How do you see her alone without warning him?",
     "sec": "scenarios",
     "teach": "Rule for everyone: 'Burns are examined alone here.' Or X-ray, urine sample. Calm, friendly. Security near, unseen. If he refuses: do not fight.",
     "options": [
      {
       "t": "'Here we examine every patient alone first. Please register over there meanwhile'",
       "ok": true,
       "why": "It sounds like routine, and puts nobody in danger.",
       "ref": "Human trafficking chapter, scenarios and glance"
      },
      {
       "t": "'I suspect you of a crime. Get out!'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would leave with her, for ever."
      },
      {
       "t": "Ask her in front of him whether he hits her",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has to say no, and pays for it at home."
      },
      {
       "t": "Leave it: it is none of our business",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is exactly our business."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The interpreter",
     "q": "She speaks another language. Who translates?",
     "sec": "pearls",
     "teach": "Trained, neutral, by telephone if needed, not from her village or circle. Never the companion.",
     "options": [
      {
       "t": "A trained interpreter who does not know either of them, by telephone if necessary",
       "ok": true,
       "why": "Only then does she hear your words, and you hers.",
       "ref": "Human trafficking chapter, glance and pearls"
      },
      {
       "t": "The companion",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would translate what suits him."
      },
      {
       "t": "Another patient from the waiting room",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The stranger might be his cousin, or his friend."
      },
      {
       "t": "Nobody: signs are enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For this talk they are not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What she wants",
     "q": "Alone she says, 'I am afraid. Please do not call anyone yet.' She is 19, clear in mind. What do you do?",
     "sec": "scenarios",
     "teach": "Adult + clear: she decides, unless life is in immediate danger. Offer: admission (safe, natural reason), RENEW, protection unit, NCWC. Number hidden, easy to remember. UNDER 18: always child protection.",
     "options": [
      {
       "t": "Believe her, offer a stay for the burn, explain her options, and go at her pace",
       "ok": true,
       "why": "The admission is real and safe, and gives her time.",
       "ref": "Human trafficking chapter, Bhutan note, scenarios and glance; admission STANDARD"
      },
      {
       "t": "Call the police against her will, with him outside the door",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She could lose the only trust she has, and be in danger."
      },
      {
       "t": "Then there is nothing we can do: discharge",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A hidden number and a bed are already very much."
      },
      {
       "t": "Press until she tells everything",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It wounds her again, and she falls silent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Care",
     "q": "What does she need medically now?",
     "sec": "manage",
     "teach": "Burn: clean, dress, pain relief, surgeon, tetanus, antibiotic as infected. Pregnancy: tell her alone, all options open, no pressure. After forced sex within 72 h/5 days: HIV protection, emergency contraception. Notes locked: he must not read them.",
     "options": [
      {
       "t": "Good treatment of the burn and pain, a calm private talk about the pregnancy, and notes he cannot see",
       "ok": true,
       "why": "Good medicine is the first safe thing she experiences.",
       "ref": "Human trafficking chapter, invest, manage and drugs; details STANDARD"
      },
      {
       "t": "Tell the companion about the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could put her life in danger."
      },
      {
       "t": "Only a bandage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Wound, fear and pregnancy would be left alone."
      },
      {
       "t": "A calming injection",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It takes away her voice again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Someone answers for the patient, keeps the papers, does not leave: see her alone.</b></li><li>Routine as a reason. A trained interpreter.</li><li>An adult decides. Under 18: always child protection.</li><li>RENEW, protection unit, NCWC. Notes are secret.</li></ul>"
  });

  add({
   "id": "yellow-after-the-fourth-infusion-56m",
   "chapter": "non-hodgkin-lymphoma",
   "chapterTitle": "Non-Hodgkin lymphoma (DLBCL and follicular lymphoma)",
   "title": "The nodes are gone, the eyes are yellow",
   "teaser": "After four cycles the lumps of a 56-year-old man have disappeared. Now his eyes are yellow. 'The tumour is in the liver,' whispers the family. Nobody can find one test in his file.",
   "specialty": "Oncology / Hepatology",
   "hue": 66,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Test Before",
   "diagnosis": "Hepatitis B woken by lymphoma treatment",
   "patient": "Man, 56 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "92",
    "BP": "116/72",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The lymphoma is curable. An overlooked virus could kill him first."
   },
   "objectives": [
    {
     "t": "Find the forgotten test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the virus today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it in the next patient",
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
   "intro": "<p>He is being treated for <b>lymphoma with R-CHOP</b>. For a week he has been <b>tired, sick and yellow</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drugs, last cycle, hepatitis B in the family, tests before treatment, alcohol, paracetamol, herbs, fever, itching, stool colour, mother",
       "a": "<b>Fourth cycle three weeks ago, with rituximab and prednisolone; mother died of liver cancer; 'I was never tested'; no alcohol; no herbs; stool brown.</b>",
       "k": "key",
       "min": 1,
       "why": "A mother with liver cancer: he may have carried the virus since birth.",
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
       "t": "Awareness, flapping hands, skin, nodes, liver, spleen, belly water",
       "a": "<b>Clear, no flapping; yellow; NO nodes left; liver a bit sore; no belly water.</b>",
       "k": "key",
       "min": 1,
       "why": "Nodes gone: the lymphoma is not the reason. No flapping: not yet liver failure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ALT, bilirubin, INR, glucose",
       "tier": 1,
       "tat": 20,
       "a": "<b>ALT 1,460; bilirubin 9.2; INR 1.6; glucose 92.</b>",
       "k": "key",
       "why": "INR shows the strength of the liver. It must be checked every day now.",
       "sec": "invest"
      },
      {
       "t": "HBsAg, anti-HBc, HBV DNA",
       "tier": 1,
       "tat": 30,
       "a": "<b>HBsAg positive; DNA very high.</b>",
       "k": "key",
       "why": "The missing test, four months too late.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the liver",
       "tier": 1,
       "tat": 20,
       "a": "<b>No tumour, bile ducts normal.</b>",
       "k": "key",
       "why": "It takes away the family's fear.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis A, C and E",
       "tier": 2,
       "tat": 30,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It excludes the other liver viruses.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What happened",
     "q": "Nodes gone, ALT 1,460, HBsAg positive. What has happened?",
     "sec": "scenarios",
     "teach": "Rituximab + steroid switch off the defence: the sleeping virus multiplies, then the returning defence attacks the liver.",
     "options": [
      {
       "t": "Treatment woke a sleeping hepatitis B virus",
       "ok": true,
       "why": "Rituximab takes away the cells that kept it quiet.",
       "ref": "Lymphoma chapter, scenarios and pearls"
      },
      {
       "t": "The lymphoma is in the liver",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The nodes are gone, and the ultrasound is clean."
      },
      {
       "t": "Gallstones",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The bile ducts are normal."
      },
      {
       "t": "Normal effect of chemotherapy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "ALT of 1,460 is never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What does he get today?",
     "sec": "manage",
     "teach": "Tenofovir 300 mg (or entecavir) at once, without waiting for DNA. Kidneys checked. Chemotherapy paused. INR daily; confusion or rising INR: transplant centre. No stopping of prednisolone suddenly (STANDARD).",
     "options": [
      {
       "t": "Tenofovir (or entecavir) at once, pause chemotherapy, and check INR daily",
       "ok": true,
       "why": "Each day without it lets the virus multiply further.",
       "ref": "Lymphoma chapter, Bhutan note and pearls; drug choice STANDARD"
      },
      {
       "t": "The fifth cycle, on time",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could kill him within weeks."
      },
      {
       "t": "Wait for the DNA result",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The surface test and ALT are enough to begin."
      },
      {
       "t": "Interferon",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "In such a sick liver it is dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "In a new patient a needle sample of a neck node says 'lymphoma likely'. Is it enough to start treatment?",
     "sec": "pearls",
     "teach": "No: a whole node or core. The type decides: DLBCL R-CHOP × 6; follicular with few signs: watch; Burkitt: at once. TB can look the same.",
     "options": [
      {
       "t": "No: a whole node or a core is needed to know the type, and to exclude TB",
       "ok": true,
       "why": "Watching or chemotherapy: the type decides.",
       "ref": "Lymphoma chapter, glance, Bhutan note, invest and pearls"
      },
      {
       "t": "Yes, all lymphomas get the same",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Some need no treatment for years, others need it tonight."
      },
      {
       "t": "Yes, and TB drugs as well",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It mixes up two diseases, and proves none."
      },
      {
       "t": "No, wait until it grows",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "An aggressive form could double within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before R-CHOP",
     "multi": true,
     "q": "What must be done before the first R-CHOP? Select all.",
     "sec": "invest",
     "teach": "HBsAg + anti-HBc, HIV, hepatitis C; echo; uric acid, LDH, creatinine; allopurinol + fluid; fertility talk; PET/CT. HBsAg or anti-HBc positive: tenofovir from before until 12–18 months after (STANDARD).",
     "options": [
      {
       "t": "HBsAg AND anti-HBc",
       "ok": true,
       "why": "A person with anti-HBc alone can also relapse.",
       "ref": "Lymphoma chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Heart ultrasound",
       "ok": true,
       "why": "Doxorubicin can weaken the heart.",
       "ref": "Lymphoma chapter, invest"
      },
      {
       "t": "Allopurinol and fluid with a large tumour",
       "ok": true,
       "why": "Dying cells flood the kidneys.",
       "ref": "Lymphoma chapter, drugs and manage"
      },
      {
       "t": "A liver biopsy in everyone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A blood test is enough for this question."
      },
      {
       "t": "Nothing: speed is all",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A blood test takes 30 minutes, and saves lives."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The talk",
     "q": "The missing test was our mistake. What do you tell him?",
     "sec": "pearls",
     "teach": "Tell him honestly, today: what happened, what it means, what you do, that you are sorry. Report. Checklist: no rituximab without HBsAg/anti-HBc. Test his family, vaccinate.",
     "options": [
      {
       "t": "'A test was missed before treatment. I am sorry. This is what we are doing now, and how we prevent it for others'",
       "ok": true,
       "why": "Honesty keeps trust, and helps the next patient.",
       "ref": "Lymphoma chapter, pearls; disclosure STANDARD"
      },
      {
       "t": "'It could not have been foreseen'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is untrue, and he will find out."
      },
      {
       "t": "'You should have told us about your mother'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Asking and testing was our task."
      },
      {
       "t": "Say nothing, and write it in the file",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has a right to know what happened to him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before rituximab: HBsAg and anti-HBc, in everyone.</b></li><li>Positive: tenofovir before, during and long after.</li><li>Yellow under treatment: think of hepatitis B, treat today.</li><li>A whole node, not a needle, before treatment.</li></ul>"
  });
})();
