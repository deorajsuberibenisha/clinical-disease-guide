/* Clinical Quest cases, set 449 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: children and pregnancy emergencies.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "dmchild-dka-13y-headache-pulse-falling-insulin",
   "chapter": "dm-child",
   "chapterTitle": "Diabetes — Children & Adolescents",
   "title": "The sugar is falling nicely",
   "teaser": "A 13-year-old girl from Punakha was admitted last night with new diabetes and acid blood. Her sugar has fallen well. Six hours later she has a headache and is irritable. Her pulse has dropped from 128 to 68, and the nurse writes, 'Settling.'",
   "specialty": "Paediatrics / Endocrine",
   "hue": 312,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Settling or Swelling?",
   "diagnosis": "Brain swelling (cerebral oedema) during treatment of DKA",
   "patient": "Girl, 13 (40 kg)",
   "setting": "Paediatric ward",
   "vitals": {
    "Pulse": "68",
    "BP": "148/96",
    "GCS": "13",
    "Glucose": "236 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her brain is swelling and can press on the brainstem."
   },
   "objectives": [
    {
     "t": "Recognise brain swelling",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before scanning",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Run DKA fluids safely",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>Six hours into DKA treatment: <b>headache</b>, <b>slow pulse</b>, <b>high pressure</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache, vomiting, when, fluids given, insulin, bicarbonate, drowsy, vision, wetting",
       "a": "<b>Headache for 40 minutes, vomited once, wet the bed; 3 litres given in 6 hours; insulin bolus given at the start; bicarbonate given.</b>",
       "k": "key",
       "min": 1,
       "why": "Fast fluids, bolus insulin and bicarbonate all raise the risk of brain swelling.",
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
       "t": "GCS, pupils, eye movements, posture, breathing, neck, fundi",
       "a": "<b>GCS 13; pupils equal but slow; sixth-nerve weakness of the right eye; no neck stiffness; breathing deep.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow pulse with high pressure and an eye nerve palsy means raised pressure in the skull.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose now",
       "tier": 1,
       "tat": 1,
       "a": "<b>236 mg/dL.</b>",
       "k": "key",
       "why": "It excludes low sugar as the cause of drowsiness.",
       "sec": "invest"
      },
      {
       "t": "Gas, ketones, sodium, potassium",
       "tier": 1,
       "tat": 8,
       "a": "<b>pH 7.18; ketones 4.1; Na 134; K 3.4.</b>",
       "k": "key",
       "why": "She is still in ketoacidosis, so insulin cannot stop; potassium is falling.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What do a falling pulse and rising pressure mean here?",
     "sec": "manage",
     "teach": "Cerebral oedema: usually 4–12 h into treatment: headache, vomiting, falling heart rate, rising BP, irritability, drowsiness, incontinence.",
     "options": [
      {
       "t": "Brain swelling: act now",
       "ok": true,
       "why": "Slow pulse, high pressure, headache and wetting are its warning signs.",
       "ref": "DM child chapter, cerebral oedema"
      },
      {
       "t": "Recovery: she is settling",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is the trap; recovery does not raise her pressure."
      },
      {
       "t": "Low sugar",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Her glucose is 236 mg/dL, not low."
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A first migraine in this hour is not a safe guess."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do in the next 5 minutes? Select all.",
     "sec": "manage",
     "teach": "Head up 30°, reduce fluid rate by a third, mannitol 0.5–1 g/kg = 20–40 g over 10–15 min, or 3% saline 2.5–5 mL/kg = 100–200 mL. PICU. CT only after treatment.",
     "options": [
      {
       "t": "Mannitol 20–40 g (100–200 mL of 20%) over 10–15 minutes",
       "ok": true,
       "why": "0.5–1 g/kg × 40 kg; it draws water from the brain.",
       "ref": "DM child chapter, cerebral oedema"
      },
      {
       "t": "Raise the head and cut the fluid rate by a third",
       "ok": true,
       "why": "Less water means less swelling.",
       "ref": "DM child chapter, cerebral oedema"
      },
      {
       "t": "Call PICU",
       "ok": true,
       "why": "She may need a ventilator tonight.",
       "ref": "DM child chapter, cerebral oedema"
      },
      {
       "t": "CT scan first, then decide",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Treatment comes before the scan."
      },
      {
       "t": "Another fast litre of saline",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More fluid worsens the swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Insulin",
     "q": "Glucose is 236 but ketones are 4.1. What do you do with insulin?",
     "sec": "manage",
     "teach": "Below 250–300 mg/dL: add 5% then 10% glucose; keep insulin 0.05–0.1 unit/kg/h (2–4 units/h) until acidosis resolves. Potassium 40 mmol/L.",
     "options": [
      {
       "t": "Continue 2 units/hour, add glucose to the fluid, and keep potassium in it",
       "ok": true,
       "why": "Insulin clears ketones; glucose keeps the sugar safe.",
       "ref": "DM child chapter, DKA; 0.05 × 40"
      },
      {
       "t": "Stop insulin, as sugar is good",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Ketones and acid would rise again."
      },
      {
       "t": "Insulin 40 units/hour",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times too much."
      },
      {
       "t": "Bicarbonate for pH 7.18",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It raises the risk of brain swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What went wrong",
     "q": "How should the first 48 hours have run for 40 kg?",
     "sec": "manage",
     "teach": "Bolus 10 mL/kg = 400 mL over 30 min; deficit 5–10% (7% = 2,800 mL) over 48 h + maintenance (1,900 mL/day). Subtract the bolus (BSPED). Rate = (2,800 − 400) ÷ 48 + 1,900 ÷ 24 = 50 + 79 = 129 mL/h. Insulin 1–2 h after fluids; no bolus insulin.",
     "options": [
      {
       "t": "400 mL bolus, then about 130 mL/hour over 48 hours; insulin after 1–2 hours, with no bolus",
       "ok": true,
       "why": "Slow, even fluid protects the brain.",
       "ref": "DM child chapter, DKA"
      },
      {
       "t": "3 litres in the first 6 hours",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is about four times the safe rate."
      },
      {
       "t": "No fluid until insulin has worked",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "She was dry and acid, and fluid comes first."
      },
      {
       "t": "Insulin 10 units IV first",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "No insulin bolus is given in DKA."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home life",
     "q": "She recovers. What must she and her school know?",
     "sec": "presentation",
     "teach": "Never stop insulin when sick; check ketones; sick-day rules; glucagon 1 mg (≥ 25 kg); school plan; every child with vomiting + deep breathing gets a glucose test.",
     "options": [
      {
       "t": "Never stop insulin on sick days, test ketones, teach family and school to use glucagon and sugar",
       "ok": true,
       "why": "Most repeat DKA comes from missed insulin.",
       "ref": "DM child chapter, management and drugs; sick-day advice STANDARD"
      },
      {
       "t": "Stop insulin when she is not eating",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is the usual road to DKA."
      },
      {
       "t": "No school or sport",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "She can do both, with a plan."
      },
      {
       "t": "Herbal cure after 3 months",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Type 1 diabetes needs insulin for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>In DKA treatment, a headache or a slowing pulse is brain swelling until proven otherwise.</b></li><li>Mannitol 0.5–1 g/kg or 3% saline first, then scan. Fluid down by a third.</li><li>No insulin bolus, no bicarbonate, fluid over 48 hours.</li><li>Insulin runs until ketones clear; add glucose.</li></ul>"
  });

  add({
   "id": "dmpreg-gdm-fasting-131-glibenclamide-shoulder",
   "chapter": "dm-pregnancy",
   "chapterTitle": "Diabetes in Pregnancy",
   "title": "Only a little sugar",
   "teaser": "A 33-year-old woman from Paro, 27 weeks pregnant, had a fasting sugar of 131 mg/dL. She was told 'a little sugar is normal', and given glibenclamide and a diet of rice soup. Her baby already measures large. She is afraid of needles.",
   "specialty": "Obstetrics / Endocrine",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Patients, One Sugar",
   "diagnosis": "Gestational diabetes with high fasting glucose, needing insulin at once",
   "patient": "Woman, 33, 27 weeks pregnant (74 kg)",
   "setting": "Antenatal clinic",
   "vitals": {
    "Fasting": "131 mg/dL",
    "2-hour": "214 mg/dL",
    "BP": "126/80",
    "Baby": "large"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A large baby can get stuck at birth and have a dangerously low sugar after it."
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
     "t": "Start the right drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan birth and after",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>Fasting <b>131</b> with a <b>large baby</b>, on glibenclamide.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Past diabetes, past big babies, first-visit test, symptoms, meals, fear of needles, vision",
       "a": "<b>First sugar test at 27 weeks; last baby 4.3 kg; mother has diabetes; rice at each meal; needle fear; no eye trouble.</b>",
       "k": "key",
       "min": 1,
       "why": "A past big baby and family history mean that she should have been tested at booking.",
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
       "t": "BP, urine protein, womb height, fetal heart, fundi, feet",
       "a": "<b>BP 126/80; no protein; womb 30 cm at 27 weeks; fetal heart 142; fundi normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A big womb fits the high sugar; blood pressure is the baseline for pre-eclampsia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 40,
       "a": "<b>6.7%.</b>",
       "k": "key",
       "why": "6.5% or above with fasting 126 or more suggests that diabetes existed before pregnancy.",
       "sec": "invest"
      },
      {
       "t": "Growth scan",
       "tier": 1,
       "tat": 40,
       "a": "<b>Abdomen over the 95th centile; fluid slightly high; no malformation seen.</b>",
       "k": "key",
       "why": "The abdomen grows first when the mother's sugar is high.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What do the numbers mean?",
     "sec": "presentation",
     "teach": "Fasting ≥ 126 = overt-diabetes range. NICE: start insulin immediately if fasting ≥ 7.0 mmol/L (126) or the baby is already large. Diet trial of 1–2 weeks only below this.",
     "options": [
      {
       "t": "Diabetes that needs insulin now, together with diet",
       "ok": true,
       "why": "Fasting 131 and a large baby both call for insulin at once.",
       "ref": "DM pregnancy chapter, manage A"
      },
      {
       "t": "Normal pregnancy sugar",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Pregnancy lowers fasting sugar; 131 is high."
      },
      {
       "t": "Diet for 8 weeks first",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "The baby would keep growing too fast."
      },
      {
       "t": "Test again after birth",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The harm to the baby happens now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "What do you do with the glibenclamide, and what do you start (74 kg)?",
     "sec": "manage",
     "teach": "Stop glibenclamide (baby low sugar, big baby). NPH bedtime 0.1–0.2 unit/kg = 7–15 units (or 4–6) for fasting; soluble 2–4 units before meals. Metformin alternative or add-on.",
     "options": [
      {
       "t": "Stop it; NPH insulin about 8 units at bedtime and soluble insulin 2–4 units before meals, adjusted every 2–3 days",
       "ok": true,
       "why": "Insulin does not reach the baby.",
       "ref": "DM pregnancy chapter, manage A"
      },
      {
       "t": "Double the glibenclamide",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It causes low sugar and large size in newborns."
      },
      {
       "t": "NPH insulin 80 units at bedtime",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the starting dose."
      },
      {
       "t": "Glipizide instead",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is the same drug family."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Food",
     "multi": true,
     "q": "What do you teach her? Select all.",
     "sec": "manage",
     "teach": "Three moderate meals + 2–3 snacks; less white rice; more vegetables, pulses, protein; walk 15–30 min after meals; test fasting and after meals; no fasting. Low sugar: 15 g of sugar.",
     "options": [
      {
       "t": "Smaller rice portions, more vegetables and pulses, snacks, and a walk after meals",
       "ok": true,
       "why": "These lower the sugar after food.",
       "ref": "DM pregnancy chapter, manage A"
      },
      {
       "t": "Test fasting and after meals, and learn what low sugar feels like",
       "ok": true,
       "why": "The dose is adjusted by these numbers.",
       "ref": "DM pregnancy chapter, tests; low-sugar advice STANDARD"
      },
      {
       "t": "Eat only one meal a day",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Fasting makes ketones, which can harm the baby."
      },
      {
       "t": "Rice soup all day",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It is quickly absorbed sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Birth",
     "q": "At 38 weeks the baby is estimated at 4.6 kg. What is the plan?",
     "sec": "complications",
     "teach": "On insulin: birth by about 38–39 weeks. Estimated ≥ 4.5 kg with diabetes: discuss caesarean (shoulder dystocia; STANDARD). Insulin-glucose control in labour; baby glucose at 1–2 h and feeding.",
     "options": [
      {
       "t": "Discuss a planned caesarean, control sugar in labour, and check the baby's sugar soon after birth",
       "ok": true,
       "why": "With diabetes, 4.5 kg or more raises the risk of stuck shoulders.",
       "ref": "DM pregnancy chapter, complications; weight limit STANDARD"
      },
      {
       "t": "Home birth",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A stuck shoulder at home can kill."
      },
      {
       "t": "Wait until 42 weeks",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Stillbirth risk rises after term."
      },
      {
       "t": "Forceps for sure",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Forceps with a big baby raises the risk of shoulder dystocia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "The baby is 4.5 kg, and jittery with a glucose of 34 mg/dL at 1 hour. What now, and what for the mother?",
     "sec": "complications",
     "teach": "Baby: feed at once; symptomatic low → IV 10% dextrose 2 mL/kg = 9 mL then drip. Mother: stop insulin after birth (GDM), check; OGTT at 4–12 weeks, then yearly. If overt type 2: continue care.",
     "options": [
      {
       "t": "Baby: 9 mL of 10% dextrose IV and early feeds; mother: stop or cut insulin now, glucose test at 4–12 weeks, then yearly",
       "ok": true,
       "why": "The baby makes too much insulin once the mother's sugar stops.",
       "ref": "DM pregnancy chapter, complications; newborn dose STANDARD"
      },
      {
       "t": "Baby: watch, as he is big and strong",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Jittery with 34 can lead to seizures."
      },
      {
       "t": "Mother: continue the same insulin",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Needs fall sharply after birth, so she could become unconscious."
      },
      {
       "t": "No follow-up, as it is over",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Half of these women develop type 2 diabetes later."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fasting 126 or more, or a large baby: insulin now</b>, not a diet trial.</li><li>No glibenclamide in pregnancy.</li><li>Test every pregnant woman; past big baby = test at booking.</li><li>After birth: baby's sugar, mother's insulin down, yearly test.</li></ul>"
  });

  add({
   "id": "anaphylaxischild-3y-walnut-antihistamine-stood-up",
   "chapter": "anaphylaxis-child",
   "chapterTitle": "Anaphylaxis — Children",
   "title": "Stood up to go home",
   "teaser": "A 3-year-old girl from Chukha ate walnut cake. She has hives, a hoarse voice and wheeze. She was given chlorphenamine and prednisolone, and the rash is fading. She has gone quiet, and her mother lifts her up to walk to the toilet.",
   "specialty": "Paediatrics / Emergency",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Quiet Is Not Calm",
   "diagnosis": "Anaphylaxis in a child, treated with the wrong drug first",
   "patient": "Girl, 3 (14 kg)",
   "setting": "BHU then hospital",
   "vitals": {
    "SpO2": "90%",
    "Pulse": "168",
    "BP": "62/34",
    "Refill": "4 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart will empty if she stands."
   },
   "objectives": [
    {
     "t": "Give adrenaline now",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat what does not improve",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make her safe at home",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>Walnut, <b>hoarse voice</b>, wheeze, and now <b>quiet</b> and pale. No adrenaline yet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Food, minutes, vomiting, asthma, past reactions, drugs given and when, swallowing",
       "a": "<b>Cake 20 minutes ago; vomited twice; mild asthma; past lip swelling with walnut; no adrenaline.</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma and nuts are the deadly pair; the earlier swelling was a warning.",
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
       "t": "Voice, neck, chest, refill, skin, alertness; position",
       "a": "<b>Hoarse, drooling, wheeze both sides; hands cold; drowsy; few hives left.</b>",
       "k": "key",
       "min": 1,
       "why": "Hoarse voice and drooling mean throat swelling; a fading rash does not mean that she is better.",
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
       "tat": 1,
       "a": "<b>92 mg/dL.</b>",
       "k": "key",
       "why": "A quiet child gets a glucose test, but adrenaline comes first.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First drug",
     "q": "What is the first drug, and how much?",
     "sec": "manage",
     "teach": "Adrenaline 1 mg/mL IM outer mid-thigh: 0.01 mg/kg = 0.14 mg = 0.14 mL (or 0.15 mg by age: 0.15 mL). Repeat every 5 min. Lie flat.",
     "options": [
      {
       "t": "Adrenaline 1 mg/mL, 0.15 mL IM into the outer thigh now",
       "ok": true,
       "why": "0.01 mg/kg × 14 kg ≈ 0.15 mg.",
       "ref": "Anaphylaxis child chapter, management A"
      },
      {
       "t": "Adrenaline 1.5 mL IM",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "More chlorphenamine",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It does not open the throat or raise the pressure."
      },
      {
       "t": "Adrenaline 0.15 mg fast into a vein",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "IV bolus can cause a fatal heart rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "q": "Her mother is lifting her to walk. What do you say?",
     "sec": "manage",
     "teach": "Lie flat, legs raised; a breathless child may sit; never stand or walk: sudden death from an empty heart.",
     "options": [
      {
       "t": "Lay her flat with legs raised; do not let her stand or walk",
       "ok": true,
       "why": "Standing can stop the heart in anaphylaxis.",
       "ref": "Anaphylaxis child chapter, management A"
      },
      {
       "t": "Let her walk, to see if she is better",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Children have died on standing up."
      },
      {
       "t": "Sit her in the car and drive home",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Treatment has not started."
      },
      {
       "t": "Upside down to help the throat",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This makes breathing harder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "5 minutes",
     "multi": true,
     "q": "Five minutes later BP is 66/38 with wheeze and stridor. What do you give? Select all.",
     "sec": "manage",
     "teach": "Second IM adrenaline; oxygen; crystalloid 10 mL/kg = 140 mL; salbutamol 2.5 mg neb; nebulised adrenaline 0.5 mL/kg = 5 mL max (7 → 5 mL) for stridor; airway help.",
     "options": [
      {
       "t": "Repeat adrenaline 0.15 mL IM",
       "ok": true,
       "why": "It is repeated every 5 minutes if not better.",
       "ref": "Anaphylaxis child chapter, management A"
      },
      {
       "t": "Oxygen and 140 mL of fluid fast",
       "ok": true,
       "why": "This is 10 mL/kg × 14 kg.",
       "ref": "Anaphylaxis child chapter, management B"
      },
      {
       "t": "Nebulised adrenaline 5 mL for stridor and salbutamol 2.5 mg for wheeze, after the IM dose",
       "ok": true,
       "why": "0.5 mL/kg is 7 mL, so the maximum of 5 mL is used.",
       "ref": "Anaphylaxis child chapter, management B"
      },
      {
       "t": "Wait for prednisolone to work",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Steroids take hours and do not treat this."
      },
      {
       "t": "Look down her throat with a wooden stick",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Touching the throat can close the airway."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Refractory",
     "q": "After two IM doses and a bolus she is still in shock. What next?",
     "sec": "manage",
     "teach": "Adrenaline infusion 1 mg in 100 mL saline at 0.5–1 mL/kg/h = 7–14 mL/h; more IM until running; PICU.",
     "options": [
      {
       "t": "Adrenaline 1 mg in 100 mL saline at 7–14 mL/hour, IM doses until it runs, PICU",
       "ok": true,
       "why": "This is 0.5–1 mL/kg/h × 14 kg.",
       "ref": "Anaphylaxis child chapter, management C"
      },
      {
       "t": "70–140 mL/hour of the same mixture",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the rate."
      },
      {
       "t": "Hydrocortisone and wait",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A steroid does not treat this shock."
      },
      {
       "t": "Stop, as two doses are the limit",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "There is no such limit in anaphylaxis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "She is well after 10 hours. What does she go home with?",
     "sec": "manage",
     "teach": "Observe 6–12 h; strict walnut avoidance; allergy referral; written plan for home and school; adrenaline if supplied, with practice; treat asthma well.",
     "options": [
      {
       "t": "Written action plan, no walnut, school told, adrenaline with training where available, better asthma control, allergy referral",
       "ok": true,
       "why": "The next bite may be worse.",
       "ref": "Anaphylaxis child chapter, management D"
      },
      {
       "t": "Tell her to eat a little walnut each day at home",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This can kill without specialist care."
      },
      {
       "t": "Antihistamine every day and eat normally",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does not prevent anaphylaxis."
      },
      {
       "t": "Nothing, as it will not happen again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She had a warning reaction before."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Two systems or a hoarse voice after food = adrenaline 0.01 mg/kg IM into the thigh, first.</b></li><li>Rash fading, child quiet: worse, not better.</li><li>Flat. No standing. Repeat every 5 minutes.</li><li>Written plan for home and school. Watch 6–12 hours.</li></ul>"
  });

  add({
   "id": "shockchild-sam-20ml-bolus-vs-liver-edge",
   "chapter": "shock-child",
   "chapterTitle": "Shock — Children",
   "title": "Two children, two fluids",
   "teaser": "Two children arrive in Trashiyangtse together, cold and drowsy. The boy, 4, is thin with swollen feet and diarrhoea. The girl, 5, is well fed with fever and purple spots. The intern has the same large saline bag for both.",
   "specialty": "Paediatrics / Emergency",
   "hue": 178,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Same Shock, Different Bag",
   "diagnosis": "Shock with severe malnutrition, and septic shock (two children)",
   "patient": "Boy, 4 (10 kg); girl, 5 (18 kg)",
   "setting": "District hospital",
   "vitals": {
    "Boy": "refill 5 s",
    "Girl": "refill 5 s, BP 68/30",
    "Glucose": "boy 38 mg/dL",
    "Temp": "girl 39.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One can drown in fluid, and the other can die without it."
   },
   "objectives": [
    {
     "t": "Recognise each shock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give each the right fluid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reassess after each step",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>Two shocked children: one has <b>swollen feet and wasted arms</b>, the other has <b>purple spots</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Boy: diarrhoea, food, weight, urine. Girl: fever, rash start, vaccines, contacts",
       "a": "<b>Boy: 9 days of watery stools, one meal of rice a day; girl: fever since morning, spots in the last 3 hours, neck pain.</b>",
       "k": "key",
       "min": 1,
       "why": "Malnutrition changes the fluid; spots that spread in hours mean meningococcal sepsis.",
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
       "t": "Hands, refill, pulse, arm circumference, feet, liver edge, lungs, rash with a glass",
       "a": "<b>Boy: arm 10.8 cm, both feet swollen, liver 1 cm; girl: weak fast pulse, purple spots that do not fade, liver not felt, chest clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen feet with a thin arm means severe malnutrition; liver and lungs are the baseline before fluid.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose for both",
       "tier": 1,
       "tat": 1,
       "a": "<b>Boy 38 mg/dL; girl 71 mg/dL.</b>",
       "k": "key",
       "why": "Every child in shock gets a glucose test at once.",
       "sec": "invest"
      },
      {
       "t": "Hb, group, blood culture, gas, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>Boy: Hb 7.4, K 2.6; girl: lactate 7.2, platelets 52,000.</b>",
       "k": "key",
       "why": "Cultures never delay antibiotics; low potassium is typical in malnutrition.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The boy",
     "q": "What fluid for the malnourished boy (10 kg)?",
     "sec": "manage",
     "teach": "SAM: RL with 5% glucose (or half-strength saline with 5% glucose) 15 mL/kg = 150 mL over 1 hour; check every 10 min; stop if pulse +15 or breaths +5. Glucose 38: 5 mL/kg = 50 mL of 10% dextrose first.",
     "options": [
      {
       "t": "10% dextrose 50 mL, then Ringer's lactate with 5% glucose 150 mL over 1 hour, checked every 10 minutes",
       "ok": true,
       "why": "5 mL/kg then 15 mL/kg × 10 kg; his weak heart cannot take a fast bolus.",
       "ref": "Shock child chapter, SAM fluids"
      },
      {
       "t": "Saline 200 mL in 5 minutes",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A fast bolus can put him into heart failure."
      },
      {
       "t": "No fluid at all",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He has 9 days of diarrhoea, and is in shock."
      },
      {
       "t": "Plain 5% dextrose 200 mL fast",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It lowers sodium and swells the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The girl",
     "q": "What do you give the girl (18 kg) in the first 15 minutes?",
     "sec": "manage",
     "teach": "Hypotensive septic shock: 10–20 mL/kg over 5–10 min = 180–360 mL; ceftriaxone 80–100 mg/kg = 1.44–1.8 g IV/IO within the hour; reassess liver, chest.",
     "options": [
      {
       "t": "Fluid 180–360 mL over 5–10 minutes and ceftriaxone 1.8 g IV or into the bone",
       "ok": true,
       "why": "20 and 100 mg/kg × 18 kg; meningococcus kills within hours.",
       "ref": "Shock child chapter, manage"
      },
      {
       "t": "Lumbar puncture first, then antibiotics",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A shocked child must not wait or be bent for this."
      },
      {
       "t": "The same slow fluid as the boy",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Her heart is strong, and she needs it fast."
      },
      {
       "t": "Ceftriaxone 180 mg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times too small."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Vein",
     "q": "You cannot find a vein in the girl after 60 seconds. What next?",
     "sec": "manage",
     "teach": "Intraosseous, upper tibia, within about 1–2 min or after 2 failed tries. All drugs and fluids can go through it.",
     "options": [
      {
       "t": "Needle into the bone of the upper shin now",
       "ok": true,
       "why": "It works in under a minute and takes every drug.",
       "ref": "Shock child chapter, manage"
      },
      {
       "t": "Keep trying the hands for 15 minutes",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Minutes decide whether she lives."
      },
      {
       "t": "Give it all under the skin",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It does not reach the blood in shock."
      },
      {
       "t": "Wait for the anaesthetist from Mongar",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She will not live that long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warning",
     "multi": true,
     "q": "After 40 mL/kg her liver is 3 cm below the ribs, breaths 56, with crackles, and BP 74/34. What do you do? Select all.",
     "sec": "manage",
     "teach": "Overload with ongoing shock: stop fluid; adrenaline 0.05–0.3 µg/kg/min (dose STANDARD); oxygen/CPAP; PICU. Signs: liver enlarging, crackles, rising breathing rate.",
     "options": [
      {
       "t": "Stop more boluses",
       "ok": true,
       "why": "Liver edge and crackles show that her heart is full.",
       "ref": "Shock child chapter, fluids"
      },
      {
       "t": "Start adrenaline infusion through the bone needle or vein, with oxygen, and arrange PICU",
       "ok": true,
       "why": "Her heart and vessels need a drug, not water.",
       "ref": "Shock child chapter, manage; dose STANDARD"
      },
      {
       "t": "Another 40 mL/kg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More fluid would fill her lungs."
      },
      {
       "t": "Furosemide and nothing else",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Her pressure would fall further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The boy, later",
     "q": "30 minutes into his fluid the boy's pulse has risen by 20 and his breathing by 8. What do you do?",
     "sec": "manage",
     "teach": "Stop: pulse +15 or breaths +5 is overload. No improvement: treat as septic shock: antibiotics, blood 10 mL/kg over 3 h if Hb < 5 or fails (STANDARD), gentle support.",
     "options": [
      {
       "t": "Stop the fluid, treat for sepsis with antibiotics, keep him warm, and check again in 10 minutes",
       "ok": true,
       "why": "These two numbers are the stop signs.",
       "ref": "Shock child chapter, SAM fluids"
      },
      {
       "t": "Speed it up, as he is worse",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The fluid is what makes him worse."
      },
      {
       "t": "Same rate until the bag ends",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The rule is to stop at once."
      },
      {
       "t": "Give a full-strength feed by tube now",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Feeding begins slowly, once he is out of shock."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>In every shocked child check glucose, arm, feet, liver and lungs before fluid.</b></li><li>Malnourished: 15 mL/kg over 1 hour with glucose. Others: 10–20 mL/kg in 5–10 minutes.</li><li>No vein in a minute: needle into the shin bone.</li><li>Stop signs: liver, crackles, faster breathing.</li></ul>"
  });

  add({
   "id": "asphyxia-newborn-no-chest-rise-meconium-suction",
   "chapter": "asphyxia-child",
   "chapterTitle": "Newborn Resuscitation & Birth Asphyxia",
   "title": "The chest is not moving",
   "teaser": "A term baby is born limp and blue through green fluid in Lhuentse. The nurse suctions his mouth again and again. Bag-mask breaths have been given for a minute, but the chest does not move. Heart rate is 50, and someone calls for chest compressions.",
   "specialty": "Neonatology",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Air First",
   "diagnosis": "Birth asphyxia with ineffective ventilation",
   "patient": "Newborn boy, term (3.0 kg)",
   "setting": "District hospital labour room",
   "vitals": {
    "Heart": "50",
    "Breathing": "none",
    "Tone": "limp",
    "Fluid": "green"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each minute without air injures more of his brain."
   },
   "objectives": [
    {
     "t": "Make the chest rise",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Go up the ladder in order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the brain after",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>Limp newborn, heart rate <b>50</b>, and a <b>chest that does not rise</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks, fetal heart, cord, opioids to the mother, waters, twins, fever",
       "a": "<b>40 weeks; slow heart for 20 minutes before birth; cord once round the neck; pethidine 1 hour ago; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "A long slow heart before birth explains the state; pethidine can slow breathing, but air comes first.",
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
       "t": "Mask seal, head position, mouth, chest rise, heart rate at the cord base for 6 seconds",
       "a": "<b>Mask covers the eyes and leaks; head bent forward; thick secretion in the mouth; no chest rise; 5 beats in 6 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "5 × 10 = 50 per minute; three fixable reasons stop the air.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pulse oximeter on the right hand, if ready",
       "tier": 1,
       "tat": 1,
       "a": "<b>58% at 2 minutes, reading poorly.</b>",
       "k": "key",
       "why": "The right hand shows the blood that reaches the brain; it must not delay breaths.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suction?",
     "q": "The fluid is green. Should the nurse suction the windpipe first?",
     "sec": "manage",
     "teach": "No routine suction for meconium (AHA 2025). Suction mouth then nose only if secretions block. Ventilate by 60 seconds.",
     "options": [
      {
       "t": "No: stop the repeated suction, clear the visible blockage once, and give breaths",
       "ok": true,
       "why": "Suction delays air and slows the heart.",
       "ref": "Asphyxia chapter, initial steps and populations"
      },
      {
       "t": "Yes: intubate and suction every green baby",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is no longer advised."
      },
      {
       "t": "Suction for 3 minutes until clear",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He needs air within one minute."
      },
      {
       "t": "Hold him upside down and slap him",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This injures him and gives no air."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "MR SOPA",
     "multi": true,
     "q": "The chest is not rising. What do you correct? Select all.",
     "sec": "ddx",
     "teach": "MR SOPA: Mask (chin–mouth–nose, not eyes), Reposition (sniffing), Suction, Open mouth, Pressure up (max 40 cmH₂O term), Alternative airway (laryngeal mask or tube).",
     "options": [
      {
       "t": "Refit the mask over chin, mouth and nose; head in the sniffing position",
       "ok": true,
       "why": "A leak and bent neck are the commonest causes.",
       "ref": "Asphyxia chapter, differential (MR SOPA)"
      },
      {
       "t": "Clear the mouth once, open it, and press a little harder",
       "ok": true,
       "why": "Step by step until the chest rises.",
       "ref": "Asphyxia chapter, differential (MR SOPA)"
      },
      {
       "t": "If still no rise, laryngeal mask or tube",
       "ok": true,
       "why": "The alternative airway is the last step.",
       "ref": "Asphyxia chapter, differential (MR SOPA)"
      },
      {
       "t": "Start chest compressions now",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Compressions cannot help before air reaches the lungs."
      },
      {
       "t": "Give adrenaline now",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Drugs come only after good breaths and compressions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still 50",
     "q": "The chest now rises well. After 30 seconds of good breaths heart rate is still 50. What next?",
     "sec": "manage",
     "teach": "HR < 60 after 30 s effective ventilation: compressions, 3:1 (90 + 30 a minute), lower third of sternum, one-third depth, two thumbs, oxygen 100%; recheck after 60 s.",
     "options": [
      {
       "t": "Compressions with 3 to 1 breath, two thumbs, 100% oxygen; recheck at 60 seconds",
       "ok": true,
       "why": "Below 60 after effective breaths is the trigger.",
       "ref": "Asphyxia chapter, compressions"
      },
      {
       "t": "Compressions 30 to 2, as in adults",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Newborns need many more breaths."
      },
      {
       "t": "Wait 5 more minutes",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "His heart is failing now."
      },
      {
       "t": "Naloxone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It does not treat a slow heart, and breaths come first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Adrenaline",
     "q": "After 60 seconds heart rate is 40. Umbilical vein access is ready. How much adrenaline (3 kg)?",
     "sec": "drugs",
     "teach": "1:10,000 (0.1 mg/mL): 0.1–0.3 mL/kg = 0.3–0.9 mL IV, flush 3 mL, every 3–5 min. Make: 1 mL of 1 mg/mL + 9 mL saline. Think of low volume: saline 10 mL/kg = 30 mL.",
     "options": [
      {
       "t": "0.3–0.9 mL of 1:10,000 through the umbilical vein, then a 3 mL flush",
       "ok": true,
       "why": "This is 0.1–0.3 mL/kg × 3 kg.",
       "ref": "Asphyxia chapter, drugs"
      },
      {
       "t": "0.9 mL of 1:1,000 (1 mg/mL)",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "9 mL of 1:10,000",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the volume."
      },
      {
       "t": "0.3 mL IM into the thigh",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is not absorbed in time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "His heart recovers at 9 minutes. At 1 hour he is floppy, with twitching. What care now?",
     "sec": "invest",
     "teach": "Glucose at 30 min then 2–4 hourly (treat < 45 mg/dL); avoid fever (36.5–37.5 °C); phenobarbital 20 mg/kg = 60 mg for seizures; careful fluids; refer for cooling within 6 h where available (STANDARD). Speak honestly with parents.",
     "options": [
      {
       "t": "Glucose now, prevent fever, phenobarbital 60 mg for seizures, and discuss transfer within 6 hours",
       "ok": true,
       "why": "Low sugar, heat and fits injure the brain a second time.",
       "ref": "Asphyxia chapter, tests; seizure dose and cooling STANDARD"
      },
      {
       "t": "Warm him to 39 °C",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Fever doubles the brain injury."
      },
      {
       "t": "Leave twitching, as newborns do this",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "These are likely seizures."
      },
      {
       "t": "Large fluids to wash the kidneys",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "His kidneys are injured, and he would swell."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Newborn not breathing: air within 60 seconds, green fluid or not.</b></li><li>No chest rise = MR SOPA before anything else.</li><li>Below 60 after 30 s of <b>good</b> breaths: 3 to 1. Then adrenaline 1:10,000.</li><li>After: sugar, temperature, seizures, honest talk.</li></ul>"
  });
})();
