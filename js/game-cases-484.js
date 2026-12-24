/* Clinical Quest cases, set 484 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: when more of the same does harm.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "day-six-heart-races-66m",
   "chapter": "anastomotic-leak",
   "chapterTitle": "Anastomotic Leak after Bowel Surgery",
   "title": "Day six, and his heart races",
   "teaser": "Six days after bowel surgery a 66-year-old man was packed to go home. Now his pulse is 128 and irregular. The heart team is called. Nobody looks at his belly.",
   "specialty": "Surgery",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Think Leak First",
   "diagnosis": "Leaking bowel join after surgery",
   "patient": "Man, 66 years, 59 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Pulse": "128",
    "Temp": "38.4 °C",
    "BP": "102/60",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Bowel content is leaking into his belly."
   },
   "objectives": [
    {
     "t": "Suspect the join before the heart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Let the patient outrank the scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose drain or theatre",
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
   "intro": "<p>On <b>day six after removal of part of his bowel</b> he is <b>restless, and his heart beats irregularly</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation, bowel movements, eating, pain, breath, cough, urine, wound, new drugs, heart history",
       "a": "<b>Right bowel removed for cancer; no wind since yesterday; feels sick; belly pain is growing again; no cough; little urine; heart healthy before.</b>",
       "k": "key",
       "min": 1,
       "why": "He was better, and is now worse. After a bowel join that is a leak until proved otherwise.",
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
       "t": "Belly, wound, lungs, calves, mind, refill",
       "a": "<b>Belly swollen and tender beyond the wound; wound clean; lungs clear; calves soft; a little confused; cool fingers.</b>",
       "k": "key",
       "min": 1,
       "why": "Lungs and wound are clean. The belly is left.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP from day to day, white cells, lactate",
       "tier": 1,
       "tat": 20,
       "a": "<b>CRP 90 on day 4, 268 today; white cells 19,000; lactate 3.4.</b>",
       "k": "key",
       "why": "After surgery CRP should fall. A rise is an alarm.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast",
       "tier": 1,
       "tat": 35,
       "a": "<b>Free fluid and a little air beside the join. No clear escape of contrast.</b>",
       "k": "key",
       "why": "'No clear leak' does not mean 'no leak'.",
       "sec": "invest"
      },
      {
       "t": "ECG, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation; potassium 3.6.</b>",
       "k": "key",
       "why": "The rhythm is the messenger, not the disease.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First thought",
     "q": "New irregular pulse, fever and swollen belly on day 6. What is first on your list?",
     "sec": "pearls",
     "teach": "Any worsening after a bowel join = leak first. Typical day 5–7, or later. Early signs: fast pulse, new AF, confusion, no wind.",
     "options": [
      {
       "t": "The bowel join is leaking",
       "ok": true,
       "why": "New atrial fibrillation is one of its early signs.",
       "ref": "Anastomotic leak chapter, glance and scenarios"
      },
      {
       "t": "A heart attack",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The belly, fever and CRP tell another story."
      },
      {
       "t": "Collapsed lung bases",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Lungs are clear, and it is day 6, not day 1."
      },
      {
       "t": "Longing for home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not give a lactate of 3.4."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you start within the hour? Select all.",
     "sec": "manage",
     "teach": "Oxygen, fluid, urine catheter, blood cultures, piperacillin-tazobactam (or ceftriaxone + metronidazole), nothing by mouth, senior surgeon at the bed.",
     "options": [
      {
       "t": "Fluid, oxygen and measured urine",
       "ok": true,
       "why": "He is on his way into shock.",
       "ref": "Anastomotic leak chapter, manage"
      },
      {
       "t": "Antibiotics that cover bowel germs",
       "ok": true,
       "why": "Cultures first, if they cost no time.",
       "ref": "Anastomotic leak chapter, manage and drugs"
      },
      {
       "t": "Nothing by mouth, and call the senior surgeon to his bed",
       "ok": true,
       "why": "The decision to operate is made there.",
       "ref": "Anastomotic leak chapter, manage"
      },
      {
       "t": "Only a drug to slow the heart",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It treats the messenger, and lowers his pressure."
      },
      {
       "t": "An enema to move the bowel",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could tear the join further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The scan",
     "q": "'CT shows no clear leak,' says the report. Two hours later he is worse. What counts?",
     "sec": "pearls",
     "teach": "A sick patient beats a normal scan. CT misses some leaks. Worse = look again in theatre.",
     "options": [
      {
       "t": "He counts: the surgeon must look inside",
       "ok": true,
       "why": "Trusting the report has cost many lives.",
       "ref": "Anastomotic leak chapter, glance, scenarios and pearls"
      },
      {
       "t": "The report counts: go on watching",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He is getting worse while you watch."
      },
      {
       "t": "Another CT tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He may not be alive tomorrow."
      },
      {
       "t": "A second report by telephone",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It changes nothing in his belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operation",
     "q": "His belly is now hard, and pressure is falling. What is done in theatre?",
     "sec": "manage",
     "teach": "Wash out, take the join apart, bring the bowel out as a stoma. A new join in infected tissue fails.",
     "options": [
      {
       "t": "Wash the belly, take the join apart, and bring the bowel out through the skin",
       "ok": true,
       "why": "It is the safe way in an infected belly.",
       "ref": "Anastomotic leak chapter, manage"
      },
      {
       "t": "A few extra stitches on the hole",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Sick tissue does not hold stitches. STANDARD."
      },
      {
       "t": "Only a new join",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A new join would leak again in infected tissue."
      },
      {
       "t": "Nothing: too ill for surgery",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Without the operation he will die."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The small leak",
     "q": "Another woman, day 9: stable, soft belly, a closed 4 cm pocket of pus beside the join. What does she need?",
     "sec": "manage",
     "teach": "Small, closed, stable: antibiotics and drain through the skin, close watching. Worse = theatre.",
     "options": [
      {
       "t": "Antibiotics and a drain through the skin, and repeated checks",
       "ok": true,
       "why": "A closed pocket in a stable patient can heal this way.",
       "ref": "Anastomotic leak chapter, glance and manage"
      },
      {
       "t": "Home with tablets",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can burst at any time."
      },
      {
       "t": "Theatre at once, always",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "For her a drain is usually enough."
      },
      {
       "t": "Steroid",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It stops healing, and feeds infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Worse after a bowel join: leak, until proved otherwise.</b></li><li>New fast irregular pulse, confusion, rising CRP: look at the belly.</li><li>A normal CT does not clear a sick patient.</li><li>Home with a rising CRP? No.</li></ul>"
  });

  add({
   "id": "more-fluid-less-urine-41m",
   "chapter": "abdominal-compartment-syndrome",
   "chapterTitle": "Intra-abdominal hypertension and abdominal compartment syndrome",
   "title": "The more fluid, the less urine",
   "teaser": "In two days a 41-year-old man with pancreatitis got 14 litres of fluid. His belly is like a drum, and he passes no urine. 'Another litre,' says the order.",
   "specialty": "Critical care",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure the Bladder",
   "diagnosis": "Dangerous pressure inside the belly (abdominal compartment syndrome)",
   "patient": "Man, 41 years, 70 kg",
   "setting": "Regional referral hospital ICU",
   "vitals": {
    "BP": "94/52",
    "Pulse": "126",
    "SpO2": "90%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The pressure is strangling kidneys, bowel and lungs."
   },
   "objectives": [
    {
     "t": "Measure what the hand cannot feel",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take pressure away step by step",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when to open",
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
   "intro": "<p>He has <b>severe pancreatitis</b>. His belly is <b>tight as a drum</b>, and his <b>kidneys have stopped</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fluid balance, urine per hour, ventilator pressure, bowel movements, pain relief, blood given",
       "a": "<b>14 litres in, 2 litres out; urine 8 mL in the last hour; on the ventilator since the night, with rising pressures; no stool; six units of blood.</b>",
       "k": "key",
       "min": 1,
       "why": "A lot of fluid, a swollen gut, and falling urine: think of the pressure.",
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
       "t": "Belly, neck veins, refill, legs, lungs",
       "a": "<b>Rock-hard belly; full neck veins; cold hands; swollen legs; chest hardly rises.</b>",
       "k": "key",
       "min": 1,
       "why": "Hands judge badly: more than half of high pressures are missed by touch (STANDARD).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder pressure, flat on his back, at the end of a breath, 25 mL of salt water",
       "tier": 1,
       "tat": 10,
       "a": "<b>26 mmHg. Repeated: 25.</b>",
       "k": "key",
       "why": "Normal in the ill: 5–7. From 12: too high. Above 20 with failing organs: the syndrome.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lactate 5.2; creatinine 3.1 mg/dL; high carbon dioxide.</b>",
       "k": "key",
       "why": "Bowel, kidney and lungs suffer together.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly",
       "tier": 1,
       "tat": 10,
       "a": "<b>Much free fluid; stomach and bowel full.</b>",
       "k": "key",
       "why": "Two things that can be let out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Bladder pressure 26, no urine, hard to ventilate. What is it?",
     "sec": "glance",
     "teach": "Above 20 mmHg, sustained, with a newly failing organ. Perfusion: mean pressure minus belly pressure = 66 − 26 = 40 (goal 60 or more, STANDARD).",
     "options": [
      {
       "t": "Abdominal compartment syndrome",
       "ok": true,
       "why": "The pressure inside is closing his vessels.",
       "ref": "ACS chapter, glance"
      },
      {
       "t": "He is dry: more fluid",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He has 12 litres too much, in the wrong places."
      },
      {
       "t": "A blocked catheter only",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Check it, but it does not explain 26 and his lungs."
      },
      {
       "t": "Failed kidneys, unrelated",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The kidneys are being squeezed from outside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steps",
     "multi": true,
     "q": "What do you do before the knife? Select all.",
     "sec": "manage",
     "teach": "Stomach tube and rectal tube, drain free fluid, deep sedation and muscle relaxation, no more fluid boluses, take water off, head not too high.",
     "options": [
      {
       "t": "Empty stomach and bowel by tubes",
       "ok": true,
       "why": "A full stomach and bowel take up space.",
       "ref": "ACS chapter, glance and manage"
      },
      {
       "t": "Drain the free fluid through the skin",
       "ok": true,
       "why": "Litres can come out within the hour.",
       "ref": "ACS chapter, scenarios and glance"
      },
      {
       "t": "Deep pain relief and sedation, and a short time of muscle relaxation",
       "ok": true,
       "why": "A relaxed belly wall gives way. Relaxation STANDARD.",
       "ref": "ACS chapter, drugs; STANDARD"
      },
      {
       "t": "Another two litres quickly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It becomes more swelling, and more pressure."
      },
      {
       "t": "A tight belly bandage",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would raise the pressure further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not enough",
     "q": "After four hours it is still 25, without urine. What now?",
     "sec": "manage",
     "teach": "Above 20 with failing organs in spite of the steps: open the belly, cover it with a suction dressing, close early.",
     "options": [
      {
       "t": "Open the belly, and cover it for now with a suction dressing",
       "ok": true,
       "why": "Often urine flows again within minutes.",
       "ref": "ACS chapter, manage and scenarios"
      },
      {
       "t": "Wait for two more days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Bowel and kidneys would die."
      },
      {
       "t": "Dialysis alone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It cleans the blood, but the bowel goes on dying."
      },
      {
       "t": "Furosemide 400 mg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A squeezed kidney cannot answer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Measure right",
     "q": "A nurse fills the bladder with 200 mL before measuring, and reads 24. What is wrong?",
     "sec": "pearls",
     "teach": "At most 25 mL, patient flat, zero at the midline of the side, at the end of breathing out, belly relaxed.",
     "options": [
      {
       "t": "Too much water: at most 25 mL. The number is falsely high",
       "ok": true,
       "why": "A wrong number could lead to a wrong operation.",
       "ref": "ACS chapter, glance and pearls"
      },
      {
       "t": "Nothing: the more the better",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A stretched bladder adds its own pressure."
      },
      {
       "t": "He should stand",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "For a true number he must lie flat."
      },
      {
       "t": "The bladder has no link to the belly",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is the best window we have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "Who should have the bladder pressure measured before trouble starts?",
     "sec": "scenarios",
     "teach": "Severe pancreatitis, big burns, massive transfusion, belly surgery with a tight closure, more than 5 L in 24 h (STANDARD): every 4–6 hours.",
     "options": [
      {
       "t": "Patients with severe pancreatitis, big burns or massive transfusion, every 4–6 hours",
       "ok": true,
       "why": "It needs only a catheter, salt water and a tube.",
       "ref": "ACS chapter, Bhutan note and scenarios; interval STANDARD"
      },
      {
       "t": "Everyone in hospital",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It is not needed for the others."
      },
      {
       "t": "Only those who complain",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "These patients are often asleep."
      },
      {
       "t": "Nobody: hands are enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Hands miss it in more than half."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tight belly + no urine + a lot of fluid: measure the bladder pressure.</b></li><li>Above 20 with a failing organ = emergency.</li><li>Empty, drain, relax, no more fluid.</li><li>Not better: open the belly.</li></ul>"
  });

  add({
   "id": "gastric-tablet-for-years-68f",
   "chapter": "acute-interstitial-nephritis",
   "chapterTitle": "Acute interstitial nephritis",
   "title": "The harmless stomach tablet",
   "teaser": "A 68-year-old woman is tired. Her creatinine has doubled in four weeks. She drinks well, and nothing is blocked. 'My tablets are harmless,' she says.",
   "specialty": "Nephrology",
   "hue": 178,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Suspect the Pill Box",
   "diagnosis": "Kidney inflammation caused by a stomach tablet",
   "patient": "Woman, 68 years, 52 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "132/76",
    "Pulse": "80",
    "Temp": "37.2 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Found late, the scar remains for ever."
   },
   "objectives": [
    {
     "t": "Suspect a drug in every rising creatinine",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the right one",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Decide on steroid in time",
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
   "intro": "<p>For three weeks she has been <b>tired and without appetite</b>. Her <b>kidney value has doubled</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Every tablet with its start date, pain tablets, herbs, antibiotics, rash, fever, joints, urine, drinking",
       "a": "<b>Omeprazole for seven weeks; ibuprofen now and then for years, last two months ago; amlodipine for ten years; no rash; no fever; drinks well.</b>",
       "k": "key",
       "min": 1,
       "why": "Look for the drug that began weeks before. Seven weeks fits perfectly.",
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
       "t": "Skin, wetness, joints, bladder, belly, legs, pressure",
       "a": "<b>No rash; well filled; bladder empty; no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever, rash and eosinophils together occur in few. Do not wait for them.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine now and before",
       "tier": 1,
       "tat": 20,
       "a": "<b>2.4 mg/dL; 1.1 five weeks ago.</b>",
       "k": "key",
       "why": "A silent disease shows itself only here.",
       "sec": "invest"
      },
      {
       "t": "Urine strip and microscope",
       "tier": 1,
       "tat": 20,
       "a": "<b>White cells ++, protein +, no nitrite; casts of white cells; culture negative.</b>",
       "k": "key",
       "why": "White cells without germs: the kidney itself is inflamed.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound; blood count",
       "tier": 2,
       "tat": 30,
       "a": "<b>Kidneys normal in size, not blocked; eosinophils 7%.</b>",
       "k": "key",
       "why": "Eosinophils in the urine are unreliable. Do not order them.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "White cells without germs, and creatinine doubling weeks after a new tablet. What is it?",
     "sec": "glance",
     "teach": "Acute interstitial nephritis: allergy of the kidney tissue to a drug. Usual culprits: stomach tablets (PPI), antibiotics, NSAIDs.",
     "options": [
      {
       "t": "Allergic inflammation of the kidney from a drug",
       "ok": true,
       "why": "Omeprazole fits by time and by kind.",
       "ref": "AIN chapter, glance and scenarios"
      },
      {
       "t": "A bladder infection: antibiotic",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The culture is negative, and an antibiotic could harm more."
      },
      {
       "t": "She drinks too little",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She drinks well, and is well filled."
      },
      {
       "t": "Age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Kidneys do not halve in five weeks through age."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "q": "What do you do today?",
     "sec": "manage",
     "teach": "Stop omeprazole and every other suspect (NSAIDs too). Need for stomach protection? Famotidine, dose by kidney (STANDARD). Repeat creatinine in 3–5 days.",
     "options": [
      {
       "t": "Stop omeprazole and ibuprofen, and repeat creatinine in three to five days",
       "ok": true,
       "why": "Without the culprit most begin to recover.",
       "ref": "AIN chapter, manage and glance"
      },
      {
       "t": "Go on, and drink more water",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The inflammation would go on to a scar."
      },
      {
       "t": "Change to pantoprazole",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It belongs to the same drug family."
      },
      {
       "t": "Stop amlodipine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Ten years without trouble: it is innocent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not better",
     "q": "After a week creatinine is still 2.5. What now?",
     "sec": "scenarios",
     "teach": "Biopsy, and prednisolone 1 mg/kg (max 60 mg, STANDARD), short course over 4–6 weeks. Early helps more. Evidence is moderate: be open about it.",
     "options": [
      {
       "t": "Refer for a kidney biopsy, and start prednisolone early if it is confirmed",
       "ok": true,
       "why": "After weeks a scar forms, and steroid no longer helps.",
       "ref": "AIN chapter, scenarios and glance; dose STANDARD"
      },
      {
       "t": "Wait three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "By then the kidney would have scarred."
      },
      {
       "t": "Ibuprofen against inflammation",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ibuprofen is itself a common culprit."
      },
      {
       "t": "Steroid for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A few weeks are enough for this disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "q": "How do you make sure that it does not come back?",
     "sec": "pearls",
     "teach": "Record it as an allergy: chart, card, patient, family, BHU. Not again, nor the same family.",
     "options": [
      {
       "t": "Write it down as a drug allergy, and give her a card that names the whole family of drugs",
       "ok": true,
       "why": "A second time can be faster and worse.",
       "ref": "AIN chapter, pearls and scenarios; family rule STANDARD"
      },
      {
       "t": "Tell her to be careful with tablets",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is too vague to protect her."
      },
      {
       "t": "Nothing, as she will remember",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The name is hard, and the next clinic does not know it."
      },
      {
       "t": "A test dose in a year",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could cost her kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Did she need it",
     "multi": true,
     "q": "Why did she get omeprazole for seven weeks? Nobody knows. Which rules do you teach your team? Select all.",
     "sec": "glance",
     "teach": "Every stomach tablet needs a reason and an end date. Rising creatinine: read the list first. Teach about pain tablets from the shop.",
     "options": [
      {
       "t": "Every such tablet has a written reason and an end date",
       "ok": true,
       "why": "Most harm comes from tablets nobody needs.",
       "ref": "AIN chapter, Bhutan note; rule STANDARD"
      },
      {
       "t": "With each unexplained creatinine, read the tablet list first",
       "ok": true,
       "why": "It costs nothing, and often finds the cause.",
       "ref": "AIN chapter, Bhutan note and pearls"
      },
      {
       "t": "Ask about tablets from shops and friends",
       "ok": true,
       "why": "She did not think of ibuprofen as a drug.",
       "ref": "AIN chapter, Bhutan note"
      },
      {
       "t": "Stomach tablets for everyone over 60",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would create more such patients."
      },
      {
       "t": "No drug is ever safe, so give none",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Drugs that are needed save lives every day."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Creatinine rises for no clear reason: read the tablet list.</b></li><li>Usual culprits: stomach tablets, antibiotics, ibuprofen.</li><li>Stop it. Not better in 3–5 days: biopsy and steroid.</li><li>Record it as an allergy.</li></ul>"
  });

  add({
   "id": "breathing-like-a-runner-in-bed-63f",
   "chapter": "metformin-lactic-acidosis",
   "chapterTitle": "Metformin-associated lactic acidosis (MALA)",
   "title": "She breathes like a runner",
   "teaser": "For four days a 63-year-old woman with diabetes had diarrhoea. She took all her tablets, as she was taught. Now she breathes deeply and fast, and is cold.",
   "specialty": "Endocrinology / Critical care",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sick-Day Rules",
   "diagnosis": "Acid blood from metformin when the kidneys fail",
   "patient": "Woman, 63 years, 55 kg",
   "setting": "Regional hospital with dialysis",
   "vitals": {
    "RR": "36",
    "BP": "78/42",
    "Temp": "34.9 °C",
    "Glucose": "84 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her blood is so acid that her heart may stop."
   },
   "objectives": [
    {
     "t": "See the acid behind the breathing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know when dialysis is the drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach the rule that prevents it",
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
   "intro": "<p>After <b>four days of diarrhoea</b> she is <b>cold and drowsy</b>, and <b>breathes deeply</b> like a runner.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablets and doses, last urine, vomiting, food, ara, aspirin, kidney disease, insulin, other new drugs",
       "a": "<b>Metformin 1 g twice daily, enalapril, ibuprofen for cramps; no urine since yesterday; ate nothing; no ara; kidneys 'a little weak'.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry + enalapril + ibuprofen = failing kidneys. Metformin leaves only through the kidneys.",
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
       "t": "Breathing, smell, wetness, belly, chest, skin, awareness",
       "a": "<b>Deep breaths; no smell of acetone; tongue dry; belly soft; chest clear; cold; drowsy.</b>",
       "k": "key",
       "min": 1,
       "why": "Deep breathing with a clear chest: the body is blowing off acid.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas and lactate",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 6.92; bicarbonate 4; lactate 21.</b>",
       "k": "key",
       "why": "Below 7.0 and above 20: both are limits for dialysis.",
       "sec": "invest"
      },
      {
       "t": "Glucose AND ketones",
       "tier": 1,
       "tat": 2,
       "a": "<b>84 mg/dL; ketones 1.1 mmol/L.</b>",
       "k": "key",
       "why": "Only slightly raised. It excludes diabetic acid, also the kind with normal sugar.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>7.4 mg/dL (1.3 in spring); potassium 6.3.</b>",
       "k": "key",
       "why": "The kidneys have stopped.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The acid",
     "q": "pH 6.92, lactate 21, ketones almost normal, on metformin with failed kidneys. What is it?",
     "sec": "glance",
     "teach": "Metformin acid: pH under 7.35, lactate above 5. Rivals: septic shock, dead bowel, ketones, toxic alcohol, aspirin.",
     "options": [
      {
       "t": "Metformin has built up, and lactate with it",
       "ok": true,
       "why": "Her kidneys could not remove it.",
       "ref": "MALA chapter, glance"
      },
      {
       "t": "Diabetic ketoacidosis: insulin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ketones are too low, and insulin at 84 mg/dL could kill her."
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her chest is clear on listening."
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Fear does not make a pH of 6.92."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Main treatment",
     "q": "What does she need most, besides fluid and noradrenaline?",
     "sec": "glance",
     "teach": "Dialysis: lactate above 20, pH 7.0 or less, shock, or coma. Lower limits when the kidneys fail. She meets all.",
     "options": [
      {
       "t": "Dialysis now",
       "ok": true,
       "why": "It removes metformin and acid at the same time.",
       "ref": "MALA chapter, glance and scenarios"
      },
      {
       "t": "Bicarbonate alone",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It is at best a bridge, and saves no lives alone."
      },
      {
       "t": "Insulin and glucose for lactate",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not remove metformin."
      },
      {
       "t": "Wait until creatinine falls",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would die before it falls."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Meanwhile",
     "multi": true,
     "q": "What else in the first hour? Select all.",
     "sec": "manage",
     "teach": "Stop metformin, enalapril, ibuprofen. Fluid, noradrenaline. Calcium for potassium with ECG change. Look for sepsis, antibiotics if likely. Glucose hourly. Warm.",
     "options": [
      {
       "t": "Stop metformin, enalapril and ibuprofen",
       "ok": true,
       "why": "All three now harm her kidneys or blood.",
       "ref": "MALA chapter, manage and Bhutan note"
      },
      {
       "t": "Look for infection, and treat it if likely",
       "ok": true,
       "why": "It is the commonest trigger, and hides behind cold skin.",
       "ref": "MALA chapter, glance and manage"
      },
      {
       "t": "Check glucose every hour, and give it if low",
       "ok": true,
       "why": "She has not eaten for four days.",
       "ref": "MALA chapter, manage"
      },
      {
       "t": "Give her evening tablets by tube",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would add to the poison."
      },
      {
       "t": "Calm her breathing with a sedative",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The breathing is all that holds her pH."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rule",
     "q": "She survives. Which rule would have prevented it?",
     "sec": "pearls",
     "teach": "Sick days: vomiting, diarrhoea or fever with poor drinking: pause metformin, ACE inhibitor, diuretic, SGLT2 drug, NSAID. Start again after 24–48 h of eating and drinking (STANDARD). Never stop insulin.",
     "options": [
      {
       "t": "Pause metformin, enalapril and pain tablets on days with diarrhoea or vomiting, and come early",
       "ok": true,
       "why": "The good, obedient patient is the one at risk.",
       "ref": "MALA chapter, Bhutan note and pearls; list STANDARD"
      },
      {
       "t": "Take tablets always, whatever happens",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That is exactly how it happened."
      },
      {
       "t": "Double metformin when ill",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The acid would be worse still."
      },
      {
       "t": "Stop insulin too when ill",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "People on insulin need it even more when ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "Her eGFR settles at 27. May she have metformin again?",
     "sec": "scenarios",
     "teach": "Under 30: no metformin. 30–45: half the dose at most (STANDARD). Other drugs: insulin, linagliptin. Check kidneys at least twice a year.",
     "options": [
      {
       "t": "No: below 30 it is not allowed. Choose another drug, such as insulin",
       "ok": true,
       "why": "It would build up again in weak kidneys.",
       "ref": "MALA chapter, scenarios; limits STANDARD"
      },
      {
       "t": "Yes, the full dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could happen again within weeks."
      },
      {
       "t": "Yes, but only at night",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The time of day does not help the kidneys."
      },
      {
       "t": "No diabetes drug at all",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Her sugar still needs treatment."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Deep fast breathing + clear chest + metformin: gas, lactate, ketones, creatinine.</b></li><li>pH ≤ 7.0 or lactate > 20: dialysis.</li><li>Never insulin without high ketones.</li><li>Sick day: pause metformin.</li></ul>"
  });

  add({
   "id": "wet-since-the-long-labour-19f",
   "chapter": "obstetric-fistula",
   "chapterTitle": "Obstetric fistula (vesicovaginal and rectovaginal fistula)",
   "title": "Wet, day and night",
   "teaser": "Nine days after three days of labour, a 19-year-old woman is wet day and night. She lost her baby. She sleeps in the barn, as the family complains of the smell.",
   "specialty": "Obstetrics / Urology",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Blue Cotton",
   "diagnosis": "Hole between bladder and vagina after a blocked labour",
   "patient": "Woman, 19 years, 44 kg",
   "setting": "BHU, and then regional hospital",
   "vitals": {
    "Temp": "37.3 °C",
    "Pulse": "92",
    "BP": "104/66",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In these days a simple tube could close the hole."
   },
   "objectives": [
    {
     "t": "Do not call it weakness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the hole with a simple test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give her back body and dignity",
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
   "intro": "<p>After a <b>three-day labour at home</b>, and the loss of her baby, she <b>leaks urine all the time</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Labour, birth, baby, start of the leak, all the time or on coughing, does she still pass urine, stool, foot weakness, mood, food",
       "a": "<b>Pushed for two days; baby stillborn; leak since day 4; day and night, also lying still; hardly passes any urine; no stool; drags her left foot; cries, eats little.</b>",
       "k": "key",
       "min": 1,
       "why": "The leak without a cough means a hole. The dragging foot comes from pressure on the nerve in the same labour.",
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
       "t": "Kindly, with consent and a companion: skin, vagina, hole, dead tissue, womb, foot",
       "a": "<b>Skin sore; a small hole in the front wall, about 1 cm; edges clean; womb firm; lifts the left foot weakly.</b>",
       "k": "key",
       "min": 1,
       "why": "Small, fresh and clean: the best chance for healing with a tube.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blue dye through a catheter into the bladder, three cotton swabs in the vagina",
       "tier": 1,
       "tat": 20,
       "a": "<b>The middle swab turns blue.</b>",
       "k": "key",
       "why": "Blue = bladder. Wet but clear = the tube from the kidney.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count, urine culture",
       "tier": 1,
       "tat": 30,
       "a": "<b>0.7 mg/dL; haemoglobin 8.9; bacteria grow.</b>",
       "k": "key",
       "why": "Anaemia and infection prevent healing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Wet day and night, after three days of labour. What is it?",
     "sec": "presentation",
     "teach": "Head presses for days → tissue dies → hole after 3–10 days. Constant leak = hole. Only on coughing = stress leak.",
     "options": [
      {
       "t": "A hole between bladder and vagina",
       "ok": true,
       "why": "The baby's head pressed the tissue to death.",
       "ref": "Obstetric fistula chapter, glance and presentation"
      },
      {
       "t": "Weak muscles after birth",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They leak on coughing, not while lying still."
      },
      {
       "t": "A bladder infection only",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It burns, but does not run all day."
      },
      {
       "t": "She does not wash enough",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is cruel, and it is wrong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "The hole is small and nine days old. What do you do today?",
     "sec": "manage",
     "teach": "Catheter day and night, wide open, for 4–6 weeks (STANDARD): small fresh holes can close by themselves. Drink much, treat infection, iron.",
     "options": [
      {
       "t": "A catheter that drains day and night for weeks, and refer her",
       "ok": true,
       "why": "A dry hole can heal by itself.",
       "ref": "Obstetric fistula chapter, glance and manage; duration STANDARD"
      },
      {
       "t": "Operate tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Fresh, swollen tissue does not hold stitches."
      },
      {
       "t": "Come back in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The easy chance would be lost."
      },
      {
       "t": "Drink less, so that she leaks less",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It brings stones and stronger urine that burns."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Repair",
     "q": "If it does not close, who repairs it, and when?",
     "sec": "pearls",
     "teach": "A trained fistula surgeon, after about 3 months. The first repair has the best chance. Catheter 7–10 days afterwards.",
     "options": [
      {
       "t": "A surgeon trained for this, after about three months, when the tissue is healthy",
       "ok": true,
       "why": "The first operation has the best chance.",
       "ref": "Obstetric fistula chapter, manage and pearls"
      },
      {
       "t": "Anyone who is free this week",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A failed first repair makes all later ones harder."
      },
      {
       "t": "Nobody: she must live with it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Most women can be cured by surgery."
      },
      {
       "t": "Remove her womb",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not close the bladder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whole woman",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "manage",
     "teach": "Grief for the baby, depression, food and iron, foot exercises and splint, skin cream, a talk with husband and family, a helper who stays in touch.",
     "options": [
      {
       "t": "Time to talk about her baby, and a check for depression",
       "ok": true,
       "why": "She has lost child, health and place in one week.",
       "ref": "Obstetric fistula chapter, manage and glance"
      },
      {
       "t": "Exercises and a splint for the foot",
       "ok": true,
       "why": "The nerve often recovers, if the foot is kept in shape.",
       "ref": "Obstetric fistula chapter, manage; splint STANDARD"
      },
      {
       "t": "Speak with her family, with her consent: it is an injury from birth, and curable",
       "ok": true,
       "why": "She must come back from the barn into the house.",
       "ref": "Obstetric fistula chapter, glance and Bhutan note"
      },
      {
       "t": "Advise her to stay away from people",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Loneliness makes her ill too."
      },
      {
       "t": "Tell the village as an example",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It breaks her trust and her dignity."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "She is healed, and pregnant two years later. How should the baby be born?",
     "sec": "populations",
     "teach": "Planned caesarean. For all others: birth with trained help, labour chart, transfer in time, no pregnancy too young.",
     "options": [
      {
       "t": "By a planned caesarean in hospital",
       "ok": true,
       "why": "Labour could tear the repair open.",
       "ref": "Obstetric fistula chapter, populations and scenarios"
      },
      {
       "t": "At home again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could happen again, or worse."
      },
      {
       "t": "By a long labour with a catheter",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The tissue is scarred, and weak."
      },
      {
       "t": "She must never be pregnant",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With a plan she safely can."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wet day and night after a long labour: a hole, not weakness.</b></li><li>Fresh and small: catheter now, for weeks.</li><li>Blue swab test. A trained surgeon for the first repair.</li><li>Next birth by planned caesarean.</li></ul>"
  });
})();
