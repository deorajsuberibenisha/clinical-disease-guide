/* Clinical Quest cases, set 481 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: quiet dangers, named in time.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "two-babies-lost-quietly-30f",
   "chapter": "cervical-insufficiency",
   "chapterTitle": "Cervical insufficiency and cerclage",
   "title": "She lost them without pain",
   "teaser": "A 30-year-old woman lost two babies, at 19 and 21 weeks. Each time it was quick, and hardly hurt. She is now 16 weeks pregnant. 'Just rest,' she is told.",
   "specialty": "Obstetrics",
   "hue": 320,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure the Neck of the Womb",
   "diagnosis": "Weak neck of the womb (cervical insufficiency)",
   "patient": "Woman, 30 years, 54 kg",
   "setting": "Regional hospital antenatal clinic",
   "vitals": {
    "BP": "108/68",
    "Pulse": "80",
    "Temp": "36.6 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The same thing can happen silently again within weeks."
   },
   "objectives": [
    {
     "t": "Hear the painless story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure, then choose",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when a stitch is dangerous",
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
   "intro": "<p>At <b>16 weeks</b> she feels well, but is <b>afraid</b>. She has <b>lost two healthy babies</b> in the middle of pregnancy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Each loss: weeks, pain, bleeding, waters, fever, baby alive; operations on the neck of the womb; twins; clots; infections",
       "a": "<b>19 and 21 weeks; pressure, and then a quick birth; hardly any pain; both babies normal and alive; no fever; one cone operation at 24.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless and quick, with a normal baby, after an operation on the neck of the womb: it opened too easily.",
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
       "t": "Speculum: neck of the womb, waters, discharge, bleeding; womb pain",
       "a": "<b>Closed; no discharge; no bleeding; womb soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Looking tells you only that it is closed today. Length must be measured.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Inner ultrasound of the length, now and every two weeks until 24 weeks",
       "tier": 1,
       "tat": 20,
       "a": "<b>34 mm at 16 weeks; 19 mm at 18 weeks, with a funnel shape.</b>",
       "k": "key",
       "why": "25 mm or less with her history is short.",
       "sec": "invest"
      },
      {
       "t": "Urine culture and swabs",
       "tier": 1,
       "tat": 30,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Infection must be excluded before any stitch.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Story",
     "q": "Two quick, painless losses of normal babies at 19 and 21 weeks. What is likely?",
     "sec": "presentation",
     "teach": "Weak neck of the womb: painless, quick, pressure or watery discharge. Preterm labour: painful contractions. Infection: fever, tender womb.",
     "options": [
      {
       "t": "The neck of the womb opens too early, without labour",
       "ok": true,
       "why": "The painless story is the diagnosis.",
       "ref": "Cervical insufficiency chapter, presentation"
      },
      {
       "t": "She worked too hard",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Work does not cause it. Do not blame her."
      },
      {
       "t": "The babies were not healthy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Both were normal and alive."
      },
      {
       "t": "Bad luck twice, so do nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A treatable cause must be looked for after two."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plan at 16 weeks",
     "q": "What is the best plan at 16 weeks, with a length of 34 mm?",
     "sec": "scenarios",
     "teach": "Three or more losses: planned stitch at 12–14 weeks. One or two: measure from 14 to 24 weeks. Stitch only if it shortens.",
     "options": [
      {
       "t": "Measure the length every one to two weeks until 24 weeks",
       "ok": true,
       "why": "With two losses many never shorten, and escape an operation.",
       "ref": "Cervical insufficiency chapter, scenarios and manage; interval STANDARD"
      },
      {
       "t": "Bed rest for five months",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not prevent it, and causes clots."
      },
      {
       "t": "Come back at 30 weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The danger lies before that."
      },
      {
       "t": "A finger examination every day",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It can bring in germs, and measures badly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "19 mm",
     "q": "At 18 weeks the length is 19 mm. No pain, no infection. What do you offer?",
     "sec": "scenarios",
     "teach": "Earlier loss + 25 mm or less before 24 weeks, one baby: stitch or progesterone in the vagina every night (200 mg, STANDARD). Decide with her.",
     "options": [
      {
       "t": "A stitch, or progesterone in the vagina every night: decide with her",
       "ok": true,
       "why": "Both lower the risk of a very early birth.",
       "ref": "Cervical insufficiency chapter, scenarios and manage"
      },
      {
       "t": "Wait for pain",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "There may be none, as before."
      },
      {
       "t": "Oxytocin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would start labour, and end the pregnancy."
      },
      {
       "t": "Antibiotics for ten weeks",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "There is no infection to treat here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dangerous stitch",
     "multi": true,
     "q": "When must no stitch be placed? Select all.",
     "sec": "pearls",
     "teach": "Infection, labour, bleeding, broken waters. And not routinely in twins.",
     "options": [
      {
       "t": "Fever and a tender womb",
       "ok": true,
       "why": "A stitch would lock the infection in, and she could die of it.",
       "ref": "Cervical insufficiency chapter, pearls and manage"
      },
      {
       "t": "Regular painful contractions",
       "ok": true,
       "why": "It would tear the neck of the womb.",
       "ref": "Cervical insufficiency chapter, manage and pearls"
      },
      {
       "t": "Waters already broken",
       "ok": true,
       "why": "The risk of infection is too high. STANDARD.",
       "ref": "Cervical insufficiency chapter, ddx; STANDARD"
      },
      {
       "t": "A length of 19 mm with an earlier loss",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That is a good reason for it."
      },
      {
       "t": "Because she is afraid",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Fear needs an explanation, not a refusal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "With the stitch",
     "q": "She has a stitch. When is it removed?",
     "sec": "glance",
     "teach": "36–37 weeks, or at once if labour begins, or with infection. Labour with a stitch tears the neck of the womb.",
     "options": [
      {
       "t": "At 36–37 weeks, or at once when labour begins",
       "ok": true,
       "why": "She must know it, and live near a hospital by then.",
       "ref": "Cervical insufficiency chapter, glance and pearls"
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The baby could not be born without a tear."
      },
      {
       "t": "During strong labour, if there is time",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It should be out at the start."
      },
      {
       "t": "At 24 weeks",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The protection would end too early."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Painless, quick loss in mid-pregnancy: think of a weak neck of the womb.</b></li><li>Measure every 1–2 weeks from 14 to 24 weeks.</li><li>25 mm or less with an earlier loss: stitch or progesterone.</li><li>No stitch with infection or labour. Out at 36–37 weeks.</li></ul>"
  });

  add({
   "id": "statue-by-the-window-24f",
   "chapter": "catatonia",
   "chapterTitle": "Catatonia",
   "title": "She stands like a statue",
   "teaser": "For three days a 24-year-old woman has stood by the window with one arm raised. She does not eat, drink or speak. 'She refuses,' says the note, and haloperidol is prescribed.",
   "specialty": "Psychiatry",
   "hue": 280,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Lorazepam Test",
   "diagnosis": "Catatonia with severe depression",
   "patient": "Woman, 24 years, 46 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "104",
    "BP": "106/68",
    "Glucose": "78 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Thirst, clots and a deadly fever are waiting."
   },
   "objectives": [
    {
     "t": "See an illness, not a refusal",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test and treat with the same drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the body",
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
   "intro": "<p>For three days she has <b>not spoken, eaten or drunk</b>. If you lift her arm, <b>it stays where you put it</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From the family: mood before, losses, voices, medicines, drugs, fits, fever, birth, odd movements, earlier episodes",
       "a": "<b>Sad for two months after a broken engagement; ate little; no voices; no drugs or medicines; no fits or fever; no earlier episode.</b>",
       "k": "key",
       "min": 1,
       "why": "Depression is one of the commonest roots of this state.",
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
       "t": "Awareness, following with the eyes, raised limb, resistance, copying of words, stiffness, fever, mouth, calves, bladder",
       "a": "<b>Eyes open, blinks when threatened; arm stays up for minutes; resists more the harder you push; repeats your words; no stiffness; dry mouth; full bladder.</b>",
       "k": "key",
       "min": 1,
       "why": "She is awake, and hears everything. Speak to her, and not about her.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, sodium, creatinine, blood count, thyroid, calcium",
       "tier": 1,
       "tat": 25,
       "a": "<b>CK 420 U/L; sodium 149; creatinine 1.3 mg/dL; the rest normal.</b>",
       "k": "key",
       "why": "She is dry. A very high CK with fever would mean the malignant form.",
       "sec": "invest"
      },
      {
       "t": "EEG, and a brain scan or lumbar puncture if there are fits, fever or odd movements",
       "tier": 2,
       "tat": 45,
       "a": "<b>EEG: no hidden fits.</b>",
       "k": "key",
       "why": "In a young woman always think of brain inflammation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Silent, motionless, limbs stay where you put them, repeats words. What is it?",
     "sec": "glance",
     "teach": "Catatonia: 3 or more signs (STANDARD): stupor, mutism, held posture, waxy limbs, resistance, repeating words or movements. Use the Bush-Francis scale.",
     "options": [
      {
       "t": "Catatonia",
       "ok": true,
       "why": "It is an emergency of the brain, and very treatable.",
       "ref": "Catatonia chapter, glance and presentation"
      },
      {
       "t": "She is stubborn",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nobody can hold up an arm for hours by will."
      },
      {
       "t": "A stroke",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Awareness and limbs do not fit, and the signs are special."
      },
      {
       "t": "Sleep",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her eyes are open, and she hears you."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The test",
     "q": "Which drug is both test and treatment?",
     "sec": "glance",
     "teach": "Lorazepam 1–2 mg IV or IM, look again after 5 minutes (IV) or 15–30 minutes (IM, STANDARD). Better = proof. Then 1–2 mg every 6–8 hours.",
     "options": [
      {
       "t": "Lorazepam 1–2 mg IV, and look again after five minutes",
       "ok": true,
       "why": "Many begin to speak within minutes.",
       "ref": "Catatonia chapter, manage"
      },
      {
       "t": "Haloperidol 5 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can turn this into the deadly form with fever."
      },
      {
       "t": "Lorazepam 20 mg IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose would stop her breathing."
      },
      {
       "t": "Cold water in her face",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is cruel, and useless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Body",
     "multi": true,
     "q": "Which bodily care does she need from today? Select all.",
     "sec": "manage",
     "teach": "IV fluid, clot prevention, bladder check, turning, food by tube if needed (slowly: refeeding), mouth care.",
     "options": [
      {
       "t": "IV fluid, and her bladder emptied",
       "ok": true,
       "why": "Three days without drink, and a full bladder she cannot report.",
       "ref": "Catatonia chapter, manage; bladder STANDARD"
      },
      {
       "t": "Protection against clots",
       "ok": true,
       "why": "A body that does not move forms clots within days.",
       "ref": "Catatonia chapter, manage and complications"
      },
      {
       "t": "Food again slowly, with thiamine first",
       "ok": true,
       "why": "After weeks of little food, refeeding can kill. STANDARD.",
       "ref": "Catatonia chapter, manage; refeeding STANDARD"
      },
      {
       "t": "Nothing until she speaks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She could die of thirst or a clot."
      },
      {
       "t": "Tie her to a chair",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Clots, sores and fear would follow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever",
     "q": "On day 3 she has 39.7 °C, is rigid, and her pressure swings. What now?",
     "sec": "scenarios",
     "teach": "Malignant catatonia (or NMS): intensive care, cooling, high-dose lorazepam, stop all dopamine blockers, electroconvulsive treatment within 48–72 hours. Exclude infection of the brain.",
     "options": [
      {
       "t": "Intensive care, cooling, more lorazepam, and electroconvulsive treatment arranged early",
       "ok": true,
       "why": "It can kill within days, and this treatment saves lives.",
       "ref": "Catatonia chapter, scenarios and glance"
      },
      {
       "t": "Haloperidol for the restlessness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "In this state haloperidol could kill her."
      },
      {
       "t": "Paracetamol, and wait a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She does not have a week."
      },
      {
       "t": "Antibiotics alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Look for infection, but this needs its own treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "She speaks again. The family asks, 'What was it, and what comes next?' What do you say?",
     "sec": "manage",
     "teach": "She was ill, not stubborn. Now treat the depression, lower lorazepam slowly, ask about suicide, plan for early signs of return.",
     "options": [
      {
       "t": "'She was ill, and heard everything. Now we treat the depression that caused it, and lower the drug slowly'",
       "ok": true,
       "why": "The root must be treated, or it returns.",
       "ref": "Catatonia chapter, manage; STANDARD"
      },
      {
       "t": "'It is over: no more treatment'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The depression is still there."
      },
      {
       "t": "'Stop the lorazepam today'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It could come back at once."
      },
      {
       "t": "'She must be watched, as she pretended'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She did not. It would hurt her deeply."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Mute, motionless, not eating: an illness, not a refusal.</b></li><li>Lorazepam 1–2 mg is test and treatment.</li><li>No haloperidol.</li><li>Fluid, clots, bladder, food. Fever = intensive care.</li></ul>"
  });

  add({
   "id": "black-eyes-no-fall-2m",
   "chapter": "neuroblastoma",
   "chapterTitle": "Neuroblastoma",
   "title": "Two black eyes, and no fall",
   "teaser": "A two-year-old boy has two black eyes. The mother swears that he did not fall. The team suspects that somebody beats him. He also limps, and is very pale.",
   "specialty": "Paediatric oncology",
   "hue": 265,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Protect and Test",
   "diagnosis": "Neuroblastoma that has spread",
   "patient": "Boy, 2 years, 10 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "146",
    "BP": "118/78",
    "Temp": "38.0 °C",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong certainty, in either direction, could cost him his life."
   },
   "objectives": [
    {
     "t": "Think of both causes at once",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the tumour gently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Spot the spinal emergency",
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
   "intro": "<p>He has <b>bruises around both eyes</b>, limps, and has become <b>pale and cross</b> over five weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Falls, who cares for him, bleeding, bone pain, walking, bowels and urine, sweating, weight, eye movements, family, vaccines",
       "a": "<b>No fall; mother and grandmother care for him; story clear and always the same; cries at night with leg pain; walks less since last week; sweats; lost 1 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "A steady story, night pain and weight loss point to an illness. Still, ask every child's safety questions.",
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
       "t": "Whole skin, eyes, belly (once, gently), leg power, reflexes, tone of the bottom, nodes, growth",
       "a": "<b>No other bruises, no marks; eyes slightly pushed forward; hard, uneven lump that crosses the middle of the belly; legs weak, brisk reflexes; bottom tone low.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak legs with brisk reflexes mean that something presses on the spinal cord. This is the emergency.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and film, clotting",
       "tier": 1,
       "tat": 20,
       "a": "<b>Haemoglobin 7.2 g/dL; platelets 71,000; clotting normal.</b>",
       "k": "key",
       "why": "The marrow is crowded out. A beating would not do this.",
       "sec": "invest"
      },
      {
       "t": "Urine for catecholamines (VMA, HVA)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Very high.</b>",
       "k": "key",
       "why": "About nine in ten of these tumours give them off (STANDARD).",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, then MRI of belly and spine",
       "tier": 1,
       "tat": 45,
       "a": "<b>Tumour from the left adrenal gland with chalk; it grows into the spinal canal and presses on the cord.</b>",
       "k": "key",
       "why": "It explains the lump and the legs.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two thoughts",
     "q": "Two black eyes without a fall. How do you think about it?",
     "sec": "pearls",
     "teach": "Keep both in mind: harm by someone, and disease (neuroblastoma, leukaemia, bleeding disorder). Blood count and urine test today, and a calm safety check.",
     "options": [
      {
       "t": "Keep both possibilities open, and test today",
       "ok": true,
       "why": "The blood count and the lump decide.",
       "ref": "Neuroblastoma chapter, pearls and Bhutan note"
      },
      {
       "t": "Call the police, and stop the tests",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The tumour would go on growing."
      },
      {
       "t": "Accept 'no fall', and send him home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Neither illness nor harm would be found."
      },
      {
       "t": "Put a cream on the bruises",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It treats a colour, not a cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Emergency",
     "q": "His legs have become weak in a week. What is the most urgent step?",
     "sec": "scenarios",
     "teach": "Cord compression: dexamethasone now, MRI today, urgent chemotherapy (or surgery). Hours decide whether he will walk.",
     "options": [
      {
       "t": "Dexamethasone now, MRI today, and call the cancer centre for treatment within hours",
       "ok": true,
       "why": "A cord that is pressed too long never recovers.",
       "ref": "Neuroblastoma chapter, manage and scenarios"
      },
      {
       "t": "Physiotherapy, and see next month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could be paralysed for life."
      },
      {
       "t": "Wait for the urine result",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It takes days, and his cord has hours."
      },
      {
       "t": "Lumbar puncture",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could worsen the squeeze."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tumour",
     "q": "What tells you that it is not a Wilms tumour?",
     "sec": "ddx",
     "teach": "Neuroblastoma: uneven, crosses the middle, chalk, sick child, bones and eyes, high VMA/HVA. Wilms: smooth, one side, well child, from the kidney.",
     "options": [
      {
       "t": "It is uneven, crosses the middle, and he is ill, with high catecholamines",
       "ok": true,
       "why": "Wilms is smooth, on one side, in a well child.",
       "ref": "Neuroblastoma chapter, ddx and presentation"
      },
      {
       "t": "His age alone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Both occur in small children."
      },
      {
       "t": "The fever alone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Fever can occur in both tumours."
      },
      {
       "t": "He is a boy",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Being a boy does not tell them apart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Honest words",
     "q": "The parents ask about his chances. What is true?",
     "sec": "glance",
     "teach": "Depends on age, spread and a gene (MYCN). Under 18 months: often very good, some vanish alone. Older with spread: serious, long treatment, and some are cured.",
     "options": [
      {
       "t": "'It is serious because it has spread. There is a real chance with long, strong treatment, and we will know more after the gene test'",
       "ok": true,
       "why": "It is honest, without taking hope away.",
       "ref": "Neuroblastoma chapter, glance and manage"
      },
      {
       "t": "'It will vanish by itself'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That is true for some babies, not for him."
      },
      {
       "t": "'There is no treatment'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is false. There is strong treatment."
      },
      {
       "t": "'Ask nobody else about it'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They have the right to other opinions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Comfort",
     "multi": true,
     "q": "What eases him today? Select all.",
     "sec": "manage",
     "teach": "Pain: morphine 0.1–0.2 mg/kg by mouth every 4–6 hours = 1–2 mg at 10 kg (STANDARD). Blood if very pale and unwell. No ibuprofen with few platelets. Same faces, parents with him.",
     "options": [
      {
       "t": "Morphine 1–2 mg by mouth, and more if needed",
       "ok": true,
       "why": "Bone pain from cancer is severe. 0.1–0.2 × 10 kg.",
       "ref": "Neuroblastoma chapter, presentation; dose STANDARD"
      },
      {
       "t": "Parents at his bed day and night",
       "ok": true,
       "why": "Fear makes pain worse, and closeness eases it.",
       "ref": "Neuroblastoma chapter; STANDARD"
      },
      {
       "t": "One gentle examination, not ten",
       "ok": true,
       "why": "The tumour can bleed when pressed.",
       "ref": "Neuroblastoma chapter; STANDARD"
      },
      {
       "t": "Ibuprofen every six hours",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His platelets are already low."
      },
      {
       "t": "Morphine 20 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is over ten times his dose, and would stop his breathing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Two black eyes without a fall: check safety AND blood count, belly, urine VMA.</b></li><li>Weak legs = cord compression: dexamethasone and MRI today.</li><li>Crosses the middle, uneven, sick child: neuroblastoma.</li><li>Babies often do well. Older children need strong treatment.</li></ul>"
  });

  add({
   "id": "itching-without-a-rash-22m",
   "chapter": "hodgkin-lymphoma",
   "chapterTitle": "Hodgkin lymphoma",
   "title": "He has taken TB tablets for five months",
   "teaser": "A 22-year-old student's neck lump is growing, although he has taken TB tablets for five months. Nobody has ever taken a sample. His skin itches, without a rash.",
   "specialty": "Haematology",
   "hue": 310,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tissue Is the Answer",
   "diagnosis": "Hodgkin lymphoma",
   "patient": "Man, 22 years, 57 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "38.2 °C",
    "Pulse": "94",
    "SpO2": "96%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A disease that is curable in most is being treated with the wrong tablets."
   },
   "objectives": [
    {
     "t": "Ask for the proof",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the right sample",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of his future before treatment",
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
   "intro": "<p>A <b>painless lump above his collarbone</b> grows on. He has <b>drenching night sweats</b>, and itches all over.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, growth, sweats, weight, itching, cough lying down, pain after alcohol, TB proof, contacts, tablets taken, HIV",
       "a": "<b>Seven months; shirt soaked at night; 57 kg, was 65; itches everywhere; coughs when lying; lump hurts after one glass of ara; TB 'assumed', never proved; no contact.</b>",
       "k": "key",
       "min": 1,
       "why": "He lost 8 of 65 kg: 12%. Pain in the lump after alcohol is rare, but typical.",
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
       "t": "All nodes, feel of them, spleen, skin, neck veins, breath lying flat, tonsils",
       "a": "<b>Rubbery nodes above the left collarbone, up to 4 cm, movable; spleen just felt; scratch marks, no rash; neck veins normal; coughs when flat.</b>",
       "k": "key",
       "min": 1,
       "why": "TB nodes stick together and soften. These are rubbery and separate.",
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
       "tat": 15,
       "a": "<b>Wide shadow in the middle of the chest.</b>",
       "k": "key",
       "why": "See it before any sedation: it may press on his windpipe.",
       "sec": "invest"
      },
      {
       "t": "A whole node removed, for tissue and TB tests",
       "tier": 1,
       "tat": 60,
       "a": "<b>Large cells with two nuclei like owl's eyes; TB tests negative.</b>",
       "k": "key",
       "why": "The whole node shows the pattern. A thin needle can miss it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, ESR, liver, HIV, hepatitis; then a whole-body scan",
       "tier": 2,
       "tat": 60,
       "a": "<b>ESR 88 mm/h; HIV negative; disease above and below the diaphragm.</b>",
       "k": "key",
       "why": "The stage decides the length of treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Question",
     "q": "What is the first question about his five months of tablets?",
     "sec": "pearls",
     "teach": "How was TB proved? No proof + no answer after 2 months = tissue now. Lymphoma can be hidden by a TB label.",
     "options": [
      {
       "t": "'How was TB proved?'",
       "ok": true,
       "why": "It was never proved, and the lump has grown.",
       "ref": "Hodgkin chapter, pearls and Bhutan note"
      },
      {
       "t": "'Did he take them on an empty stomach?'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It matters little, when the disease is another."
      },
      {
       "t": "'Shall we go on for a year?'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It would cost him a year."
      },
      {
       "t": "'Does he worry too much?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Worry does not soak shirts and grow lumps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sample",
     "q": "Which sample gives the best answer?",
     "sec": "glance",
     "teach": "Whole node (or thick core). Not a thin needle alone: Hodgkin cells are few, and the pattern matters. No steroid before it.",
     "options": [
      {
       "t": "Removal of a whole node",
       "ok": true,
       "why": "The special cells are rare, and need the whole picture.",
       "ref": "Hodgkin chapter, glance and pearls"
      },
      {
       "t": "A thin needle only",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It can miss it, and give false peace."
      },
      {
       "t": "A blood test",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No blood test proves or excludes it."
      },
      {
       "t": "A week of prednisolone, and see",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The lump would shrink, and the diagnosis blur."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before treatment",
     "multi": true,
     "q": "The treatment is ABVD. What must be done before the first dose? Select all.",
     "sec": "invest",
     "teach": "Sperm (or egg) storage, heart echo (doxorubicin), lung function (bleomycin), hepatitis B and HIV tests, vaccines where possible.",
     "options": [
      {
       "t": "Offer to store sperm",
       "ok": true,
       "why": "Treatment can cost fertility, and nobody can turn back time.",
       "ref": "Hodgkin chapter, invest and pearls"
      },
      {
       "t": "An echo of the heart, and a lung function test",
       "ok": true,
       "why": "One drug can harm the heart, and another the lungs.",
       "ref": "Hodgkin chapter, invest and complications"
      },
      {
       "t": "Tests for hepatitis B and HIV",
       "ok": true,
       "why": "Hepatitis B can wake up under treatment.",
       "ref": "Hodgkin chapter, invest; reason STANDARD"
      },
      {
       "t": "Nothing: speed is all",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "These take a few days, and protect his life after the cure."
      },
      {
       "t": "Remove all nodes by surgery",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Drugs cure it, not the knife."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cough",
     "q": "In cycle 4 he has a dry cough and breathlessness, without fever. What do you think of?",
     "sec": "scenarios",
     "teach": "Bleomycin lung injury: stop bleomycin, CT, exclude infection, steroid. Little extra oxygen: high oxygen can worsen it (STANDARD).",
     "options": [
      {
       "t": "Lung injury by bleomycin: stop that drug, and do a CT",
       "ok": true,
       "why": "Going on can scar the lungs for ever.",
       "ref": "Hodgkin chapter, scenarios and complications"
      },
      {
       "t": "A cold: go on",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next dose could kill him."
      },
      {
       "t": "The lymphoma is certainly back",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Look first for drug injury and infection."
      },
      {
       "t": "Cough syrup",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It hides the warning of a serious injury."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hope",
     "q": "He asks, 'Will I live to finish my studies?' What do you answer?",
     "sec": "glance",
     "teach": "More than 80–90% are cured. Later: thyroid, heart, second cancers need lifelong checks. Do not miss cycles.",
     "options": [
      {
       "t": "'Very probably. More than eight in ten are cured. Let us protect your health for the years after it too'",
       "ok": true,
       "why": "It is one of the most curable cancers.",
       "ref": "Hodgkin chapter, glance and complications"
      },
      {
       "t": "'Nobody can say anything'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "You can say very much, and he needs it."
      },
      {
       "t": "'No'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is untrue, and takes his hope away."
      },
      {
       "t": "'Yes, and you need no checks later'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Heart, thyroid and second cancers need follow-up."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Neck lump on TB treatment without proof, and growing: take the whole node.</b></li><li>Night sweats, weight loss, itching: think of lymphoma.</li><li>Sperm storage, heart and lung tests before ABVD.</li><li>Over 80–90% are cured.</li></ul>"
  });

  add({
   "id": "belly-after-hip-day-three-80f",
   "chapter": "acute-colonic-pseudo-obstruction",
   "chapterTitle": "Acute colonic pseudo-obstruction (Ogilvie syndrome)",
   "title": "Huge belly, no blockage",
   "teaser": "Three days after hip surgery, an 80-year-old woman's belly is as big as in late pregnancy. The surgeon looks for a blockage, and there is none.",
   "specialty": "Surgery",
   "hue": 38,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Twelve Centimetres",
   "diagnosis": "Swollen paralysed large bowel after surgery (Ogilvie syndrome)",
   "patient": "Woman, 80 years, 47 kg",
   "setting": "Regional hospital orthopaedic ward",
   "vitals": {
    "Pulse": "98",
    "BP": "128/74",
    "Temp": "37.2 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Beyond a certain width, the bowel can burst."
   },
   "objectives": [
    {
     "t": "Exclude a true blockage",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove what paralyses the bowel",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use neostigmine safely",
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
   "intro": "<p>On the <b>third day after hip surgery</b> her <b>belly has swollen enormously</b>. She has little pain.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stool, wind, vomiting, pain, medicines, drinking, earlier belly operations, weight loss, heart rhythm, asthma",
       "a": "<b>No stool for four days, a little wind today; no vomiting; morphine and amitriptyline; drank little; no earlier operation; no weight loss; no asthma.</b>",
       "k": "key",
       "min": 1,
       "why": "Morphine and amitriptyline both paralyse the bowel.",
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
       "t": "Belly, tenderness right below, rectum, hernias, wound, wetness",
       "a": "<b>Huge and hollow; soft; no tenderness on the right below; rectum empty; no hernia; dry tongue.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain or guarding at the lower right would warn of a dying bowel, as it is widest there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the belly",
       "tier": 1,
       "tat": 15,
       "a": "<b>Whole large bowel wide, the beginning (caecum) 10 cm.</b>",
       "k": "key",
       "why": "Measure it. From 12 cm on, the risk of bursting climbs.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast",
       "tier": 1,
       "tat": 35,
       "a": "<b>No blockage, no twist, no free air; wall well supplied.</b>",
       "k": "key",
       "why": "It must exclude a tumour or twist before any drug that squeezes the bowel.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, calcium, lactate, thyroid",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 2.8; magnesium 0.55 mmol/L; lactate 1.4.</b>",
       "k": "key",
       "why": "Low salts paralyse the bowel muscle.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Wide large bowel, no blockage on CT, day 3 after hip surgery. What is it?",
     "sec": "glance",
     "teach": "Ogilvie: the nerves of the bowel are out of balance. After hip surgery, caesarean, in severe illness. Exclude: tumour, volvulus, toxic colitis.",
     "options": [
      {
       "t": "The bowel is paralysed, not blocked",
       "ok": true,
       "why": "CT has excluded a blockage.",
       "ref": "Pseudo-obstruction chapter, glance"
      },
      {
       "t": "A twisted sigmoid",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The CT shows no twist anywhere."
      },
      {
       "t": "Constipation: strong laxatives",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They make gas, and stretch the bowel further."
      },
      {
       "t": "She has eaten too much",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not widen the bowel to 10 cm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First 48 hours",
     "multi": true,
     "q": "The caecum is 10 cm, without pain. What do you do first? Select all.",
     "sec": "glance",
     "teach": "Under 12 cm and no danger signs: 24–48 hours of care. Stop opioids and drugs that dry, potassium above 4, magnesium, drip, rectal tube, turn and walk, X-ray every day.",
     "options": [
      {
       "t": "Stop morphine and amitriptyline, and ease pain in other ways",
       "ok": true,
       "why": "They hold the bowel still.",
       "ref": "Pseudo-obstruction chapter, glance and pearls"
      },
      {
       "t": "Replace potassium and magnesium",
       "ok": true,
       "why": "2.8 alone can paralyse it.",
       "ref": "Pseudo-obstruction chapter, glance; targets STANDARD"
      },
      {
       "t": "A tube in the rectum, turning and walking, and a daily X-ray",
       "ok": true,
       "why": "Gas finds its way out when she moves.",
       "ref": "Pseudo-obstruction chapter, glance"
      },
      {
       "t": "Lactulose",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes gas in the bowel."
      },
      {
       "t": "Surgery at once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is for a burst or dying bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not better",
     "q": "After two days the caecum is 13 cm. Still soft and painless. Which drug?",
     "sec": "manage",
     "teach": "Neostigmine 2 mg IV slowly over 3–5 minutes (STANDARD), on a monitor, atropine drawn up. Not with blockage, slow pulse, asthma attack, recent heart attack.",
     "options": [
      {
       "t": "Neostigmine 2 mg IV slowly, on a heart monitor, with atropine ready",
       "ok": true,
       "why": "It wakes the bowel, often within minutes.",
       "ref": "Pseudo-obstruction chapter, glance and pearls"
      },
      {
       "t": "Neostigmine 20 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose could stop her heart."
      },
      {
       "t": "Neostigmine on the ward without a monitor",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her pulse can fall to 30."
      },
      {
       "t": "More time: another week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "At 13 cm the bowel could burst tomorrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pulse 34",
     "q": "Two minutes after the drug her pulse is 34, and she is pale. What do you do?",
     "sec": "drugs",
     "teach": "Atropine 0.6–1 mg IV (STANDARD), legs up, oxygen. It is the expected effect, and the reason for monitoring.",
     "options": [
      {
       "t": "Atropine IV now",
       "ok": true,
       "why": "It blocks the effect of neostigmine on the heart.",
       "ref": "Pseudo-obstruction chapter, drugs and pearls; dose STANDARD"
      },
      {
       "t": "A second dose of neostigmine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A second dose would stop her heart."
      },
      {
       "t": "Wait for ten minutes",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her heart may stop before then."
      },
      {
       "t": "Bisoprolol",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It slows the heart still more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger",
     "q": "In another patient the caecum is 11 cm, with pain on the lower right, fever and lactate of 4. What now?",
     "sec": "scenarios",
     "teach": "Dying or burst bowel: surgeon and theatre, antibiotics, no neostigmine, no scope. If only the drug fails: empty it by a scope.",
     "options": [
      {
       "t": "Call the surgeon for an operation, and give antibiotics",
       "ok": true,
       "why": "Pain, fever and lactate mean that the wall is dying.",
       "ref": "Pseudo-obstruction chapter, scenarios and glance"
      },
      {
       "t": "Neostigmine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could burst the dying wall."
      },
      {
       "t": "A rectal tube, and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She would be septic by morning."
      },
      {
       "t": "Morphine only",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It hides the pain and paralyses further."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Huge belly after surgery, little pain: X-ray, measure the caecum, CT.</b></li><li>First: stop opioids, potassium, magnesium, tube, walk.</li><li>12 cm or no answer in 48 hours: neostigmine 2 mg on a monitor, atropine ready.</li><li>Pain, fever, lactate: surgeon.</li></ul>"
  });
})();
