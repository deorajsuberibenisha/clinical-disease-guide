/* Clinical Quest cases, set 485 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look twice before you treat.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "yellow-with-shaking-chills-58f",
   "chapter": "choledocholithiasis",
   "chapterTitle": "Choledocholithiasis (common bile duct stones)",
   "title": "Which test, for which stone?",
   "teaser": "Three women have gallstones and abnormal liver tests. One is yellow, one is well, one is shaking with fever. The same request form is lying ready for all three.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 50,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Risk Before Scope",
   "diagnosis": "Stone in the bile duct",
   "patient": "Woman, 58 years, 56 kg",
   "setting": "Regional hospital, scope service in the capital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "84",
    "BP": "128/76",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The right test at the right time saves her from two dangers."
   },
   "objectives": [
    {
     "t": "Sort by risk",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the scope only as treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not forget the gallbladder",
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
   "intro": "<p>For two days she has been <b>yellow, with dark urine</b>. A week ago she had <b>cramps under the right ribs</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, fever, shaking, stool and urine colour, itching, weight, earlier surgery, tablets, blood thinners",
       "a": "<b>Cramps after fatty food; no fever or shaking; pale stools; itching; weight steady; gallstones known for four years; no blood thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain before yellow skin suggests a stone. Painless yellow skin with weight loss suggests a tumour.",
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
       "t": "Eyes, belly, gallbladder, liver, mind, refill",
       "a": "<b>Yellow eyes; mild tenderness on the right; no lump; warm hands; clear mind.</b>",
       "k": "key",
       "min": 1,
       "why": "A large painless gallbladder would mean a tumour rather than a stone.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bilirubin, ALP, ALT, white cells, clotting, lipase",
       "tier": 1,
       "tat": 25,
       "a": "<b>Bilirubin 5.6 mg/dL; ALP three times normal; ALT 160; white cells normal; INR 1.4; lipase normal.</b>",
       "k": "key",
       "why": "Over 4 mg/dL with a wide duct: high risk. INR needs vitamin K before a scope (STANDARD).",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Stones in the gallbladder; duct 10 mm; its lower end is hidden by gas.</b>",
       "k": "key",
       "why": "A normal duct is up to about 6 mm.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "High risk",
     "q": "Bilirubin 5.6 and a duct of 10 mm. What is the right next step?",
     "sec": "glance",
     "teach": "High risk (stone seen, bile infection, or bilirubin > 4 + wide duct): ERCP. Middle: MRCP or EUS. Low: straight to gallbladder surgery.",
     "options": [
      {
       "t": "ERCP, to remove the stone",
       "ok": true,
       "why": "Here the chance of a stone is high enough for treatment straight away.",
       "ref": "Choledocholithiasis chapter, glance and scenarios"
      },
      {
       "t": "Wait for three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Infection or pancreatitis could come first."
      },
      {
       "t": "Remove only the gallbladder",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The stone would stay in the duct."
      },
      {
       "t": "Tablets to dissolve the stone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No tablet dissolves a stone that blocks the duct."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Middle risk",
     "q": "The second woman is 60, well, with a slightly raised ALT and a duct of 5 mm. Is ERCP right for her?",
     "sec": "scenarios",
     "teach": "No: MRCP or EUS first. ERCP can cause pancreatitis in 5–10% (STANDARD). It treats, it does not search.",
     "options": [
      {
       "t": "No: first MRCP or an ultrasound scope",
       "ok": true,
       "why": "ERCP can cause pancreatitis, and is not for searching.",
       "ref": "Choledocholithiasis chapter, scenarios and pearls"
      },
      {
       "t": "Yes, to be certain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Certainty would cost her a real danger."
      },
      {
       "t": "Yes, without telling her the risks",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She must know the risks and agree."
      },
      {
       "t": "No test at all, ever",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A hidden stone could make her ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Shaking",
     "q": "The third woman: yellow, 39.6 °C, BP 82/50, confused. What now?",
     "sec": "scenarios",
     "teach": "Severe bile infection: fluid, antibiotics within the hour, noradrenaline, and drain the duct urgently (within 12–24 h, STANDARD). No ERCP near: drain through the skin or transfer.",
     "options": [
      {
       "t": "Antibiotics and fluid now, and get the duct drained urgently",
       "ok": true,
       "why": "Antibiotics alone do not open a closed duct.",
       "ref": "Choledocholithiasis chapter, scenarios and pearls"
      },
      {
       "t": "Antibiotics, and look again in a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would die with a closed duct."
      },
      {
       "t": "First an MRCP next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The picture is clear. She needs drainage."
      },
      {
       "t": "Remove the gallbladder tonight",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not open the duct, and she is too ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safer scope",
     "multi": true,
     "q": "Before the first woman's ERCP: what makes it safer? Select all.",
     "sec": "glance",
     "teach": "Diclofenac 100 mg into the rectum just before (kidneys and allergy checked), vitamin K if INR is high, consent, an experienced team.",
     "options": [
      {
       "t": "Diclofenac 100 mg into the rectum, if kidneys and stomach allow it",
       "ok": true,
       "why": "It clearly lowers the risk of pancreatitis.",
       "ref": "Choledocholithiasis chapter, glance and drugs"
      },
      {
       "t": "Vitamin K, and check INR again",
       "ok": true,
       "why": "Without bile she cannot take up vitamin K. STANDARD.",
       "ref": "Choledocholithiasis chapter; STANDARD"
      },
      {
       "t": "Explain benefit and risk, and ask for consent",
       "ok": true,
       "why": "Bleeding, pancreatitis and a tear are rare, but real.",
       "ref": "Choledocholithiasis chapter, complications; STANDARD"
      },
      {
       "t": "A large breakfast",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her stomach must be empty."
      },
      {
       "t": "Aspirin and clopidogrel",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They would make bleeding worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not finished",
     "q": "The stone is out, and she feels wonderful. What is still missing?",
     "sec": "pearls",
     "teach": "Gallbladder out, best in the same stay. Otherwise new stones, pancreatitis, infection.",
     "options": [
      {
       "t": "Remove the gallbladder, if possible in the same stay",
       "ok": true,
       "why": "It is the factory of the stones.",
       "ref": "Choledocholithiasis chapter, glance and pearls"
      },
      {
       "t": "Nothing",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The next stone is already waiting."
      },
      {
       "t": "An ERCP every year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It carries risk each time, and does not cure."
      },
      {
       "t": "Never eat fat again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A diet does not remove stones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High risk: ERCP. Middle: MRCP or EUS. Low: gallbladder surgery.</b></li><li>ERCP treats. It does not search.</li><li>Fever + yellow + low pressure: antibiotics and drainage, urgently.</li><li>Then remove the gallbladder.</li></ul>"
  });

  add({
   "id": "after-the-festival-vomiting-39m",
   "chapter": "alcoholic-ketoacidosis",
   "chapterTitle": "Alcoholic ketoacidosis (AKA)",
   "title": "Acid, but no sugar",
   "teaser": "After a week of ara and three days of vomiting, a 39-year-old man breathes fast. His blood is acid and full of ketones. 'Start insulin,' says the protocol. Glucose is 68.",
   "specialty": "Emergency medicine",
   "hue": 66,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Insulin",
   "diagnosis": "Alcoholic ketoacidosis",
   "patient": "Man, 39 years, 54 kg",
   "setting": "District hospital",
   "vitals": {
    "Glucose": "68 mg/dL",
    "RR": "32",
    "Pulse": "124",
    "BP": "102/64"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong protocol could kill him within an hour."
   },
   "objectives": [
    {
     "t": "Look at the sugar before the protocol",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give thiamine, then sugar with salt",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Search for what hides behind it",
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
   "intro": "<p>After <b>a week of heavy drinking</b> he has <b>vomited for three days</b>, and eaten nothing. His belly hurts.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drinking, last drink, food, diabetes, home-made or industrial alcohol, sight, tablets, vomit with blood, fits",
       "a": "<b>Last ara two days ago; no food for three days; no diabetes; ordinary ara; sight normal; no tablets; no blood; no fits yet.</b>",
       "k": "key",
       "min": 1,
       "why": "No drink for two days: withdrawal is coming as well.",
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
       "t": "Breathing, wetness, belly, hands, eye movements, walk, mind",
       "a": "<b>Deep breathing; dry; tender above the navel, soft; hands tremble; eyes jerk to the side; clear mind.</b>",
       "k": "key",
       "min": 1,
       "why": "Jerking eyes: his brain already lacks thiamine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Gas, glucose, ketones in the BLOOD",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.16; glucose 68 mg/dL; ketones 5.8 mmol/L.</b>",
       "k": "key",
       "why": "The urine strip can look nearly normal, as it misses the main ketone.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, phosphate",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 2.6; magnesium 0.5; phosphate 0.6 mmol/L.</b>",
       "k": "key",
       "why": "All three will fall further once sugar runs.",
       "sec": "invest"
      },
      {
       "t": "Lipase, lactate, blood count, chest X-ray",
       "tier": 1,
       "tat": 30,
       "a": "<b>Lipase normal; lactate 2.8; the others normal.</b>",
       "k": "key",
       "why": "Pancreatitis, infection and bleeding often stand behind it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which acid",
     "q": "Ketones are high, glucose 68, after drinking and hunger. What is it?",
     "sec": "glance",
     "teach": "Diabetic acid: sugar usually above 200–250. Drinker's acid: sugar normal or low, after a binge + vomiting.",
     "options": [
      {
       "t": "Alcoholic ketoacidosis",
       "ok": true,
       "why": "Hunger and alcohol have made the ketones.",
       "ref": "AKA chapter, glance"
      },
      {
       "t": "Diabetic ketoacidosis",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without diabetes and with 68 mg/dL, no."
      },
      {
       "t": "Methanol poisoning, certainly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Think of it if ketones do not explain the acid, or sight is blurred."
      },
      {
       "t": "Panic",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It makes blood alkaline, not acid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Insulin",
     "q": "The nurse holds insulin ready. What do you say?",
     "sec": "pearls",
     "teach": "No insulin. Sugar turns off the ketones, as it raises his own insulin.",
     "options": [
      {
       "t": "'Stop. At 68 it could kill him. He needs sugar and salt water'",
       "ok": true,
       "why": "His own insulin wakes up as soon as sugar comes.",
       "ref": "AKA chapter, glance and pearls"
      },
      {
       "t": "'Yes, a small dose'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Even a small dose could give fits and brain damage."
      },
      {
       "t": "'Yes, by protocol'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The protocol is for another disease."
      },
      {
       "t": "'First bicarbonate'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is rarely needed, and lowers potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "multi": true,
     "q": "What do you give, and in which order? Select all that belong.",
     "sec": "glance",
     "teach": "Thiamine first (his eyes jerk: 500 mg IV three times a day). Potassium at 2.6 before or with the sugar. Then 5% dextrose-saline. Magnesium, phosphate.",
     "options": [
      {
       "t": "Thiamine 500 mg IV first, three times a day",
       "ok": true,
       "why": "Sugar without it can damage his brain for ever.",
       "ref": "AKA chapter, glance and pearls; dose from Wernicke chapter"
      },
      {
       "t": "Potassium and magnesium from the start",
       "ok": true,
       "why": "Sugar pushes potassium into cells, and 2.6 could become deadly.",
       "ref": "AKA chapter, scenarios and glance"
      },
      {
       "t": "Then 5% glucose with salt water",
       "ok": true,
       "why": "It fills him, and stops the ketones.",
       "ref": "AKA chapter, glance and manage"
      },
      {
       "t": "Plain salt water only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It fills him, but leaves the hunger that makes the acid."
      },
      {
       "t": "10 units of insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At 68 mg/dL it is dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next danger",
     "q": "Eight hours later his acid is almost gone. But he sweats, trembles, and sees insects. What is it, and what do you give?",
     "sec": "complications",
     "teach": "Withdrawal with delirium: diazepam by symptoms, quiet room, go on with thiamine, sugar, magnesium. Check glucose and infection.",
     "options": [
      {
       "t": "Alcohol withdrawal: diazepam in repeated doses, by a symptom score",
       "ok": true,
       "why": "His last drink was two and a half days ago.",
       "ref": "AKA chapter, complications; treatment STANDARD"
      },
      {
       "t": "Haloperidol alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Alone it can bring on fits in withdrawal."
      },
      {
       "t": "Ara, to calm him",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It starts the circle again."
      },
      {
       "t": "Tie him, and leave",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is dangerous and cruel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before home",
     "q": "He is well on day 4. What prevents the next time?",
     "sec": "glance",
     "teach": "Short, respectful talk; help to stop; thiamine tablets; food; follow-up in a week; family; look for depression.",
     "options": [
      {
       "t": "A respectful talk, a fixed appointment with the alcohol service, thiamine and food",
       "ok": true,
       "why": "This is the day when he may be ready.",
       "ref": "AKA chapter, Bhutan note"
      },
      {
       "t": "'Drink less', at the door",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It seldom changes anything."
      },
      {
       "t": "Nothing: it is his own fault",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is an illness that can be treated."
      },
      {
       "t": "Insulin for home",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He has no diabetes, and it could kill him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Acid + ketones: look at the glucose. Normal or low in a drinker = no insulin.</b></li><li>Thiamine, potassium, then sugar with salt.</li><li>Measure ketones in the blood, not the urine.</li><li>Then expect withdrawal.</li></ul>"
  });

  add({
   "id": "fingers-cramp-after-goitre-surgery-44f",
   "chapter": "hypoparathyroidism",
   "chapterTitle": "Hypoparathyroidism",
   "title": "The neck is healed. The hands cramp",
   "teaser": "A day after goitre surgery, a 44-year-old woman's lips tingle and her hands bend into a claw. 'She is nervous,' says the night note.",
   "specialty": "Endocrinology / Surgery",
   "hue": 168,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Calcium and Magnesium",
   "diagnosis": "Low calcium after thyroid surgery",
   "patient": "Woman, 44 years, 53 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Pulse": "96",
    "BP": "118/72",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Next could come a closed throat, a fit, or a fatal rhythm."
   },
   "objectives": [
    {
     "t": "Hear the tingling as an alarm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give calcium safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Set the long-term goal lower than normal",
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
   "intro": "<p>The day after her <b>whole thyroid was removed</b>, her <b>lips tingle, and her hands cramp</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation, tingling, cramps, voice, breathing, neck swelling, earlier calcium, vitamin D, water tablets, heart drugs",
       "a": "<b>Whole thyroid out for a large goitre; tingling since the night; voice normal; no neck swelling; no digoxin; seldom in the sun.</b>",
       "k": "key",
       "min": 1,
       "why": "Neck swelling with trouble breathing would mean bleeding: open the wound at the bed.",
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
       "t": "Tapping the cheek, cuff on the arm for three minutes, breathing sound, neck",
       "a": "<b>Mouth twitches on tapping; hand cramps under the cuff; quiet breathing; neck flat.</b>",
       "k": "key",
       "min": 1,
       "why": "The nerves are over-excited. The throat could be next.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium corrected for albumin, magnesium, phosphate, PTH",
       "tier": 1,
       "tat": 20,
       "a": "<b>Calcium 1.78 mmol/L (7.1 mg/dL); magnesium 0.52; phosphate high; PTH 4 pg/mL.</b>",
       "k": "key",
       "why": "Low calcium with low PTH: the four small glands are hurt or gone.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>QTc 508 ms.</b>",
       "k": "key",
       "why": "Low calcium lengthens it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What happened",
     "q": "Low calcium, high phosphate, low PTH, a day after thyroid surgery. Why?",
     "sec": "glance",
     "teach": "Four rice-grain glands behind the thyroid hold calcium up. After surgery they are stunned, or missing. Usually recovers in weeks. Over 12 months: permanent.",
     "options": [
      {
       "t": "The small parathyroid glands were hurt or removed",
       "ok": true,
       "why": "They sit right behind the thyroid.",
       "ref": "Hypoparathyroidism chapter, glance"
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear can cause tingling, but not calcium of 1.78."
      },
      {
       "t": "She drank too little milk",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One day without milk does not do this."
      },
      {
       "t": "Too much thyroid hormone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would rather raise calcium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What do you give now?",
     "sec": "scenarios",
     "teach": "Calcium gluconate 10%, 10–20 mL in 50–100 mL of 5% glucose over 10 min, on an ECG monitor. Then a drip. Not fast, not next to the vein (doses STANDARD).",
     "options": [
      {
       "t": "Calcium gluconate 10%, 10–20 mL slowly over ten minutes, on a monitor, and then a drip",
       "ok": true,
       "why": "The cramps stop within minutes.",
       "ref": "Hypoparathyroidism chapter, scenarios and glance; dose STANDARD"
      },
      {
       "t": "The same dose as a quick push",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A quick push can stop her heart."
      },
      {
       "t": "A paper bag to breathe into",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It treats the wrong thing, and wastes time."
      },
      {
       "t": "Calcium tablets, and see tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "With cramps and a long QT, tablets are too slow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No answer",
     "q": "After three doses calcium is still 1.8. What have you forgotten?",
     "sec": "scenarios",
     "teach": "Magnesium 0.52: without it calcium does not rise. Magnesium sulfate 2 g IV over 15–60 minutes (STANDARD).",
     "options": [
      {
       "t": "Magnesium: give it now",
       "ok": true,
       "why": "Without magnesium, calcium cannot rise.",
       "ref": "Hypoparathyroidism chapter, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "A fourth dose of calcium, and a fifth",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The door stays closed without magnesium."
      },
      {
       "t": "Phosphate",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would bind calcium, and lower it further."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It drives calcium out with the urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "multi": true,
     "q": "She goes home on day 5. What belongs to it? Select all.",
     "sec": "manage",
     "teach": "Calcium with food, calcitriol (ACTIVE vitamin D), check calcium in 1 week, know the signs, never run out, calcium 2–4 hours apart from thyroxine (STANDARD).",
     "options": [
      {
       "t": "Calcium tablets AND calcitriol",
       "ok": true,
       "why": "Without PTH ordinary vitamin D is not switched on.",
       "ref": "Hypoparathyroidism chapter, manage and pearls"
      },
      {
       "t": "She knows: tingling round the mouth = come at once",
       "ok": true,
       "why": "The body warns early, if she knows the sign.",
       "ref": "Hypoparathyroidism chapter, Bhutan note"
      },
      {
       "t": "Calcium and thyroxine at different times of day",
       "ok": true,
       "why": "Calcium catches thyroxine in the gut. STANDARD.",
       "ref": "Hypoparathyroidism chapter, drugs; STANDARD"
      },
      {
       "t": "Ordinary vitamin D alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It stays asleep without PTH."
      },
      {
       "t": "Stop everything when the tingling is gone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would come back within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Goal",
     "q": "A year later she still needs treatment. Which calcium level is the goal?",
     "sec": "pearls",
     "teach": "Low-normal. Without PTH the kidneys lose calcium: a high-normal level gives stones and kidney damage. Check 24-hour urine calcium.",
     "options": [
      {
       "t": "The lower end of normal, without cramps",
       "ok": true,
       "why": "It protects her kidneys from stones and chalk.",
       "ref": "Hypoparathyroidism chapter, glance and pearls"
      },
      {
       "t": "As high as possible",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Stones and failing kidneys would follow."
      },
      {
       "t": "The upper end of normal",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It looks good on paper, and harms the kidneys."
      },
      {
       "t": "It does not matter",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Too low gives fits, and too high gives stones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tingling lips after thyroid surgery: calcium, magnesium and ECG now.</b></li><li>Calcium gluconate slowly, on a monitor.</li><li>It does not rise? Magnesium.</li><li>Long term: calcitriol, and calcium in the lower part of normal.</li></ul>"
  });

  add({
   "id": "appendix-that-was-not-9f",
   "chapter": "mis-c",
   "chapterTitle": "Multisystem inflammatory syndrome in children (MIS-C / PIMS-TS)",
   "title": "It looked like an appendix",
   "teaser": "A nine-year-old girl with five days of fever is booked for removal of her appendix. Her eyes are red, her palms too. Then her pressure falls, and fluid makes her worse.",
   "specialty": "Paediatrics / Critical care",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Heart Is Weak",
   "diagnosis": "Inflammation of many organs after COVID-19 (MIS-C)",
   "patient": "Girl, 9 years, 26 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "39.7 °C",
    "Pulse": "158",
    "BP": "76/40",
    "SpO2": "93%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart is weak, and each fast drip harms her."
   },
   "objectives": [
    {
     "t": "Look past the belly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Feed the heart, not the lungs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm the inflammation in time",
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
   "intro": "<p>She has had <b>fever for five days, with belly pain and red eyes</b>. After two fast drips she <b>breathes worse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, belly, rash, eyes, lips, cough, illness a month ago, contacts, ticks, mosquitoes, tablets",
       "a": "<b>Five days over 39 °C; pain all over the belly, diarrhoea; rash; the family had fever and lost their sense of smell four weeks ago; no tick bite; no mosquito area.</b>",
       "k": "key",
       "min": 1,
       "why": "A mild virus 2–6 weeks before is the key question.",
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
       "t": "Eyes, mouth, skin, nodes, belly, liver, heart, refill, black tick mark",
       "a": "<b>Red eyes without pus; red cracked lips; rash; belly soft, tender everywhere; liver 4 cm; gallop; refills in 5 seconds; no black mark.</b>",
       "k": "key",
       "min": 1,
       "why": "Large liver, gallop, worse after fluid: the pump is failing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP, blood count, troponin, BNP, D-dimer",
       "tier": 1,
       "tat": 25,
       "a": "<b>CRP 248; lymphocytes 600; platelets 110,000; troponin and BNP high.</b>",
       "k": "key",
       "why": "Several organs at once. An appendix does not raise troponin.",
       "sec": "invest"
      },
      {
       "t": "Echo",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pump function 36% (normal over 55%); left coronary artery a little wide.</b>",
       "k": "key",
       "why": "It decides fluid, drugs and follow-up.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures; tests for dengue and scrub typhus; COVID antibodies; ultrasound of the belly",
       "tier": 1,
       "tat": 40,
       "a": "<b>First three negative; antibodies positive; appendix normal.</b>",
       "k": "key",
       "why": "In our country exclude scrub typhus and dengue, which can look the same.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One name",
     "q": "Fever, belly, red eyes, rash and a weak heart, four weeks after a virus in the family. What is it?",
     "sec": "glance",
     "teach": "MIS-C: under 21, fever, high CRP, 2 or more organs, 2–6 weeks after COVID-19, no other cause.",
     "options": [
      {
       "t": "Inflammation of many organs after COVID-19",
       "ok": true,
       "why": "Belly, heart, skin and blood are all involved.",
       "ref": "MIS-C chapter, glance"
      },
      {
       "t": "Appendicitis",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The ultrasound is normal, and it does not weaken the heart."
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It does not give a pump function of 36%."
      },
      {
       "t": "Allergy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not cause five days of 39.7 °C."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "BP is 76/40, and fluid made her worse. What now?",
     "sec": "pearls",
     "teach": "Weak pump: small fluid steps 5 mL/kg = 130 mL at most, with looking again; adrenaline drip 0.05–0.1 µg/kg/min (STANDARD). Intensive care.",
     "options": [
      {
       "t": "Start an adrenaline drip, stop the fast fluid, and move her to intensive care",
       "ok": true,
       "why": "A weak pump drowns in fluid.",
       "ref": "MIS-C chapter, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "A third fast drip",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her lungs would fill with water."
      },
      {
       "t": "Theatre for the appendix",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The anaesthetic could stop her heart."
      },
      {
       "t": "A beta-blocker for the pulse of 158",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The fast pulse keeps her alive."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm it",
     "q": "Cultures are taken. What calms the inflammation, at 26 kg?",
     "sec": "glance",
     "teach": "Immunoglobulin 2 g/kg = 52 g, slowly over 12–24 h with a weak heart (STANDARD), PLUS methylprednisolone 1–2 mg/kg/day = 26–52 mg (STANDARD). No IVIG: steroid is the base. Ceftriaxone until sepsis is excluded.",
     "options": [
      {
       "t": "Immunoglobulin 52 g slowly, plus methylprednisolone, and ceftriaxone until sepsis is excluded",
       "ok": true,
       "why": "Both together work better than one alone.",
       "ref": "MIS-C chapter, glance and Bhutan note; steroid dose STANDARD"
      },
      {
       "t": "Antibiotics alone for two weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The heart would get worse."
      },
      {
       "t": "Immunoglobulin 5.2 g",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is a tenth of the dose."
      },
      {
       "t": "Ibuprofen",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It harms kidneys that already get little blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No immunoglobulin",
     "q": "The hospital has no immunoglobulin, and the next is a day away. What do you do?",
     "sec": "manage",
     "teach": "Do not wait: methylprednisolone now, look for scrub typhus/dengue once more, transfer.",
     "options": [
      {
       "t": "Give methylprednisolone now, and arrange transfer",
       "ok": true,
       "why": "Steroid is the mainstay where immunoglobulin is missing.",
       "ref": "MIS-C chapter, Bhutan note"
      },
      {
       "t": "Wait for a day without treatment",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Her heart may not wait for a day."
      },
      {
       "t": "Send her home until it arrives",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She is in shock, and could die at home."
      },
      {
       "t": "Give plasma instead",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is another product, and adds volume."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "She recovers. What must be planned? Select all.",
     "sec": "glance",
     "teach": "Low-dose aspirin 3–5 mg/kg = 78–130 mg (STANDARD) if platelets allow, echo after 2 and 6 weeks, steroid lowered slowly, no sport for 3–6 months, live vaccines later after immunoglobulin (STANDARD).",
     "options": [
      {
       "t": "Echo again after two and six weeks",
       "ok": true,
       "why": "A bulge in the coronary artery can appear late.",
       "ref": "MIS-C chapter, glance and pearls"
      },
      {
       "t": "Low-dose aspirin until the heart specialist stops it",
       "ok": true,
       "why": "It keeps clots out of the arteries.",
       "ref": "MIS-C chapter, glance and drugs"
      },
      {
       "t": "No sport for some months, and a check before starting again",
       "ok": true,
       "why": "An inflamed heart can stop during effort.",
       "ref": "MIS-C chapter; STANDARD"
      },
      {
       "t": "Nothing, as she looks well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The artery gives no pain."
      },
      {
       "t": "Aspirin 1,000 mg daily for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is far too much for this purpose."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + belly pain + red eyes or rash, weeks after a virus: test the heart.</b></li><li>Worse after fluid = weak pump: adrenaline, not more drip.</li><li>Immunoglobulin plus steroid. Without it: steroid now.</li><li>Echo at 2 and 6 weeks.</li></ul>"
  });

  add({
   "id": "cough-sugar-and-vision-52m",
   "chapter": "att-adverse-effects",
   "chapterTitle": "Anti-TB drug adverse effects (overview)",
   "title": "The cure that took his colours",
   "teaser": "A 52-year-old tailor has been taking TB tablets for ten weeks. He now mixes up red and green thread. 'Your eyes are getting old,' he is told.",
   "specialty": "Infectious disease",
   "hue": 130,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Red or Green?",
   "diagnosis": "Damage to the eye nerve by ethambutol",
   "patient": "Man, 52 years, 50 kg",
   "setting": "BHU, and then district hospital",
   "vitals": {
    "BP": "128/78",
    "Pulse": "76",
    "Temp": "36.7 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Stopped today, sight can return. In a month perhaps not."
   },
   "objectives": [
    {
     "t": "Sort small troubles from dangerous ones",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop one drug, not the treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask five questions at each visit",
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
   "intro": "<p>In <b>week ten of TB treatment</b> he <b>can no longer tell red from green</b>, and reads with difficulty.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which tablets, weight and dose, kidneys, both eyes or one, speed, feet, joints, skin, yellow eyes, urine colour, ara",
       "a": "<b>Rifampicin, isoniazid, ethambutol 1,200 mg; weight 50 kg; both eyes, over two weeks; feet tingle a little; orange urine; no rash, no yellow eyes.</b>",
       "k": "key",
       "min": 1,
       "why": "1,200 ÷ 50 = 24 mg/kg. The usual dose is 15–20 (STANDARD). His dose was too high.",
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
       "t": "Each eye: reading chart, colour plates, field, back of the eye, feet",
       "a": "<b>6/24 on both sides; misses 9 of 12 colour plates; dim spot in the centre; back of the eye normal; feet: less feeling.</b>",
       "k": "key",
       "min": 1,
       "why": "The back of the eye looks normal at first. The colour test finds it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.9 mg/dL.</b>",
       "k": "key",
       "why": "Ethambutol leaves by the kidneys. It has built up.",
       "sec": "invest"
      },
      {
       "t": "Liver tests, HbA1c, HIV",
       "tier": 1,
       "tat": 25,
       "a": "<b>Normal; HbA1c 8.4%; HIV negative.</b>",
       "k": "key",
       "why": "Diabetes is common with TB, and adds to the kidney and foot trouble.",
       "sec": "invest"
      },
      {
       "t": "Sputum",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative after two months.</b>",
       "k": "key",
       "why": "The treatment works. It must go on without the culprit.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Culprit",
     "q": "Colours lost, both eyes, in week ten. Which tablet?",
     "sec": "glance",
     "teach": "Ethambutol: colour and sight. Isoniazid: burning feet. Pyrazinamide: joints, liver. Rifampicin: orange urine, interactions.",
     "options": [
      {
       "t": "Ethambutol",
       "ok": true,
       "why": "It harms the eye nerve, and more so with weak kidneys.",
       "ref": "ATT adverse effects chapter, glance and scenarios"
      },
      {
       "t": "Rifampicin",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It colours urine, not sight."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Age does not take colours in two weeks."
      },
      {
       "t": "The needlework",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It tires eyes, but does not take away red and green."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Action",
     "q": "What do you do today?",
     "sec": "scenarios",
     "teach": "Stop ethambutol today and for ever. Rifampicin + isoniazid go on. Eye doctor. No new dose, no 'half dose'.",
     "options": [
      {
       "t": "Stop ethambutol today for good, go on with rifampicin and isoniazid, and send him to the eye doctor",
       "ok": true,
       "why": "The nerve recovers only if the poison ends early.",
       "ref": "ATT adverse effects chapter, scenarios and glance"
      },
      {
       "t": "Stop all TB tablets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "TB would come back, perhaps resistant."
      },
      {
       "t": "Halve ethambutol",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The damage would go on, only slower."
      },
      {
       "t": "New glasses",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They cannot repair a nerve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sort them",
     "multi": true,
     "q": "Which complaints allow the tablets to go on, with help? Select all.",
     "sec": "glance",
     "teach": "Go on: orange urine, mild nausea (food), joint pain (pain tablet), burning feet (pyridoxine), itch without rash. STOP: yellow eyes, rash with fever or blisters, sight, bleeding, confusion.",
     "options": [
      {
       "t": "Orange urine",
       "ok": true,
       "why": "It is harmless, and must be told before the first tablet.",
       "ref": "ATT adverse effects chapter, glance and pearls"
      },
      {
       "t": "Burning feet: add pyridoxine",
       "ok": true,
       "why": "It helps well, if given early.",
       "ref": "ATT adverse effects chapter, glance"
      },
      {
       "t": "Mild joint pain: a pain tablet",
       "ok": true,
       "why": "It passes after pyrazinamide ends.",
       "ref": "ATT adverse effects chapter, glance"
      },
      {
       "t": "Yellow eyes",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Stop all today: the liver can fail."
      },
      {
       "t": "Rash with fever and sore mouth",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Stop all today: it can be deadly, and these drugs are not tried again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A young woman",
     "q": "A 24-year-old woman on rifampicin takes the contraceptive pill. What must she know?",
     "sec": "pearls",
     "teach": "Rifampicin makes the pill (and implant) fail. DMPA injection or copper coil. Also weakens warfarin, HIV drugs, gliclazide, steroid.",
     "options": [
      {
       "t": "The pill no longer protects her. The three-month injection or a copper coil does",
       "ok": true,
       "why": "Rifampicin breaks down the hormone faster.",
       "ref": "ATT adverse effects chapter, Bhutan note and pearls"
      },
      {
       "t": "Nothing changes",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She could become pregnant without wanting it."
      },
      {
       "t": "Two pills a day solve it",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Doubling the pill is not reliable."
      },
      {
       "t": "Stop rifampicin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is the heart of TB treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Each visit",
     "q": "What prevents the next patient's damage?",
     "sec": "glance",
     "teach": "Before: weight, dose, creatinine, colour plates. At each visit five questions: eyes? feet? skin? yellow? joints? New weight = new dose.",
     "options": [
      {
       "t": "Check weight, kidneys and colour sight before the first dose, and ask five questions at every visit",
       "ok": true,
       "why": "It takes two minutes: eyes, feet, skin, yellow eyes, joints.",
       "ref": "ATT adverse effects chapter, Bhutan note and pearls"
      },
      {
       "t": "Tell nobody about side effects, to avoid worry",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then he comes when it is too late."
      },
      {
       "t": "See him only at the end of treatment",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The harm begins in week six to ten."
      },
      {
       "t": "The same dose for everybody",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He weighed 50 kg, with weak kidneys."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>TB treatment and worse colours or sight: stop ethambutol today.</b></li><li>Dose by weight and kidneys, colour plates first.</li><li>Orange urine is harmless. Yellow eyes are not.</li><li>Each visit: eyes, feet, skin, yellow, joints.</li></ul>"
  });
})();
