/* Clinical Quest cases, set 471 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the breath, the clock and the bleeding.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "counts-to-nine-44f",
   "chapter": "myasthenic-crisis",
   "chapterTitle": "Myasthenic crisis",
   "title": "She can count only to nine",
   "teaser": "A 44-year-old teacher whose eyelids droop by evening has a chest infection. Her oxygen level is normal. She can count only to nine in one breath.",
   "specialty": "Neurology / Critical care",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Trust the Breath, Not the Finger",
   "diagnosis": "Myasthenic crisis set off by pneumonia and an antibiotic",
   "patient": "Woman, 44 years, 52 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "96%",
    "RR": "32",
    "Pulse": "112",
    "Temp": "38.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her breathing muscles are tiring, and will fail suddenly."
   },
   "objectives": [
    {
     "t": "Measure the breathing muscles",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Secure the airway in time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove the trigger, choose safe drugs",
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
   "intro": "<p>She has <b>drooping eyelids and a nasal voice</b>, and is breathing fast and shallow. She was given a new antibiotic two days ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Known illness, tablets, new medicines, swallowing, choking, speech, neck, double vision, fever, surgery",
       "a": "<b>Myasthenia for three years on pyridostigmine; ciprofloxacin for two days; choked on tea this morning; cannot hold up her head; double vision; no recent surgery.</b>",
       "k": "key",
       "min": 1,
       "why": "The infection and ciprofloxacin both weaken her. Choking means that her airway is in danger.",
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
       "t": "Neck lifting, cough strength, counting in one breath, eyelids, saliva, chest, pupils",
       "a": "<b>Cannot lift her head; weak cough; counts to nine; saliva pools in the mouth; crackles on the right; pupils normal; no muscle twitching.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal pupils and no twitching make too much medicine (cholinergic crisis) unlikely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Breathing test: vital capacity and inward force, every 4–6 hours",
       "tier": 1,
       "tat": 5,
       "a": "<b>Vital capacity 780 mL; force −22 cmH2O.</b>",
       "k": "key",
       "why": "780 ÷ 52 kg = 15 mL/kg. Below 20 means intensive care.",
       "sec": "invest"
      },
      {
       "t": "Blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Carbon dioxide 48 mmHg, and rising.</b>",
       "k": "key",
       "why": "It should be low when someone breathes 32 times a minute. Normal here means tired.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, phosphate, chest X-ray",
       "tier": 1,
       "tat": 25,
       "a": "<b>Salts normal; right lower pneumonia.</b>",
       "k": "key",
       "why": "Low potassium or phosphate and high magnesium add weakness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal oxygen",
     "q": "SpO₂ is 96%. The ward says that she can stay. What do you say?",
     "sec": "pearls",
     "teach": "Oxygen falls late. Measure the muscles: vital capacity under 20 mL/kg, inward force weaker than −30, or failing swallowing = intensive care.",
     "options": [
      {
       "t": "No: 15 mL/kg and pooled saliva mean intensive care now",
       "ok": true,
       "why": "Her muscles are failing, while the oxygen still looks good.",
       "ref": "Myasthenic crisis chapter, glance and pearls"
      },
      {
       "t": "Yes: 96% is safe",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It will be safe until minutes before she stops breathing."
      },
      {
       "t": "Yes, with oxygen by a nose tube",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It hides the warning and does not help the muscles."
      },
      {
       "t": "Yes, if she sleeps",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She may stop breathing in her sleep."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Airway",
     "q": "Her saliva pools, and she tires. When do you intubate?",
     "sec": "scenarios",
     "teach": "Early and planned, by the best person, in daylight if you can. NIV only if she can manage her saliva. Avoid or adjust paralysing drugs (STANDARD).",
     "options": [
      {
       "t": "Now, calmly and planned, before she collapses",
       "ok": true,
       "why": "A crash tube in an exhausted patient can end in cardiac arrest.",
       "ref": "Myasthenic crisis chapter, scenarios and pearls"
      },
      {
       "t": "Only after she stops breathing",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It is the most dangerous moment of all."
      },
      {
       "t": "Mask ventilation, although she cannot swallow",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Her saliva would be blown into her lungs."
      },
      {
       "t": "Never: they never come off it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Most people do, within a few weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rescue",
     "q": "Which treatment brings the strength back fastest?",
     "sec": "manage",
     "teach": "Plasma exchange or IVIG. IVIG total 2 g/kg over 2–5 days (STANDARD): 2 × 52 = 104 g in all. Pyridostigmine is often paused while ventilated (STANDARD).",
     "options": [
      {
       "t": "IVIG or plasma exchange: arrange it today",
       "ok": true,
       "why": "They remove or block the harmful antibodies within days.",
       "ref": "Myasthenic crisis chapter, manage; dose STANDARD"
      },
      {
       "t": "Pyridostigmine, ten times the usual dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Too much weakens the muscles and floods the lungs."
      },
      {
       "t": "Prednisolone 60 mg alone today",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It takes weeks, and can worsen weakness in the first days."
      },
      {
       "t": "Vitamin injections",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "They do not act on the antibodies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Her pneumonia needs treatment. Which antibiotic is safest for her muscles?",
     "sec": "scenarios",
     "teach": "Avoid fluoroquinolones, aminoglycosides, macrolides (STANDARD) and magnesium. A beta-lactam such as ceftriaxone is suitable.",
     "options": [
      {
       "t": "Ceftriaxone, and stop ciprofloxacin",
       "ok": true,
       "why": "Beta-lactams rarely affect the nerve–muscle link.",
       "ref": "Myasthenic crisis chapter, scenarios"
      },
      {
       "t": "Gentamicin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It blocks the same link that her illness attacks."
      },
      {
       "t": "Continue ciprofloxacin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It helped to bring on this crisis."
      },
      {
       "t": "None: treat the weakness first",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The infection keeps the crisis going."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before discharge",
     "multi": true,
     "q": "Three weeks later she breathes alone. What keeps her safe? Select all.",
     "sec": "glance",
     "teach": "A card with forbidden drugs, vaccines (STANDARD), early review of any infection or choking, chest scan for a thymus tumour if not done (STANDARD).",
     "options": [
      {
       "t": "A card that lists the medicines she must avoid",
       "ok": true,
       "why": "The next doctor may not know.",
       "ref": "Myasthenic crisis chapter, Bhutan note"
      },
      {
       "t": "Come at once with choking, a weak voice or a weak neck",
       "ok": true,
       "why": "These come before the breathing fails.",
       "ref": "Myasthenic crisis chapter, presentation"
      },
      {
       "t": "Check every new prescription against the list",
       "ok": true,
       "why": "Common drugs can bring on a crisis.",
       "ref": "Myasthenic crisis chapter, Bhutan note"
      },
      {
       "t": "Stop pyridostigmine for good",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She still needs daily treatment."
      },
      {
       "t": "Magnesium tablets for cramps",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Magnesium weakens the nerve–muscle link."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>In weak muscles, oxygen falls last: measure the breath.</b></li><li>Below 20 mL/kg or failing swallowing: intensive care.</li><li>Tube early and calmly.</li><li>No quinolone, gentamicin or magnesium.</li></ul>"
  });

  add({
   "id": "thirty-two-weeks-corridor-30f",
   "chapter": "maternal-collapse",
   "chapterTitle": "Maternal collapse and cardiac arrest in pregnancy",
   "title": "She fell in the corridor",
   "teaser": "A 30-year-old woman, 32 weeks pregnant, falls in the hospital corridor. She does not breathe. Somebody runs to prepare the operating theatre upstairs.",
   "specialty": "Obstetrics / Emergency",
   "hue": 325,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Four Minutes",
   "diagnosis": "Cardiac arrest in late pregnancy",
   "patient": "Woman, 30 years, 62 kg",
   "setting": "Regional hospital corridor",
   "vitals": {
    "Pulse": "none",
    "RR": "0",
    "BP": "none",
    "Glucose": "98 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The womb is pressing on the great vein, and no blood returns to her heart."
   },
   "objectives": [
    {
     "t": "Start with one vital difference",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide at four minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Hunt the cause while you act",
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
   "intro": "<p>She is <b>32 weeks pregnant</b>, unconscious, <b>not breathing, with no pulse</b>. The clock starts now.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ten seconds with a relative: bleeding, pain, headache, fits, breathlessness, leg swelling, drugs, allergies",
       "a": "<b>Sudden breathlessness for ten minutes; her left leg has been swollen for a week; no bleeding, headache, fit or new drug.</b>",
       "k": "key",
       "min": 1,
       "why": "A swollen leg and sudden breathlessness point to a clot in the lung.",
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
       "t": "Breathing and pulse at the neck, height of the womb, bleeding, pupils",
       "a": "<b>No breath, no pulse; womb well above the navel; no visible bleeding; pupils mid-size.</b>",
       "k": "key",
       "min": 1,
       "why": "A womb at or above the navel is large enough to block the great vein. No more than ten seconds for this.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Rhythm on the monitor",
       "tier": 1,
       "tat": 1,
       "a": "<b>Organised beats with no pulse (PEA).</b>",
       "k": "key",
       "why": "No shock for this rhythm. Look for the cause.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound during a pulse check",
       "tier": 1,
       "tat": 1,
       "a": "<b>Large right heart; no blood in the belly; no fluid around the heart.</b>",
       "k": "key",
       "why": "A large right heart suggests a lung clot. Never stop compressions to look.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The difference",
     "q": "You begin chest compressions. What must someone do at the same time?",
     "sec": "glance",
     "teach": "From 20 weeks: one person pushes the womb to the left with both hands, with her lying flat. Otherwise compressions send out almost no blood.",
     "options": [
      {
       "t": "Push the womb to the left with the hands",
       "ok": true,
       "why": "It frees the great vein, so that blood returns to the heart.",
       "ref": "Maternal collapse chapter, glance"
      },
      {
       "t": "Turn her fully on her side",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Compressions do not work well on the side."
      },
      {
       "t": "Listen to the baby's heart",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It changes nothing now, and wastes seconds."
      },
      {
       "t": "Raise her head on pillows",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It lowers the blood flow to the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drugs",
     "multi": true,
     "q": "What is the same as in any other cardiac arrest? Select all.",
     "sec": "glance",
     "teach": "Standard life support: compressions 100–120 a minute, adrenaline 1 mg IV every 3–5 minutes, shock if the rhythm allows (numbers STANDARD). Cannula above the diaphragm, early airway.",
     "options": [
      {
       "t": "Adrenaline 1 mg IV every 3–5 minutes",
       "ok": true,
       "why": "The dose is the same in pregnancy.",
       "ref": "Maternal collapse chapter, drugs; interval STANDARD"
      },
      {
       "t": "Shocks at the usual energy, if the rhythm needs one",
       "ok": true,
       "why": "They are safe for the baby. Her life comes first. STANDARD.",
       "ref": "Maternal collapse chapter, manage; energy STANDARD"
      },
      {
       "t": "Hard, fast compressions with few breaks",
       "ok": true,
       "why": "Every pause drops the flow to zero.",
       "ref": "Maternal collapse chapter, manage"
      },
      {
       "t": "Half doses, to protect the baby",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The baby needs a living mother."
      },
      {
       "t": "A cannula in the foot",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Drugs from below may not reach the heart, past the womb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four minutes",
     "q": "Four minutes have passed. There is still no pulse. What now?",
     "sec": "glance",
     "teach": "Start the caesarean at 4 minutes, and deliver by 5, where she lies. Emptying the womb helps HER heart. A scalpel is enough.",
     "options": [
      {
       "t": "Deliver the baby here, now, while compressions go on",
       "ok": true,
       "why": "It frees her circulation. It is done first of all for the mother.",
       "ref": "Maternal collapse chapter, glance and pearls"
      },
      {
       "t": "Carry her upstairs to theatre",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Compressions fail on the stairs, and the time is lost."
      },
      {
       "t": "Wait 20 minutes for the drugs to work",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Mother and baby would both die."
      },
      {
       "t": "Deliver only if the baby's heart is heard",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The operation is for her, whatever the baby's state."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "A swollen leg, sudden breathlessness and a large right heart. Which cause do you treat?",
     "sec": "glance",
     "teach": "Commonest causes: bleeding, lung clot, amniotic fluid, sepsis, eclampsia, heart, allergy, drugs. Massive lung clot in arrest: thrombolysis is considered (STANDARD).",
     "options": [
      {
       "t": "A massive clot in the lung: consider a clot-dissolving drug during resuscitation",
       "ok": true,
       "why": "In arrest from a lung clot, it may be her only chance.",
       "ref": "Maternal collapse chapter, glance; thrombolysis STANDARD"
      },
      {
       "t": "Eclampsia: magnesium",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No fit, headache or pressure problem came before."
      },
      {
       "t": "Hidden bleeding: ten units of blood",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The ultrasound shows no blood, and the right heart is full."
      },
      {
       "t": "A simple faint",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A person who faints still has a pulse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "In the labour room a woman collapses two minutes after a dose of local anaesthetic through her back catheter. Her lips tingled, then she had a fit. What is the antidote?",
     "sec": "scenarios",
     "teach": "Local anaesthetic poisoning: lipid emulsion 20%, 1.5 mL/kg (STANDARD): for 60 kg = 90 mL, then an infusion. Life support goes on.",
     "options": [
      {
       "t": "Lipid emulsion 20%, 90 mL for 60 kg, with life support",
       "ok": true,
       "why": "It draws the drug away from the heart. 1.5 × 60 = 90.",
       "ref": "Maternal collapse chapter, scenarios; dose STANDARD"
      },
      {
       "t": "More local anaesthetic",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is the very drug that poisoned her."
      },
      {
       "t": "Naloxone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It reverses opioids, not this."
      },
      {
       "t": "Wait: it wears off",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would die before that."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pregnant and no pulse: compressions, and push the womb to the left.</b></li><li>Same drugs, same shocks.</li><li>No pulse at 4 minutes: deliver where she lies, by 5.</li><li>It is done to save the mother.</li></ul>"
  });

  add({
   "id": "stones-bones-and-thirst-67f",
   "chapter": "hypercalcaemia",
   "chapterTitle": "Hypercalcaemia",
   "title": "Thirsty, constipated and strange",
   "teaser": "A 67-year-old woman is thirsty, constipated and has become strange. Her back aches. The laboratory calls: 'One of her salts is far too high.'",
   "specialty": "Endocrinology / Oncology",
   "hue": 65,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Water, Then the Rest",
   "diagnosis": "Severe hypercalcaemia from cancer in the bones",
   "patient": "Woman, 67 years, 50 kg",
   "setting": "Regional hospital medical ward",
   "vitals": {
    "BP": "98/60",
    "Pulse": "106",
    "Temp": "36.8 °C",
    "GCS": "13"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her kidneys and heart are being poisoned."
   },
   "objectives": [
    {
     "t": "Correct the number for albumin",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the source",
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
   "intro": "<p>Two weeks of <b>thirst, constipation and confusion</b>, with <b>back pain at night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Thirst, urine, bowels, belly pain, bone pain, weight, breast lumps, tablets, vitamin D, TB, stones, cough",
       "a": "<b>Passes much urine; no stool for six days; back pain at night; lost 7 kg; a breast lump she did not mention; vitamin D and calcium tablets from a shop; a thiazide water tablet; no TB.</b>",
       "k": "key",
       "min": 1,
       "why": "Three things to stop at once: vitamin D, calcium and the thiazide. The lump may be the source.",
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
       "t": "Mind, tongue, belly, spine, breasts, nodes, legs, reflexes",
       "a": "<b>Slow and confused; dry tongue; belly soft; one lumbar bone very tender; hard lump in the left breast; node in the armpit; legs strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Test leg power and feeling: cancer in the spine can press on the cord.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, albumin, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Calcium 3.30 mmol/L; albumin 26 g/L; creatinine 2.1 mg/dL.</b>",
       "k": "key",
       "why": "Low albumin hides part of the calcium. You must adjust.",
       "sec": "invest"
      },
      {
       "t": "Parathyroid hormone (PTH)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Very low.</b>",
       "k": "key",
       "why": "Low PTH means that the glands are not to blame. Think of cancer, vitamin D or TB.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Short QT interval; no dangerous rhythm.</b>",
       "k": "key",
       "why": "Calcium shortens the QT, and can set off bad rhythms.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True number",
     "q": "Calcium is 3.30 with albumin 26. What is the adjusted calcium?",
     "sec": "glance",
     "teach": "Adjusted = calcium + 0.02 × (40 − albumin) = 3.30 + 0.02 × 14 = 3.58 mmol/L (formula STANDARD). Above 3.5 is severe.",
     "options": [
      {
       "t": "3.58 mmol/L: severe",
       "ok": true,
       "why": "3.30 + 0.28 = 3.58, which is above 3.5.",
       "ref": "Hypercalcaemia chapter, glance; formula STANDARD"
      },
      {
       "t": "3.02 mmol/L: moderate",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "You must add for a low albumin, not take away."
      },
      {
       "t": "3.30: albumin does not matter",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Then you would underestimate the danger."
      },
      {
       "t": "It cannot be worked out",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Two numbers are all you need."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What is the first treatment?",
     "sec": "manage",
     "teach": "0.9% saline, for example 4–6 litres in 24 hours if her heart allows. She is dry, and the kidneys can only wash calcium out with water and salt.",
     "options": [
      {
       "t": "0.9% saline IV, with a careful fluid chart",
       "ok": true,
       "why": "She has lost litres. Water opens the kidneys again.",
       "ref": "Hypercalcaemia chapter, manage"
      },
      {
       "t": "Furosemide at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "She is dry, and it would injure the kidneys further."
      },
      {
       "t": "Zoledronic acid first, before any fluid",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Given to a dry patient, it can destroy the kidneys."
      },
      {
       "t": "Milk and rest",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Milk is full of calcium, the last thing she needs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "q": "After a day of saline her creatinine is 1.5 and calcium 3.2. What next?",
     "sec": "manage",
     "teach": "Once she is no longer dry: zoledronic acid IV, dose by kidney function. It works in 2–4 days (STANDARD). Calcitonin bridges the first days.",
     "options": [
      {
       "t": "Zoledronic acid IV, with the dose adjusted to her kidneys",
       "ok": true,
       "why": "It stops the cancer from dissolving the bone.",
       "ref": "Hypercalcaemia chapter, manage"
      },
      {
       "t": "Calcium tablets, for her bones",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It adds to the calcium that is poisoning her."
      },
      {
       "t": "Nothing more: 3.2 is safe",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is still high, and will climb again."
      },
      {
       "t": "Prednisolone for everyone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It helps in vitamin D excess, TB, sarcoid and lymphoma, not in most cancers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop and search",
     "multi": true,
     "q": "What else must be done? Select all.",
     "sec": "manage",
     "teach": "Stop thiazide, calcium, vitamin D, lithium. Biopsy the lump. Image the spine. Pain relief. Talk about what she wants.",
     "options": [
      {
       "t": "Stop the thiazide, the calcium and the vitamin D",
       "ok": true,
       "why": "All three raise her calcium.",
       "ref": "Hypercalcaemia chapter, manage"
      },
      {
       "t": "Biopsy the breast lump",
       "ok": true,
       "why": "It names the source, and often there is good treatment.",
       "ref": "Hypercalcaemia chapter, manage"
      },
      {
       "t": "MRI of the spine if there is any weakness, numbness or trouble passing urine",
       "ok": true,
       "why": "A bone about to collapse can crush the cord.",
       "ref": "Hypercalcaemia chapter; cord warning STANDARD"
      },
      {
       "t": "Bed rest for weeks",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Bones dissolve faster without movement."
      },
      {
       "t": "Hide the diagnosis from her",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She has the right to know, as much as she wishes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A healthy woman of 58 has calcium 2.75 on a routine test. PTH is high. What is the likely cause?",
     "sec": "scenarios",
     "teach": "High calcium + high (or normal) PTH = an overactive parathyroid gland. Mild and well: check bones, kidneys, stones, and refer to decide on surgery.",
     "options": [
      {
       "t": "One overactive parathyroid gland: check bones and kidneys, and refer",
       "ok": true,
       "why": "In healthy people this is the commonest cause.",
       "ref": "Hypercalcaemia chapter, scenarios"
      },
      {
       "t": "Hidden cancer: start chemotherapy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In cancer the PTH is low."
      },
      {
       "t": "Too little calcium in the diet",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That does not raise the blood calcium."
      },
      {
       "t": "Nothing: never test again",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It can thin the bones and form stones."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thirst, constipation and confusion: measure calcium and albumin.</b></li><li>Adjusted = calcium + 0.02 × (40 − albumin).</li><li>Saline first, then zoledronic acid.</li><li>PTH splits the causes: high = gland, low = cancer, vitamin D or TB.</li></ul>"
  });

  add({
   "id": "handlebar-and-shoulder-26m",
   "chapter": "abdominal-trauma",
   "chapterTitle": "Abdominal Trauma — Blunt and Penetrating",
   "title": "The pain is in his shoulder",
   "teaser": "A 26-year-old motorcyclist hit a gatepost. His belly looks normal, and his left shoulder hurts, although nothing is wrong with it.",
   "specialty": "Trauma / Surgery",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Theatre, Not Scanner",
   "diagnosis": "Ruptured spleen with bleeding into the belly",
   "patient": "Man, 26 years, 63 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "84/50",
    "Pulse": "134",
    "SpO2": "96%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He is bleeding where you cannot see it."
   },
   "objectives": [
    {
     "t": "Find the hidden bleeding",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose theatre or scanner",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the exceptions",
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
   "intro": "<p>He hit a gatepost 50 minutes ago. He is <b>pale and restless</b>, and complains of his <b>left shoulder</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speed, where he was hit, shoulder, belly, urine, medicines, past surgery, last meal, tetanus",
       "a": "<b>40 km/h; handlebar into the left ribs; shoulder pain when lying flat; no blood thinners; ate two hours ago; tetanus unknown.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood under the diaphragm is felt in the shoulder, because they share a nerve.",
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
       "t": "Chest, belly, pelvis, thighs, shoulder joint, back, penis tip",
       "a": "<b>Chest equal; bruise over the left lower ribs; belly slightly tender on the left; pelvis stable; thighs normal; shoulder moves freely; no blood at the penis.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal shoulder that hurts sends you to the belly. An early belly can feel almost normal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "FAST ultrasound",
       "tier": 1,
       "tat": 3,
       "a": "<b>Black fluid around the spleen and in the pelvis; none around the heart.</b>",
       "k": "key",
       "why": "In a shocked patient this answers the question in two minutes.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, group and match, lactate",
       "tier": 1,
       "tat": 15,
       "a": "<b>Haemoglobin 12.9 g/dL; lactate 5.1.</b>",
       "k": "key",
       "why": "Haemoglobin is still normal, because he bleeds whole blood. The lactate tells the truth.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Source",
     "q": "He is in shock with a normal shoulder that hurts. Where is he bleeding?",
     "sec": "glance",
     "teach": "Left ribs + left shoulder pain + fluid on FAST = spleen. Liver and spleen are injured most often in blunt trauma.",
     "options": [
      {
       "t": "Into the belly, from the spleen",
       "ok": true,
       "why": "The bruise, the shoulder and the ultrasound agree.",
       "ref": "Abdominal trauma chapter, glance"
      },
      {
       "t": "From the shoulder",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It moves freely, and could not hide litres."
      },
      {
       "t": "Nowhere: his haemoglobin is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Haemoglobin falls only later, after fluid moves in."
      },
      {
       "t": "Into the chest",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Both sides are equal, and FAST points to the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where to",
     "q": "After one litre and two units of blood BP is still 86/50. The CT is free. Where does he go?",
     "sec": "glance",
     "teach": "Unstable + fluid on FAST = operating theatre. CT is only for stable patients.",
     "options": [
      {
       "t": "Straight to theatre",
       "ok": true,
       "why": "People bleed to death in scanners.",
       "ref": "Abdominal trauma chapter, glance and pearls"
      },
      {
       "t": "CT first, to know the grade",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The surgeon's hand will find it."
      },
      {
       "t": "To the ward for observation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That is for stable patients, with a surgeon and blood nearby."
      },
      {
       "t": "Three hours by road to the capital",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would die on the way. You have a surgeon here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "While going",
     "multi": true,
     "q": "What do you give on the way? Select all.",
     "sec": "manage",
     "teach": "Tranexamic acid 1 g within 3 hours, blood early, warmth, accept systolic about 80–90 until the bleeding is stopped (STANDARD), but not in head injury. Tetanus vaccine.",
     "options": [
      {
       "t": "Tranexamic acid 1 g over 10 minutes, then 1 g over 8 hours",
       "ok": true,
       "why": "He is 50 minutes from the injury, well inside 3 hours.",
       "ref": "Abdominal trauma chapter, drugs"
      },
      {
       "t": "Blood early, and keep him warm",
       "ok": true,
       "why": "Cold blood does not clot.",
       "ref": "Abdominal trauma chapter, manage"
      },
      {
       "t": "Accept a low pressure until the bleeding is stopped, as his head is not injured",
       "ok": true,
       "why": "A high pressure pushes the clot off.",
       "ref": "Abdominal trauma chapter, manage"
      },
      {
       "t": "Raise the pressure to 140 with saline",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It washes the clot away and thins the blood."
      },
      {
       "t": "No pain relief, as it hides the signs",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Small doses of morphine do not hide them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do not pull",
     "q": "The next patient fell on a bamboo stake. It stands out of his belly, and he is stable. What do you do?",
     "sec": "scenarios",
     "teach": "Leave it. Hold it still with dressings, give antibiotics and tetanus cover, and let the surgeon remove it in theatre.",
     "options": [
      {
       "t": "Leave it in place, support it, and take him to theatre",
       "ok": true,
       "why": "It may be plugging a torn vessel.",
       "ref": "Abdominal trauma chapter, scenarios and pearls"
      },
      {
       "t": "Pull it out quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could bleed to death in a minute."
      },
      {
       "t": "Cut it flush with the skin and close",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The surgeon would lose the handle, and dirt stays in."
      },
      {
       "t": "Push it through to the other side",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would tear more organs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The day after",
     "q": "A boy fell from a tree yesterday. His belly was normal then. Today he is pale, and haemoglobin fell from 12 to 9. What is it?",
     "sec": "scenarios",
     "teach": "Late rupture of the spleen: blood under its capsule breaks out hours or days later. Repeat the scan. One normal examination is never enough.",
     "options": [
      {
       "t": "A spleen that has ruptured late: repeat the ultrasound or CT now",
       "ok": true,
       "why": "The capsule held for a day, and then gave way.",
       "ref": "Abdominal trauma chapter, scenarios"
      },
      {
       "t": "Dilution from fluids: ignore it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He is pale. Prove that first."
      },
      {
       "t": "Iron deficiency",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not fall by 3 g in one day."
      },
      {
       "t": "Worms",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They do not cause a sudden fall."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Shock + fluid on ultrasound = theatre, not scanner.</b></li><li>Left shoulder pain after a blow: think of the spleen.</li><li>Tranexamic acid within 3 hours, and blood early.</li><li>Never pull out a stake. Examine again tomorrow.</li></ul>"
  });

  add({
   "id": "bus-crash-left-chest-33m",
   "chapter": "thoracic-trauma",
   "chapterTitle": "Chest Trauma — Life-Threatening Injuries",
   "title": "No time for an X-ray",
   "teaser": "A bus has gone off the road. A 33-year-old man fights for air. The left side of his chest does not move. 'X-ray first,' someone calls.",
   "specialty": "Trauma / Emergency",
   "hue": 215,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Let the Air Out",
   "diagnosis": "Tension pneumothorax",
   "patient": "Man, 33 years, 64 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "SpO2": "79%",
    "BP": "76/50",
    "Pulse": "142",
    "RR": "40"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Trapped air is pushing his heart aside."
   },
   "objectives": [
    {
     "t": "Trust your hands and ears",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Release the pressure, then drain",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell apart the six killers",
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
   "intro": "<p>He is <b>blue at the lips, sweating and terrified</b>. The left side of his chest is <b>high and still</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From the rescuer: how he was found, wounds, what was done",
       "a": "<b>Trapped against a seat; short of breath from the start, and worse in the last five minutes; no open wound; a bag and mask was used on the way.</b>",
       "k": "key",
       "min": 1,
       "why": "Bagging pushes more air through the leak.",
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
       "t": "Chest movement, tapping, breath sounds on both sides, neck veins, windpipe, skin crackle, wounds",
       "a": "<b>Left side: no movement, hollow, no breath sounds; neck veins full; windpipe slightly right; air crackles under the skin.</b>",
       "k": "key",
       "min": 1,
       "why": "Hollow and silent means air. Dull and silent would mean blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the chest, only if it takes no time",
       "tier": 1,
       "tat": 1,
       "a": "<b>No sliding of the lung on the left; no fluid around the heart.</b>",
       "k": "key",
       "why": "It supports you, but you do not need it to act.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What do you do in the next 30 seconds?",
     "sec": "glance",
     "teach": "Tension pneumothorax is found by examination. Low oxygen comes early, and low pressure late. Release now, X-ray later.",
     "options": [
      {
       "t": "Open the left chest now, to let the air out",
       "ok": true,
       "why": "He has a minute or two. The X-ray takes longer.",
       "ref": "Chest trauma chapter, glance and pearls"
      },
      {
       "t": "X-ray first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would arrest in the X-ray room."
      },
      {
       "t": "Intubate first",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Pressure from the ventilator would crush the heart further."
      },
      {
       "t": "Two litres of fluid first",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The problem is trapped air, not lost blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How",
     "q": "Which method and place?",
     "sec": "scenarios",
     "teach": "Large needle in the 2nd space at the mid-collarbone line (STG), or the 4th–5th space at the side (STANDARD), above the rib. In near-arrest a finger opening at the side is surer. Then a chest drain.",
     "options": [
      {
       "t": "A large cannula above the third rib at the mid-collarbone line, or a finger opening at the side, and then a drain",
       "ok": true,
       "why": "The needle buys minutes. The drain is the treatment.",
       "ref": "Chest trauma chapter, glance, scenarios and Bhutan note"
      },
      {
       "t": "A thin needle under the left nipple towards the heart",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could pierce the heart."
      },
      {
       "t": "On the right side",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The right lung is the one keeping him alive."
      },
      {
       "t": "Just below a rib",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The artery and nerve run there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drain",
     "q": "Another passenger has a silent, dull right chest. The drain gives 1,800 mL of blood at once. What does it mean?",
     "sec": "scenarios",
     "teach": "More than 1,500 mL at once, or more than 200 mL an hour for 2–4 hours: surgeon must open the chest. Give blood, tranexamic acid. Do not clamp the drain.",
     "options": [
      {
       "t": "Massive bleeding: call the surgeon, give blood, and prepare for operation or transfer",
       "ok": true,
       "why": "1,800 is over the 1,500 mL limit.",
       "ref": "Chest trauma chapter, manage and scenarios"
      },
      {
       "t": "Clamp the drain to stop the bleeding",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The blood would fill the chest and squeeze the heart."
      },
      {
       "t": "Good: the blood is out, and he is cured",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The vessel is still open."
      },
      {
       "t": "Pull the drain out",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would hide the loss and trap the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sucking wound",
     "q": "A woman has a hole in her chest wall that sucks air with each breath. Which dressing do you use?",
     "sec": "glance",
     "teach": "A clean, airtight sheet taped on three sides: air can leave but not enter. Then a chest drain through another cut. Sealed on four sides = tension.",
     "options": [
      {
       "t": "An airtight sheet, taped on three sides",
       "ok": true,
       "why": "It works like a valve that lets air out.",
       "ref": "Chest trauma chapter, glance and Bhutan note"
      },
      {
       "t": "Seal all four sides and send her off without a drain",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Trapped air would build up on the road."
      },
      {
       "t": "Pack the hole deeply with gauze",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is sucked in, and lets air through."
      },
      {
       "t": "Leave it open",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Air enters by the hole instead of the windpipe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Broken ribs",
     "multi": true,
     "q": "An old man broke four ribs and has a small bruise of the lung. What prevents his death from pneumonia? Select all.",
     "sec": "manage",
     "teach": "Strong pain relief (paracetamol + morphine + nerve block), deep breaths, cough, sit up, walk. No tight strapping. Each extra rib raises the risk in older people.",
     "options": [
      {
       "t": "Good pain relief, with a nerve block if possible",
       "ok": true,
       "why": "Without pain he can breathe deeply and cough.",
       "ref": "Chest trauma chapter, manage and pearls"
      },
      {
       "t": "Deep breathing, sitting up and early walking",
       "ok": true,
       "why": "The lungs stay open and clear.",
       "ref": "Chest trauma chapter, manage"
      },
      {
       "t": "Oxygen, and transfer to a centre that can ventilate",
       "ok": true,
       "why": "Older people can worsen on day 2 or 3.",
       "ref": "Chest trauma chapter, Bhutan note and populations"
      },
      {
       "t": "Strap the chest tightly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It stops him from breathing deeply."
      },
      {
       "t": "Strict bed rest, lying flat",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It invites pneumonia and clots."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Silent, hollow, not moving, low pressure: release the air now.</b></li><li>Needle or finger first, drain next, X-ray last.</li><li>More than 1,500 mL of blood at once: surgeon.</li><li>Sucking wound: three-sided dressing.</li></ul>"
  });
})();
