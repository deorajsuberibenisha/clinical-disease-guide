/* Clinical Quest cases, set 462 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: emergencies that look ordinary.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "hot-knee-weaver-58f",
   "chapter": "septic-arthritis-adult",
   "chapterTitle": "Septic arthritis in adults",
   "title": "One hot knee",
   "teaser": "A 58-year-old weaver with long-standing joint disease has one knee that became hot and swollen in two days. A pharmacy sold her steroid tablets for 'a flare'.",
   "specialty": "Orthopaedics / Infectious disease",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle Before Drug",
   "diagnosis": "Septic arthritis of the knee in rheumatoid arthritis",
   "patient": "Woman, 58 years, 52 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "38.2 °C",
    "Pulse": "106",
    "BP": "124/76",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus destroys cartilage within days."
   },
   "objectives": [
    {
     "t": "Suspect infection in one hot joint",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Sample, treat and drain",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the joint and the patient",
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
   "intro": "<p>Her <b>right knee is hot, swollen and too painful to move</b>. The other joints are quiet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which joints, how fast, injury, fever, usual medicines, injections, skin wounds, past gout, new joint",
       "a": "<b>Only the right knee, over two days; chills last night; methotrexate weekly; steroid tablets for three days; a cracked, weeping heel; no gout, injury or artificial joint.</b>",
       "k": "key",
       "min": 1,
       "why": "One joint far worse than the rest is not a usual flare. The heel is the door, and her medicines hide fever.",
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
       "t": "Knee, other joints, skin, heart, spine",
       "a": "<b>Tense hot knee, any movement is very painful; other joints quiet; infected heel crack; no murmur; spine not tender.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain with even a small movement points to trouble inside the joint, not in the skin over it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Joint fluid: Gram stain, culture, cell count, crystals",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cloudy; white cells 86,000 per µL; Gram-positive cocci in clusters; no crystals.</b>",
       "k": "key",
       "why": "This is the test that decides. Take it before antibiotics.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures, blood count, CRP, creatinine",
       "tier": 1,
       "tat": 30,
       "a": "<b>White cells 9,800; CRP 188 mg/L; creatinine 0.8 mg/dL; cultures pending.</b>",
       "k": "key",
       "why": "A nearly normal white count does not exclude infection, above all with her medicines.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the knee",
       "tier": 1,
       "tat": 20,
       "a": "<b>Swelling only; no bone damage.</b>",
       "k": "key",
       "why": "It is a baseline. Early infection looks normal.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Decide",
     "q": "Before the needle, the family asks for a stronger steroid. What must be excluded first?",
     "sec": "ddx",
     "teach": "One hot swollen joint = infection until the fluid says otherwise, even in rheumatoid arthritis or gout.",
     "options": [
      {
       "t": "Bacterial infection in the joint",
       "ok": true,
       "why": "One joint, a fast start and an open heel make this the dangerous possibility.",
       "ref": "Septic arthritis chapter, presentation"
      },
      {
       "t": "A flare of rheumatoid arthritis",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A flare usually affects several joints together. Steroids would feed an infection."
      },
      {
       "t": "Gout, proven by a high urate",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Urate is unreliable in an attack. Crystals in the fluid prove gout."
      },
      {
       "t": "Wear and tear",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It does not cause chills and a hot joint in two days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "In what order do you act?",
     "sec": "manage",
     "teach": "Stable patient: aspirate and take blood cultures first, then IV antibiotics straight away. In septic shock, do not wait.",
     "options": [
      {
       "t": "Joint fluid and blood cultures, and then IV antibiotics at once",
       "ok": true,
       "why": "The sample names the germ, and treatment follows within minutes.",
       "ref": "Septic arthritis chapter, manage"
      },
      {
       "t": "Antibiotic tablets for a week, then the needle if no better",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "A week of pus destroys the cartilage, and the sample may then be falsely clear."
      },
      {
       "t": "Steroid injection into the knee",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A steroid inside an infected joint speeds its destruction."
      },
      {
       "t": "Wait for the culture before any antibiotic",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "The result takes days. The Gram stain is enough to begin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "The stain shows Gram-positive cocci in clusters, and she has no MRSA risk. Which drug?",
     "sec": "drugs",
     "teach": "Clusters = staphylococci. Flucloxacillin or cefazolin. Cefazolin 2 g IV every 8 hours = 6 g a day (dose STANDARD). Vancomycin if there is MRSA risk.",
     "options": [
      {
       "t": "Cefazolin 2 g IV every 8 hours",
       "ok": true,
       "why": "It is active against the usual staphylococcus. 2 g × 3 = 6 g a day.",
       "ref": "Septic arthritis chapter, drugs; dose STANDARD"
      },
      {
       "t": "Metronidazole IV",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not act on staphylococci."
      },
      {
       "t": "Cefazolin 200 mg IV once a day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is far below the dose needed inside a joint."
      },
      {
       "t": "Azithromycin tablets",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They are too weak for pus in a joint."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whole plan",
     "multi": true,
     "q": "What else must happen? Select all.",
     "sec": "manage",
     "teach": "Pus must come out: repeated aspiration to dryness, or washout. Usually 2 weeks IV, then tablets, to 4–6 weeks in total. Early physiotherapy once it settles.",
     "options": [
      {
       "t": "Drain the joint: repeated aspiration, or a surgical washout",
       "ok": true,
       "why": "Antibiotics alone cannot clear a joint full of pus.",
       "ref": "Septic arthritis chapter, manage"
      },
      {
       "t": "Hold methotrexate until the infection is controlled",
       "ok": true,
       "why": "It weakens her defence. Agree the restart date with her specialist.",
       "ref": "Septic arthritis chapter, populations; methotrexate hold STANDARD"
      },
      {
       "t": "Plan 4–6 weeks of antibiotics in total",
       "ok": true,
       "why": "Shorter courses risk relapse and bone infection.",
       "ref": "Septic arthritis chapter, manage"
      },
      {
       "t": "Stop antibiotics when the fever goes",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The fever settles long before the joint is sterile."
      },
      {
       "t": "Plaster the knee for six weeks",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "The joint would stiffen. Move it early, once the infection settles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man with a knee replacement has a warm, painful knee for ten days. He is stable. The clinic wants to start tablets. What do you advise?",
     "sec": "manage",
     "teach": "Artificial joint: refer to orthopaedics, and no antibiotics before samples if stable. Tablets hide the germ and rarely cure it.",
     "options": [
      {
       "t": "No antibiotic yet: send him to orthopaedics today for sampling",
       "ok": true,
       "why": "A blind course hides the germ and makes cure harder.",
       "ref": "Septic arthritis chapter, manage"
      },
      {
       "t": "Two weeks of tablets, then review",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Germs on metal and plastic survive tablets, and the culture will be spoiled."
      },
      {
       "t": "A steroid injection",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It could turn a treatable infection into a lost joint."
      },
      {
       "t": "Aspirate it yourself in the clinic",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This joint needs a surgeon and sterile conditions. STANDARD."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One hot swollen joint is infected until the fluid proves otherwise.</b></li><li>Needle first, antibiotic second, minutes apart.</li><li>Pus must be drained, not only treated.</li><li>A normal white count or no fever does not exclude it.</li></ul>"
  });

  add({
   "id": "after-the-tooth-34f",
   "chapter": "thyroid-storm",
   "chapterTitle": "Thyroid storm",
   "title": "Forty degrees after a tooth extraction",
   "teaser": "A 34-year-old mother had an infected tooth removed yesterday. Tonight she is burning hot, shaking and shouting at people who are not there.",
   "specialty": "Endocrinology / Critical care",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Block, Then Iodine",
   "diagnosis": "Thyroid storm set off by a dental infection",
   "patient": "Woman, 34 years, 46 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Temp": "40.3 °C",
    "Pulse": "158",
    "BP": "142/58",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart can fail within hours."
   },
   "objectives": [
    {
     "t": "See past the infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the drugs in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Support the heart and brain",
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
   "intro": "<p>She is <b>burning hot, confused and trembling</b>. She ran out of 'neck tablets' two months ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Neck tablets, weight, heat, periods, pregnancy, heart, asthma, other drugs, infection",
       "a": "<b>Took carbimazole for a year, then stopped; lost 9 kg; not pregnant; no asthma; no drugs or alcohol; the tooth was full of pus.</b>",
       "k": "key",
       "min": 1,
       "why": "Stopping the thyroid tablets loaded the gun, and the dental infection fired it.",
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
       "t": "Neck, eyes, skin, heart, lungs, mind, muscle tone, jaw",
       "a": "<b>Smooth large goitre with a whoosh; staring eyes; hot wet skin; irregular pulse; clear lungs; agitated; tone normal; swollen gum.</b>",
       "k": "key",
       "min": 1,
       "why": "Goitre and staring eyes, with normal muscle tone, separate this from drug-induced fever.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, free T4 and T3; do not wait for them",
       "tier": 2,
       "tat": 60,
       "a": "<b>TSH below 0.01; free T4 and T3 very high.</b>",
       "k": "key",
       "why": "They confirm the diagnosis, but treatment starts on suspicion.",
       "sec": "invest"
      },
      {
       "t": "ECG and chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Atrial fibrillation at 158; clear lungs; normal heart size.</b>",
       "k": "key",
       "why": "Fast atrial fibrillation is common, and clear lungs help with the choice of beta-blocker.",
       "sec": "invest"
      },
      {
       "t": "Glucose, liver tests, creatinine, blood cultures",
       "tier": 1,
       "tat": 30,
       "a": "<b>Glucose 74 mg/dL; bilirubin 1.6 mg/dL; creatinine 0.8 mg/dL; cultures taken.</b>",
       "k": "key",
       "why": "The trigger is an infection, so take cultures before antibiotics.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "The night doctor writes 'sepsis from the tooth'. What does that miss?",
     "sec": "ddx",
     "teach": "Fever, very fast heart, confusion, a goitre and stopped tablets = thyroid storm. Infection is often the trigger, so treat both.",
     "options": [
      {
       "t": "A thyroid storm, with the infection as its trigger",
       "ok": true,
       "why": "Goitre, staring eyes and stopped tablets explain a heart rate and fever beyond the infection.",
       "ref": "Thyroid storm chapter, presentation"
      },
      {
       "t": "Nothing: sepsis explains it all",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Antibiotics alone would leave the storm untreated."
      },
      {
       "t": "A panic attack",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A panic attack does not cause 40.3 °C."
      },
      {
       "t": "Heat stroke",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is night, and she has not been in heat or working hard."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First drug",
     "q": "Which drug stops the gland from making more hormone?",
     "sec": "manage",
     "teach": "Thionamide first. PTU also blocks T4 to T3. STANDARD: PTU 500–1,000 mg first, then 250 mg every 4 hours. Carbimazole is the alternative.",
     "options": [
      {
       "t": "Propylthiouracil by mouth or feeding tube: 500 mg now, then 250 mg every 4 hours",
       "ok": true,
       "why": "It stops production and also slows the change of T4 into the active T3.",
       "ref": "Thyroid storm chapter, manage; dose STANDARD"
      },
      {
       "t": "Iodine drops first",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without a blocker on board, the gland can turn the iodine into more hormone."
      },
      {
       "t": "Levothyroxine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This is the hormone she already has too much of."
      },
      {
       "t": "Wait for the free T4 result",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Treatment starts on suspicion. Waiting can cost her life."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Iodine",
     "q": "PTU was given at 20:00. When does she get Lugol's iodine?",
     "sec": "manage",
     "teach": "Iodine shuts the gland's door and stops release. Give it at least 1 hour after the thionamide: 20:00 + 1 h = 21:00 or later.",
     "options": [
      {
       "t": "At 21:00 or later",
       "ok": true,
       "why": "At least one hour lets the blocker work before the iodine arrives.",
       "ref": "Thyroid storm chapter, manage"
      },
      {
       "t": "Together at 20:00",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The blocker needs time, or the iodine may feed the gland."
      },
      {
       "t": "One week later",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The release of hormone must be stopped tonight."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Iodine is an important part of the treatment, if given after the blocker."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else belongs in the first hour? Select all.",
     "sec": "manage",
     "teach": "Propranolol (esmolol if heart failure), hydrocortisone, cooling, paracetamol, fluids, and treatment of the trigger. No aspirin.",
     "options": [
      {
       "t": "Propranolol, with the monitor on",
       "ok": true,
       "why": "Her lungs are clear and she has no asthma. It slows the heart.",
       "ref": "Thyroid storm chapter, manage"
      },
      {
       "t": "Hydrocortisone IV",
       "ok": true,
       "why": "It slows the change of T4 to T3 and supports the adrenal glands.",
       "ref": "Thyroid storm chapter, manage"
      },
      {
       "t": "Antibiotics and drainage for the tooth",
       "ok": true,
       "why": "The trigger keeps the storm going until it is treated.",
       "ref": "Thyroid storm chapter, manage"
      },
      {
       "t": "Aspirin for the fever",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Aspirin can free more thyroid hormone in the blood. Use paracetamol."
      },
      {
       "t": "Leave her in a side room without a monitor",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She needs high-dependency or intensive care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 60 in a storm has lungs full of fluid and BP 92/60. The nurse draws up propranolol. What do you say?",
     "sec": "manage",
     "teach": "With heart failure, a long-acting beta-blocker can cause collapse. Use a very short-acting one (esmolol or landiolol) in ICU, or treat the failure first.",
     "options": [
      {
       "t": "Stop: she needs ICU, and a very short-acting drug such as esmolol if any",
       "ok": true,
       "why": "If the pressure falls, esmolol wears off in minutes. Propranolol lasts for hours.",
       "ref": "Thyroid storm chapter, manage"
      },
      {
       "t": "Give it, but twice the dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her weak heart could stop."
      },
      {
       "t": "Give it by mouth, so it is safe",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It still lasts for hours in a failing heart."
      },
      {
       "t": "Give two litres of saline first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Her lungs are already full of fluid."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + racing heart + confusion + goitre = treat as a thyroid storm now.</b></li><li>Order: thionamide first, and iodine at least one hour later.</li><li>Paracetamol, not aspirin.</li><li>Find and treat the trigger.</li></ul>"
  });

  add({
   "id": "blue-lips-toilet-24m",
   "chapter": "opioid-overdose",
   "chapterTitle": "Opioid overdose",
   "title": "Blue lips behind a locked door",
   "teaser": "Friends break open a toilet door and find a 24-year-old man on the floor. His lips are blue, and he takes a breath only now and then.",
   "specialty": "Emergency / Toxicology",
   "hue": 265,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Breath Before Waking",
   "diagnosis": "Opioid overdose with a long-acting drug",
   "patient": "Man, 24 years, 58 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "RR": "4",
    "SpO2": "71%",
    "Pulse": "58",
    "BP": "98/60"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is short of oxygen every minute."
   },
   "objectives": [
    {
     "t": "Save the breathing first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give enough antidote, and no more",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep him safe after he wakes",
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
   "intro": "<p>He is <b>blue, limp and breathing four times a minute</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What was found with him, tablets, needles, alcohol, time last seen well, illness, injury, diabetes",
       "a": "<b>Empty strips of a painkiller capsule and a bottle of methadone syrup; last seen well two hours ago; one beer; no injury; no diabetes.</b>",
       "k": "key",
       "min": 1,
       "why": "Methadone acts far longer than the antidote, and that decides how long he must stay.",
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
       "t": "Airway, breathing, pupils, skin, muscle, head, temperature",
       "a": "<b>Snoring; four breaths a minute; pinpoint pupils; no head wound; left calf soft; 35.4 °C.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow breathing with pinpoint pupils is the fingerprint. Check the muscles after a long time on the floor.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Capillary glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>96 mg/dL (5.3 mmol/L).</b>",
       "k": "key",
       "why": "Low sugar is easily missed, and is ruled out in seconds.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm; QTc 505 ms.</b>",
       "k": "key",
       "why": "Methadone lengthens the QT interval.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level and CK",
       "tier": 2,
       "tat": 45,
       "a": "<b>Paracetamol not detected; CK 640 U/L.</b>",
       "k": "key",
       "why": "Many painkiller capsules also contain paracetamol, which kills later.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "Before any drug, what do you do?",
     "sec": "manage",
     "teach": "Open the airway and breathe for him: bag and mask with oxygen. He dies from lack of oxygen, not from sleep.",
     "options": [
      {
       "t": "Open the airway and give breaths with a bag, mask and oxygen",
       "ok": true,
       "why": "Oxygen protects his brain while the antidote is being drawn up.",
       "ref": "Opioid overdose chapter, manage"
      },
      {
       "t": "Search for a vein for ten minutes",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "He has no oxygen now. The antidote can go into muscle or the nose."
      },
      {
       "t": "Send him for a CT of the head",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He would stop breathing on the way."
      },
      {
       "t": "Give flumazenil",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is for benzodiazepines, and would not reverse this. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "You give naloxone 0.4 mg. After three minutes he breathes six times a minute. What now?",
     "sec": "manage",
     "teach": "Repeat every 2–3 minutes until RR is above 10 with good oxygen levels. A first dose of 0.4 mg is STANDARD; use smaller steps if he is dependent.",
     "options": [
      {
       "t": "Repeat the dose and keep supporting his breathing until the rate is above 10",
       "ok": true,
       "why": "The target is good breathing, and not full waking.",
       "ref": "Opioid overdose chapter, manage; dose STANDARD"
      },
      {
       "t": "Stop, because he did not wake",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A partial response supports the diagnosis. He needs more."
      },
      {
       "t": "Give 10 mg in one push",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "In a dependent man a huge dose brings violent withdrawal and vomiting."
      },
      {
       "t": "Give caffeine",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It does not reverse opioids."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Again",
     "q": "He is awake after a total of 0.6 mg. Forty minutes later he is blue again. What now?",
     "sec": "manage",
     "teach": "Naloxone wears off before methadone. Infusion each hour = about two-thirds of the dose that worked: 0.6 mg × 2/3 = 0.4 mg per hour.",
     "options": [
      {
       "t": "Repeat the bolus, then run about 0.4 mg an hour",
       "ok": true,
       "why": "Two-thirds of 0.6 mg is 0.4 mg. It covers the longer action of methadone.",
       "ref": "Opioid overdose chapter, manage"
      },
      {
       "t": "Run 4 mg an hour",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Ten times the calculated rate would bring on severe withdrawal."
      },
      {
       "t": "One more bolus, then discharge",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He will stop breathing again at home."
      },
      {
       "t": "Give activated charcoal by mouth",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He is drowsy, and it could enter his lungs. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "He wakes and wants to leave. What must be in place? Select all.",
     "sec": "manage",
     "teach": "At least 4 hours after the last naloxone and 6 hours after exposure, and longer for methadone and slow-release drugs. Then take-home naloxone and help.",
     "options": [
      {
       "t": "Observation well beyond four hours after the infusion stops",
       "ok": true,
       "why": "Methadone outlasts the usual limits.",
       "ref": "Opioid overdose chapter, manage"
      },
      {
       "t": "Repeat the ECG",
       "ok": true,
       "why": "A QTc of 505 ms can lead to a dangerous rhythm.",
       "ref": "Opioid overdose chapter, investigations"
      },
      {
       "t": "Take-home naloxone, and a respectful talk about treatment",
       "ok": true,
       "why": "The next overdose can be survived, and today may open the door to care.",
       "ref": "Opioid overdose chapter, manage"
      },
      {
       "t": "Call the police and refuse further care",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is not treatment, and it keeps friends from seeking help next time."
      },
      {
       "t": "Diazepam for his nerves",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Another sedative on top of methadone can stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman with advanced cancer on morphine is very drowsy, breathing 6 times a minute. She was in severe pain before. How do you use naloxone?",
     "sec": "drugs",
     "teach": "In palliative care give very small doses, only to restore breathing. Full reversal brings back all the pain at once.",
     "options": [
      {
       "t": "Tiny doses, step by step, until she breathes safely",
       "ok": true,
       "why": "This protects both her breathing and her pain relief.",
       "ref": "Opioid overdose chapter, drugs"
      },
      {
       "t": "A full dose, to wake her completely",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It would throw her into severe pain and withdrawal."
      },
      {
       "t": "None: this is expected in cancer",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "This is an overdose, and it can be reversed gently."
      },
      {
       "t": "Stop morphine for good",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Lower the dose or widen the gap, but do not leave her in pain."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Slow breathing + small pupils + drowsy: breathe for them, then naloxone.</b></li><li>Aim for good breathing, not full waking.</li><li>Naloxone wears off first: watch, and use an infusion if it returns.</li><li>Send them home with naloxone and a way back to care.</li></ul>"
  });

  add({
   "id": "headache-valve-tablets-61f",
   "chapter": "intracerebral-haemorrhage",
   "chapterTitle": "Intracerebral haemorrhage (ICH)",
   "title": "The worst words: 'she takes a blood thinner'",
   "teaser": "A 61-year-old woman with an irregular pulse vomits at dinner and cannot move her left side. In her purse is a small yellow booklet with blood results.",
   "specialty": "Neurology / Critical care",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reverse and Lower",
   "diagnosis": "Intracerebral haemorrhage while taking warfarin",
   "patient": "Woman, 61 years, 60 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "204/112",
    "Pulse": "82",
    "GCS": "12",
    "Glucose": "142 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In the first hours the bleeding can keep growing."
   },
   "objectives": [
    {
     "t": "Tell bleeding from blockage",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the bleeding growing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the second blow",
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
   "intro": "<p>At dinner she had a <b>sudden headache, vomited</b>, and her left side stopped moving.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact time, headache, fits, injury, medicines, last blood result, past bleeding, blood pressure",
       "a": "<b>Began 70 minutes ago; no fit or injury; warfarin for atrial fibrillation; last INR 4.1 three weeks ago, not repeated; often misses her pressure tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "The INR was already too high. High pressure and thin blood make a deadly pair.",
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
       "t": "Consciousness, pupils, limbs, speech, neck, head",
       "a": "<b>Drowsy, GCS 12; pupils equal; left arm and leg very weak; no neck stiffness; no wound.</b>",
       "k": "key",
       "min": 1,
       "why": "Drowsiness and vomiting raise suspicion of bleeding, but only a scan can prove it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT brain without contrast",
       "tier": 2,
       "tat": 20,
       "a": "<b>A 3 cm fresh bleed deep in the right side; no blood in the ventricles.</b>",
       "k": "key",
       "why": "It separates bleeding from blockage in minutes. The treatments are opposite.",
       "sec": "invest"
      },
      {
       "t": "INR, platelets, fibrinogen, creatinine",
       "tier": 1,
       "tat": 25,
       "a": "<b>INR 4.6; platelets 210,000; fibrinogen normal; creatinine 0.9 mg/dL.</b>",
       "k": "key",
       "why": "This tells you what to reverse.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tell apart",
     "q": "She arrives before the CT is free. Can you treat this as a stroke from a clot?",
     "sec": "ddx",
     "teach": "No sign at the bedside separates bleeding from blockage reliably. No aspirin, blood thinner or clot-buster until a scan excludes bleeding.",
     "options": [
      {
       "t": "No: scan first, and give nothing that thins the blood",
       "ok": true,
       "why": "The wrong guess could be fatal.",
       "ref": "ICH chapter, differential and investigations"
      },
      {
       "t": "Yes: give aspirin 300 mg now",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Aspirin could make a bleed grow."
      },
      {
       "t": "Yes: give alteplase within the time window",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With a bleed and an INR of 4.6, this could kill her."
      },
      {
       "t": "Wait until morning to see if it clears",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The bleed is most likely to grow in the first hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reverse",
     "q": "The CT shows a bleed and INR is 4.6. What reverses warfarin best?",
     "sec": "manage",
     "teach": "Reverse within 60 minutes. Clotting-factor concentrate (PCC) works in minutes, and vitamin K 10 mg IV keeps the effect. If there is no PCC: plasma 15 mL/kg × 60 kg = 900 mL (STANDARD).",
     "options": [
      {
       "t": "PCC now, with vitamin K 10 mg slowly IV",
       "ok": true,
       "why": "PCC replaces the missing factors at once, and vitamin K lets the liver make more.",
       "ref": "ICH chapter, manage"
      },
      {
       "t": "Vitamin K 1 mg by mouth alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Too little and too slow for a bleed in the brain."
      },
      {
       "t": "Skip tonight's warfarin and repeat the INR tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The blood would stay thin for days."
      },
      {
       "t": "Protamine",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It reverses heparin, not warfarin. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "BP is 204/112. What is the target?",
     "sec": "manage",
     "teach": "IV labetalol or nicardipine: lower smoothly to systolic 130–140 within an hour. Avoid big swings and falls below 130.",
     "options": [
      {
       "t": "Systolic 130–140, lowered smoothly with IV labetalol",
       "ok": true,
       "why": "It limits growth of the bleed without starving the brain.",
       "ref": "ICH chapter, manage"
      },
      {
       "t": "Leave it: the brain needs high pressure",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That thinking belongs to some blocked arteries. In a bleed, it feeds the bleeding."
      },
      {
       "t": "Systolic below 100 within minutes",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Such a fall can starve the brain and kidneys."
      },
      {
       "t": "Nifedipine capsule under the tongue",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The pressure may crash without control. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next hours",
     "multi": true,
     "q": "What else protects her in the first two days? Select all.",
     "sec": "manage",
     "teach": "Leg pumps from day 1; low-dose heparin after 24–48 h if the bleed is stable; glucose 6–10 mmol/L; normal temperature; swallow test first. No seizure prevention drugs.",
     "options": [
      {
       "t": "Inflatable leg pumps from day 1",
       "ok": true,
       "why": "They prevent leg clots without adding bleeding.",
       "ref": "ICH chapter, manage"
      },
      {
       "t": "Hourly checks, with a repeat CT if she becomes drowsier",
       "ok": true,
       "why": "Growth of the bleed or blocked fluid can need surgery.",
       "ref": "ICH chapter, complications"
      },
      {
       "t": "Test her swallow before food or tablets",
       "ok": true,
       "why": "A weak swallow leads to pneumonia. STANDARD.",
       "ref": "ICH chapter, complications; swallow test STANDARD"
      },
      {
       "t": "Levetiracetam for everyone, in case of a fit",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Treat seizures if they happen. Prevention is not advised."
      },
      {
       "t": "Full-dose heparin tonight for her irregular pulse",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would make the bleed in her brain grow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man of 58 has a sudden headache, vomits and cannot walk straight. CT: a 3.5 cm bleed in the cerebellum. He is becoming sleepy. What now?",
     "sec": "manage",
     "teach": "A cerebellar bleed over 3 cm, or one that blocks the brain's fluid or makes him worse, needs surgery now. There is little room at the back of the skull.",
     "options": [
      {
       "t": "Call the neurosurgeon now: he needs urgent surgery",
       "ok": true,
       "why": "Pressure on the brainstem can stop his breathing within hours.",
       "ref": "ICH chapter, manage"
      },
      {
       "t": "Watch him overnight, because his limbs are strong",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Sleepiness is the warning. The next step may be a stopped breath."
      },
      {
       "t": "Mannitol for a week instead",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It may buy minutes on the way to theatre, but it does not remove the bleed."
      },
      {
       "t": "Treat him as an ear problem",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "CT has already shown the cause."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Only a scan separates bleeding from blockage: no blood thinners before it.</b></li><li>On warfarin: PCC with vitamin K 10 mg IV.</li><li>Systolic 130–140, reached smoothly.</li><li>A cerebellar bleed over 3 cm is a surgical emergency.</li></ul>"
  });

  add({
   "id": "she-looks-fine-student-19f",
   "chapter": "paracetamol-poisoning",
   "chapterTitle": "Paracetamol (acetaminophen) poisoning",
   "title": "She looks perfectly well",
   "teaser": "A 19-year-old student swallowed tablets after a phone call last night. This morning she is polite, embarrassed and only a little sick. She asks to go to her class.",
   "specialty": "Toxicology / Mental health",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Trust the Clock",
   "diagnosis": "Paracetamol poisoning with late arrival",
   "patient": "Woman, 19 years, 50 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "84",
    "BP": "112/70",
    "SpO2": "98%",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The liver is being damaged while she still looks well."
   },
   "objectives": [
    {
     "t": "See the danger behind a well patient",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Dose the antidote exactly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the liver and the person",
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
   "intro": "<p>She took <b>'a whole bottle' of tablets 12 hours ago</b>. She has vomited once.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablets, how many, when, all at once or not, other drugs, alcohol, vomiting, pregnancy, why, thoughts now",
       "a": "<b>About 30 tablets of 500 mg paracetamol, all at 8 pm; it is now 8 am; no other tablets or alcohol; not pregnant; she feels ashamed, and says she wanted to die last night.</b>",
       "k": "key",
       "min": 1,
       "why": "30 × 500 mg = 15 g. 15,000 mg ÷ 50 kg = 300 mg/kg. The time of swallowing decides the treatment.",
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
       "t": "Consciousness, colour, belly, skin, breathing",
       "a": "<b>Alert; not yellow; slight soreness under the right ribs; no cuts; breathing normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination in the first 24 hours is expected, and gives no comfort.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Paracetamol level",
       "tier": 2,
       "tat": 5,
       "a": "<b>Sent. The result will take three hours.</b>",
       "k": "key",
       "why": "After 8 hours, do not wait for the result before you treat.",
       "sec": "invest"
      },
      {
       "t": "ALT, INR, creatinine, glucose, gas with lactate",
       "tier": 1,
       "tat": 30,
       "a": "<b>ALT 96 U/L; INR 1.2; creatinine 0.7 mg/dL; glucose 92 mg/dL; lactate 1.4.</b>",
       "k": "key",
       "why": "These are the starting points. ALT and INR may climb over the next two days.",
       "sec": "invest"
      },
      {
       "t": "Salicylate level and pregnancy test",
       "tier": 1,
       "tat": 30,
       "a": "<b>Both negative.</b>",
       "k": "key",
       "why": "People often swallow more than one thing, and may not say so.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Risk",
     "q": "She feels almost well at 12 hours. What do you tell the ward?",
     "sec": "presentation",
     "teach": "First 24 h: well, or only sick. Day 2–3: liver pain, rising ALT and INR. Day 3–5: liver failure. Her dose: 15,000 mg ÷ 50 kg = 300 mg/kg.",
     "options": [
      {
       "t": "She has had a dangerous dose, and the damage shows only later",
       "ok": true,
       "why": "300 mg/kg is a high dose. Liver failure appears on days 3 to 5.",
       "ref": "Paracetamol chapter, presentation"
      },
      {
       "t": "She is out of danger after 12 hours",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The liver injury is only beginning."
      },
      {
       "t": "Thirty tablets are harmless",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "15 g in a woman of 50 kg can destroy the liver."
      },
      {
       "t": "Wait for jaundice before acting",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "By then the best time for the antidote has gone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When",
     "q": "The level will take three hours. When do you start acetylcysteine?",
     "sec": "manage",
     "teach": "4–8 h with a known time: wait for the level. Over 8 h, unknown time, staggered, or no level by 8 h: start at once.",
     "options": [
      {
       "t": "Now, before the result",
       "ok": true,
       "why": "More than 8 hours have passed, so each further hour costs liver.",
       "ref": "Paracetamol chapter, manage"
      },
      {
       "t": "After the level is back",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "This is right only if the result will be back within 8 hours of the overdose."
      },
      {
       "t": "Only if the ALT passes 1,000",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "That would mean waiting for the damage you can prevent."
      },
      {
       "t": "Charcoal instead",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Charcoal helps only within about one hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dose",
     "q": "She weighs 50 kg. Your hospital uses the 12-hour (SNAP) plan. What do you prescribe?",
     "sec": "manage",
     "teach": "100 mg/kg × 50 kg = 5,000 mg (5 g) over 2 h. Then 200 mg/kg × 50 kg = 10,000 mg (10 g) over 10 h. Total 15 g in 12 h.",
     "options": [
      {
       "t": "5 g IV over 2 hours, then 10 g over 10 hours",
       "ok": true,
       "why": "50 kg × 100 = 5,000 mg, and 50 kg × 200 = 10,000 mg.",
       "ref": "Paracetamol chapter, manage"
      },
      {
       "t": "50 g over 2 hours, then 100 g",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A tenfold error. Large acetylcysteine overdoses have killed. STANDARD."
      },
      {
       "t": "0.5 g over 2 hours, then 1 g",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A tenth of the dose leaves her liver unprotected."
      },
      {
       "t": "15 g pushed in over 5 minutes",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Given fast, it causes severe flushing, wheeze and low pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Reaction",
     "q": "Twenty minutes into the first bag she is flushed, itchy and wheezing slightly. BP is 110/70. What do you do?",
     "sec": "drugs",
     "teach": "This is a reaction to the speed, not a true allergy. Pause, give an antihistamine (salbutamol for wheeze is STANDARD), then restart more slowly.",
     "options": [
      {
       "t": "Pause it, give an antihistamine, then restart more slowly",
       "ok": true,
       "why": "The reaction settles, and she still needs the antidote.",
       "ref": "Paracetamol chapter, drugs"
      },
      {
       "t": "Stop for good, and write 'allergic'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would lose the drug that saves her liver."
      },
      {
       "t": "Run it faster to finish sooner",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Speed is the cause of the reaction."
      },
      {
       "t": "Ignore it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Wheeze can worsen. Pause and treat it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Finish",
     "multi": true,
     "q": "The second bag is ending. What must be true or done before she goes home? Select all.",
     "sec": "manage",
     "teach": "Stop only if INR ≤ 1.3, ALT is normal or not rising, and paracetamol is undetectable. Otherwise continue at the second-bag rate. Always a mental health assessment.",
     "options": [
      {
       "t": "Repeat level, ALT and INR show that it is safe to stop",
       "ok": true,
       "why": "If the ALT is rising, the infusion goes on.",
       "ref": "Paracetamol chapter, manage"
      },
      {
       "t": "A mental health assessment, with someone to stay with her",
       "ok": true,
       "why": "She wanted to die last night. That needs care as much as her liver does.",
       "ref": "Paracetamol chapter, manage"
      },
      {
       "t": "Limit the tablets kept at home, and give a contact for help",
       "ok": true,
       "why": "Fewer tablets within reach lowers the risk of a repeat. STANDARD.",
       "ref": "Paracetamol chapter, manage; home safety STANDARD"
      },
      {
       "t": "Stop at 12 hours, whatever the tests show",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Some patients need much longer."
      },
      {
       "t": "Scold her, so that she never does it again",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Shame keeps people away from help."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A well patient on day 1 can be in liver failure on day 4.</b></li><li>More than 8 hours, or time unknown: start acetylcysteine at once.</li><li>Work out mg/kg out loud: 100, then 200.</li><li>Treat the person as well as the liver.</li></ul>"
  });
})();
