/* Clinical Quest cases, set 476 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: births that must not be left to luck.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "two-scars-low-placenta-32f",
   "chapter": "placenta-accreta-spectrum",
   "chapterTitle": "Placenta accreta spectrum",
   "title": "The placenta under the scar",
   "teaser": "A 32-year-old woman with two earlier caesareans feels perfectly well at 28 weeks. The scan note says only: 'placenta low, at the front'. Nobody has reacted.",
   "specialty": "Obstetrics",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Leave It in Place",
   "diagnosis": "Placenta growing into the old caesarean scar",
   "patient": "Woman, 32 years, 60 kg",
   "setting": "District hospital antenatal clinic",
   "vitals": {
    "BP": "112/70",
    "Pulse": "84",
    "Temp": "36.7 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "At birth she could lose all her blood within minutes, if nobody has planned."
   },
   "objectives": [
    {
     "t": "Join two facts into one danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Plan the birth in the right place",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what never to do",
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
   "intro": "<p>She is <b>28 weeks pregnant</b> and has had <b>two caesareans</b>. The scan says that the <b>placenta lies low, at the front</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Earlier operations and reasons, bleeding now, urine colour, blood group, wish for more children, distance, help at home",
       "a": "<b>Two caesareans, last one three years ago; painless spotting once last week; clear urine; O-negative; two children; lives five hours away.</b>",
       "k": "key",
       "min": 1,
       "why": "Placenta over a scar + O-negative blood + five hours' distance: three reasons to plan early.",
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
       "t": "Belly, baby's position, bleeding with a gentle speculum only if needed",
       "a": "<b>Soft womb; baby lies across; no bleeding now; no finger examination was done.</b>",
       "k": "key",
       "min": 1,
       "why": "A finger in the birth canal can tear a low placenta.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Expert ultrasound with colour Doppler",
       "tier": 1,
       "tat": 40,
       "a": "<b>The dark line between placenta and womb is gone; large blood lakes; vessels reach the bladder.</b>",
       "k": "key",
       "why": "In expert hands it is more than 90% accurate.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, ferritin, antibody screen",
       "tier": 1,
       "tat": 30,
       "a": "<b>Haemoglobin 9.4 g/dL; ferritin 8; no antibodies.</b>",
       "k": "key",
       "why": "There are weeks left to fill her blood before the operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two facts",
     "q": "Low placenta at the front, and two caesarean scars. What must you suspect?",
     "sec": "glance",
     "teach": "Placenta low + earlier caesarean = suspect that it grows into the scar. Half to two-thirds are missed before birth. Expert scan now.",
     "options": [
      {
       "t": "The placenta may have grown into the scar",
       "ok": true,
       "why": "The scar has no barrier to stop its roots.",
       "ref": "Placenta accreta chapter, glance"
      },
      {
       "t": "Nothing: low placentas always move up",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Over a scar they often do not, and this one has roots."
      },
      {
       "t": "A baby that is too large",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The scan does not say so."
      },
      {
       "t": "Twins",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The scan would have shown two babies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where",
     "q": "Where and when should she give birth?",
     "sec": "manage",
     "teach": "Specialist centre with senior obstetrician, anaesthetist, surgeon, urologist, blood bank, ICU. Planned caesarean at about 35–36 weeks + 6 days, before labour. She should live nearby before that.",
     "options": [
      {
       "t": "Planned caesarean at about 35–36 weeks in the national referral hospital, living nearby beforehand",
       "ok": true,
       "why": "Planned daylight surgery with blood ready saves mothers.",
       "ref": "Placenta accreta chapter, manage and Bhutan note"
      },
      {
       "t": "Here, when labour begins",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Labour would tear the placenta, far from help."
      },
      {
       "t": "Normal birth at home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would bleed to death."
      },
      {
       "t": "At 41 weeks, to let the baby grow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She would almost surely bleed before then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The weeks before",
     "multi": true,
     "q": "What do you do in the weeks that remain? Select all.",
     "sec": "manage",
     "teach": "Iron (IV if needed), O-negative blood arranged, anti-D (STANDARD), steroids for the baby's lungs, talk about possible removal of the womb, written plan if she bleeds.",
     "options": [
      {
       "t": "Treat her anaemia with iron",
       "ok": true,
       "why": "From 9.4, she has little to lose.",
       "ref": "Placenta accreta chapter, invest and drugs"
      },
      {
       "t": "Arrange O-negative blood early",
       "ok": true,
       "why": "It is rare here, and may take weeks to find.",
       "ref": "Placenta accreta chapter, manage; blood group note STANDARD"
      },
      {
       "t": "Talk calmly about the chance that the womb must be removed",
       "ok": true,
       "why": "She must not learn it afterwards.",
       "ref": "Placenta accreta chapter, manage"
      },
      {
       "t": "Strict bed rest in the village",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Clots, and still far from a theatre."
      },
      {
       "t": "A finger examination every week",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It can start a torrent of blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surprise",
     "q": "In another hospital, a surgeon opens a womb and finds a placenta that will not come away. What must they do?",
     "sec": "scenarios",
     "teach": "Do not pull. Leave it in place, close the cord, call senior help and blood. If she bleeds: remove the womb with the placenta inside.",
     "options": [
      {
       "t": "Leave it in place, call senior help and blood, and remove the womb if she bleeds",
       "ok": true,
       "why": "Pulling opens every vessel at once.",
       "ref": "Placenta accreta chapter, glance and scenarios"
      },
      {
       "t": "Pull hard, piece by piece",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She could lose litres in minutes."
      },
      {
       "t": "Scrape the wall until it is clean",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It tears the womb and bladder."
      },
      {
       "t": "Close quickly, and tell nobody",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She and the next team must know."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "System",
     "q": "What single habit would find these women in time?",
     "sec": "pearls",
     "teach": "Every woman with an earlier caesarean: check WHERE the placenta lies at the 18–22 week scan, and write it down.",
     "options": [
      {
       "t": "At the mid-pregnancy scan, look where the placenta lies in every woman with a scar",
       "ok": true,
       "why": "One look, months before the danger.",
       "ref": "Placenta accreta chapter, pearls and Bhutan note"
      },
      {
       "t": "A scan only if she bleeds",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Most women have no warning at all."
      },
      {
       "t": "No pregnancies after a caesarean",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is not needed, and is her decision."
      },
      {
       "t": "A blood test each week",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No blood test shows it reliably."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old caesarean + low placenta = expert scan before 28–30 weeks.</b></li><li>Plan: big hospital, 35–36 weeks, blood ready.</li><li>Never pull a placenta that will not come away.</li><li>No finger examination.</li></ul>"
  });

  add({
   "id": "vomiting-at-thirty-five-weeks-26f",
   "chapter": "acute-fatty-liver-pregnancy",
   "chapterTitle": "Acute fatty liver of pregnancy (AFLP)",
   "title": "Vomiting comes back at 35 weeks",
   "teaser": "A 26-year-old woman, 35 weeks pregnant, has vomited for four days. 'Morning sickness is back,' says a neighbour. Her eyes are a little yellow, and she drinks litres of water.",
   "specialty": "Obstetrics / Hepatology",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sugar and Clotting",
   "diagnosis": "Acute fatty liver of pregnancy",
   "patient": "Woman, 26 years, 58 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "128/84",
    "Pulse": "108",
    "Temp": "37.0 °C",
    "Glucose": "43 mg/dL"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Her liver is failing, and the cure is to end the pregnancy."
   },
   "objectives": [
    {
     "t": "Know that late vomiting is never morning sickness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct sugar and clotting first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Deliver without losing time",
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
   "intro": "<p>She has <b>vomited for four days at 35 weeks</b>, is very thirsty, and seems <b>slow and confused</b> today.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, thirst, urine, belly pain, headache, itching, colour, bleeding, medicines, water and travel, twins, earlier babies",
       "a": "<b>Four days; very thirsty; aching under the ribs; no headache; no itching; gums bleed; no medicine; first baby; an ill baby nephew died suddenly, on the father's side.</b>",
       "k": "key",
       "min": 1,
       "why": "Morning sickness ends early in pregnancy. Bleeding gums mean that the liver no longer makes clotting factors.",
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
       "t": "Awareness, eyes, liver, bruises, hands held out, womb, baby's heart, reflexes",
       "a": "<b>Slow answers; slightly yellow; bruises at needle sites; slight flap; womb soft; baby's heart 156 with little variation; reflexes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A flap and slow answers mean that the liver no longer clears poisons.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose now, then every hour",
       "tier": 1,
       "tat": 1,
       "a": "<b>43 mg/dL.</b>",
       "k": "key",
       "why": "A failing liver cannot release sugar. This alone can cause confusion.",
       "sec": "invest"
      },
      {
       "t": "INR, fibrinogen, platelets",
       "tier": 1,
       "tat": 25,
       "a": "<b>INR 2.3; fibrinogen 0.9 g/L; platelets 118,000.</b>",
       "k": "key",
       "why": "In HELLP the platelets are very low, and the INR stays normal for long. Here it is the reverse.",
       "sec": "invest"
      },
      {
       "t": "Liver tests, creatinine, uric acid, white cells, ammonia",
       "tier": 1,
       "tat": 30,
       "a": "<b>ALT 380; bilirubin 5.6 mg/dL; creatinine 1.9; uric acid 9.1; white cells 19,000; ammonia raised.</b>",
       "k": "key",
       "why": "Six or more such signs point to this disease (Swansea list).",
       "sec": "invest"
      },
      {
       "t": "Hepatitis A, B, E",
       "tier": 2,
       "tat": 60,
       "a": "<b>Negative; sent for E, result later.</b>",
       "k": "key",
       "why": "Hepatitis E can kill in late pregnancy. Test, but do not wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Vomiting at 35 weeks, low sugar, high INR, high creatinine. What fits best?",
     "sec": "glance",
     "teach": "Acute fatty liver: last three months, vomiting, thirst, low glucose, high INR, kidney injury. HELLP: high pressure, very low platelets. Hepatitis: ALT in thousands (STANDARD).",
     "options": [
      {
       "t": "Acute fatty liver of pregnancy",
       "ok": true,
       "why": "Low sugar with failing clotting is its signature.",
       "ref": "AFLP chapter, glance and invest"
      },
      {
       "t": "Morning sickness",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not begin in the ninth month."
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not raise the INR."
      },
      {
       "t": "Harmless itching of pregnancy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She does not itch, and her clotting fails."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minutes",
     "q": "Glucose is 43. What do you do first?",
     "sec": "manage",
     "teach": "Glucose 10% IV: 150–200 mL quickly (STANDARD), then a running drip. Check every hour: it falls again and again.",
     "options": [
      {
       "t": "10% glucose IV now, then a continuous drip, with a test every hour",
       "ok": true,
       "why": "Her brain is starving, and so is the baby's.",
       "ref": "AFLP chapter, manage and pearls; bolus STANDARD"
      },
      {
       "t": "Sweet tea, and look again tonight",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She vomits and is drowsy."
      },
      {
       "t": "One dose, and no further checks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The liver will let it fall again within the hour."
      },
      {
       "t": "Insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Insulin at this sugar level could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order of things",
     "q": "She needs delivery. INR is 2.3 and fibrinogen 0.9. What comes just before?",
     "sec": "pearls",
     "teach": "Correct clotting first, within hours: plasma, cryoprecipitate, vitamin K; platelets if low. Then deliver. No needle in the back with this INR (STANDARD).",
     "options": [
      {
       "t": "Plasma and cryoprecipitate now, and birth as soon as the clotting allows",
       "ok": true,
       "why": "A cut without clotting would bleed without end.",
       "ref": "AFLP chapter, manage and pearls"
      },
      {
       "t": "Caesarean at once, without correction",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She could bleed to death on the table."
      },
      {
       "t": "Wait two weeks for the baby to grow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Mother and baby would die."
      },
      {
       "t": "Spinal anaesthetic now",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Bleeding around the spinal cord could paralyse her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After birth",
     "multi": true,
     "q": "The baby is born. What are the dangers in the next days? Select all.",
     "sec": "complications",
     "teach": "Heavy bleeding, low sugar, kidney failure, infection, coma. Improvement from day 2–3 (STANDARD). Worse after birth: liver unit.",
     "options": [
      {
       "t": "Heavy bleeding from the womb",
       "ok": true,
       "why": "Oxytocin, tranexamic acid and blood products must be ready.",
       "ref": "AFLP chapter, manage and complications"
      },
      {
       "t": "Low sugar for several days more",
       "ok": true,
       "why": "The liver heals slowly, over days to weeks.",
       "ref": "AFLP chapter, pearls"
      },
      {
       "t": "Kidney failure and deeper confusion",
       "ok": true,
       "why": "Worse after birth means a liver unit.",
       "ref": "AFLP chapter, scenarios"
      },
      {
       "t": "None: she is cured by the birth",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The birth ends the cause, not yet the damage."
      },
      {
       "t": "Paracetamol 6 g a day is safe for pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Even normal doses need care in a failing liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The baby",
     "q": "What does the newborn need besides warmth and milk?",
     "sec": "glance",
     "teach": "Some babies cannot burn fat (LCHAD). Low sugar with fasting can kill. Test on a blood spot, never let the baby go long without feeding, and plan the next pregnancy.",
     "options": [
      {
       "t": "A test for a fat-burning disorder, and no long gaps between feeds",
       "ok": true,
       "why": "The disorder in the baby can cause the mother's illness, and may explain the nephew.",
       "ref": "AFLP chapter, glance and manage"
      },
      {
       "t": "Nothing: the illness was only hers",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The baby can die suddenly weeks later."
      },
      {
       "t": "Water between feeds",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It adds nothing, and lowers the sodium."
      },
      {
       "t": "Fasting for 12 hours for observation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A long fast could kill the baby."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting in the last three months is never morning sickness: glucose, INR, liver, creatinine.</b></li><li>Sugar every hour.</li><li>Correct clotting, then deliver without delay.</li><li>Test the baby for a fat-burning disorder.</li></ul>"
  });

  add({
   "id": "blood-with-the-waters-34f",
   "chapter": "vasa-praevia",
   "chapterTitle": "Vasa praevia",
   "title": "The blood is not hers",
   "teaser": "The waters break, and bright blood comes with them. The mother has no pain and feels well. But the baby's heart, normal a minute ago, falls to 70.",
   "specialty": "Obstetrics",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Whose Blood Is It?",
   "diagnosis": "Torn vessels of the baby at the birth canal (vasa praevia)",
   "patient": "Woman, 34 years, 62 kg",
   "setting": "Regional hospital labour ward",
   "vitals": {
    "BP": "118/74",
    "Pulse": "88",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A baby has only about a cupful of blood."
   },
   "objectives": [
    {
     "t": "Ask whose blood it is",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act within minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find it before labour next time",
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
   "intro": "<p>At <b>36 weeks</b> her waters break with <b>bright blood</b>. She has no pain. The <b>baby's heart drops</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, amount, waters, scans, how she became pregnant, low placenta, twins, earlier caesarean",
       "a": "<b>No pain; about 100 mL; baby from IVF; placenta was low at 20 weeks and 'moved up later'; one baby.</b>",
       "k": "key",
       "min": 1,
       "why": "IVF and a placenta that was low are both warning signs for loose vessels.",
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
       "t": "Womb, her pulse and pressure, baby's heart",
       "a": "<b>Womb soft; mother pink and calm; baby's heart 70, with a slow wave-like pattern before.</b>",
       "k": "key",
       "min": 1,
       "why": "A calm mother and a dying baby: the blood is the baby's.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "A test that shows whose blood it is",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not done: there is no time.</b>",
       "k": "key",
       "why": "No test may delay this operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Think",
     "q": "Painless blood with the waters, a healthy mother, a baby's heart of 70. Who is bleeding?",
     "sec": "glance",
     "teach": "Vasa praevia: the baby's vessels run unprotected across the opening. Placenta praevia: the mother bleeds, the baby is well at first. Abruption: pain and a hard womb.",
     "options": [
      {
       "t": "The baby",
       "ok": true,
       "why": "About 80–100 mL per kg is all a baby has (STANDARD): 100 mL is a third of a 3 kg baby's blood.",
       "ref": "Vasa praevia chapter, glance; blood volume STANDARD"
      },
      {
       "t": "The mother",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her pulse and pressure are normal."
      },
      {
       "t": "Nobody: it is a normal show",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A show is slime with streaks, and the baby is well."
      },
      {
       "t": "The mother's bladder",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would not slow the baby's heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What do you do in this minute?",
     "sec": "scenarios",
     "teach": "Category 1 caesarean now (goal: within 30 minutes, faster here), usually under general anaesthetic. Call the newborn team and O-negative blood.",
     "options": [
      {
       "t": "Emergency caesarean at once, with the newborn team and O-negative blood called",
       "ok": true,
       "why": "Every minute the baby loses more blood.",
       "ref": "Vasa praevia chapter, glance and scenarios"
      },
      {
       "t": "Ultrasound to be sure",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The baby would be dead before the report."
      },
      {
       "t": "A blood test first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It kills babies by delay."
      },
      {
       "t": "Oxygen, and look again in 20 minutes",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He does not have 20 minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The newborn",
     "q": "The baby is born white, limp, with a heart rate of 80 and 3 kg. After good breaths he stays white. What next?",
     "sec": "populations",
     "teach": "O-negative blood 10 mL/kg = 30 mL over 5–10 minutes (STANDARD), repeated. Until blood is there: saline 10 mL/kg.",
     "options": [
      {
       "t": "O-negative blood, 30 mL over 5–10 minutes, and repeat as needed",
       "ok": true,
       "why": "He is empty, not only short of air. 10 × 3 = 30.",
       "ref": "Vasa praevia chapter, scenarios and populations; dose STANDARD"
      },
      {
       "t": "300 mL quickly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is more than his whole blood volume."
      },
      {
       "t": "3 mL",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is a tenth of what he needs."
      },
      {
       "t": "Only warm blankets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would die of blood loss."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before labour",
     "q": "How could this have been found in time?",
     "sec": "glance",
     "teach": "At the 20-week scan look where the cord enters. At risk: low placenta, cord at the edge, extra lobe, IVF, twins. Then an inner scan with colour Doppler.",
     "options": [
      {
       "t": "Look at the cord at the 20-week scan, and do an inner scan with colour in women at risk",
       "ok": true,
       "why": "Found before labour, more than 95% of babies live.",
       "ref": "Vasa praevia chapter, glance and pearls"
      },
      {
       "t": "By counting movements",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Movements are normal until the vessel tears."
      },
      {
       "t": "By a blood test",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There is no blood test for loose vessels."
      },
      {
       "t": "It cannot be found",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can, with one careful look."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If known",
     "multi": true,
     "q": "Another woman is found to have it at 31 weeks. What is her plan? Select all.",
     "sec": "manage",
     "teach": "Steroids for the lungs, stay in or near hospital from 30–34 weeks, planned caesarean at 34–36 weeks before labour. Never break the waters.",
     "options": [
      {
       "t": "Planned caesarean at 34–36 weeks, before labour begins",
       "ok": true,
       "why": "The vessels must not meet the breaking waters.",
       "ref": "Vasa praevia chapter, glance"
      },
      {
       "t": "Steroids for the baby's lungs",
       "ok": true,
       "why": "He will be born a little early.",
       "ref": "Vasa praevia chapter, manage"
      },
      {
       "t": "Stay in or near the hospital",
       "ok": true,
       "why": "If the waters break, minutes count.",
       "ref": "Vasa praevia chapter, glance"
      },
      {
       "t": "Break the waters at 37 weeks",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could tear the vessel at once."
      },
      {
       "t": "A normal birth at home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The baby would bleed to death."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blood with the waters, calm mother, slow baby heart: caesarean now.</b></li><li>No test may delay it.</li><li>O-negative blood for the baby: 10 mL/kg.</li><li>Look at the cord at the 20-week scan.</li></ul>"
  });

  add({
   "id": "pains-stopped-suddenly-29f",
   "chapter": "previous-caesarean-vbac",
   "chapterTitle": "Birth after previous caesarean (VBAC and repeat caesarean)",
   "title": "The contractions stopped",
   "teaser": "A 29-year-old woman with one caesarean behind her labours well. At 7 cm she cries out, and then the contractions stop. 'Good, she can rest,' says someone.",
   "specialty": "Obstetrics",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Silence Is an Alarm",
   "diagnosis": "Rupture of the womb along an old scar",
   "patient": "Woman, 29 years, 59 kg",
   "setting": "District hospital with a theatre",
   "vitals": {
    "Pulse": "128",
    "BP": "92/56",
    "SpO2": "97%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The baby may already lie outside the womb."
   },
   "objectives": [
    {
     "t": "Recognise a torn womb",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act within minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the next birth after a caesarean safely",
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
   "intro": "<p>She was in <b>good labour after an earlier caesarean</b>. After one sharp pain her <b>contractions have stopped</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Earlier operation and type of cut, drugs to start labour, pain, shoulder pain, urine, bleeding",
       "a": "<b>One caesarean, 'cut unknown'; two tablets were given to start labour this morning; one tearing pain; pain in the shoulder; pink urine; little bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Tablets to start labour (misoprostol) on a scarred womb are the likely cause.",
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
       "t": "Womb shape, tenderness, baby's parts, baby's position from below, baby's heart, catheter urine",
       "a": "<b>Belly tender all over; baby's limbs easily felt under the skin; the head has gone up again; baby's heart 60; blood in the urine.</b>",
       "k": "key",
       "min": 1,
       "why": "A head that goes back up is one of the surest signs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haemoglobin, group and match",
       "tier": 1,
       "tat": 5,
       "a": "<b>10.2 g/dL; four units requested.</b>",
       "k": "key",
       "why": "It is taken on the way to theatre, and never waited for.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Silence",
     "q": "The contractions have stopped, and the head has gone up. What does it mean?",
     "sec": "presentation",
     "teach": "Torn womb: changed baby's heart (often the first sign), pain that stays between contractions, contractions stop, head goes up, blood in urine, shock.",
     "options": [
      {
       "t": "The womb has torn",
       "ok": true,
       "why": "A torn muscle cannot contract.",
       "ref": "VBAC chapter, presentation"
      },
      {
       "t": "She is resting before pushing",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Rest does not bring shock and a slow baby's heart."
      },
      {
       "t": "The drug has worn off",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would not make the head go up."
      },
      {
       "t": "The baby has turned",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A baby does not turn at 7 cm, with shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Act",
     "q": "What do you do now?",
     "sec": "manage",
     "teach": "Immediate laparotomy: call theatre, anaesthetist, newborn team, blood. Two drips, tranexamic acid. Aim: baby out within minutes.",
     "options": [
      {
       "t": "Open her belly now: theatre, blood, and the newborn team",
       "ok": true,
       "why": "Mother and baby are both bleeding.",
       "ref": "VBAC chapter, manage and scenarios"
      },
      {
       "t": "Oxytocin, to restart contractions",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would tear the womb further."
      },
      {
       "t": "Forceps",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The head is out of reach."
      },
      {
       "t": "Transfer by road, three hours",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "You have a theatre here. Both would die on the road."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What went wrong",
     "q": "Which decision this morning was the most dangerous?",
     "sec": "pearls",
     "teach": "Misoprostol to start labour with a scar: avoid. If labour must be started: balloon or breaking the waters, by a senior, with constant heart monitoring.",
     "options": [
      {
       "t": "Starting labour with misoprostol in a scarred womb",
       "ok": true,
       "why": "It can cause contractions stronger than the scar can bear.",
       "ref": "VBAC chapter, pearls and drugs"
      },
      {
       "t": "Letting her walk about",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Walking in labour is harmless and helpful."
      },
      {
       "t": "Letting her drink water",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Water in labour does not tear a scar."
      },
      {
       "t": "Listening to the baby's heart too often",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Constant listening is what saves babies here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Honest numbers",
     "q": "A healthy woman with one low caesarean asks about a normal birth. What do you tell her?",
     "sec": "glance",
     "teach": "Works in about 72–75%, and 85–90% after an earlier normal birth. Tear in about 0.5% (1 in 200). Only where a caesarean is possible day and night.",
     "options": [
      {
       "t": "'About three in four succeed. About one in 200 has a torn womb. So we plan it in a hospital with a theatre'",
       "ok": true,
       "why": "Clear numbers let her choose.",
       "ref": "VBAC chapter, glance"
      },
      {
       "t": "'Once a caesarean, always a caesarean'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is not true for most women."
      },
      {
       "t": "'There is no risk'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She must know the 1 in 200."
      },
      {
       "t": "'You may do it at home'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A torn womb at home kills both."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who must not",
     "multi": true,
     "q": "Which women should not try a normal birth after a caesarean? Select all.",
     "sec": "glance",
     "teach": "Upright (classical) cut, earlier torn womb, placenta over the opening. Unknown scar: hospital, senior review.",
     "options": [
      {
       "t": "A woman with an upright cut in the upper womb",
       "ok": true,
       "why": "This scar tears far more often.",
       "ref": "VBAC chapter, glance and populations"
      },
      {
       "t": "A woman whose womb has torn before",
       "ok": true,
       "why": "It would very likely tear again.",
       "ref": "VBAC chapter; STANDARD"
      },
      {
       "t": "A woman whose placenta covers the opening",
       "ok": true,
       "why": "The baby cannot pass without deadly bleeding.",
       "ref": "VBAC chapter, invest; STANDARD"
      },
      {
       "t": "A woman who has had one normal birth as well",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She has the best chance of all: 85–90%."
      },
      {
       "t": "Every woman over 30",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Age alone is no reason to refuse it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Labour with a scar: if contractions stop, or the baby's heart slows, think of a tear.</b></li><li>Theatre now, not oxytocin.</li><li>No misoprostol on a scarred womb.</li><li>Plan only where a caesarean is possible day and night. Write the type of cut on her card.</li></ul>"
  });

  add({
   "id": "quiet-good-baby-day-six",
   "chapter": "neonatal-hypernatraemic-dehydration",
   "chapterTitle": "Hypernatraemic dehydration in breastfed newborns",
   "title": "Such a quiet, good baby",
   "teaser": "'He never cries,' says a proud first-time mother on day six. He sleeps through his feeds. There is brick-coloured dust in his nappy.",
   "specialty": "Neonatology",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Weigh the Quiet Baby",
   "diagnosis": "Dehydration with high sodium in a breastfed newborn",
   "patient": "Boy, 6 days, 2.6 kg",
   "setting": "Health centre, then regional hospital",
   "vitals": {
    "Pulse": "172",
    "Temp": "38.0 °C",
    "RR": "54",
    "Glucose": "52 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is dry. Water given too fast would make it swell."
   },
   "objectives": [
    {
     "t": "Weigh, and calculate the loss",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct slowly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save breastfeeding",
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
   "intro": "<p>A <b>six-day-old</b> boy is <b>sleepy and yellow</b>, and feeds for two minutes only. He was born at 3.2 kg.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Feeds, sucking, breast changes, wet nappies, stool colour, birth, fever, vomiting, formula, mother's health",
       "a": "<b>Feeds every five hours; sleeps at the breast; breasts never became full; one wet nappy a day; stool still dark; caesarean; no vomiting; no formula.</b>",
       "k": "key",
       "min": 1,
       "why": "By day 6 there should be six or more wet nappies and yellow stools (STANDARD).",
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
       "t": "Naked weight, skin, soft spot, mouth, colour, tone, cry",
       "a": "<b>2.6 kg; skin feels like dough; soft spot only slightly sunken; mouth dry; yellow to the belly; high cry when woken; refills in 3 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "With high sodium the skin hides the dryness. The scale does not.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, urea, creatinine, glucose, bilirubin, calcium",
       "tier": 1,
       "tat": 25,
       "a": "<b>Sodium 166 mmol/L; creatinine 1.6 mg/dL; glucose 52 mg/dL; bilirubin 16 mg/dL.</b>",
       "k": "key",
       "why": "Above 145 is high. 166 is dangerous.",
       "sec": "invest"
      },
      {
       "t": "Blood culture and other infection tests",
       "tier": 1,
       "tat": 20,
       "a": "<b>Taken; result later.</b>",
       "k": "key",
       "why": "38.0 °C can come from dryness, but infection must be covered until it is excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calculate",
     "q": "Born at 3.2 kg, now 2.6 kg. How much has he lost?",
     "sec": "glance",
     "teach": "(3.2 − 2.6) ÷ 3.2 = 0.19 = 19%. More than 10% = test sodium. More than 7% (STANDARD) = look at feeding.",
     "options": [
      {
       "t": "About 19%: dangerous",
       "ok": true,
       "why": "0.6 ÷ 3.2 = 0.19. Above 10% needs blood tests.",
       "ref": "Neonatal hypernatraemia chapter, glance"
      },
      {
       "t": "About 6%: normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Work it out from the birth weight."
      },
      {
       "t": "About 2%",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "600 g is a great loss for him."
      },
      {
       "t": "It does not matter: he is quiet",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He is quiet because he is ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "He is sleepy, but not in shock. How do you correct the sodium?",
     "sec": "manage",
     "teach": "Over 48 hours. Fall no more than 0.5 mmol/L an hour = at most 12 a day. Milk by tube if tolerated, or 0.9% saline with glucose. Sodium every 4 hours.",
     "options": [
      {
       "t": "Slowly over 48 hours, with a sodium test every 4 hours",
       "ok": true,
       "why": "The brain has adapted, and needs time to go back.",
       "ref": "Neonatal hypernatraemia chapter, glance and manage"
      },
      {
       "t": "To normal within six hours",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The brain would swell, with fits or death."
      },
      {
       "t": "Plain water by bottle",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It lowers the sodium far too fast."
      },
      {
       "t": "5% glucose quickly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without salt it acts like plain water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too fast",
     "q": "After eight hours sodium has gone from 166 to 154. What do you do?",
     "sec": "scenarios",
     "teach": "12 in 8 hours = 1.5 an hour, three times too fast. Slow the drip, or use more salt in it. Watch for fits. A fit: 3% saline (STANDARD).",
     "options": [
      {
       "t": "Slow the fluid, or raise its sodium: it falls three times too fast",
       "ok": true,
       "why": "12 ÷ 8 = 1.5 an hour. The limit is 0.5.",
       "ref": "Neonatal hypernatraemia chapter, manage and scenarios"
      },
      {
       "t": "Very good: go on like this",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He may have fits within hours."
      },
      {
       "t": "Go faster, to reach normal tonight",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A still faster fall could kill him."
      },
      {
       "t": "Stop all fluid until tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "He is still dry. Slow down, do not stop."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mother",
     "multi": true,
     "q": "His mother cries, 'My milk harmed him.' What do you do? Select all.",
     "sec": "manage",
     "teach": "No blame. Watch a feed, correct the hold, pump after feeds, give top-ups for now, look for causes (caesarean, retained placenta, thyroid). Most go on breastfeeding.",
     "options": [
      {
       "t": "Tell her that it is common after a caesarean, and not her fault",
       "ok": true,
       "why": "Shame ends breastfeeding faster than low milk does.",
       "ref": "Neonatal hypernatraemia chapter, populations"
      },
      {
       "t": "Watch a feed, and help with hold and sucking",
       "ok": true,
       "why": "He sleeps at the breast because he gets too little.",
       "ref": "Neonatal hypernatraemia chapter, manage"
      },
      {
       "t": "Express milk after feeds, and give it as a top-up",
       "ok": true,
       "why": "It feeds him, and builds up her supply.",
       "ref": "Neonatal hypernatraemia chapter, manage and pearls"
      },
      {
       "t": "Tell her to stop breastfeeding",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her milk is still the best food for him."
      },
      {
       "t": "Tell her to feed only every six hours",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He needs 8–12 feeds a day (STANDARD)."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "What would have found this on day 3 or 4?",
     "sec": "glance",
     "teach": "Weigh every baby on day 3–5. Count wet nappies. A sleepy baby who does not wake for feeds is a danger sign.",
     "options": [
      {
       "t": "A weight check on days 3–5, and counting wet nappies",
       "ok": true,
       "why": "Then it is still easily put right.",
       "ref": "Neonatal hypernatraemia chapter, Bhutan note"
      },
      {
       "t": "A first visit at six weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would have died before then."
      },
      {
       "t": "Sugar water for every baby",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It fills him without feeding him, and lowers the milk supply."
      },
      {
       "t": "Waiting for him to cry",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The most ill babies do not cry."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A quiet baby who does not wake for feeds is ill until weighed.</b></li><li>More than 10% loss: test sodium.</li><li>Correct over 48 hours: no more than 0.5 an hour.</li><li>Support breastfeeding. No blame.</li></ul>"
  });
})();
