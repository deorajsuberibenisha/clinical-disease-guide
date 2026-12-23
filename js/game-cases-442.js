/* Clinical Quest cases, set 442 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: sick babies and children.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "statuschild-14kg-third-diazepam-phenytoin-dextrose",
   "chapter": "statusep-child",
   "chapterTitle": "Status Epilepticus in Children",
   "title": "The third dose of diazepam",
   "teaser": "A 3-year-old girl (14 kg) from Samtse has been convulsing for 22 minutes with a high fever. She has had rectal and then IV diazepam. A third dose is being drawn up, and phenytoin is being mixed in dextrose. No one has checked her glucose.",
   "specialty": "Paediatrics / Emergency",
   "hue": 280,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Doses, Then Move On",
   "diagnosis": "Febrile status epilepticus, with possible meningitis or cerebral malaria",
   "patient": "Girl, 3 (14 kg)",
   "setting": "District hospital, Samtse",
   "vitals": {
    "Temp": "39.8 °C",
    "SpO2": "88%",
    "Pulse": "172",
    "Time": "22 min"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The longer it lasts, the harder it is to stop and the more brain is lost."
   },
   "objectives": [
    {
     "t": "Follow the clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the next drug safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the cause",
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
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Convulsing for <b>22 minutes</b> after <b>two</b> benzodiazepine doses.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start time, drugs given, fever days, head injury, epilepsy, travel, drugs at home, vaccines",
       "a": "<b>Began 22 minutes ago; diazepam 7 mg rectal at 8 minutes and 4 mg IV at 14; fever 2 days; no epilepsy; lives near the border; no isoniazid at home.</b>",
       "k": "key",
       "min": 1,
       "why": "Two full doses have been given; border living makes malaria possible; isoniazid would need pyridoxine.",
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
       "t": "Airway, breathing, pupils, neck, fontanelle or rash, limbs, liver",
       "a": "<b>Saliva pooling; shallow breathing; both sides jerking; pupils equal; no rash; neck hard to judge while jerking.</b>",
       "k": "key",
       "min": 1,
       "why": "Shallow breathing warns against another benzodiazepine; the neck must be re-examined later.",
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
       "a": "<b>41 mg/dL.</b>",
       "k": "key",
       "why": "Low glucose both causes and follows a long convulsion.",
       "sec": "invest"
      },
      {
       "t": "Malaria RDT, sodium, calcium, gas, CBC, blood culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>RDT negative; Na 131; calcium normal; pH 7.14; WBC 21,000.</b>",
       "k": "key",
       "why": "These look for causes to treat; malaria is unlikely but repeat the test.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Glucose",
     "q": "Her glucose is 41 mg/dL. What do you give?",
     "sec": "manage",
     "teach": "Glucose is part of the first 5 minutes. 10% dextrose 2–5 mL/kg = 28–70 mL IV.",
     "options": [
      {
       "t": "10% dextrose 28–70 mL IV, and recheck in 10 minutes",
       "ok": true,
       "why": "2–5 mL/kg × 14 kg. This may stop the fit alone.",
       "ref": "Status epilepticus (child) chapter, 0–5 min"
      },
      {
       "t": "50% dextrose 50 mL as a push",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is far too strong for a child's vein and brain."
      },
      {
       "t": "Check it again after the phenytoin",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Low glucose is injuring her brain now."
      },
      {
       "t": "Honey in her mouth",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She would inhale it while convulsing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Third benzo?",
     "q": "She is still convulsing. What about the third diazepam?",
     "sec": "manage",
     "teach": "Two doses maximum, then a second-line drug at about 20 minutes. More benzodiazepine stops breathing, not the fit.",
     "options": [
      {
       "t": "No: move to the second-line drug now, and support her breathing",
       "ok": true,
       "why": "Two doses are the limit, and she breathes shallowly.",
       "ref": "Status epilepticus (child) chapter, 5 and 20 min"
      },
      {
       "t": "Give the third dose",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It could stop her breathing."
      },
      {
       "t": "Wait 15 minutes for the last dose to work",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "She is already past the 20-minute mark."
      },
      {
       "t": "Paracetamol, and wait for the fever to fall",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Lowering fever does not stop status."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Second line",
     "q": "Which second-line drug, and how?",
     "sec": "drugs",
     "teach": "Levetiracetam 40–60 mg/kg = 560–840 mg over 5–15 min; or phenytoin 20 mg/kg = 280 mg over 20 min in SALINE with ECG (it crystallises in dextrose).",
     "options": [
      {
       "t": "Levetiracetam 840 mg IV over 5–15 minutes; or phenytoin 280 mg in saline with ECG",
       "ok": true,
       "why": "60 × 14 = 840, and 20 × 14 = 280.",
       "ref": "Status epilepticus (child) chapter, 20 min and drugs"
      },
      {
       "t": "The phenytoin already mixed in dextrose",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It forms crystals in dextrose."
      },
      {
       "t": "Phenytoin 280 mg as a fast push",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Speed causes heart block and low pressure."
      },
      {
       "t": "Phenytoin 2.8 g",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still going",
     "q": "At 42 minutes she still convulses. What next?",
     "sec": "manage",
     "teach": "40 min: another second-line agent or phenobarbital 20 mg/kg (280 mg), then rapid sequence intubation with thiopental or ketamine, and a midazolam infusion in PICU.",
     "options": [
      {
       "t": "Prepare to intubate; phenobarbital 280 mg if not yet given, then anaesthetic and transfer to PICU",
       "ok": true,
       "why": "This is refractory status.",
       "ref": "Status epilepticus (child) chapter, 40 min"
      },
      {
       "t": "Transfer first and treat on arrival",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could stop breathing on the road."
      },
      {
       "t": "Repeat phenytoin every 10 minutes",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Repeated loading is toxic to the heart."
      },
      {
       "t": "Paralyse her so that the jerking stops, and nothing else",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The brain keeps convulsing unseen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "multi": true,
     "q": "The fit has stopped, and she is stable but drowsy. What now? Select all.",
     "sec": "invest",
     "teach": "Fever + long convulsion + drowsiness: treat as CNS infection: ceftriaxone (100 mg/kg/day = 1.4 g, STANDARD), aciclovir if encephalitis possible. LP when stable. Repeat malaria test.",
     "options": [
      {
       "t": "Ceftriaxone 1.4 g IV now, and aciclovir if encephalitis is possible",
       "ok": true,
       "why": "Do not wait for the lumbar puncture.",
       "ref": "Status epilepticus (child) chapter, management; dose STANDARD"
      },
      {
       "t": "Lumbar puncture when she is stable and no longer drowsy or at risk of raised pressure",
       "ok": true,
       "why": "Drowsiness means that it must be timed safely.",
       "ref": "Status epilepticus (child) chapter, tests"
      },
      {
       "t": "Repeat the malaria test",
       "ok": true,
       "why": "One negative test does not exclude malaria at the border.",
       "ref": "Status epilepticus (child) chapter, tests; repeat STANDARD"
      },
      {
       "t": "Call it a febrile convulsion and discharge",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A simple febrile fit lasts under 15 minutes and she would be awake."
      },
      {
       "t": "Daily phenobarbital for 2 years",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Long-term treatment is not decided today."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Glucose first, two benzodiazepine doses, then second line at 20 minutes.</b></li><li>Phenytoin in saline, never in dextrose, with ECG. Levetiracetam 60 mg/kg.</li><li>40 minutes: intubate and give anaesthetic, PICU.</li><li>Fever and drowsy after: treat meningitis before the LP.</li></ul>"
  });

  add({
   "id": "bronchio-7w-exprem-apnoea-salbutamol-steroid",
   "chapter": "bronchiolitis-child",
   "chapterTitle": "Bronchiolitis — Infants",
   "title": "The baby who forgets to breathe",
   "teaser": "A 7-week-old boy, born at 32 weeks and now 3.6 kg, has a runny nose and cough for two days. His mother says that he 'stopped breathing and went blue' for a few seconds twice today. The clinic gave salbutamol, amoxicillin and a steroid, and plans to send him home because his chest is 'only wheezy'.",
   "specialty": "Paediatrics",
   "hue": 170,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "He Forgot to Breathe",
   "diagnosis": "Bronchiolitis with apnoea in a former preterm baby",
   "patient": "Boy, 7 weeks (3.6 kg)",
   "setting": "District hospital, winter",
   "vitals": {
    "SpO2": "88%",
    "RR": "66",
    "Temp": "37.6 °C",
    "Feeds": "under half"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next pause in breathing may not restart by itself."
   },
   "objectives": [
    {
     "t": "Spot who is in danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give what works",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop what does not",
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
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Apnoea</b>, SpO₂ <b>88%</b> and feeding <b>under half</b> in an ex-preterm baby.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pauses, feeding, wet nappies, gestation, heart disease, fever, choking, smoke, siblings",
       "a": "<b>Two blue pauses of 10–15 seconds; half feeds; 2 wet nappies; born at 32 weeks; no heart disease; bukhari smoke; sister has a cold.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 6 weeks corrected and preterm birth are the main risks for apnoea; the sister is the source.",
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
       "t": "Work of breathing, crackles, murmur, liver, femoral pulses, hydration, fontanelle",
       "a": "<b>Chest indrawing, nasal flaring; fine crackles and wheeze on both sides; no murmur; liver 1 cm; pulses good; slightly dry; fontanelle flat.</b>",
       "k": "key",
       "min": 1,
       "why": "No murmur or big liver argues against heart failure; dryness needs feeding support.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pulse oximetry; no routine tests",
       "tier": 1,
       "tat": 1,
       "a": "<b>88% in air.</b>",
       "k": "key",
       "why": "It is the key test; X-ray and blood tests are only for severe or unusual cases.",
       "sec": "invest"
      },
      {
       "t": "Blood gas because of apnoea",
       "tier": 1,
       "tat": 5,
       "a": "<b>pCO₂ 58 mmHg, pH 7.29.</b>",
       "k": "key",
       "why": "A rising carbon dioxide means exhaustion.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home?",
     "q": "Can he go home?",
     "sec": "populations",
     "teach": "Admit: apnoea, SpO₂ < 90%, feeding < 50–75%, under 3 months with preterm birth, exhaustion.",
     "options": [
      {
       "t": "No: admit to a monitored bed for apnoea, low oxygen and poor feeding",
       "ok": true,
       "why": "Each alone is a reason, and he has all three.",
       "ref": "Bronchiolitis chapter, presentation and populations"
      },
      {
       "t": "Yes, as the chest is only wheezy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Apnoea kills quietly at home."
      },
      {
       "t": "Yes, with more salbutamol",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Salbutamol does not prevent apnoea."
      },
      {
       "t": "Yes, and return if he goes blue again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The next time may be the last."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Oxygen",
     "q": "SpO₂ is 88%, and pCO₂ is rising. What support?",
     "sec": "manage",
     "teach": "Nasal oxygen for SpO₂ < 90% (aim 90–94%); high-flow or CPAP for increasing distress; intubation for repeated apnoea or exhaustion.",
     "options": [
      {
       "t": "Oxygen now, start CPAP or high-flow, and call the referral centre",
       "ok": true,
       "why": "Rising pCO₂ with apnoea needs more than plain oxygen.",
       "ref": "Bronchiolitis chapter, management"
      },
      {
       "t": "Oxygen by a tent once a day",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It gives too little, too rarely."
      },
      {
       "t": "Wait until SpO₂ is under 80%",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He could arrest before that."
      },
      {
       "t": "Oxygen to 100% to be safe",
       "ok": false,
       "harm": 10,
       "pit": "drug",
       "why": "A target of 90–94% is enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "multi": true,
     "q": "How do you feed and care for him? Select all.",
     "sec": "manage",
     "teach": "Gentle nasal suction and saline drops before feeds, small feeds, NG feeds if under 50–75% or distressed; IV isotonic fluid only if NG fails. Minimal handling.",
     "options": [
      {
       "t": "Gentle nasal suction and expressed breast milk by NG tube in small amounts",
       "ok": true,
       "why": "He cannot suck and breathe at the same time.",
       "ref": "Bronchiolitis chapter, management"
      },
      {
       "t": "Head slightly up, minimal handling, continuous monitoring",
       "ok": true,
       "why": "Handling tires him and triggers pauses.",
       "ref": "Bronchiolitis chapter, management"
      },
      {
       "t": "Force the bottle so that he does not lose weight",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "He could inhale the milk."
      },
      {
       "t": "Dextrose 5% alone by drip",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Fluid without salt lowers sodium and can cause fits."
      },
      {
       "t": "Chest physiotherapy every 4 hours",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It does not help and tires him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop list",
     "q": "Which of his three drugs should continue: salbutamol, amoxicillin or steroid?",
     "sec": "manage",
     "teach": "Not recommended routinely: salbutamol, adrenaline, steroids, antibiotics, hypertonic saline, physiotherapy.",
     "options": [
      {
       "t": "None of them",
       "ok": true,
       "why": "No drug shortens bronchiolitis.",
       "ref": "Bronchiolitis chapter, management"
      },
      {
       "t": "All three, to be safe",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "They cause harm and give no benefit."
      },
      {
       "t": "Amoxicillin, as he is small",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "He has a virus and no signs of bacterial infection."
      },
      {
       "t": "The steroid",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Steroids do not help in bronchiolitis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "q": "After a week, when can he go home?",
     "sec": "manage",
     "teach": "Feeding ≥ 50–75%, SpO₂ ≥ 90% in air for 4 hours including asleep, no significant distress, no apnoea for 24–48 h (STANDARD). Review 24–48 h. Smoke-free, breastfeed, handwashing.",
     "options": [
      {
       "t": "Feeding well, SpO₂ 90% or more asleep in air for 4 hours, no apnoea for a day or two; no smoke at home",
       "ok": true,
       "why": "These show that he can cope alone.",
       "ref": "Bronchiolitis chapter, discharge; apnoea-free time STANDARD"
      },
      {
       "t": "Once the cough has gone completely",
       "ok": false,
       "harm": 15,
       "pit": "delay",
       "why": "Cough can last for weeks."
      },
      {
       "t": "When SpO₂ is 90% awake",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Levels fall in sleep, so it must be checked asleep."
      },
      {
       "t": "After 5 days of antibiotics",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "He does not need antibiotics."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, preterm or pausing: admit</b>, even if the chest sounds ordinary.</li><li>Oxygen, CPAP, suction, NG milk. That is the treatment.</li><li>Salbutamol, steroid, antibiotic: <b>none works</b>.</li><li>Discharge only when SpO₂ is good <b>asleep</b> and he is feeding.</li></ul>"
  });

  add({
   "id": "croup-2y-silent-tired-vs-drool-epiglottis",
   "chapter": "croup-child",
   "chapterTitle": "Croup",
   "title": "The stridor is getting quieter",
   "teaser": "A 2-year-old boy (12 kg) woke at midnight with a barking cough and noisy breathing. The noise was loud, but now it is softer, and he has stopped crying. The duty team is relieved, and the mother is asked to take him to a steamy bathroom.",
   "specialty": "Paediatrics / Emergency",
   "hue": 240,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Quiet Is Worse",
   "diagnosis": "Severe croup with impending airway failure",
   "patient": "Boy, 2 (12 kg)",
   "setting": "Emergency department, Thimphu",
   "vitals": {
    "SpO2": "89%",
    "RR": "52",
    "Pulse": "178",
    "Temp": "38.2 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A quiet, tired child is minutes from complete blockage."
   },
   "objectives": [
    {
     "t": "Read the danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open the airway",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the look-alikes",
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
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Barking cough and stridor, now <b>quieter</b>, with a <b>drowsy</b> child and SpO₂ <b>89%</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, cold, choking, drooling, vaccines, past episodes, allergy",
       "a": "<b>Runny nose for 2 days; no choking; no drooling; fully vaccinated (Hib); first episode; no new food.</b>",
       "k": "key",
       "min": 1,
       "why": "A cold before the bark suggests croup; Hib vaccine and no drooling make epiglottitis unlikely; no choking argues against a foreign body.",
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
       "t": "Look without upsetting him; no throat stick: posture, recession, air entry, colour",
       "a": "<b>On his mother's lap; deep recession; soft stridor at rest; poor air entry; pale and drowsy; no drooling.</b>",
       "k": "key",
       "min": 1,
       "why": "A throat stick can close a swollen airway; poor air entry with soft stridor means exhaustion.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pulse oximetry only",
       "tier": 1,
       "tat": 1,
       "a": "<b>89% in air.</b>",
       "k": "key",
       "why": "SpO₂ below 92% is severe; needles and X-rays only upset him.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "q": "The stridor is quieter. What does that mean?",
     "sec": "presentation",
     "teach": "Impending failure: lethargy, cyanosis, quieter stridor with tiring, SpO₂ < 92%.",
     "options": [
      {
       "t": "He is tiring: impending airway failure",
       "ok": true,
       "why": "Less air moves, so there is less noise.",
       "ref": "Croup chapter, severe signs"
      },
      {
       "t": "The steroid is working",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No steroid has been given to him yet."
      },
      {
       "t": "He is improving; keep watching",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A drowsy child at 89% is not improving."
      },
      {
       "t": "He is asleep, as it is midnight",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Recession and 89% are not sleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do in the next 5 minutes? Select all.",
     "sec": "manage",
     "teach": "Severe: oxygen, nebulised adrenaline 0.5 mL/kg of 1:1000, max 5 mL (12 × 0.5 = 6 → 5 mL), dexamethasone 0.6 mg/kg (7.2 mg). Call the most experienced airway person. Keep him on his mother's lap.",
     "options": [
      {
       "t": "Nebulised adrenaline 5 mL of 1:1000, driven by oxygen",
       "ok": true,
       "why": "0.5 × 12 = 6 mL, capped at 5 mL; it works in minutes.",
       "ref": "Croup chapter, severe"
      },
      {
       "t": "Dexamethasone 7.2 mg by any route",
       "ok": true,
       "why": "0.6 × 12 = 7.2 mg; it takes hours, so give it now.",
       "ref": "Croup chapter, severe"
      },
      {
       "t": "Call the anaesthetist and ENT, and keep him calm on his mother's lap",
       "ok": true,
       "why": "A failing airway needs the best hands, and crying makes it worse.",
       "ref": "Croup chapter, impending failure"
      },
      {
       "t": "Look at his throat with a spatula",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can trigger complete blockage."
      },
      {
       "t": "Steam in the bathroom",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Steam has no benefit and delays care."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tube",
     "q": "Two nebulisers later he is still exhausted and blue. The anaesthetist is here. What about the tube?",
     "sec": "manage",
     "teach": "Impending failure: intubation in theatre with a tube 0.5–1 size smaller than for age. For age 2: uncuffed 4 + 2/4 = 4.5 (STANDARD) → 3.5–4.0. Surgical airway team ready.",
     "options": [
      {
       "t": "Intubate now with a tube half to one size smaller (3.5–4.0), with a surgical airway ready",
       "ok": true,
       "why": "His airway is swollen below the cords.",
       "ref": "Croup chapter, impending failure; size formula STANDARD"
      },
      {
       "t": "Size 5.0 for a good seal",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It will not pass the swelling, and trauma closes the airway."
      },
      {
       "t": "Give midazolam to settle him first",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Sedation could stop his breathing."
      },
      {
       "t": "Third adrenaline and wait an hour",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He is exhausted after two, and waiting risks an arrest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alike",
     "scene": "<p>Next: an <b>unvaccinated 4-year-old</b> with 40 °C fever sits leaning forward, <b>drooling</b>, with a muffled voice and no bark.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "Epiglottitis: toxic, drooling, leaning forward, no bark, Hib unvaccinated. Do not examine the throat or lay down. Airway in theatre first; then ceftriaxone (STANDARD).",
     "options": [
      {
       "t": "Epiglottitis: let him sit, do not touch the throat, take him to theatre for the airway, then IV ceftriaxone",
       "ok": true,
       "why": "Any upset can close his airway.",
       "ref": "Croup chapter, differential; treatment STANDARD"
      },
      {
       "t": "Lie him down for an X-ray of the neck",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Lying down can block the airway."
      },
      {
       "t": "Dexamethasone and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is not croup, and he could die tonight."
      },
      {
       "t": "Swab the throat",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Touching the throat can cause complete blockage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mild",
     "scene": "<p>Next: a 3-year-old (14 kg) barks when he runs about, but has <b>no stridor at rest</b> and is playing.</p>",
     "q": "What treatment?",
     "sec": "manage",
     "teach": "Mild: dexamethasone 0.15 mg/kg once orally = 2.1 mg; home with advice. No antibiotics or steam.",
     "options": [
      {
       "t": "Dexamethasone 2.1 mg by mouth once, home with advice on danger signs",
       "ok": true,
       "why": "0.15 × 14 = 2.1 mg. It prevents return visits.",
       "ref": "Croup chapter, mild"
      },
      {
       "t": "Amoxicillin for 5 days",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Croup is caused by a virus."
      },
      {
       "t": "Admit for nebulised adrenaline",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "There is no stridor at rest."
      },
      {
       "t": "Dexamethasone 21 mg",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is ten times the dose, and above the 12 mg limit."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Quieter stridor + drowsy = about to obstruct.</b></li><li>Adrenaline 0.5 mL/kg of 1:1000 (max 5 mL) nebulised, dexamethasone 0.6 mg/kg, best airway person.</li><li>Never use a throat stick. Tube 0.5–1 size smaller.</li><li>Drooling, leaning, no bark, no Hib vaccine: epiglottitis → theatre.</li></ul>"
  });

  add({
   "id": "neosepsis-3d-cold-floppy-ceftriaxone-calcium",
   "chapter": "neosepsis-child",
   "chapterTitle": "Neonatal Sepsis & Serious Infection in Young Infants",
   "title": "Three days old, cold and quiet",
   "teaser": "A 3-day-old girl (2.8 kg), born at home in Merak, has stopped feeding. She is cold and floppy, and yellow to the belly. The nurse has ceftriaxone ready because 'it is once a day', and IV calcium is running for her jitteriness.",
   "specialty": "Neonatology",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Cold Is a Fever Too",
   "diagnosis": "Early-onset neonatal sepsis with shock and hypoglycaemia",
   "patient": "Girl, 3 days (2.8 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "35.1 °C",
    "RR": "68",
    "CRT": "4 s",
    "Glucose": "32 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Newborn sepsis can kill within hours."
   },
   "objectives": [
    {
     "t": "See sepsis without fever",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat in the first hour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the right antibiotics",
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
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Cold</b>, floppy, not feeding, CRT <b>4 s</b>, glucose <b>32</b> at 3 days old.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, cord care, waters, mother's fever, feeding, urine, stool, fits, vitamin K",
       "a": "<b>Home birth; waters broken 30 hours; mother feverish; cord tied with thread; fed well until yesterday; 1 wet nappy; no vitamin K.</b>",
       "k": "key",
       "min": 1,
       "why": "Long ruptured waters and mother's fever are strong risks; no vitamin K means that she can bleed.",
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
       "t": "Tone, fontanelle, cord, breathing, perfusion, colour, belly, heart, femoral pulses",
       "a": "<b>Moves only when touched; fontanelle flat; cord red with pus; grunting; mottled; jaundiced to the belly; femoral pulses felt; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "A red, wet cord is the source; palpable femoral pulses make duct-dependent heart disease less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, blood culture, CBC, CRP, gas, bilirubin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose 32; WBC 3,800; platelets 70,000; CRP 88; pH 7.18; bilirubin 14 mg/dL.</b>",
       "k": "key",
       "why": "Low white cells and platelets mean severe sepsis; bilirubin is plotted against age in hours.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sepsis?",
     "q": "She is cold, not hot. Does that make sepsis less likely?",
     "sec": "presentation",
     "teach": "Young infants get cold in sepsis. Stopping feeding is the most common early sign. Moves only when stimulated = severe.",
     "options": [
      {
       "t": "No: a low temperature is a sign of severe sepsis in newborns",
       "ok": true,
       "why": "Cold, floppy and not feeding after feeding well.",
       "ref": "Neonatal sepsis chapter, presentation"
      },
      {
       "t": "Yes: she is just cold from the journey",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Rewarming alone would miss a lethal infection."
      },
      {
       "t": "Yes: physiological jaundice",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not cause floppiness or low temperature."
      },
      {
       "t": "She is a quiet baby",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A baby who moves only when touched is dying."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "Warm to 36.5–37.5 °C. Oxygen if SpO₂ < 90%. Shock: saline 10 mL/kg = 28 mL over 10–20 min, repeat once. Glucose < 2.6 mmol/L (47 mg/dL): 10% dextrose 2 mL/kg = 5.6 mL. Vitamin K 1 mg IM (STANDARD).",
     "options": [
      {
       "t": "Saline 28 mL over 10–20 minutes, and reassess",
       "ok": true,
       "why": "10 × 2.8 kg; CRT of 4 seconds is shock.",
       "ref": "Neonatal sepsis chapter, section A"
      },
      {
       "t": "10% dextrose 5.6 mL IV, then maintenance",
       "ok": true,
       "why": "2 × 2.8 = 5.6 mL; her glucose is 32.",
       "ref": "Neonatal sepsis chapter, section A"
      },
      {
       "t": "Warm under a radiant heater or skin to skin, and give vitamin K 1 mg IM",
       "ok": true,
       "why": "Cold worsens shock, and she had none at birth.",
       "ref": "Neonatal sepsis chapter, section A; vitamin K STANDARD"
      },
      {
       "t": "Saline 20 mL/kg pushed three times",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It risks fluid overload and brain bleeding."
      },
      {
       "t": "Hot water bottles against the skin",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "They burn a floppy newborn."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Ceftriaxone is ready. What do you give?",
     "sec": "manage",
     "teach": "Ampicillin 50 mg/kg = 140 mg 12-hourly + gentamicin 5 mg/kg = 14 mg once daily (week 1). Ceftriaxone: not in jaundiced babies, and never with IV calcium (fatal crystals). Pus on the cord: cloxacillin 140 mg.",
     "options": [
      {
       "t": "Ampicillin 140 mg 12-hourly, gentamicin 14 mg daily, and cloxacillin 140 mg for the cord",
       "ok": true,
       "why": "Doses are for the first week of life.",
       "ref": "Neonatal sepsis chapter, section A"
      },
      {
       "t": "Ceftriaxone, as the calcium is running",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can crystallise in her lungs and kidneys."
      },
      {
       "t": "Gentamicin 140 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose, and would destroy hearing and kidneys."
      },
      {
       "t": "Oral amoxicillin",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She cannot absorb it in shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 2",
     "q": "On day 2 she has a fit and a full fontanelle. What changes?",
     "sec": "manage",
     "teach": "Meningitis: cefotaxime 50 mg/kg 8-hourly (term, week 1; 140 mg) + ampicillin 100 mg/kg (280 mg) 12-hourly. LP once stable. At least 14 days (21 if gram-negative). Phenobarbital 20 mg/kg for the fit.",
     "options": [
      {
       "t": "Meningitis: cefotaxime 140 mg 8-hourly with ampicillin 280 mg 12-hourly, phenobarbital for the fit, LP when stable",
       "ok": true,
       "why": "The ampicillin dose doubles, and cefotaxime reaches the brain.",
       "ref": "Neonatal sepsis chapter, section B"
      },
      {
       "t": "Continue the same; add diazepam nightly",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The germs in her brain would survive."
      },
      {
       "t": "Stop at 5 days if she is better",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Meningitis needs at least 14 days."
      },
      {
       "t": "Tetanus; antitoxin only",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A full fontanelle with sepsis is meningitis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another baby",
     "scene": "<p>Next: a well 2-day-old started antibiotics because his mother had fever. At <b>48 hours his culture is negative</b> and he feeds well.</p>",
     "q": "What do you do with the antibiotics?",
     "sec": "manage",
     "teach": "Culture negative and well at 36–48 hours: stop.",
     "options": [
      {
       "t": "Stop them, and watch him with his mother",
       "ok": true,
       "why": "He is well and the culture is negative.",
       "ref": "Neonatal sepsis chapter, section D"
      },
      {
       "t": "Complete 10 days to be safe",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "This exposes him to resistance and damages his gut bacteria."
      },
      {
       "t": "Change to meropenem",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is for resistant infection in the NICU."
      },
      {
       "t": "Repeat the course every month",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "There is no reason for this."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Newborns with sepsis get cold and stop feeding.</b></li><li>Warm, 10 mL/kg saline, 2 mL/kg of 10% dextrose, antibiotics within the hour.</li><li><b>No ceftriaxone in a jaundiced newborn or with calcium.</b> Week 1 gentamicin: 5 mg/kg.</li><li>Well + culture negative at 48 h: stop.</li></ul>"
  });

  add({
   "id": "neojaundice-20h-o-mother-g6pd-pale-stool",
   "chapter": "neojaundice-child",
   "chapterTitle": "Neonatal Jaundice — Newborns",
   "title": "Yellow at twenty hours",
   "teaser": "A baby boy (3.0 kg, 38 weeks) is yellow at 20 hours old. The ward says that 'all babies go yellow; put him in the sun'. His mother is blood group O. His clothes were packed in mothballs. By 30 hours he is sleepy and arching his back.",
   "specialty": "Neonatology",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Yellow on Day One",
   "diagnosis": "Haemolytic jaundice with early bilirubin encephalopathy",
   "patient": "Boy, 20 hours (3.0 kg, 38 weeks)",
   "setting": "Maternity ward",
   "vitals": {
    "Bilirubin": "14 mg/dL at 20 h",
    "Hb": "13.0 g/dL",
    "Temp": "37.0 °C",
    "RR": "48"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Bilirubin is entering his brain, and the damage is for life."
   },
   "objectives": [
    {
     "t": "Know that day one is never normal",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat fast",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Pick up the late kinds",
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
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Jaundice in the <b>first 24 hours</b>; mother <b>group O</b>; mothballs; now arching.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hours of life, blood groups, siblings, G6PD, feeding, bruising, fever, urine, stools",
       "a": "<b>Mother O positive; sister needed lights; uncle has G6PD deficiency; clothes stored in naphthalene; feeding poorly; no fever; urine pale, stools dark.</b>",
       "k": "key",
       "min": 1,
       "why": "ABO mismatch, family G6PD and naphthalene all cause red cells to break; pale urine and dark stools exclude bile blockage.",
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
       "t": "Colour in daylight, tone, cry, suck, liver, spleen, bruises, cephalhaematoma",
       "a": "<b>Yellow to the soles; at 30 hours floppy then arching, high cry, weak suck; spleen tip felt; no bruising.</b>",
       "k": "key",
       "min": 1,
       "why": "Yellow soles suggest a high level; arching and a high cry are early brain injury.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bilirubin plotted by hours, blood group, Coombs, Hb, reticulocytes, G6PD",
       "tier": 1,
       "tat": 30,
       "a": "<b>20 h: 14 mg/dL; 30 h: 22 mg/dL; baby group A, Coombs positive; reticulocytes 12%; G6PD deficient.</b>",
       "k": "key",
       "why": "A rise of 8 mg/dL in 10 hours is haemolysis; both causes are present.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal?",
     "q": "He is yellow at 20 hours. Is this normal?",
     "sec": "ddx",
     "teach": "Jaundice in the first 24 hours is always pathological: haemolysis until excluded. Measure and plot by hours.",
     "options": [
      {
       "t": "No: day-one jaundice means haemolysis until excluded; measure now",
       "ok": true,
       "why": "Physiological jaundice starts after 24 hours.",
       "ref": "Neonatal jaundice chapter, danger signs"
      },
      {
       "t": "Yes: sunlight at the window",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It wastes hours and can overheat or burn him."
      },
      {
       "t": "Yes: glucose water",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It does not lower bilirubin, and reduces milk intake."
      },
      {
       "t": "Check again at one week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "By then his brain would be damaged."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At 20 hours",
     "multi": true,
     "q": "At 20 hours, bilirubin is 14 mg/dL (above the line). What do you do? Select all.",
     "sec": "manage",
     "teach": "Intensive phototherapy at once: naked except nappy, eyes covered, light close, feeds 8–12 a day. Recheck 4–6 hours after starting. Remove naphthalene.",
     "options": [
      {
       "t": "Intensive phototherapy now, with eyes covered and feeding continued",
       "ok": true,
       "why": "It is over the treatment line for 38 weeks at 20 hours.",
       "ref": "Neonatal jaundice chapter, section B"
      },
      {
       "t": "Recheck bilirubin in 4–6 hours",
       "ok": true,
       "why": "A fast rise is the danger in haemolysis.",
       "ref": "Neonatal jaundice chapter, section B"
      },
      {
       "t": "Remove clothes stored with mothballs",
       "ok": true,
       "why": "Naphthalene breaks red cells in G6PD deficiency.",
       "ref": "Neonatal jaundice chapter, populations"
      },
      {
       "t": "Phenobarbital to speed up the liver",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It is not recommended, and makes him sleepy."
      },
      {
       "t": "Stop breastfeeding",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Feeding helps bilirubin to leave in the stool."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "30 hours",
     "q": "Bilirubin is 22 mg/dL, and he is arching. What now?",
     "sec": "manage",
     "teach": "Signs of encephalopathy = immediate exchange transfusion (double volume 160–180 mL/kg = 480–540 mL), with continued phototherapy. IVIG 0.5–1 g/kg only while preparing.",
     "options": [
      {
       "t": "Emergency exchange transfusion of 480–540 mL, with lights and IVIG while preparing",
       "ok": true,
       "why": "Arching means brain toxicity, whatever the number.",
       "ref": "Neonatal jaundice chapter, section C"
      },
      {
       "t": "Continue lights and recheck tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "By tomorrow the injury will be permanent."
      },
      {
       "t": "IVIG alone",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "IVIG prevents exchange before brain signs, not after."
      },
      {
       "t": "Exchange of 50 mL",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This removes too little bilirubin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Discharge",
     "q": "He recovers. What must his family know?",
     "sec": "populations",
     "teach": "G6PD: avoid mothballs, fava beans, certain drugs (carry a card). Hearing test (brain injury affects hearing). Development follow-up. Folic acid if haemolysis continues (STANDARD).",
     "options": [
      {
       "t": "G6PD list: no mothballs, no fava beans, a drug warning card, a hearing test and development checks",
       "ok": true,
       "why": "His red cells can break down again with the wrong exposure, and hearing can be lost.",
       "ref": "Neonatal jaundice chapter, populations and complications"
      },
      {
       "t": "Nothing: it is over",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "G6PD deficiency is lifelong."
      },
      {
       "t": "No vaccines in future",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Vaccines are safe in G6PD deficiency."
      },
      {
       "t": "No breast milk",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Breast milk is best; only certain foods and drugs are avoided."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three weeks old",
     "scene": "<p>Next: a well-looking <b>3-week-old</b> is still yellow. His <b>stools are pale like clay</b> and his urine is dark.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Conjugated jaundice: urgent referral, fractionated bilirubin, ultrasound. Biliary atresia: Kasai operation ideally before 45–60 days. Vitamin K if bleeding or long INR.",
     "options": [
      {
       "t": "Conjugated bilirubin today, and urgent referral for biliary atresia",
       "ok": true,
       "why": "Surgery works best before 45–60 days.",
       "ref": "Neonatal jaundice chapter, section D"
      },
      {
       "t": "Breast-milk jaundice: reassure",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Breast-milk jaundice has yellow stools and pale urine."
      },
      {
       "t": "Phototherapy",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It does not help conjugated bilirubin, and turns the skin bronze."
      },
      {
       "t": "Review at 3 months",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "By then the liver may be scarred beyond repair."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow in the first 24 hours is never normal.</b> Measure, lights, recheck in 4–6 h.</li><li><b>Arching or a high cry = exchange now</b>, 160–180 mL/kg.</li><li>No sun, no sugar water, no phenobarbital. Keep breastfeeding.</li><li>Still yellow at 2–3 weeks: look at the stool. Pale = biliary atresia → refer today.</li></ul>"
  });
})();
