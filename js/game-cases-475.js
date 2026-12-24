/* Clinical Quest cases, set 475 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: children, mothers and time.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "will-not-walk-anymore-4m",
   "chapter": "acute-lymphoblastic-leukaemia",
   "chapterTitle": "Acute lymphoblastic leukaemia (ALL)",
   "title": "He asks to be carried",
   "teaser": "A four-year-old boy has asked to be carried for three weeks. A clinic says 'arthritis', and has a steroid tablet ready. He is pale, with small bruises.",
   "specialty": "Paediatric haematology",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Count Before Steroid",
   "diagnosis": "Acute lymphoblastic leukaemia",
   "patient": "Boy, 4 years, 15 kg",
   "setting": "District hospital child clinic",
   "vitals": {
    "Temp": "38.3 °C",
    "Pulse": "136",
    "RR": "26",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One wrong tablet could hide the disease and damage his kidneys."
   },
   "objectives": [
    {
     "t": "Do the count before the steroid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the emergencies",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the family true hope",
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
   "intro": "<p>For three weeks he has <b>leg pain at night</b> and wants to be carried. He is <b>pale and tired</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain pattern, night, fever, bleeding, infections, weight, breath lying flat, family, medicines taken",
       "a": "<b>Pain wakes him; fever on and off; nose bleeds; bruises without falls; breathes well lying flat; no medicines yet.</b>",
       "k": "key",
       "min": 1,
       "why": "Bone pain that wakes a child is never 'growing pains' until the blood count is seen.",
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
       "t": "Colour, skin, nodes, liver and spleen, joints, chest, testicles, eyes",
       "a": "<b>Very pale; pin-point red spots on the shins; nodes in neck and armpits; liver 4 cm, spleen 5 cm; joints not swollen; chest clear; testicles normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain with normal joints points to the bone marrow.",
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
       "a": "<b>Haemoglobin 6.1 g/dL; platelets 14,000; white cells 38,000, mostly blasts.</b>",
       "k": "key",
       "why": "This single cheap test makes the diagnosis likely in 30 minutes.",
       "sec": "invest"
      },
      {
       "t": "Potassium, phosphate, calcium, uric acid, creatinine",
       "tier": 1,
       "tat": 25,
       "a": "<b>Uric acid 8.9 mg/dL; the rest normal.</b>",
       "k": "key",
       "why": "Cancer cells already break down. Know this before any treatment.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>No mass in the middle of the chest.</b>",
       "k": "key",
       "why": "Always before any sedation: a mass can close the windpipe.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "The steroid is ready for 'arthritis'. What do you say?",
     "sec": "pearls",
     "teach": "No steroid before a blood count and film. It hides leukaemia, makes the cancer harder to classify, and can start tumour lysis.",
     "options": [
      {
       "t": "Not before a blood count and film",
       "ok": true,
       "why": "A steroid could hide the leukaemia and flood his kidneys.",
       "ref": "ALL chapter, pearls and Bhutan note"
      },
      {
       "t": "Give it: it helps pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The pain would go, and the diagnosis with it."
      },
      {
       "t": "Give half",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Even a small dose can blur the picture."
      },
      {
       "t": "Give it, and test next month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Weeks would be lost while the leukaemia grows."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name",
     "q": "Pale, bruised, big spleen, blasts on the film. What is most likely at four?",
     "sec": "glance",
     "teach": "Acute lymphoblastic leukaemia: peak 2–5 years. Marrow test confirms it. Not ITP: there only the platelets are low, and the child is well.",
     "options": [
      {
       "t": "Acute lymphoblastic leukaemia",
       "ok": true,
       "why": "Blasts, and three failing cell lines, in the peak age.",
       "ref": "ALL chapter, glance"
      },
      {
       "t": "ITP",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not cause anaemia, bone pain or a big spleen."
      },
      {
       "t": "Iron deficiency",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not lower platelets or put blasts in the blood."
      },
      {
       "t": "Child abuse, as he has bruises",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Always think of it, but the count explains these bruises."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "multi": true,
     "q": "What does he need today, before the transfer? Select all.",
     "sec": "presentation",
     "teach": "Fever + leukaemia = blood culture and antibiotic within one hour. Platelets if bleeding or very low. Fluid and allopurinol. No injections into muscle, no ibuprofen.",
     "options": [
      {
       "t": "Blood culture, and a broad IV antibiotic within an hour",
       "ok": true,
       "why": "His white cells are mostly blasts, which do not fight germs.",
       "ref": "ALL chapter, manage (support); timing STANDARD"
      },
      {
       "t": "Fluid and allopurinol",
       "ok": true,
       "why": "They protect the kidneys from uric acid.",
       "ref": "ALL chapter, scenarios and drugs"
      },
      {
       "t": "Platelets before the journey if he bleeds",
       "ok": true,
       "why": "14,000 is too few to stop a big bleed.",
       "ref": "ALL chapter; STANDARD"
      },
      {
       "t": "Ibuprofen for the leg pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It stops the few platelets from working."
      },
      {
       "t": "A vaccine injection, as he is due",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Live vaccines are forbidden, and the muscle would bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cannot lie flat",
     "q": "Another child, 11 years old, has swollen neck veins and coughs when lying down. His lymph nodes are large. Someone plans sedation for a biopsy. What do you do?",
     "sec": "scenarios",
     "teach": "Mass in the chest pressing on the windpipe. No sedation or anaesthetic. Sit up, chest X-ray, urgent oncology. Take the easiest sample: blood.",
     "options": [
      {
       "t": "No sedation: sit him up, chest X-ray, and call oncology now",
       "ok": true,
       "why": "Relaxed muscles let the mass close his windpipe.",
       "ref": "ALL chapter, scenarios and pearls"
      },
      {
       "t": "Light sedation, lying flat",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could stop breathing, and no tube may pass."
      },
      {
       "t": "Cough syrup",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The mass is pressing on his airway."
      },
      {
       "t": "Biopsy next month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could suffocate this week."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The parents",
     "q": "The mother whispers, 'Will he die?' What do you say?",
     "sec": "glance",
     "teach": "Truth with hope: more than 90% of children are cured with full treatment, which takes 2–3 years. The great danger is stopping halfway.",
     "options": [
      {
       "t": "'It is serious, but with full treatment more than nine in ten children are cured. We will go step by step'",
       "ok": true,
       "why": "It is true, and it helps her to stay the course.",
       "ref": "ALL chapter, glance and manage"
      },
      {
       "t": "'There is nothing to be done'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is false, and would cost his life."
      },
      {
       "t": "'It is only weak blood'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She will feel betrayed, and may not go for treatment."
      },
      {
       "t": "'Ask in the capital'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She needs an answer from you now."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Night bone pain, pale, bruised: blood count and film today.</b></li><li>Never a steroid before the count.</li><li>Fever with leukaemia: antibiotic within the hour.</li><li>More than 90% of children are cured. Help the family to stay.</li></ul>"
  });

  add({
   "id": "one-white-pupil-photo-18mo",
   "chapter": "retinoblastoma",
   "chapterTitle": "Retinoblastoma",
   "title": "The white eye in the photograph",
   "teaser": "A father shows a birthday photo of his 18-month-old daughter. One eye shines red, the other white. 'The camera is bad, isn't it?' he asks.",
   "specialty": "Ophthalmology / Paediatrics",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Photo Can Save",
   "diagnosis": "Retinoblastoma",
   "patient": "Girl, 18 months, 10 kg",
   "setting": "Health centre vaccination day",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "112",
    "RR": "26",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A cancer in the eye can reach the brain while the child still plays."
   },
   "objectives": [
    {
     "t": "Take a white pupil seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Refer within the same week",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the life first, then the eye, then sight",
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
   "intro": "<p>In every photo with a flash <b>one of her pupils is white</b>. She is otherwise <b>happy and well</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "First noticed, squint, redness, pain, sight, birth, family eye disease or lost eye, brothers and sisters",
       "a": "<b>Seen for two months; one eye began to turn inwards a month ago; no redness or pain; born at term; the father's brother lost an eye as a child; a baby brother of three weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "The uncle's lost eye and the new baby are the two most important facts.",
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
       "t": "Red reflex in a dark room, eye position, following, front of the eye, bulging, nodes",
       "a": "<b>Right eye: red. Left eye: white. Left eye turns in; does not follow with the left; not red; no bulging; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "No bulging is good: the tumour may still be inside the eye.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Eye specialist: examination under anaesthesia and ultrasound of the eye",
       "tier": 1,
       "tat": 60,
       "a": "<b>A white mass with chalk spots fills half of the left eye; right eye clear.</b>",
       "k": "key",
       "why": "Chalk in a small child's eye is almost diagnostic.",
       "sec": "invest"
      },
      {
       "t": "MRI of eyes and brain",
       "tier": 1,
       "tat": 60,
       "a": "<b>Nerve of the eye clear; brain normal.</b>",
       "k": "key",
       "why": "MRI, not CT: radiation is dangerous for children who carry this gene.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The father's question",
     "q": "'The camera is bad, isn't it?' What do you answer?",
     "sec": "pearls",
     "teach": "A white pupil = retinoblastoma until proved otherwise. Test the red reflex in a dark room now. Refer in the same week.",
     "options": [
      {
       "t": "'It may be serious. I will look now, and an eye specialist must see her this week'",
       "ok": true,
       "why": "A photo like this has saved many children.",
       "ref": "Retinoblastoma chapter, glance and pearls"
      },
      {
       "t": "'Yes, buy a new phone'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She could lose her life by this sentence."
      },
      {
       "t": "'We will look again at two years'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Six months can take it from the eye into the brain."
      },
      {
       "t": "'Give her carrots'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "No food can treat a tumour of the eye."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another door",
     "q": "Which other sign in a small child also needs a full look at the back of the eye?",
     "sec": "pearls",
     "teach": "A new squint. Second most common sign of this tumour. Never give glasses or patches before the back of the eye has been seen.",
     "options": [
      {
       "t": "A new squint",
       "ok": true,
       "why": "An eye that does not see begins to wander.",
       "ref": "Retinoblastoma chapter, glance and pearls"
      },
      {
       "t": "Long eyelashes",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Long lashes are a normal family trait."
      },
      {
       "t": "Sneezing in bright light",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is a harmless reflex in many people."
      },
      {
       "t": "Tears while crying",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Tears while crying are quite normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hard choice",
     "q": "The tumour fills half the eye, and there is no sight. The specialist advises removal. The family refuses. What do you do?",
     "sec": "scenarios",
     "teach": "Inside the eye: nearly always curable. Outside: often deadly. Explain, show an artificial eye, introduce a survivor's family, keep the door open, act fast.",
     "options": [
      {
       "t": "Explain that it saves her life, show an artificial eye, and let them meet a survivor's family",
       "ok": true,
       "why": "Fear shrinks when they see a playing child.",
       "ref": "Retinoblastoma chapter, scenarios and glance"
      },
      {
       "t": "Accept it, and close the file",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would probably die of it."
      },
      {
       "t": "Threaten them",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They would run away, and not return."
      },
      {
       "t": "Promise that drops will cure it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is false, and costs weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The baby",
     "q": "The healthy baby brother is three weeks old. What does he need?",
     "sec": "populations",
     "teach": "Eye examinations from birth, again and again, or a gene test (RB1). Tiny tumours can be treated with laser, and sight is saved.",
     "options": [
      {
       "t": "An eye specialist now, with repeated examinations, and a gene test if possible",
       "ok": true,
       "why": "Found early, his eyes and sight can be saved.",
       "ref": "Retinoblastoma chapter, populations"
      },
      {
       "t": "Nothing: he looks normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So did his sister at that age."
      },
      {
       "t": "A CT scan each month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Radiation raises the risk of other cancers in gene carriers."
      },
      {
       "t": "A look when he goes to school",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It would be years too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later years",
     "multi": true,
     "q": "She is cured. What must be remembered for life? Select all.",
     "sec": "populations",
     "teach": "Watch the other eye, protect it with glasses, avoid radiation, look out for bone pain or lumps (second cancers), genetic advice before having children.",
     "options": [
      {
       "t": "Regular checks and protection of the other eye",
       "ok": true,
       "why": "It is her only seeing eye.",
       "ref": "Retinoblastoma chapter, populations; protection STANDARD"
      },
      {
       "t": "Avoid radiation, and have any bone pain or lump examined",
       "ok": true,
       "why": "The gene also raises the risk of other cancers.",
       "ref": "Retinoblastoma chapter, populations and complications"
      },
      {
       "t": "Genetic advice when she wants children",
       "ok": true,
       "why": "Half of them could carry the gene, if she does.",
       "ref": "Retinoblastoma chapter, manage; inheritance STANDARD"
      },
      {
       "t": "No school, as she has one eye",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Children with one eye learn and play like others."
      },
      {
       "t": "No more follow-up",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "New tumours can appear in the other eye."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White pupil in a photo: eye specialist this week.</b></li><li>A new squint also needs a look at the back of the eye.</li><li>Inside the eye it is curable. Outside it often kills.</li><li>Examine brothers and sisters.</li></ul>"
  });

  add({
   "id": "found-while-bathing-3m",
   "chapter": "wilms-tumour",
   "chapterTitle": "Wilms tumour (nephroblastoma)",
   "title": "Found while bathing",
   "teaser": "While washing her three-year-old son, a mother feels a smooth lump in his side. He is playing and eats well. Five staff members want to feel it.",
   "specialty": "Paediatric oncology / Surgery",
   "hue": 140,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Gentle Hand",
   "diagnosis": "Wilms tumour of the kidney",
   "patient": "Boy, 3 years, 14 kg",
   "setting": "District hospital",
   "vitals": {
    "BP": "132/92",
    "Pulse": "108",
    "Temp": "36.9 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Rough hands can burst it and spread the cancer."
   },
   "objectives": [
    {
     "t": "Examine once, gently",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the clues around it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the family a reason to stay",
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
   "intro": "<p>His mother felt a <b>smooth lump in his left side</b> in the bath. He is <b>well and playing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Found when, pain, urine colour, fever, weight, bowels, birth, family, eyes, one side bigger",
       "a": "<b>Yesterday; no pain; pink urine once last week; no fever; no weight loss; born normal; no family cancer.</b>",
       "k": "key",
       "min": 1,
       "why": "Pink urine points to the kidney.",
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
       "t": "One gentle examination: lump, does it cross the middle; pressure; eyes (iris), testicles, both sides of the body, nodes",
       "a": "<b>Smooth firm lump on the left, not crossing the middle; BP 132/92; both irises present; left scrotum has swollen veins; both sides equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen veins on the left can mean that the tumour presses on the kidney vein.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the belly",
       "tier": 1,
       "tat": 25,
       "a": "<b>9 cm solid mass from the left kidney; right kidney normal; no clot in the great vein.</b>",
       "k": "key",
       "why": "It names the organ, and checks the other kidney.",
       "sec": "invest"
      },
      {
       "t": "Urine and blood: creatinine, count, clotting, urine catecholamines",
       "tier": 1,
       "tat": 40,
       "a": "<b>Red cells in the urine; creatinine 0.4 mg/dL; clotting normal; catecholamines normal.</b>",
       "k": "key",
       "why": "High catecholamines would mean neuroblastoma.",
       "sec": "invest"
      },
      {
       "t": "CT or MRI of belly, and CT of chest",
       "tier": 2,
       "tat": 50,
       "a": "<b>Tumour inside the left kidney; lungs clear.</b>",
       "k": "key",
       "why": "The lungs are its first place to spread.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five hands",
     "q": "Five staff members want to feel the lump. What do you say?",
     "sec": "pearls",
     "teach": "One gentle examination. Then a note on the bed: 'Do not press the belly.' A burst tumour is a higher stage, and needs harder treatment.",
     "options": [
      {
       "t": "No: it has been felt once, and that is enough",
       "ok": true,
       "why": "Pressing can burst it, and spread the cancer in the belly.",
       "ref": "Wilms chapter, pearls and Bhutan note"
      },
      {
       "t": "Yes, it is good teaching",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The boy would pay for the lesson."
      },
      {
       "t": "Yes, if they press firmly",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Firm pressure is the most dangerous way."
      },
      {
       "t": "Yes, and massage it with oil",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The tumour could rupture in your hands."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two tumours",
     "q": "Which clue separates it from neuroblastoma?",
     "sec": "ddx",
     "teach": "Wilms: kidney, smooth, usually does not cross the middle, a well child. Neuroblastoma: crosses the middle, lumpy, chalk inside, sick child, high catecholamines.",
     "options": [
      {
       "t": "It comes from the kidney, stays on one side, and the child is well",
       "ok": true,
       "why": "Neuroblastoma often crosses the middle, and makes the child ill.",
       "ref": "Wilms chapter, ddx and scenarios"
      },
      {
       "t": "Only the colour of the eyes",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Look at the iris, but it does not decide between them."
      },
      {
       "t": "The size of the lump",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Both tumours can be large when found."
      },
      {
       "t": "The boy's height",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Height does not help to separate them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "BP 132/92 in a boy of three. What do you do?",
     "sec": "scenarios",
     "teach": "Very high for his age (normal about 90/55, STANDARD). The tumour makes renin. Measure twice with the right cuff, and treat, for example amlodipine.",
     "options": [
      {
       "t": "Repeat it with the right cuff, and treat it: the tumour can raise pressure",
       "ok": true,
       "why": "It can cause fits and heart failure, and makes anaesthesia dangerous.",
       "ref": "Wilms chapter, scenarios and drugs"
      },
      {
       "t": "Ignore it: he was crying",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Repeat it when he is calm. Do not ignore it."
      },
      {
       "t": "It is normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would be high for an adult."
      },
      {
       "t": "Wait until after the operation",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The anaesthetic would be dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "What is the usual way to cure it?",
     "sec": "manage",
     "teach": "Chemotherapy + removal of the kidney (order differs: Europe 4 weeks of chemotherapy first, America surgery first), then treatment by stage. Survival about 90%.",
     "options": [
      {
       "t": "Chemotherapy and removal of the kidney, at a children's cancer centre",
       "ok": true,
       "why": "About nine in ten children survive, and one kidney is enough.",
       "ref": "Wilms chapter, glance and manage"
      },
      {
       "t": "A biopsy through the belly wall here, first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can spill cells, and is done only for unusual cases."
      },
      {
       "t": "Herbs, and review after the harvest",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It would spread to his lungs."
      },
      {
       "t": "Radiation only",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It is an addition for some, not the cure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Staying",
     "multi": true,
     "q": "What helps the family to finish treatment? Select all.",
     "sec": "glance",
     "teach": "Hope with numbers, one named contact, help with travel and lodging, a written plan, teach about fever: come at once. Many deaths come from stopping.",
     "options": [
      {
       "t": "Tell them clearly that about nine in ten are cured",
       "ok": true,
       "why": "People stay when they know why.",
       "ref": "Wilms chapter, glance and Bhutan note"
      },
      {
       "t": "Help with travel, lodging and a named contact person",
       "ok": true,
       "why": "Distance and money break treatment more than drugs do.",
       "ref": "Wilms chapter, Bhutan note; practical help STANDARD"
      },
      {
       "t": "Fever during chemotherapy: hospital at once",
       "ok": true,
       "why": "Infection can kill within hours. STANDARD.",
       "ref": "Wilms chapter; STANDARD"
      },
      {
       "t": "Say that treatment is optional",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is the difference between life and death."
      },
      {
       "t": "Hide the word 'cancer' for ever",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They would stop when he looks well."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A lump in a child's belly: one gentle examination, then ultrasound this week.</b></li><li>Measure the blood pressure.</li><li>Well child, one side: Wilms. Ill child, crosses the middle: neuroblastoma.</li><li>About 90% are cured, if treatment is completed.</li></ul>"
  });

  add({
   "id": "headache-on-day-four-25f",
   "chapter": "postpartum-hypertension",
   "chapterTitle": "Postpartum hypertension",
   "title": "Four days after a perfect birth",
   "teaser": "A 25-year-old woman went home the day after a normal birth. On day four she has a pounding headache, and sees sparks. Her pressure in pregnancy was normal.",
   "specialty": "Obstetrics",
   "hue": 315,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Danger After Discharge",
   "diagnosis": "Severe pre-eclampsia that began after birth",
   "patient": "Woman, 25 years, 56 kg",
   "setting": "Basic health unit, then regional hospital",
   "vitals": {
    "BP": "172/114",
    "Pulse": "92",
    "SpO2": "97%",
    "Temp": "36.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A fit or a bleed in the brain can come within the hour."
   },
   "objectives": [
    {
     "t": "Know that it can begin after birth",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Lower the pressure and prevent fits",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose drugs that suit breastfeeding",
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
   "intro": "<p>Everything was normal until birth. <b>On day four</b> she has a <b>pounding headache and sees sparks</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pressure in pregnancy, headache, vision, upper belly pain, breath, fits, epidural, medicines, breastfeeding, one-sided weakness",
       "a": "<b>Pressure always normal; headache since morning; sparks; pain under the right ribs; no fit; no epidural; took ibuprofen for two days; breastfeeding.</b>",
       "k": "key",
       "min": 1,
       "why": "No epidural, so it is not a spinal headache. The pain under the ribs is the liver.",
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
       "t": "Pressure twice, reflexes, jerks at the ankle, lungs, liver, legs, weakness, eyes",
       "a": "<b>172/114, then 170/112; reflexes brisk; three beats of jerking at the ankle; lungs clear; liver tender; strength equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Brisk reflexes with jerking mean an irritable brain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine protein, blood count, liver, creatinine",
       "tier": 1,
       "tat": 25,
       "a": "<b>Protein +++; platelets 92,000; ALT 164; creatinine 0.9 mg/dL.</b>",
       "k": "key",
       "why": "Low platelets and a sore liver mean severe disease.",
       "sec": "invest"
      },
      {
       "t": "Brain scan if weakness, a fit, or a headache that does not go",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed now: her strength is equal, and the headache eases as the pressure falls.</b>",
       "k": "key",
       "why": "A clot in the brain veins is also common after birth. Keep it in mind.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Can it be",
     "q": "The nurse says, 'It cannot be pre-eclampsia: the baby is out.' What do you answer?",
     "sec": "glance",
     "teach": "It can begin up to 6 weeks after birth. Pressure is highest on days 3–6, when most women are already at home.",
     "options": [
      {
       "t": "It can: it may first appear up to six weeks after birth",
       "ok": true,
       "why": "Days 3 to 6 are the peak.",
       "ref": "Postpartum hypertension chapter, glance"
      },
      {
       "t": "Right: it is a migraine",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A migraine does not lower platelets."
      },
      {
       "t": "Right: she sleeps too little",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Tiredness does not give 172/114."
      },
      {
       "t": "Only if she had it in pregnancy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Many had normal pressure until birth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you give now? Select all.",
     "sec": "scenarios",
     "teach": "160/110 or more = treat within 30–60 minutes (STANDARD): nifedipine 10 mg by mouth or labetalol 20 mg IV (doses STANDARD). Magnesium 4 g IV to prevent fits (STANDARD).",
     "options": [
      {
       "t": "Nifedipine 10 mg by mouth, or labetalol 20 mg IV, repeated by protocol",
       "ok": true,
       "why": "It lowers the risk of a bleed in the brain.",
       "ref": "Postpartum hypertension chapter, scenarios; doses STANDARD"
      },
      {
       "t": "Magnesium sulphate, 4 g IV slowly, then maintenance",
       "ok": true,
       "why": "Headache, sparks and jerking warn of a fit.",
       "ref": "Postpartum hypertension chapter, scenarios; dose STANDARD"
      },
      {
       "t": "Admit her, with her baby",
       "ok": true,
       "why": "She may worsen, and the baby still needs milk.",
       "ref": "Postpartum hypertension chapter; STANDARD"
      },
      {
       "t": "Nifedipine under the tongue from a pierced capsule",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The pressure can crash and starve the brain."
      },
      {
       "t": "Another ibuprofen for the headache",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Her platelets are low, and it can raise the pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet",
     "q": "The next day she needs a daily tablet, and is breastfeeding. Which is the first choice?",
     "sec": "glance",
     "teach": "Enalapril (check kidneys and potassium), add nifedipine or amlodipine. Avoid diuretics and ARBs in breastfeeding. Stop methyldopa within 2 days. Target under 140/90.",
     "options": [
      {
       "t": "Enalapril, adding nifedipine or amlodipine if needed",
       "ok": true,
       "why": "They suit breastfeeding, and control pressure well.",
       "ref": "Postpartum hypertension chapter, glance"
      },
      {
       "t": "Losartan",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Its safety in breastfeeding is not known."
      },
      {
       "t": "Methyldopa for months",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can deepen low mood after birth."
      },
      {
       "t": "No tablet while breastfeeding",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She could have a stroke at this pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Step down",
     "q": "Two weeks later she is well, with 124/76 on two drugs. What do you do?",
     "sec": "scenarios",
     "teach": "Under about 130/80: reduce. Most stop within weeks to three months. High after 12 weeks (STANDARD): look for another cause.",
     "options": [
      {
       "t": "Reduce step by step, and keep measuring",
       "ok": true,
       "why": "Her pressure is returning to normal by itself.",
       "ref": "Postpartum hypertension chapter, scenarios"
      },
      {
       "t": "Double both",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She would faint with the baby in her arms."
      },
      {
       "t": "Stop both at once, with no more checks",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The pressure can rise again without warning."
      },
      {
       "t": "Keep both for life",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Most women need them for weeks only."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "System",
     "q": "How could her village have caught this earlier?",
     "sec": "glance",
     "teach": "Pressure check on days 3–5 for all, above all after high pressure. Tell every mother: headache, sparks, pain under the ribs, breathlessness = come. Later: yearly pressure checks.",
     "options": [
      {
       "t": "A pressure check on days 3–5, and warning signs taught before discharge",
       "ok": true,
       "why": "The danger peaks after most women have gone home.",
       "ref": "Postpartum hypertension chapter, pearls and Bhutan note"
      },
      {
       "t": "A first check at six weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Six weeks is far too late for this danger."
      },
      {
       "t": "Keep every mother in hospital for six weeks",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is impossible, and not needed."
      },
      {
       "t": "Nothing: it cannot be foreseen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Measuring on day 4 would have found it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Headache after birth: measure the pressure, up to six weeks.</b></li><li>160/110 or more: treat within the hour. Think of magnesium.</li><li>Enalapril suits breastfeeding.</li><li>Check every mother on days 3–5.</li></ul>"
  });

  add({
   "id": "necklace-of-lumps-17f",
   "chapter": "tb-lymphadenitis",
   "chapterTitle": "Tuberculous lymphadenitis (TB lymph nodes, scrofula)",
   "title": "Lumps like beads",
   "teaser": "A 17-year-old girl hides her neck with a scarf. Under it are painless lumps, joined like beads. Someone wants to cut the soft one open.",
   "specialty": "Infectious disease / Surgery",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Needle, Not a Knife",
   "diagnosis": "Tuberculosis of the neck glands",
   "patient": "Girl, 17 years, 45 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.3 °C",
    "Pulse": "84",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A cut now could leave a wound that drains for a year."
   },
   "objectives": [
    {
     "t": "Sample with a needle",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat for the right time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not mistake growth for failure",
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
   "intro": "<p>For three months she has had <b>painless lumps in her neck</b>. She has stopped going to school.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, pain, fever, sweats, weight, itching, cough, contact, teeth, scalp, cats, HIV risk",
       "a": "<b>Three months; no pain; mild evening fever; lost 1 kg; no itching; no cough; aunt with TB last year; teeth and scalp healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "The aunt matters. Itching and heavy sweats would make you think of lymphoma.",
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
       "t": "All node areas, skin over them, throat, teeth, scalp, chest, spleen",
       "a": "<b>Five nodes stuck together on the left; one soft, with thin bluish skin and no heat; none elsewhere; spleen not felt; chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft without heat is a 'cold abscess', typical of TB.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fine needle: cells, stain, Xpert Ultra, culture",
       "tier": 1,
       "tat": 60,
       "a": "<b>Cheesy material with granulomas; TB found; no rifampicin resistance.</b>",
       "k": "key",
       "why": "One needle gives the diagnosis and the resistance.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray and HIV test",
       "tier": 1,
       "tat": 25,
       "a": "<b>X-ray clear; HIV negative.</b>",
       "k": "key",
       "why": "Look for TB in the lung, and test everyone with TB for HIV.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The knife",
     "q": "The soft lump looks ready to burst. Someone reaches for a knife. What do you say?",
     "sec": "pearls",
     "teach": "Do not cut a cold abscess: chronic sinus. Draw it off with a needle through healthy skin, and send the pus for tests.",
     "options": [
      {
       "t": "Use a needle through healthy skin beside it, and send the pus",
       "ok": true,
       "why": "A cut may drain for months and scar.",
       "ref": "TB lymphadenitis chapter, pearls"
      },
      {
       "t": "Cut it, and pack it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It suits a hot boil, not a cold abscess."
      },
      {
       "t": "Cut out all the lumps",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Tablets cure it, and nerves of the neck are in danger."
      },
      {
       "t": "Burn it with herbs",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It scars, and delays the cure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "TB is proved, and sensitive. How long is the treatment, at 45 kg?",
     "sec": "glance",
     "teach": "6 months: 2 of four drugs (HRZE), 4 of two (HR), by weight band, with support for each dose. No longer needed because a node remains.",
     "options": [
      {
       "t": "Six months: two months of four drugs, then four months of two",
       "ok": true,
       "why": "It cures as well as longer courses.",
       "ref": "TB lymphadenitis chapter, glance"
      },
      {
       "t": "Until every lump has gone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Some small lumps stay for life, though the germs are dead."
      },
      {
       "t": "Two weeks of amoxicillin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Amoxicillin does not kill the TB germ."
      },
      {
       "t": "One month",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would return, perhaps resistant."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It grows",
     "q": "In month 2 she takes every tablet, and a new soft lump appears. What does it mean?",
     "sec": "scenarios",
     "teach": "Paradoxical reaction, in about 1 in 5: the defence attacks dead germs. Not failure. Draw off pus, continue. Check that doses were taken and no resistance.",
     "options": [
      {
       "t": "Usually a reaction to dying germs: empty it with a needle, and continue",
       "ok": true,
       "why": "About one in five has it.",
       "ref": "TB lymphadenitis chapter, glance and scenarios"
      },
      {
       "t": "The treatment has failed: change all the drugs",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It would be unnecessary and harmful."
      },
      {
       "t": "Stop everything",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The TB would return, perhaps resistant."
      },
      {
       "t": "Operate at once",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "A needle is enough, and safer for the neck."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other lumps",
     "q": "Which lump makes you think of something else first?",
     "sec": "ddx",
     "teach": "Lymphoma: painless rubbery nodes, sweats, itching, big spleen. Cancer: hard, fixed, above the left collarbone or in a smoker. Toddler with one node under the jaw: NTM.",
     "options": [
      {
       "t": "A hard, fixed lump above the left collarbone in a man of 60",
       "ok": true,
       "why": "It can be spread from a cancer of the stomach or lung.",
       "ref": "TB lymphadenitis chapter, ddx; pattern STANDARD"
      },
      {
       "t": "A small soft node that comes with every cold",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A node that comes and goes is usually harmless."
      },
      {
       "t": "Her own beaded nodes",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The needle has already explained them."
      },
      {
       "t": "A tender node beside an infected tooth",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The infected tooth already explains it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "School",
     "multi": true,
     "q": "She fears school. What do you tell her? Select all.",
     "sec": "glance",
     "teach": "Gland TB alone does not spread to classmates. Back to school now. The lumps shrink slowly over months. Test the household.",
     "options": [
      {
       "t": "'You cannot give this to your classmates. Go back now'",
       "ok": true,
       "why": "TB in the glands alone is not coughed out.",
       "ref": "TB lymphadenitis chapter; STANDARD"
      },
      {
       "t": "'The lumps shrink slowly, and a small one may stay. That is not failure'",
       "ok": true,
       "why": "If she knows it, she will not despair.",
       "ref": "TB lymphadenitis chapter, glance"
      },
      {
       "t": "'We will test the people at home for TB'",
       "ok": true,
       "why": "Someone coughing may be the source.",
       "ref": "TB lymphadenitis chapter; contact tracing STANDARD"
      },
      {
       "t": "'Stay alone until you are cured'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would steal six months of her life."
      },
      {
       "t": "'Stop the tablets when the scarf is no longer needed'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The germs would still be there."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Painless lumps stuck together: needle, Xpert, HIV test, X-ray.</b></li><li>Do not cut a cold abscess.</li><li>Six months, even if a small node remains.</li><li>Growing in month 2 is usually a reaction, not failure.</li></ul>"
  });
})();
