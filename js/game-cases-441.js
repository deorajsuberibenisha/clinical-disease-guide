/* Clinical Quest cases, set 441 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: emergencies in the hills.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "hypo-glibenclamide-ckd-stroke-mimic-relapse",
   "chapter": "hypo-adult",
   "chapterTitle": "Hypoglycaemia — Adults",
   "title": "The stroke that sugar cured",
   "teaser": "A 70-year-old man from Trashigang is brought in with a weak right arm and confusion. The stroke call has gone out. He takes glibenclamide and has poor kidneys. Someone checks his glucose: 34 mg/dL. After an injection he wakes, moves his arm and asks to go home.",
   "specialty": "Emergency / Endocrinology",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Awake Is Not Safe",
   "diagnosis": "Severe hypoglycaemia from glibenclamide in kidney disease",
   "patient": "Man, 70 (58 kg)",
   "setting": "District hospital",
   "vitals": {
    "Glucose": "34 mg/dL",
    "GCS": "11",
    "Pulse": "104",
    "BP": "150/86"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The drug stays in his body for days, so the sugar will fall again."
   },
   "objectives": [
    {
     "t": "Check sugar first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat and keep treating",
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
     "t": "Missing the diagnosis or its cause."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or route."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving treatment."
    }
   ],
   "intro": "<p><b>Right arm weakness and confusion</b>; glucose <b>34</b>; on <b>glibenclamide</b> with CKD.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, last meal, tablets, insulin, alcohol, illness, kidney disease, past spells",
       "a": "<b>Found confused this morning; eating little for 4 days with a cough; glibenclamide 5 mg twice daily; creatinine 2.4 last month; no alcohol; two sweaty spells last week.</b>",
       "k": "key",
       "min": 1,
       "why": "Poor eating, poor kidneys and glibenclamide together cause long hypoglycaemia; the sweats were a warning.",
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
       "t": "Arm, face, speech, chest, injuries, sweating",
       "a": "<b>Right arm weak, soaked in sweat, slurred; crackles at the left base; no head injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Low glucose can imitate a stroke exactly; the chest infection explains why he stopped eating.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose at the bedside, before anything else",
       "tier": 1,
       "tat": 1,
       "a": "<b>34 mg/dL (1.9 mmol/L).</b>",
       "k": "key",
       "why": "This takes ten seconds and prevents a wrong clot-busting injection.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, CBC, chest X-ray",
       "tier": 1,
       "tat": 30,
       "a": "<b>Creatinine 2.9; K 4.8; WBC 15,000; left lower lobe pneumonia.</b>",
       "k": "key",
       "why": "Kidney failure prolongs the drug, and the infection needs treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What do you give first? He is drowsy with a drip in place.",
     "sec": "manage",
     "teach": "Drowsy: 10% dextrose 150–200 mL IV over 15 minutes (or 20% 75–100 mL; STG 25% 50 mL). Recheck in 10 minutes. Nothing by mouth while drowsy.",
     "options": [
      {
       "t": "10% dextrose 150–200 mL IV, and recheck in 10 minutes",
       "ok": true,
       "why": "It corrects the brain's sugar within minutes.",
       "ref": "Hypoglycaemia chapter, management"
      },
      {
       "t": "Alteplase for the stroke",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He has no stroke, and it could cause a fatal bleed."
      },
      {
       "t": "Sweet tea by mouth",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "A drowsy man can choke on it."
      },
      {
       "t": "CT head first",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "His brain is starving while the scanner warms up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Go home?",
     "q": "He is awake, glucose 128. His son wants to take him home. What do you decide?",
     "sec": "manage",
     "teach": "Sulfonylurea: 10% dextrose infusion 100 mL/h, meals, admit 24–72 hours. It relapses, more so in CKD.",
     "options": [
      {
       "t": "Admit for 24–72 hours with a 10% dextrose infusion at 100 mL/h, meals and hourly glucose at first",
       "ok": true,
       "why": "Glibenclamide keeps releasing insulin, and his kidneys cannot clear it.",
       "ref": "Hypoglycaemia chapter, management"
      },
      {
       "t": "Home with a chocolate bar",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could die in his sleep tonight."
      },
      {
       "t": "Observe for 1 hour, then home",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The next fall may come after many hours."
      },
      {
       "t": "Home; halve the glibenclamide",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Any dose is unsafe with these kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It falls again",
     "q": "Three hours later, glucose is 48 despite the infusion. What next?",
     "sec": "drugs",
     "teach": "Refractory sulfonylurea hypoglycaemia: another dextrose bolus and octreotide 50 µg SC 12-hourly, which stops insulin release. Glucagon triggers more insulin release and is not on the NEML.",
     "options": [
      {
       "t": "Another dextrose bolus and octreotide 50 µg SC, repeated 12-hourly",
       "ok": true,
       "why": "It stops the pancreas from releasing insulin.",
       "ref": "Hypoglycaemia chapter, drugs"
      },
      {
       "t": "Octreotide 500 µg",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Wait for the next routine check",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Glucose 48 is already dangerous."
      },
      {
       "t": "Hydrocortisone daily as the main treatment",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It does not address the drug's effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Discharge",
     "multi": true,
     "q": "He is stable on day 3. What prevents this from happening again? Select all.",
     "sec": "populations",
     "teach": "CKD and age: stop glibenclamide. Prefer a drug that is safe in his kidneys (e.g. linagliptin, STANDARD) or low-dose glipizide. Relax the HbA1c target. Sick-day advice.",
     "options": [
      {
       "t": "Stop glibenclamide for good; choose a kidney-safe drug if one is still needed",
       "ok": true,
       "why": "It builds up in kidney disease.",
       "ref": "Hypoglycaemia chapter, populations"
      },
      {
       "t": "Relax his HbA1c target, and teach him and his family the warning signs and sugar treatment",
       "ok": true,
       "why": "At 70 with CKD, low sugar is more dangerous than a slightly high one.",
       "ref": "Hypoglycaemia chapter; target STANDARD"
      },
      {
       "t": "Restart glibenclamide once he eats",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is how he returns to hospital."
      },
      {
       "t": "Metformin 1 g twice daily",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "His eGFR is too low, which risks lactic acidosis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drinker",
     "scene": "<p>Next: a thin man who drinks daily is unconscious; glucose <b>30</b>. There is no IV line yet. A nurse has glucagon.</p>",
     "q": "What is right?",
     "sec": "manage",
     "teach": "Glucagon fails in alcohol, starvation and liver disease (no glycogen). Get IV or IO access, or NG sugar. Thiamine 100 mg IV before or with glucose.",
     "options": [
      {
       "t": "IV or IO dextrose (or sugar by NG tube) with thiamine 100 mg; do not rely on glucagon",
       "ok": true,
       "why": "His liver has no stored sugar for glucagon to release.",
       "ref": "Hypoglycaemia chapter, management"
      },
      {
       "t": "Glucagon and wait 20 minutes",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It will probably not work, and time is lost."
      },
      {
       "t": "Let him sleep off the drink",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Glucose 30 kills or damages the brain."
      },
      {
       "t": "Dextrose for a week, no thiamine",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This can bring on Wernicke's encephalopathy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Check glucose in every 'stroke' and every 'drunk'.</b></li><li>10% dextrose 150–200 mL IV, recheck at 10 min.</li><li><b>Sulfonylurea: admit 24–72 h</b>, even if fully awake. Octreotide if it relapses.</li><li>No glibenclamide in CKD or old age. Glucagon fails in alcohol and starvation: IV sugar + thiamine.</li></ul>"
  });

  add({
   "id": "dka-k-3-1-insulin-ready-belly-pain",
   "chapter": "dka-adult",
   "chapterTitle": "Diabetic Ketoacidosis (DKA) and HHS — Adults",
   "title": "The insulin must wait",
   "teaser": "A 24-year-old woman with type 1 diabetes has vomited for two days after running out of insulin. She breathes deeply and her belly hurts. Her potassium is 3.1. The insulin pump is ready, and the surgeon has been called for 'an acute abdomen'.",
   "specialty": "Endocrinology / Emergency",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hold the Insulin Pump",
   "diagnosis": "Severe diabetic ketoacidosis with low potassium",
   "patient": "Woman, 24 (50 kg)",
   "setting": "Regional referral hospital",
   "vitals": {
    "Glucose": "486 mg/dL",
    "pH": "7.02",
    "Potassium": "3.1 mmol/L",
    "RR": "34 deep"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Insulin now could drop her potassium and stop her heart."
   },
   "objectives": [
    {
     "t": "Prevent a cardiac arrest",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Run DKA correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Finish and prevent",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its cause."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or route."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving treatment."
    }
   ],
   "intro": "<p>DKA with pH <b>7.02</b> and potassium already <b>3.1</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Insulin, vomiting, fever, cough, urine, period, chest pain, SGLT2 tablets, past DKA, money",
       "a": "<b>No insulin for 3 days, as the BHU was out of stock; vomiting 2 days; no fever or cough; period 2 weeks ago; third DKA this year.</b>",
       "k": "key",
       "min": 1,
       "why": "Missed insulin explains it; three episodes mean that supply or support is failing.",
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
       "t": "Hydration, breathing, breath smell, belly, chest, feet, consciousness",
       "a": "<b>Dry; deep sighing breaths; fruity breath; belly tender but soft, no guarding; chest clear; GCS 14.</b>",
       "k": "key",
       "min": 1,
       "why": "Belly pain is common in DKA and settles with treatment; guarding would need a surgeon.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Gas, ketones, potassium, creatinine, ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.02; HCO₃ 5; ketones 6.8 mmol/L; K 3.1; creatinine 1.4; ECG flat T waves, U waves.</b>",
       "k": "key",
       "why": "Severe acidosis with a low potassium means a dangerous total deficit; the ECG shows it.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, cultures, CBC, lipase",
       "tier": 1,
       "tat": 30,
       "a": "<b>Pregnancy test negative; WBC 18,000; lipase normal.</b>",
       "k": "key",
       "why": "A high white count is common in DKA without infection; pregnancy would change everything.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Insulin?",
     "q": "Insulin is ready and potassium is 3.1. What do you do?",
     "sec": "manage",
     "teach": "K < 3.5: hold insulin; KCl 10 mmol/h with cardiac monitoring until above 3.5. Insulin drives potassium into cells.",
     "options": [
      {
       "t": "Hold insulin; give fluids and KCl 10 mmol/hour on a monitor until potassium is above 3.5",
       "ok": true,
       "why": "Insulin would push it lower and could stop her heart.",
       "ref": "DKA chapter, section B"
      },
      {
       "t": "Start insulin now; acidosis is the danger",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A potassium of 2.5 or less during treatment triples mortality."
      },
      {
       "t": "20 mL of KCl as a quick IV push",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A push of potassium stops the heart."
      },
      {
       "t": "Insulin 10 units IV first, then potassium",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The bolus drops potassium immediately."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then insulin",
     "q": "Potassium is now 3.8. Insulin rate for 50 kg?",
     "sec": "manage",
     "teach": "Fixed rate 0.1 unit/kg/h = 5 units/h (50 units in 50 mL: 5 mL/h). Add KCl 20–30 mmol to each litre while K is 3.5–5. Continue her long-acting insulin.",
     "options": [
      {
       "t": "5 units per hour, with 20–30 mmol KCl in each litre, and her long-acting insulin continued",
       "ok": true,
       "why": "0.1 × 50 = 5, and potassium will keep falling.",
       "ref": "DKA chapter, sections A and B"
      },
      {
       "t": "50 units per hour",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the rate."
      },
      {
       "t": "5 units per hour without potassium",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It would fall under 3.5 within hours."
      },
      {
       "t": "Sliding scale by glucose",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Ketones, not glucose, are the target."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Glucose 230",
     "q": "At 6 hours glucose is 230, but pH is 7.18 and ketones are 3.6. What now?",
     "sec": "manage",
     "teach": "Glucose < 250 with ketones: add 10% dextrose (e.g. 125 mL/h) and reduce insulin to 0.05 unit/kg/h (2.5 units/h). Do not stop insulin.",
     "options": [
      {
       "t": "Add 10% dextrose 125 mL/h and lower insulin to 2.5 units/h",
       "ok": true,
       "why": "Ketones still need insulin, and dextrose keeps glucose safe.",
       "ref": "DKA chapter, section C"
      },
      {
       "t": "Stop insulin, as glucose is good",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Ketoacidosis would return within hours."
      },
      {
       "t": "Bicarbonate for the pH",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Bicarbonate does not help at this pH, and lowers potassium."
      },
      {
       "t": "Leave everything unchanged",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Glucose could fall dangerously low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surgeon",
     "q": "The surgeon asks whether to open her abdomen. What do you say?",
     "sec": "presentation",
     "teach": "Abdominal pain in DKA can mimic an acute abdomen, and it settles as acidosis clears. Guarding, or pain that persists after correction, needs imaging.",
     "options": [
      {
       "t": "Not now: it is soft, and pain should ease with treatment; re-examine every 2–4 hours",
       "ok": true,
       "why": "If it stays after the acidosis clears, or guarding appears, scan her.",
       "ref": "DKA chapter, presentation"
      },
      {
       "t": "Yes, laparotomy now",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Anaesthesia at pH 7.02 could kill her."
      },
      {
       "t": "Ignore the belly completely",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A real abdominal trigger can hide behind DKA."
      },
      {
       "t": "Morphine, and no re-examination",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Pain relief is good, but the belly must be checked again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ending it",
     "multi": true,
     "q": "pH is 7.34, ketones 0.4, and she is eating. How do you finish safely? Select all.",
     "sec": "manage",
     "teach": "Give SC long-acting insulin 1–2 hours before stopping the IV insulin. Resolution: ketones < 0.6, pH ≥ 7.3 or HCO₃ ≥ 18. Prevention: sick-day rules, never stop insulin, supply, mood.",
     "options": [
      {
       "t": "Give subcutaneous basal insulin 1–2 hours before stopping the drip",
       "ok": true,
       "why": "Otherwise there is a gap without insulin.",
       "ref": "DKA chapter; overlap STANDARD"
      },
      {
       "t": "Teach sick-day rules: never stop insulin, check ketones, come early",
       "ok": true,
       "why": "Most repeat DKA is preventable.",
       "ref": "DKA chapter, prevention; details STANDARD"
      },
      {
       "t": "Solve the supply: spare stock, a named contact, ask about mood and money",
       "ok": true,
       "why": "Three DKAs in a year have a social cause.",
       "ref": "STANDARD (not in chapter): recurrent DKA"
      },
      {
       "t": "Stop the drip, and give insulin in the morning",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Hours without insulin bring DKA back."
      },
      {
       "t": "Change her to tablets",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Type 1 diabetes always needs insulin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>K under 3.5: potassium first, insulin after.</b> Never push KCl.</li><li>Insulin 0.1 unit/kg/h; KCl in each litre; 10% dextrose when glucose is under 250.</li><li>Treat ketones, not only glucose.</li><li>Basal insulin 1–2 h before stopping the drip. Ask why it keeps happening.</li></ul>"
  });

  add({
   "id": "anaphylaxis-wasp-betablocker-adrenaline-no-response",
   "chapter": "anaphylaxis-adult",
   "chapterTitle": "Anaphylaxis — Adults",
   "title": "Two adrenalines, and still falling",
   "teaser": "A 55-year-old farmer from Dagana was stung by many wasps. He is wheezy, covered in hives, and his blood pressure is 70/40. He first got hydrocortisone and an antihistamine. Then he was helped to walk to the bed, and collapsed. He takes propranolol for tremor.",
   "specialty": "Emergency",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Glucagon for the Beta-Blocked",
   "diagnosis": "Refractory anaphylaxis to wasp stings, on a beta-blocker",
   "patient": "Man, 55 (65 kg)",
   "setting": "District hospital, Dagana",
   "vitals": {
    "BP": "70/40",
    "Pulse": "76",
    "SpO2": "87%",
    "RR": "34"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Delay in adrenaline and standing up are what kill."
   },
   "objectives": [
    {
     "t": "Adrenaline first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the refractory case",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Discharge safely",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its cause."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or route."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving treatment."
    }
   ],
   "intro": "<p>Many wasp stings, <b>shock</b> and wheeze; given <b>steroid first</b>; on <b>propranolol</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, number of stings, past reactions, drugs, asthma, chest pain, urine",
       "a": "<b>Stung 15 minutes ago, about 30 times; bee sting swelling last year; propranolol 40 mg twice daily; no asthma; no chest pain.</b>",
       "k": "key",
       "min": 1,
       "why": "The beta-blocker explains a pulse of 76 in shock and weak response to adrenaline.",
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
       "t": "Airway, wheeze, skin, stings in the mouth, circulation",
       "a": "<b>Lips swollen, voice normal, no stridor; loud wheeze; hives everywhere; no stings in the mouth; cold hands.</b>",
       "k": "key",
       "min": 1,
       "why": "No stridor means that the airway is open for now; it must be rechecked often.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, glucose",
       "tier": 1,
       "tat": 3,
       "a": "<b>Sinus 76, no ischaemia; glucose 118.</b>",
       "k": "key",
       "why": "Coronary spasm can come with anaphylaxis, and low glucose is a mimic of collapse.",
       "sec": "invest"
      },
      {
       "t": "Later: creatinine, CK, potassium, urine",
       "tier": 1,
       "tat": 40,
       "a": "<b>CK 1,900; creatinine 1.1; urine clear.</b>",
       "k": "key",
       "why": "Many wasp stings can cause muscle and kidney injury over the next days.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What should have been given first, and what do you do now?",
     "sec": "manage",
     "teach": "Adrenaline 0.5 mg IM (0.5 mL of 1 mg/mL) into the outer thigh at once; repeat after 5 minutes. Lie flat, legs raised; never stand or walk.",
     "options": [
      {
       "t": "Adrenaline 0.5 mg IM into the outer thigh now, lay him flat with legs raised",
       "ok": true,
       "why": "It is the only drug that saves life here.",
       "ref": "Anaphylaxis chapter, section A"
      },
      {
       "t": "Another hydrocortisone dose",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Steroids take hours and do not treat shock."
      },
      {
       "t": "Adrenaline 0.5 mg IV of 1 mg/mL",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This route and strength can cause fatal arrhythmia."
      },
      {
       "t": "Sit him up on a chair to breathe",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "With 70/40, sitting up can empty his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still falling",
     "q": "After two IM doses and 1 litre of saline, BP is 74/42. What next?",
     "sec": "manage",
     "teach": "Refractory: low-dose adrenaline infusion (1 mg in 100 mL saline at 0.5–1 mL/kg/h = 33–65 mL/h for 65 kg), more IM doses every 5 min until it runs, more fluid.",
     "options": [
      {
       "t": "Adrenaline infusion: 1 mg in 100 mL saline at 33–65 mL/h with monitoring, IM doses meanwhile, more fluid",
       "ok": true,
       "why": "This is the next step after two failed doses.",
       "ref": "Anaphylaxis chapter, section C"
      },
      {
       "t": "Wait for the second hydrocortisone to work",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Minutes matter, and steroids take hours."
      },
      {
       "t": "Chlorphenamine IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It treats itch, not shock."
      },
      {
       "t": "Morphine for his distress",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It lowers pressure and releases histamine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The beta-blocker",
     "q": "He is on propranolol. What extra drug may work when adrenaline does not?",
     "sec": "manage",
     "teach": "Glucagon 1–2 mg IV every 5 minutes: bypasses the blocked beta receptors. May cause vomiting: protect the airway. (Not on NEML: ask the referral hospital.)",
     "options": [
      {
       "t": "Glucagon 1–2 mg IV every 5 minutes if available",
       "ok": true,
       "why": "It works on the heart without the beta receptor.",
       "ref": "Anaphylaxis chapter, section C"
      },
      {
       "t": "Atropine",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "His pulse is slow from the beta-blocker, not from the vagus."
      },
      {
       "t": "Salbutamol IV as the main drug",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "The same receptors are blocked."
      },
      {
       "t": "Another propranolol dose, as he missed one",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would make the shock irreversible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Improved",
     "q": "He is stable after 1 hour. How long do you watch him?",
     "sec": "manage",
     "teach": "Biphasic reaction about 5%, usually within 12 hours. Severe, needed more than 2 doses, or poor access to care: observe at least 12 hours (RCUK 2021). Many stings: watch CK, creatinine and urine for days.",
     "options": [
      {
       "t": "Admit for at least 12 hours, and check CK, creatinine and urine",
       "ok": true,
       "why": "He needed more than two doses and had 30 stings.",
       "ref": "Anaphylaxis chapter, complications; 12 h STANDARD (RCUK)"
      },
      {
       "t": "Home after 1 hour",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A second reaction could come on the farm road."
      },
      {
       "t": "No need, as he had steroids",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Steroids do not reliably prevent a second reaction."
      },
      {
       "t": "Observe for 5 days in intensive care",
       "ok": false,
       "harm": 10,
       "pit": "drug",
       "why": "He is stable, so this is more than he needs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before he goes",
     "multi": true,
     "q": "What does he need before going home? Select all.",
     "sec": "manage",
     "teach": "Written plan, adrenaline to carry where available (auto-injector or kit, with training; STANDARD), allergy referral, trigger recorded, stop or change the beta-blocker.",
     "options": [
      {
       "t": "Change propranolol to another treatment for tremor",
       "ok": true,
       "why": "It makes any future reaction harder to treat.",
       "ref": "Anaphylaxis chapter, risk factors; change STANDARD"
      },
      {
       "t": "Written plan, training and adrenaline to carry where available",
       "ok": true,
       "why": "The next sting may be hours from help.",
       "ref": "Anaphylaxis chapter, section D; self-injection STANDARD"
      },
      {
       "t": "Record the trigger, and refer for allergy care",
       "ok": true,
       "why": "Venom immunotherapy prevents most future reactions.",
       "ref": "Anaphylaxis chapter, section D; immunotherapy STANDARD"
      },
      {
       "t": "Daily antihistamine instead of a plan",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Antihistamines do not stop anaphylaxis."
      },
      {
       "t": "Tell him never to go outdoors",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "He is a farmer, and he needs a workable plan."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Adrenaline IM first</b>, before steroid or antihistamine. Lie flat; never walk.</li><li>Two doses failed: adrenaline infusion plus fluid.</li><li>On a beta-blocker: <b>glucagon 1–2 mg IV</b>.</li><li>Severe reaction: watch at least 12 h. Many wasp stings: watch kidneys and CK.</li></ul>"
  });

  add({
   "id": "altitude-lunana-ataxia-night-descent-diuretic",
   "chapter": "altitude-adult",
   "chapterTitle": "High-Altitude Illness — AMS, HACE and HAPE",
   "title": "He walks like a drunk at 4,300 metres",
   "teaser": "On the Snowman Trek a 40-year-old man has a headache and vomited yesterday. Tonight he staggers, answers strangely, and is breathless even lying still. His group is at 4,300 m and says he should 'rest until sunrise'. Someone offers furosemide and a sleeping tablet.",
   "specialty": "Emergency / Altitude medicine",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Down, Tonight",
   "diagnosis": "High-altitude cerebral oedema with pulmonary oedema",
   "patient": "Man, 40",
   "setting": "Trekking camp, Lunana",
   "vitals": {
    "SpO2": "58% (friends 86%)",
    "RR": "36",
    "Pulse": "128",
    "GCS": "13"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated, this progresses to coma and death within hours."
   },
   "objectives": [
    {
     "t": "Recognise both illnesses",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act without waiting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan future trips",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its cause."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or route."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving treatment."
    }
   ],
   "intro": "<p><b>Ataxia</b>, confusion and <b>breathless at rest</b>; SpO₂ <b>58%</b> while friends have 86%.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Altitude gain, headache, cough, fever, alcohol, stove in tent, diabetes, drugs, past illness",
       "a": "<b>Climbed 1,100 m in 2 days; dry cough since noon; no fever; no alcohol; cooked outside; no diabetes; same breathlessness at 4,000 m last year.</b>",
       "k": "key",
       "min": 1,
       "why": "A fast climb is the cause; the stove question excludes carbon monoxide; last year was probably HAPE.",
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
       "t": "Heel-to-toe walk, chest, sputum, lips, fever, neck, glucose",
       "a": "<b>Cannot walk heel-to-toe; crackles on the right side; pink frothy sputum; blue lips; no fever; neck soft; glucose 104.</b>",
       "k": "key",
       "min": 1,
       "why": "Failing the heel-to-toe test is HACE; crackles with pink froth is HAPE; glucose excludes a mimic.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "No test needed; compare SpO₂ with companions",
       "tier": 1,
       "tat": 2,
       "a": "<b>58% against 84–88%.</b>",
       "k": "key",
       "why": "A value far below companions at the same altitude is a danger sign.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What does he have?",
     "sec": "presentation",
     "teach": "Ataxia or altered mind at altitude = HACE. Breathless at rest, cough, low SpO₂ = HAPE. They often come together.",
     "options": [
      {
       "t": "Both cerebral and pulmonary oedema of altitude (HACE with HAPE)",
       "ok": true,
       "why": "Ataxia with confusion, plus froth and breathlessness.",
       "ref": "Altitude chapter, presentation"
      },
      {
       "t": "Mild mountain sickness",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Mild sickness does not cause ataxia."
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "He has no fever, and it began after a fast climb."
      },
      {
       "t": "He has been drinking",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He drank nothing, and SpO₂ is 58%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to go down",
     "q": "It is 9 pm. When does he go down?",
     "sec": "manage",
     "teach": "Immediate descent with escort, carried if ataxic. Hyperbaric bag only if descent is impossible. Call for helicopter.",
     "options": [
      {
       "t": "Now, carried, with an escort; call for the helicopter too",
       "ok": true,
       "why": "Every hour at 4,300 m makes both worse.",
       "ref": "Altitude chapter, sections B and C"
      },
      {
       "t": "At sunrise",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He may be in a coma by then."
      },
      {
       "t": "After he has rested for a day",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Rest at altitude is not treatment."
      },
      {
       "t": "Let him walk down by himself",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "He cannot walk straight, and effort worsens the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "multi": true,
     "q": "Which drugs help while he is going down? Select all.",
     "sec": "drugs",
     "teach": "Oxygen to over 90%; dexamethasone 8 mg then 4 mg 6-hourly; nifedipine 20 mg 8-hourly (STG) or 30 mg MR 12-hourly if descent or oxygen is delayed. No diuretics or sedatives.",
     "options": [
      {
       "t": "Oxygen to SpO₂ over 90%",
       "ok": true,
       "why": "It is the fastest treatment for both.",
       "ref": "Altitude chapter, sections B and C"
      },
      {
       "t": "Dexamethasone 8 mg, then 4 mg every 6 hours",
       "ok": true,
       "why": "It reduces brain swelling.",
       "ref": "Altitude chapter, section B"
      },
      {
       "t": "Nifedipine 20 mg 8-hourly while descent and oxygen are delayed",
       "ok": true,
       "why": "It lowers pressure in the lung arteries.",
       "ref": "Altitude chapter, section C"
      },
      {
       "t": "Furosemide 40 mg",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "He is dehydrated, and diuretics are not recommended."
      },
      {
       "t": "A sleeping tablet",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It slows breathing and hides coma."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next morning",
     "q": "At 3,000 m he walks straight and SpO₂ is 88%. He wants to go back up tomorrow. Your answer?",
     "sec": "manage",
     "teach": "No return after HACE or HAPE on this trip. Continue down; dexamethasone until fully recovered; hospital check.",
     "options": [
      {
       "t": "No: go down to a hospital and finish the trek another year",
       "ok": true,
       "why": "It can recur, and worse, on a second ascent.",
       "ref": "Altitude chapter; no re-ascent on this trip STANDARD"
      },
      {
       "t": "Yes, with acetazolamide",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It does not make re-ascent safe after HACE."
      },
      {
       "t": "Yes, after one rest day",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This rule is for mild sickness only."
      },
      {
       "t": "Yes, with daily dexamethasone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It masks the warning signs as he climbs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next year",
     "scene": "<p>He plans another high trek next year. A pregnant companion at 30 weeks wants to come, sleeping above 4,000 m.</p>",
     "q": "What do you advise?",
     "sec": "populations",
     "teach": "Previous HAPE: nifedipine 30 mg MR twice daily from the day before ascent, plus slow ascent (≤ 500 m sleeping altitude a day above 3,000 m; rest day every 3–4 days). Pregnancy: avoid sleeping above 3,000 m, especially late.",
     "options": [
      {
       "t": "Him: slow ascent and nifedipine MR 30 mg twice daily from the day before; her: do not sleep above 3,000 m",
       "ok": true,
       "why": "This is prevention for each risk.",
       "ref": "Altitude chapter, prevention and populations"
      },
      {
       "t": "Him: carry furosemide; her: go, with iron tablets",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Neither protects from altitude illness."
      },
      {
       "t": "Both: fitness training is enough",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Fitness does not prevent altitude illness."
      },
      {
       "t": "Him: acetazolamide 2,500 mg daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the prevention dose."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Staggering or confused at altitude = HACE. Breathless at rest = HAPE. Go down now, even at night.</b></li><li>Oxygen, dexamethasone 8 mg then 4 mg 6-hourly, nifedipine if descent is delayed.</li><li>No furosemide, no sleeping tablets, no re-ascent.</li><li>Previous HAPE: nifedipine and slow ascent. Late pregnancy: sleep below 3,000 m.</li></ul>"
  });

  add({
   "id": "shock-road-tension-pneumo-pelvis-two-causes",
   "chapter": "shock-adult",
   "chapterTitle": "Shock — Adults",
   "title": "More fluid did not help",
   "teaser": "A 35-year-old man was pulled from a car on the Thimphu–Phuentsholing highway. His BP is 74/40. The team has given 2 litres of saline and wants a third. His neck veins are swollen, although he is bleeding. The right side of his chest hardly moves.",
   "specialty": "Emergency / Trauma",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Full Veins, Low Pressure",
   "diagnosis": "Tension pneumothorax with haemorrhagic shock from a pelvic fracture",
   "patient": "Man, 35 (70 kg)",
   "setting": "Emergency department",
   "vitals": {
    "BP": "74/40",
    "Pulse": "142",
    "SpO2": "81%",
    "RR": "40"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He will arrest within minutes from a problem a needle can fix."
   },
   "objectives": [
    {
     "t": "Name the type of shock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Fix the obstruction",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Control the bleeding",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its cause."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or route."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving treatment."
    }
   ],
   "intro": "<p>Trauma, <b>BP 74/40</b>, <b>swollen neck veins</b>, one side of the chest not moving.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, mechanism, blood lost, pain, drugs, beta-blockers, allergy, others in the car",
       "a": "<b>50 minutes ago; side impact at speed; little outside blood; pelvic pain; no drugs or allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "The time matters for tranexamic acid; little outside blood means hidden bleeding.",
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
       "t": "Neck, trachea, chest both sides, heart sounds, belly, pelvis, thighs, spine",
       "a": "<b>Trachea pushed left; right chest hyper-resonant with no breath sounds; heart sounds clear; belly soft; pelvis tender and moves; thighs normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Shifted trachea with silent right side is tension; clear heart sounds argue against tamponade.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "FAST ultrasound, gas with lactate, Hb, group and cross-match",
       "tier": 1,
       "tat": 5,
       "a": "<b>No heart fluid; no free belly fluid; no lung sliding on the right; lactate 7.8; Hb 9.2.</b>",
       "k": "key",
       "why": "No fluid around the heart excludes tamponade; missing lung sliding supports pneumothorax.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Type",
     "q": "Why are his neck veins swollen when he is bleeding?",
     "sec": "presentation",
     "teach": "Low BP with high venous pressure = obstructive (tension pneumothorax, tamponade, massive PE) or cardiogenic. Bleeding alone gives flat veins. Two types can co-exist.",
     "options": [
      {
       "t": "Tension pneumothorax is blocking blood from returning to the heart",
       "ok": true,
       "why": "Trachea, silence and full neck veins are its signature.",
       "ref": "Shock chapter, by type"
      },
      {
       "t": "Too much saline",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Two litres would not fill the veins of a bleeding man."
      },
      {
       "t": "Cardiac tamponade",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "No fluid is seen, and one side of the chest is silent."
      },
      {
       "t": "He is anxious",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "SpO₂ is 81% and BP 74/40."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First action",
     "q": "What is the first action?",
     "sec": "manage",
     "teach": "Tension pneumothorax: immediate decompression (finger or needle, 4th–5th space, anterior to mid-axillary line; STANDARD), then a chest drain. No X-ray first.",
     "options": [
      {
       "t": "Decompress the right chest at once, then a chest drain",
       "ok": true,
       "why": "This restores blood return within seconds.",
       "ref": "Shock chapter, obstructive; site STANDARD"
      },
      {
       "t": "Chest X-ray first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He may arrest in the X-ray room."
      },
      {
       "t": "Third litre of saline",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Fluid cannot pass the blocked veins, and it dilutes clotting."
      },
      {
       "t": "Intubate first",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Positive pressure worsens tension and can stop his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still low",
     "q": "After the drain SpO₂ is 96%, but BP is only 82/50. The pelvis moves. What next?",
     "sec": "manage",
     "teach": "Haemorrhagic: pelvic binder at the greater trochanters; TXA 1 g over 10 min then 1 g over 8 h, within 3 h; blood early; limit crystalloid; SBP 80–90 until bleeding is controlled.",
     "options": [
      {
       "t": "Pelvic binder at the greater trochanters, tranexamic acid 1 g, blood, target SBP 80–90",
       "ok": true,
       "why": "The second cause is pelvic bleeding.",
       "ref": "Shock chapter, haemorrhagic"
      },
      {
       "t": "Rock the pelvis again to be certain",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This breaks up clots and restarts bleeding."
      },
      {
       "t": "Three litres more to reach BP 130",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It dilutes clotting factors and pushes off clots."
      },
      {
       "t": "Noradrenaline to reach BP 120",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "He needs blood and control of bleeding, not constriction."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood",
     "multi": true,
     "q": "What belongs in his transfusion care? Select all.",
     "sec": "manage",
     "teach": "Group O blood early, then balanced red cells : plasma : platelets; keep warm; calcium during massive transfusion (STANDARD); surgery or embolisation.",
     "options": [
      {
       "t": "Red cells, plasma and platelets in balance",
       "ok": true,
       "why": "Red cells alone leave him without clotting factors.",
       "ref": "Shock chapter, haemorrhagic"
      },
      {
       "t": "Warm him and the blood, and give calcium",
       "ok": true,
       "why": "Cold and low calcium stop clotting.",
       "ref": "Shock chapter, first 15 minutes; calcium STANDARD"
      },
      {
       "t": "Call the surgeon and referral centre now for bleeding control",
       "ok": true,
       "why": "No amount of blood replaces stopping the bleeding.",
       "ref": "Shock chapter, haemorrhagic"
      },
      {
       "t": "Tranexamic acid at 6 hours if he still bleeds",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It must be given within 3 hours, and later may harm."
      },
      {
       "t": "Group and match fully before any blood",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "He could die in the 45 minutes, so group O is used."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The passenger",
     "scene": "<p>His passenger has BP <b>84/48</b> but a <b>pulse of 54</b>, warm dry legs, and cannot move or feel his legs.</p>",
     "q": "What do you think, and what do you do?",
     "sec": "manage",
     "teach": "Neurogenic shock: low BP, slow pulse, warm skin. Spinal precautions, fluids, noradrenaline; atropine for symptomatic bradycardia. Always look for bleeding too. No steroids.",
     "options": [
      {
       "t": "Neurogenic shock: protect the spine, fluid, noradrenaline, atropine if slow and symptomatic, and still look for bleeding",
       "ok": true,
       "why": "Slow pulse with warm legs and paralysis.",
       "ref": "Shock chapter, neurogenic"
      },
      {
       "t": "Simple faint",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He cannot move or feel his legs."
      },
      {
       "t": "High-dose methylprednisolone",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Steroids do not help and cause infection."
      },
      {
       "t": "Slow pulse excludes shock",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The pulse is slow because the nerves are cut off."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low BP + full neck veins = obstruction.</b> Decompress before X-ray, before intubation.</li><li>Trauma can have two kinds of shock: fix one, look for the next.</li><li>Pelvis moves: binder, TXA within 3 h, balanced blood, SBP 80–90. Never rock it twice.</li><li>Low BP + slow pulse + warm legs = neurogenic; still look for bleeding.</li></ul>"
  });
})();
