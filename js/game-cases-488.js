/* Clinical Quest cases, set 488 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the person behind the finding.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "walks-bent-over-the-trolley-72m",
   "chapter": "lumbar-spinal-stenosis",
   "chapterTitle": "Lumbar spinal stenosis",
   "title": "Uphill is easier than standing",
   "teaser": "A 72-year-old man's legs go numb after 200 metres. Bent over his cart he can walk for an hour. He has been booked for surgery on his leg arteries.",
   "specialty": "Orthopaedics / Rehabilitation",
   "hue": 88,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bend and It Goes",
   "diagnosis": "Narrow spinal canal in the lower back (lumbar spinal stenosis)",
   "patient": "Man, 72 years, 60 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "136/80",
    "Pulse": "72",
    "Temp": "36.6 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One clue, how he gets relief, decides between two quite different operations."
   },
   "objectives": [
    {
     "t": "Separate nerve from artery",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start with training, not with the knife",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the sign for tonight",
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
   "intro": "<p>His <b>legs get heavy and numb</b> when he walks or stands. <b>Sitting or bending forward</b> takes it away in minutes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Distance, uphill, bicycle, standing still, sitting, one or both legs, numbness, bladder, groin feeling, fever, cancer, smoking",
       "a": "<b>200 m; uphill is easier than downhill; standing in a queue brings it on; sitting takes it away; both legs; bladder normal; no fever or cancer; never smoked.</b>",
       "k": "key",
       "min": 1,
       "why": "Standing in a queue needs no extra blood. An artery problem would not hurt there.",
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
       "t": "Foot pulses, foot skin, pressure at ankle and arm, power, reflexes, feeling in the groin, back bent backwards",
       "a": "<b>Pulses strong; feet warm; ankle/arm ratio 1.08; power normal at rest; groin feeling normal; bending backwards brings it on.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal ankle pressure clears the arteries. A normal examination at rest is typical.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ankle-arm pressure ratio",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.08 on both sides.</b>",
       "k": "key",
       "why": "Under 0.9 would point to narrow arteries (limit STANDARD).",
       "sec": "invest"
      },
      {
       "t": "MRI, only if surgery is thought of or danger signs appear",
       "tier": 2,
       "tat": 45,
       "a": "<b>Narrow canal at L4–5, no slipped bone.</b>",
       "k": "key",
       "why": "Many healthy old people have the same picture. Treat the person, not the picture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nerve or artery",
     "q": "Worse when standing, better on bending, good pulses. What is it?",
     "sec": "ddx",
     "teach": "Nerve: sitting/bending helps, uphill and cycling easy, standing hurts. Artery: standing still helps, uphill worse, weak pulses.",
     "options": [
      {
       "t": "The spinal canal is too narrow for the nerves",
       "ok": true,
       "why": "Bending forward opens the canal.",
       "ref": "Lumbar stenosis chapter, glance and ddx"
      },
      {
       "t": "Narrow leg arteries",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Standing still would help, and pulses would be weak."
      },
      {
       "t": "Worn knees",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They do not make both legs numb."
      },
      {
       "t": "Simply age",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It has a name and a treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The booked operation",
     "q": "What about the booked artery operation?",
     "sec": "pearls",
     "teach": "Cancel: ratio 1.08. Some have both diseases: treat the one that causes the symptoms.",
     "options": [
      {
       "t": "Cancel it: his arteries are healthy",
       "ok": true,
       "why": "It could not help, and could cost him a leg.",
       "ref": "Lumbar stenosis chapter, ddx and pearls"
      },
      {
       "t": "Do it anyway, as it is booked",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A booking is not a reason."
      },
      {
       "t": "Do it on one leg first",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Neither of his legs needs this operation."
      },
      {
       "t": "Do both operations on one day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One is useless, and the other not yet needed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First treatment",
     "q": "He is not in danger. What is the first treatment?",
     "sec": "manage",
     "teach": "Guided training for 6–12 weeks (STANDARD): bending exercises, bicycle, walking in stages, a cart or stick. Many stay stable for years.",
     "options": [
      {
       "t": "Guided exercise: bending, cycling, and walking in stages",
       "ok": true,
       "why": "It is the best-proven first step, and the district can offer it.",
       "ref": "Lumbar stenosis chapter, glance, manage and Bhutan note"
      },
      {
       "t": "Bed rest for a month",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would lose muscle, and walk less."
      },
      {
       "t": "Fusion surgery next week",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is too early, and too much."
      },
      {
       "t": "Strong opioids for years",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They cause falls and constipation, without proven benefit here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets",
     "q": "He asks for the nerve tablet his neighbour takes. What do you say?",
     "sec": "drugs",
     "teach": "Gabapentin, paracetamol, NSAIDs, opioids: no proof of benefit in this disease. A short pain tablet for a flare is possible. Watch kidneys, stomach, falls.",
     "options": [
      {
       "t": "Explain that no tablet has been shown to help here, and that training does",
       "ok": true,
       "why": "It spares him dizziness and falls.",
       "ref": "Lumbar stenosis chapter, drugs"
      },
      {
       "t": "Gabapentin in high dose at once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "At 72 he could fall and break his hip."
      },
      {
       "t": "Ibuprofen three times a day for ever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Stomach, kidneys and heart would pay."
      },
      {
       "t": "Vitamin injections each week",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They do not widen a canal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "What must bring him to hospital the same day? Select all.",
     "sec": "scenarios",
     "teach": "Cannot pass urine, numb groin, new weakness, stool loss = cauda equina: MRI and surgery at once. If training fails and life is hard: decompression, fusion only if unstable.",
     "options": [
      {
       "t": "He cannot pass urine",
       "ok": true,
       "why": "The bladder nerves are being crushed.",
       "ref": "Lumbar stenosis chapter, scenarios"
      },
      {
       "t": "Numbness where he sits on a saddle",
       "ok": true,
       "why": "It is the earliest sign of the same danger.",
       "ref": "Lumbar stenosis chapter, scenarios"
      },
      {
       "t": "A foot that suddenly drags",
       "ok": true,
       "why": "New weakness can become permanent.",
       "ref": "Lumbar stenosis chapter, invest and manage"
      },
      {
       "t": "Heavy legs after 200 metres, as always",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That is his usual complaint, not an emergency."
      },
      {
       "t": "A stiff back in the morning",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is common, and not dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Legs worse on standing, better on bending: the canal, not the artery.</b></li><li>Feel the pulses, measure the ankle.</li><li>Guided training first. No tablet has been shown to help.</li><li>Bladder, saddle numbness, new weakness: today.</li></ul>"
  });

  add({
   "id": "third-fall-this-winter-81f",
   "chapter": "falls-older-adults",
   "chapterTitle": "Falls in older adults: assessment and prevention",
   "title": "Falling is not a diagnosis",
   "teaser": "An 81-year-old woman has fallen for the third time this winter. The cut on her head has been stitched. The discharge form is ready. Nobody has asked why she fell.",
   "specialty": "Geriatrics",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Why Did She Fall?",
   "diagnosis": "Repeated falls from tablets, low pressure on standing and weak legs",
   "patient": "Woman, 81 years, 44 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "BP": "138/76 lying",
    "Pulse": "74",
    "Glucose": "112 mg/dL",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next fall could break her hip, and end her life at home."
   },
   "objectives": [
    {
     "t": "Ask why, not only what is broken",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take away the causes one by one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give strength and bone back",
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
   "intro": "<p>At night, on the way to the toilet, she <b>fell again</b>. She <b>lay on the floor for three hours</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What happened just before, dizziness, blackout, palpitations, time, light, toilet, all tablets, ara, sight, shoes, fear, how long she lay",
       "a": "<b>Got up at two at night; dizzy; no blackout; no palpitations; stairs without light; amitriptyline, doxazosin, amlodipine, a sleeping tablet; ara in the evening; slippers; now afraid to go out.</b>",
       "k": "key",
       "min": 1,
       "why": "Four causes in one sentence. Falls in old age seldom have only one.",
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
       "t": "Head, neck, hip, pressure lying and after standing 1 and 3 minutes, sight, walk, rising from a chair, feet, memory",
       "a": "<b>Hip moves without pain; 138/76 lying, 104/60 standing, dizzy; rises only with her hands; timed walk 24 seconds; cataract on both sides; memory good.</b>",
       "k": "key",
       "min": 1,
       "why": "A fall of 34 mmHg. Limit: 20. Fifteen seconds or more in the timed walk: high risk.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "A fall can be a hidden faint from the heart.",
       "sec": "invest"
      },
      {
       "t": "CK, creatinine, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>CK 2,100 U/L; creatinine 1.3; potassium 4.6.</b>",
       "k": "key",
       "why": "Three hours on the floor crush muscles.",
       "sec": "invest"
      },
      {
       "t": "CT of the head: needed?",
       "tier": 1,
       "tat": 25,
       "a": "<b>She is over 65 with a head injury: done, no bleed.</b>",
       "k": "key",
       "why": "With a blood thinner it would be a must even without symptoms (age rule STANDARD).",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How serious",
     "q": "Three falls, an injury, three hours on the floor. How do you grade her risk?",
     "sec": "glance",
     "teach": "High risk: injury, two or more in a year, frail, long lie, or faint. Then: look at everything. Not just 'be careful'.",
     "options": [
      {
       "t": "High risk: she needs a full search for causes",
       "ok": true,
       "why": "Any one of these signs would be enough.",
       "ref": "Falls chapter, glance"
      },
      {
       "t": "Low: old people fall",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That sentence costs lives."
      },
      {
       "t": "Low, as nothing is broken",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The next one may break her hip."
      },
      {
       "t": "It cannot be judged",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The rule is clear and simple."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets",
     "q": "Which change in her tablets helps most?",
     "sec": "scenarios",
     "teach": "Stop doxazosin; lower amitriptyline and the sleeping tablet slowly (not suddenly); look again at amlodipine. One change at a time, measured.",
     "options": [
      {
       "t": "Stop doxazosin, and slowly lower amitriptyline and the sleeping tablet",
       "ok": true,
       "why": "All three cause dizziness, sleepiness or low pressure.",
       "ref": "Falls chapter, scenarios, drugs and pearls; slow lowering STANDARD"
      },
      {
       "t": "Add a tablet against dizziness",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It makes old people still less steady."
      },
      {
       "t": "Stop all on the same day",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Withdrawal can bring fits and confusion."
      },
      {
       "t": "Raise the sleeping tablet, so that she stays in bed",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She would fall more heavily."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Strength",
     "q": "Which treatment has the best proof against further falls?",
     "sec": "glance",
     "teach": "Strength and balance training 2–3 times a week for months: standing on one leg at the table, rising from a chair without hands (STANDARD schedule).",
     "options": [
      {
       "t": "Strength and balance training, several times a week",
       "ok": true,
       "why": "It prevents falls better than any tablet.",
       "ref": "Falls chapter, glance and Bhutan note; schedule STANDARD"
      },
      {
       "t": "Sit as much as possible",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her muscles would melt away."
      },
      {
       "t": "A wheelchair for safety",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It takes away the last strength."
      },
      {
       "t": "Vitamins without training",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They do not build balance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The house",
     "multi": true,
     "q": "What do you change at home? Select all.",
     "sec": "glance",
     "teach": "Light on the stairs, a rail, a pot by the bed at night, firm shoes, no loose carpets, rise in steps: sit first, no ara before bed, cataract surgery.",
     "options": [
      {
       "t": "Light and a rail on the stairs, and a night pot beside the bed",
       "ok": true,
       "why": "Her falls happen at night, on the way to the toilet.",
       "ref": "Falls chapter, Bhutan note"
      },
      {
       "t": "Sit for a minute before standing up",
       "ok": true,
       "why": "It gives her pressure time to rise.",
       "ref": "Falls chapter, invest; advice STANDARD"
      },
      {
       "t": "Cataract surgery and firm shoes",
       "ok": true,
       "why": "She must see the step, and stand on it.",
       "ref": "Falls chapter, glance; shoes STANDARD"
      },
      {
       "t": "Lock her room at night",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would climb, fall and be afraid."
      },
      {
       "t": "Drink nothing at all in the afternoon",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It lowers her pressure further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bones",
     "q": "What else must be thought of before she goes home?",
     "sec": "glance",
     "teach": "Bones: calcium/vitamin D if lacking, alendronate once weekly (upright, with water, kidneys checked). Someone to call. Visit by the health worker in 1–2 weeks.",
     "options": [
      {
       "t": "Treat her bones, and plan a visit by the health worker",
       "ok": true,
       "why": "The next fall must not become a broken hip.",
       "ref": "Falls chapter, glance, drugs and Bhutan note"
      },
      {
       "t": "Nothing more: the cut is closed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The cut was the smallest problem."
      },
      {
       "t": "An X-ray of every bone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Examine first. It finds no cause."
      },
      {
       "t": "A helmet, day and night",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It treats neither cause nor bones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>An old person fell: ask WHY.</b></li><li>Pressure lying and standing, ECG, tablets, eyes, legs.</li><li>Take tablets away slowly. Build strength and balance.</li><li>Light, rail, night pot, bones.</li></ul>"
  });

  add({
   "id": "water-again-after-ten-days-60f",
   "chapter": "malignant-pleural-effusion",
   "chapterTitle": "Malignant pleural effusion",
   "title": "The fourth needle",
   "teaser": "For the fourth time in six weeks a 60-year-old woman needs a needle, as water presses on her lung. Each time it returns. 'Come again when it is bad,' she is told.",
   "specialty": "Respiratory / Palliative care",
   "hue": 214,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Plan, Not a Needle",
   "diagnosis": "Water around the lung from breast cancer",
   "patient": "Woman, 60 years, 50 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "90%",
    "RR": "28",
    "Pulse": "102",
    "BP": "118/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She has months to live. They should not be spent in waiting rooms."
   },
   "objectives": [
    {
     "t": "Prove the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain safely, and look at the lung",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose with her a lasting way",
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
   "intro": "<p>She <b>cannot walk to the toilet without stopping for breath</b>. She has <b>breast cancer</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath, cough, pain, cancer and treatment, TB contact, fever, how long each needle helped, home, what matters to her",
       "a": "<b>Better for ten days each time; breast cancer for two years, on tablets; no fever; no TB contact; lives five hours away; wants to be at home for her daughter's wedding in two months.</b>",
       "k": "key",
       "min": 1,
       "why": "Her goal is the compass for the treatment.",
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
       "t": "Chest sounds, windpipe, neck veins, legs, how she lies, pain, mood",
       "a": "<b>Dull and silent on the left up to the shoulder blade; windpipe pushed to the right; legs normal; sleeps sitting.</b>",
       "k": "key",
       "min": 1,
       "why": "Windpipe pushed AWAY: water presses. Pulled towards it: the lung is collapsed or trapped.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fluid: protein, LDH, cells, ADA, TB test, search for cancer cells",
       "tier": 1,
       "tat": 40,
       "a": "<b>High protein; bloody; cancer cells found; TB tests negative.</b>",
       "k": "key",
       "why": "TB is far commoner in our young patients. Look for it always.",
       "sec": "invest"
      },
      {
       "t": "X-ray after draining",
       "tier": 1,
       "tat": 15,
       "a": "<b>The lung opens fully to the chest wall.</b>",
       "k": "key",
       "why": "It decides which lasting method works.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound at the bedside",
       "tier": 1,
       "tat": 10,
       "a": "<b>One large pocket, no walls inside.</b>",
       "k": "key",
       "why": "It makes each needle safer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much",
     "q": "There are about three litres. How much do you drain at once?",
     "sec": "glance",
     "teach": "At most 1.5 L at a time, slowly. Stop with cough, chest pain or faintness. Too fast: the lung floods as it opens.",
     "options": [
      {
       "t": "At most 1.5 litres, and stop if she coughs or has pain",
       "ok": true,
       "why": "If the lung opens too fast, it fills with fluid.",
       "ref": "Malignant effusion chapter, glance and pearls"
      },
      {
       "t": "All three litres in ten minutes",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She could drown from within."
      },
      {
       "t": "50 mL, to be careful",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She would not feel any relief."
      },
      {
       "t": "None: cancer is cancer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Relief is possible within an hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It returns",
     "q": "The lung opens fully, and the water returns within ten days. What is the lasting way?",
     "sec": "scenarios",
     "teach": "Lung opens: talc into the chest (glues the lung to the wall) or a small tube that stays (IPC). Her wishes decide. Not needle after needle.",
     "options": [
      {
       "t": "Offer talc through a chest tube, or a small lasting tube, and decide with her",
       "ok": true,
       "why": "Both end the circle of needles.",
       "ref": "Malignant effusion chapter, glance, scenarios and pearls"
      },
      {
       "t": "A needle every ten days until the end",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Each one costs time, protein and risk."
      },
      {
       "t": "Furosemide in high doses",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "This water comes from cancer, not from the heart."
      },
      {
       "t": "Remove the lung",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would harm her, without any gain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Trapped",
     "q": "In another man the lung does NOT open after draining. Is talc right?",
     "sec": "pearls",
     "teach": "No: lung and wall do not touch, so nothing can be glued. A lasting tube, or small needles for comfort.",
     "options": [
      {
       "t": "No: use a lasting tube, or small drainages for comfort",
       "ok": true,
       "why": "Glue works only where two surfaces touch.",
       "ref": "Malignant effusion chapter, scenarios and pearls"
      },
      {
       "t": "Yes, with a double amount of talc",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would fail again, and hurt."
      },
      {
       "t": "Yes, and with suction for a month",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would spend his time in hospital for nothing."
      },
      {
       "t": "Drain faster and more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It gives pain, and does not open the lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Breath",
     "multi": true,
     "q": "What eases her breathing besides draining? Select all.",
     "sec": "drugs",
     "teach": "Morphine 2.5 mg by mouth every 4–6 h (STANDARD) + a laxative, fan or open window, sitting up, calm person beside her, oxygen only if low.",
     "options": [
      {
       "t": "Morphine in small doses, 2.5 mg by mouth, with a laxative",
       "ok": true,
       "why": "It takes away the feeling of suffocating.",
       "ref": "Malignant effusion chapter, drugs; dose STANDARD"
      },
      {
       "t": "A fan or an open window towards her face",
       "ok": true,
       "why": "It really helps, and costs nothing.",
       "ref": "Malignant effusion chapter; STANDARD"
      },
      {
       "t": "Sitting up, with someone calm beside her",
       "ok": true,
       "why": "Fear and breathlessness feed each other.",
       "ref": "Malignant effusion chapter; STANDARD"
      },
      {
       "t": "Morphine 25 mg as a first dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose could stop her breathing."
      },
      {
       "t": "Lie flat, and rest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It presses the water on the lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wedding",
     "q": "She asks, 'Will I see the wedding?' What do you say?",
     "sec": "glance",
     "teach": "Honest, careful, with a plan: 'I hope so, but I cannot promise. Let us prepare so that you are at home and breathe well.' Think of an earlier date.",
     "options": [
      {
       "t": "'I hope so, and cannot promise. Let us make you ready to be there, and perhaps the family can choose an earlier day'",
       "ok": true,
       "why": "It is honest, and opens a way.",
       "ref": "Malignant effusion chapter, glance; wording STANDARD"
      },
      {
       "t": "'Of course'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A promise that may break is no help."
      },
      {
       "t": "'No'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nobody can know it, and it takes her strength."
      },
      {
       "t": "'Speak with the nurse'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She asked you, and needs your answer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Water around the lung in cancer: prove it, and exclude TB.</b></li><li>Not more than 1.5 litres at once.</li><li>It returns and the lung opens: talc or a lasting tube. Trapped lung: tube.</li><li>Morphine, fan, sitting up, and her own goals.</li></ul>"
  });

  add({
   "id": "stopped-every-tablet-for-the-baby-25f",
   "chapter": "lupus-pregnancy",
   "chapterTitle": "Lupus and antiphospholipid antibodies in pregnancy",
   "title": "She stopped everything for the baby",
   "teaser": "A 25-year-old woman with lupus is seven weeks pregnant. Out of love she stopped all her tablets. One of them was indeed dangerous. Another was protecting them both.",
   "specialty": "Obstetrics / Rheumatology",
   "hue": 328,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep One, Change One",
   "diagnosis": "Lupus in early pregnancy",
   "patient": "Woman, 25 years, 51 kg, 7 weeks pregnant",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "124/78",
    "Pulse": "84",
    "Temp": "36.9 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A flare could cost her kidneys and the baby."
   },
   "objectives": [
    {
     "t": "Sort the tablets one by one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prepare for three special risks",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell a flare from pre-eclampsia",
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
   "intro": "<p>She has <b>lupus with an earlier kidney flare</b>. Ten days ago she <b>stopped every tablet</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablets, last flare, kidneys, clots, losses, joints, rash, sun, pressure, who advised her, wish for the baby",
       "a": "<b>Took hydroxychloroquine, mycophenolate, prednisolone 5 mg, enalapril; last kidney flare 14 months ago; no clots or losses; joints ache again for four days; stopped on a neighbour's advice; the baby is very welcome.</b>",
       "k": "key",
       "min": 1,
       "why": "14 quiet months is good: at least six are wanted before a pregnancy.",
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
       "t": "Skin, joints, legs, pressure, mouth, heart sounds",
       "a": "<b>Faint rash on the cheeks; swollen finger joints; no leg swelling; heart sounds normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The flare is beginning, ten days after stopping.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine protein and sediment, creatinine, complement, anti-dsDNA",
       "tier": 1,
       "tat": 30,
       "a": "<b>Protein ratio 0.3 g/g; no blood; creatinine 0.7 mg/dL; complement slightly low; dsDNA raised.</b>",
       "k": "key",
       "why": "Your starting point. Later you must compare with it.",
       "sec": "invest"
      },
      {
       "t": "Clotting antibodies (aPL); anti-Ro and anti-La",
       "tier": 1,
       "tat": 40,
       "a": "<b>aPL negative; anti-Ro POSITIVE.</b>",
       "k": "key",
       "why": "Anti-Ro can block the baby's heart signal between weeks 16 and 26.",
       "sec": "invest"
      },
      {
       "t": "Early ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>Heartbeat seen, 7 weeks.</b>",
       "k": "key",
       "why": "The dates matter for all later plans.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet by tablet",
     "multi": true,
     "q": "Which tablets does she take again today? Select all.",
     "sec": "manage",
     "teach": "Again: hydroxychloroquine (at most 5 mg/kg = 255 mg: 200 mg daily, STANDARD), prednisolone. Never again: mycophenolate, enalapril. Instead: azathioprine; labetalol or nifedipine if needed.",
     "options": [
      {
       "t": "Hydroxychloroquine",
       "ok": true,
       "why": "It prevents flares, and lowers the risk for the baby's heart.",
       "ref": "Lupus pregnancy chapter, glance, manage and pearls"
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": true,
       "why": "After long use it must never be stopped suddenly.",
       "ref": "Lupus pregnancy chapter, manage; adrenal reason STANDARD"
      },
      {
       "t": "Mycophenolate",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It causes losses and malformed babies."
      },
      {
       "t": "Enalapril",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It harms the baby's kidneys."
      },
      {
       "t": "None of them",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The flare has already begun."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Instead",
     "q": "What replaces mycophenolate?",
     "sec": "scenarios",
     "teach": "Azathioprine 1–2 mg/kg = 50–100 mg (STANDARD), TPMT or close blood counts. Tell her honestly about the seven weeks with mycophenolate; detailed scan at 18–20 weeks.",
     "options": [
      {
       "t": "Azathioprine, with blood counts, and an honest talk about the first weeks",
       "ok": true,
       "why": "It has protected many mothers and babies.",
       "ref": "Lupus pregnancy chapter, scenarios and manage; dose STANDARD"
      },
      {
       "t": "Methotrexate",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is just as harmful for the baby."
      },
      {
       "t": "Cyclophosphamide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "In early pregnancy it can destroy the baby."
      },
      {
       "t": "Nothing: wait for a flare",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A kidney flare is the greatest danger for both."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protection",
     "q": "What is added from week 12, and why?",
     "sec": "glance",
     "teach": "Aspirin 75–150 mg every evening until about 36 weeks (end STANDARD), calcium. With clotting antibodies: also heparin.",
     "options": [
      {
       "t": "Low-dose aspirin, as pre-eclampsia is far more common in lupus with kidney disease",
       "ok": true,
       "why": "It lowers the risk clearly, if started early.",
       "ref": "Lupus pregnancy chapter, glance and manage"
      },
      {
       "t": "Warfarin for everyone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Harmful for the baby, and not needed without a clot."
      },
      {
       "t": "Nothing, as she has no antibodies",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The earlier kidney flare alone is a reason."
      },
      {
       "t": "Aspirin 1 g three times a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is far too high, and dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Anti-Ro",
     "q": "What does the positive anti-Ro mean for the baby?",
     "sec": "glance",
     "teach": "1–2% heart block (STANDARD). Heart echo of the baby weeks 16–26. Hydroxychloroquine protects. Slow heartbeat under 110: urgent.",
     "options": [
      {
       "t": "Check the baby's heart signal from week 16 to 26",
       "ok": true,
       "why": "A slow heartbeat found early may still be influenced.",
       "ref": "Lupus pregnancy chapter, glance, invest and scenarios"
      },
      {
       "t": "The baby will surely have lupus",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Most babies of such mothers are healthy."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There is no reason for it."
      },
      {
       "t": "It means nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The baby's heart could stop conducting, unnoticed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week 29",
     "q": "At 29 weeks: BP 152/98, protein much higher. Pre-eclampsia, or lupus?",
     "sec": "ddx",
     "teach": "Lupus: blood and casts in urine, low complement, rising dsDNA, joints, rash. Pre-eclampsia: quiet sediment, normal complement, high uric acid/liver, sFlt-1/PlGF high. Sometimes both.",
     "options": [
      {
       "t": "Compare urine sediment, complement and dsDNA with the first values, and admit her",
       "ok": true,
       "why": "One needs steroid, and the other needs birth.",
       "ref": "Lupus pregnancy chapter, ddx and scenarios"
      },
      {
       "t": "Surely pre-eclampsia: caesarean tonight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The baby might lose eight weeks without need."
      },
      {
       "t": "Surely lupus: only more steroid",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She could get fits from pre-eclampsia."
      },
      {
       "t": "Look again in four weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Both diseases can kill in days."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lupus and pregnant: never stop hydroxychloroquine.</b></li><li>Out: mycophenolate, methotrexate, ACE inhibitor. In: azathioprine.</li><li>Aspirin from week 12. Anti-Ro: the baby's heart from week 16.</li><li>Late pressure and protein: flare or pre-eclampsia? Compare the values.</li></ul>"
  });

  add({
   "id": "creatinine-rises-while-he-drains-67m",
   "chapter": "cardiorenal-syndrome",
   "chapterTitle": "Cardiorenal syndrome",
   "title": "The number that made them stop",
   "teaser": "A 67-year-old man with a failing heart is losing his swelling. But creatinine has gone up from 1.4 to 1.7. 'Stop the water tablet,' says the night order.",
   "specialty": "Cardiology / Nephrology",
   "hue": 192,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat the Congestion",
   "diagnosis": "Kidneys congested by a failing heart (cardiorenal syndrome)",
   "patient": "Man, 67 years, 74 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "116/72",
    "Pulse": "82",
    "SpO2": "92%",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Stopped too early, the water comes back, and he with it."
   },
   "objectives": [
    {
     "t": "Read the number together with the patient",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure whether the drug works",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the true alarm",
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
   "intro": "<p>His <b>legs are swollen up to the thighs</b>. In two days he has lost <b>three kilograms of water</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath, lying flat, weight per day, urine, salt, tablets, ibuprofen, contrast, dizziness, usual creatinine",
       "a": "<b>Still sleeps on three pillows; 77 to 74 kg; dry weight 66; no dizziness; no ibuprofen or contrast; usual creatinine 1.3.</b>",
       "k": "key",
       "min": 1,
       "why": "He is still eight kilograms over his dry weight.",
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
       "t": "Neck veins, legs, lungs, belly, warm or cold, pressure standing, mind",
       "a": "<b>Neck veins full up to the ear; legs pit to the thigh; crackles below; hands WARM; no fall on standing; clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Warm and wet: go on draining. Cold and wet: the pump needs help.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, potassium, urea: every day",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.4 to 1.7 mg/dL; potassium 4.2.</b>",
       "k": "key",
       "why": "A small rise while water leaves is usually harmless.",
       "sec": "invest"
      },
      {
       "t": "Urine sodium two hours after furosemide",
       "tier": 1,
       "tat": 10,
       "a": "<b>34 mmol/L.</b>",
       "k": "key",
       "why": "Under 50–70: the dose is too small. This is the true problem.",
       "sec": "invest"
      },
      {
       "t": "Echo",
       "tier": 2,
       "tat": 25,
       "a": "<b>Pump function 28%; wide great vein.</b>",
       "k": "key",
       "why": "The wide vein shows that pressure backs up into the kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The night order",
     "q": "Creatinine is 1.7, and he is still very swollen. Do you stop furosemide?",
     "sec": "pearls",
     "teach": "Swollen + creatinine slightly up = go on. Dry (flat veins, fall on standing) + creatinine up = pause.",
     "options": [
      {
       "t": "No: he is still full of water, so go on",
       "ok": true,
       "why": "The kidneys suffer from back-pressure, and draining helps them.",
       "ref": "Cardiorenal chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, until creatinine is 1.3",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would fill up again within days."
      },
      {
       "t": "Yes, and give two litres of saline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could flood his lungs tonight."
      },
      {
       "t": "Yes, and stop all heart tablets",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They keep his heart alive."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Does it work",
     "q": "Urine sodium after two hours is 34. What does it tell you?",
     "sec": "scenarios",
     "teach": "Under 50–70 mmol/L after 2 h, or under 100–150 mL/h of urine: double the dose now, do not wait for tomorrow.",
     "options": [
      {
       "t": "The dose is too low: double it now",
       "ok": true,
       "why": "Below its threshold furosemide does almost nothing.",
       "ref": "Cardiorenal chapter, glance and scenarios"
      },
      {
       "t": "The dose is too high",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then much sodium would leave."
      },
      {
       "t": "He should eat more salt",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would hold more water."
      },
      {
       "t": "Measure again in a week",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "He would lose a week, lying in bed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still too little",
     "q": "Even at a high dose little comes. What do you add?",
     "sec": "glance",
     "teach": "A second drug from another place in the kidney: metolazone/thiazide or acetazolamide. Potassium, sodium, magnesium daily. Then ultrafiltration.",
     "options": [
      {
       "t": "A thiazide type (metolazone) or acetazolamide, with daily potassium and sodium",
       "ok": true,
       "why": "Two brakes on salt at two places work together.",
       "ref": "Cardiorenal chapter, glance and Bhutan note"
      },
      {
       "t": "A second drug, and no blood tests",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Potassium can crash within a day."
      },
      {
       "t": "Ibuprofen for the swelling",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It closes the kidney, and holds water."
      },
      {
       "t": "Much more to drink",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It works against everything you do."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other tablets",
     "q": "What about his heart tablets (ACE inhibitor, spironolactone, dapagliflozin) at 1.7?",
     "sec": "manage",
     "teach": "Go on. Stop only: potassium above 6, low pressure with symptoms, true kidney failure. A small dip after dapagliflozin is expected.",
     "options": [
      {
       "t": "Go on with them, and check potassium and pressure",
       "ok": true,
       "why": "They prolong his life. A small rise is expected.",
       "ref": "Cardiorenal chapter, glance and pearls"
      },
      {
       "t": "Stop all for ever",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would raise his risk of dying."
      },
      {
       "t": "Double all today",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is too much at once for pressure and potassium."
      },
      {
       "t": "Replace them with vitamins",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They do not support a failing heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True alarm",
     "multi": true,
     "q": "Which signs would really make you change course? Select all.",
     "sec": "scenarios",
     "teach": "Cold, low pressure, confused, no urine = weak output: heart-strengthening drip, specialist. Flat veins + dizziness on standing = too dry: pause.",
     "options": [
      {
       "t": "Cold hands, BP 78/50 and no urine",
       "ok": true,
       "why": "The pump is failing: he needs support, not only drainage.",
       "ref": "Cardiorenal chapter, scenarios"
      },
      {
       "t": "Flat neck veins and dizziness on standing",
       "ok": true,
       "why": "He is dry now: pause the drug.",
       "ref": "Cardiorenal chapter, ddx; signs STANDARD"
      },
      {
       "t": "Potassium of 6.4",
       "ok": true,
       "why": "Such a potassium can stop his heart.",
       "ref": "Cardiorenal chapter, glance"
      },
      {
       "t": "He passes urine often",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That is exactly what we want to see."
      },
      {
       "t": "He has lost another kilogram",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He still has some to lose."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Creatinine a little up, and still swollen: go on draining.</b></li><li>Urine sodium after two hours tells whether the dose is enough.</li><li>Double the dose, then add a second drug.</li><li>Cold, low pressure, no urine: that is the true alarm.</li></ul>"
  });
})();
