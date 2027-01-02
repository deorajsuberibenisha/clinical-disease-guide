/* Clinical Quest cases, set 432 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: liver and alcohol.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "alcohol-day2-wrist-shakes-wernicke",
   "chapter": "alcohol-adult",
   "chapterTitle": "Alcohol Use Disorder and Withdrawal",
   "title": "The fracture patient who began to shake",
   "teaser": "A 46-year-old driver from Trashigang was admitted two days ago with a wrist fracture. Now he is sweating and trembling, sees insects on the wall and walks like a drunk man, though he has had no alcohol since admission. The ward has just hung 5% dextrose.",
   "specialty": "Medicine / Psychiatry",
   "hue": 265,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thiamine Before Sugar",
   "diagnosis": "Severe alcohol withdrawal with delirium tremens and suspected Wernicke's encephalopathy",
   "patient": "Man, 46",
   "setting": "Orthopaedic ward, regional hospital",
   "vitals": {
    "Pulse": "128",
    "BP": "168/102",
    "Temp": "38.1 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated delirium tremens has a mortality of up to 5%, and Wernicke's damage becomes permanent."
   },
   "objectives": [
    {
     "t": "See both diagnoses",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat both safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan for recovery",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a dangerous cause or complication."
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
   "intro": "<p><b>Day 2</b> in hospital: tremor, sweating, visual hallucinations, <b>ataxia</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last drink, amount, past fits or DTs, morning drinking, head injury, diet",
       "a": "<b>Last drink about 50 hours ago; a bottle of ara daily; one withdrawal fit last year; drinks on waking; no head injury; eats little.</b>",
       "k": "key",
       "min": 1,
       "why": "Time since the last drink and previous fits predict severe withdrawal.",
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
       "t": "Orientation, eyes, gait, liver signs, head, chest, wound",
       "a": "<b>Disoriented; horizontal nystagmus with weak lateral gaze; ataxic; no asterixis; no head wound; chest clear; no wound (closed fracture).</b>",
       "k": "key",
       "min": 1,
       "why": "Eye signs, ataxia and confusion form the Wernicke triad; no flap argues against hepatic encephalopathy.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 2,
       "a": "<b>74 mg/dL.</b>",
       "k": "key",
       "why": "Hypoglycaemia is common and mimics withdrawal.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, phosphate, LFT, INR",
       "tier": 1,
       "tat": 45,
       "a": "<b>K 3.0, Mg 1.2 mg/dL, phosphate low; AST 140, ALT 62; INR 1.1.</b>",
       "k": "key",
       "why": "Low potassium, magnesium and phosphate are expected and must be replaced.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What explains his state?",
     "sec": "presentation",
     "teach": "Confusion, hallucinations, sweating and tachycardia two days after the last drink: delirium tremens. Ataxia with eye signs and confusion: Wernicke's. They can coexist.",
     "options": [
      {
       "t": "Delirium tremens with suspected Wernicke's encephalopathy",
       "ok": true,
       "why": "Autonomic overactivity with hallucinations, plus ataxia and gaze palsy.",
       "ref": "Alcohol chapter, danger signs"
      },
      {
       "t": "Hepatic encephalopathy",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "There is no asterixis, INR is normal, and tremor with sweating fits withdrawal."
      },
      {
       "t": "A new psychotic illness",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Fever, tachycardia, disorientation and timing point to withdrawal, not psychosis."
      },
      {
       "t": "A reaction to the fracture analgesia",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "This ignores a dangerous withdrawal syndrome and the eye signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thiamine",
     "q": "The dextrose is running. What must happen now?",
     "sec": "manage",
     "teach": "Thiamine before glucose. Suspected Wernicke's: 500 mg IV 8-hourly for 3–5 days, then 250 mg daily. His glucose is 74, so dextrose is not needed yet.",
     "options": [
      {
       "t": "Stop the dextrose and give thiamine 500 mg IV now, then 8-hourly for 3–5 days",
       "ok": true,
       "why": "Glucose without thiamine can worsen Wernicke's; this is the treatment dose.",
       "ref": "Alcohol chapter, section C"
      },
      {
       "t": "Thiamine 75 mg by mouth twice daily",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "That is the maintenance dose, far too little when Wernicke's is suspected."
      },
      {
       "t": "Finish the dextrose, then give thiamine",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The order matters: thiamine comes before glucose."
      },
      {
       "t": "Wait for a thiamine blood level",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Treatment is urgent and clinical; waiting risks permanent memory loss."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sedation",
     "q": "He is pulling out his line. What controls the withdrawal?",
     "sec": "manage",
     "teach": "Severe agitation or DTs: diazepam 5–10 mg IV slowly, repeated every 30 minutes as needed with monitoring. Haloperidol only as an add-on, because it lowers the seizure threshold.",
     "options": [
      {
       "t": "Diazepam 5–10 mg IV slowly, repeated every 30 minutes as needed with monitoring",
       "ok": true,
       "why": "This is the listed treatment for severe agitation or DTs.",
       "ref": "Alcohol chapter, section B"
      },
      {
       "t": "Haloperidol alone",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "On its own it lowers the seizure threshold and does not treat withdrawal."
      },
      {
       "t": "Phenytoin loading to prevent fits",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Phenytoin should be avoided; benzodiazepines prevent withdrawal fits."
      },
      {
       "t": "Diazepam 100 mg IV as one push",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the upper single dose and can stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Complete care",
     "multi": true,
     "q": "What else belongs in today's plan? Select all.",
     "sec": "manage",
     "teach": "Replace potassium, magnesium and phosphate; feed early; look for infection and head injury. DTs need a monitored bed.",
     "options": [
      {
       "t": "Replace potassium, magnesium and phosphate",
       "ok": true,
       "why": "All three are low, and refeeding will lower them further.",
       "ref": "Alcohol chapter, sections C and tests"
      },
      {
       "t": "Monitored bed and a search for infection, as he has a fever",
       "ok": true,
       "why": "Fever can be DTs, but sepsis and pneumonia must be excluded.",
       "ref": "Alcohol chapter, differential"
      },
      {
       "t": "Low threshold for a CT head",
       "ok": true,
       "why": "Unexplained confusion in a drinker who falls can be a subdural haematoma.",
       "ref": "Alcohol chapter, tests"
      },
      {
       "t": "Give him a measured drink to settle him",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Alcohol is not a treatment for delirium tremens."
      },
      {
       "t": "Discharge once the plaster is dry",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Delirium tremens can kill; he needs inpatient care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before discharge",
     "scene": "<p>Ten days later he is clear and says, 'I want to stop.' His wife will help. He has <b>no</b> heart disease or psychosis.</p>",
     "q": "What do you arrange?",
     "sec": "manage",
     "teach": "Assist and arrange: relapse-prevention skills, family, AA, PEMA rehabilitation. Disulfiram 250 mg daily (after 500 mg daily for 1–2 weeks) can help a motivated, abstinent, supervised patient.",
     "options": [
      {
       "t": "Relapse-prevention plan with his wife, PEMA/AA referral, oral thiamine, and supervised disulfiram as an option",
       "ok": true,
       "why": "He is motivated, abstinent, supervised and has no contraindication.",
       "ref": "Alcohol chapter, section D"
      },
      {
       "t": "Long-term diazepam to keep him calm",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Benzodiazepines are for short detoxification; long use adds dependence."
      },
      {
       "t": "Lifelong antiepileptic drugs",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "No long-term antiepileptic is needed for pure withdrawal fits."
      },
      {
       "t": "Advise him to cut down on his own",
       "ok": false,
       "harm": 20,
       "pit": "delay",
       "why": "He has severe dependence with DTs, so he needs structured support."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Shaking, sweating and seeing things on <b>day 2–3</b> of admission = alcohol withdrawal until proved otherwise.</li><li><b>Ataxia, eye signs, confusion</b>: thiamine 500 mg IV 8-hourly, always before glucose.</li><li>DTs: diazepam 5–10 mg IV, repeat every 30 min. Haloperidol only as an add-on; no phenytoin.</li><li>Replace K, Mg and PO₄; look for infection and head injury; link to PEMA.</li></ul>"
  });

  add({
   "id": "alchep-maddrey-steroid-tap-first-lille",
   "chapter": "alcoholic-hepatitis",
   "chapterTitle": "Alcoholic hepatitis",
   "title": "Steroids today, or not?",
   "teaser": "A 42-year-old man from Lhuentse, drinking heavily until last week, has had increasing jaundice for 3 weeks, with fever and ascites. His prothrombin time is 24 seconds (control 13) and his bilirubin is 14 mg/dL. The team wants to start prednisolone at once.",
   "specialty": "Gastroenterology",
   "hue": 45,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tap Before Steroids",
   "diagnosis": "Severe alcoholic hepatitis (Maddrey 65)",
   "patient": "Man, 42 (60 kg)",
   "setting": "Medical ward, JDWNRH",
   "vitals": {
    "Temp": "38.0 °C",
    "Pulse": "104",
    "BP": "108/66",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated infection and malnutrition kill in severe alcoholic hepatitis."
   },
   "objectives": [
    {
     "t": "Diagnose and score",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start treatment safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Judge the response",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a dangerous cause or complication."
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
   "intro": "<p>Jaundice over <b>3 weeks</b> in a heavy drinker, with fever, tender liver and <b>ascites</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alcohol, last drink, drugs, herbal remedies, paracetamol, bleeding, contacts",
       "a": "<b>Two bottles of ara daily until 6 days ago; no paracetamol or herbal remedies; no melaena; eats one meal a day.</b>",
       "k": "key",
       "min": 1,
       "why": "Recent heavy drinking supports the diagnosis; paracetamol or herbs would change it.",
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
       "t": "Liver, ascites, flap, stigmata, nutrition, chest",
       "a": "<b>Tender liver 4 cm below the ribs; moderate ascites; no flap; spider naevi; muscle wasting; chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "A tender liver with stigmata fits; no flap means no encephalopathy now.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "LFT, PT, creatinine, FBC",
       "tier": 1,
       "tat": 45,
       "a": "<b>Bilirubin 14 mg/dL; AST 168, ALT 70; PT 24 s (control 13); creatinine 0.9; WBC 14,200; platelets 96,000.</b>",
       "k": "key",
       "why": "AST:ALT ≥ 2 with ALT rarely over 300 is typical.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, hepatitis B and C, cultures, chest X-ray",
       "tier": 1,
       "tat": 60,
       "a": "<b>Fatty large liver, no duct dilatation, abscess or mass; HBsAg and anti-HCV negative; X-ray clear; cultures sent.</b>",
       "k": "key",
       "why": "This excludes obstruction, abscess and viral hepatitis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Score",
     "q": "Maddrey score = 4.6 × (PT − control) + bilirubin. What is his, and what does it mean?",
     "sec": "glance",
     "teach": "4.6 × (24 − 13) = 50.6, plus 14 = 64.6. A score of 32 or more is severe.",
     "options": [
      {
       "t": "About 65: severe, so consider prednisolone",
       "ok": true,
       "why": "4.6 × 11 + 14 = 64.6, which is well above 32.",
       "ref": "Alcoholic hepatitis chapter (Merck)"
      },
      {
       "t": "About 25: mild, so he can go home",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The multiplication is wrong; the PT difference alone gives 50.6."
      },
      {
       "t": "The score needs the AST and ALT",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Maddrey uses only prothrombin time and bilirubin."
      },
      {
       "t": "About 65: too severe for any treatment",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "A high score identifies those who may benefit from treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before steroids",
     "multi": true,
     "q": "What must be excluded before prednisolone? Select all.",
     "sec": "invest",
     "teach": "Steroids only when there is no active infection, uncontrolled GI bleeding or kidney failure. Infection screen: blood and urine cultures, ascitic tap, chest X-ray.",
     "options": [
      {
       "t": "Spontaneous bacterial peritonitis, by an ascitic tap",
       "ok": true,
       "why": "He has fever and ascites, and steroids on untreated SBP are dangerous.",
       "ref": "Alcoholic hepatitis chapter, infection screen"
      },
      {
       "t": "Uncontrolled gastrointestinal bleeding",
       "ok": true,
       "why": "Active bleeding is a listed reason to withhold steroids.",
       "ref": "Alcoholic hepatitis chapter (Merck)"
      },
      {
       "t": "Kidney failure",
       "ok": true,
       "why": "Kidney failure is also a listed exclusion; his creatinine is 0.9.",
       "ref": "Alcoholic hepatitis chapter (Merck)"
      },
      {
       "t": "A raised white count, because it alone excludes steroids",
       "ok": false,
       "harm": 15,
       "pit": "delay",
       "why": "Leucocytosis is part of alcoholic hepatitis; look for infection rather than excluding him."
      },
      {
       "t": "A liver biopsy in every patient",
       "ok": false,
       "harm": 20,
       "pit": "delay",
       "why": "The diagnosis is clinical here, and the bleeding risk is high."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "scene": "<p>Ascitic neutrophils are <b>60/mm³</b>. Cultures are negative at 48 hours.</p>",
     "q": "What do you prescribe?",
     "sec": "manage",
     "teach": "Prednisolone 40 mg daily for 28 days, then taper. Thiamine before glucose. Nutrition 35–40 kcal/kg/day (60 kg: 2100–2400 kcal) and protein 1.2–1.5 g/kg (72–90 g).",
     "options": [
      {
       "t": "Prednisolone 40 mg daily, thiamine, and 2100–2400 kcal with 72–90 g protein a day",
       "ok": true,
       "why": "This is the drug and nutrition plan, worked out for 60 kg.",
       "ref": "Alcoholic hepatitis chapter, management"
      },
      {
       "t": "Prednisolone 400 mg daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the listed 40 mg dose."
      },
      {
       "t": "Pentoxifylline 400 mg three times daily",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Pentoxifylline is not effective and is not recommended."
      },
      {
       "t": "Prednisolone 40 mg with strict protein restriction",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "He is malnourished; protein restriction makes that worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 7",
     "q": "On day 7 his bilirubin is 16 and the Lille score is 0.62. What now?",
     "sec": "manage",
     "teach": "Lille score ≥ 0.45 on day 7 = non-responder: stop steroids and refer for specialist care.",
     "options": [
      {
       "t": "Stop prednisolone; he is a non-responder and needs specialist review",
       "ok": true,
       "why": "0.62 is above 0.45, so continuing brings infection risk without benefit.",
       "ref": "Alcoholic hepatitis chapter (Merck)"
      },
      {
       "t": "Continue to day 28 regardless",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Continuing in a non-responder adds infection risk without benefit."
      },
      {
       "t": "Double the prednisolone",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "A higher dose has no role in non-response."
      },
      {
       "t": "Switch to pentoxifylline",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It is not effective in alcoholic hepatitis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Staying sober",
     "q": "He slowly improves and wants help with craving. Which option is safest?",
     "sec": "manage",
     "teach": "Baclofen (5 mg three times daily, increased slowly) is safe in liver disease and reduces craving. Avoid disulfiram in liver disease.",
     "options": [
      {
       "t": "Counselling plus baclofen 5 mg three times daily, increased slowly",
       "ok": true,
       "why": "It reduces craving and is considered safe in liver disease.",
       "ref": "Alcoholic hepatitis chapter (Merck)"
      },
      {
       "t": "Disulfiram 500 mg daily",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Disulfiram is avoided in liver disease."
      },
      {
       "t": "Allow two drinks at festivals",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Abstinence is the treatment that decides his survival."
      },
      {
       "t": "Diazepam 10 mg at night long term",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Sedatives risk encephalopathy and dependence."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Jaundice over weeks + tender liver + AST:ALT ≥ 2 (ALT rarely > 300) in a heavy drinker.</li><li><b>Maddrey = 4.6 × (PT − control) + bilirubin</b>; ≥ 32 is severe.</li><li>Exclude infection (tap the ascites), bleeding and kidney failure, then prednisolone 40 mg × 28 days.</li><li><b>Lille ≥ 0.45 on day 7: stop.</b> Feed well. Baclofen for craving, not disulfiram.</li></ul>"
  });

  add({
   "id": "sbp-drowsy-lactulose-only-albumin-90g",
   "chapter": "sbp-adult",
   "chapterTitle": "Spontaneous Bacterial Peritonitis (SBP)",
   "title": "Drowsy again: just give lactulose?",
   "teaser": "A 52-year-old man from Wangdue (60 kg) with alcohol-related cirrhosis and ascites is drowsy for the third time this year. The plan written overnight is 'lactulose, review in the morning'. His belly is not tender. His creatinine has doubled in a week.",
   "specialty": "Gastroenterology",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Every Belly Gets a Tap",
   "diagnosis": "Spontaneous bacterial peritonitis with acute kidney injury and encephalopathy",
   "patient": "Man, 52 (60 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "BP": "86/50",
    "MAP": "62",
    "Pulse": "98"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every hour without antibiotics increases the risk of hepatorenal syndrome and death."
   },
   "objectives": [
    {
     "t": "Look for SBP",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat and protect the kidneys",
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
     "t": "Missing a dangerous cause or complication."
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
   "intro": "<p>Cirrhosis with ascites, new <b>drowsiness</b>, low-grade fever and rising creatinine; <b>no tenderness</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bleeding, bowels, drugs, alcohol, NSAIDs, antibiotics, previous taps",
       "a": "<b>No melaena; opens bowels daily; takes propranolol, furosemide and spironolactone; ibuprofen for back pain this week; no recent antibiotics; never tapped.</b>",
       "k": "key",
       "min": 1,
       "why": "Bleeding, constipation, NSAIDs and infection are all triggers; recent antibiotics alter drug choice.",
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
       "t": "Conscious level, flap, abdomen, sources of infection, stool",
       "a": "<b>Drowsy but rousable; flap; tense ascites, no guarding; chest and skin clear; stool brown.</b>",
       "k": "key",
       "min": 1,
       "why": "Many patients with SBP have no abdominal signs at all.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Diagnostic ascitic tap, cultured in blood-culture bottles at the bedside",
       "tier": 1,
       "tat": 40,
       "a": "<b>White cells 800/mm³, 70% neutrophils; Gram stain negative.</b>",
       "k": "key",
       "why": "The neutrophil count makes the diagnosis; bedside inoculation improves culture yield.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, sodium, bilirubin, INR, platelets, blood culture",
       "tier": 1,
       "tat": 45,
       "a": "<b>Creatinine 1.9 (was 0.9); Na 128; bilirubin 5; INR 1.8; platelets 61,000.</b>",
       "k": "key",
       "why": "This shows acute kidney injury on advanced liver disease.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tap safety",
     "q": "The intern hesitated over the tap because INR is 1.8 and platelets are 61,000. What is right?",
     "sec": "invest",
     "teach": "Bleeding risk from a diagnostic tap is low; routine FFP or platelets are not needed.",
     "options": [
      {
       "t": "Tap straight away; no routine FFP or platelets",
       "ok": true,
       "why": "The bleeding risk is low and the result decides treatment.",
       "ref": "SBP chapter, tests (STANDARD)"
      },
      {
       "t": "Correct the INR with FFP first",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "FFP delays the diagnosis and adds volume for little benefit."
      },
      {
       "t": "Avoid the tap; treat only if he becomes tender",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Many patients never become tender."
      },
      {
       "t": "Give platelets to reach 100,000 first",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "Platelet transfusion is not needed for this procedure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Interpret",
     "q": "White cells 800/mm³ with 70% neutrophils. What does this show?",
     "sec": "glance",
     "teach": "Neutrophils = 800 × 0.70 = 560/mm³. A count of 250 or more is SBP even with a negative Gram stain.",
     "options": [
      {
       "t": "560 neutrophils/mm³: SBP, so treat now",
       "ok": true,
       "why": "It is above 250/mm³, and the Gram stain is often negative.",
       "ref": "SBP chapter [1]"
      },
      {
       "t": "No infection, as the Gram stain is negative",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A negative Gram stain does not exclude SBP."
      },
      {
       "t": "Tuberculous peritonitis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "TB gives mainly lymphocytes, not 70% neutrophils."
      },
      {
       "t": "Borderline; repeat in three days",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "560 is well over the threshold, and waiting is dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you give today? Select all.",
     "sec": "manage",
     "teach": "Ceftriaxone IV (1–2 g daily) for at least 5 days. Albumin 1.5 g/kg on day 1 and 1 g/kg on day 3: 90 g, then 60 g for 60 kg. 20% albumin has 20 g per 100 mL.",
     "options": [
      {
       "t": "Ceftriaxone 2 g IV daily for at least 5 days",
       "ok": true,
       "why": "This is first-line treatment for community-acquired SBP.",
       "ref": "SBP chapter [1]; dose STANDARD"
      },
      {
       "t": "Albumin 90 g today (450 mL of 20%), then 60 g on day 3",
       "ok": true,
       "why": "1.5 × 60 = 90 g and 1 × 60 = 60 g; it reduces hepatorenal syndrome and death.",
       "ref": "SBP chapter [1]"
      },
      {
       "t": "Lactulose for the encephalopathy",
       "ok": true,
       "why": "Infection triggered it, but it still needs treatment.",
       "ref": "SBP chapter, typical patient"
      },
      {
       "t": "Gentamicin added for broader cover",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Aminoglycosides are toxic to kidneys that are already failing."
      },
      {
       "t": "Lactulose alone until the culture returns",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Encephalopathy is a result here; the infection is the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His usual drugs",
     "q": "MAP is 62 and creatinine is 1.9. What about propranolol, the diuretics and ibuprofen?",
     "sec": "manage",
     "teach": "Hold beta-blockers if MAP is under 65; stop diuretics and nephrotoxins during AKI.",
     "options": [
      {
       "t": "Stop all three now",
       "ok": true,
       "why": "MAP is under 65, and diuretics and NSAIDs worsen kidney injury.",
       "ref": "SBP chapter [1]"
      },
      {
       "t": "Continue propranolol; varices are the greater risk",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "With MAP 62 it reduces kidney perfusion further."
      },
      {
       "t": "Increase furosemide, since he is making little urine",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Diuretics in this AKI worsen kidney perfusion."
      },
      {
       "t": "Stop only the ibuprofen",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "The beta-blocker and diuretics must be held too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not improving / prevention",
     "scene": "<p>At 48 hours he is awake and creatinine is 1.1. A repeat tap shows 90 neutrophils/mm³. The ascites persists.</p>",
     "q": "What do you plan for discharge?",
     "sec": "manage",
     "teach": "After one episode: long-term ciprofloxacin 500 mg once daily (or norfloxacin 400 mg daily) while ascites persists. Doses STANDARD.",
     "options": [
      {
       "t": "Complete the course, then ciprofloxacin 500 mg once daily while ascites persists",
       "ok": true,
       "why": "Recurrence is common, so secondary prophylaxis is advised.",
       "ref": "SBP chapter [1][2]; dose STANDARD"
      },
      {
       "t": "No prophylaxis, as he responded well",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "A good response does not remove the high recurrence risk."
      },
      {
       "t": "Ceftriaxone injections daily for life",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "Oral quinolone prophylaxis is the listed approach."
      },
      {
       "t": "Restart ibuprofen for his back",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "NSAIDs can cause kidney injury in cirrhosis with ascites."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Any deterioration in cirrhosis with ascites = <b>tap today</b>, even with a soft belly. No FFP needed.</li><li>Neutrophils = total × %. <b>≥ 250/mm³ = SBP</b>.</li><li>Ceftriaxone + <b>albumin 1.5 g/kg day 1, 1 g/kg day 3</b>.</li><li>Hold beta-blocker if MAP < 65; stop diuretics and NSAIDs in AKI. Then long-term prophylaxis.</li></ul>"
  });

  add({
   "id": "ugib-unknown-cirrhosis-variceal-before-scope",
   "chapter": "ugib-adult",
   "chapterTitle": "Upper GI Bleeding — Adults",
   "title": "Two basins of blood",
   "teaser": "A 48-year-old man from Mongar has vomited two basins of fresh blood. He drinks daily and takes diclofenac for back pain. He is pale and sweating. The endoscopist is four hours away. The ward doctor has prepared tranexamic acid and three litres of saline.",
   "specialty": "Emergency / Gastroenterology",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bleed Like It's Varices",
   "diagnosis": "Variceal upper gastrointestinal bleeding with cirrhosis",
   "patient": "Man, 48",
   "setting": "District hospital without endoscopy",
   "vitals": {
    "Pulse": "132",
    "BP": "82/50",
    "GCS": "14",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Exsanguination and aspiration are minutes to hours away."
   },
   "objectives": [
    {
     "t": "Resuscitate correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before endoscopy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "After the scope",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a dangerous cause or complication."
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
   "intro": "<p>Massive <b>haematemesis</b> in a daily drinker taking an NSAID; <b>shocked</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alcohol, liver disease, NSAIDs, anticoagulants, retching first, melaena",
       "a": "<b>Drinks daily for 20 years; diclofenac for a month; no anticoagulant; no retching beforehand; black stool yesterday.</b>",
       "k": "key",
       "min": 1,
       "why": "Both ulcer and varices are possible; no retching makes Mallory-Weiss less likely.",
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
       "t": "Shock, liver signs, spleen, ascites, rectal examination, airway",
       "a": "<b>Cold hands; spider naevi, palpable spleen, mild ascites; melaena; protecting his airway for now.</b>",
       "k": "key",
       "min": 1,
       "why": "Splenomegaly and ascites mean portal hypertension; the airway may be lost at any time.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hb, platelets, INR, urea, creatinine, glucose, cross-match",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 9.8; platelets 58,000; INR 1.9; urea raised; glucose 88; 4 units requested.</b>",
       "k": "key",
       "why": "Hb lags behind acute loss, so a near-normal value does not reassure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First moves",
     "multi": true,
     "q": "What do you do in the first 10 minutes? Select all.",
     "sec": "manage",
     "teach": "Airway (intubate if drowsy or massive haematemesis), oxygen, two large cannulas, crystalloid to restore perfusion without over-filling, and immediate blood in massive bleeding regardless of Hb.",
     "options": [
      {
       "t": "Protect the airway, with a low threshold to intubate",
       "ok": true,
       "why": "Massive haematemesis risks aspiration, especially before endoscopy or transfer.",
       "ref": "Upper GI bleeding chapter, section A"
      },
      {
       "t": "Two large-bore cannulas with measured crystalloid",
       "ok": true,
       "why": "Restore perfusion, but do not over-fill in suspected varices.",
       "ref": "Upper GI bleeding chapter, section A"
      },
      {
       "t": "Start blood now, despite Hb 9.8",
       "ok": true,
       "why": "In massive bleeding, transfuse regardless of the first Hb.",
       "ref": "Upper GI bleeding chapter, section A"
      },
      {
       "t": "Three litres of saline as fast as possible",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Over-filling raises portal pressure and dilutes clotting factors."
      },
      {
       "t": "Wait for Hb to fall under 7 before giving blood",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "That threshold is for stable patients, not massive bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which source",
     "q": "Before endoscopy, how should this bleed be treated?",
     "sec": "populations",
     "teach": "In cirrhosis, treat every bleed as variceal until endoscopy.",
     "options": [
      {
       "t": "As variceal until endoscopy proves otherwise",
       "ok": true,
       "why": "He has signs of portal hypertension, and variceal bleeding kills fastest.",
       "ref": "Upper GI bleeding chapter, cirrhosis"
      },
      {
       "t": "As an NSAID ulcer; omeprazole is enough",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Diclofenac is a clue, but portal hypertension means varices must be covered."
      },
      {
       "t": "As a Mallory-Weiss tear",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "There was no retching before the blood."
      },
      {
       "t": "As haemoptysis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "He vomited blood and has melaena."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs now",
     "q": "Which drug plan do you start before transfer?",
     "sec": "manage",
     "teach": "Octreotide 50 µg IV bolus then 50 µg/h (STG 25–50 µg/h) for 2–5 days or terlipressin; ceftriaxone 1 g IV daily up to 7 days; omeprazole 80 mg IV. No tranexamic acid.",
     "options": [
      {
       "t": "Octreotide 50 µg bolus then 50 µg/h, ceftriaxone 1 g IV and omeprazole 80 mg IV",
       "ok": true,
       "why": "This covers varices, infection and a possible ulcer.",
       "ref": "Upper GI bleeding chapter, section B"
      },
      {
       "t": "Tranexamic acid 1 g IV",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is not used in gastrointestinal bleeding."
      },
      {
       "t": "Octreotide 500 µg bolus, then 500 µg/h",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is ten times the listed dose."
      },
      {
       "t": "Propranolol 40 mg to lower portal pressure",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Beta-blockers are for later prevention, never during shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Transfer",
     "q": "He is stabilising. When do you send him?",
     "sec": "manage",
     "teach": "District hospital without endoscopy: resuscitate, start drugs, cross-match and refer early with an escort, two cannulas and blood. Do not wait for a fall in Hb. Suspected varices: endoscopy within 12 hours.",
     "options": [
      {
       "t": "Now, with an escort, two cannulas and blood, for endoscopy within 12 hours",
       "ok": true,
       "why": "Early referral is the rule when there is no endoscope.",
       "ref": "Upper GI bleeding chapter, district box"
      },
      {
       "t": "Tomorrow, if the Hb falls",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Waiting for the Hb to fall wastes the safe window."
      },
      {
       "t": "After 48 hours without bleeding",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Rebleeding is most likely early and could be fatal here."
      },
      {
       "t": "By family car, to save time",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "He may rebleed on the road and needs a skilled escort."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After banding",
     "scene": "<p>Endoscopy shows <b>oesophageal varices</b>, which are banded.</p>",
     "q": "What follows?",
     "sec": "manage",
     "teach": "Continue vasoactive drug 2–5 days, ceftriaxone up to 7 days; then a non-selective beta-blocker (carvedilol or propranolol) and repeat banding. Stop NSAIDs and alcohol.",
     "options": [
      {
       "t": "Octreotide for 2–5 days, ceftriaxone up to 7 days, then a beta-blocker with repeat banding",
       "ok": true,
       "why": "This reduces early rebleeding, infection and later bleeds.",
       "ref": "Upper GI bleeding chapter, section D"
      },
      {
       "t": "Stop everything; the bleeding has been fixed",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Early rebleeding is common without vasoactive cover."
      },
      {
       "t": "Omeprazole for life and restart diclofenac",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "NSAIDs must stop, and a PPI does not treat varices."
      },
      {
       "t": "FFP daily until INR is 1.0",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "INR overestimates bleeding risk in cirrhosis; FFP is for active coagulopathic bleeding."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Massive bleeding: airway, two cannulas, <b>blood regardless of the first Hb</b>, no over-filling.</li><li>Signs of cirrhosis = treat as <b>variceal</b>: octreotide + ceftriaxone, plus omeprazole.</li><li>No tranexamic acid. No beta-blocker during the bleed.</li><li>No endoscope? Refer <b>now</b>. Varices need endoscopy within 12 hours.</li></ul>"
  });

  add({
   "id": "hepe-jaundice-34w-pregnant-inr-2",
   "chapter": "hepatitis-adult",
   "chapterTitle": "Viral Hepatitis — Adults",
   "title": "Jaundice at 34 weeks",
   "teaser": "A 24-year-old woman from Samtse, 34 weeks pregnant, has had nausea for a week and yellow eyes for 3 days. Two neighbours have jaundice since the flood. She was told to rest and eat sugar cane. Tonight her husband says she is 'talking nonsense'.",
   "specialty": "Medicine / Obstetrics",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Jaundice Plus Pregnancy",
   "diagnosis": "Acute hepatitis E with acute liver failure in the third trimester",
   "patient": "Woman, 24, 34 weeks pregnant",
   "setting": "District hospital",
   "vitals": {
    "BP": "110/70",
    "Pulse": "106",
    "Temp": "37.6 °C",
    "Glucose": "48 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Hepatitis E in late pregnancy has a case fatality of 10–25%."
   },
   "objectives": [
    {
     "t": "Recognise liver failure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stabilise and refer",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect everyone else",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a dangerous cause or complication."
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
   "intro": "<p>Third-trimester <b>jaundice</b> in a flood cluster, now <b>confused</b> with glucose 48.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Water, contacts, drugs, herbs, itch, bleeding, headache, fetal movements",
       "a": "<b>Drinks stream water; two neighbours jaundiced; no paracetamol or herbs; little itch; gums bled today; no headache; baby moving.</b>",
       "k": "key",
       "min": 1,
       "why": "A water-borne cluster suggests hepatitis E; bleeding suggests failing clotting.",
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
       "t": "Mental state, flap, bleeding, BP and urine protein, liver, fetal heart",
       "a": "<b>Confused with a flap; gum oozing; BP 110/70, no proteinuria; liver not palpable; fetal heart 148.</b>",
       "k": "key",
       "min": 1,
       "why": "Flap and confusion mean encephalopathy; normal BP argues against HELLP.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "INR and glucose",
       "tier": 1,
       "tat": 20,
       "a": "<b>INR 2.4; glucose 48 mg/dL.</b>",
       "k": "key",
       "why": "INR of 1.5 or more marks severe synthetic failure.",
       "sec": "invest"
      },
      {
       "t": "ALT, bilirubin, platelets, IgM anti-HEV, HBsAg, malaria RDT",
       "tier": 1,
       "tat": 60,
       "a": "<b>ALT 2,100; bilirubin 13; platelets 170,000; IgM anti-HEV positive; HBsAg and malaria negative.</b>",
       "k": "key",
       "why": "A very high ALT with normal platelets fits viral hepatitis rather than HELLP.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is this?",
     "q": "How do you classify her illness?",
     "sec": "presentation",
     "teach": "Encephalopathy with INR ≥ 1.5 = acute liver failure. Pregnant woman with jaundice: think hepatitis E.",
     "options": [
      {
       "t": "Acute liver failure from hepatitis E",
       "ok": true,
       "why": "Confusion, flap, INR 2.4 and positive IgM anti-HEV establish it.",
       "ref": "Hepatitis chapter, danger signs"
      },
      {
       "t": "Uncomplicated hepatitis; rest at home",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Encephalopathy and INR 2.4 are both danger signs."
      },
      {
       "t": "Cholestasis of pregnancy",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "That causes itch, not ALT 2,100 with encephalopathy."
      },
      {
       "t": "Pregnancy-related anxiety",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She has a flap, low glucose and a failing liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stabilise",
     "multi": true,
     "q": "What do you do while arranging transfer? Select all.",
     "sec": "manage",
     "teach": "Glucose monitoring (10% dextrose if low), vitamin K 10 mg IV, avoid sedatives, treat infection, careful fluids. No lactulose: it is for cirrhosis.",
     "options": [
      {
       "t": "10% dextrose now, with frequent glucose checks",
       "ok": true,
       "why": "Glucose 48 is dangerous and will fall again as the liver fails.",
       "ref": "Hepatitis chapter, section B"
      },
      {
       "t": "Vitamin K 10 mg IV",
       "ok": true,
       "why": "It is listed for coagulopathy in liver failure.",
       "ref": "Hepatitis chapter, section B"
      },
      {
       "t": "Lactulose 15–30 mL two or three times daily",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Lactulose is for encephalopathy in cirrhosis. In acute liver failure it has not been shown to help, and it can swell the bowel."
      },
      {
       "t": "Diazepam to calm her",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Sedatives deepen encephalopathy and hide deterioration."
      },
      {
       "t": "Paracetamol 1 g 6-hourly for malaise",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "That is 4 g a day; the acute hepatitis limit is about 2 g, and avoidance is safest in failure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The baby",
     "q": "Your colleague wants to induce labour tonight in the district hospital. What do you advise?",
     "sec": "manage",
     "teach": "Pregnant women with hepatitis E and liver failure: refer to an obstetric ICU; avoid early induction.",
     "options": [
      {
       "t": "No early induction; urgent transfer to a centre with obstetrics and ICU",
       "ok": true,
       "why": "Labour with INR 2.4 risks fatal bleeding.",
       "ref": "Hepatitis chapter, section B"
      },
      {
       "t": "Induce now; delivery cures hepatitis E",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Delivery is not a proven cure, and she could bleed to death."
      },
      {
       "t": "Caesarean section in the district hospital",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Surgery with uncorrected coagulopathy outside an ICU is very dangerous."
      },
      {
       "t": "Observe locally until the INR normalises",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It is worsening, and she needs ICU care now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The village",
     "q": "What do you do about the neighbours?",
     "sec": "manage",
     "teach": "Hepatitis A and E: handwashing, stay away from food handling, school or work until 7 days after jaundice; notify clusters.",
     "options": [
      {
       "t": "Notify the cluster, advise boiled water and handwashing, and check other pregnant women early",
       "ok": true,
       "why": "This is a water-borne outbreak, and pregnant women are at most risk.",
       "ref": "Hepatitis chapter, section A; water advice STANDARD"
      },
      {
       "t": "Give everyone hepatitis B vaccine",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Hepatitis B vaccine does not protect against hepatitis E."
      },
      {
       "t": "No action; hepatitis E is mild",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It can be fatal in late pregnancy."
      },
      {
       "t": "Give antibiotics to all contacts",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Hepatitis E is viral, so antibiotics do nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next woman",
     "scene": "<p>Her sister, 28 weeks pregnant and well, is found to be <b>HBsAg positive</b>, with HBV DNA of <b>2,000,000 IU/mL</b>.</p>",
     "q": "What do you plan?",
     "sec": "populations",
     "teach": "Tenofovir 300 mg daily from 28 weeks if HBV DNA is over 200,000 IU/mL; baby gets HBIG and birth-dose vaccine within 24 hours; breastfeeding encouraged; HBV is not a reason for caesarean.",
     "options": [
      {
       "t": "Tenofovir 300 mg daily now; HBIG and vaccine for the baby within 24 hours; breastfeed",
       "ok": true,
       "why": "DNA is above 200,000 IU/mL, and she has reached 28 weeks.",
       "ref": "Hepatitis chapter, pregnancy [1][2]"
      },
      {
       "t": "Caesarean section and formula feeding",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Neither is indicated for hepatitis B."
      },
      {
       "t": "Vaccinate the baby at 6 weeks",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The birth dose within 24 hours is what prevents transmission."
      },
      {
       "t": "Wait for her ALT to rise before tenofovir",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "In pregnancy the viral load decides treatment to protect the baby."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Every jaundiced pregnant woman</b>: admit, INR, glucose. Hepatitis E can be fulminant.</li><li>Confusion or INR ≥ 1.5 = acute liver failure: glucose, vitamin K, no sedatives, no lactulose, urgent ICU transfer.</li><li>Avoid early induction in liver failure.</li><li>HBV DNA > 200,000 IU/mL: tenofovir from 28 weeks; HBIG + vaccine within 24 h of birth.</li></ul>"
  });
})();
