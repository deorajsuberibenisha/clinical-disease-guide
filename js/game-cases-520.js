/* Clinical Quest cases, set 520 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: side effects of a good intention.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-oxygen-made-her-sleep-52f",
   "chapter": "obesity-hypoventilation-syndrome",
   "chapterTitle": "Obesity hypoventilation syndrome (OHS)",
   "title": "The oxygen made her sleep",
   "teaser": "A 52-year-old shopkeeper comes in blue and tired. With ten litres of oxygen she turns pink at once, and everyone is glad. Half an hour later nobody can wake her.",
   "specialty": "Emergency / Chest medicine",
   "hue": 208,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pink, but Asleep",
   "diagnosis": "Obesity hypoventilation with acute carbon dioxide retention",
   "patient": "Woman, 52 years, 128 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "99% on 10 L",
    "RR": "12",
    "BP": "158/94",
    "Pulse": "104"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The monitor shows 99% and looks perfect. The poison is a gas that it does not measure."
   },
   "objectives": [
    {
     "t": "Find the gas which the monitor does not show",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right amount of oxygen, and help her breathe",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Correct the wrong label for good",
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
   "intro": "<p>For a year she has <b>fallen asleep at the till, with headaches every morning</b>. She has <b>never smoked</b>. Her file says 'COPD'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From her husband: snoring, pauses at night, headaches in the morning, naps, ankles; smoke from cigarettes or the stove; sleeping or pain tablets; cold or cough lately; neck swelling, tired; earlier blood gas",
       "a": "<b>Loud snoring with long pauses for years, sleeps in a chair; never smoked, cooks with gas; a cold for four days; since yesterday a relative's 'sleeping tablet'.</b>",
       "k": "key",
       "min": 1,
       "why": "Cold and sleeping tablet were the last push.",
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
       "t": "Awake?, hands (flap), breathing depth, chest sounds; height, weight; ankles, neck veins; pupils; muscle strength, neck",
       "a": "<b>Opens her eyes only when shaken; hands flap; quiet, shallow chest without wheeze; 1.58 m: BMI 51; legs swollen to the knee; pupils normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Flapping hands and sleep: carbon dioxide.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Arterial blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.27; CO₂ 78 mmHg; HCO₃ 35 mmol/L.</b>",
       "k": "key",
       "why": "The sour pH is new. The high bicarbonate is old: she has been holding carbon dioxide for months.",
       "sec": "invest"
      },
      {
       "t": "Blood count, TSH, ECG",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 17.2; TSH normal; right heart strain.</b>",
       "k": "key",
       "why": "Thick blood and a strained right heart: lack of oxygen every night.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Large heart, no pneumonia, no collapse.</b>",
       "k": "key",
       "why": "Nothing here that explains so high a CO₂.",
       "sec": "invest"
      },
      {
       "t": "Spirometry, once she is well",
       "tier": 2,
       "tat": 15,
       "a": "<b>FEV₁/FVC 0.82: no narrowing.</b>",
       "k": "key",
       "why": "So it was never COPD at all.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "99 percent",
     "q": "SpO₂ is 99%, and she cannot be woken. What has happened?",
     "sec": "scenarios",
     "teach": "Oxygen fills the blood but does not wash out CO₂. Too much O₂ in a CO₂ keeper: CO₂ rises further → sleep. Always: sleepy + oxygen = blood GAS.",
     "options": [
      {
       "t": "Carbon dioxide has risen in her blood and puts her to sleep. She needs a blood gas now",
       "ok": true,
       "why": "The finger clip sees only oxygen.",
       "ref": "Obesity hypoventilation chapter, glance and scenarios"
      },
      {
       "t": "She is resting at last, the oxygen has worked",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "One more hour of this rest, and she stops breathing."
      },
      {
       "t": "A stroke, first a CT",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "The gas takes five minutes, and explains it."
      },
      {
       "t": "Not enough oxygen: give 15 litres",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would put her still deeper to sleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "pH 7.27, CO₂ 78. What do you do in the next minutes?",
     "sec": "manage",
     "teach": "Turn oxygen DOWN (not off!) to 88–92%. NIV with mask: two pressures, e.g. 20/8 cmH₂O, raise step by step; sit up. Repeat gas after 1 h. Not better/deeper asleep = breathing tube.",
     "options": [
      {
       "t": "Turn oxygen down to 88–92%, sit her up, and start mask ventilation with two pressures. New gas after one hour",
       "ok": true,
       "why": "The machine does the work her chest cannot do.",
       "ref": "Obesity hypoventilation chapter, glance, manage and scenarios; start pressures STANDARD"
      },
      {
       "t": "Take the oxygen off entirely",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then lack of oxygen would stop her heart."
      },
      {
       "t": "Lorazepam so that she tolerates the mask",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would switch off her last breath."
      },
      {
       "t": "Sodium bicarbonate for the pH",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It turns into even more carbon dioxide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which number",
     "q": "Which old, cheap blood value could have given it away a year ago?",
     "sec": "glance",
     "teach": "BICARBONATE. BMI 30+ and sleepy: under 27 = hypoventilation unlikely. 27+ = arterial gas AWAKE. Diagnosis: BMI ≥ 30 + CO₂ over 45 + nothing else. About 90% have sleep apnoea too.",
     "options": [
      {
       "t": "Bicarbonate: below 27 it is unlikely, from 27 on she needs an arterial gas",
       "ok": true,
       "why": "The kidney has written a diary of the nights.",
       "ref": "Obesity hypoventilation chapter, glance and invest"
      },
      {
       "t": "Cholesterol",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It says nothing about breathing."
      },
      {
       "t": "Uric acid",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It says nothing about breathing."
      },
      {
       "t": "None: one always needs a sleep laboratory",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A simple tube of blood points the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The label",
     "q": "Her file says COPD, with a spray three times a day. What do you do with it?",
     "sec": "pearls",
     "teach": "No smoke, ratio 0.82 = no COPD. Take the label AND the sprays away. Write: 'CO₂ keeper: oxygen 88–92%', card for the ambulance. No sleeping tablets/opioids. Operation: tell the anaesthetist.",
     "options": [
      {
       "t": "Strike it out, write the true diagnosis, and give her an alert card: 'oxygen 88–92%'",
       "ok": true,
       "why": "A wrong label would treat her wrongly again next time.",
       "ref": "Obesity hypoventilation chapter, manage and pearls; alert card STANDARD"
      },
      {
       "t": "Leave it, it does no harm",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It has cost her a year of right treatment."
      },
      {
       "t": "Add prednisolone tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It brings more weight, sugar and water."
      },
      {
       "t": "Codeine for the headache",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It slows the breath still further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "multi": true,
     "q": "After four days she is awake, CO₂ 54. What does she need so that she does not come back? Select all.",
     "sec": "manage",
     "teach": "Home NIV from day of discharge (NOT 'later'), sleep study in 2–3 months: then perhaps CPAP. Weight −25–30% heals it: diet, GLP-1, operation. No driving until awake. Furosemide only for swelling.",
     "options": [
      {
       "t": "A breathing machine for the night to take HOME, on the day she leaves",
       "ok": true,
       "why": "Without it, many come back, or die, in the first months.",
       "ref": "Obesity hypoventilation chapter, glance, manage and pearls"
      },
      {
       "t": "A sleep study in two to three months, then decide on the simplest machine",
       "ok": true,
       "why": "Many can change to one-pressure CPAP.",
       "ref": "Obesity hypoventilation chapter, manage"
      },
      {
       "t": "A serious weight programme, also asking about an operation",
       "ok": true,
       "why": "With a quarter less weight, the breathing can heal.",
       "ref": "Obesity hypoventilation chapter, glance and manage"
      },
      {
       "t": "Only oxygen at night, without a machine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It hides the pauses, and carbon dioxide rises."
      },
      {
       "t": "'Eat less', and an appointment in a year",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It took her one sleeping tablet to nearly die."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pink and sleepy on oxygen: measure carbon dioxide, not only SpO₂.</b></li><li>Oxygen to 88–92% and mask ventilation, never a sedative.</li><li>Heavy and sleepy: bicarbonate from 27 on needs a blood gas.</li><li>Home only with a night machine.</li></ul>"
  });

  add({
   "id": "thick-heart-small-waves-63m",
   "chapter": "cardiac-amyloidosis",
   "chapterTitle": "Cardiac amyloidosis (ATTR and AL cardiomyopathy)",
   "title": "The heart that is too thick for its ECG",
   "teaser": "The ultrasound shows a mighty, thick heart. The ECG shows tiny waves. 'From high blood pressure,' says the report. But his pressure is 92, and every heart tablet makes him worse.",
   "specialty": "Cardiology / Haematology",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thick Wall, Small Waves",
   "diagnosis": "Light-chain (AL) amyloid heart disease",
   "patient": "Man, 63 years, 62 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "92/60",
    "Pulse": "96",
    "SpO2": "95%",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without the right treatment, months are left to him. The usual heart tablets shorten them."
   },
   "objectives": [
    {
     "t": "See the contradiction between two cheap tests",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude the fast form first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know which heart drugs harm here",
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
   "intro": "<p>In four months he has become <b>breathless, swollen, and dizzy on standing</b>. Around his eyes there are <b>purple spots, without a blow</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, how fast; dizzy on standing; tingling, night pain in the hands, operation on the wrists; tongue, taste, foamy urine, diarrhoea, bruises; earlier high pressure; family; back pain; tablets and their effect",
       "a": "<b>Four months; both hands numb at night; urine foams; bites his tongue often; pressure used to be 150, now 'cured'; enalapril: fainted twice.</b>",
       "k": "key",
       "min": 1,
       "why": "A high pressure that 'cures itself' is a warning sign.",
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
       "t": "Pressure lying and standing, neck veins, legs, liver; tongue with the marks of the teeth; eyelids; wrists; feeling in the feet; spleen, bones",
       "a": "<b>92 lying, 74 standing; veins full to the jaw; tongue thick with tooth marks; purple eyelids; numb thumbs.</b>",
       "k": "key",
       "min": 1,
       "why": "Tongue and eyelids: rarely seen, but then almost conclusive for the fast form.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and heart ultrasound, side by side",
       "tier": 1,
       "tat": 10,
       "a": "<b>Waves under 5 mm in all limb leads; wall 17 mm; heart tip still moves well, the rest hardly.</b>",
       "k": "key",
       "why": "Muscle makes HIGH waves. Thick and small: something else lies in the wall.",
       "sec": "invest"
      },
      {
       "t": "Light chains in the blood; protein fixation in blood AND urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lambda 1,240 mg/L, kappa 14; lambda band in both.</b>",
       "k": "key",
       "why": "These three tests come before everything else.",
       "sec": "invest"
      },
      {
       "t": "Urine protein, creatinine; troponin, NT-proBNP",
       "tier": 1,
       "tat": 10,
       "a": "<b>4.1 g a day; 1.4; both very high.</b>",
       "k": "key",
       "why": "The kidney is involved, too.",
       "sec": "invest"
      },
      {
       "t": "Sample of belly fat and bone marrow, with typing",
       "tier": 2,
       "tat": 30,
       "a": "<b>Congo red positive, lambda type; 12% plasma cells.</b>",
       "k": "key",
       "why": "The type decides on the drug: never treat without it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The contradiction",
     "q": "Wall 17 mm, but tiny ECG waves. What does this mean?",
     "sec": "glance",
     "teach": "Real muscle (high pressure, HCM): HIGH waves. Thick + SMALL = protein deposit = amyloid. More clues: both wrists, tongue, falling pressure, tip still moving.",
     "options": [
      {
       "t": "The wall is not thick with muscle, but with a deposited protein",
       "ok": true,
       "why": "Protein makes no electricity.",
       "ref": "Cardiac amyloidosis chapter, glance, presentation and pearls"
      },
      {
       "t": "Thick from high pressure, as the report says",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then the waves would be high, and so would his pressure."
      },
      {
       "t": "The ECG machine is broken",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is the most valuable clue of the day."
      },
      {
       "t": "An athlete's heart",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He gets breathless on the stairs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which test first",
     "q": "The colleague orders a bone scan, 'it shows amyloid'. What must be done BEFORE it, or together with it?",
     "sec": "glance",
     "teach": "FIRST light chains + fixation in blood and urine: AL = weeks count. Bone scan can also light up in AL. Scan grade 2–3 AND no band = ATTR, without biopsy. Band there = ALWAYS a sample.",
     "options": [
      {
       "t": "Light chains and protein fixation in blood and urine: the fast form must be excluded first",
       "ok": true,
       "why": "A bright scan with a band could lead to the wrong drug.",
       "ref": "Cardiac amyloidosis chapter, glance, invest and pearls"
      },
      {
       "t": "Nothing: the scan alone is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can light up in the fast form as well."
      },
      {
       "t": "A heart catheter",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not tell the type."
      },
      {
       "t": "Wait and repeat the ultrasound in six months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He does not have these six months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablets",
     "q": "92/60. He is on enalapril, digoxin and verapamil. What do you change?",
     "sec": "manage",
     "teach": "STOP verapamil/diltiazem, digoxin, enalapril. Beta-blocker only small/careful: the stiff heart lives on its pulse. Water: furosemide in small steps + spironolactone if K allows. Too dry = collapse. Compression stockings.",
     "options": [
      {
       "t": "Stop all three, and give furosemide in small steps with a daily weight",
       "ok": true,
       "why": "Verapamil and digoxin act too strongly here, enalapril takes his pressure.",
       "ref": "Cardiac amyloidosis chapter, glance, Bhutan note, manage and pearls"
      },
      {
       "t": "Double enalapril, that is what heart failure needs",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He has already fainted twice from it."
      },
      {
       "t": "Increase verapamil, against the thick wall",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could stop this heart."
      },
      {
       "t": "A high dose of furosemide until he is dry",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A stiff heart needs filling, he would collapse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How urgent",
     "q": "The type is certain: lambda light chains from the bone marrow. How urgent is it, and what helps?",
     "sec": "manage",
     "teach": "Haematology within DAYS: daratumumab + cyclophosphamide, bortezomib, dexamethasone. Goal: light chains down quickly; then the heart can recover slowly. ATTR = other illness: tafamidis.",
     "options": [
      {
       "t": "Haematology within days, treatment against the plasma cells. If the source dries up, the heart can recover",
       "ok": true,
       "why": "The faster the light chains fall, the longer he lives.",
       "ref": "Cardiac amyloidosis chapter, glance, manage and scenarios; combination STANDARD"
      },
      {
       "t": "Tafamidis",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It stabilises another protein, not this one."
      },
      {
       "t": "There is nothing to be done",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This was true thirty years ago."
      },
      {
       "t": "Appointment in three months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "For this form, this can be too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other old man",
     "multi": true,
     "q": "Next door: 79 years, thick heart, both wrists operated on years ago, NO band in blood and urine, bone scan grade 3, now atrial fibrillation. What is right? Select all.",
     "sec": "manage",
     "teach": "ATTR: diagnosis WITHOUT biopsy. Slow form. Tafamidis if available; gene test (children!). AF: blood thinner whatever the score. ECG for block: pacemaker. Aortic stenosis can be there as well.",
     "options": [
      {
       "t": "He has the slow form (transthyretin), and does not need a heart biopsy",
       "ok": true,
       "why": "Scan positive and no band: this is enough.",
       "ref": "Cardiac amyloidosis chapter, glance and invest"
      },
      {
       "t": "A blood thinner, whatever his risk score says",
       "ok": true,
       "why": "Clots form easily in this stiff atrium.",
       "ref": "Cardiac amyloidosis chapter, manage"
      },
      {
       "t": "Offer a gene test, because of the children",
       "ok": true,
       "why": "Some forms are inherited.",
       "ref": "Cardiac amyloidosis chapter, manage and populations"
      },
      {
       "t": "The same chemotherapy as the first man",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He has no plasma cells that need treating."
      },
      {
       "t": "Digoxin to slow his pulse",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In this disease it becomes toxic easily."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thick heart on ultrasound, small waves on the ECG: think of amyloid.</b></li><li>First light chains and fixation in blood and urine, then the bone scan.</li><li>No verapamil, no digoxin, no pushing of enalapril.</li><li>Light-chain form: haematology within days.</li></ul>"
  });

  add({
   "id": "bones-like-chalk-5mo",
   "chapter": "osteopetrosis",
   "chapterTitle": "Osteopetrosis (\"marble bone disease\")",
   "title": "His eyes do not find her face",
   "teaser": "A five-month-old boy has a fit. The cause is low calcium, and that is quickly treated. But why does he not look at his mother? And why are his bones whiter than chalk on the X-ray, though his blood is empty?",
   "specialty": "Paediatrics / Haematology",
   "hue": 32,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Whiter Than Bone",
   "diagnosis": "Infantile osteopetrosis (marble bone disease)",
   "patient": "Boy, 5 months, 6 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "168",
    "RR": "42",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The bone is growing around the nerves of his eyes and ears. What is squeezed today does not come back."
   },
   "objectives": [
    {
     "t": "Stop the fit by treating its cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Put blood, eyes and bone together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Understand why weeks matter",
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
   "intro": "<p>He has <b>twitched for six minutes</b>. He has <b>been pale for weeks, and has never followed a face</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fit: when, first?; fixes, smiles, hears; pale, bleeding, infections; drinking, nose always blocked; vitamin D, birth; parents related?; children who died; fever; head circumference",
       "a": "<b>First fit; never fixed, eyes wander since six weeks; three chest infections; nose always blocked; parents are cousins; a sister died at 14 months 'of leukaemia'.</b>",
       "k": "key",
       "min": 1,
       "why": "Nobody took an X-ray of the sister at the time.",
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
       "t": "Head size, fontanelle, eyes, sounds, face; belly: liver, spleen; skin: spots; tapping before the ear; bones, growth",
       "a": "<b>Head large, forehead bulging; eyes tremble, no fixing; spleen 6 cm, liver 4 cm; small spots; twitches on tapping.</b>",
       "k": "key",
       "min": 1,
       "why": "Big spleen: blood is being made there, since there is no more room in the bone.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, phosphate, magnesium, glucose",
       "tier": 1,
       "tat": 5,
       "a": "<b>Calcium 1.52 mmol/L (normal 2.2–2.7); glucose 88 mg/dL; magnesium normal.</b>",
       "k": "key",
       "why": "The body cannot get calcium OUT of the bone.",
       "sec": "invest"
      },
      {
       "t": "Blood count and film",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 6.4; platelets 28,000; young red and white cells, no leukaemia cells.</b>",
       "k": "key",
       "why": "Young cells from outside the marrow: the marrow is displaced.",
       "sec": "invest"
      },
      {
       "t": "X-ray of skull, chest and long bones",
       "tier": 1,
       "tat": 15,
       "a": "<b>Everything dense white, no marrow space, 'bone within a bone', thighs flared like flasks.</b>",
       "k": "key",
       "why": "One picture that explains everything.",
       "sec": "invest"
      },
      {
       "t": "Eye nerves, hearing, brain scan, genes of the family",
       "tier": 2,
       "tat": 40,
       "a": "<b>Both optic canals narrow; answer from the eye weak, but present.</b>",
       "k": "key",
       "why": "'Present' means: there is still something to save.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop the fit",
     "q": "Calcium 1.52, he is still twitching. 6 kg. What do you give?",
     "sec": "drugs",
     "teach": "Calcium gluconate 10% 0.5 mL/kg = 3 mL, slowly over 5–10 min, ECG/listen to the heart, good vein (leak = dead skin). Then infusion/by mouth. Antifit drugs do little without calcium.",
     "options": [
      {
       "t": "Calcium gluconate 10%, 3 mL slowly over five to ten minutes, listening to his heart",
       "ok": true,
       "why": "The fit comes from lack of calcium, so calcium stops it.",
       "ref": "Osteopetrosis chapter, drugs and pearls; dose STANDARD"
      },
      {
       "t": "30 mL quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much: his heart would stop."
      },
      {
       "t": "Calcium into the thigh muscle",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Calcium destroys the muscle there."
      },
      {
       "t": "Phenytoin first, calcium tomorrow",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It treats the wrong cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Leukaemia?",
     "q": "Pale, platelets 28,000, big spleen. 'Leukaemia, like his sister.' Which cheap test must come first?",
     "sec": "pearls",
     "teach": "X-RAY. Leukaemia: bones thin/patchy. Dense white bones + empty blood + big spleen + blind = osteopetrosis. Marrow needle: 'dry', hard as stone.",
     "options": [
      {
       "t": "An X-ray of skull and long bones",
       "ok": true,
       "why": "The densest bones he has ever seen, says the radiographer.",
       "ref": "Osteopetrosis chapter, glance, invest and pearls"
      },
      {
       "t": "Start prednisolone, it helps leukaemia",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It treats a disease that he does not have."
      },
      {
       "t": "A bone marrow puncture alone, again and again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The needle hits stone, and he bleeds."
      },
      {
       "t": "None: treat like the sister",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She too may have had this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "Dense bones, but empty blood and blind eyes. How does it fit together?",
     "sec": "glance",
     "teach": "Bone is built and broken down daily. The BREAKERS (osteoclasts) do not work: holes for marrow and nerves close. → anaemia, blind, deaf, low calcium, and yet brittle: breaks.",
     "options": [
      {
       "t": "The cells that break bone down do not work. Bone fills the marrow, and closes the holes for the nerves",
       "ok": true,
       "why": "Too much bone, but bad bone.",
       "ref": "Osteopetrosis chapter, glance and presentation"
      },
      {
       "t": "Too much milk makes the bones thick",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Milk has never closed a nerve canal."
      },
      {
       "t": "He has got too much vitamin D",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then his calcium would be high."
      },
      {
       "t": "Rickets",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "With rickets the bones are soft and thin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What saves",
     "q": "What can heal him, and how fast must it go?",
     "sec": "manage",
     "teach": "Blood stem cells from a donor: new osteoclasts come from the BLOOD. Best in the first months, before the nerves go. Without it most die before 10. Few gene types (brain involved) do not profit: gene test first/parallel.",
     "options": [
      {
       "t": "A stem cell transplant abroad, referral this WEEK. The breaker cells come from the blood",
       "ok": true,
       "why": "What the eyes have lost by then will not come back.",
       "ref": "Osteopetrosis chapter, glance, Bhutan note and manage; gene exception STANDARD"
      },
      {
       "t": "Nothing: he will die anyway",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A transplant can heal him."
      },
      {
       "t": "Wait until he weighs ten kilos",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then he would be blind and deaf."
      },
      {
       "t": "Alendronate, for the bones",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would block the last breaker cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "What does he need until the transplant, and his family? Select all.",
     "sec": "manage",
     "teach": "Calcium + vitamin D by mouth, controls. Blood/platelets when needed (irradiated, ask the centre). Fever = antibiotic within the hour. Eyes, ears. Hold gently: bones break. Next pregnancy 25%: genetic advice. After transplant: calcium HIGH!",
     "options": [
      {
       "t": "Check calcium regularly, transfuse when needed, and antibiotics at once for fever",
       "ok": true,
       "why": "He has to arrive there alive and well.",
       "ref": "Osteopetrosis chapter, manage; fever rule STANDARD"
      },
      {
       "t": "Test brothers and sisters as donors, and advise the parents: every further child has a risk of one in four",
       "ok": true,
       "why": "It is inherited from both parents.",
       "ref": "Osteopetrosis chapter, Bhutan note; risk STANDARD (recessive)"
      },
      {
       "t": "Lift him gently, with support under the whole body",
       "ok": true,
       "why": "Bones like chalk break like chalk.",
       "ref": "Osteopetrosis chapter, presentation and manage; handling STANDARD"
      },
      {
       "t": "Blame the parents for the marriage",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It heals no one, and they may stay away."
      },
      {
       "t": "After the transplant give extra calcium without checks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The new cells release calcium: it can rise dangerously."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Baby with empty blood, big spleen, wandering eyes: X-ray the bones.</b></li><li>The fit comes from low calcium: calcium slowly by vein.</li><li>Refer for a transplant within days: lost nerves do not return.</li><li>Calcium can climb after the transplant.</li></ul>"
  });

  add({
   "id": "the-lung-that-fell-twice-32f",
   "chapter": "lymphangioleiomyomatosis",
   "chapterTitle": "Lymphangioleiomyomatosis (LAM)",
   "title": "The lung that fell twice",
   "teaser": "A 32-year-old teacher's lung has collapsed for the second time. She does not smoke, is not tall, has had no accident. 'Bad luck.' On the CT there are hundreds of tiny, perfectly round holes.",
   "specialty": "Chest medicine / Women's health",
   "hue": 284,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Round Holes",
   "diagnosis": "Lymphangioleiomyomatosis (LAM)",
   "patient": "Woman, 32 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "92%",
    "RR": "26",
    "Pulse": "108",
    "BP": "116/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every month the lung loses air, quietly. One of her daily tablets might make it faster."
   },
   "objectives": [
    {
     "t": "Ask why, at the second collapse",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Confirm without a knife",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what makes it better and what worse",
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
   "intro": "<p>She <b>suddenly has a stabbing pain on the right</b>, as eight months ago. For two years she has been treated for <b>'asthma' that does not get better</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Collapse before: treated how; breath in the last years; smoking; contraceptive pill; pregnancy wish; kidney tumour, blood in the urine, flank pain; fits, learning, skin; milky fluid; family with collapsed lungs; flights",
       "a": "<b>First time a drain for four days, no CT; pill with oestrogen for six years; never smoked; sometimes pain in the left flank; plans to fly in ten days.</b>",
       "k": "key",
       "min": 1,
       "why": "Pill, flank and flight: three things that you must talk about today.",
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
       "t": "Breath sounds, windpipe, veins of the neck; face: small bumps on nose and cheeks; white patches, nails; belly: flank",
       "a": "<b>Right side quiet and hollow, windpipe in the middle; skin clear; left flank feels full.</b>",
       "k": "key",
       "min": 1,
       "why": "Bumps, patches, nails would point to tuberous sclerosis, where LAM is frequent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Right lung collapsed by a third.</b>",
       "k": "key",
       "why": "No pressure on the heart, for now.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest, thin slices",
       "tier": 1,
       "tat": 20,
       "a": "<b>Many round holes with thin walls, spread evenly from top to bottom.</b>",
       "k": "key",
       "why": "Smokers have odd-shaped holes, with nodules, mostly at the top.",
       "sec": "invest"
      },
      {
       "t": "CT or ultrasound of the belly",
       "tier": 1,
       "tat": 15,
       "a": "<b>Left kidney: tumour with fat, 5 cm.</b>",
       "k": "key",
       "why": "Fat in it: angiomyolipoma, not cancer. It can bleed from 4 cm on.",
       "sec": "invest"
      },
      {
       "t": "VEGF-D in the blood",
       "tier": 2,
       "tat": 10,
       "a": "<b>1,180 pg/mL.</b>",
       "k": "key",
       "why": "Over 800 with these holes: proven, without a biopsy.",
       "sec": "invest"
      },
      {
       "t": "Lung function, once healed",
       "tier": 2,
       "tat": 15,
       "a": "<b>FEV₁ 62% of normal, no gain with the spray.</b>",
       "k": "key",
       "why": "Below 70%: treatment is worthwhile.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why again",
     "q": "A woman of 32, never smoked, second collapse. What does she need, apart from the drain?",
     "sec": "presentation",
     "teach": "Collapse WITHOUT a reason in a woman, or the second time in anyone: CT. LAM: women, childbearing age. Others: Birt–Hogg–Dubé (family, face bumps, kidney), endometriosis (with the period), Langerhans (smoker).",
     "options": [
      {
       "t": "A CT with thin slices: a second collapse in a young woman needs a reason",
       "ok": true,
       "why": "Without a picture the third one is already on its way.",
       "ref": "LAM chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "Nothing more: it was bad luck twice",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It was not even luck the first time."
      },
      {
       "t": "A stronger asthma spray",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She does not have asthma."
      },
      {
       "t": "A psychologist",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her X-ray is not imagination."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof",
     "q": "Typical holes, kidney tumour with fat, VEGF-D 1,180. The surgeon offers a lung biopsy. What do you say?",
     "sec": "glance",
     "teach": "CT typical + ONE: VEGF-D ≥ 800, kidney angiomyolipoma, milky effusion, tuberous sclerosis = diagnosis. Biopsy only if nothing of this is there.",
     "options": [
      {
       "t": "Thank you, no: with the typical CT and even one of these signs it is proven",
       "ok": true,
       "why": "She is spared an operation on a fragile lung.",
       "ref": "LAM chapter, glance, presentation and pearls"
      },
      {
       "t": "Yes, without tissue nothing is certain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Here it is certain without it."
      },
      {
       "t": "Yes, and a kidney biopsy as well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This tumour bleeds easily, and the fat proves it."
      },
      {
       "t": "Diagnosis open, check again in five years",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She would lose lung for five years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Third time",
     "q": "The drain is working. How do you prevent the third collapse?",
     "sec": "manage",
     "teach": "Here: glue the lung to the chest wall (pleurodesis) already after the FIRST collapse, as it comes back in most. Tell a later transplant centre. No flight until weeks after full healing; altitude plan.",
     "options": [
      {
       "t": "Offer now to stick the lung to the chest wall (pleurodesis), and cancel the flight in ten days",
       "ok": true,
       "why": "In LAM it comes back in most women.",
       "ref": "LAM chapter, manage, scenarios and populations"
      },
      {
       "t": "Wait for the third one",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The next one could come far from any hospital."
      },
      {
       "t": "Let her fly, the drain is out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Air expands on high: it could collapse in the plane."
      },
      {
       "t": "Breathe out against closed lips a hundred times a day",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It puts pressure on the thin holes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What slows it",
     "q": "FEV₁ is 62%. What can slow the loss?",
     "sec": "manage",
     "teach": "Sirolimus if FEV₁ under 70% or falling: stabilises, shrinks the kidney tumour too. Levels, lipids, mouth ulcers, infections; not around operations (wounds heal badly), not in pregnancy. Oestrogen: OFF.",
     "options": [
      {
       "t": "Sirolimus from a specialist, with levels. And stop the pill with oestrogen",
       "ok": true,
       "why": "It slows the loss, and often shrinks the kidney tumour too.",
       "ref": "LAM chapter, glance, manage and drugs; precautions STANDARD"
      },
      {
       "t": "More oestrogen, for balance",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Oestrogen could feed these cells."
      },
      {
       "t": "Prednisolone for years",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not act on these cells."
      },
      {
       "t": "Chemotherapy as for lung cancer",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "These cells are not lung cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her life",
     "multi": true,
     "q": "She asks about children, contraception and the kidney. What do you say honestly? Select all.",
     "sec": "populations",
     "teach": "Pregnancy: more collapse, faster loss: not forbidden, but plan with lung + obstetric specialist BEFORE. Contraception: copper coil (no oestrogen). Kidney tumour over 4 cm: mTOR drug or embolise. TSC check. Signs of collapse: come at once.",
     "options": [
      {
       "t": "A pregnancy carries a higher risk of collapse and loss of lung. Let us plan it with specialists before",
       "ok": true,
       "why": "It is her decision, but she should know.",
       "ref": "LAM chapter, populations"
      },
      {
       "t": "A coil without oestrogen instead of the pill",
       "ok": true,
       "why": "Safe protection without the hormone.",
       "ref": "LAM chapter, manage and pearls; coil STANDARD"
      },
      {
       "t": "The kidney tumour of 5 cm needs treatment or close checks, as it can bleed",
       "ok": true,
       "why": "Sudden flank pain with fainting: ambulance.",
       "ref": "LAM chapter, manage; warning STANDARD"
      },
      {
       "t": "You must never have children",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is not so simple, and not our decision."
      },
      {
       "t": "All will be well, no more checks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is a lifelong companion."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young woman, second lung collapse, 'asthma' that does not respond: CT.</b></li><li>Round thin-walled holes plus VEGF-D over 800: proven without a knife.</li><li>Prevent the next collapse. No oestrogen.</li><li>Sirolimus if FEV₁ is under 70% or falling.</li></ul>"
  });

  add({
   "id": "the-drug-that-freed-the-brake-64m",
   "chapter": "cardio-oncology",
   "chapterTitle": "Cardio-oncology: cardiotoxicity of cancer therapy",
   "title": "A drooping eyelid in week three",
   "teaser": "His cancer is shrinking, and he is grateful. In the third week he is a little tired, one eyelid droops, his neck is heavy. 'That's from the cancer.' His troponin is forty times too high.",
   "specialty": "Oncology / Cardiology",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Freed Brake",
   "diagnosis": "Heart muscle inflammation from cancer immunotherapy, with myasthenia",
   "patient": "Man, 64 years, 70 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "52",
    "BP": "104/66",
    "RR": "24",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "These drugs release the brake of the immune system. Now it is attacking his heart, his muscles and his breathing at the same time."
   },
   "objectives": [
    {
     "t": "Know the triangle: heart, eyelid, muscle",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat within hours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell three cancer drugs and their hearts apart",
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
   "intro": "<p>Three weeks ago he had <b>his first infusion of two immune drugs</b> for melanoma. Since yesterday <b>he sees double, and gets breathless when lying down</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which drugs, when; chest pain, fainting, pulse; eyelid, double vision worse in the evening; chewing, swallowing, neck, muscle pain; dark urine; diarrhoea, rash; heart before; ultrasound before treatment?",
       "a": "<b>Ipilimumab and nivolumab 20 days ago; thighs ache; chokes on water; no baseline ECG or troponin was taken.</b>",
       "k": "key",
       "min": 1,
       "why": "Without a baseline one has to assume it is new.",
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
       "t": "Pulse, rhythm; eyelid: look up for 60 seconds; neck strength, count in one breath; swallowing; thighs; lungs, veins; skin",
       "a": "<b>Lid sinks after 20 seconds; head can hardly be lifted; counts to 14 in one breath; thighs tender.</b>",
       "k": "key",
       "min": 1,
       "why": "Counting under 15–20: his breathing muscles are at the limit.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG at once, then all the time",
       "tier": 1,
       "tat": 5,
       "a": "<b>New: right bundle branch block, every second beat of the atria does not come through.</b>",
       "k": "key",
       "why": "A block can become complete within hours: pacemaker ready.",
       "sec": "invest"
      },
      {
       "t": "Troponin, CK",
       "tier": 1,
       "tat": 10,
       "a": "<b>Troponin 40 × upper limit; CK 6,800.</b>",
       "k": "key",
       "why": "Heart and skeletal muscle are both burning.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pump function 55%.</b>",
       "k": "key",
       "why": "NORMAL does not exclude it: about half have this.",
       "sec": "invest"
      },
      {
       "t": "Vital capacity every 4 hours, blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.1 L (16 mL/kg); CO₂ 47.</b>",
       "k": "key",
       "why": "Under 15–20 mL/kg: intensive care.",
       "sec": "invest"
      },
      {
       "t": "Heart arteries, heart MRI",
       "tier": 2,
       "tat": 40,
       "a": "<b>Arteries free; MRI: inflamed muscle.</b>",
       "k": "key",
       "why": "Do not wait for the MRI to treat.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The triangle",
     "q": "Immune drug three weeks ago, drooping lid, high troponin and CK. What is it?",
     "sec": "scenarios",
     "teach": "Checkpoint inhibitor (…-mab for the immune system): heart + myasthenia + muscle. Mostly in the first 3 months, more often with TWO drugs. Kills up to about half (heart form).",
     "options": [
      {
       "t": "The freed immune system is attacking heart, muscles and nerve endings at once",
       "ok": true,
       "why": "Whoever finds one must look for the other two.",
       "ref": "Cardio-oncology chapter, scenarios and pearls; triangle STANDARD"
      },
      {
       "t": "Tiredness from the cancer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not raise the troponin fortyfold."
      },
      {
       "t": "A small stroke in the eye",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not make tender thighs and a heart block."
      },
      {
       "t": "A heart attack: clot-dissolving drug",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His arteries are free, and he could bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Within hours",
     "q": "What do you start today, before the MRI?",
     "sec": "scenarios",
     "teach": "STOP the immune drugs. Methylprednisolone 1,000 mg/day IV for 3 days, then by troponin. ICU, monitor, pacemaker ready. With myasthenia: also immunoglobulin 2 g/kg over 2–5 days = 140 g, or plasma exchange. Neurology.",
     "options": [
      {
       "t": "Stop the immune drugs, methylprednisolone 1,000 mg by vein, intensive care with a pacemaker ready",
       "ok": true,
       "why": "The sooner the steroid, the more hearts survive.",
       "ref": "Cardio-oncology chapter, scenarios and drugs; dose and pacing STANDARD"
      },
      {
       "t": "The next infusion as planned, the cancer is shrinking",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could be the last one he gets."
      },
      {
       "t": "Prednisolone 5 mg by mouth",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is far too little for this fire."
      },
      {
       "t": "MRI in two weeks, then decide",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could have a complete block tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug harms",
     "q": "He is sleepy and gets extra beats. Which 'harmless' drug could stop his breathing with these weak muscles?",
     "sec": "presentation",
     "teach": "Myasthenia: NO magnesium IV, no gentamicin, ciprofloxacin, azithromycin. Beta-blocker/verapamil: also bad with the block. If a tube: no/less relaxant. Watch vital capacity, not SpO₂.",
     "options": [
      {
       "t": "Magnesium by vein, and a few antibiotics such as gentamicin",
       "ok": true,
       "why": "They block the last connection between nerve and muscle.",
       "ref": "Cardio-oncology chapter, scenarios (ICI myocarditis with myasthenia); drug list STANDARD"
      },
      {
       "t": "Paracetamol",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does nothing to the muscles."
      },
      {
       "t": "Omeprazole",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "With so much steroid he needs it."
      },
      {
       "t": "Oxygen by the nose",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Oxygen does not weaken his muscles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another drug",
     "q": "Next patient: breast cancer, trastuzumab, no symptoms. The pump function falls from 60 to 46%. What do you do?",
     "sec": "scenarios",
     "teach": "Fall ≥ 10 points to 40–49% = moderate. Enalapril + bisoprolol/carvedilol, talk with oncology, mostly continue, ultrasound again in 3–4 weeks. Under 40% or symptoms: pause. Often recovers.",
     "options": [
      {
       "t": "Start enalapril and a beta-blocker, and decide with oncology: usually one can continue under close checks",
       "ok": true,
       "why": "Heart and cancer must both be treated.",
       "ref": "Cardio-oncology chapter, glance and scenarios; check interval STANDARD"
      },
      {
       "t": "Stop trastuzumab for ever, without asking",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her cancer could come back because of it."
      },
      {
       "t": "Nothing: she has no symptoms",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Symptoms come only when it is late."
      },
      {
       "t": "Methylprednisolone 1,000 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is no inflammation of the immune system."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again without",
     "multi": true,
     "q": "What do you set up so that the next heart is found earlier? Select all.",
     "sec": "glance",
     "teach": "BEFORE: risk, ECG, troponin, NT-proBNP, ultrasound (anthracycline, HER2; immune drugs: ECG + troponin). DURING: plan by drug. AFTER: survivors for life. 5-FU + chest pain = spasm: stop, nitrate.",
     "options": [
      {
       "t": "ECG and troponin before the first immune infusion, and again in the first weeks",
       "ok": true,
       "why": "A baseline turns 'perhaps' into 'new'.",
       "ref": "Cardio-oncology chapter, glance and pearls; interval STANDARD"
      },
      {
       "t": "Heart ultrasound before and during anthracycline or trastuzumab",
       "ok": true,
       "why": "So a fall is seen before she feels it.",
       "ref": "Cardio-oncology chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "A card for each patient: 'eyelid, breath, chest, palpitations: come TODAY'",
       "ok": true,
       "why": "He had waited for a week, out of gratitude.",
       "ref": "Cardio-oncology chapter, scenarios; card STANDARD"
      },
      {
       "t": "No cancer treatment for people with a heart disease",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With protection most can have it."
      },
      {
       "t": "Tell patients that side effects are always harmless",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Such a sentence nearly cost him his life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Immunotherapy + drooping lid + high troponin: heart, muscle and nerve attacked at once.</b></li><li>Methylprednisolone 1,000 mg today, pacemaker ready, measure vital capacity.</li><li>A normal ultrasound does not exclude it.</li><li>Trastuzumab: protect the heart, and usually continue.</li></ul>"
  });
})();
