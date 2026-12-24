/* Clinical Quest cases, set 473 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the failing heart, five ways.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "wide-fast-and-smiling-61m",
   "chapter": "ventricular-tachycardia",
   "chapterTitle": "Broad complex tachycardia and ventricular tachycardia",
   "title": "Wide, fast, and still talking",
   "teaser": "A 61-year-old man with an old heart attack has a pulse of 176. He is talking normally. 'He looks too well for anything serious,' says the ward.",
   "specialty": "Cardiology / Emergency",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Wide Means Ventricle",
   "diagnosis": "Ventricular tachycardia",
   "patient": "Man, 61 years, 64 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "176",
    "BP": "112/70",
    "SpO2": "96%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This rhythm can become a cardiac arrest at any moment."
   },
   "objectives": [
    {
     "t": "Name a wide fast rhythm safely",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose shock or drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the drug that kills here",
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
   "intro": "<p>His heart has been <b>racing for 40 minutes</b>. He had a heart attack three years ago. He is <b>awake and talking</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, chest pain, fainting, breath, past heart disease, medicines, earlier ECG, drugs that lengthen QT",
       "a": "<b>Sudden start; slight tightness; no fainting; heart attack three years ago; stopped his tablets last month; no known fast rhythm before.</b>",
       "k": "key",
       "min": 1,
       "why": "A scar in the heart muscle is the usual home of this rhythm.",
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
       "t": "Awareness, skin, neck veins, lungs, pressure",
       "a": "<b>Awake; warm; big waves in the neck now and then; lungs clear; 112/70.</b>",
       "k": "key",
       "min": 1,
       "why": "The big neck waves mean that the upper and lower chambers beat apart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "12-lead ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Regular, QRS 170 ms, some normal-looking beats between; upper chambers beating separately.</b>",
       "k": "key",
       "why": "QRS above 160 ms, and chambers that beat apart: the ventricle.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, troponin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 3.3; magnesium 0.62 mmol/L; troponin slightly raised.</b>",
       "k": "key",
       "why": "Both salts are low, and feed the rhythm.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "A regular, wide, fast rhythm in a man with an old heart attack. What do you call it?",
     "sec": "glance",
     "teach": "Regular wide fast rhythm = VT until proved otherwise. A good blood pressure does not exclude it.",
     "options": [
      {
       "t": "Ventricular tachycardia",
       "ok": true,
       "why": "Feeling well does not make it harmless.",
       "ref": "Ventricular tachycardia chapter, glance and pearls"
      },
      {
       "t": "An upper chamber rhythm, because he is stable",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "This error has killed many people."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Anxiety does not widen the QRS."
      },
      {
       "t": "Normal after climbing stairs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No normal heart beats at 176 with this ECG at rest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The killer",
     "q": "The drug trolley holds verapamil. Someone draws it up. What do you say?",
     "sec": "pearls",
     "teach": "Never verapamil for a wide fast rhythm. In VT the pressure collapses within minutes.",
     "options": [
      {
       "t": "Put it back: it could stop his circulation",
       "ok": true,
       "why": "It weakens the heart, and does not stop this rhythm.",
       "ref": "Ventricular tachycardia chapter, pearls"
      },
      {
       "t": "Give it slowly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Slowly or fast, the pressure can collapse."
      },
      {
       "t": "Give half",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Half a dose can kill him as well."
      },
      {
       "t": "Give it with fluid",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Fluid does not undo the harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stable now",
     "multi": true,
     "q": "He is stable, at 64 kg. What do you start? Select all.",
     "sec": "manage",
     "teach": "Amiodarone 300 mg IV over 20–60 minutes, then 900 mg over 24 hours. Correct potassium and magnesium. Defibrillator pads on.",
     "options": [
      {
       "t": "Amiodarone 300 mg IV over 20–60 minutes, with the shock pads already on",
       "ok": true,
       "why": "It calms the scar, while you stay ready to shock.",
       "ref": "Ventricular tachycardia chapter, manage"
      },
      {
       "t": "Replace potassium and magnesium",
       "ok": true,
       "why": "Both are low, and low salts keep the rhythm going.",
       "ref": "Ventricular tachycardia chapter, glance and investigations"
      },
      {
       "t": "Amiodarone 300 mg as a two-second push",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Pushed fast in a living patient, it drops the pressure."
      },
      {
       "t": "Digoxin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can make this rhythm worse."
      },
      {
       "t": "Wait for the cardiologist tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He may have a cardiac arrest tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He fades",
     "q": "Ten minutes later he is grey and confused, with BP 70/40 and a weak pulse. What now?",
     "sec": "manage",
     "teach": "Pulse + danger signs = synchronised shock (up to 3), short sedation if awake, then amiodarone 300 mg over 10–20 minutes. No pulse = arrest care, unsynchronised shock.",
     "options": [
      {
       "t": "A synchronised shock now, with brief sedation",
       "ok": true,
       "why": "He has a pulse, so the shock must be timed to the beat.",
       "ref": "Ventricular tachycardia chapter, manage"
      },
      {
       "t": "Finish the drip first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He does not have an hour."
      },
      {
       "t": "An unsynchronised shock, although he has a pulse",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It could fall on the wrong moment and stop the heart."
      },
      {
       "t": "One litre of saline, and wait",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The rhythm is the cause, not lost fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Twisting",
     "q": "Another patient on methadone and clarithromycin has short runs of a twisting wide rhythm. QT is very long. What do you give?",
     "sec": "scenarios",
     "teach": "Torsades: magnesium 2 g IV over 10 minutes (time STANDARD), stop QT drugs, potassium up to 4.5–5 (STANDARD). Never amiodarone. Slow heart: pacing or isoprenaline.",
     "options": [
      {
       "t": "Magnesium sulphate 2 g IV, and stop both drugs",
       "ok": true,
       "why": "Magnesium steadies the cells even when its level is normal.",
       "ref": "Ventricular tachycardia chapter, glance and scenarios"
      },
      {
       "t": "Amiodarone 300 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It lengthens the QT further."
      },
      {
       "t": "Magnesium 20 g IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose would stop his breathing."
      },
      {
       "t": "More clarithromycin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is one of the two causes here."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wide + fast + regular = VT, even if he is smiling.</b></li><li>Never verapamil.</li><li>Danger signs with a pulse: synchronised shock.</li><li>Twisting with a long QT: magnesium, not amiodarone.</li></ul>"
  });

  add({
   "id": "fainted-on-the-temple-steps-77m",
   "chapter": "aortic-stenosis",
   "chapterTitle": "Aortic stenosis",
   "title": "He fainted on the temple steps",
   "teaser": "A 77-year-old man fainted while climbing to the temple. 'He is only old,' says his son. There is a rough sound over his heart that travels to the neck.",
   "specialty": "Cardiology",
   "hue": 25,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Age Is Not a Diagnosis",
   "diagnosis": "Severe narrowing of the aortic valve",
   "patient": "Man, 77 years, 58 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "108/84",
    "Pulse": "76",
    "SpO2": "96%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Once this disease causes fainting, life is short without repair."
   },
   "objectives": [
    {
     "t": "Hear and feel the narrowed valve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Avoid dangerous drugs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Refer in time",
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
   "intro": "<p>He <b>fainted while climbing steps</b>. For months he has stopped to rest on every slope.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What he was doing, warning, chest pain, breath, night breathing, black stool, medicines, falls",
       "a": "<b>Climbing; vision went grey; chest tightness on slopes for four months; sleeps on two pillows; no black stool; takes amlodipine.</b>",
       "k": "key",
       "min": 1,
       "why": "Breathlessness, chest pain and fainting on effort: the three warnings, and he has them all.",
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
       "t": "Pulse shape, pressure, heart sounds, where the sound travels, lungs, legs",
       "a": "<b>Slow-rising, weak pulse; 108/84; rough sound in mid-beat, heard in the neck; second heart sound very soft; fine crackles.</b>",
       "k": "key",
       "min": 1,
       "why": "108 − 84 = 24. A narrow gap means that little blood leaves with each beat.",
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
       "tat": 10,
       "a": "<b>Thick left ventricle.</b>",
       "k": "key",
       "why": "The muscle has grown thick pushing against a tight door.",
       "sec": "invest"
      },
      {
       "t": "Echo",
       "tier": 1,
       "tat": 30,
       "a": "<b>Jet 4.7 m/s; mean gradient 52 mmHg; valve area 0.7 cm²; pump function 55%.</b>",
       "k": "key",
       "why": "Severe: 4 m/s or more, 40 mmHg or more. Area under 1 cm² (STANDARD).",
       "sec": "invest"
      },
      {
       "t": "Blood count and kidneys",
       "tier": 2,
       "tat": 25,
       "a": "<b>Haemoglobin 11.8 g/dL; creatinine 1.1 mg/dL.</b>",
       "k": "key",
       "why": "This valve disease can go with bleeding from the bowel.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why he fainted",
     "q": "Fainting on effort, a rough sound to the neck and a slow pulse. What is the cause?",
     "sec": "presentation",
     "teach": "On effort the muscles need more blood, but the tight valve lets no more through. Pressure to the brain falls.",
     "options": [
      {
       "t": "A tight aortic valve",
       "ok": true,
       "why": "The heart cannot send out more blood when he climbs.",
       "ref": "Aortic stenosis chapter, presentation"
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Age does not faint. A disease does."
      },
      {
       "t": "A simple faint",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Simple faints come when standing still, not in mid-climb."
      },
      {
       "t": "Epilepsy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He was awake at once, and it came with effort."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug trap",
     "q": "He has chest tightness now. Someone offers GTN under the tongue. What do you think?",
     "sec": "pearls",
     "teach": "Strong vessel openers can make him collapse: the heart cannot raise its output. Great care with nitrates, and with pressure drugs.",
     "options": [
      {
       "t": "Dangerous: his pressure could collapse",
       "ok": true,
       "why": "His blood pressure hangs on tight vessels.",
       "ref": "Aortic stenosis chapter, pearls"
      },
      {
       "t": "Good for every chest pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Not when the way out of the heart is almost closed."
      },
      {
       "t": "Give two sprays, to be sure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Twice the drug, twice the danger."
      },
      {
       "t": "Give it with more amlodipine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Both open the vessels, and he could arrest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cure",
     "q": "Which treatment makes him live longer?",
     "sec": "manage",
     "teach": "Only a new valve. Older or higher risk: through the groin (TAVI). Younger, lower risk: surgery. No tablet slows the disease. In Bhutan: referral abroad.",
     "options": [
      {
       "t": "A new valve: refer him now, for TAVI or surgery",
       "ok": true,
       "why": "With symptoms, survival falls quickly without it.",
       "ref": "Aortic stenosis chapter, manage and Bhutan note"
      },
      {
       "t": "A statin, and review in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It does not open the valve, and he may be dead in a year."
      },
      {
       "t": "More exercise, to strengthen the heart",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Effort is what makes him faint."
      },
      {
       "t": "Nothing: 77 is too old",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Older people benefit greatly from TAVI."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "While waiting",
     "multi": true,
     "q": "What do you do while the referral is arranged? Select all.",
     "sec": "manage",
     "teach": "No hard effort. Small doses of diuretic if congested, not too dry. Treat anaemia. Teeth checked. Return at once with fainting, chest pain, breathlessness.",
     "options": [
      {
       "t": "No climbing or heavy work",
       "ok": true,
       "why": "Sudden death often comes with effort.",
       "ref": "Aortic stenosis chapter, presentation; advice STANDARD"
      },
      {
       "t": "A small dose of furosemide if his lungs are wet, with care",
       "ok": true,
       "why": "Too much would leave the thick heart empty.",
       "ref": "Aortic stenosis chapter, drugs"
      },
      {
       "t": "Come at once with another faint, chest pain or breathlessness",
       "ok": true,
       "why": "These mean that time is running out.",
       "ref": "Aortic stenosis chapter, presentation"
      },
      {
       "t": "High-dose enalapril started today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A sudden fall in pressure could kill him."
      },
      {
       "t": "Dehydrate him strongly",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The stiff ventricle needs filling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man of 70 has no symptoms, but the same echo numbers, and pump function 45%. What do you advise?",
     "sec": "manage",
     "teach": "No symptoms but pump under 50%, abnormal exercise test, jet 5 m/s or more, or fast progress: also replace the valve. Otherwise review every 6 months.",
     "options": [
      {
       "t": "Refer him too: the heart is already failing",
       "ok": true,
       "why": "A pump below 50% is a reason by itself.",
       "ref": "Aortic stenosis chapter, manage"
      },
      {
       "t": "Wait until he faints",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The first faint may be his last."
      },
      {
       "t": "Never operate without symptoms",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A weak pump is a warning as strong as a symptom."
      },
      {
       "t": "See him again in five years",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could be dead long before."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fainting on effort with a rough heart sound: echo this week.</b></li><li>4 m/s, 40 mmHg: severe.</li><li>Great care with nitrates and pressure drugs.</li><li>Symptoms = a new valve. Age is no reason to refuse.</li></ul>"
  });

  add({
   "id": "sixth-month-pink-froth-22f",
   "chapter": "mitral-stenosis",
   "chapterTitle": "Mitral stenosis (mostly rheumatic)",
   "title": "She sleeps sitting up",
   "teaser": "A 22-year-old woman is six months pregnant with her first baby. She cannot lie flat, and coughs pink froth. As a child she had 'fever with painful joints'.",
   "specialty": "Cardiology / Obstetrics",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Time to Empty",
   "diagnosis": "Severe rheumatic mitral stenosis in pregnancy with lung oedema",
   "patient": "Woman, 22 years, 48 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Pulse": "138",
    "BP": "104/68",
    "SpO2": "86%",
    "RR": "36"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Blood is held up behind a narrow valve and floods her lungs."
   },
   "objectives": [
    {
     "t": "Find the narrowed valve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat with rate, not only with water tablets",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan pregnancy and prevention",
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
   "intro": "<p>At <b>26 weeks</b> of pregnancy she <b>cannot lie flat</b> and coughs <b>pink froth</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Childhood illness, breath before pregnancy, palpitations, blood in sputum, stroke, injections, leg swelling, fever",
       "a": "<b>At nine, fever and joint pain for weeks; breathless on hills for two years; heart racing since last night; monthly injections stopped at 14; no fever now.</b>",
       "k": "key",
       "min": 1,
       "why": "Rheumatic fever at nine. The injections that would have protected her stopped at 14.",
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
       "t": "Neck veins, heart sounds lying on the left side, rhythm, lungs, legs, baby's heart",
       "a": "<b>Loud first sound; low rumble at the apex between beats; regular fast pulse; wet lungs to the top; legs slightly swollen; baby's heart 150.</b>",
       "k": "key",
       "min": 1,
       "why": "The rumble is soft and low. Turn her to the left, and use the bell.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and echo",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fast normal rhythm; valve area 0.9 cm²; no clot seen; pump function normal.</b>",
       "k": "key",
       "why": "Severe is 1.5 cm² or less. The pump is fine: the door is too small.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray with the belly shielded, blood count, thyroid",
       "tier": 1,
       "tat": 25,
       "a": "<b>Lung oedema; haemoglobin 8.6 g/dL; thyroid normal.</b>",
       "k": "key",
       "why": "Anaemia makes the heart run faster.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why now",
     "q": "Her valve was tight for years. Why does she drown now?",
     "sec": "populations",
     "teach": "Pregnancy brings up to half as much blood again (STANDARD) and a faster pulse. A fast heart leaves too little time to empty through the narrow valve.",
     "options": [
      {
       "t": "More blood and a faster heart, through the same narrow door",
       "ok": true,
       "why": "Time between beats is what she lacks.",
       "ref": "Mitral stenosis chapter, populations; blood volume STANDARD"
      },
      {
       "t": "The baby presses on her lungs",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That does not cause pink froth."
      },
      {
       "t": "A new heart attack",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The pump works normally, and she is 22."
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "No fever, and froth on both sides."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "scenarios",
     "teach": "Sit up, oxygen or CPAP, furosemide IV, and slow the heart with a beta-blocker (metoprolol; dose with a specialist, STANDARD). Clot prevention.",
     "options": [
      {
       "t": "Sit her up, and give oxygen or CPAP",
       "ok": true,
       "why": "It lifts her oxygen at once.",
       "ref": "Mitral stenosis chapter, scenarios; CPAP STANDARD"
      },
      {
       "t": "Furosemide IV",
       "ok": true,
       "why": "It takes water off the lungs.",
       "ref": "Mitral stenosis chapter, scenarios"
      },
      {
       "t": "A beta-blocker, to slow the heart",
       "ok": true,
       "why": "A slower heart has time to empty through the valve.",
       "ref": "Mitral stenosis chapter, scenarios and glance"
      },
      {
       "t": "One litre of saline, as she is pregnant",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would drown her flooded lungs."
      },
      {
       "t": "Salbutamol by nebuliser",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It speeds up the heart still more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not enough",
     "q": "After two days of good treatment she still cannot lie flat. What is the next step?",
     "sec": "populations",
     "teach": "Balloon valvotomy: a balloon opens the valve through a leg vein, with the baby shielded. Best at an experienced centre after 20 weeks (STANDARD).",
     "options": [
      {
       "t": "Transfer for balloon opening of the valve, during the pregnancy",
       "ok": true,
       "why": "It opens the door without open-heart surgery.",
       "ref": "Mitral stenosis chapter, populations and Bhutan note"
      },
      {
       "t": "Wait for the birth",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Labour is the most dangerous time for her."
      },
      {
       "t": "A caesarean at 26 weeks today, as the first choice",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is dangerous for her, and the baby is far too small."
      },
      {
       "t": "More and more furosemide until she faints",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A dry mother starves the baby of blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Irregular",
     "q": "Another woman with this valve has atrial fibrillation, and takes rivaroxaban. She is not pregnant. What do you change?",
     "sec": "scenarios",
     "teach": "Rheumatic mitral stenosis + AF: warfarin (INR 2–3), not a DOAC. More strokes occurred with the DOAC. In pregnancy, warfarin needs a specialist plan (STANDARD).",
     "options": [
      {
       "t": "Change to warfarin, INR 2–3",
       "ok": true,
       "why": "In this one valve disease, warfarin protects better.",
       "ref": "Mitral stenosis chapter, glance and scenarios"
      },
      {
       "t": "Continue: the newer drug is always better",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Here it brought more strokes and deaths."
      },
      {
       "t": "Aspirin alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It prevents too few strokes."
      },
      {
       "t": "Nothing, if her pulse is slow",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A clot can form at any rate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Years ahead",
     "q": "What would have prevented all this, and is still needed now?",
     "sec": "glance",
     "teach": "Benzathine penicillin by injection every 3–4 weeks (STANDARD), for years. Also: family planning, and repair before the next pregnancy.",
     "options": [
      {
       "t": "Regular benzathine penicillin injections, and planning before another pregnancy",
       "ok": true,
       "why": "Each new attack scars the valve further.",
       "ref": "Mitral stenosis chapter, glance and pearls; interval STANDARD"
      },
      {
       "t": "Avoiding cold water",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Rheumatic fever follows a throat infection, not cold."
      },
      {
       "t": "Steroids every winter",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They do not prevent rheumatic fever."
      },
      {
       "t": "Nothing could have helped",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The injections could have."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Breathless in pregnancy with a childhood of joint fever: echo now.</b></li><li>A slow heart empties through a narrow valve: beta-blocker, furosemide, oxygen.</li><li>Not better: balloon.</li><li>With AF: warfarin, not a DOAC. Never stop penicillin.</li></ul>"
  });

  add({
   "id": "new-mother-day-ten-27f",
   "chapter": "peripartum-cardiomyopathy",
   "chapterTitle": "Peripartum cardiomyopathy (PPCM)",
   "title": "'All new mothers are tired'",
   "teaser": "Ten days after birth, a 27-year-old woman cannot climb one flight of stairs. At night she wakes gasping. The neighbours say that all new mothers are tired.",
   "specialty": "Cardiology / Obstetrics",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listen to the New Mother",
   "diagnosis": "Heart failure after childbirth (peripartum cardiomyopathy)",
   "patient": "Woman, 27 years, 54 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "124",
    "BP": "106/70",
    "SpO2": "89%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart pumps less than half of what it should."
   },
   "objectives": [
    {
     "t": "Tell tired from dangerous",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat heart failure while breastfeeding",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Speak about the next pregnancy",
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
   "intro": "<p><b>Ten days after having twins</b> she wakes at night <b>gasping for air</b>, and her legs are swollen to the knees.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, pressure in pregnancy, breath lying down, chest pain, one-sided leg pain, fever, heart disease before, breastfeeding, plans",
       "a": "<b>Twins; high pressure in the last month; sleeps upright; cough at night; both legs swollen; no fever; heart was well before; breastfeeding; wants four children.</b>",
       "k": "key",
       "min": 1,
       "why": "Twins and high pressure raise the risk. Waking to gasp is never normal tiredness.",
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
       "t": "Neck veins, heart, lungs, legs, belly, temperature",
       "a": "<b>Neck veins high; a third heart sound; crackles in both lungs; pitting swelling of both legs; womb firm; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "The third sound means that a weak heart is overfilled.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Echo",
       "tier": 1,
       "tat": 30,
       "a": "<b>Pump function 25%; large left ventricle; no clot; valves normal.</b>",
       "k": "key",
       "why": "Below 45%, late in pregnancy or within months after birth, with no other cause.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin, blood count, thyroid",
       "tier": 1,
       "tat": 30,
       "a": "<b>Fast; troponin slightly raised; haemoglobin 10.4 g/dL; thyroid normal.</b>",
       "k": "key",
       "why": "They look for other causes: a heart attack, anaemia, the thyroid.",
       "sec": "invest"
      },
      {
       "t": "D-dimer or CT for a lung clot",
       "tier": 2,
       "tat": 40,
       "a": "<b>CT: no clot; fluid in the lungs.</b>",
       "k": "key",
       "why": "D-dimer is often high after birth, so go straight to the picture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Pump function 25%, normal valves, a healthy heart before. What is it?",
     "sec": "glance",
     "teach": "Peripartum cardiomyopathy: last month of pregnancy to 5 months after birth, pump under 45%, no other cause.",
     "options": [
      {
       "t": "Heart failure caused by pregnancy and birth (peripartum cardiomyopathy)",
       "ok": true,
       "why": "The timing, the weak pump and the missing other causes fit.",
       "ref": "Peripartum cardiomyopathy chapter, glance"
      },
      {
       "t": "Normal tiredness of a new mother",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Oxygen of 89% is not tiredness."
      },
      {
       "t": "Asthma",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not weaken the pump."
      },
      {
       "t": "A clot in the lung",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The CT looked for one and shows none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What do you give in the first hour?",
     "sec": "manage",
     "teach": "Sit up, oxygen, furosemide 40 mg IV (dose STANDARD), GTN if the pressure allows. Shock: specialist centre; avoid dobutamine if possible.",
     "options": [
      {
       "t": "Sit her up, oxygen, and furosemide 40 mg IV",
       "ok": true,
       "why": "It takes the water from her lungs.",
       "ref": "Peripartum cardiomyopathy chapter, manage; dose STANDARD"
      },
      {
       "t": "A litre of saline, for her milk",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would flood her lungs."
      },
      {
       "t": "A high dose of beta-blocker now",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A failing wet heart can stop. Start low, when she is dry."
      },
      {
       "t": "Rest at home, with review in six weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She could die at home this week."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets",
     "q": "She is breastfeeding. Which heart tablets are suitable?",
     "sec": "manage",
     "teach": "After birth: enalapril + metoprolol, both acceptable in breastfeeding; add spironolactone, a diuretic. During pregnancy: NO enalapril — hydralazine + nitrate instead.",
     "options": [
      {
       "t": "Enalapril and metoprolol, started low",
       "ok": true,
       "why": "Very little passes into the milk.",
       "ref": "Peripartum cardiomyopathy chapter, manage and populations"
      },
      {
       "t": "None: the babies come first",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Two babies need a living mother."
      },
      {
       "t": "Enalapril would be right in pregnancy as well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can destroy the baby's kidneys before birth."
      },
      {
       "t": "Only vitamins and iron",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They do not treat a failing pump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bromocriptine",
     "q": "The specialist suggests bromocriptine. What must be thought of?",
     "sec": "manage",
     "teach": "It may help the heart recover (weak evidence). It stops the milk, and raises the clot risk, so give an anticoagulant with it. The choice is hers.",
     "options": [
      {
       "t": "It stops her milk, and needs a blood thinner with it: discuss it with her",
       "ok": true,
       "why": "Clots form easily after birth and in a weak heart.",
       "ref": "Peripartum cardiomyopathy chapter, manage"
      },
      {
       "t": "It increases the milk",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It does the opposite: the milk stops."
      },
      {
       "t": "It replaces all the other tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is only an addition to heart treatment."
      },
      {
       "t": "It is safe without a blood thinner",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Strokes and heart attacks have happened."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The future",
     "multi": true,
     "q": "What do you tell her before she goes home? Select all.",
     "sec": "scenarios",
     "teach": "Repeat echo. Reliable contraception now. A weak pump and a new pregnancy can kill. Even after recovery the risk is higher. Do not stop tablets alone.",
     "options": [
      {
       "t": "Another pregnancy could be deadly while the pump is weak",
       "ok": true,
       "why": "If it stays below normal, advise against it.",
       "ref": "Peripartum cardiomyopathy chapter, glance and scenarios"
      },
      {
       "t": "Reliable contraception before she leaves",
       "ok": true,
       "why": "The next pregnancy may start before the first visit.",
       "ref": "Peripartum cardiomyopathy chapter, pearls and Bhutan note"
      },
      {
       "t": "Repeat the echo, and do not stop the tablets by herself",
       "ok": true,
       "why": "Many hearts recover over months.",
       "ref": "Peripartum cardiomyopathy chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Nothing: do not frighten her",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She has the right to choose with open eyes."
      },
      {
       "t": "She caused it by working too hard",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is nobody's fault, and blame harms her."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A new mother who wakes gasping needs an echo, not advice to rest.</b></li><li>Oxygen, sit up, furosemide.</li><li>Enalapril after birth, never during pregnancy.</li><li>Talk about contraception before she goes home.</li></ul>"
  });

  add({
   "id": "the-heart-is-back-52m",
   "chapter": "post-cardiac-arrest-care",
   "chapterTitle": "Post-cardiac arrest care",
   "title": "The heart is back. Now what?",
   "teaser": "A 52-year-old man's heart has started again after 14 minutes. The team is relieved. He is still unconscious, on 100% oxygen, and he feels warm.",
   "specialty": "Critical care",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Next 72 Hours",
   "diagnosis": "After cardiac arrest from a heart attack",
   "patient": "Man, 52 years, 70 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "104",
    "BP": "82/50",
    "SpO2": "100%",
    "Temp": "38.1 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain can be injured a second time by what you do next."
   },
   "objectives": [
    {
     "t": "Protect the brain with simple numbers",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not predict too early",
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
   "intro": "<p>After <b>14 minutes of resuscitation his heart beats again</b>. He does not wake up.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the collapse, time to first compressions, rhythm, shocks, drugs, past illness",
       "a": "<b>Chest pain for an hour; compressions within two minutes; three shocks; adrenaline twice; smoker.</b>",
       "k": "key",
       "min": 1,
       "why": "Compressions within two minutes give his brain a real chance.",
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
       "t": "Awareness, pupils, breathing, chest, skin, jerks",
       "a": "<b>No response to voice; pupils small, react to light; some own breaths; chest equal; no jerking.</b>",
       "k": "key",
       "min": 1,
       "why": "Record this now. But do not judge the future by it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG as soon as the heart beats",
       "tier": 1,
       "tat": 5,
       "a": "<b>ST rise in the front leads.</b>",
       "k": "key",
       "why": "A blocked heart artery caused the arrest.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, glucose, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Carbon dioxide 28 mmHg; glucose 262 mg/dL; potassium 3.4.</b>",
       "k": "key",
       "why": "Too low carbon dioxide narrows the arteries of the brain.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Numbers",
     "multi": true,
     "q": "Which numbers do you change now? Select all.",
     "sec": "glance",
     "teach": "SpO₂ 94–98%, normal carbon dioxide, mean pressure 65 or more, glucose 7.8–10 mmol/L (140–180 mg/dL), no fever.",
     "options": [
      {
       "t": "Turn the oxygen down to SpO₂ 94–98%",
       "ok": true,
       "why": "100% for hours harms the injured brain.",
       "ref": "Post-arrest chapter, glance and pearls"
      },
      {
       "t": "Raise the mean pressure to at least 65, with noradrenaline",
       "ok": true,
       "why": "82/50 is a mean of about 61: (82 + 2 × 50) ÷ 3.",
       "ref": "Post-arrest chapter, glance"
      },
      {
       "t": "Slow the breathing machine, so that carbon dioxide becomes normal",
       "ok": true,
       "why": "At 28 mmHg the brain gets too little blood.",
       "ref": "Post-arrest chapter, manage"
      },
      {
       "t": "Keep 100% oxygen, to be safe",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "More oxygen is not safer for his brain."
      },
      {
       "t": "Bring the glucose down to 70 mg/dL",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Low sugar injures the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heat",
     "q": "His temperature is 38.1 °C. What is the goal?",
     "sec": "glance",
     "teach": "Prevent fever: 37.5 °C or less for at least 72 hours. Routine deep cooling (32–34 °C) is no longer advised.",
     "options": [
      {
       "t": "Keep him at or below 37.5 °C for at least 72 hours",
       "ok": true,
       "why": "Fever feeds the brain injury. Paracetamol and cooling.",
       "ref": "Post-arrest chapter, glance"
      },
      {
       "t": "Cool everyone to 30 °C",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It brings bad rhythms and bleeding."
      },
      {
       "t": "Leave the fever: it helps healing",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fever worsens the brain injury."
      },
      {
       "t": "Warm him with blankets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would raise the fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "The ECG shows ST rise. What does he need?",
     "sec": "scenarios",
     "teach": "Open the artery: emergency angiography. No angiography in reach: discuss clot-dissolving treatment; long, injuring compressions raise the bleeding risk (STANDARD).",
     "options": [
      {
       "t": "Emergency opening of the heart artery: call the centre now",
       "ok": true,
       "why": "The cause is still there, and it can stop the heart again.",
       "ref": "Post-arrest chapter, scenarios"
      },
      {
       "t": "Wait until he wakes up",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The heart muscle dies in the meantime."
      },
      {
       "t": "Nothing: the heart is beating again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The artery is still closed."
      },
      {
       "t": "A daily lidocaine drip for a week",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not open an artery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "On day 2 he is still unconscious. The son asks, 'Shall we stop?' What do you answer?",
     "sec": "scenarios",
     "teach": "Too early. Judge no sooner than 72 hours, without sedatives, with several tests together (examination, EEG, scan). Early guesses become true because care is stopped.",
     "options": [
      {
       "t": "'It is too early to know. We will look carefully, with several tests, from day 3 on'",
       "ok": true,
       "why": "Some who wake well are still unconscious on day 2.",
       "ref": "Post-arrest chapter, scenarios and pearls"
      },
      {
       "t": "'There is no hope'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "You cannot know that yet, and it could cost his life."
      },
      {
       "t": "'He will surely be perfect'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "You cannot promise that either."
      },
      {
       "t": "'Decide yourself'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The family needs guidance, not a burden."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He wakes",
     "q": "He wakes on day 5, and knows his son. What still matters before and after discharge?",
     "sec": "manage",
     "teach": "Heart treatment, echo, whether he needs a defibrillator, memory and mood checks, rehabilitation, family support, family CPR training.",
     "options": [
      {
       "t": "Check memory and mood, treat the heart, and plan rehabilitation with the family",
       "ok": true,
       "why": "Many survivors have hidden memory trouble and sadness.",
       "ref": "Post-arrest chapter, manage and complications"
      },
      {
       "t": "Nothing: he survived",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Survival is the start of the way back."
      },
      {
       "t": "Forbid all movement for a year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Rehabilitation is gradual activity."
      },
      {
       "t": "Stop aspirin, as he is well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It protects the artery that was opened."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After the heart returns: oxygen 94–98%, mean pressure 65, normal CO₂, no fever.</b></li><li>ECG at once: ST rise = open the artery.</li><li>No fever above 37.5 °C for 72 hours.</li><li>No verdict before 72 hours.</li></ul>"
  });
})();
