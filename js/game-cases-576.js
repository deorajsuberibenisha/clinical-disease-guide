/* Clinical Quest cases, set 576 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "eleven-and-perfectly-well-38f",
   "chapter": "thrombocytopenia-approach",
   "chapterTitle": "Low platelets (thrombocytopenia) — approach in adults",
   "title": "Eleven, and perfectly well",
   "teaser": "Platelets eleven thousand! The operation's been cancelled, two donors have been called in, cortisone is running, and the family has been told of 'perhaps leukaemia'. In the middle of it all sits a woman, not a single blue spot, darning a sock. She's pricked her finger with the needle. It stopped bleeding at once.",
   "specialty": "Blood",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Trusts the Pinprick",
   "diagnosis": "False low platelets: they clump in the test tube",
   "patient": "Woman, 38 years, 57 kg",
   "setting": "Surgical ward, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "118/76",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A machine counts single grains. If the grains stick together in lumps, it doesn't see them and reports: 'None there.' The lumps form only in the tube, because of the anticoagulant in it. In the woman's veins everything is swimming as it should. One look through the microscope is worth more than two donors."
   },
   "objectives": [
    {
     "t": "Doubt a number that doesn't fit the person",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the clumping with a cheap second tube",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Sort real low platelets by urgency",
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
   "intro": "<p><b>Platelets 11,000 in the blood count before a gallbladder operation.</b> <b>No bleeding, no blue spots.</b> Two units of platelets haven't changed the figure.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BLEEDING: nose, gums, period, after teeth/births; blue spots, stool, urine; FEVER now (dengue, scrub typhus, malaria); MEDICINES last 2 weeks (heparin, cotrimoxazole, quinine, valproate, linezolid); ara; liver; HIV, hepatitis C; pregnant; earlier blood counts!; family; confused, urine dark (TTP)",
       "a": "<b>Two births and one tooth without any problem; no medicines; no fever; an old count from the pregnancy: 'platelets 24,000, repeat', then nothing more was written.</b>",
       "k": "key",
       "min": 1,
       "why": "24,000 four years ago, and she gave birth without a drop too much. The answer's been lying there for four years.",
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
       "t": "Skin (shins, under the pressure cuff), mouth, gums, eyes; spleen, liver, nodes; temperature; scab/black spot (scrub); clear in the head; joints; needle marks from this morning",
       "a": "<b>Nowhere a spot; this morning's needle mark dry; no spleen, no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "With a real 11,000 you'd find little red dots at the shins. Nobody had taken off her socks.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the blood under the microscope, at the edges of the smear too",
       "tier": 1,
       "tat": 20,
       "a": "<b>Large clumps of many platelets; red and white cells normal; no broken cells, no blasts.</b>",
       "k": "key",
       "why": "This is the test. It takes five minutes.",
       "sec": "invest"
      },
      {
       "t": "Second tube with CITRATE (blue cap), counted at once; × 1.1",
       "tier": 1,
       "tat": 20,
       "a": "<b>214,000 × 1.1 = 235,000.</b>",
       "k": "key",
       "why": "The citrate thins by a tenth, hence × 1.1. If it clumps there as well: warm tube, or count by hand.",
       "sec": "invest"
      },
      {
       "t": "Look at the machine's curve and the warning flag",
       "tier": 1,
       "tat": 2,
       "a": "<b>'Platelet clumps?' was printed on it.</b>",
       "k": "key",
       "why": "The machine had said so itself. Down at the bottom, very small.",
       "sec": "invest"
      },
      {
       "t": "Old blood counts",
       "tier": 1,
       "tat": 10,
       "a": "<b>24,000 in the pregnancy, 310,000 in a citrate tube at the time.</b>",
       "k": "key",
       "why": "The same story was solved four years ago and forgotten.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What doesn't fit?",
     "q": "11,000, yet no spot, dry needle marks. What do you do first?",
     "sec": "glance",
     "teach": "LOW platelets: 1. TRUE? (smear, citrate tube, curdled sample?). 2. BLEEDING or < 10,000? 3. BROKEN cells, blasts? 4. FEVER? 5. MEDICINE? 6. OLD counts. WHOEVER feels well with < 20,000 and has no dots: the TUBE is guilty until proven otherwise. ALSO false LOW: clot in the tube, giant platelets.",
     "options": [
      {
       "t": "Look at the smear and take a second sample in a citrate tube",
       "ok": true,
       "why": "Five minutes before two more donors.",
       "ref": "Thrombocytopenia chapter, glance (confirm it is real: citrate), pearls (treating EDTA clumping)"
      },
      {
       "t": "Two more units of platelets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Two have already gone into a healthy woman."
      },
      {
       "t": "Marrow sample",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A big needle for a small tube fault."
      },
      {
       "t": "Refer her to India today",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The microscope is in the next room."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "235,000",
     "q": "Clumps in the smear, 235,000 in the citrate tube. What do you tell the ward?",
     "sec": "pearls",
     "teach": "STOP cortisone (a few days: may be stopped at once), NO more platelets. OPERATION can go on. EXPLAIN to the family: healthy blood, sticky TUBE. WRITE in big letters on the FOLDER + CARD for her: 'EDTA clumping: only citrate tube'. TELL lab: always look at the smear with < 100,000 new. APOLOGISE for the fright.",
     "options": [
      {
       "t": "'She's healthy. Stop the cortisone, she can be operated on tomorrow, and a card for her purse: always a citrate tube'",
       "ok": true,
       "why": "The husband hugged the lab technician.",
       "ref": "Thrombocytopenia chapter, overview (spurious: EDTA clumping), invest; card STANDARD"
      },
      {
       "t": "'Finish the cortisone course to be on the safe side'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Treatment for an illness of the tube."
      },
      {
       "t": "'Repeat in EDTA every day'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It'll be wrong every day."
      },
      {
       "t": "'Never operate on her'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her clotting is better than the paperwork."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When it's true",
     "q": "The bed next door: man, 27, 9,000, red dots all over his legs, gums bleeding, otherwise fit; smear: few large platelets, everything else normal. What is it, and what do you do?",
     "sec": "manage",
     "teach": "IMMUNE (ITP): well, ONLY platelets low, dots. TEST HIV, hepatitis B + C. TREAT if BLEEDING or < 20–30,000: PREDNISOLONE 1 mg/kg (max 80) for 2–3 weeks, then down; or DEXAMETHASONE 40 mg × 4 days. SEVERE bleed: + IVIG 1 g/kg + platelets + tranexamic acid. PLATELETS alone fizzle out. NO ibuprofen, no injection in muscle.",
     "options": [
      {
       "t": "Immune thrombocytopenia: test HIV and hepatitis C, prednisolone 1 mg per kilo, tranexamic acid for the gums",
       "ok": true,
       "why": "Here the dots confirm the number.",
       "ref": "Thrombocytopenia chapter, manage, drugs (prednisolone 1 mg/kg; tranexamic acid), ddx (isolated, well: ITP)"
      },
      {
       "t": "Certainly clumps again",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He's bleeding, and the smear shows no clumps."
      },
      {
       "t": "Only a platelet transfusion",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "They're eaten up within hours."
      },
      {
       "t": "Ibuprofen for the aching legs",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It takes away the strength of the last ones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which one now?",
     "multi": true,
     "q": "Four more low counts on the same evening. Which decisions are right? Select all that apply.",
     "sec": "ddx",
     "teach": "BROKEN cells + confused/kidney/fever: TTP: PLASMA exchange in HOURS, NO platelets. FEVER day 4–6, haematocrit up: DENGUE: fluid, watch, NO preventive platelets. BLACK scab: DOXYCYCLINE. HEPARIN 5–10 days, HALVED: HIT: stop all heparin, other thinner. PREGNANT > 20 weeks + belly pain + pressure: HELLP. BLASTS: leukaemia.",
     "options": [
      {
       "t": "Woman, 41, 14,000, confused, broken red cells in the smear: plasma exchange today, until then plasma, no platelets",
       "ok": true,
       "why": "Here platelets would feed the clots in the brain.",
       "ref": "Thrombocytopenia chapter, pearls (platelets in TTP: check film first), ddx (schistocytes)"
      },
      {
       "t": "Man, 33, dengue day 5, 28,000, no bleeding: fluid and close checks, no platelets",
       "ok": true,
       "why": "The number comes back by itself in a few days.",
       "ref": "Thrombocytopenia chapter, scenarios (day 5 fever, platelets 30: no prophylactic platelets)"
      },
      {
       "t": "Woman, 66, day 7 of enoxaparin after a hip operation, from 260,000 to 105,000: stop it, use a different thinner",
       "ok": true,
       "why": "Few platelets, and yet clots: a trap.",
       "ref": "Thrombocytopenia chapter, scenarios (post-op day 7 on enoxaparin: HIT)"
      },
      {
       "t": "Man, 19, 60,000, fever, black scab in the armpit: prednisolone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That's scrub typhus. He needs doxycycline."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do we learn?",
     "q": "In the morning meeting: 'How did it come to that?' What do you suggest?",
     "sec": "followup",
     "teach": "RULE for the ward: number doesn't fit the PERSON → repeat before you treat. LAB: every NEW value < 100,000: smear before release, call. TIME: tubes counted within 1–4 h. TRANSFUSION needs a reason AND a look at the patient. NO blame: write the case up. SAME trick: false HIGH potassium (haemolysed), false low sugar, false low sodium.",
     "options": [
      {
       "t": "A rule: every new value under 100,000 is looked at in the smear before it's released, and before every transfusion someone looks at the patient",
       "ok": true,
       "why": "The case was worth more than a lecture.",
       "ref": "Thrombocytopenia chapter, flows (repeat in citrate, film, old counts); patient safety STANDARD"
      },
      {
       "t": "Dismiss the laboratory technician",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The machine had printed the warning. The system overlooked it."
      },
      {
       "t": "Don't tell anyone, it's embarrassing",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then it happens again in March."
      },
      {
       "t": "No more blood counts before operations",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The count wasn't the mistake. Believing it blindly was."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Trusts the pinprick.</b></li><li>A frightening number in a well person: first repeat, then treat.</li><li>Clumps in the smear and a normal count in a citrate tube: the tube is ill, not the patient.</li><li>Real and urgent: bleeding, below 10,000, broken cells, blasts, fever.</li><li>No platelets in TTP. Give her a card, or it all begins again.</li></ul>"
  });

  add({
   "id": "the-perfect-blood-gas-23f",
   "chapter": "blood-gas-interpretation",
   "chapterTitle": "Blood gas interpretation (arterial and venous)",
   "title": "The perfect blood gas",
   "teaser": "pH 7.41. The houseman ticks it: 'Normal gas, she can go home.' Behind him she's vomiting for the twentieth time and smells of overripe apples. Two opposite illnesses are pulling at the same rope, equally strong. The rope isn't moving. From far off it looks like peace.",
   "specialty": "Emergency and metabolism",
   "hue": 154,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts the Gap",
   "diagnosis": "Diabetic ketoacidosis hidden by days of vomiting (mixed disturbance)",
   "patient": "Woman, 23 years, 50 kg",
   "setting": "Emergency room, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "122",
    "BP": "98/60",
    "SpO2": "99%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Vomiting takes acid out of the body. Ketones bring acid in. If both happen at the same time, the pH stands in the middle and smiles. The lie is only uncovered by a sum that every pupil can do: sodium minus chloride minus bicarbonate. If the gap is big, there's acid in the room, whatever the pH says."
   },
   "objectives": [
    {
     "t": "Calculate the gap with every blood gas, even with a normal pH",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See through two disturbances at the same time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get potassium and insulin in the right order",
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
   "intro": "<p><b>Vomiting for four days, weak, thirsty.</b> <b>Blood gas: pH 7.41, CO2 38, bicarbonate 24: 'all normal'.</b> Diabetes since 14; insulin stopped 'because I'm not eating'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "VOMITING since when, how often, blood; belly; INSULIN: when last, why stopped?; thirst, urine; fever, cough, burning urine; pregnant?; alcohol, methanol, aspirin, metformin/dapagliflozin; eating; medicines; weight; earlier ketoacidosis; money, cold chain, mood",
       "a": "<b>No insulin for three days ('not eating, so no insulin'); period regular; no alcohol; burning when passing urine for five days.</b>",
       "k": "key",
       "min": 1,
       "why": "'Not eating, so no insulin' is the most dangerous sentence in type 1 diabetes. And it's almost always been told to them by somebody.",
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
       "t": "Smell; breathing DEEP?; clear; tongue, skin fold, refill, pressure standing; belly; flanks; temperature; injection places; weight; muscle strength (potassium)",
       "a": "<b>Smells of apples; breathing not strikingly deep; dry tongue; refill 4 seconds; legs weak; flank on the right tender.</b>",
       "k": "key",
       "min": 1,
       "why": "The breathing isn't deep because the pH is 'normal'. The most famous sign is missing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium 142, chloride 88, bicarbonate 24: calculate",
       "tier": 1,
       "tat": 2,
       "a": "<b>142 − 88 − 24 = 30 (normal up to 12).</b>",
       "k": "key",
       "why": "18 acids too many. But the bicarbonate isn't lowered: so just as much must have been added from somewhere: vomiting.",
       "sec": "invest"
      },
      {
       "t": "Sugar and ketones from the finger",
       "tier": 1,
       "tat": 2,
       "a": "<b>326; ketones 6.1.</b>",
       "k": "key",
       "why": "Over 3 is ketoacidosis. Nobody had measured it because the gas was 'normal'.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, phosphate, kidney",
       "tier": 1,
       "tat": 30,
       "a": "<b>2.8; 1.4; 2.2; 1.4.</b>",
       "k": "key",
       "why": "So LOW before treatment: insulin now would push it down further, up to standstill.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Sinus rhythm 122, flat T waves, U waves.</b>",
       "k": "key",
       "why": "The heart confirms: potassium first.",
       "sec": "invest"
      },
      {
       "t": "Urine, culture; pregnancy test",
       "tier": 1,
       "tat": 60,
       "a": "<b>Germs, white cells; negative.</b>",
       "k": "key",
       "why": "The infection was the trigger.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal?",
     "q": "pH 7.41, CO2 38, bicarbonate 24. What do you do before you put a tick?",
     "sec": "glance",
     "teach": "FIVE steps ALWAYS: 1. PERSON. 2. pH. 3. CO2 or bicarbonate? 4. COMPENSATION: CO2 expected = 1.5 × bicarb + 8 ± 2. 5. GAP = Na − Cl − bicarb (albumin low: + 2.5 per g). > 12: KETONES, LACTATE, KIDNEY, POISON (methanol, aspirin…). GAP large + bicarbonate normal = acid AND vomiting. NORMAL pH + sick person: calculate twice.",
     "options": [
      {
       "t": "Work out the gap: 142 minus 88 minus 24 makes 30. There's a lot of acid here, hidden by the vomiting",
       "ok": true,
       "why": "A sum on the back of a glove box.",
       "ref": "Blood gas chapter, glance (anion gap, delta ratio), scenarios (delta ratio > 2: plus metabolic alkalosis)"
      },
      {
       "t": "Tick it, home with an antiemetic",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She'd be dead by the day after tomorrow."
      },
      {
       "t": "Repeat the gas in four hours",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It'd probably be just as beautiful."
      },
      {
       "t": "A stomach camera because of the vomiting",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The answer's in her finger, not in her stomach."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two illnesses",
     "q": "The houseman: 'But where has the acid gone?' How do you explain it?",
     "sec": "patho",
     "teach": "GAP too big by: 30 − 12 = 18. Bicarbonate SHOULD be: 24 − 18 = 6. IT IS 24: so 18 have been added: VOMITING (loses acid) + dryness. WITHOUT vomiting: pH ~7.17. TREAT BOTH: insulin for the ketones, SALT WATER + POTASSIUM for the vomiting part. CHLORIDE 88: low = sign of vomiting. NO bicarbonate.",
     "options": [
      {
       "t": "'The ketones have used up 18, and four days of vomiting have put 18 back in. Without the vomiting she'd be at 6'",
       "ok": true,
       "why": "He wrote it down and never forgot it again.",
       "ref": "Blood gas chapter, scenarios, subtitle (delta ratio); arithmetic STANDARD"
      },
      {
       "t": "'The laboratory has made a mistake'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then the ketones, the smell and the ECG would be mistaken, too."
      },
      {
       "t": "'The kidney has compensated for it completely'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Compensation never brings the pH back to quite normal."
      },
      {
       "t": "'It's a mild ketoacidosis'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Ketones 6.1 and gap 30 aren't mild."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First which?",
     "q": "Potassium 2.8. The nurse has the insulin drip ready, 'as with every ketoacidosis'. What do you say?",
     "sec": "drugs",
     "teach": "POTASSIUM < 3.5: NO INSULIN YET. SALINE 1 litre in the 1st hour (15–20 ml/kg) + POTASSIUM 10–20 mmol/h (over 10: ECG on), MAGNESIUM 2 g = 8 mmol. POTASSIUM ≥ 3.5: INSULIN 0.1 units/kg/h = 5 units/h, + 20–30 mmol potassium in every litre, goal 4–5. > 5.5: insulin without potassium. NEVER potassium as a push.",
     "options": [
      {
       "t": "'Wait with the insulin: first a litre of saline and potassium 20 mmol an hour on the monitor, magnesium. From 3.5 we'll start with 5 units an hour'",
       "ok": true,
       "why": "One hour of patience against a cardiac arrest.",
       "ref": "Potassium before insulin STANDARD (ADA 2024 consensus, JBDS); Blood gas chapter, manage (treat the cause)"
      },
      {
       "t": "'Yes, 5 units an hour at once'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The potassium falls below 2 and the heart stands still."
      },
      {
       "t": "'Potassium 40 mmol quickly by hand into the vein'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed in by hand it can stop the heart within seconds."
      },
      {
       "t": "'Bicarbonate 100 ml'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It drives the potassium into the cells and the pH far too high."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six hours later",
     "q": "Potassium 4.0, sugar 188, ketones 2.4. The night doctor wants to stop the insulin: 'Sugar's normal!' What do you say?",
     "sec": "followup",
     "teach": "GOAL is KETONES gone, not sugar: < 0.6 and gap ≤ 12. SUGAR < 250: GLUCOSE 5–10% in ADDITION, insulin halved to 0.05/kg/h = 2.5 units/h, DON'T stop. LONG-ACTING insulin: carry on/give early. EATS + ketones gone: injection under the skin, drip off 1–2 HOURS LATER. POTASSIUM every 2–4 h. INFECTION: ceftriaxone 1–2 g.",
     "options": [
      {
       "t": "'Keep going: add glucose, insulin at half the rate, until the ketones are below 0.6'",
       "ok": true,
       "why": "The sugar was only the smoke. The fire is still glowing.",
       "ref": "DKA resolution STANDARD (ADA 2024); Blood gas chapter, followup (repeat after interventions)"
      },
      {
       "t": "'Yes, stop, otherwise she'll go low'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "In four hours the ketones would be back."
      },
      {
       "t": "'Double the insulin so that the ketones go faster'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Without glucose she goes too low, and the potassium too."
      },
      {
       "t": "'Look at the pH, it's normal'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It was normal at the very beginning, too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read four gases",
     "multi": true,
     "q": "Four gases from the ward. Which are read correctly? Select all that apply.",
     "sec": "scenarios",
     "teach": "7.10/CO2 20/HCO3 6: expected 1.5 × 6 + 8 = 17 ± 2: 20 is a little HIGH: he's TIRING: tube? 7.46/20/14 + gap 24: fast breathing AND acid: ASPIRIN/sepsis. 7.24/82/34: chronic lung + acute: NIV, oxygen 88–92%. 7.32/30/15, gap 11: DIARRHOEA/kidney tubules. VENOUS gas: pH + bicarbonate good, oxygen NOT.",
     "options": [
      {
       "t": "7.46, CO2 20, bicarbonate 14, gap 24, ringing ears: think of aspirin poisoning",
       "ok": true,
       "why": "Two disturbances again, this time breathing and acid.",
       "ref": "Blood gas chapter, glance (mixed disorders); salicylate STANDARD"
      },
      {
       "t": "7.24, CO2 82, bicarbonate 34, COPD, sleepy on 10 litres of oxygen: oxygen down to 88–92%, breathing mask",
       "ok": true,
       "why": "The high bicarbonate says: it's been there for a long time. The pH says: now it's tipping.",
       "ref": "Blood gas chapter, scenarios (pCO2 rising on oxygen: NIV), populations (COPD)"
      },
      {
       "t": "7.32, CO2 30, bicarbonate 15, gap 11, diarrhoea for five days: loss of bicarbonate through the gut",
       "ok": true,
       "why": "No gap, no foreign acid. Fluid and potassium.",
       "ref": "Blood gas chapter, flows (metabolic: Winters, anion gap)"
      },
      {
       "t": "Venous sample, oxygen 38: he urgently needs a tube",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In a vein 38 is normal. Put a clip on his finger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts the gap.</b></li><li>A normal pH doesn't prove a normal person. Always calculate: sodium minus chloride minus bicarbonate.</li><li>Large gap and normal bicarbonate: acid plus vomiting.</li><li>Potassium below 3.5: first potassium, then insulin.</li><li>The aim is ketones gone, not sugar normal. And: never stop insulin just because of not eating.</li></ul>"
  });

  add({
   "id": "stop-all-blood-thinners-58m",
   "chapter": "antiplatelet-therapy",
   "chapterTitle": "Antiplatelet therapy: indications, DAPT duration and bleeding",
   "title": "'Stop all blood thinners'",
   "teaser": "The slip of paper for the hernia operation is a photocopy, the same for everyone: 'Nil by mouth from midnight. Bring your own blanket. Stop all blood thinners 7 days before.' He's an orderly man. He's done everything exactly as it says. In his chest pocket there's a card from Kolkata, folded small.",
   "specialty": "Heart and vessels",
   "hue": 2,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Unfolds the Card",
   "diagnosis": "Blocked heart stent after stopping both platelet tablets too early",
   "patient": "Man, 58 years, 70 kg",
   "setting": "Surgical outpatient, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "128/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "A new stent is a piece of bare wire mesh in the blood. Until skin has grown over it, two tablets keep the platelets away. In the first months, whoever takes them away risks the pipe closing within minutes. A hernia can wait six months. A stent can't."
   },
   "objectives": [
    {
     "t": "Ask of every blood thinner: why, since when, until when?",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know which operation waits and which doesn't",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Act within minutes when the stent closes",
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
   "intro": "<p><b>Comes for the check before a planned groin hernia operation in three days.</b> <b>Aspirin and clopidogrel stopped four days ago as written on the slip.</b> Hernia doesn't hurt, goes back easily.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHICH tablets, WHY, SINCE when, STOP date?; STENT: where, when, how many, infarction or planned?; card/letter!; chest pain now; sugar, kidney, smoking; bleeding, stomach ulcer; other thinners (atrial fibrillation, valve); hernia: hard, vomiting, stuck?; omeprazole; allergies",
       "a": "<b>Card: 'Heart attack, one stent in the front artery, 18 November. Aspirin + clopidogrel for 12 MONTHS.' That's five weeks ago. No pain so far.</b>",
       "k": "key",
       "min": 1,
       "why": "Five weeks. In the first three months the danger is greatest.",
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
       "t": "Pulse, pressure, heart murmur, lungs, legs; needle place on the wrist/groin; hernia: soft, goes back?, red?; blue spots; stool black?; weight",
       "a": "<b>All quiet; hernia the size of an egg, soft, slips back.</b>",
       "k": "key",
       "min": 1,
       "why": "It can wait. Nothing about this hernia is urgent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now",
       "tier": 1,
       "tat": 5,
       "a": "<b>Sinus rhythm 76, normal.</b>",
       "k": "key",
       "why": "The infarction was treated in time and left no trace. Keep the strip for comparison: soon you'll be glad of it.",
       "sec": "invest"
      },
      {
       "t": "Troponin",
       "tier": 1,
       "tat": 60,
       "a": "<b>Not raised.</b>",
       "k": "key",
       "why": "The stent is still open. Luck so far.",
       "sec": "invest"
      },
      {
       "t": "Blood count, kidney, stool for blood",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 13.8; 0.9; negative.</b>",
       "k": "key",
       "why": "No reason not to give both tablets.",
       "sec": "invest"
      },
      {
       "t": "Ring the heart centre",
       "tier": 1,
       "tat": 15,
       "a": "<b>'Never stop! Tablets TODAY, move the operation by at least six, better twelve months.'</b>",
       "k": "key",
       "why": "The number is on the card. A phone call costs less than a stent.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The slip",
     "q": "Stent five weeks old, tablets stopped four days ago, operation in three days. What do you do?",
     "sec": "scenarios",
     "teach": "TODAY: ASPIRIN 300 mg + CLOPIDOGREL 300 mg as a start, then 75 + 75 daily. OPERATION OFF: after INFARCTION 12 (at least 6, in need 3) MONTHS, planned stent 6 (3) months. ONLY then stop clopidogrel 5 days before, ASPIRIN GOES ON. TWO blood thinners need the CARDIOLOGIST's yes. EMERGENCY (gut stuck): operate WITH aspirin.",
     "options": [
      {
       "t": "Both tablets again now, with a loading dose, postpone the hernia by months, ring the heart centre",
       "ok": true,
       "why": "The hernia is a nuisance. The stent is his life.",
       "ref": "Antiplatelet chapter, scenarios (stent 4 weeks ago, needs hernia repair: postpone), glance (never stop DAPT early)"
      },
      {
       "t": "Carry on as planned, seven days are the rule",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The rule is for people without a new stent."
      },
      {
       "t": "Aspirin again, clopidogrel only after the operation",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "One isn't enough in the first months."
      },
      {
       "t": "Heparin injections as a replacement",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They don't stop platelets. A deceptive safety."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the corridor",
     "q": "While you're ringing he sits down on the floor: pressure in the chest, grey, cold sweat. ECG: the ST segments at the front tower up. What do you do?",
     "sec": "complications",
     "teach": "STENT SHUT = biggest INFARCTION: MINUTES. DEFIBRILLATOR beside him. ASPIRIN 300 chewed + CLOPIDOGREL 300 (600 or ticagrelor 180 only if he goes straight to the catheter, NOT with dissolving). HEART CATHETER ≤ 120 min reachable? YES: there. NO (Mongar!): DISSOLVE within 10–30 min: TENECTEPLASE 70–79 kg: 40 mg (or streptokinase 1.5 million) + ENOXAPARIN 30 mg i.v. + 70 mg under the skin. THEN catheter within 3–24 h.",
     "options": [
      {
       "t": "Defibrillator to him, aspirin 300 mg, clopidogrel 300 mg, clot-dissolving within 30 minutes, helicopter to the heart centre",
       "ok": true,
       "why": "Here you're the heart centre. For the first hour.",
       "ref": "Antiplatelet chapter, glance (stent thrombosis risk); STEMI care STANDARD (ESC 2023)"
      },
      {
       "t": "Drive him to Thimphu, there'll be a catheter there one day",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Ten hours by road. The muscle dies in two."
      },
      {
       "t": "Wait for the second troponin",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The ECG has said everything."
      },
      {
       "t": "Diclofenac against the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It makes the infarction bigger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stomach protection",
     "q": "He's survived. Clopidogrel and aspirin for another year. He once had a stomach ulcer. What goes with them?",
     "sec": "drugs",
     "teach": "STOMACH: PANTOPRAZOLE 40 mg (OMEPRAZOLE/esomeprazole weaken CLOPIDOGREL). HELICOBACTER: test + treat. NO ibuprofen/diclofenac: PARACETAMOL. EAST ASIANS: clopidogrel weaker in many: after a stent closed: TICAGRELOR 90 mg × 2 (breathless? harmless mostly) or PRASUGREL (not after stroke, ≥ 75, < 60 kg). BLACK stool: come, don't stop by yourself.",
     "options": [
      {
       "t": "Pantoprazole instead of omeprazole, test for Helicobacter, no diclofenac, and ask whether ticagrelor would be better after this event",
       "ok": true,
       "why": "Small choices with great weight.",
       "ref": "Antiplatelet chapter, subtitle (avoid omeprazole; H. pylori; CYP2C19 in East Asians), glance (add PPI)"
      },
      {
       "t": "Omeprazole as always",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It slows down exactly the enzyme that switches clopidogrel on."
      },
      {
       "t": "Leave out aspirin because of the stomach",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Not in the first months, and not on your own."
      },
      {
       "t": "No protection, he has no pain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Bleeding often comes without pain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others with thinners",
     "multi": true,
     "q": "Which decisions for the operating list are right? Select all that apply.",
     "sec": "manage",
     "teach": "ASPIRIN after infarction/stroke/stent: GOES ON with almost everything (not: brain, spinal cord, back of the eye, prostate by advice). TOOTH, cataract, skin: continue EVERYTHING. HEALTHY, aspirin 'as prevention': stop it for good: bleeds more than helps. ATRIAL FIBRILLATION + stent: three together ≤ 1 week, then blood thinner + clopidogrel. PRE-ECLAMPSIA: 75–150 mg from week 12.",
     "options": [
      {
       "t": "Woman, 66, aspirin after a stroke, gallbladder operation: aspirin goes on",
       "ok": true,
       "why": "A little more dabbing against a second stroke.",
       "ref": "Antiplatelet chapter, manage (continue aspirin for most procedures), subtitle"
      },
      {
       "t": "Man, 72, clopidogrel and aspirin, a tooth out: stop nothing, press well, tranexamic acid mouthwash",
       "ok": true,
       "why": "A tooth can be pressed. A stent can't.",
       "ref": "Antiplatelet chapter, subtitle (surgery); dental care STANDARD (SDCEP)"
      },
      {
       "t": "Man, 61, healthy, takes aspirin 'so that nothing happens': stop it for good",
       "ok": true,
       "why": "Without vascular illness it bleeds more often than it protects.",
       "ref": "Antiplatelet chapter, scenarios (healthy 60-year-old wants aspirin), glance (primary: not routine)"
      },
      {
       "t": "Woman, 70, atrial fibrillation and new stent: apixaban, aspirin and clopidogrel for a whole year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Three for a year bleed far too often. At most one week to one month."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The photocopy",
     "q": "What do you do with the slip?",
     "sec": "followup",
     "teach": "SYSTEM, not the patient. NEW slip: 'Do you take blood thinners? DON'T STOP. ASK us: which, why, since when?' BOX: STENT date ___, STOP date ___, asked: cardiologist ___. CHECK by phone 10 days before. PATIENT: card in the purse + a bracelet; STOP DATE in big numbers. REPORT the case; open talk: 'It was our slip.'",
     "options": [
      {
       "t": "Rewrite it: 'Never stop blood thinners by yourself. Tell us which and why', with a box for the stent date, and tell him honestly that it was our slip",
       "ok": true,
       "why": "A sentence on paper almost killed a man. A better one protects the next.",
       "ref": "Antiplatelet chapter, bt note (clear DAPT stop date in records), pearls; open disclosure STANDARD"
      },
      {
       "t": "Explain to him that he should have asked",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He did exactly what we wrote."
      },
      {
       "t": "Leave it, it's a one-off",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Twenty copies are lying at the counter."
      },
      {
       "t": "Write it in smaller letters",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then nobody at all reads it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Unfolds the card.</b></li><li>Every blood thinner has three answers: why, since when, until when.</li><li>New stent: never stop two tablets early. After an infarction move planned operations by up to twelve months.</li><li>Chest pain after stopping: the stent is shut. Aspirin, clopidogrel, dissolve or catheter within minutes.</li><li>Pantoprazole, not omeprazole, with clopidogrel. And rewrite the slip.</li></ul>"
  });

  add({
   "id": "the-whistle-with-every-cold-3f",
   "chapter": "preschool-wheeze",
   "chapterTitle": "Preschool wheeze (wheezing in children under 6)",
   "title": "The whistle with every cold",
   "teaser": "Five colds since the monsoon, five times a whistling chest, five times prednisolone syrup, five times antibiotics. In between she's a whirlwind. The grandmother wants to know the name of the illness. The mother wants to know something else: whether it's the stove.",
   "specialty": "Children and lung",
   "hue": 186,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treats Only What Whistles",
   "diagnosis": "Wheeze with viral colds in a preschool child",
   "patient": "Girl, 3 years, 14 kg",
   "setting": "Emergency room, Punakha Hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "138",
    "BP": "94/56",
    "SpO2": "93%",
    "RR": "40"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Small children have small pipes. A cold that only makes your nose run makes theirs whistle. One in three has it once, and most grow out of it by school age. So the art isn't giving a lot. It's giving the right little thing correctly, and recognising the few children in whom the whistle is telling a different story."
   },
   "objectives": [
    {
     "t": "Judge how bad it is in one look",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give salbutamol properly, and leave out what doesn't help",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the warning signs of another illness",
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
   "intro": "<p><b>Cold since yesterday, whistling since tonight, still plays a little.</b> <b>Fifth time in six months; between them quite healthy.</b> Woodstove in the bedroom.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHISTLE or RATTLE? (let them imitate it, phone video!); only with colds, or also when LAUGHING, running, at night?; how often, hospital, intensive care; SINCE birth?; suddenly while eating/playing (NUT, bead!); wet cough > 4 weeks; weight; ECZEMA, allergies, parents with asthma; SMOKE: stove, tobacco; vaccines; what was given, how (spacer?)",
       "a": "<b>Real whistle on the video; only with colds; runs without coughing; weight good; no eczema; parents healthy; bukhari smokes, father smokes 'at the window'; never a spacer.</b>",
       "k": "key",
       "min": 1,
       "why": "Healthy in between, no eczema, no parents with asthma: good chances of growing out of it.",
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
       "t": "From the door: PLAYS? speaks? colour?; count breaths 60 seconds, drawing in ribs, nostrils; oxygen; listen: BOTH sides alike (one side quiet: foreign body!); throat, ears; nails, chest shape; weight curve; skin",
       "a": "<b>Plays, says whole sentences, draws in a little between the ribs; whistles on both sides alike; ears a bit red; nails normal; weight on her line.</b>",
       "k": "key",
       "min": 1,
       "why": "Whole sentences and playing: mild to middling.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oxygen clip, breaths, repeat after every treatment",
       "tier": 1,
       "tat": 2,
       "a": "<b>93%, 40 a minute.</b>",
       "k": "key",
       "why": "The most important tests are free. Under 92%: oxygen.",
       "sec": "invest"
      },
      {
       "t": "Six puffs of salbutamol through a spacer, listen after 15 minutes",
       "tier": 1,
       "tat": 20,
       "a": "<b>Whistling almost gone, 96%, 32.</b>",
       "k": "key",
       "why": "The best test: it treats at the same time.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only if one-sided, high fever with crackles, severe, or different from the usual.",
       "sec": "invest"
      },
      {
       "t": "Blood count with eosinophils (when blood's being taken anyway)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Eosinophils 0.15.</b>",
       "k": "key",
       "why": "From 0.3 the cortisone spray helps more often. She's below that.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "93%, whistles, plays. What does she get?",
     "sec": "manage",
     "teach": "SALBUTAMOL 100 µg: 2–6 (–10) PUFFS via SPACER + MASK, ONE puff at a time, 5 breaths each; again after 20 min, up to 3 × in the 1st hour. OXYGEN only < 92%. SEVERE: + IPRATROPIUM, cortisone, magnesium 40 mg/kg i.v. HOME: 2–4 puffs every 4 h if needed. NO syrup salbutamol (races), no fogging needed. DRINK.",
     "options": [
      {
       "t": "Six puffs of salbutamol through a spacer, one after another, look again in 20 minutes",
       "ok": true,
       "why": "A plastic bottle with a hole does just as well.",
       "ref": "Preschool wheeze chapter, subtitle (2–10 puffs, spacer with mask), bt note (500 ml bottle spacer)"
      },
      {
       "t": "Salbutamol syrup three times a day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Works worse, and she trembles all night."
      },
      {
       "t": "Aminophylline into the vein",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For a playing child? Heart and fits."
      },
      {
       "t": "Straight into the mouth without a spacer",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Most of it lands on her tongue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Syrup number six?",
     "q": "The mother holds up the bottle of prednisolone: 'And that, like every time? And the antibiotic?' What do you say?",
     "sec": "pearls",
     "teach": "PREDNISOLONE in MILD to middling viral whistling at this age: NO benefit; 5 courses/year: growth, bones, adrenal, mood. YES if: SEVERE (admitted, oxygen), eczema/allergy, real asthma: 1–2 mg/kg (max 20 mg < 2 y, 30 mg 2–5 y) for 3 days. ANTIBIOTIC: viruses laugh; only pneumonia, wet cough > 4 weeks, ear. COUGH syrup: no.",
     "options": [
      {
       "t": "'Neither this time. It's a virus, and with a mild whistle the syrup hasn't been shown to help. The spray does the work'",
       "ok": true,
       "why": "She put the bottle back into her bag, almost relieved.",
       "ref": "Preschool wheeze chapter, glance (avoid routine oral steroids), subtitle"
      },
      {
       "t": "'Yes, better safe'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Five times safe is already too much."
      },
      {
       "t": "'A long course for four weeks'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "For a healthy child in between?"
      },
      {
       "t": "'Only the antibiotic'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It hasn't helped five times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A spray every day?",
     "q": "Five attacks in six months. Does she need something in between?",
     "sec": "glance",
     "teach": "RARE attacks, well between: only salbutamol when needed. ≥ 3 per SEASON, severe, or cough at night/laughing, eczema: TRIAL: BUDESONIDE 200 µg a day via spacer for 8–12 WEEKS, with a DIARY. BETTER? stop, see whether it comes back. NO benefit: STOP, think again. MONTELUKAST: little; NIGHTMARES, behaviour. INFLUENZA vaccine. TECHNIQUE each time.",
     "options": [
      {
       "t": "A trial of budesonide by spacer for eight to twelve weeks with a diary, then stop and look honestly at what it did",
       "ok": true,
       "why": "A trial has an end. Otherwise it's a habit.",
       "ref": "Preschool wheeze chapter, glance (ICS trial 8–12 weeks; stop if no benefit), subtitle (3 or more a season)"
      },
      {
       "t": "Budesonide until she's grown up",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Without knowing whether it does anything?"
      },
      {
       "t": "Montelukast for everyone who whistles",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Little benefit, and some children change their nature."
      },
      {
       "t": "Salbutamol every day, four times",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It's for the attack, it doesn't prevent anything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The stove",
     "multi": true,
     "q": "'Is it the stove?' What do you recommend? Select all that apply.",
     "sec": "populations",
     "teach": "SMOKE doubles attacks: STOVE: chimney tight + cleaned, door shut, DRY wood, child sleeps in ANOTHER room, air briefly; electric heater if possible. TOBACCO: OUTSIDE isn't enough either (clothes): help father to STOP. INCENSE not in the bedroom. VACCINES. HANDS. FEEDING well. PLAY outside: YES. PLAN on paper: when spray, when hospital.",
     "options": [
      {
       "t": "Let her sleep in the room without the stove, seal and clean the chimney, burn only dry wood",
       "ok": true,
       "why": "The mother was right. Tell her so.",
       "ref": "Preschool wheeze chapter, bt note (bukhari smoke), subtitle (avoid household smoke)"
      },
      {
       "t": "Help the father to stop smoking, not just at the window",
       "ok": true,
       "why": "The smoke comes back in on his jacket.",
       "ref": "Preschool wheeze chapter, glance (avoid smoke exposure); tobacco cessation STANDARD"
      },
      {
       "t": "A sheet with pictures: how many puffs, and when to the hospital",
       "ok": true,
       "why": "Then the next night will be calmer.",
       "ref": "Preschool wheeze chapter, subtitle (check technique every visit); action plan STANDARD (GINA)"
      },
      {
       "t": "Never let her play with other children",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Colds belong to childhood. So do friends."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which whistle is different?",
     "q": "In which of these four children do you look for quite another illness TODAY?",
     "sec": "ddx",
     "teach": "SUDDENLY while eating/playing, ONE side quiet: FOREIGN BODY: X-ray in AND out, camera TODAY, even if normal. SINCE birth: soft windpipe, vessel ring. WET cough > 4 weeks: bacterial bronchitis (2–4 weeks of co-amoxiclav), cystic fibrosis. THIN, fat stools: CF. NOISE breathing IN: croup/larynx. SWEATS when drinking, liver: HEART. < 1 year: bronchiolitis: no spray.",
     "options": [
      {
       "t": "Boy, 2, healthy, coughed hard while eating peanuts yesterday, since then whistles only on the right",
       "ok": true,
       "why": "Nobody had asked about the peanut.",
       "ref": "Preschool wheeze chapter, subtitle (sudden onset with choking: foreign body), ddx"
      },
      {
       "t": "Girl, 4, whistles with colds, eczema, mother has asthma",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Rather asthma: treat it, but no emergency."
      },
      {
       "t": "Boy, 3, second whistle ever, plays, 97%",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The same harmless story as hers."
      },
      {
       "t": "Girl, 5, coughs when running, better after the spray",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Asthma check in the next weeks."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Treats only what whistles.</b></li><li>Whistling with colds under six: one in three children, most grow out of it.</li><li>Salbutamol through a spacer, puff by puff. A plastic bottle will do.</li><li>No prednisolone and no antibiotic in a mild attack.</li><li>Suddenly while eating, or one side quiet: foreign body, today. And take the stove out of the bedroom.</li></ul>"
  });

  add({
   "id": "the-elbow-nobody-asked-29m",
   "chapter": "forearm-fractures-adult",
   "chapterTitle": "Forearm shaft fractures in adults (including Monteggia and Galeazzi)",
   "title": "The elbow nobody asked",
   "teaser": "He held his arm up as the pole came down. On the X-ray: a clean break of the ulna, beautiful, plaster, done. The picture ends two fingers below the elbow. 'And the elbow?' you ask. 'It hurts too,' he says, 'but nobody asked about it.'",
   "specialty": "Bones and joints",
   "hue": 240,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "X-rays Both Neighbours",
   "diagnosis": "Monteggia injury: broken ulna with the head of the radius out of joint",
   "patient": "Man, 29 years, 65 kg",
   "setting": "Emergency room, Samtse General Hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "94",
    "BP": "130/78",
    "SpO2": "99%",
    "RR": "16"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The forearm is a ring of two bones and two joints. Try to break a biscuit ring in only one place: it doesn't work. If one bone is broken and shortened, something else must give way: the other bone, the elbow or the wrist. Whoever doesn't find the second place hasn't looked properly yet."
   },
   "objectives": [
    {
     "t": "Always X-ray the elbow and wrist with a broken forearm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Draw one line that finds the dislocation",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know why adults need a plate, and watch for the tight compartment",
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
   "intro": "<p><b>Hit on the left forearm by a falling betel-nut pole two hours ago.</b> <b>Upper third of the ulna broken and bent.</b> Can lift his wrist, but not stretch his fingers.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HOW: blow, fall, motorbike, defending; time; pain ELSEWHERE: elbow, wrist, shoulder, head, ribs; numb, weak SINCE when; wound, even tiny; which hand, work; tetanus; ate when; blood thinners; pain getting WORSE in spite of tablets?; who hit? (safe?)",
       "a": "<b>Elbow hurts just as much; fingers weak at once; right-handed; no wound; last meal at noon.</b>",
       "k": "key",
       "min": 1,
       "why": "The elbow has been hurting for two hours. The question was missing, not the pain.",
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
       "t": "All round the skin; ELBOW: bump, turning palm up/down; WRIST: end of the ulna sticks out, loose?; NERVES: stretch fingers + thumb (deep radial nerve), 'O', spread; feeling; PULSE; COMPARTMENT: hard? pain when fingers are stretched passively?",
       "a": "<b>Bump at the front of the elbow; turning impossible; WRIST goes up, but fingers and thumb can't be stretched; feeling normal; forearm soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Wrist up, fingers not, feeling normal: exactly the deep branch that runs round the head of the radius.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray AGAIN: elbow truly from the side and front, wrist too",
       "tier": 1,
       "tat": 30,
       "a": "<b>Head of the radius sits in front of the joint; wrist fine.</b>",
       "k": "key",
       "why": "THE test. The first picture was too short.",
       "sec": "invest"
      },
      {
       "t": "Draw a line through the middle of the radius: does it hit the round head of the upper arm bone?",
       "tier": 1,
       "tat": 1,
       "a": "<b>It passes by 2 cm in front of it.</b>",
       "k": "key",
       "why": "It has to hit it in EVERY picture. A ruler finds what the eye overlooks.",
       "sec": "invest"
      },
      {
       "t": "Look at the ulna: where, how bent, how short",
       "tier": 1,
       "tat": 2,
       "a": "<b>Upper third, bent forwards 25 degrees, 1 cm shorter.</b>",
       "k": "key",
       "why": "The tip of the bend points to where the radius has gone.",
       "sec": "invest"
      },
      {
       "t": "Write down nerves and compartments with the time, hourly",
       "tier": 1,
       "tat": 3,
       "a": "<b>17:10: soft, fingers can't be stretched, feeling normal.</b>",
       "k": "key",
       "why": "Written before the splint. Otherwise nobody knows later what came from where.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One biscuit, one break?",
     "q": "Ulna broken in the upper third and shortened. What must never be missing?",
     "sec": "glance",
     "teach": "RING: 1 bone broken + short/bent → look for the SECOND injury. MONTEGGIA: ULNA above + radius HEAD out. GALEAZZI: RADIUS below + WRIST joint loose. ESSEX-LOPRESTI: radius HEAD smashed + membrane torn + wrist. X-RAY: elbow AND wrist, truly from the side. LINE through the radius hits the round head ALWAYS. ONLY a blow, straight: 'nightstick': brace.",
     "options": [
      {
       "t": "Elbow and wrist on the X-ray, both in two planes",
       "ok": true,
       "why": "A picture that's too short is no picture.",
       "ref": "Forearm chapter, glance (image joints above/below), pearls (not imaging elbow: missed Monteggia)"
      },
      {
       "t": "Plaster up to the elbow, X-ray in six weeks",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In six weeks the head sits outside for good."
      },
      {
       "t": "MRI of the forearm",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "For something a ruler can find?"
      },
      {
       "t": "Nothing more, the break is clear",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Clear, but only half of the injury."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plaster or plate?",
     "q": "Monteggia in an adult. The son of the neighbour had the same and got only a plaster. 'Why do I need an operation?' What do you say?",
     "sec": "manage",
     "teach": "CHILD: pull, plaster, mostly good. ADULT: PLATE on the ulna in full length: the radius head then jumps back BY ITSELF; if not: ulna not straight. TONIGHT/within 24 h. UNTIL then: splint ABOVE the elbow, 90°, high, pain, nil by mouth. GALEAZZI: plate on the radius, then test the wrist joint. PLASTER in adults: slips, turning lost.",
     "options": [
      {
       "t": "'In children the bone grows straight again. In adults the ulna must be fixed with a plate, then the elbow slips back by itself'",
       "ok": true,
       "why": "Every key and every screwdriver needs exactly this joint.",
       "ref": "Forearm chapter, subtitle (non-operative rarely appropriate; fix the ulna and the radial head usually reduces), bt note"
      },
      {
       "t": "'You're right, a plaster is enough'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bone slips, and he'll never turn his hand again."
      },
      {
       "t": "'We'll take out the head of the radius'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's healthy, only in the wrong place."
      },
      {
       "t": "'We'll just pull it straight in the emergency room, done'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It jumps out again as soon as you let go."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "22:40",
     "q": "In the splint, waiting for the drive. He's been given morphine twice, and the pain is getting WORSE. Fingers tingle. Pulse good. What do you do?",
     "sec": "complications",
     "teach": "PAIN rises in spite of morphine + pain on STRETCHING the fingers + hard = COMPARTMENT. PULSE stays good for a LONG time! 1. splint, bandage open DOWN TO THE SKIN; arm at HEART level (not high). 2. 30 min no better: THEATRE: split palm to elbow, within 6 H of beginning. DON'T wait for numb, pale, pulseless. PRESSURE measurement: < 30 mmHg below the lower blood pressure.",
     "options": [
      {
       "t": "Open the splint completely down to the skin, arm at heart level, wake the surgeon: compartment syndrome",
       "ok": true,
       "why": "The third dose of morphine would have silenced the alarm.",
       "ref": "Forearm chapter, scenarios (increasing pain after splint: compartment syndrome), complications"
      },
      {
       "t": "A third dose of morphine and up with the arm",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "You'd switch off the fire alarm."
      },
      {
       "t": "All's well, the pulse is good",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It goes last. By then the muscle's dead."
      },
      {
       "t": "Wait for the ambulance in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Muscle lives for six hours without blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fingers",
     "q": "After the operation: elbow in place, but he still can't stretch his fingers. How do you comfort him, and what do you do?",
     "sec": "followup",
     "teach": "DEEP radial nerve stretched over the head: comes back in most in 6–12 WEEKS. SPLINT keeps fingers up, stretch daily. EMG at 6 weeks, nothing after 3 MONTHS: explore/transfer. ELBOW + TURNING exercises from day 3–10! X-RAY at 2 + 6 weeks: LINE again. WORK light at 6–8 weeks, heavy at 3–4 months. PLATE stays (removal: breaks again).",
     "options": [
      {
       "t": "'The nerve was stretched, it usually comes back within weeks to three months. Until then a finger splint, and begin turning exercises this week'",
       "ok": true,
       "why": "In week seven the middle finger twitched.",
       "ref": "Forearm chapter, manage (early active motion), followup, invest (posterior interosseous nerve)"
      },
      {
       "t": "'The surgeon cut through it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It was lame before. It's written down: 17:10."
      },
      {
       "t": "'Six weeks without moving the arm at all'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then bone and turning grow together."
      },
      {
       "t": "'It'll never come back'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In most people it does come back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other forearms",
     "multi": true,
     "q": "Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "RADIUS lower third + wrist pain: GALEAZZI. OPEN: CEFAZOLIN 2 g within 1 HOUR, tetanus, rinse, cover, theatre. NIGHTSTICK (one blow, < 50% shifted, < 10° bent, line OK): brace 4–6 weeks. RADIUS HEAD smashed + sore WRIST: never simply remove. WOMAN + 'nightstick' + old bruises: she was DEFENDING herself: ask alone.",
     "options": [
      {
       "t": "Man, 41, radius broken in the lower third, wrist hurts, end of the ulna sticks out: plate and test the wrist joint",
       "ok": true,
       "why": "The mirror image at the other end of the ring.",
       "ref": "Forearm chapter, scenarios (radius shaft fracture, wrist pain: Galeazzi)"
      },
      {
       "t": "Boy, 19, a wound of 1 cm over the break: cefazolin 2 g within the hour, tetanus, theatre",
       "ok": true,
       "why": "One centimetre is as open as ten.",
       "ref": "Forearm chapter, subtitle (open: antibiotics within 1 hour and debridement), drugs"
      },
      {
       "t": "Woman, 33, ulna broken in the middle, barely shifted, older blue spots: brace, and a quiet talk alone",
       "ok": true,
       "why": "An arm held up to protect the face. From whom?",
       "ref": "Forearm chapter, glance (nightstick: brace if minimal); violence care STANDARD (WHO)"
      },
      {
       "t": "Woman, 48, radius head smashed, wrist hurts: simply take out the head",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The radius climbs up and the wrist is ruined."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>X-rays both neighbours.</b></li><li>One broken forearm bone: elbow and wrist belong on the picture.</li><li>The line through the radius must hit the round head in every picture.</li><li>Adults need a plate. When the ulna is straight, the head goes back by itself.</li><li>Pain that rises despite morphine: open everything, compartment syndrome. The pulse stays good for a long time.</li></ul>"
  });
})();
