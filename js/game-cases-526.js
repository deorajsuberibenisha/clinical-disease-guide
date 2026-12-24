/* Clinical Quest cases, set 526 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: normal is not always normal.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-normal-gap-68f",
   "chapter": "metabolic-acidosis",
   "chapterTitle": "Metabolic acidosis",
   "title": "Three normal numbers",
   "teaser": "Gap 12: normal. Carbon dioxide 40: normal. Breathing 16: normal. Three normal numbers in a woman whose blood has a pH of 7.16. All three are lying, and each has its own reason.",
   "specialty": "Emergency / Intensive care",
   "hue": 172,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Lying Numbers",
   "diagnosis": "Lactic acidosis with metformin and kidney failure, plus loss of bicarbonate, in a tiring patient",
   "patient": "Woman, 68 years, 46 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "RR": "16",
    "BP": "94/56",
    "Pulse": "112",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With this acid she ought to be panting. That she breathes quietly does not mean calm. It means that she can no longer do it."
   },
   "objectives": [
    {
     "t": "Correct the gap for albumin",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calculate the breathing that OUGHT to be",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause and catch her in time",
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
   "intro": "<p>For three weeks she has <b>had diarrhoea and hardly eaten</b>. She has <b>diabetes and goes on taking her tablets faithfully</b>. Today she is <b>drowsy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Diarrhoea, how much; urine; which tablets (METFORMIN, water tablet, ACE blocker, painkillers, aspirin); home-brewed alcohol, sight; fever; breath, muscle strength; kidney before; food, weight",
       "a": "<b>8 stools a day; no urine since last night; metformin 1 g twice daily until this morning, enalapril, ibuprofen; no alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "Three tablets that dry kidneys do not bear.",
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
       "t": "Depth of breathing, count for one minute; awake?; refill, dryness; belly; swelling; muscles; fever",
       "a": "<b>16 shallow breaths; opens her eyes to voice; refill 5 seconds; both ankles swollen; arms like sticks.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen though dry: there is hardly any albumin.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.16; HCO₃ 14; CO₂ 40 mmHg.</b>",
       "k": "key",
       "why": "Expected CO₂ = 1.5 × 14 + 8 = 29 (± 2). She has 40.",
       "sec": "invest"
      },
      {
       "t": "Sodium, chloride, potassium, albumin",
       "tier": 1,
       "tat": 10,
       "a": "<b>134; 108; 3.1 mmol/L; albumin 1.8 g/dL (normal 4).</b>",
       "k": "key",
       "why": "Gap = 134 − 108 − 14 = 12. Corrected: 12 + 2.5 × (4 − 1.8) = 17.5.",
       "sec": "invest"
      },
      {
       "t": "Lactate, ketones, glucose",
       "tier": 1,
       "tat": 5,
       "a": "<b>7.0 mmol/L; 0.4; 142 mg/dL.</b>",
       "k": "key",
       "why": "So the hidden acid has a name.",
       "sec": "invest"
      },
      {
       "t": "Creatinine (earlier 1.0)",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.9 mg/dL.</b>",
       "k": "key",
       "why": "Metformin leaves only through the kidney.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the kidneys; blood cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>No blockage; taken.</b>",
       "k": "key",
       "why": "Never blame metformin alone: look for sepsis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First lie",
     "q": "The gap is 12, 'normal'. What is wrong with that?",
     "sec": "glance",
     "teach": "Albumin is part of the normal gap. Correct: + 2.5 for every 1 g/dL (0.25 per 1 g/L) below 4. 12 + 5.5 = 17.5 = RAISED: lactate, ketones, poison, kidney.",
     "options": [
      {
       "t": "Her albumin is 1.8. Corrected the gap is 17.5: there is a hidden acid",
       "ok": true,
       "why": "In thin, ill people the gap deceives daily.",
       "ref": "Metabolic acidosis chapter, glance, invest, scenarios and pearls; factor STANDARD"
      },
      {
       "t": "Nothing: it is only the diarrhoea",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then lactate would not be 7."
      },
      {
       "t": "Chloride has been measured wrongly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is right, and tells of the diarrhoea."
      },
      {
       "t": "The gap is good for nothing",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is excellent, if one corrects it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Second lie",
     "q": "CO₂ is 40, 'normal', and she breathes 16 times. How do you judge this?",
     "sec": "glance",
     "teach": "Winter: CO₂ should be 1.5 × HCO₃ + 8 ± 2 = 27–31. 40 = second fault: BREATHING FAILS (weak, drowsy, low potassium). With 29 her pH would be 7.30. ICU, now.",
     "options": [
      {
       "t": "It ought to be about 29. At 40 her breathing is failing: she belongs in intensive care now",
       "ok": true,
       "why": "A normal CO₂ in a sour patient is an alarm.",
       "ref": "Metabolic acidosis chapter, glance"
      },
      {
       "t": "Good, her lungs are healthy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her muscles are at the end."
      },
      {
       "t": "She is calm, let her sleep",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "From this sleep she might not wake up."
      },
      {
       "t": "Give morphine for her restlessness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would take away the last breaths."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two causes",
     "q": "The gap has risen by 5–6, but bicarbonate has fallen by 10. What does that tell you?",
     "sec": "glance",
     "teach": "Rise of gap ÷ fall of HCO₃: ~1–2 = one acid; under ~0.8–1 = ALSO loss of bicarbonate (diarrhoea, saline); over 2 = also alkalosis (vomiting).",
     "options": [
      {
       "t": "There are two at once: lactate, and loss of bicarbonate with the stool",
       "ok": true,
       "why": "Both have a cause, and both can be treated.",
       "ref": "Metabolic acidosis chapter, glance and ddx; limits STANDARD"
      },
      {
       "t": "A mistake in calculation",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It fits her story exactly."
      },
      {
       "t": "That she has vomited",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Vomiting would RAISE bicarbonate."
      },
      {
       "t": "Nothing useful",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It explains why one fluid suits her and another does not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you do in the first hour?",
     "sec": "manage",
     "teach": "STOP metformin, enalapril, ibuprofen. Ringer's/balanced fluid 250–500 mL steps (not litres of 0.9% saline: more chloride). Potassium BEFORE bicarbonate/insulin (3.1 → falls). Cultures + antibiotic. Mask/tube EARLY: then breathe FAST enough. Dialysis: lactate over 15–20, pH ≤ 7.0–7.1, or no improvement.",
     "options": [
      {
       "t": "Stop the three tablets, balanced fluid in small steps, potassium, antibiotic after cultures, help her breathing, and inform the dialysis team",
       "ok": true,
       "why": "The cause is treated, not the number.",
       "ref": "Metabolic acidosis chapter, manage and pearls; dialysis limits STANDARD"
      },
      {
       "t": "Six litres of 0.9% saline",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It adds chloride, and even more acid."
      },
      {
       "t": "Bicarbonate quickly, then see",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Potassium would fall from 3.1, and CO₂ would rise."
      },
      {
       "t": "A further metformin tablet, sugar is important",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Metformin is part of the acid problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "multi": true,
     "q": "She recovers after two dialysis sessions. What prevents a repeat? Select all.",
     "sec": "scenarios",
     "teach": "Sick-day rule: diarrhoea/vomiting/not eating: PAUSE metformin, ACE blocker/ARB, water tablet, SGLT2, NSAID; restart 24–48 h after eating well. Metformin: eGFR under 30 never, 30–45 max 1 g/day. Kidney check. Food!",
     "options": [
      {
       "t": "A rule on paper: with diarrhoea or vomiting pause these tablets, and come if it lasts longer than a day",
       "ok": true,
       "why": "Obedience nearly killed her: nobody had told her.",
       "ref": "Metabolic acidosis chapter, Bhutan note (metformin); sick-day rule STANDARD"
      },
      {
       "t": "No ibuprofen any more, and metformin only according to kidney function",
       "ok": true,
       "why": "Her kidney decides over the dose.",
       "ref": "Metabolic acidosis chapter, causes; eGFR limits STANDARD"
      },
      {
       "t": "Look for the cause of three weeks' diarrhoea and the low albumin",
       "ok": true,
       "why": "Otherwise it begins again in a month.",
       "ref": "Metabolic acidosis chapter, ddx and manage; STANDARD"
      },
      {
       "t": "Metformin is a poison, forbid it to all",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "For healthy kidneys it is a very good drug."
      },
      {
       "t": "Drink 5 litres of water a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without salt it makes her blood too thin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low albumin hides acid: add 2.5 to the gap for each 1 g/dL.</b></li><li>Expected CO₂ = 1.5 × HCO₃ + 8. 'Normal' CO₂ in acidosis: breathing is failing.</li><li>Balanced fluid, potassium before bicarbonate, treat the cause.</li><li>Diarrhoea: pause metformin, ACE blocker, water tablet, ibuprofen.</li></ul>"
  });

  add({
   "id": "he-feels-perfectly-well-52m",
   "chapter": "mitral-valve-prolapse",
   "chapterTitle": "Mitral valve prolapse (MVP)",
   "title": "He feels perfectly well",
   "teaser": "He climbs to the monastery every Sunday. No complaints. The murmur has been known for years: 'We'll operate when you get breathless.' His heart cannot wait that long. It has already begun to pay.",
   "specialty": "Cardiology",
   "hue": 342,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Do Not Wait for Breathless",
   "diagnosis": "Severe mitral regurgitation from prolapse, without symptoms",
   "patient": "Man, 52 years, 71 kg",
   "setting": "National referral hospital clinic",
   "vitals": {
    "Pulse": "74",
    "BP": "128/76",
    "SpO2": "97%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a leaking heart 59% is not normal. Whoever waits for breathlessness operates on a heart that no longer recovers."
   },
   "objectives": [
    {
     "t": "Read a 'normal' number correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the triggers before symptoms",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm the many, find the few",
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
   "intro": "<p>He comes to <b>his yearly check, feels well and strong</b>. On the paper his pump function is <b>'normal: 59%'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Honestly compared with two years ago: pace, same companions, breaks?; palpitations, fainting; breath at night; fever, tooth treatment; rheumatic fever as a child; family: sudden death, Marfan; his wife's view",
       "a": "<b>'Well.' His wife: 'You used to wait at the top for the others. Now they wait for you.' No fainting.</b>",
       "k": "key",
       "min": 1,
       "why": "People slow down without noticing. Ask those who climb with them.",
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
       "t": "Click and murmur: lying, standing, squatting; where to; apex beat; lungs, veins; rhythm; tall, long fingers, joints",
       "a": "<b>Blowing murmur through the whole beat, to the armpit; apex shifted outwards; rhythm regular.</b>",
       "k": "key",
       "min": 1,
       "why": "Only a click with a late murmur: usually mild. The whole beat: severe.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound, with NUMBERS",
       "tier": 1,
       "tat": 30,
       "a": "<b>Back leaflet slips far, a chord torn; leak severe; pump 59%; smallest inner size 42 mm (last year 37).</b>",
       "k": "key",
       "why": "Limits: pump 60% or less, OR inner size 40 mm or more. He has both.",
       "sec": "invest"
      },
      {
       "t": "ECG, 24-hour ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Regular; few extra beats.</b>",
       "k": "key",
       "why": "New atrial fibrillation would be another trigger.",
       "sec": "invest"
      },
      {
       "t": "Exercise test",
       "tier": 2,
       "tat": 30,
       "a": "<b>Pressure in the lung rises clearly, he stops earlier than his age allows.</b>",
       "k": "key",
       "why": "'No symptoms' has just become doubtful.",
       "sec": "invest"
      },
      {
       "t": "NT-proBNP",
       "tier": 1,
       "tat": 10,
       "a": "<b>Four times normal.</b>",
       "k": "key",
       "why": "The heart admits what he does not.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "59 percent",
     "q": "'Pump 59%: normal.' Why is this not true for him?",
     "sec": "glance",
     "teach": "Leak = easy way out (into the atrium): a healthy heart would show 65–75%. 60% or less = muscle already ill. Inner size at the end of the beat 40 mm+ = the same.",
     "options": [
      {
       "t": "Part of the blood goes backwards without effort. With such a leak a healthy heart would show over 60%",
       "ok": true,
       "why": "He has a hidden weakness, covered by the leak.",
       "ref": "MVP chapter, glance and invest; explanation STANDARD"
      },
      {
       "t": "It is true, over 55% is normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For a valve that closes it would be."
      },
      {
       "t": "The machine has measured wrongly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The other number says the same."
      },
      {
       "t": "Only the murmur counts",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It can even become quieter as things get worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When",
     "q": "He has no complaints. When must one refer him?",
     "sec": "glance",
     "teach": "SEVERE primary leak + ONE of: symptoms; pump ≤ 60%; inner size ≥ 40 mm; atrial fibrillation; high lung pressure. Then repair within weeks–months. Not every leak: only the severe one.",
     "options": [
      {
       "t": "Now: pump at or below 60% and inner size over 40 mm are enough, even without complaints",
       "ok": true,
       "why": "The date is set by the ultrasound, not by the breath.",
       "ref": "MVP chapter, glance, Bhutan note, manage and scenarios"
      },
      {
       "t": "As soon as he gets breathless",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the muscle would not recover."
      },
      {
       "t": "Never: he is well",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is well AT THE MOMENT."
      },
      {
       "t": "When pump function is under 30%",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Then many surgeons would decline."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Repair or new",
     "q": "What do you ask the surgeon for?",
     "sec": "manage",
     "teach": "REPAIR rather than new valve: longer life, no lifelong warfarin; in a centre that does many. Mechanical: warfarin for life. Chord torn at the back leaflet = best repairable. Coronaries checked before.",
     "options": [
      {
       "t": "Repair his own valve, in a centre with much experience",
       "ok": true,
       "why": "His own tissue, without warfarin.",
       "ref": "MVP chapter, glance and manage; advantages STANDARD"
      },
      {
       "t": "A mechanical valve straight away",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It means warfarin for life, up in the mountains."
      },
      {
       "t": "Balloon it open",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is not narrow, it leaks."
      },
      {
       "t": "Enalapril instead of an operation",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Tablets do not close a torn leaflet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tooth",
     "q": "Before the operation a tooth must be pulled. The colleague writes: 'Antibiotic before it, because of the prolapse.' What do you say?",
     "sec": "pearls",
     "teach": "Prolapse/leak alone: NO antibiotic before dental work. YES: artificial valve/ring, earlier endocarditis, certain congenital faults. More important: clean teeth. AFTER his repair with a ring: yes.",
     "options": [
      {
       "t": "Not needed for prolapse alone. After the repair with a ring: yes. Healthy teeth matter always",
       "ok": true,
       "why": "The rule is short, if one knows who it is for.",
       "ref": "MVP chapter, pearls; indications STANDARD"
      },
      {
       "t": "Yes, for a week",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It breeds resistant germs."
      },
      {
       "t": "Never pull a tooth in heart patients",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A rotten tooth is the greater danger."
      },
      {
       "t": "Yes, gentamicin by vein",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It costs hearing and kidneys for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two others",
     "multi": true,
     "q": "Next patients: a student with a click and fear, and a woman who has fainted. What is right? Select all.",
     "sec": "scenarios",
     "teach": "Click, no leak: harmless, 2–3% have it: reassure, sport yes, ultrasound every 3–5 years. RED: fainting, both leaflets, T waves upside down below, many extra beats, sudden death in the family: 24-h ECG, MRI, rhythm specialist.",
     "options": [
      {
       "t": "The student: explain, calm, sport allowed, ultrasound again in 3–5 years",
       "ok": true,
       "why": "Many are made ill only by the word 'heart fault'.",
       "ref": "MVP chapter, glance, scenarios and pearls"
      },
      {
       "t": "The woman who fainted with both leaflets affected and many extra beats: 24-hour ECG, MRI, rhythm specialist",
       "ok": true,
       "why": "The few in whom the prolapse is dangerous.",
       "ref": "MVP chapter, glance, invest and scenarios"
      },
      {
       "t": "In Bhutan always also ask about rheumatic fever: the ultrasound tells them apart",
       "ok": true,
       "why": "There the penicillin injections matter.",
       "ref": "MVP chapter, Bhutan note and ddx; prophylaxis STANDARD"
      },
      {
       "t": "Forbid both of them sport and children",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For the student this is wrong and cruel."
      },
      {
       "t": "Bisoprolol for everyone with a click",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Only if palpitations bother them."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Severe leak: operate by numbers, not by breathlessness.</b></li><li>Pump 60% or less, inner size 40 mm or more, atrial fibrillation, lung pressure.</li><li>Repair rather than replace. No antibiotic for prolapse alone.</li><li>A click without a leak: reassure.</li></ul>"
  });

  add({
   "id": "the-brown-paint-from-the-shop-23f",
   "chapter": "anogenital-warts",
   "chapterTitle": "Anogenital warts (condylomata acuminata)",
   "title": "The brown paint from the shop",
   "teaser": "She is ashamed, and has bought a brown paint that works 'overnight'. She holds the bottle in her hand and asks how often. Then she adds quietly: 'I'm in my fifth month.'",
   "specialty": "Women's health / Skin",
   "hue": 24,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Question First",
   "diagnosis": "Anogenital warts in pregnancy",
   "patient": "Woman, 23 years, 56 kg, 21 weeks pregnant",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "110/68",
    "Pulse": "84",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "What she is holding can harm her child. And one of these 'warts' could be something that needs penicillin."
   },
   "objectives": [
    {
     "t": "Ask one question before every wart paint",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell warts from syphilis",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away fear, not only warts",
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
   "intro": "<p>For six weeks <b>small growths, now like a cauliflower, and they bleed when she washes</b>. Her <b>husband works away and knows nothing of it</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pregnant? how many weeks; since when, growing, bleeding, pain; own treatment; rash, sore before; earlier smear, vaccination; HIV, syphilis test done?; partner; her fears; violence?",
       "a": "<b>21 weeks; nothing applied yet; HIV and syphilis test not done at the first visit; HPV vaccine in school.</b>",
       "k": "key",
       "min": 1,
       "why": "The vaccine protects best if it comes before the first contact, and against its types.",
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
       "t": "With a second woman, curtain, covered: all growths: rough or FLAT and moist?, colour, hard, ulcer; vagina, cervix, anus; groin nodes; palms, soles, mouth",
       "a": "<b>Eleven rough growths like cauliflower, soft; none flat; cervix free; palms clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Flat, broad, moist, grey: syphilis. Dark, hard, ulcer: tissue sample.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Syphilis and HIV test, hepatitis B, with her consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "It is compulsory in every pregnancy, and doubly so here.",
       "sec": "invest"
      },
      {
       "t": "Wart: normally no sample",
       "tier": 1,
       "tat": 2,
       "a": "<b>Typical: not needed.</b>",
       "k": "key",
       "why": "Sample if dark, hard, ulcerated, not healing, or HIV.",
       "sec": "invest"
      },
      {
       "t": "Smear of the cervix, if due",
       "tier": 1,
       "tat": 5,
       "a": "<b>Agreed for after the birth.</b>",
       "k": "key",
       "why": "Warts come from types 6 and 11, cancer mostly from others (16 and 18).",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The paint",
     "q": "The bottle says 'podophyllin'. What do you say?",
     "sec": "glance",
     "teach": "Pregnancy: NO podophyllin/podophyllotoxin (harms child), NO imiquimod (not recommended), no 5-FU. Allowed: freezing, trichloroacetic acid, cutting/burning. ALWAYS ask about pregnancy before.",
     "options": [
      {
       "t": "Please don't: it can harm the child. We will freeze them, that is safe",
       "ok": true,
       "why": "Good that you asked first.",
       "ref": "Anogenital warts chapter, glance, populations, scenarios and pearls"
      },
      {
       "t": "Once a week is enough",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Even small amounts are absorbed, and are poisonous."
      },
      {
       "t": "Take imiquimod in its place",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is not recommended in pregnancy."
      },
      {
       "t": "Only on the outside, thickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It can be absorbed through the skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alike",
     "q": "In the next patient the 'warts' are flat, broad, moist and grey. What do you do before any treatment?",
     "sec": "ddx",
     "teach": "Condylomata LATA = second stage of SYPHILIS, full of germs. Test (both kinds), palms/soles, HIV. Benzathine penicillin 2.4 million units IM once (allergy + pregnant: desensitise). Freezing would hide it.",
     "options": [
      {
       "t": "A syphilis test, and look at palms and mouth: penicillin will make them disappear",
       "ok": true,
       "why": "Two illnesses, one word, quite another treatment.",
       "ref": "Anogenital warts chapter, ddx and pearls; penicillin dose STANDARD"
      },
      {
       "t": "Freeze them away",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The germ goes on to the child, the heart and the brain."
      },
      {
       "t": "Cortisone cream",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hides it, and it spreads."
      },
      {
       "t": "Cut them off at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is a general disease, not a growth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Eleven soft growths at 21 weeks. What do you offer?",
     "sec": "manage",
     "teach": "Freeze weekly (10–20 s, white edge), or TCA 80–90% drop by drop; pain relief. Many: cut/burn under local anaesthetic, best before 36 weeks. Not treating is allowed: many shrink after birth. After 4 sessions little effect: change.",
     "options": [
      {
       "t": "Freezing once a week, or small ones away under local anaesthetic. Waiting is allowed as well: many shrink after the birth",
       "ok": true,
       "why": "She may choose. That does her good.",
       "ref": "Anogenital warts chapter, manage and scenarios"
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Warts are no reason at all."
      },
      {
       "t": "Antibiotics for ten days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Warts come from a virus, not a bacterium."
      },
      {
       "t": "Burn them all at home with acid",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It leaves scars, and burns healthy skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Birth",
     "q": "She has read: 'Caesarean, or the child will choke on warts.' What is true?",
     "sec": "populations",
     "teach": "Caesarean only if growths BLOCK the way or would tear/bleed badly. Warts in the baby's voice box: very rare, and a caesarean does not reliably prevent it. Baby later hoarse/noisy breath: have a look. Breastfeeding: yes.",
     "options": [
      {
       "t": "She can give birth normally. A caesarean is needed only if they block the way or would bleed heavily",
       "ok": true,
       "why": "The feared disease in the child is very rare.",
       "ref": "Anogenital warts chapter, populations (vertical transmission) and manage; birth advice STANDARD"
      },
      {
       "t": "Caesarean in every case",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It brings her a certain wound against a tiny risk."
      },
      {
       "t": "No breastfeeding",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not pass through the milk."
      },
      {
       "t": "Separate the child after birth",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The newborn needs its mother."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What weighs on her",
     "multi": true,
     "q": "She weeps: 'So he has been unfaithful?' What do you tell her? Select all.",
     "sec": "presentation",
     "teach": "Virus sleeps for months–years: says NOTHING about who and when. Very frequent, harmless type, not cancer. Partner: look, tests, condom until gone (partial protection). Comes back in many in the first months: not her fault. HPV vaccine after birth if incomplete. Smear on schedule.",
     "options": [
      {
       "t": "'The virus can sleep for months and years. Nobody can say from whom or since when'",
       "ok": true,
       "why": "This sentence has saved many a marriage from a false accusation.",
       "ref": "Anogenital warts chapter, presentation; latency STANDARD"
      },
      {
       "t": "'These types do not turn into cancer, but go to your smear as usual'",
       "ok": true,
       "why": "Two different families of the same virus.",
       "ref": "Anogenital warts chapter, glance (types 6/11); STANDARD"
      },
      {
       "t": "'They may return in the first months. Then come back, it does not mean that you did anything wrong'",
       "ok": true,
       "why": "Whoever knows it doesn't despair.",
       "ref": "Anogenital warts chapter, manage; recurrence STANDARD"
      },
      {
       "t": "'Yes, he has certainly been unfaithful'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nobody on earth can know that."
      },
      {
       "t": "Ring her husband at once",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Only she decides who is told."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before every wart paint: are you pregnant? Podophyllin harms the child.</b></li><li>Flat, moist, grey 'warts': syphilis, penicillin.</li><li>Pregnancy: freeze, or cut, or wait. Normal birth possible.</li><li>The virus does not tell from whom or since when.</li></ul>"
  });

  add({
   "id": "waiting-for-the-creatinine-63f",
   "chapter": "contrast-associated-aki",
   "chapterTitle": "Contrast-associated acute kidney injury (CA-AKI)",
   "title": "Waiting for the creatinine",
   "teaser": "She is suffocating. The CT could tell why in ten minutes. But the radiographer says: 'First the creatinine.' It comes: eGFR 24. 'Then no contrast.' The rule was made to protect her, and is about to kill her.",
   "specialty": "Emergency / Kidney",
   "hue": 192,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Kidney or Life",
   "diagnosis": "Pulmonary embolism, with chronic kidney disease: contrast CT needed in spite of eGFR 24",
   "patient": "Woman, 63 years, 60 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "SpO2": "86%",
    "Pulse": "124",
    "BP": "104/66",
    "RR": "32"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A clot in the lung kills within hours. A kidney mostly recovers from contrast within days."
   },
   "objectives": [
    {
     "t": "Weigh a certain danger against a possible one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect whom it really helps",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do without the magic that does not work",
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
   "intro": "<p>Ten days after a hip operation she <b>suddenly became breathless, with a stab in the side</b>. She has had <b>weak kidneys from diabetes for years</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath, leg, blood spitting; since the operation: injections against clots?; kidney values before, urine; tablets: metformin, ibuprofen, water tablet, ACE blocker; earlier contrast: what happened?; allergy; heart; bleeding",
       "a": "<b>Creatinine 2.2 for a year, stable; ibuprofen for ten days; metformin 500 mg twice daily; no clot injections for four days.</b>",
       "k": "key",
       "min": 1,
       "why": "Ibuprofen is a greater danger for her kidney than the CT.",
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
       "t": "Legs, heart, lungs, veins; dry or overfilled; wound; urine output",
       "a": "<b>Left calf 4 cm thicker; lungs clear; a little dry; wound calm.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear lungs with 86%: the blood does not reach the air.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, blood gas, ultrasound at the bed (heart, leg veins)",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fast; PaO₂ 52; right heart enlarged; clot in the left groin vein.</b>",
       "k": "key",
       "why": "If CT is really impossible: a clot in the leg plus this heart is enough to treat.",
       "sec": "invest"
      },
      {
       "t": "CT angiography with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Large clots in both main lung arteries.</b>",
       "k": "key",
       "why": "Now one knows how much, and whether something else is there.",
       "sec": "invest"
      },
      {
       "t": "Creatinine at 48–72 hours",
       "tier": 1,
       "tat": 5,
       "a": "<b>2.2 → 2.6 → 2.3.</b>",
       "k": "key",
       "why": "A small bump which goes by itself.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rule",
     "q": "eGFR 24, very likely a clot in the lung. 'No contrast.' What do you say?",
     "sec": "scenarios",
     "teach": "Life-threatening + no equal alternative: CT NOW: clot, stroke, trauma, aorta, sepsis source. Do not even wait for creatinine. Meanwhile heparin (not enoxaparin full dose with eGFR 24). Risk of dialysis: small.",
     "options": [
      {
       "t": "We do it now: the clot can kill her today, the kidney will probably recover",
       "ok": true,
       "why": "One weighs, one does not merely obey.",
       "ref": "Contrast AKI chapter, glance, Bhutan note, scenarios and pearls"
      },
      {
       "t": "Wait until the kidney is better",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It has been like this for a year."
      },
      {
       "t": "No CT and no treatment",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This would be the worst of all choices."
      },
      {
       "t": "Dialyse first, then CT",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It costs hours, and protects nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "q": "What really protects her kidney, without delaying the CT?",
     "sec": "manage",
     "teach": "eGFR under 30 or acute kidney failure: 0.9% saline ~1 mL/kg/h = 60 mL/h before (as far as time allows) and 6–12 h after; urgent: 3 mL/kg = 180 mL in 1 h. Heart weak: less. Stop ibuprofen. Smallest contrast amount. eGFR 30+: nothing needed.",
     "options": [
      {
       "t": "Stop ibuprofen, little contrast, and 0.9% saline at about 60 mL an hour, as far as time allows, and afterwards",
       "ok": true,
       "why": "Simple salt water, no more and no less.",
       "ref": "Contrast AKI chapter, glance, manage; urgent schedule STANDARD"
      },
      {
       "t": "Acetylcysteine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Large trials: no benefit."
      },
      {
       "t": "Furosemide to flush it out",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It dries her out, and does harm."
      },
      {
       "t": "Four litres in two hours",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her strained right heart would fail."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Metformin",
     "q": "What do you do with metformin, for her and for the next patient (eGFR 65)?",
     "sec": "drugs",
     "teach": "eGFR under 30 or acute kidney failure: STOP, again after 48 h if stable (under 30 anyway not at all). eGFR 30+ and contrast by VEIN: carry on. Metformin does not harm the kidney: the danger is lactic acid if it fails.",
     "options": [
      {
       "t": "For her stop it, she should not have it below 30 anyway. For the next patient simply carry on",
       "ok": true,
       "why": "The same drug, two right answers.",
       "ref": "Contrast AKI chapter, manage, drugs and pearls"
      },
      {
       "t": "Stop it for everyone for a week",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then sugar goes wild without any reason."
      },
      {
       "t": "Go on for both",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With eGFR 24 lactic acid threatens."
      },
      {
       "t": "Double it for her, because of the stress",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With this kidney it would be dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood thinner",
     "q": "Clots proven, eGFR 24, 60 kg. Which start is safest?",
     "sec": "scenarios",
     "teach": "Unfractionated heparin: 80 U/kg = 4,800 U, then 18 U/kg/h = 1,080 U/h, aPTT: leaves without the kidney, quickly stopped (fresh wound!). Enoxaparin only 1 mg/kg ONCE a day = 60 mg. Never dabigatran. Later: apixaban carefully or warfarin.",
     "options": [
      {
       "t": "Unfractionated heparin: 4,800 units, then about 1,080 units an hour by blood test",
       "ok": true,
       "why": "It does not pile up, and with a bleeding it can be stopped.",
       "ref": "Contrast AKI chapter (scenario: PE, eGFR 25); heparin dosing STANDARD"
      },
      {
       "t": "Enoxaparin 60 mg twice daily",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For this kidney it is twice too much."
      },
      {
       "t": "Dabigatran",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It leaves almost only through the kidney."
      },
      {
       "t": "Nothing, she was operated on ten days ago",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "After ten days the clot is the greater danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else",
     "multi": true,
     "q": "Tomorrow's list. Which decisions are right? Select all.",
     "sec": "scenarios",
     "teach": "eGFR 40, planned CT, no other risk: no protection needed. Dialysis patient: contrast allowed, no extra session. Creatinine rises after WEEKS + blue toes: cholesterol crystals, not contrast. Every AKI after a CT: also look for sepsis, low pressure, ibuprofen.",
     "options": [
      {
       "t": "Planned CT with eGFR 40 and no other risk: go ahead without a drip",
       "ok": true,
       "why": "This saves beds and fluid.",
       "ref": "Contrast AKI chapter, glance and scenarios"
      },
      {
       "t": "A dialysis patient: contrast is allowed, without an additional dialysis",
       "ok": true,
       "why": "Her kidneys have nothing left to lose, only watch the fluid.",
       "ref": "Contrast AKI chapter, populations"
      },
      {
       "t": "Creatinine climbs three weeks after a heart catheter, blue toes: think of cholesterol crystals",
       "ok": true,
       "why": "The calendar excludes contrast.",
       "ref": "Contrast AKI chapter, ddx and scenarios"
      },
      {
       "t": "A stroke patient has to wait for the creatinine",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Two million nerve cells die each minute."
      },
      {
       "t": "Everyone over 60 gets no contrast",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then one misses what one could heal."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Danger to life: contrast CT now, without waiting for creatinine.</b></li><li>Protection only under eGFR 30 or with acute kidney failure: 0.9% saline.</li><li>No acetylcysteine, no furosemide. Stop ibuprofen.</li><li>eGFR 24: unfractionated heparin, not full-dose enoxaparin.</li></ul>"
  });

  add({
   "id": "the-colour-of-day-one-57m",
   "chapter": "stoma-care",
   "chapterTitle": "Stoma care and complications (colostomy, ileostomy)",
   "title": "The colour on day one",
   "teaser": "Yesterday he was given a new bowel opening. This morning a nurse lifts the bag and hesitates: 'Yesterday it was like the inside of a cheek. Today it is like a plum.' The round has already gone by.",
   "specialty": "Surgery / Nursing",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "She Lifted the Bag",
   "diagnosis": "Loss of blood supply to a new stoma",
   "patient": "Man, 57 years, 88 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Pulse": "108",
    "BP": "112/70",
    "Temp": "37.9 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If the dead part reaches under the belly wall, stool leaks into the belly. The difference is two centimetres."
   },
   "objectives": [
    {
     "t": "Read the colour of a stoma",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure how deep it goes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach him to live with it, not only to survive",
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
   "intro": "<p>20 hours after emergency surgery for a blocked bowel. He <b>complains little, he 'doesn't want to be a nuisance'</b>. <b>Nothing has come into the bag yet.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation: why, which bowel, tension, thick belly wall, vessels tied; since when dark (who saw it last, when?); pain; pressure-raising drugs, low pressure at night; bag cut-out tight?; diabetes, vessels, smoking; wind, nausea",
       "a": "<b>Belly wall 7 cm thick, 'a bit of tension'; pressure of 82 in the night for two hours; pink at 6 pm, plum at 6 am.</b>",
       "k": "key",
       "min": 1,
       "why": "Tension + low pressure + thick wall: the edge of the bowel starves.",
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
       "t": "Take the bag OFF, good light: colour, shine, warm, touch: does it bleed?; edge; belly hard?; cut-out",
       "a": "<b>Dark purple, dull, cold; does not bleed on a gentle prick; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen and pale red: normal in the first days.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Greased glass tube and torch: look inside",
       "tier": 1,
       "tat": 5,
       "a": "<b>Dark for 1.5 cm, below that pink and shining: border ABOVE the belly wall.</b>",
       "k": "key",
       "why": "The most important examination of the day, it costs a test tube.",
       "sec": "invest"
      },
      {
       "t": "Lactate, white cells, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.9; 13; 1.1.</b>",
       "k": "key",
       "why": "A dead bowel in the depth would drive lactate up.",
       "sec": "invest"
      },
      {
       "t": "Follow every 4–6 hours: photo and note of the depth",
       "tier": 1,
       "tat": 5,
       "a": "<b>Border unchanged for 24 hours.</b>",
       "k": "key",
       "why": "A photo is more honest than 'about as before'.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The colour",
     "q": "Which colour is normal, and which is an alarm?",
     "sec": "presentation",
     "teach": "NORMAL: red/pink, shiny, moist, bleeds a little when touched, swollen for weeks. ALARM: purple, brown, black, grey, dull, dry. Look every 4 h on day 1–2. TRANSPARENT bag!",
     "options": [
      {
       "t": "Red and shining like the inside of the mouth is normal. Purple, black or dull is an alarm: ring the surgeon now",
       "ok": true,
       "why": "The nurse has done everything right.",
       "ref": "Stoma care chapter, presentation and scenarios; intervals STANDARD"
      },
      {
       "t": "Dark is normal on the first day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Swollen, yes. Dark, never."
      },
      {
       "t": "A little blood on touching is an alarm",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is a good sign: blood is arriving."
      },
      {
       "t": "Only the smell counts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It comes when it is too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How deep",
     "q": "What must you find out in the next five minutes?",
     "sec": "scenarios",
     "teach": "Test tube/speculum + light: border ABOVE the belly wall (fascia): watch closely, may slough off, later narrow. BELOW the fascia, or hard belly, fever, lactate: theatre TODAY.",
     "options": [
      {
       "t": "How deep the dead part goes: glass tube and torch. If it goes under the belly wall, he must go to theatre today",
       "ok": true,
       "why": "Two centimetres decide over his belly.",
       "ref": "Stoma care chapter, scenarios; depth test STANDARD"
      },
      {
       "t": "What he had for breakfast",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He has had no breakfast at all."
      },
      {
       "t": "Which bag costs less",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Today it is not about the bag."
      },
      {
       "t": "Nothing, wait for tomorrow's round",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the belly could be full of stool."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "The border is above the belly wall. What do you do today?",
     "sec": "manage",
     "teach": "Pressure/fluid good, oxygen, stop/lower vasopressor, cut-out bigger (2–3 mm around), clear bag, check 4–6-hourly with photo. Surgeon informed + plan: 'if deeper → theatre at any hour'.",
     "options": [
      {
       "t": "Bring up his pressure and fluid, widen the cut-out, a clear bag, a photo every 4–6 hours, and agree with the surgeon when he comes at once",
       "ok": true,
       "why": "Watching is only treatment if one knows what one is waiting for.",
       "ref": "Stoma care chapter, presentation and scenarios; monitoring plan STANDARD"
      },
      {
       "t": "Warm it with a hot-water bottle",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It burns tissue without feeling."
      },
      {
       "t": "Heparin in full dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A fresh wound would bleed, and no clot is proven."
      },
      {
       "t": "Stick a covered bag over it, so that he doesn't see it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then nobody sees it turn black."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too much",
     "q": "Another patient: small-bowel stoma, 2.4 litres a day, thirsty. 'Drink plenty of water!' What do you say?",
     "sec": "manage",
     "teach": "Over 1.5 L/day: water/tea pulls salt out → even more. Total plain drinks to ~1 L, ORS 1 L in sips, loperamide 2–4 mg 30–60 min BEFORE meals, magnesium!, stop laxatives. Kidney up: drip.",
     "options": [
      {
       "t": "No: little plain water, instead ORS in sips, and loperamide half an hour before meals. Check sodium, magnesium and kidney",
       "ok": true,
       "why": "The more water he drinks, the more runs out.",
       "ref": "Stoma care chapter, glance, manage, scenarios and pearls; loperamide dose STANDARD"
      },
      {
       "t": "Yes, three litres of water",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It will be four litres in the bag tomorrow."
      },
      {
       "t": "Fruit juice in large amounts",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Sugar pulls water along with it."
      },
      {
       "t": "Drink nothing at all",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would be dry by evening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Living with it",
     "multi": true,
     "q": "It has healed. What must he be able to do and know before he goes home? Select all.",
     "sec": "manage",
     "teach": "Change the bag himself 3 × under supervision; cut-out fits; skin dry, no pain; what alarm is: dark, no stool + pain + vomiting, over 1.5 L, bulge that hurts. Spares for 4 weeks + who supplies. Work, travel, sex, prayer: possible: speak about it. Bulge when coughing: hernia → belt, not lifting.",
     "options": [
      {
       "t": "Change the bag himself three times while we watch",
       "ok": true,
       "why": "What he can do here he can do at home.",
       "ref": "Stoma care chapter, Bhutan note and manage; number STANDARD"
      },
      {
       "t": "Know the alarm signs, and have bags for four weeks",
       "ok": true,
       "why": "The next supply is a day's journey away.",
       "ref": "Stoma care chapter, Bhutan note and presentation; quantity STANDARD"
      },
      {
       "t": "Speak about work, closeness and temple visits: all of this is possible",
       "ok": true,
       "why": "He would not have asked, so we ask.",
       "ref": "Stoma care chapter; counselling STANDARD"
      },
      {
       "t": "Redness and burning skin are part of it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Usually the cut-out does not fit: that can be changed."
      },
      {
       "t": "Eat nothing solid any more",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He may soon eat almost everything."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Stoma: red and shiny is good. Purple, black, dull: surgeon now.</b></li><li>Glass tube and torch: how deep? Under the belly wall: theatre today.</li><li>Over 1.5 litres: ORS instead of water, loperamide before meals, magnesium.</li><li>Going home only when he can change the bag himself.</li></ul>"
  });
})();
