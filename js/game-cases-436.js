/* Clinical Quest cases, set 436 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: hearts, kidneys, feet and thyroid.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "ckd-diabetic-enalapril-creatinine-up-20",
   "chapter": "ckd-adult",
   "chapterTitle": "Chronic Kidney Disease — Adults",
   "title": "The kidney tablet that raised her creatinine",
   "teaser": "A 58-year-old woman from Punakha has diabetes and blood pressure of 152/88. Three weeks after starting enalapril, her creatinine has gone from 1.7 to 2.0 mg/dL and potassium is 5.3. The clinic wants to stop enalapril for good. She also takes diclofenac for her knees and a herbal tonic.",
   "specialty": "Nephrology",
   "hue": 215,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Under Thirty Per Cent",
   "diagnosis": "Diabetic kidney disease, CKD G4 A3, with an acceptable creatinine rise on enalapril",
   "patient": "Woman, 58",
   "setting": "Medical clinic, district hospital",
   "vitals": {
    "BP": "152/88",
    "Creatinine": "2.0 mg/dL",
    "eGFR": "28",
    "Potassium": "5.3"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every month without kidney protection brings dialysis closer."
   },
   "objectives": [
    {
     "t": "Read the numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the kidneys",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next injury",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or severity."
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
   "intro": "<p>Diabetes, heavy albuminuria, and a small creatinine rise on <b>enalapril</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Old creatinine, NSAIDs, herbs, dehydration, urine symptoms, eyes, chest pain",
       "a": "<b>Creatinine was 1.6 last year; diclofenac twice daily; herbal tonic; no vomiting; laser treatment for retinopathy.</b>",
       "k": "key",
       "min": 1,
       "why": "Old results prove that this is chronic; NSAIDs and herbs are removable harms; retinopathy supports diabetic kidney disease.",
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
       "t": "Volume, oedema, postural BP, bruits, feet, heart",
       "a": "<b>Mild ankle oedema; no postural drop; no abdominal bruit; reduced foot sensation; no gallop.</b>",
       "k": "key",
       "min": 1,
       "why": "No dehydration or bruit means that the rise is unlikely to be from volume loss or renal artery stenosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine ACR and microscopy",
       "tier": 1,
       "tat": 30,
       "a": "<b>ACR 62 mg/mmol; no red cells or casts.</b>",
       "k": "key",
       "why": "ACR over 30 mg/mmol is A3; no red cells argues against glomerulonephritis.",
       "sec": "invest"
      },
      {
       "t": "Kidney ultrasound, Hb, bicarbonate, phosphate",
       "tier": 1,
       "tat": 60,
       "a": "<b>Kidneys 8.8 cm with thin cortex, no obstruction; Hb 9.8; bicarbonate 21; phosphate 4.4.</b>",
       "k": "key",
       "why": "Small kidneys confirm chronic disease, and ultrasound excludes obstruction.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rise",
     "q": "Creatinine went from 1.7 to 2.0. What do you do with enalapril?",
     "sec": "manage",
     "teach": "(2.0 − 1.7) ÷ 1.7 = 18%. Continue unless creatinine rises by more than 30% within 4 weeks (KDIGO). Continue even when eGFR is under 30.",
     "options": [
      {
       "t": "Continue it: an 18% rise is acceptable",
       "ok": true,
       "why": "It is below 30%, and she gains most with heavy albuminuria.",
       "ref": "CKD chapter, RAS blockade (KDIGO)"
      },
      {
       "t": "Stop it for ever",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This removes her most effective kidney protection."
      },
      {
       "t": "Add losartan to it",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "An ACE inhibitor and an ARB are never combined."
      },
      {
       "t": "Halve it and stop if eGFR is under 30",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It is continued even below an eGFR of 30."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Potassium",
     "q": "Potassium is 5.3. What first?",
     "sec": "manage",
     "teach": "Manage high potassium with diet, diuretics, bicarbonate or binders before stopping the RAS blocker. Stop NSAIDs, which raise potassium. No KCl salt substitutes.",
     "options": [
      {
       "t": "Stop diclofenac, check for salt substitutes and juices, consider a loop diuretic, recheck in 1–2 weeks",
       "ok": true,
       "why": "This treats the causes and keeps the kidney drug.",
       "ref": "CKD chapter, sections 2 and 4; recheck interval STANDARD"
      },
      {
       "t": "Stop enalapril at once",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Other measures come first at this level."
      },
      {
       "t": "Advise coconut water for thirst",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Coconut water is rich in potassium."
      },
      {
       "t": "Emergency dialysis today",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "5.3 without ECG changes does not need dialysis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Add protection",
     "multi": true,
     "q": "What else should she have? Select all.",
     "sec": "manage",
     "teach": "SGLT2 inhibitor (dapagliflozin 10 mg) if eGFR ≥ 20 in T2D; salt under 5 g/day; SBP target under 120 when tolerated; metformin stops under eGFR 30.",
     "options": [
      {
       "t": "Dapagliflozin 10 mg once daily",
       "ok": true,
       "why": "Her eGFR is 28, above the starting limit of 20.",
       "ref": "CKD chapter, section 5 (KDIGO)"
      },
      {
       "t": "Salt under 5 g a day: less ezay, suja and processed food",
       "ok": true,
       "why": "These are major local sources of salt.",
       "ref": "CKD chapter, diet"
      },
      {
       "t": "Add amlodipine or a loop diuretic to reach the BP target",
       "ok": true,
       "why": "Her BP is far above target, and she has oedema.",
       "ref": "CKD chapter, section 3"
      },
      {
       "t": "Continue metformin 2 g a day",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Metformin is stopped when eGFR is under 30."
      },
      {
       "t": "Very low-protein diet without supervision",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "This risks malnutrition; 0.8 g/kg/day is advised."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sick day",
     "scene": "<p>Two months later she has had <b>diarrhoea and vomiting for 2 days</b>, and she phones the clinic.</p>",
     "q": "What do you tell her?",
     "sec": "manage",
     "teach": "Withhold SGLT2 inhibitors on sick days; pausing ACE inhibitors and diuretics during dehydration is STANDARD advice. Restart when eating and drinking.",
     "options": [
      {
       "t": "Pause dapagliflozin, enalapril and the diuretic, drink ORS, get creatinine and potassium checked, restart when eating",
       "ok": true,
       "why": "Dehydration on these drugs can cause acute kidney injury and ketoacidosis.",
       "ref": "CKD chapter, section 5; ACE inhibitor pause STANDARD"
      },
      {
       "t": "Keep taking everything",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This risks AKI, high potassium and ketoacidosis."
      },
      {
       "t": "Take ibuprofen for the cramps",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "NSAIDs in dehydration with CKD cause AKI."
      },
      {
       "t": "Stop everything permanently",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "She needs these drugs again once she is well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look ahead",
     "q": "A year later her eGFR is 17. What should already be happening?",
     "sec": "complications",
     "teach": "Plan early: nephrology care, education on transplant, dialysis or conservative care, vein protection, hepatitis B vaccine (STANDARD). Most people with CKD die of cardiovascular disease.",
     "options": [
      {
       "t": "Nephrology care, dialysis or transplant planning, arm-vein protection, hepatitis B vaccine, statin",
       "ok": true,
       "why": "Planned starts are safer than emergency dialysis.",
       "ref": "CKD chapter, complications; planning details STANDARD"
      },
      {
       "t": "Wait until she is vomiting from uraemia",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Late, unplanned dialysis has worse outcomes."
      },
      {
       "t": "Stop dapagliflozin because eGFR is under 20",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "It is continued until dialysis once started."
      },
      {
       "t": "Cannulate the forearm veins freely",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Those veins may be needed for a fistula."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Creatinine rise <b>under 30%</b> on an ACE inhibitor: keep it.</li><li>Stop NSAIDs and herbs; treat potassium before stopping the ACE inhibitor.</li><li><b>Dapagliflozin 10 mg</b> if eGFR ≥ 20; metformin stops under 30.</li><li>Vomiting or diarrhoea: pause them, then restart.</li></ul>"
  });

  add({
   "id": "dmfoot-painless-ulcer-bone-crepitus",
   "chapter": "diabeticfoot-adult",
   "chapterTitle": "Diabetic Foot: Ulcers & Infection",
   "title": "It doesn't hurt, doctor",
   "teaser": "A 60-year-old farmer from Gelephu with diabetes for 15 years has had an ulcer under his big toe for 6 weeks. It does not hurt. He walks on it daily and soaks it in hot salt water. Today it smells, he feels cold, and the redness has spread to his ankle.",
   "specialty": "Medicine / Surgery",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Painless Is Dangerous",
   "diagnosis": "Severe diabetic foot infection with osteomyelitis",
   "patient": "Man, 60",
   "setting": "Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "38.7 °C",
    "Pulse": "116",
    "RR": "24",
    "Glucose": "386 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A deep infection can cost him the leg, or his life, within days."
   },
   "objectives": [
    {
     "t": "Grade the infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Save the foot",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent another",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or severity."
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
   "intro": "<p>A <b>painless</b> smelly ulcer with spreading redness, fever and glucose 386.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Duration, pain, footwear, smoking, claudication, allergy, tetanus, last sugar",
       "a": "<b>6 weeks; no feeling in the feet for years; rubber slippers; smokes; no calf pain; no allergy; last tetanus unknown.</b>",
       "k": "key",
       "min": 1,
       "why": "No pain means neuropathy, not a mild wound; smoking and poor shoes drive ulcers.",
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
       "t": "Size, depth, probe to bone, crepitus, gangrene, pulses, sensation",
       "a": "<b>3 cm ulcer; probe touches bone; pus on pressure; no crepitus; redness over 6 cm; pulses palpable; monofilament absent.</b>",
       "k": "key",
       "min": 1,
       "why": "Probe-to-bone suggests osteomyelitis; crepitus would mean gas gangrene; pulses decide healing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the foot",
       "tier": 1,
       "tat": 20,
       "a": "<b>Erosion of the first metatarsal head; no gas.</b>",
       "k": "key",
       "why": "This supports osteomyelitis and excludes gas in the tissue.",
       "sec": "invest"
      },
      {
       "t": "Deep tissue culture, blood culture, CBC, creatinine, ketones",
       "tier": 1,
       "tat": 40,
       "a": "<b>WBC 19,400; creatinine 1.3; ketones negative; cultures sent.</b>",
       "k": "key",
       "why": "Deep tissue after cleaning is better than a surface swab.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Grade",
     "q": "How severe is it?",
     "sec": "presentation",
     "teach": "Severe = local infection plus systemic signs (fever, tachycardia, fast breathing, high white count; SIRS criteria STANDARD). Probe-to-bone = osteomyelitis likely.",
     "options": [
      {
       "t": "Severe infection with probable osteomyelitis",
       "ok": true,
       "why": "He has fever, pulse 116, RR 24, WBC 19,400 and a positive bone probe.",
       "ref": "Diabetic foot chapter; grading STANDARD"
      },
      {
       "t": "Mild, because it is painless",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Neuropathy hides pain, so pain does not measure severity."
      },
      {
       "t": "Not infected; an ulcer only",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Pus, smell, spreading redness and fever prove infection."
      },
      {
       "t": "Charcot foot",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Charcot foot is hot and swollen without an ulcer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which antibiotic regimen today?",
     "sec": "drugs",
     "teach": "Severe: piperacillin–tazobactam 4.5 g IV 8-hourly, or ceftriaxone 2 g IV daily with metronidazole 500 mg 8-hourly. Oral cefalexin or cloxacillin is for mild infection.",
     "options": [
      {
       "t": "Piperacillin–tazobactam 4.5 g IV 8-hourly, or ceftriaxone 2 g with metronidazole",
       "ok": true,
       "why": "Severe, smelly, deep infection needs broad IV cover with anaerobes.",
       "ref": "Diabetic foot chapter, drugs"
      },
      {
       "t": "Cefalexin 500 mg by mouth",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "That is for mild infection only."
      },
      {
       "t": "Antifungal cream and dressings",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This is a deep bacterial infection of bone."
      },
      {
       "t": "Ceftriaxone 20 g IV",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Save the foot",
     "multi": true,
     "q": "Antibiotics alone are not enough. What else today? Select all.",
     "sec": "manage",
     "teach": "Debridement and drainage, off-loading, insulin, tetanus, treat ischaemia, stop smoking.",
     "options": [
      {
       "t": "Surgical debridement and drainage of pus",
       "ok": true,
       "why": "Dead tissue and pus keep the infection going.",
       "ref": "Diabetic foot chapter, management"
      },
      {
       "t": "Strict off-loading: no weight on this foot",
       "ok": true,
       "why": "He cannot feel the damage each step causes.",
       "ref": "Diabetic foot chapter, management"
      },
      {
       "t": "Insulin, fluids and a tetanus dose",
       "ok": true,
       "why": "High glucose blunts immunity, and his tetanus status is unknown.",
       "ref": "Diabetic foot chapter, management"
      },
      {
       "t": "Continue hot salt soaks",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He cannot feel heat, so soaks cause burns."
      },
      {
       "t": "Let him walk to keep the blood moving",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Walking on the ulcer spreads infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "The infected bone is not removed. How long should antibiotics continue?",
     "sec": "manage",
     "teach": "Osteomyelitis: 6 weeks, or less after bone resection.",
     "options": [
      {
       "t": "About 6 weeks, guided by culture",
       "ok": true,
       "why": "Bone that remains needs a long course.",
       "ref": "Diabetic foot chapter, management"
      },
      {
       "t": "5 days",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "That suits a mild skin infection, not bone."
      },
      {
       "t": "Until the ulcer has closed, however long",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Antibiotics treat infection, not wound healing."
      },
      {
       "t": "Lifelong",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Lifelong treatment is not standard here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "scene": "<p>The foot heals. He asks how to keep the other one.</p>",
     "q": "What is the best plan?",
     "sec": "populations",
     "teach": "High risk: inspect the feet at every visit. Daily checks, proper shoes, no barefoot walking or hot soaks, callus care, glucose control, stop smoking.",
     "options": [
      {
       "t": "Daily foot checks, fitted shoes, no barefoot walking or hot soaks, callus care, stop smoking, a foot check at each visit",
       "ok": true,
       "why": "Neuropathy with a past ulcer is the highest-risk foot.",
       "ref": "Diabetic foot chapter, populations; daily details STANDARD"
      },
      {
       "t": "Return only if it hurts",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It will not hurt, as he has just shown."
      },
      {
       "t": "Cut corns at home with a blade",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "He could cut himself without feeling it."
      },
      {
       "t": "Antibiotics each winter",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Preventive antibiotics breed resistance and do not prevent ulcers."
      }
     ]
    }
   ],
   "debrief": "<ul><li>A <b>painless</b> ulcer means neuropathy, not safety.</li><li>Probe to bone + fever = severe infection with osteomyelitis: admit.</li><li><b>Debride, off-load, IV antibiotics, insulin.</b> Bone left in: 6 weeks.</li><li>Check the feet at every visit. Shoes, no hot soaks, no blades.</li></ul>"
  });

  add({
   "id": "thyrotoxic-fever-sorethroat-carbimazole-week5",
   "chapter": "thyroid-adult",
   "chapterTitle": "Thyroid Disease: Hypothyroidism & Hyperthyroidism — Adults",
   "title": "A sore throat on thyroid tablets",
   "teaser": "A 32-year-old woman with Graves' disease has taken carbimazole 30 mg daily for 5 weeks. She has a sore throat, mouth ulcers and a fever of 39 °C. A pharmacy gave her amoxicillin and said to keep taking everything. She is also hoping to become pregnant.",
   "specialty": "Endocrinology",
   "hue": 180,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Fever on Carbimazole",
   "diagnosis": "Carbimazole-induced agranulocytosis",
   "patient": "Woman, 32",
   "setting": "Medical OPD, JDWNRH",
   "vitals": {
    "Temp": "39.0 °C",
    "Pulse": "124",
    "BP": "118/70",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With no neutrophils, sepsis can kill within hours."
   },
   "objectives": [
    {
     "t": "Spot the drug emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat sepsis and thyroid safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the future",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or severity."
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
   "intro": "<p><b>Fever, sore throat and mouth ulcers</b> in week 5 of <b>carbimazole</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dose, start date, warnings given, cough, dysuria, thyroid symptoms, pregnancy",
       "a": "<b>30 mg daily for 5 weeks; no written warning given; no cough; palpitations better; period last week.</b>",
       "k": "key",
       "min": 1,
       "why": "The first months carry the highest risk; no warning was given, which is a safety gap.",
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
       "t": "Throat, mouth, nodes, chest, skin, eyes, tremor, consciousness",
       "a": "<b>Necrotic throat ulcers without pus; no wheeze; fine tremor; alert; mild eye signs.</b>",
       "k": "key",
       "min": 1,
       "why": "No pus is a clue that neutrophils are missing; an alert patient makes storm less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urgent FBC with differential",
       "tier": 1,
       "tat": 15,
       "a": "<b>WBC 1,100; neutrophils 60/µL; Hb and platelets normal.</b>",
       "k": "key",
       "why": "Neutrophils under 500 with normal other cells is agranulocytosis.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures, chest X-ray, free T4",
       "tier": 1,
       "tat": 30,
       "a": "<b>Cultures sent; X-ray clear; free T4 still raised.</b>",
       "k": "key",
       "why": "Cultures go before antibiotics; the high T4 needs another plan.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Act",
     "q": "What is the first step?",
     "sec": "manage",
     "teach": "Carbimazole safety: sore throat, mouth ulcers or fever → stop the drug and get an urgent FBC.",
     "options": [
      {
       "t": "Stop carbimazole now, and never restart it",
       "ok": true,
       "why": "It has destroyed her neutrophils and would do so again.",
       "ref": "Thyroid chapter, section B safety"
      },
      {
       "t": "Halve the dose",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Any dose keeps the marrow suppressed."
      },
      {
       "t": "Continue, as her thyroid is still overactive",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Agranulocytosis is more dangerous than the high T4."
      },
      {
       "t": "Stop for 3 days, then restart",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Re-exposure can be fatal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sepsis",
     "q": "She has fever and 60 neutrophils. Treatment?",
     "sec": "manage",
     "teach": "Febrile neutropenia (STANDARD): admit, cultures, IV broad-spectrum antipseudomonal antibiotic within 1 hour (e.g. piperacillin–tazobactam 4.5 g).",
     "options": [
      {
       "t": "Admit, isolate, cultures and an IV antipseudomonal antibiotic within the hour",
       "ok": true,
       "why": "This is treated as febrile neutropenia.",
       "ref": "STANDARD (not in chapter): febrile neutropenia care"
      },
      {
       "t": "Continue oral amoxicillin",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It is far too narrow, and she may die at home."
      },
      {
       "t": "Wait for the culture result",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Two days without antibiotics could be fatal."
      },
      {
       "t": "Antifungal mouth paint and review",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "These ulcers come from absent neutrophils."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bridge",
     "q": "Her thyroid is still overactive, without carbimazole. How do you control her now?",
     "sec": "manage",
     "teach": "Propranolol 10–40 mg 3–4 times daily for symptoms. No other thionamide after agranulocytosis (cross-reaction, STANDARD). Definitive: radioiodine or surgery.",
     "options": [
      {
       "t": "Propranolol 10–40 mg three or four times daily, then refer for radioiodine or surgery",
       "ok": true,
       "why": "It controls symptoms while definitive treatment is planned.",
       "ref": "Thyroid chapter, section B; no PTU switch STANDARD"
      },
      {
       "t": "Switch to propylthiouracil",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can cross-react and cause the same marrow failure."
      },
      {
       "t": "Levothyroxine",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This would feed the thyrotoxicosis."
      },
      {
       "t": "No treatment until neutrophils recover",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Uncontrolled thyrotoxicosis with infection can become a storm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Storm?",
     "multi": true,
     "q": "Which findings in the next hours would mean thyroid storm? Select all.",
     "sec": "manage",
     "teach": "Storm: high fever, severe tachycardia, agitation or coma, heart failure, vomiting or jaundice, triggered by infection. Then propranolol 60–80 mg 4-hourly and hydrocortisone 100 mg IV 8-hourly, cooling, paracetamol not aspirin.",
     "options": [
      {
       "t": "Agitation, confusion or drowsiness",
       "ok": true,
       "why": "Brain involvement separates storm from simple thyrotoxicosis.",
       "ref": "Thyroid chapter, section C"
      },
      {
       "t": "Heart rate over 140 with heart failure or new AF",
       "ok": true,
       "why": "The heart fails under extreme drive.",
       "ref": "Thyroid chapter, section C; rate STANDARD"
      },
      {
       "t": "A fine tremor of the hands",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Tremor is part of ordinary thyrotoxicosis."
      },
      {
       "t": "Mild prominence of the eyes",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Eye signs belong to Graves' disease, not storm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnancy",
     "scene": "<p>She recovers. She had radioiodine, and is now <b>hypothyroid on thyroxine 100 µg</b>. Two years later she has a positive pregnancy test.</p>",
     "q": "What do you do today?",
     "sec": "manage",
     "teach": "Increase thyroxine by 25–30% as soon as pregnancy is confirmed (100 → 125 µg); TSH target under 2.5 in the first trimester; check every 4 weeks until 20 weeks. Graves' antibodies can persist: baby and mother need checks.",
     "options": [
      {
       "t": "Increase to 125 µg now, check TSH every 4 weeks to 20 weeks, and tell obstetrics about past Graves' disease",
       "ok": true,
       "why": "The baby depends on her thyroxine in early pregnancy, and antibodies can still cross.",
       "ref": "Thyroid chapter, section E"
      },
      {
       "t": "Stop thyroxine, as drugs harm the baby",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Untreated hypothyroidism harms the baby."
      },
      {
       "t": "Keep the dose and check TSH at 28 weeks",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The need rises early, so this misses the key months."
      },
      {
       "t": "Increase to 1,000 µg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times her dose."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sore throat, ulcers or fever on carbimazole: stop it, FBC today.</b></li><li>Neutrophils < 500 + fever = febrile neutropenia: IV antibiotics within the hour.</li><li>No PTU switch. Propranolol, then radioiodine or surgery.</li><li>Pregnant on thyroxine: raise the dose 25–30% the same day.</li></ul>"
  });

  add({
   "id": "af-wpw-irregular-broad-verapamil-ready",
   "chapter": "af-adult",
   "chapterTitle": "Atrial fibrillation — adults",
   "title": "Fast, irregular, and broad",
   "teaser": "A 29-year-old teacher in Bumthang has sudden palpitations and nearly fainted. His pulse is irregular at about 220. The ECG shows broad, irregular beats of varying width. The doctor has drawn up verapamil 'for AF'. A year ago he was told that he has a 'short PR interval'.",
   "specialty": "Cardiology / Emergency",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Block This Node",
   "diagnosis": "Pre-excited atrial fibrillation (Wolff–Parkinson–White)",
   "patient": "Man, 29 (70 kg)",
   "setting": "District hospital, Bumthang",
   "vitals": {
    "HR": "220 irregular",
    "BP": "84/50",
    "SpO2": "95%",
    "GCS": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This rhythm can turn into ventricular fibrillation at any moment."
   },
   "objectives": [
    {
     "t": "Read the rhythm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act on instability",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the cure and other AF",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or severity."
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
   "intro": "<p><b>Very fast, irregular, broad</b> beats in a young man with a known short PR, now hypotensive.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, past episodes, faints, drugs, alcohol, thyroid, family sudden death",
       "a": "<b>Started 40 minutes ago; two brief spells last year; no drugs or alcohol; no family sudden death.</b>",
       "k": "key",
       "min": 1,
       "why": "Past spells and a short PR point to an accessory pathway.",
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
       "t": "Perfusion, heart failure, murmurs, thyroid",
       "a": "<b>Cold and sweaty; chest clear; no murmur; no goitre.</b>",
       "k": "key",
       "min": 1,
       "why": "Hypotension with poor perfusion makes this unstable; no murmur argues against mitral stenosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "12-lead ECG and compare with the old ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Irregular broad complexes of changing width, some beats about 240/min; old ECG has short PR and delta wave.</b>",
       "k": "key",
       "why": "Irregular, broad and very fast means AF conducted down an accessory pathway.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rhythm",
     "q": "What is this rhythm?",
     "sec": "ddx",
     "teach": "AF with pre-excitation (WPW): very fast, broad, irregular. Avoid AV-nodal block.",
     "options": [
      {
       "t": "Atrial fibrillation with pre-excitation (WPW)",
       "ok": true,
       "why": "Irregular and broad, with varying width and an old delta wave.",
       "ref": "AF chapter, differential"
      },
      {
       "t": "Ordinary AF",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Ordinary AF is narrow and rarely exceeds 200."
      },
      {
       "t": "SVT for carotid massage",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "SVT is regular, and this is irregular."
      },
      {
       "t": "Sinus tachycardia from anxiety",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A rate of 220 with collapse is not anxiety."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Verapamil?",
     "q": "The verapamil is ready. What do you say?",
     "sec": "ddx",
     "teach": "Verapamil, diltiazem, digoxin, adenosine and beta-blockers block the AV node. Conduction shifts to the pathway and can cause ventricular fibrillation.",
     "options": [
      {
       "t": "Do not give it, nor digoxin, adenosine or a beta-blocker",
       "ok": true,
       "why": "Blocking the node sends every impulse down the pathway.",
       "ref": "AF chapter, differential; full list STANDARD"
      },
      {
       "t": "Give it slowly over 5 minutes",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Slow injection does not remove the danger."
      },
      {
       "t": "Give digoxin instead",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Digoxin can speed conduction down the pathway."
      },
      {
       "t": "Give adenosine to see the rhythm",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It can trigger ventricular fibrillation here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Unstable",
     "q": "BP is 84/50, and he is cold and drowsy. What now?",
     "sec": "manage",
     "teach": "Life-threatening instability: emergency synchronised electrical cardioversion, without waiting for anticoagulation.",
     "options": [
      {
       "t": "Synchronised DC shock now, with brief sedation",
       "ok": true,
       "why": "He is unstable, and electricity is the safest and fastest treatment.",
       "ref": "AF chapter, section 1"
      },
      {
       "t": "Transfer to Thimphu first, then shock",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He could arrest on the pass."
      },
      {
       "t": "Anticoagulate for 3 weeks first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "This applies to stable AF of over 48 hours, not to collapse."
      },
      {
       "t": "Amiodarone tablets",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Tablets take days to act; he is collapsing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "multi": true,
     "q": "He is in sinus rhythm with a delta wave. What next? Select all.",
     "sec": "manage",
     "teach": "Refer for catheter ablation of the pathway, a cure. Avoid AV-nodal blockers. Tell him and record it on a card.",
     "options": [
      {
       "t": "Refer for electrophysiology and ablation",
       "ok": true,
       "why": "Ablation removes the pathway and the risk.",
       "ref": "AF chapter, section 4; WPW ablation STANDARD"
      },
      {
       "t": "Give him a card: 'WPW — no verapamil, digoxin or adenosine in AF'",
       "ok": true,
       "why": "The next doctor must not repeat the near miss.",
       "ref": "STANDARD (not in chapter): safety card"
      },
      {
       "t": "Daily digoxin to prevent attacks",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is dangerous in this condition."
      },
      {
       "t": "Tell him that it was stress",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He needs a cure, and he may die next time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another AF",
     "scene": "<p>Next: a <b>66-year-old</b> man with hypertension. Palpitations for <b>5 days</b>, narrow irregular pulse 128, BP 140/90, no heart failure, no mitral stenosis.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Over 48 hours or unknown onset: rate control, and 3 weeks of anticoagulation before cardioversion. CHA₂DS₂-VASc: age 65–74 (1) + hypertension (1) = 2 → apixaban 5 mg twice daily.",
     "options": [
      {
       "t": "Beta-blocker for rate, apixaban 5 mg twice daily, and no cardioversion until 3 weeks of anticoagulation",
       "ok": true,
       "why": "His score is 2, and a clot may have formed after 48 hours.",
       "ref": "AF chapter, sections 1 to 3"
      },
      {
       "t": "Shock him now",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "He is stable at 5 days, and a clot could cause a stroke."
      },
      {
       "t": "Aspirin only",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Aspirin does not prevent AF stroke adequately."
      },
      {
       "t": "Rate control only, as he feels well",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Without anticoagulation his stroke risk stays high."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Irregular + broad + very fast = pre-excited AF.</b> No verapamil, digoxin, adenosine or beta-blocker.</li><li>Unstable: synchronised shock now.</li><li>Ablation cures it. Give a warning card.</li><li>Ordinary AF over 48 h: rate control, anticoagulate, wait 3 weeks. Score ≥ 2: apixaban.</li></ul>"
  });

  add({
   "id": "rhd-ms-af-apixaban-26w-pregnant",
   "chapter": "rhd-adult",
   "chapterTitle": "Rheumatic Heart Disease — Adults",
   "title": "A blood thinner that is wrong for her",
   "teaser": "A 28-year-old woman from Gelephu, 26 weeks pregnant, wakes breathless and coughing pink froth. Her pulse is irregular at 148. Echo shows a mitral valve area of 1.1 cm². She was put on apixaban last month, and she stopped her penicillin injections two years ago.",
   "specialty": "Cardiology / Obstetrics",
   "hue": 345,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Slow the Heart",
   "diagnosis": "Severe rheumatic mitral stenosis with AF and pulmonary oedema in pregnancy",
   "patient": "Woman, 28, 26 weeks pregnant (60 kg)",
   "setting": "Regional referral hospital, Gelephu",
   "vitals": {
    "HR": "148 irregular",
    "BP": "104/70",
    "SpO2": "85%",
    "RR": "36"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She is drowning, and a clot may be forming in the left atrium."
   },
   "objectives": [
    {
     "t": "Relieve the lungs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct anticoagulation",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fix the valve and prevent more",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or severity."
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
   "intro": "<p><b>Pulmonary oedema</b> and fast <b>AF</b> at 26 weeks with a tight mitral valve.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Rheumatic fever, onset, bleeding, fever, stroke, asthma, penicillin, allergy",
       "a": "<b>Rheumatic fever at 12; breathless for 3 weeks; no fever; no stroke; no asthma; no allergy; no injections for 2 years.</b>",
       "k": "key",
       "min": 1,
       "why": "Breathlessness in mid-pregnancy is when mitral stenosis decompensates; no fever makes endocarditis less likely.",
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
       "t": "Heart sounds, JVP, lungs, legs, fetal heart, neurology",
       "a": "<b>Loud first sound, low mid-diastolic rumble at the apex; crackles to the mid-zones; JVP raised; fetal heart 150; no weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "A diastolic rumble with a loud first sound is mitral stenosis; crackles confirm pulmonary oedema.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Echocardiogram",
       "tier": 2,
       "tat": 20,
       "a": "<b>Valve area 1.1 cm², pliable leaflets, mild regurgitation, no thrombus on this scan, LV normal; pulmonary pressure 58 mmHg.</b>",
       "k": "key",
       "why": "Area 1.5 cm² or less is severe; the leaflets look suitable for a balloon.",
       "sec": "invest"
      },
      {
       "t": "ECG, Hb, thyroid function, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>AF 148; Hb 9.8; TSH normal; creatinine 0.6.</b>",
       "k": "key",
       "why": "Anaemia and thyrotoxicosis worsen the fast rate, and anaemia is treatable.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why now",
     "q": "Why has she decompensated now?",
     "sec": "populations",
     "teach": "Pregnancy raises blood volume and heart rate. In mitral stenosis a fast rate shortens diastole, so the left atrium cannot empty.",
     "options": [
      {
       "t": "More blood volume and a fast rate leave too little time to empty the left atrium",
       "ok": true,
       "why": "Diastole is when blood crosses the narrow valve.",
       "ref": "Rheumatic heart disease chapter, pregnancy"
      },
      {
       "t": "The left ventricle has failed",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Echo shows a normal ventricle; the block is above it."
      },
      {
       "t": "Peripartum cardiomyopathy",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "That gives a poorly contracting LV without valve disease."
      },
      {
       "t": "Normal breathlessness of pregnancy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Pink froth and SpO₂ 85% are never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "How do you relieve her tonight? Select all.",
     "sec": "manage",
     "teach": "Oxygen, sit up, IV furosemide, and slow the rate with a beta-blocker (metoprolol). Digoxin as an add-on. ACE inhibitors are contraindicated in pregnancy.",
     "options": [
      {
       "t": "Sit her up with left tilt, oxygen and IV furosemide",
       "ok": true,
       "why": "This clears the lungs while the heart is slowed.",
       "ref": "Rheumatic heart disease chapter, section 2"
      },
      {
       "t": "Metoprolol to slow the rate, adding digoxin if needed",
       "ok": true,
       "why": "Slowing the heart is the key treatment and is safe in pregnancy.",
       "ref": "Rheumatic heart disease chapter, sections 2 and 3"
      },
      {
       "t": "Enalapril to reduce afterload",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "ACE inhibitors harm the fetus and do not relieve a narrow valve."
      },
      {
       "t": "Salbutamol nebuliser",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It speeds the heart and worsens the oedema."
      },
      {
       "t": "One litre of saline for the BP",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More volume floods her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Anticoagulant",
     "q": "She is on apixaban. What is right for her at 26 weeks?",
     "sec": "manage",
     "teach": "No DOACs in rheumatic MS (INVICTUS: more strokes and deaths than warfarin), and DOACs are avoided in pregnancy. Enoxaparin 1 mg/kg 12-hourly (60 mg) or warfarin INR 2–3 by specialist plan. Risk scores are not used.",
     "options": [
      {
       "t": "Stop apixaban; enoxaparin 60 mg 12-hourly or warfarin INR 2–3, planned with cardiology and obstetrics",
       "ok": true,
       "why": "Both the valve and the pregnancy rule out a DOAC.",
       "ref": "Rheumatic heart disease chapter, section 3 [5]"
      },
      {
       "t": "Continue apixaban; it needs no monitoring",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is inferior to warfarin in rheumatic mitral stenosis."
      },
      {
       "t": "Aspirin only",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Aspirin does not protect her from left atrial clots."
      },
      {
       "t": "Nothing: her CHA₂DS₂-VASc is low",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Scores are not used in moderate to severe mitral stenosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The valve",
     "q": "After 3 days she is still breathless at rest on full treatment. What next?",
     "sec": "manage",
     "teach": "Balloon mitral commissurotomy: procedure of choice with a suitable valve; in pregnancy if symptoms persist despite treatment. Exclude thrombus by transoesophageal echo first (STANDARD).",
     "options": [
      {
       "t": "Refer for balloon mitral valvotomy after excluding a left atrial clot",
       "ok": true,
       "why": "Her leaflets are pliable, and medical treatment has failed.",
       "ref": "Rheumatic heart disease chapter, section 4; TOE STANDARD"
      },
      {
       "t": "Valve replacement now",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Bypass surgery in pregnancy has a high fetal risk, and a balloon is suitable."
      },
      {
       "t": "Terminate the pregnancy at once",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "A balloon can treat her with the pregnancy continuing."
      },
      {
       "t": "Wait until after birth",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Labour and delivery are her most dangerous hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevention",
     "q": "She stopped penicillin two years ago. What now?",
     "sec": "manage",
     "teach": "Benzathine penicillin 12 lakh units deep IM every 4 weeks, continued after a valve procedure. If refused: penicillin V 250 mg twice daily. Counsel on pregnancy spacing.",
     "options": [
      {
       "t": "Restart benzathine penicillin 12 lakh units IM every 4 weeks, continue after the balloon, and plan contraception",
       "ok": true,
       "why": "Another attack would damage the valve further.",
       "ref": "Rheumatic heart disease chapter, section 1"
      },
      {
       "t": "Not needed once the valve is opened",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It continues even after valve surgery."
      },
      {
       "t": "120 lakh units monthly",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Penicillin only when she has a sore throat",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Many attacks follow silent infections."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Mitral stenosis decompensates in the <b>second trimester</b> and around birth.</li><li>Pulmonary oedema: diuretic and <b>slow the heart</b>.</li><li><b>No DOAC in rheumatic mitral stenosis.</b> Warfarin (or LMWH in pregnancy), whatever the score.</li><li>Persistent symptoms: balloon valvotomy. Benzathine penicillin every 4 weeks, even afterwards.</li></ul>"
  });
})();
