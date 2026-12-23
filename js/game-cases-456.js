/* Clinical Quest cases, set 456 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: pregnancy and after birth.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "mole-13w-thyroid-storm-misoprostol-hcg-follow",
   "chapter": "miscarriage-preg",
   "chapterTitle": "Miscarriage & Molar Pregnancy",
   "title": "Bleeding like grapes",
   "teaser": "A 41-year-old woman from Sarpang, 13 weeks pregnant, is bleeding and vomiting. Her womb is as big as five months. She trembles, and her pulse is 142. The plan is misoprostol tablets for a 'miscarriage', and discharge.",
   "specialty": "Obstetrics",
   "hue": 290,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Too Big, Too Soon",
   "diagnosis": "Complete molar pregnancy with hyperthyroidism",
   "patient": "Woman, 41, 13 weeks (52 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "142",
    "BP": "158/96",
    "Temp": "37.8 °C",
    "Hb": "7.8 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Emptying the womb without preparing her could cause a thyroid storm."
   },
   "objectives": [
    {
     "t": "Recognise the mole",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Empty safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Follow to zero",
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
   "intro": "<p>Bleeding with a womb <b>too big for dates</b>, tremor and a pulse of <b>142</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dates, tissue passed, vomiting, palpitations, heat, past mole, breathlessness, family wishes, group",
       "a": "<b>13 weeks by last period; passed clear grape-like bubbles; vomits 8 times daily; hot and shaking; no past mole; A negative.</b>",
       "k": "key",
       "min": 1,
       "why": "Grape-like tissue is typical; heat and shaking come from very high hCG acting on the thyroid.",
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
       "t": "Womb size, os, bleeding, neck, tremor, eyes, lungs, reflexes",
       "a": "<b>Womb at the navel (20 weeks), soft; no fetal heart; fine tremor; small goitre without eye signs; lungs clear; reflexes brisk.</b>",
       "k": "key",
       "min": 1,
       "why": "No heart sound with a large womb fits a mole; high BP before 20 weeks is another clue.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 10,
       "a": "<b>Snowstorm pattern, no fetus; both ovaries large with cysts.</b>",
       "k": "key",
       "why": "It gives the diagnosis in minutes.",
       "sec": "invest"
      },
      {
       "t": "hCG, thyroid tests, Hb, group, cross-match, chest X-ray",
       "tier": 1,
       "tat": 40,
       "a": "<b>hCG 610,000; free T4 five times normal, TSH nil; Hb 7.8; X-ray clear.</b>",
       "k": "key",
       "why": "hCG is the baseline for follow-up; chest X-ray looks for spread.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is this?",
     "sec": "ddx",
     "teach": "Molar pregnancy: womb large for dates, severe vomiting, very high hCG, early pre-eclampsia, hyperthyroid.",
     "options": [
      {
       "t": "Complete molar pregnancy",
       "ok": true,
       "why": "Snowstorm, no fetus, and hCG of 610,000.",
       "ref": "Miscarriage chapter, differential"
      },
      {
       "t": "Twins",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "There is no fetus at all."
      },
      {
       "t": "Simple miscarriage",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It would not make the womb so big, or hCG so high."
      },
      {
       "t": "Fibroids",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A pregnancy test and scan exclude this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How",
     "q": "How is the womb emptied?",
     "sec": "manage",
     "teach": "Suction evacuation by experienced surgeon with blood ready; NOT medical (misoprostol/oxytocin beforehand risks spread/bleeding).",
     "options": [
      {
       "t": "Suction in theatre by a senior surgeon, with 4 units of blood ready",
       "ok": true,
       "why": "Tablets leave tissue, bleed more and may spread cells.",
       "ref": "Miscarriage chapter, molar pregnancy"
      },
      {
       "t": "Misoprostol and home",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She could bleed heavily, and tissue would remain."
      },
      {
       "t": "Wait for it to pass",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She is bleeding, with Hb 7.8."
      },
      {
       "t": "Sharp scraping with a metal curette",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It perforates a soft, large womb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before",
     "multi": true,
     "q": "What must be done before the anaesthetic? Select all.",
     "sec": "manage",
     "teach": "Block thyroid: propranolol 40 mg 6-hourly, PTU/carbimazole, ± iodine (STANDARD); BP control; blood; anaesthetist told. Anti-D after (A negative).",
     "options": [
      {
       "t": "Propranolol and an antithyroid drug, with the anaesthetist informed",
       "ok": true,
       "why": "Surgery on an untreated thyroid can start a storm.",
       "ref": "STANDARD (not in chapter): hyperthyroidism with mole"
      },
      {
       "t": "Transfuse, and treat pressure of 158/96",
       "ok": true,
       "why": "She has little reserve for more bleeding.",
       "ref": "Miscarriage chapter, heavy bleeding; STANDARD"
      },
      {
       "t": "Rush her in within 5 minutes",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "She is stable enough for a few hours of preparation."
      },
      {
       "t": "Large fluid load",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can fill her lungs after evacuation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow-up",
     "q": "It is out. How do you follow her?",
     "sec": "manage",
     "teach": "hCG weekly until 3 normal, then monthly for 6 months (STANDARD length). Contraception until done. Rising or plateau → gestational trophoblastic neoplasia: chemotherapy cures nearly all.",
     "options": [
      {
       "t": "hCG each week until normal three times, then monthly; no pregnancy until finished; pill or implant",
       "ok": true,
       "why": "A new pregnancy would hide a cancer.",
       "ref": "Miscarriage chapter, molar pregnancy; length STANDARD"
      },
      {
       "t": "Nothing: it is out",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "About one in six needs chemotherapy."
      },
      {
       "t": "A scan in a year",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would find cancer far too late."
      },
      {
       "t": "Remove the womb of every such woman",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "hCG follow-up is enough for most."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rises",
     "q": "At week 7 hCG rises from 900 to 4,000, and she coughs blood. What is it?",
     "sec": "complications",
     "teach": "Gestational trophoblastic neoplasia with lung spread: stage, FIGO score, methotrexate or EMA-CO. Do not biopsy. Cure > 90% (STANDARD).",
     "options": [
      {
       "t": "Cancer from the mole with spread to the lungs: refer for chemotherapy, which cures most",
       "ok": true,
       "why": "Rising hCG and lung bleeding give the diagnosis.",
       "ref": "STANDARD (not in chapter): trophoblastic neoplasia"
      },
      {
       "t": "A new pregnancy: congratulate her",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She is on contraception, with bloody sputum."
      },
      {
       "t": "TB drugs",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The hCG gives the answer."
      },
      {
       "t": "Biopsy of a lung spot",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "These spots can bleed fatally."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bleeding + womb too big + severe vomiting = scan for a mole.</b></li><li>Suction by a senior, never misoprostol. Block the thyroid first.</li><li>hCG weekly to normal, no pregnancy until finished.</li><li>Rising hCG = curable cancer.</li></ul>"
  });

  add({
   "id": "hyperemesis-10w-glucose-drip-double-vision-wernicke",
   "chapter": "hyperemesis-preg",
   "chapterTitle": "Hyperemesis Gravidarum & Nausea/Vomiting of Pregnancy",
   "title": "A bag of sugar for morning sickness",
   "teaser": "A 24-year-old woman, 11 weeks pregnant, has vomited for five weeks and lost 9 kg. She gets a daily bag of 5% dextrose in a clinic in Tsirang. Today she sees double, staggers, and forgets the name of her village.",
   "specialty": "Obstetrics / Neurology",
   "hue": 120,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Vitamin Before Sugar",
   "diagnosis": "Wernicke encephalopathy from hyperemesis and dextrose",
   "patient": "Woman, 24, 11 weeks pregnant (41 kg)",
   "setting": "District hospital",
   "vitals": {
    "BP": "92/58",
    "Pulse": "118",
    "Potassium": "2.4",
    "Sodium": "119"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Hours without thiamine leave permanent memory loss."
   },
   "objectives": [
    {
     "t": "See the brain emergency",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the vomiting",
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
   "intro": "<p><b>Five weeks</b> of vomiting, <b>dextrose</b> each day, then <b>double vision</b> and confusion.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vomits per day, weight, drips and vitamins given, fits, headache, urine, pain, fever, twins, low mood",
       "a": "<b>10 times daily; 50 to 41 kg (18%); no thiamine; no fits; one litre of dextrose daily for 8 days; no pain or fever; 'I want to die'.</b>",
       "k": "key",
       "min": 1,
       "why": "Dextrose without thiamine triggers Wernicke; her words about dying need care today.",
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
       "t": "Eye movements, walk, memory, neck, reflexes, legs, belly, jaundice, tongue",
       "a": "<b>Eyes do not turn outwards fully, jerky; wide staggering walk; ankle reflexes absent; neck soft; calves normal; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Eyes, walk and mind together make the classic triad, seen in full in only a minority.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, potassium, magnesium, glucose, creatinine, ketones",
       "tier": 1,
       "tat": 20,
       "a": "<b>Na 119; K 2.4; Mg 0.5; glucose 86; creatinine 1.3; ketones 4+.</b>",
       "k": "key",
       "why": "Potassium and magnesium are needed for thiamine, heart and muscle; sodium decides the speed.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound; thyroid tests; urine culture",
       "tier": 1,
       "tat": 40,
       "a": "<b>One healthy baby of 11 weeks; no mole; TSH slightly low; no infection.</b>",
       "k": "key",
       "why": "Twins, mole and infection are causes to exclude.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is wrong with her brain?",
     "sec": "complications",
     "teach": "Wernicke: eye signs, ataxia, confusion: treat on ANY one in a vomiting pregnant woman. MRI not needed first.",
     "options": [
      {
       "t": "Wernicke encephalopathy: thiamine deficiency",
       "ok": true,
       "why": "Weeks of vomiting, then sugar without the vitamin.",
       "ref": "Hyperemesis chapter, complications"
      },
      {
       "t": "Stroke; CT first",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Both eyes, walk and memory point to a missing vitamin."
      },
      {
       "t": "Psychiatric illness",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Eye movements do not fail from sadness."
      },
      {
       "t": "Eclampsia",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She is at 11 weeks, with low pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What is the first drug?",
     "sec": "manage",
     "teach": "Thiamine 200–500 mg IV over 30 min, three times daily (STANDARD dose); then 100 mg daily. BEFORE any glucose. Prevention: 100 mg daily in all with prolonged vomiting.",
     "options": [
      {
       "t": "Thiamine 500 mg IV over 30 minutes, three times daily, before any glucose",
       "ok": true,
       "why": "It can reverse the eye signs within hours.",
       "ref": "Hyperemesis chapter, thiamine; Wernicke dose STANDARD"
      },
      {
       "t": "Another bag of dextrose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It uses up her last thiamine."
      },
      {
       "t": "Thiamine 10 mg tablet",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She vomits it, and the dose is far too small."
      },
      {
       "t": "Vitamin B12 injection",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is the wrong vitamin for this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluids",
     "q": "Sodium is 119 and potassium 2.4. Which fluid?",
     "sec": "manage",
     "teach": "0.9% saline with KCl 40 mmol/L, ≤ 10 mmol/h; magnesium 2 g; sodium rise ≤ 8 in 24 h (she is at high risk of osmotic demyelination). No dextrose, no 3% saline without fits.",
     "options": [
      {
       "t": "0.9% saline with 40 mmol/L of potassium, at 10 mmol of potassium/hour at most; magnesium; sodium up no more than 8 in 24 hours",
       "ok": true,
       "why": "She is starved, so fast correction would injure the brainstem.",
       "ref": "Hyperemesis chapter, manage; limits STANDARD"
      },
      {
       "t": "3% saline to 135 today",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "So fast a rise could paralyse her."
      },
      {
       "t": "5% dextrose with vitamins mixed in",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Sugar still comes with the vitamin, and lowers sodium."
      },
      {
       "t": "Potassium 40 mmol by fast push",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A fast push stops the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Vomiting",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "drugs",
     "teach": "Promethazine 25 mg 8-hourly, ondansetron 4–8 mg 8-hourly (after ECG and K; small cleft risk talk < 10–12 wk), enoxaparin 40 mg (20 mg if < 50 kg, STANDARD), PPI, food tube if weight falls, mental health.",
     "options": [
      {
       "t": "Regular antiemetics: promethazine first, then ondansetron after ECG and potassium",
       "ok": true,
       "why": "Low potassium with ondansetron can cause a rhythm problem.",
       "ref": "Hyperemesis chapter, drugs; ECG check STANDARD"
      },
      {
       "t": "Enoxaparin, at the lower dose for 41 kg",
       "ok": true,
       "why": "Dry, pregnant and in bed: clots are likely.",
       "ref": "Hyperemesis chapter, drugs; weight dose STANDARD"
      },
      {
       "t": "Kind, private talk about her wish to die",
       "ok": true,
       "why": "She has had five weeks of misery.",
       "ref": "Hyperemesis chapter, mental health"
      },
      {
       "t": "Tell her that it is all in her mind",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This is false, and leads to suicide."
      },
      {
       "t": "Metoclopramide for 5 weeks",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Its use is limited to 5 days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next baby",
     "q": "She recovers. What about next time?",
     "sec": "populations",
     "teach": "Recurs often: antiemetics from the first nausea, thiamine 100 mg daily, early care; memory follow-up.",
     "options": [
      {
       "t": "Start antiemetics and thiamine at the first nausea, and come early",
       "ok": true,
       "why": "It returns in most, and early care prevents this.",
       "ref": "Hyperemesis chapter, populations"
      },
      {
       "t": "Wait until she cannot stand",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "This is how she nearly lost her memory."
      },
      {
       "t": "She must not become pregnant",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The choice is hers, with a plan."
      },
      {
       "t": "It never returns",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It often returns in the next pregnancy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Long vomiting: thiamine first, then sugar.</b> Never the other way.</li><li>Eyes, walk or mind changed = Wernicke. 500 mg IV three times daily.</li><li>Correct sodium slowly, potassium and magnesium with it.</li><li>Ask about her mood. Prevent clots.</li></ul>"
  });

  add({
   "id": "mastitis-abscess-3w-stop-feeding-pump-mrsa",
   "chapter": "mastitis-preg",
   "chapterTitle": "Lactational Mastitis & Breast Abscess",
   "title": "Stop feeding that baby",
   "teaser": "A 29-year-old woman in Gelephu, three weeks after birth, has a hot red breast. She was told to stop feeding on that side, massage it hard, and pump every hour. After six days of cloxacillin there is a soft, shiny lump, and she has fever.",
   "specialty": "Obstetrics / Surgery",
   "hue": 345,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keep the Milk Moving",
   "diagnosis": "Breast abscess with resistant staphylococcus",
   "patient": "Woman, 29 (56 kg)",
   "setting": "Hospital, Gelephu",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "108",
    "BP": "112/70",
    "Lump": "5 cm"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The abscess will burst through the skin, and may poison her blood."
   },
   "objectives": [
    {
     "t": "Find the pus",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain and keep feeding",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent and recognise others",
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
   "intro": "<p>Six days of antibiotic, and now a <b>soft shiny lump</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Feeding side, tablets kept, allergy, nipple crack, hospital stay, baby's skin, past boils, mood",
       "a": "<b>Not fed from the left for 5 days; takes all tablets; deep nipple crack; caesarean with 6 days in hospital; baby has pus spots; low mood.</b>",
       "k": "key",
       "min": 1,
       "why": "Stopping feeding traps milk; a hospital stay and baby with pus spots suggest resistant staphylococcus.",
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
       "t": "Lump, skin, nipple, other breast, armpit, baby's mouth, wound, legs, womb",
       "a": "<b>5 cm soft, shiny lump at the outer left breast; skin thin, not broken; crack; baby's latch shallow; wound, womb and calves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A lump that gives way is pus; the shallow latch is the cause of the crack; other sources of fever are clear.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the breast",
       "tier": 1,
       "tat": 15,
       "a": "<b>5 cm pus with thin walls.</b>",
       "k": "key",
       "why": "It proves the abscess and guides the needle.",
       "sec": "invest"
      },
      {
       "t": "Pus and milk culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Staphylococcus aureus resistant to cloxacillin; sensitive to clindamycin and co-trimoxazole.</b>",
       "k": "key",
       "why": "Failure after 2–3 days needs a culture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "Why did six days of cloxacillin fail?",
     "sec": "complications",
     "teach": "Not better at 48–72 h: abscess or resistant germ: ultrasound + culture.",
     "options": [
      {
       "t": "Pus has formed, and the germ may be resistant",
       "ok": true,
       "why": "Antibiotics do not enter pus well.",
       "ref": "Mastitis chapter, tests and complications"
      },
      {
       "t": "She did not massage enough",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Hard massage injures the breast more."
      },
      {
       "t": "The dose needs a month",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Pus needs to be drained out."
      },
      {
       "t": "It is cancer for sure",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Three weeks after birth with pus, abscess is far more likely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "How do you drain it?",
     "sec": "manage",
     "teach": "Ultrasound-guided needle aspiration with local anaesthetic, repeat every 2–3 days; incision only if skin is dying or repeat fails. Small scar, feeding continues.",
     "options": [
      {
       "t": "Needle aspiration under ultrasound with local anaesthetic, repeated as needed",
       "ok": true,
       "why": "It heals with less scar, and she can feed the same day.",
       "ref": "Mastitis chapter, abscess"
      },
      {
       "t": "Large cut in the clinic without pain relief",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It hurts, scars, and ends feeding."
      },
      {
       "t": "Wait until it bursts",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It would destroy skin and may lead to sepsis."
      },
      {
       "t": "Squeeze it out",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Squeezing spreads the infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which antibiotic now, with a feeding baby of 3 weeks?",
     "sec": "drugs",
     "teach": "Guided by culture: clindamycin 300–450 mg 6-hourly (STANDARD), 10–14 days; co-trimoxazole avoided < 6 weeks baby/jaundice/G6PD.",
     "options": [
      {
       "t": "Clindamycin by the culture result, for 10–14 days, watching the baby's stools",
       "ok": true,
       "why": "Co-trimoxazole can worsen jaundice in a young baby.",
       "ref": "Mastitis chapter, duration; drug choice STANDARD"
      },
      {
       "t": "More cloxacillin",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "The culture shows that it is resistant."
      },
      {
       "t": "Co-trimoxazole",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It is avoided while the baby is so young."
      },
      {
       "t": "Doxycycline for a month",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It is avoided for so long in breastfeeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "multi": true,
     "q": "What do you teach her? Select all.",
     "sec": "manage",
     "teach": "Feed on demand from both sides; no over-pumping (more milk, more swelling); ice, ibuprofen 400 mg TDS; gentle strokes only; fix latch; mood check.",
     "options": [
      {
       "t": "Keep feeding from both breasts; it is safe for the baby",
       "ok": true,
       "why": "It empties the breast, and gives antibodies.",
       "ref": "Mastitis chapter, manage"
      },
      {
       "t": "Ice and ibuprofen; no hard massage; no hourly pumping",
       "ok": true,
       "why": "Extra pumping makes more milk and more swelling.",
       "ref": "Mastitis chapter, manage"
      },
      {
       "t": "Correct the latch, and ask about her mood",
       "ok": true,
       "why": "The crack let the germ in, and low mood follows pain.",
       "ref": "STANDARD (not in chapter): latch and mood"
      },
      {
       "t": "Stop feeding until the course ends",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Trapped milk makes a new abscess."
      },
      {
       "t": "Throw away milk from the right breast",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The milk is healthy and safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not settling",
     "scene": "<p>Next: a <b>44-year-old</b> woman, not breastfeeding, has a red, thick 'orange-peel' breast for 6 weeks. Two antibiotics have failed. There is no fever.</p>",
     "q": "What do you suspect?",
     "sec": "ddx",
     "teach": "Inflammatory breast cancer: urgent imaging and biopsy (core + skin).",
     "options": [
      {
       "t": "Inflammatory breast cancer: imaging and biopsy this week",
       "ok": true,
       "why": "Red breast without fever or feeding, not cured by antibiotics, is cancer until excluded.",
       "ref": "Mastitis chapter, differential"
      },
      {
       "t": "A third antibiotic",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It delays the diagnosis of a fast cancer."
      },
      {
       "t": "Eczema cream",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Eczema does not thicken the whole breast."
      },
      {
       "t": "Reassure and review in 6 months",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This cancer spreads in weeks."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Mastitis not better in 2–3 days: ultrasound and culture.</b></li><li>Aspirate pus with a needle; keep feeding from both sides.</li><li>No hard massage, no over-pumping.</li><li>Red breast without feeding or fever: biopsy.</li></ul>"
  });

  add({
   "id": "malariapreg-24w-artesunate-glucose-38-primaquine",
   "chapter": "malaria-pregnancy",
   "chapterTitle": "Malaria in pregnancy",
   "title": "Fever at twenty-four weeks",
   "teaser": "A 22-year-old woman from Sarpang, 24 weeks pregnant, came back from a village across the border. She has had fever for four days, and now she is confused. Someone gave her oral quinine and has written up primaquine. 'Artesunate is too dangerous in pregnancy,' says the note.",
   "specialty": "Infectious disease / Obstetrics",
   "hue": 60,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Same Drug, Full Dose",
   "diagnosis": "Severe falciparum malaria in pregnancy",
   "patient": "Woman, 22, 24 weeks pregnant (50 kg)",
   "setting": "Hospital, Sarpang",
   "vitals": {
    "GCS": "12",
    "Glucose": "38 mg/dL",
    "Temp": "39.8 °C",
    "Hb": "6.8 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She could die within a day, and the baby with her."
   },
   "objectives": [
    {
     "t": "Name severe malaria",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the full right drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid harm and prevent relapse",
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
   "intro": "<p>Fever, <b>confusion</b> and glucose of <b>38</b> in pregnancy after border travel.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Travel, nets, tablets taken, fits, urine, breath, bleeding, contractions, baby moves, past malaria",
       "a": "<b>Two weeks in a border village without a net; quinine tablets for 1 day; no fits; dark urine; tightenings since morning; baby moves less.</b>",
       "k": "key",
       "min": 1,
       "why": "Quinine lowers glucose further in pregnancy; dark urine and tightenings are dangers for both.",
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
       "t": "GCS, neck, lungs, spleen, jaundice, womb, fetal heart, rash, eschar",
       "a": "<b>GCS 12; neck soft; lungs clear; yellow; spleen 3 cm; womb tightens every 15 minutes; fetal heart 170; no eschar.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear lungs are the baseline, as lung swelling is common in pregnancy after fluids.",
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
       "a": "<b>38 mg/dL.</b>",
       "k": "key",
       "why": "Low sugar causes confusion, and can be fixed in one minute.",
       "sec": "invest"
      },
      {
       "t": "Rapid test and smear",
       "tier": 1,
       "tat": 15,
       "a": "<b>P. falciparum, 9% of red cells.</b>",
       "k": "key",
       "why": "It names the species and sets the baseline.",
       "sec": "invest"
      },
      {
       "t": "Hb, creatinine, bilirubin, lactate, platelets, BP",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 6.8; creatinine 1.6; bilirubin 5; lactate 5.6; platelets 41,000; BP 98/60.</b>",
       "k": "key",
       "why": "Normal pressure argues against HELLP, which looks alike.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "What do you give first?",
     "sec": "presentation",
     "teach": "Glucose 38: 50 mL of 50% (or 250 mL of 10%) dextrose IV, then drip; recheck hourly. Pregnancy + quinine: recurrent.",
     "options": [
      {
       "t": "10% dextrose 250 mL IV now, then a drip and hourly glucose",
       "ok": true,
       "why": "It may wake her, and low sugar will return.",
       "ref": "Malaria in pregnancy chapter, tests and complications; dose STANDARD"
      },
      {
       "t": "Mannitol",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Low sugar is the first cause to fix."
      },
      {
       "t": "Artesunate first, sugar later",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "A brain without sugar dies in minutes."
      },
      {
       "t": "Juice by mouth",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She could inhale it at GCS 12."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Which antimalarial?",
     "sec": "manage",
     "teach": "Artesunate IV 2.4 mg/kg = 120 mg at 0, 12, 24 h, then daily; all trimesters (WHO). Then artemether–lumefantrine 3 days.",
     "options": [
      {
       "t": "Artesunate 120 mg IV now, at 12 and 24 hours, then daily; then a full course of artemether–lumefantrine",
       "ok": true,
       "why": "2.4 mg/kg × 50 kg; it saves more mothers than quinine.",
       "ref": "Malaria in pregnancy chapter, manage"
      },
      {
       "t": "Continue oral quinine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is weaker, and drops her sugar."
      },
      {
       "t": "Chloroquine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Falciparum is resistant to it."
      },
      {
       "t": "Half dose of artesunate for the baby's sake",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Under-treating the mother kills both."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never",
     "q": "What do you do about the primaquine?",
     "sec": "populations",
     "teach": "Primaquine contraindicated in pregnancy (fetal G6PD unknown). After birth: G6PD test; when breastfed infant is 6 months (Bhutan).",
     "options": [
      {
       "t": "Cancel it: the baby's G6PD is unknown, and it could destroy his red cells",
       "ok": true,
       "why": "It is given only after birth, after testing.",
       "ref": "Malaria in pregnancy chapter, drugs and populations"
      },
      {
       "t": "Give it at a single low dose today",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is not given in pregnancy."
      },
      {
       "t": "Give it if her own G6PD is normal",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The baby's own G6PD may be low."
      },
      {
       "t": "Give double after birth on day 1",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Both must be tested, and the baby must be old enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "complications",
     "teach": "Blood (Hb 6.8) slowly with watch for pulmonary oedema; careful fluids; antibiotic for sepsis; ICU; fetal monitoring; steroids if birth is likely; avoid overload.",
     "options": [
      {
       "t": "Red cells slowly, with a close watch on her lungs",
       "ok": true,
       "why": "Hb 6.8 with 9% parasites will fall further.",
       "ref": "Malaria in pregnancy chapter, manage; threshold STANDARD"
      },
      {
       "t": "ICU, careful fluid, ceftriaxone for possible sepsis",
       "ok": true,
       "why": "Lungs fill easily in malaria with pregnancy.",
       "ref": "Malaria in pregnancy chapter, complications; ceftriaxone STANDARD"
      },
      {
       "t": "Three litres of fast saline",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could drown her lungs."
      },
      {
       "t": "Caesarean now to save the baby",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She would bleed at 41,000 platelets, and treatment saves both."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Vivax",
     "scene": "<p>Next: a woman 30 weeks pregnant has <b>P. vivax</b>. She is alert, eating and drinking.</p>",
     "q": "What treatment?",
     "sec": "manage",
     "teach": "Pv: chloroquine 25 mg/kg over 3 days, then weekly chloroquine (300 mg base) until birth; primaquine later. Net.",
     "options": [
      {
       "t": "Chloroquine for 3 days, then once a week until after birth; primaquine later, after G6PD testing",
       "ok": true,
       "why": "The weekly tablet keeps sleeping parasites quiet.",
       "ref": "Malaria in pregnancy chapter, Pv (Bhutan protocol)"
      },
      {
       "t": "Primaquine for 14 days now",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is contraindicated in pregnancy."
      },
      {
       "t": "No treatment, as vivax is mild",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It causes anaemia and small babies."
      },
      {
       "t": "IV artesunate for 7 days",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "She has no sign of severe malaria."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + travel in pregnancy: test for malaria today.</b> Glucose first in confusion.</li><li>Severe: <b>artesunate at full dose, any trimester</b>.</li><li>Never primaquine before birth.</li><li>Watch sugar, lungs, Hb. Vivax: weekly chloroquine.</li></ul>"
  });

  add({
   "id": "tbpreg-20w-refuses-xray-baby-inh-breastfeed",
   "chapter": "tb-pregnancy",
   "chapterTitle": "Tuberculosis in pregnancy",
   "title": "She thinks that it is the pregnancy",
   "teaser": "A 26-year-old woman from Thimphu, 20 weeks pregnant, has coughed for seven weeks and lost weight. She is told that 'pregnancy makes you tired', and refuses an X-ray. Her sputum shows TB. Her mother-in-law wants the tablets delayed until after the birth.",
   "specialty": "Infectious disease / Obstetrics",
   "hue": 165,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Two, Protect Three",
   "diagnosis": "Pulmonary tuberculosis in pregnancy",
   "patient": "Woman, 26, 20 weeks pregnant (47 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "38.0 °C",
    "Weight": "47 kg, down 3",
    "Hb": "9.6 g/dL",
    "HIV": "to test"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated TB is far more dangerous to her baby than the tablets."
   },
   "objectives": [
    {
     "t": "Test in spite of pregnancy",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat fully and safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the newborn",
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
   "intro": "<p><b>Seven weeks</b> of cough and <b>weight loss</b>, in a pregnancy that should add weight.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cough, sweats, blood, contacts, past TB treatment, other children, vomiting, liver, HIV risk, bleeding",
       "a": "<b>Sweats each night; blood streaks once; husband treated for TB 2 years ago, stopped early; son of 3 at home coughs; no past treatment.</b>",
       "k": "key",
       "min": 1,
       "why": "A husband who stopped early raises the fear of resistance; the coughing son needs testing this week.",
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
       "t": "Weight gain, chest, nodes, womb height, fetal heart, eyes, heart murmur, legs",
       "a": "<b>Lost 3 kg; crackles at the right top; womb at the navel; fetal heart 148; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "Weight loss at 20 weeks is never normal; no murmur argues against mitral stenosis, which also causes cough.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sputum Xpert",
       "tier": 1,
       "tat": 20,
       "a": "<b>TB found; rifampicin sensitive.</b>",
       "k": "key",
       "why": "It gives diagnosis and resistance in 2 hours.",
       "sec": "invest"
      },
      {
       "t": "HIV test, liver tests, chest X-ray with shield",
       "tier": 1,
       "tat": 40,
       "a": "<b>HIV negative; ALT 24; cavity at the right top.</b>",
       "k": "key",
       "why": "The baby gets almost no radiation; liver baseline matters before the tablets.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "X-ray",
     "q": "She refuses the X-ray for the baby's sake. What do you say?",
     "sec": "invest",
     "teach": "Shielded chest X-ray: fetal dose minimal (< 0.01 mGy; STANDARD). But Xpert positive is already enough to start.",
     "options": [
      {
       "t": "Explain that the baby gets almost no radiation with a shield; treatment starts anyway, as the sputum is positive",
       "ok": true,
       "why": "Her fear is respected, and nothing is delayed.",
       "ref": "TB in pregnancy chapter, tests"
      },
      {
       "t": "Force her",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She must agree, and would lose trust."
      },
      {
       "t": "No treatment without an X-ray",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The sputum already proves TB."
      },
      {
       "t": "Agree that it is dangerous",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It is not true, and delays care later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Delay?",
     "q": "The mother-in-law wants to wait until the birth. What do you say?",
     "sec": "manage",
     "teach": "Treat now: 2HRZE/4HR full course + pyridoxine 25 mg. TB untreated: maternal death, preterm, small baby, congenital/neonatal TB.",
     "options": [
      {
       "t": "Start now: isoniazid, rifampicin, pyrazinamide and ethambutol for 2 months, then two drugs for 4, with pyridoxine 25 mg",
       "ok": true,
       "why": "The tablets are safe, and TB is what harms the baby.",
       "ref": "TB in pregnancy chapter, manage"
      },
      {
       "t": "Wait 20 weeks",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could die, and infect the whole family."
      },
      {
       "t": "Isoniazid alone until birth",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "One drug breeds resistance."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "There is no medical reason for this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Avoid",
     "multi": true,
     "q": "Which drugs or steps are wrong or need care in her? Select all that are right to say.",
     "sec": "drugs",
     "teach": "Avoid streptomycin/aminoglycosides (fetal deafness). Watch liver monthly (higher postpartum). Rifampicin defeats hormonal pills. Vitamin K to newborn.",
     "options": [
      {
       "t": "No streptomycin: it can make the baby deaf",
       "ok": true,
       "why": "It crosses to the baby's ears.",
       "ref": "TB in pregnancy chapter, manage"
      },
      {
       "t": "Return at once for vomiting, dark urine or yellow eyes",
       "ok": true,
       "why": "Liver injury is more common around birth.",
       "ref": "TB in pregnancy chapter, complications"
      },
      {
       "t": "Vitamin K for the newborn",
       "ok": true,
       "why": "Rifampicin lowers the baby's clotting factors.",
       "ref": "TB in pregnancy chapter, manage"
      },
      {
       "t": "Stop pyridoxine to save tablets",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "She needs it to protect nerves in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Birth",
     "q": "She gives birth after 4 months of treatment, with clear sputum. How is the baby fed and protected?",
     "sec": "populations",
     "teach": "Breastfeed (safe). Mother no longer infectious: no separation, BCG at birth. If still infectious (< 2 months treatment/smear +): isoniazid preventive therapy for baby 10 mg/kg × 6 months, then BCG, mask (STANDARD dose).",
     "options": [
      {
       "t": "Breastfeed, stay together, BCG as usual, vitamin K; check the baby for signs of TB",
       "ok": true,
       "why": "She is no longer infectious, and milk is safe.",
       "ref": "TB in pregnancy chapter, populations and manage"
      },
      {
       "t": "Separate for 6 months and give formula",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It harms the baby, without any benefit."
      },
      {
       "t": "Full TB treatment for every such baby",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He has no sign of TB disease."
      },
      {
       "t": "Give BCG and isoniazid on the same day",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Isoniazid kills the live vaccine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Contacts",
     "q": "What about her 3-year-old son who coughs, and her husband?",
     "sec": "populations",
     "teach": "Son: assess: X-ray, Xpert (stool/gastric), treat if disease; if well, preventive therapy (e.g. 3HP/3HR/6H). Husband: Xpert and culture; past incomplete treatment.",
     "options": [
      {
       "t": "Examine and test both this week; treat disease, or give preventive treatment to the child if he has none",
       "ok": true,
       "why": "A small child can get TB meningitis within weeks.",
       "ref": "STANDARD (not in chapter): contact care"
      },
      {
       "t": "Wait and see if the son gets worse",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "In a young child, worse may mean meningitis."
      },
      {
       "t": "Cough syrup for the boy",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It misses TB in a contact."
      },
      {
       "t": "Only the husband matters",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The child is at the highest risk."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Losing weight in pregnancy is never normal.</b> Cough of 2 weeks: Xpert.</li><li>Treat at once with the full four drugs + pyridoxine. No streptomycin.</li><li>Breastfeeding is safe. Vitamin K at birth.</li><li>Test every contact, the smallest first.</li></ul>"
  });
})();
