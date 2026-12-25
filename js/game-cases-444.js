/* Clinical Quest cases, set 444 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: gut and liver.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "gerd-61-food-sticking-third-ppi-doma",
   "chapter": "gerd-adult",
   "chapterTitle": "Gastro-oesophageal Reflux Disease — Adults",
   "title": "The third box of omeprazole",
   "teaser": "A 61-year-old man from Bumthang has had heartburn for years. He now wants a third box of omeprazole. When asked, he says that rice 'stops halfway', then drinks also got slower, and his gho is looser. The clinic has written 'GERD, repeat'.",
   "specialty": "Gastroenterology",
   "hue": 33,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Where Does the Rice Stop?",
   "diagnosis": "Oesophageal cancer hidden behind long-standing reflux",
   "patient": "Man, 61 (54 kg)",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "88",
    "BP": "116/70",
    "Weight": "−9 kg in 4 months",
    "Hb": "9.6 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Acid tablets ease the pain while the tumour closes his gullet."
   },
   "objectives": [
    {
     "t": "See the alarm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Investigate and support",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat ordinary reflux properly",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Long heartburn, now <b>food sticking</b>, <b>weight loss</b> and anaemia.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What sticks, order, pain, weight, bleeding, smoking, doma, alcohol, family, chest pain on effort",
       "a": "<b>Solids for 3 months, then soft food; 9 kg lost; no black stool; smokes, chews doma with tobacco, drinks ara; no effort pain.</b>",
       "k": "key",
       "min": 1,
       "why": "Solids first and then liquids means a growing narrowing; tobacco, doma and alcohol are strong risks.",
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
       "t": "Nodes, pallor, liver, mouth, hydration, chest",
       "a": "<b>Hard node above the left collarbone; pale; liver normal; teeth stained; slightly dry; chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "A left supraclavicular node suggests spread from a gullet or stomach cancer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC, electrolytes, albumin, ECG",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 9.6; K 3.2; albumin 28 g/L; ECG normal.</b>",
       "k": "key",
       "why": "He is malnourished; an ECG is cheap and excludes a cardiac mimic.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Alarm",
     "multi": true,
     "q": "Which features demand endoscopy? Select all.",
     "sec": "presentation",
     "teach": "Alarm: difficulty or pain swallowing, weight loss, anaemia, bleeding, persistent vomiting, new symptoms over 60 (lower in Bhutan).",
     "options": [
      {
       "t": "Food sticking, progressing from solids to soft food",
       "ok": true,
       "why": "This is mechanical narrowing until proven otherwise.",
       "ref": "GERD chapter, alarm features"
      },
      {
       "t": "Weight loss of 9 kg and anaemia",
       "ok": true,
       "why": "Reflux alone does not cause either of these.",
       "ref": "GERD chapter, alarm features"
      },
      {
       "t": "Heartburn after late dinners",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "This is typical of simple reflux and is not an alarm."
      },
      {
       "t": "A sour taste in the mornings",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Regurgitation is common in simple reflux."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plan",
     "q": "What do you do about the omeprazole request?",
     "sec": "invest",
     "teach": "Endoscopy with biopsy urgently (STANDARD: within 2 weeks). A PPI can hide an early cancer and must not delay it.",
     "options": [
      {
       "t": "Urgent endoscopy with biopsy",
       "ok": true,
       "why": "It shows the narrowing and gives tissue the same day.",
       "ref": "GERD chapter, tests"
      },
      {
       "t": "Repeat omeprazole for 8 weeks",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He has already had two courses, with alarm features."
      },
      {
       "t": "Double the omeprazole and review in 3 months",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Three months may close his gullet and his chance of cure."
      },
      {
       "t": "Barium swallow in 6 months",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "This is too slow, and gives no tissue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Meanwhile",
     "q": "Endoscopy shows a tumour at 32 cm that a scope barely passes. What does he need while staging is arranged?",
     "sec": "complications",
     "teach": "Nutrition first (STANDARD): liquid high-energy feeds or feeding tube, correct potassium, refeeding risk, thiamine. CT staging, cancer meeting. Stent for palliation.",
     "options": [
      {
       "t": "Liquid high-energy feeds or a feeding tube, potassium and thiamine, CT staging and a cancer meeting",
       "ok": true,
       "why": "Malnutrition decides whether he can survive treatment.",
       "ref": "STANDARD (not in chapter): oesophageal cancer care"
      },
      {
       "t": "Soft rice, and wait for the operation date",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "He would starve while waiting."
      },
      {
       "t": "Full feeds at once after months of starving",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It can cause refeeding syndrome."
      },
      {
       "t": "Tell his son only, and not him",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "He has the right to know and to decide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple reflux",
     "scene": "<p>Next: a <b>35-year-old</b> office worker has burning after late dinners and when lying down. No alarm features, normal weight.</p>",
     "q": "What is the right treatment?",
     "sec": "manage",
     "teach": "Lifestyle + omeprazole 20 mg 30–60 min before breakfast × 8 weeks, then step down (lowest dose, on demand, or famotidine 20 mg at night). No endoscopy.",
     "options": [
      {
       "t": "Omeprazole 20 mg, 30–60 minutes before breakfast for 8 weeks, no food for 3 hours before bed, then step down",
       "ok": true,
       "why": "This is a full trial at the right time of day.",
       "ref": "GERD chapter, management"
      },
      {
       "t": "Omeprazole after dinner for life",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It works poorly after food, and lifelong use is not needed."
      },
      {
       "t": "Endoscopy first for everyone",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Typical symptoms without alarms need none."
      },
      {
       "t": "Omeprazole 200 mg daily",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chest burning",
     "scene": "<p>Next: a <b>58-year-old</b> with diabetes has 'heartburn' that comes when he <b>walks uphill</b> and stops when he rests.</p>",
     "q": "What do you do first?",
     "sec": "ddx",
     "teach": "Effort-related: angina until excluded. ECG first (may be normal), troponin if recent or at rest. Antacid relief does not exclude the heart.",
     "options": [
      {
       "t": "ECG now, and treat as angina until excluded",
       "ok": true,
       "why": "Burning on effort that stops with rest is the heart until proven otherwise.",
       "ref": "GERD chapter, differential"
      },
      {
       "t": "Antacid, and see if it helps",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Relief from antacid does not exclude angina."
      },
      {
       "t": "Omeprazole for 8 weeks",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He could have a heart attack in those weeks."
      },
      {
       "t": "Endoscopy first",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "This looks in the wrong organ first, with a risk to the heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Food sticking, weight loss, anaemia or new symptoms after 60: endoscopy, not another box.</b></li><li>Left collarbone node: look for spread.</li><li>Simple reflux: omeprazole 20 mg before breakfast for 8 weeks, then step down.</li><li>Burning on effort = ECG first.</li></ul>"
  });

  add({
   "id": "pancreatitis-gallstone-fever-bili-ercp-fluids-15ml",
   "chapter": "pancreatitis-adult",
   "chapterTitle": "Acute Pancreatitis — Adults",
   "title": "Flooded by kindness",
   "teaser": "A 52-year-old woman from Wangdue has severe pain through to her back, and lipase of 4,200. She was given 6 litres of saline in 12 hours. Now she needs oxygen. She is also shivering with a fever of 39 °C, and her eyes are yellow. The plan is 'nil by mouth for a week' and meropenem for the pancreas.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Six Litres Too Many",
   "diagnosis": "Gallstone pancreatitis with cholangitis and fluid overload",
   "patient": "Woman, 52 (60 kg)",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "39.0 °C",
    "SpO2": "89%",
    "Pulse": "118",
    "BP": "98/60"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus under pressure in the bile duct kills faster than the pancreas."
   },
   "objectives": [
    {
     "t": "Find the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct the fluid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Time the procedures",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Pancreatitis with <b>fever and jaundice</b>, and wet lungs after <b>6 litres</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, gallstones, alcohol, drugs, vomiting, stool and urine colour, scorpion or injury",
       "a": "<b>Pain for 2 days; gallstones on a scan last year, 'left alone'; no alcohol; dark urine; no new drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Known stones are the likely cause; dark urine means a blocked duct.",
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
       "t": "Belly, lungs, JVP, oedema, skin, mental state",
       "a": "<b>Tender upper belly, not rigid; crackles to mid-chest; ankles puffy; jaundiced; slightly confused.</b>",
       "k": "key",
       "min": 1,
       "why": "Crackles after 6 litres mean overload; confusion with fever, jaundice and low pressure is severe cholangitis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lipase, bilirubin, ALP, ALT, CBC, creatinine, calcium, culture",
       "tier": 1,
       "tat": 30,
       "a": "<b>Lipase 4,200; bilirubin 7.8 mg/dL; ALP 480; ALT 310; WBC 24,000; creatinine 1.6; Ca 8.0.</b>",
       "k": "key",
       "why": "High ALT and ALP point to a stone; lipase makes the diagnosis but does not measure severity.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Gallstones; duct 13 mm.</b>",
       "k": "key",
       "why": "A wide duct with stones means obstruction.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is urgent",
     "q": "What is the most urgent problem?",
     "sec": "manage",
     "teach": "Gallstone pancreatitis WITH cholangitis (fever, jaundice, low BP, confusion): antibiotics and ERCP within 24 hours. Without cholangitis: no early ERCP.",
     "options": [
      {
       "t": "Infected blocked bile duct: antibiotics now and ERCP within 24 hours",
       "ok": true,
       "why": "Fever, jaundice, pain, low BP and confusion are all present.",
       "ref": "Pancreatitis chapter, section B"
      },
      {
       "t": "The high lipase: repeat it daily",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The level does not follow severity."
      },
      {
       "t": "Only the pancreas: supportive care",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The infected duct would kill her."
      },
      {
       "t": "Surgery on the pancreas tonight",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Early pancreatic surgery is harmful."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "She has had 6 litres in 12 hours. What was right for her 60 kg?",
     "sec": "manage",
     "teach": "WATERFALL: 10 mL/kg over 2 h if hypovolaemic (600 mL), then 1.5 mL/kg/h (90 mL/h): about 1.5 L in 12 h. Aggressive fluid = overload with no benefit. Now: stop, oxygen, careful diuretic, vasopressor if pressure stays low.",
     "options": [
      {
       "t": "600 mL over 2 hours, then 90 mL/hour; now stop the drip and treat the overload",
       "ok": true,
       "why": "She received four times what she needed.",
       "ref": "Pancreatitis chapter, section A (WATERFALL)"
      },
      {
       "t": "6 litres was right; give 6 more",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would drown her lungs."
      },
      {
       "t": "No fluid at all from the start",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Dry patients need a modest bolus."
      },
      {
       "t": "15 mL/kg/hour",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the rate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "What are the antibiotics for in her case?",
     "sec": "manage",
     "teach": "Antibiotics for cholangitis (e.g. ceftriaxone 2 g + metronidazole 500 mg, or piperacillin–tazobactam). NOT as prophylaxis for pancreatitis or sterile necrosis.",
     "options": [
      {
       "t": "For the infected bile duct, not to protect the pancreas",
       "ok": true,
       "why": "Preventive antibiotics in pancreatitis do not help.",
       "ref": "Pancreatitis chapter, sections A and B"
      },
      {
       "t": "To prevent infection of the pancreas",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "This does not work and breeds resistance."
      },
      {
       "t": "None; the fever is from inflammation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "With jaundice and a wide duct, this is infection."
      },
      {
       "t": "Meropenem for 6 weeks in every case",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Reserve drugs are kept for proven need."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "q": "On day 2 her fever is down after ERCP, and she is hungry. The plan says a week of nothing by mouth.",
     "sec": "manage",
     "teach": "Low-fat oral diet as soon as pain and vomiting allow, usually 24–48 h; no need to wait for lipase. If not eating by about 72 h: NG feed. IV nutrition only if the gut fails.",
     "options": [
      {
       "t": "Offer a low-fat diet today",
       "ok": true,
       "why": "Early feeding protects the gut and shortens the stay.",
       "ref": "Pancreatitis chapter, section A"
      },
      {
       "t": "Wait until lipase is normal",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "Lipase can stay high for weeks."
      },
      {
       "t": "IV nutrition for a week",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It causes line infection and is not needed."
      },
      {
       "t": "Nothing by mouth for the full week",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Starving the gut lets bacteria cross it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before home",
     "multi": true,
     "q": "She is well on day 6. What prevents another attack? Select all.",
     "sec": "manage",
     "teach": "Mild biliary pancreatitis: remove the gallbladder in the same admission. In severe disease, delay until collections settle. Women with recurrent pancreatitis: check triglycerides and calcium.",
     "options": [
      {
       "t": "Remove the gallbladder before she goes home, if there is no collection",
       "ok": true,
       "why": "Going home first carries about a 1 in 6 risk of another event.",
       "ref": "Pancreatitis chapter, section B"
      },
      {
       "t": "Advise her to come back at once for fever, jaundice or pain",
       "ok": true,
       "why": "These mean a stone in the duct or an infected collection.",
       "ref": "Pancreatitis chapter, complications; advice STANDARD"
      },
      {
       "t": "Surgery in 6 months",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "The stones can trigger another attack in the meantime."
      },
      {
       "t": "A pancreatic enzyme tablet for life",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "She has no sign of enzyme failure."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pancreatitis + fever + jaundice = cholangitis</b>: antibiotics and ERCP within 24 h.</li><li>Fluids are modest: 10 mL/kg if dry, then <b>1.5 mL/kg/h</b>. Watch the lungs.</li><li>No preventive antibiotics. Feed by day 1–2.</li><li>Take out the gallbladder in the same admission.</li></ul>"
  });

  add({
   "id": "liverabscess-diabetic-klebsiella-blurred-eye",
   "chapter": "liverabscess-adult",
   "chapterTitle": "Liver Abscess (Amoebic & Pyogenic)",
   "title": "A sick liver and a blurred eye",
   "teaser": "A 49-year-old man with poorly controlled diabetes in Phuentsholing has had fever and right-sided pain for 9 days. He is treated as amoebic abscess with metronidazole alone. On day 3 the fever continues, and he complains that his left eye is blurred.",
   "specialty": "Medicine / Surgery",
   "hue": 88,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Eyes",
   "diagnosis": "Pyogenic (Klebsiella) liver abscess with spread to the eye",
   "patient": "Man, 49 (70 kg)",
   "setting": "Hospital, Phuentsholing",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "116",
    "BP": "104/64",
    "Glucose": "342 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The eye can be lost in a day, and the abscess can burst."
   },
   "objectives": [
    {
     "t": "Question the diagnosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat and drain",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the eye",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Diabetes, a large liver abscess <b>failing metronidazole</b>, and <b>new blurred vision</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Diarrhoea, alcohol, gallstones, dental work, travel, eye pain, breath, treatment so far",
       "a": "<b>No diarrhoea; little alcohol; gallstones known; no dental work; left eye blurred and painful since morning; metronidazole 750 mg three times daily for 3 days.</b>",
       "k": "key",
       "min": 1,
       "why": "Diabetes and gallstones favour bacteria; the eye symptom is a sign of spread through the blood.",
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
       "t": "Liver, ribs, eyes, chest, belly, heart, neck",
       "a": "<b>Liver tender at 5 cm; left eye red, vision only hand movements, white haze behind the pupil; belly soft; no murmur; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "A haze inside the eye is infection within it; no murmur makes endocarditis less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound or CT",
       "tier": 1,
       "tat": 40,
       "a": "<b>7 cm abscess in the right lobe with several compartments; gallstones; no free fluid.</b>",
       "k": "key",
       "why": "Over 5 cm needs drainage; no free fluid means that it has not burst.",
       "sec": "invest"
      },
      {
       "t": "Aspirate, blood cultures, HbA1c, amoebic serology",
       "tier": 1,
       "tat": 40,
       "a": "<b>Creamy yellow pus, Gram-negative rods; cultures sent; HbA1c 12%; serology negative.</b>",
       "k": "key",
       "why": "Bacteria in creamy pus make it pyogenic; amoebic pus is brown and odourless.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which",
     "q": "Is this amoebic?",
     "sec": "manage",
     "teach": "Pyogenic clues: diabetes, biliary disease, several compartments, Gram-negative rods, negative serology, no response. If unsure, treat as pyogenic (covers amoeba).",
     "options": [
      {
       "t": "No: a pyogenic abscess, probably Klebsiella",
       "ok": true,
       "why": "The aspirate shows bacteria, and metronidazole does not kill them.",
       "ref": "Liver abscess chapter, management"
      },
      {
       "t": "Yes: increase metronidazole",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Metronidazole has no effect on Klebsiella."
      },
      {
       "t": "A cancer; start morphine",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Fever, pus and bacteria mean infection."
      },
      {
       "t": "Hydatid cyst",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "A hydatid cyst is not full of pus with rods."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The eye",
     "q": "What about his eye?",
     "sec": "populations",
     "teach": "Klebsiella abscess in diabetes: endogenous endophthalmitis. Same-day eye surgeon; antibiotics injected into the eye (STANDARD). Loss of sight within 24–48 h.",
     "options": [
      {
       "t": "Infection inside the eye: eye surgeon today, antibiotics into the eye",
       "ok": true,
       "why": "Hours decide whether he keeps his sight.",
       "ref": "Liver abscess chapter, populations; treatment STANDARD"
      },
      {
       "t": "Diabetic eye disease; clinic next month",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That does not come on in a morning with pain."
      },
      {
       "t": "Conjunctivitis; drops",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Conjunctivitis does not reduce sight to hand movements."
      },
      {
       "t": "Steroid drops",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "They can feed the infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What treatment for the abscess? Select all.",
     "sec": "manage",
     "teach": "Abscess alone: ceftriaxone 2 g daily + metronidazole 500 mg 8-hourly, at least 4 weeks; percutaneous drainage for > 5 cm. HERE the eye is involved: ceftriaxone 2 g every 12 HOURS, and the eye surgeon today (antibiotic into the eye), STANDARD. Control glucose; treat the biliary cause.",
     "options": [
      {
       "t": "Ceftriaxone 2 g IV every 12 hours (his eye is involved) with metronidazole 500 mg 8-hourly, for at least 4 weeks",
       "ok": true,
       "why": "It covers bacteria and amoeba.",
       "ref": "Liver abscess chapter, management"
      },
      {
       "t": "Drain it through the skin with a catheter",
       "ok": true,
       "why": "A 7 cm abscess will not clear with drugs alone.",
       "ref": "Liver abscess chapter, management"
      },
      {
       "t": "Insulin, and plan treatment of the gallstones",
       "ok": true,
       "why": "High glucose blunts white cells, and stones may be the source.",
       "ref": "Liver abscess chapter, management; insulin STANDARD"
      },
      {
       "t": "Stop at 7 days if the fever settles",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Relapse is common under 4 weeks."
      },
      {
       "t": "Open surgery now",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Surgery is for rupture or failed drainage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden",
     "q": "Another man has an abscess in the left lobe near the heart. He suddenly becomes breathless, his neck veins swell and his pressure drops.",
     "sec": "presentation",
     "teach": "Left-lobe abscess rupture into the pericardium: tamponade. Echo, pericardial drainage immediately, then abscess drainage.",
     "options": [
      {
       "t": "Rupture into the pericardium: urgent echo and drainage",
       "ok": true,
       "why": "This is why left-lobe abscesses are drained early.",
       "ref": "Liver abscess chapter, dangers"
      },
      {
       "t": "Panic attack",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Swollen neck veins with low pressure is tamponade."
      },
      {
       "t": "Pulmonary embolism; thrombolyse",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would bleed into the sac around his heart."
      },
      {
       "t": "Give saline and wait",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Saline buys minutes only."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True amoeba",
     "scene": "<p>Next: a <b>34-year-old</b> man who drinks ara daily has a single 4 cm right-lobe abscess, positive amoebic serology and no bacteria.</p>",
     "q": "What treatment?",
     "sec": "manage",
     "teach": "Amoebic: metronidazole 750 mg 8-hourly for 7–10 days, then a luminal agent (paromomycin or diloxanide). No alcohol. Most need no drainage.",
     "options": [
      {
       "t": "Metronidazole 750 mg 8-hourly for 7–10 days, then a luminal drug, and no alcohol",
       "ok": true,
       "why": "The luminal drug clears cysts in the gut, or it returns.",
       "ref": "Liver abscess chapter, management"
      },
      {
       "t": "Drain at once",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "A 4 cm right-lobe amoebic abscess heals with drugs."
      },
      {
       "t": "Metronidazole for 3 days",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is too short, and it would relapse."
      },
      {
       "t": "Ceftriaxone alone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It does not kill amoebae."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Diabetes, gallstones or no response to metronidazole: think <b>pyogenic</b>.</li><li><b>Blurred eye with a liver abscess = infection inside the eye.</b> Eye surgeon today.</li><li>Over 5 cm: drain. Bacterial: at least 4 weeks. Left lobe: drain early.</li><li>Amoebic: metronidazole 750 mg × 7–10 days, then a luminal drug.</li></ul>"
  });

  add({
   "id": "lgib-aspirin-74-ulcer-red-rectal-shock",
   "chapter": "lgib-adult",
   "chapterTitle": "Lower GI Bleeding — Adults",
   "title": "It looks like a lower bleed",
   "teaser": "A 74-year-old man from Paro passes large amounts of fresh red blood from the rectum. He takes aspirin and ibuprofen for his hip. His blood pressure is 86/50 and urea is high. The team is preparing a colonoscopy bowel prep and tranexamic acid.",
   "specialty": "Gastroenterology / Surgery",
   "hue": 358,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Up First",
   "diagnosis": "Massive upper GI bleed from a duodenal ulcer, presenting as red rectal blood",
   "patient": "Man, 74 (62 kg)",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "86/50",
    "Pulse": "128",
    "Hb": "6.4 g/dL",
    "Urea": "96 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He is losing blood fast from the wrong end to look at first."
   },
   "objectives": [
    {
     "t": "Find the true source",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Resuscitate safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Decide on his drugs",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Bright red rectal blood with <b>shock</b>, high <b>urea</b>, on <b>aspirin and ibuprofen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Blood colour, clots, pain, vomiting, black stool, drugs, liver, bowel habit, stent or stroke",
       "a": "<b>Red with clots for 3 hours; black stool two days ago; upper belly pain for a month; aspirin 75 mg for a past stroke; ibuprofen 400 mg three times daily; no liver disease.</b>",
       "k": "key",
       "min": 1,
       "why": "Black stool before and painkillers point upstream; aspirin after stroke has a real reason.",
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
       "t": "Shock index, belly, rectum, liver signs, abdominal aorta",
       "a": "<b>Shock index 128 ÷ 86 = 1.5; upper belly tender, soft; fresh blood, no mass or piles; no liver signs; aorta normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A shock index over 1 is unstable; no liver signs makes varices less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hb, urea, creatinine, INR, cross-match",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 6.4; urea 96; creatinine 1.1; INR 1.1.</b>",
       "k": "key",
       "why": "High urea with normal creatinine means digested blood from above.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where",
     "q": "Where is he bleeding from?",
     "sec": "ddx",
     "teach": "Shock + high urea:creatinine + NSAIDs = upper GI bleed with rapid transit until excluded. About 1 in 7 to 1 in 10 severe 'lower' bleeds is upper (STANDARD).",
     "options": [
      {
       "t": "Upper GI tract until excluded, probably a duodenal ulcer",
       "ok": true,
       "why": "Fast blood from above passes red.",
       "ref": "Lower GI bleeding chapter, differential"
      },
      {
       "t": "Piles",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Piles do not cause shock and a urea of 96."
      },
      {
       "t": "Diverticula, for certain",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Urea is high, and black stool came before."
      },
      {
       "t": "Colon cancer",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Cancer rarely bleeds this fast."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "Two large cannulas, Ringer's lactate 500 mL boluses, red cells (Hb < 7; < 8 with cardiovascular disease), PPI IV (80 mg, STANDARD), stop NSAID. No tranexamic acid (HALT-IT).",
     "options": [
      {
       "t": "Two wide cannulas, 500 mL boluses, red cells to Hb 7–8 or more",
       "ok": true,
       "why": "He has a past stroke, so the limit is 8.",
       "ref": "Lower GI bleeding chapter, section A"
      },
      {
       "t": "Stop ibuprofen and give IV omeprazole 80 mg",
       "ok": true,
       "why": "The ulcer is probably from the painkillers.",
       "ref": "STANDARD (not in chapter): suspected ulcer bleeding"
      },
      {
       "t": "Tranexamic acid",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "HALT-IT found no fewer deaths and more clots."
      },
      {
       "t": "Bowel prep now",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "He is in shock, and could inhale the prep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Scope",
     "q": "After 2 litres and 3 units, BP is 108/64. Which test comes first?",
     "sec": "manage",
     "teach": "Upper source likely: gastroscopy first, within 24 h and as soon as stable. If still unstable (shock index > 1): CT angiography and embolisation.",
     "options": [
      {
       "t": "Gastroscopy first, as soon as he is stable",
       "ok": true,
       "why": "It can find and treat the ulcer in one step.",
       "ref": "Lower GI bleeding chapter, section B"
      },
      {
       "t": "Colonoscopy tomorrow after bowel prep",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It looks in the wrong place and loses a day."
      },
      {
       "t": "Blind surgery to remove the colon",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Without a located source, this kills."
      },
      {
       "t": "Observe; bleeding will stop",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Large ulcers bleed again within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Aspirin",
     "q": "The ulcer is clipped. He took aspirin after a stroke. What now?",
     "sec": "manage",
     "teach": "Secondary prevention: restart aspirin as soon as bleeding is controlled (within days), with a PPI. NSAID never again. H. pylori test and treat.",
     "options": [
      {
       "t": "Restart aspirin within days with omeprazole, no more NSAIDs, test for H. pylori",
       "ok": true,
       "why": "Stopping aspirin for long raises his death from stroke.",
       "ref": "Lower GI bleeding chapter, section C; H. pylori STANDARD"
      },
      {
       "t": "Never aspirin again",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "A new stroke is his bigger danger."
      },
      {
       "t": "Restart both aspirin and ibuprofen",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Ibuprofen caused this ulcer."
      },
      {
       "t": "Clopidogrel and aspirin together",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Two drugs double the bleeding risk without need."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A true lower bleed",
     "scene": "<p>Next: a well <b>48-year-old</b> woman has a little bright blood on paper. Hb 13.4, BP normal, Oakland score 6.</p>",
     "q": "What is right?",
     "sec": "manage",
     "teach": "Oakland ≤ 8: discharge with urgent outpatient colonoscopy or sigmoidoscopy (within about 2 weeks). Over 40–50: look at the colon, even if piles are seen.",
     "options": [
      {
       "t": "Home, with colonoscopy within about 2 weeks, even if piles are seen",
       "ok": true,
       "why": "She is low-risk today, but at her age cancer must be excluded.",
       "ref": "Lower GI bleeding chapter, section B"
      },
      {
       "t": "Admit and transfuse",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "She is stable with a normal Hb."
      },
      {
       "t": "Ointment for piles, no follow-up",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A cancer could be missed."
      },
      {
       "t": "CT angiogram tonight",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "CT finds only brisk bleeding."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Shock + red rectal blood + high urea = look up first</b> (gastroscopy).</li><li>No tranexamic acid. Transfuse at Hb 7, or 8 with heart or stroke disease.</li><li>Aspirin for a real reason: restart within days with a PPI. No NSAIDs.</li><li>Stable small bleed over 45: still look at the colon.</li></ul>"
  });

  add({
   "id": "ge-tshechu-60-metformin-enalapril-k-6-2",
   "chapter": "ge-adult",
   "chapterTitle": "Diarrhoea & Gastroenteritis — Adults",
   "title": "Loperamide on the way home",
   "teaser": "A 60-year-old woman with diabetes ate at a tshechu, and has had watery diarrhoea for 3 days. She kept taking all her tablets. She was given loperamide and sugary juice. Today she is drowsy, has hardly passed urine, and breathes deeply.",
   "specialty": "Medicine / Emergency",
   "hue": 140,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sick-Day Tablets",
   "diagnosis": "Severe dehydration with acute kidney injury, high potassium and metformin acidosis",
   "patient": "Woman, 60 (58 kg)",
   "setting": "District hospital",
   "vitals": {
    "BP": "78/46",
    "Pulse": "124",
    "RR": "32",
    "Potassium": "6.4 mmol/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "High potassium can stop her heart before the lab phones back."
   },
   "objectives": [
    {
     "t": "Protect the heart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Refill correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the harmful drugs",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Diarrhoea for 3 days on <b>metformin, enalapril and furosemide</b>; drowsy with <b>K 6.4</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stool, blood, fever, vomiting, urine, all tablets, others ill, juice, heart disease",
       "a": "<b>12 watery stools a day; no blood or fever; urine once since yesterday; metformin 1 g twice daily, enalapril 10 mg, furosemide 40 mg; four guests ill; no heart failure.</b>",
       "k": "key",
       "min": 1,
       "why": "The three tablets turn dehydration into kidney failure; no blood or fever argues against dysentery.",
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
       "t": "Hydration, breathing, consciousness, belly, lungs, JVP",
       "a": "<b>Skin stays up for over 2 seconds; eyes sunken; deep sighing breaths; GCS 13; belly soft; chest clear; JVP flat.</b>",
       "k": "key",
       "min": 1,
       "why": "These mean severe dehydration (plan C); clear lungs make fast fluid safe.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now",
       "tier": 1,
       "tat": 3,
       "a": "<b>Tall narrow T waves, QRS 130 ms.</b>",
       "k": "key",
       "why": "Potassium is affecting the heart, so treat before the lab result.",
       "sec": "invest"
      },
      {
       "t": "Gas, lactate, potassium, creatinine, ketones, glucose",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.12; lactate 11; K 6.4; creatinine 5.1 (was 1.1); ketones 0.6; glucose 212.</b>",
       "k": "key",
       "why": "High lactate on metformin with kidney failure; low ketones exclude DKA.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What is the first drug you give?",
     "sec": "complications",
     "teach": "High K with ECG changes: calcium gluconate 10% 30 mL over 10 min (STANDARD), repeat if ECG unchanged. Then insulin 10 units with glucose; salbutamol; refill; dialysis if it persists.",
     "options": [
      {
       "t": "Calcium gluconate 10% 30 mL IV over 10 minutes, then insulin with glucose",
       "ok": true,
       "why": "Calcium protects the heart within minutes.",
       "ref": "STANDARD (not in chapter): hyperkalaemia with ECG changes"
      },
      {
       "t": "Potassium in the drip, as diarrhoea loses potassium",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Extra potassium would stop her heart."
      },
      {
       "t": "Wait for a repeat potassium",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The ECG already shows it."
      },
      {
       "t": "Furosemide 80 mg",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She is dry, and makes no urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "What fluid, and how fast? 58 kg, severe dehydration.",
     "sec": "manage",
     "teach": "Plan C adult: 30 mL/kg over 30 min (1.75 L), repeat if pulse is weak, then 70 mL/kg over 2½–3 h (4 L). Ringer's lactate is fine: 4 mmol/L of potassium does not raise K. Reassess every 15–30 min.",
     "options": [
      {
       "t": "Ringer's lactate or saline 1.75 litres in 30 minutes, then 4 litres over 3 hours, reassessing often",
       "ok": true,
       "why": "This is 30 and then 70 mL/kg × 58 kg.",
       "ref": "Diarrhoea chapter, Plan C"
      },
      {
       "t": "1 litre over 8 hours, as her kidneys failed",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The kidneys failed because of lack of fluid."
      },
      {
       "t": "Dextrose 5%",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It does not refill the circulation."
      },
      {
       "t": "ORS by mouth",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "She is drowsy and could inhale it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "multi": true,
     "q": "Which of her medicines are stopped now? Select all.",
     "sec": "manage",
     "teach": "Hold metformin, SGLT2 inhibitors, ACE inhibitors/ARBs, diuretics and NSAIDs while dehydrated. Restart after eating and drinking for 24–48 h and kidney recovery. Also stop loperamide.",
     "options": [
      {
       "t": "Metformin",
       "ok": true,
       "why": "It builds up in kidney failure and causes lactic acidosis.",
       "ref": "Diarrhoea chapter, section 1"
      },
      {
       "t": "Enalapril",
       "ok": true,
       "why": "It lowers filtration and raises potassium.",
       "ref": "Diarrhoea chapter, section 1"
      },
      {
       "t": "Furosemide",
       "ok": true,
       "why": "It dries her out even further.",
       "ref": "Diarrhoea chapter, section 1"
      },
      {
       "t": "Her insulin or glucose monitoring",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "She needs glucose checks and insulin as required."
      },
      {
       "t": "Oral rehydration once she wakes",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "ORS is needed as soon as she can drink safely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dialysis?",
     "q": "After 4 hours BP is 116/70, but lactate is 9, pH 7.10, and there is no urine. What next?",
     "sec": "complications",
     "teach": "Severe metformin-associated lactic acidosis (pH < 7.15 or lactate > 10–15) or anuria with high K despite treatment: dialysis (removes metformin and acid). STANDARD.",
     "options": [
      {
       "t": "Transfer now for dialysis",
       "ok": true,
       "why": "It removes the acid, potassium and metformin.",
       "ref": "STANDARD (not in chapter): metformin acidosis with AKI"
      },
      {
       "t": "Another 5 litres of saline",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She is filled, and without urine it would flood her lungs."
      },
      {
       "t": "Wait for the kidneys to recover",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "pH 7.10 without urine will not wait."
      },
      {
       "t": "Bicarbonate drip only",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It does not clear metformin or lactate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before home",
     "q": "She recovers fully. What is the lesson for her and for the four other ill guests?",
     "sec": "manage",
     "teach": "Sick-day card: stop these tablets when vomiting or with diarrhoea, drink ORS, restart after 24–48 h of eating. Notify a food-borne outbreak. Watery diarrhoea without blood: no antibiotics.",
     "options": [
      {
       "t": "Give her a sick-day card, report the outbreak, and treat the others with ORS",
       "ok": true,
       "why": "This prevents both the next case and the next outbreak.",
       "ref": "Diarrhoea chapter, section 1; reporting STANDARD"
      },
      {
       "t": "Ciprofloxacin for all the guests",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Watery diarrhoea without fever or blood needs no antibiotic."
      },
      {
       "t": "Never metformin again for anyone",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "It is a good drug when paused on sick days."
      },
      {
       "t": "Loperamide for the family to keep at home",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It hides fluid loss in vulnerable people."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Diarrhoea + metformin, ACE inhibitor or diuretic = stop them the same day.</b></li><li>ECG first when potassium may be high: calcium, then insulin with glucose.</li><li>Plan C: 30 mL/kg in 30 min, then 70 mL/kg over 3 h.</li><li>Give every patient on these drugs a sick-day card.</li></ul>"
  });
})();
