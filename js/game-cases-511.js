/* Clinical Quest cases, set 511 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the rare name behind it.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "thick-heels-in-the-family-34m",
   "chapter": "familial-hypercholesterolaemia",
   "chapterTitle": "Familial hypercholesterolaemia",
   "title": "His father died at forty-three",
   "teaser": "A slim 34-year-old teacher does sport and eats little fat. His cholesterol is enormous. 'Just eat better,' he is told. His father died of a heart attack at 43. He has two small children.",
   "specialty": "Cardiology / Primary care",
   "hue": 34,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Patient, One Family",
   "diagnosis": "Familial hypercholesterolaemia",
   "patient": "Man, 34 years, 63 kg",
   "setting": "District hospital outpatient clinic",
   "vitals": {
    "BP": "118/74",
    "Pulse": "66",
    "BMI": "22",
    "LDL": "6.8 mmol/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His vessels have been bathed in high cholesterol since birth. The heart attack may be the first symptom."
   },
   "objectives": [
    {
     "t": "See an inherited illness, not a diet problem",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat it strongly enough",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the relatives before their heart attack",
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
   "intro": "<p>He <b>feels well</b> and came only because his <b>younger brother has chest pain</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Heart attacks and strokes in the family and at what age; own chest pain on effort; smoking; food; alcohol; thyroid, kidney, liver; medicines; children",
       "a": "<b>Father dead at 43, father's sister bypass at 50, brother 31 with chest pain on hills; never smoked; no medicines; daughter 9, son 6.</b>",
       "k": "key",
       "min": 1,
       "why": "Early heart disease in one line of the family: it is handed down.",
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
       "t": "Back of the heels, tendons of the hands, eyelids, rim of the iris, pulses, heart, thyroid",
       "a": "<b>Both Achilles tendons thick and knobbly; a grey ring around the iris; pulses good; thyroid normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Thick tendons are cholesterol. One must touch them to notice.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fasting lipids, repeated",
       "tier": 1,
       "tat": 10,
       "a": "<b>Total 8.9, LDL 6.8, triglycerides 1.1 mmol/L.</b>",
       "k": "key",
       "why": "LDL over 4.9 mmol/L: think of the inherited form.",
       "sec": "invest"
      },
      {
       "t": "TSH, liver, creatinine, urine protein, glucose",
       "tier": 1,
       "tat": 15,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "A slow thyroid, kidney protein loss or blocked bile can also raise cholesterol.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "At rest it can be normal even with narrow vessels.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Just eat better?",
     "q": "LDL 6.8, slim, sporty, thick heel tendons, father dead at 43. What does he have?",
     "sec": "glance",
     "teach": "LDL over 4.9 + tendon lumps + early heart disease in the family = familial form. Exclude thyroid, kidney, liver, drugs first.",
     "options": [
      {
       "t": "An inherited fault: his liver clears too little cholesterol from the blood, from birth on",
       "ok": true,
       "why": "It explains the tendons, the family and the slim body.",
       "ref": "Familial hypercholesterolaemia chapter, glance, presentation and ddx"
      },
      {
       "t": "The wrong food",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Food alone hardly ever drives it to 6.8."
      },
      {
       "t": "A laboratory error, no need to repeat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The tendons already prove that it is real."
      },
      {
       "t": "Too little sport",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He does sport already, and it has not helped."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The calculator",
     "q": "A risk calculator says: 'Risk in ten years 2%, no treatment needed.' What do you make of it?",
     "sec": "pearls",
     "teach": "Calculators do not know 34 years of high LDL. In familial forms: always high risk, treat.",
     "options": [
      {
       "t": "I do not use it here: he is at high risk, whatever it says",
       "ok": true,
       "why": "The calculator was not built for this illness.",
       "ref": "Familial hypercholesterolaemia chapter, pearls"
      },
      {
       "t": "Good news: come back at 50",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "His father did not reach 50."
      },
      {
       "t": "Treat only once he has chest pain",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The first pain may be the last one."
      },
      {
       "t": "Repeat the calculation every month",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The same wrong tool gives the same wrong answer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "Which treatment do you start?",
     "sec": "manage",
     "teach": "Atorvastatin 40–80 mg daily for life. Goal: LDL down by MORE than half: 6.8 → below 3.4. Lipids + ALT after about 3 months (STANDARD).",
     "options": [
      {
       "t": "Atorvastatin 40–80 mg a day, with the aim of at least halving the LDL, so below 3.4",
       "ok": true,
       "why": "Half the LDL means far fewer heart attacks.",
       "ref": "Familial hypercholesterolaemia chapter, glance, manage and drugs; follow-up time STANDARD"
      },
      {
       "t": "Atorvastatin 10 mg, that will do",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is too little for this height."
      },
      {
       "t": "Garlic and lemon in place of a tablet",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They do not lower an inherited LDL enough."
      },
      {
       "t": "Atorvastatin 800 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That is ten times the highest dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months later",
     "q": "He takes 80 mg every day. LDL is now 3.9. What next?",
     "sec": "scenarios",
     "teach": "Is he taking it? Then add ezetimibe 10 mg. Still high: PCSK9 inhibitor through a specialist abroad.",
     "options": [
      {
       "t": "Ask about missed tablets, then add ezetimibe",
       "ok": true,
       "why": "It blocks uptake in the gut and works together with the statin.",
       "ref": "Familial hypercholesterolaemia chapter, manage and scenarios"
      },
      {
       "t": "Stop: it has failed",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It has already brought down almost three units."
      },
      {
       "t": "Take atorvastatin twice a day, 160 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It adds hardly any effect, but more muscle damage."
      },
      {
       "t": "Leave it: 3.9 is good enough",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "It is not yet even half of 6.8."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "Who else needs something from you today? Select all.",
     "sec": "manage",
     "teach": "Each brother, sister and child: chance 1 in 2. Children tested from about 5–10 years, statin usually by 10 (specialist). Women: stop the statin 3 months before pregnancy.",
     "options": [
      {
       "t": "His brother with chest pain: ECG and heart doctor now, not next month",
       "ok": true,
       "why": "Pain on effort at 31 with this family is a warning.",
       "ref": "Familial hypercholesterolaemia chapter, invest and manage; urgency STANDARD"
      },
      {
       "t": "His children of 9 and 6: measure their cholesterol",
       "ok": true,
       "why": "Each has a chance of one in two.",
       "ref": "Familial hypercholesterolaemia chapter, manage and scenarios"
      },
      {
       "t": "His father's sister's children",
       "ok": true,
       "why": "They hang on the same branch.",
       "ref": "Familial hypercholesterolaemia chapter, manage and pearls"
      },
      {
       "t": "Nobody: he is the patient",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would save himself and lose his brother."
      },
      {
       "t": "His wife, for the same fault",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "She is not a blood relative."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>LDL over 4.9 mmol/L, thick tendons, early heart attacks in the family: it is inherited.</b></li><li>Do not use a risk calculator here.</li><li>Strong statin, halve the LDL, then ezetimibe.</li><li>Test brothers, sisters and children.</li></ul>"
  });

  add({
   "id": "water-at-thirty-weeks-26f",
   "chapter": "prelabour-rupture-of-membranes",
   "chapterTitle": "Prelabour rupture of membranes (term PROM and preterm PPROM)",
   "title": "The gush at thirty weeks",
   "teaser": "At 30 weeks warm fluid runs down a 26-year-old woman's legs. No pain. The assistant is already putting on a glove 'to feel whether it is opening'. That finger could cost the child two weeks.",
   "specialty": "Obstetrics",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look, Do Not Touch",
   "diagnosis": "Waters broken too early, without labour (PPROM)",
   "patient": "Woman, 26 years, 58 kg, 30 weeks pregnant",
   "setting": "BHU, then referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "86",
    "BP": "110/70",
    "Child's heart": "144"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Germs now have an open door, and the child's lungs are not ready."
   },
   "objectives": [
    {
     "t": "Prove it without a finger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Win time for the lungs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Notice when waiting becomes dangerous",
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
   "intro": "<p>The fluid <b>ran suddenly an hour ago and keeps trickling</b>. The child <b>moves</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When, how much, colour, smell; pain, bleeding, fever; movements; weeks: sure?; earlier early births; penicillin allergy; burning urine; where is the next newborn unit",
       "a": "<b>One hour ago, clear, no smell; no pain, no blood; weeks sure by early ultrasound; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear and no smell: no infection yet. That can change in hours.",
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
       "t": "Temperature, pulse, belly: soreness, tightening; child's heart; clean speculum, cord",
       "a": "<b>Belly soft; clear fluid pools behind when she coughs; no cord; mouth of the womb looks closed.</b>",
       "k": "key",
       "min": 1,
       "why": "A pool seen with the speculum is the proof.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound: amount of water, position of the child",
       "tier": 1,
       "tat": 15,
       "a": "<b>Little water, head down.</b>",
       "k": "key",
       "why": "A child lying across would raise the danger of a fallen cord.",
       "sec": "invest"
      },
      {
       "t": "White cells, CRP; swab; urine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal; urine clean.</b>",
       "k": "key",
       "why": "The first values are the ruler for all later ones.",
       "sec": "invest"
      },
      {
       "t": "If no pool is seen: strip test for proteins of the waters",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed here.</b>",
       "k": "key",
       "why": "It helps when one is not sure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The glove",
     "q": "The assistant wants to feel the mouth of the womb. What do you say?",
     "sec": "pearls",
     "teach": "NO finger unless she is in labour. Clean speculum: pool? cord? Pad: colour, smell.",
     "options": [
      {
       "t": "No finger: look with a clean speculum",
       "ok": true,
       "why": "Each finger pushes germs up and shortens the time won.",
       "ref": "PPROM chapter, invest and pearls"
      },
      {
       "t": "Yes, but quickly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Quick or slow, the germs go up."
      },
      {
       "t": "Yes, every four hours",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Six chances a day for an infection."
      },
      {
       "t": "Neither look nor feel: it is surely urine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One look can tell urine from waters."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the drive",
     "q": "You are in the BHU, three hours from the newborn unit. What do you give before the drive?",
     "sec": "glance",
     "teach": "Erythromycin 250 mg four times a day, up to 10 days. Dexamethasone 6 mg IM every 12 h × 4 (24 mg in all). Call ahead. Lying on her side, a midwife with her.",
     "options": [
      {
       "t": "The first erythromycin 250 mg and the first dexamethasone 6 mg, then drive with a midwife",
       "ok": true,
       "why": "The steroid needs hours to ripen the lungs, so it starts now.",
       "ref": "PPROM chapter, glance, Bhutan note and manage; steroid dose STANDARD"
      },
      {
       "t": "Nothing: the hospital does that",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Three hours of ripening would be lost."
      },
      {
       "t": "Co-amoxiclav",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is linked to a deadly bowel illness of early babies."
      },
      {
       "t": "Dexamethasone 60 mg at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That is ten times one dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wait or deliver",
     "q": "In hospital: no fever, no pain, the child is well. When should it be born?",
     "sec": "manage",
     "teach": "No infection: wait, up to about 37 weeks. Twice a week blood tests, watch the child. Waters after 37 weeks: start labour or wait at most 24 h.",
     "options": [
      {
       "t": "Wait and watch, if all stays well up to about 37 weeks",
       "ok": true,
       "why": "Each week inside helps lungs, brain and bowel.",
       "ref": "PPROM chapter, glance and manage"
      },
      {
       "t": "Caesarean today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Thirty weeks is too early without a reason."
      },
      {
       "t": "Home with bed rest until 40 weeks",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At home nobody sees the infection begin."
      },
      {
       "t": "Oxytocin today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would force an unripe child out."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day five",
     "q": "Day five: 38.4 °C, her pulse 118, child's heart 178, belly sore. She says, 'Only a cold.' What is it?",
     "sec": "scenarios",
     "teach": "Infection of the waters. Antibiotics IV now (ampicillin 2 g every 6 h + gentamicin) AND birth. Birth close under 30–32 weeks: magnesium 4 g for the child's brain. No waiting for a culture.",
     "options": [
      {
       "t": "Infection in the womb: antibiotics by vein at once, and the child must be born",
       "ok": true,
       "why": "As long as it stays inside, both are in danger.",
       "ref": "PPROM chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "A cold: paracetamol",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A cold does not make the womb sore."
      },
      {
       "t": "Antibiotic, and go on waiting to 37 weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The source of the infection is the womb itself."
      },
      {
       "t": "Another round of steroid, then look tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By tomorrow mother and child can have blood poisoning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The watch",
     "multi": true,
     "q": "What must be checked during the days of waiting, so that this is noticed early? Select all.",
     "sec": "pearls",
     "teach": "Every 4 hours: temperature, pulse (often rises FIRST), child's heart, belly, colour and smell on the pad. Tell her: call at once for pain, fever, smell, less movement.",
     "options": [
      {
       "t": "Her temperature and pulse every four hours",
       "ok": true,
       "why": "The pulse often climbs before the fever.",
       "ref": "PPROM chapter, invest and pearls"
      },
      {
       "t": "The child's heartbeat",
       "ok": true,
       "why": "A racing heart is often its first sign of infection.",
       "ref": "PPROM chapter, invest and scenarios"
      },
      {
       "t": "Colour and smell of the fluid on the pad",
       "ok": true,
       "why": "Green or foul fluid is a warning anybody can see.",
       "ref": "PPROM chapter, presentation; STANDARD"
      },
      {
       "t": "The opening, by finger, every day",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would bring in the infection you are looking for."
      },
      {
       "t": "Only a blood count once a week",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "An infection can go from start to shock in a day."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Waters gone before labour: speculum yes, finger no.</b></li><li>Early: erythromycin and steroid, before the drive.</li><li>Not co-amoxiclav.</li><li>Fever, racing heart, sore womb: antibiotics and birth.</li></ul>"
  });

  add({
   "id": "dark-urine-in-the-morning-29m",
   "chapter": "pnh",
   "chapterTitle": "Paroxysmal nocturnal haemoglobinuria (PNH)",
   "title": "Cola in the morning, yellow by noon",
   "teaser": "A 29-year-old man's urine is dark like cola in the mornings and yellow at noon. For months he was treated for a bladder infection. Now his belly swells, and his liver veins are closed.",
   "specialty": "Haematology",
   "hue": 268,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Missing Shield",
   "diagnosis": "Paroxysmal nocturnal haemoglobinuria (PNH)",
   "patient": "Man, 29 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "104",
    "BP": "112/70",
    "Temp": "36.9 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His red cells burst inside the vessels. The clots that follow are what kills."
   },
   "objectives": [
    {
     "t": "Read dark urine correctly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Connect blood and clots",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the danger of the new drugs",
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
   "intro": "<p>He has been <b>pale and tired for a year</b>. For a week <b>his belly has hurt and grown</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Urine: when dark, burning; tiredness; trouble swallowing, belly pain; clots; bleeding, infections; new drugs, beans; family; transfusions; alcohol, liver",
       "a": "<b>Dark mostly in the morning, no burning; food sticks at times; no alcohol; no new drug; nobody else in the family; two transfusions.</b>",
       "k": "key",
       "min": 1,
       "why": "Dark without burning: no infection. Swallowing trouble belongs to it: free blood pigment cramps the gullet.",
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
       "t": "Colour of skin and eyes, belly, liver, spleen, legs, eyes, nerves",
       "a": "<b>Pale, slightly yellow; water in the belly, liver large and sore; legs slim; awake.</b>",
       "k": "key",
       "min": 1,
       "why": "A sudden large, sore liver with water: the veins that drain it are closed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine strip and microscope",
       "tier": 1,
       "tat": 5,
       "a": "<b>Strip: blood +++; microscope: NO red cells.</b>",
       "k": "key",
       "why": "Not whole cells but free red pigment: cells burst inside the vessels.",
       "sec": "invest"
      },
      {
       "t": "Blood count, reticulocytes, LDH, haptoglobin, direct Coombs",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 7.4, white cells 2.9, platelets 88; reticulocytes high; LDH eight times normal; haptoglobin zero; Coombs NEGATIVE.</b>",
       "k": "key",
       "why": "Coombs negative: no antibody is to blame.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the liver with Doppler",
       "tier": 1,
       "tat": 20,
       "a": "<b>No flow in the liver veins.</b>",
       "k": "key",
       "why": "A clot in a rare place in a young man needs a reason.",
       "sec": "invest"
      },
      {
       "t": "Flow cytometry of the blood (sent abroad)",
       "tier": 1,
       "tat": 15,
       "a": "<b>A large part of the cells lacks the shield proteins CD55 and CD59.</b>",
       "k": "key",
       "why": "It is the test that proves the illness. The old Ham test is outdated.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bladder infection?",
     "q": "The strip shows blood +++, the microscope shows no red cells, no burning. What does this mean?",
     "sec": "presentation",
     "teach": "Strip + without cells = free haemoglobin (or muscle pigment: check CK). LDH high, haptoglobin low = cells burst in the vessels.",
     "options": [
      {
       "t": "Red pigment from burst cells is in the urine: it is a blood illness, not the bladder",
       "ok": true,
       "why": "The strip only sees the pigment, not whether cells are there.",
       "ref": "PNH chapter, glance and presentation; strip rule STANDARD"
      },
      {
       "t": "A bladder infection: antibiotics again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Three courses have not helped."
      },
      {
       "t": "A kidney stone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It bleeds with whole cells, and with pain."
      },
      {
       "t": "He drinks too little",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Thick urine does not give blood +++."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Put together",
     "q": "Coombs negative, all three cell lines low, clots in the liver veins, 29 years old. Which illness do you test for?",
     "sec": "glance",
     "teach": "Burst cells without antibody + clot in a rare place + weak marrow = PNH. Flow cytometry. Acquired in the marrow, not inherited.",
     "options": [
      {
       "t": "PNH: his blood cells lack the shield against his own defence",
       "ok": true,
       "why": "One fault explains the urine, the anaemia and the clot.",
       "ref": "PNH chapter, glance, ddx, scenarios and pearls"
      },
      {
       "t": "G6PD deficiency",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It comes in attacks after a drug, and gives no clots like this."
      },
      {
       "t": "Liver cirrhosis from drinking",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He does not drink, and it does not burst the cells."
      },
      {
       "t": "Iron deficiency only",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He loses iron in the urine, but that is the effect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clot",
     "q": "The liver veins are freshly closed. Platelets 88,000. What do you do?",
     "sec": "manage",
     "teach": "Enoxaparin 1 mg/kg every 12 h = 60 mg. Platelets over 50,000: full dose is possible. Call the liver/vessel centre the same day. Later warfarin, long term.",
     "options": [
      {
       "t": "Full-dose enoxaparin, about 60 mg every 12 hours, and a call to the liver centre today",
       "ok": true,
       "why": "The clot is what kills in this illness.",
       "ref": "PNH chapter, glance, manage and drugs; dose and platelet limit STANDARD"
      },
      {
       "t": "Nothing, as his platelets are low",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At 88,000 the clot is the greater danger."
      },
      {
       "t": "Tranexamic acid because of the red urine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Stopping clot breakdown would feed the clot."
      },
      {
       "t": "Only drain the belly each week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The liver would die behind the closed veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The new drug",
     "q": "Abroad he gets eculizumab. Three months later he has 38.6 °C and a headache. 'Flu,' says his wife. What do you do?",
     "sec": "scenarios",
     "teach": "Complement blocked = no defence against meningococci. Ceftriaxone 2 g IV AT ONCE, before tests; hospital. He carries a card. Vaccines (ACWY + B) at least 2 weeks before, yet not full protection.",
     "options": [
      {
       "t": "Ceftriaxone 2 g by vein within minutes, even without a rash, and to hospital",
       "ok": true,
       "why": "With this drug meningococci can kill in hours, even after vaccines.",
       "ref": "PNH chapter, glance, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Paracetamol, and see tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "There may be no tomorrow."
      },
      {
       "t": "First the spinal tap, then the antibiotic",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Not one minute may be lost here."
      },
      {
       "t": "He is vaccinated, so it cannot be that",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The vaccines protect only in part."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Here in Bhutan",
     "multi": true,
     "q": "The drug is not available here. What can you do well in Thimphu? Select all.",
     "sec": "manage",
     "teach": "Transfusion when symptoms, folic acid 5 mg, iron if ferritin low (lost in urine), warfarin INR 2–3, vaccines before going abroad, avoid the pill and dehydration. Pregnancy: high clot risk.",
     "options": [
      {
       "t": "Folic acid, and iron if the stores are empty",
       "ok": true,
       "why": "He makes many new cells and loses iron in the urine.",
       "ref": "PNH chapter, Bhutan note and drugs"
      },
      {
       "t": "Blood when he needs it, and a safe blood thinner with regular INR",
       "ok": true,
       "why": "They carry him until he is treated abroad.",
       "ref": "PNH chapter, Bhutan note and manage"
      },
      {
       "t": "Vaccines against meningococci before he leaves for treatment",
       "ok": true,
       "why": "They need about two weeks to work.",
       "ref": "PNH chapter, glance and pearls; interval STANDARD"
      },
      {
       "t": "Take out the spleen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The cells burst in the vessels, not in the spleen."
      },
      {
       "t": "Prednisolone 60 mg for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No antibody is to blame, and it raises the risk of infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dark urine, strip positive, no red cells: cells are bursting in the vessels.</b></li><li>Coombs negative + clot in a rare place: test for PNH.</li><li>The clot kills: thin the blood.</li><li>On eculizumab every fever is an emergency: ceftriaxone at once.</li></ul>"
  });

  add({
   "id": "three-generations-of-insulin-22f",
   "chapter": "monogenic-diabetes-mody",
   "chapterTitle": "Monogenic diabetes (MODY and neonatal diabetes)",
   "title": "Grandmother, mother, daughter",
   "teaser": "A slim 22-year-old has injected insulin for six years. She has forgotten it for whole weeks, and was never ill. Her mother and grandmother got 'sugar' at the same age. Does she need the needle at all?",
   "specialty": "Endocrinology",
   "hue": 158,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Does She Need the Needle",
   "diagnosis": "Inherited single-gene diabetes (HNF1A-MODY)",
   "patient": "Woman, 22 years, 50 kg",
   "setting": "National referral hospital diabetes clinic",
   "vitals": {
    "BP": "108/66",
    "BMI": "20.5",
    "Glucose": "196 mg/dL",
    "HbA1c": "8.1%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong label means a lifetime of needles, and a family that never gets the right treatment."
   },
   "objectives": [
    {
     "t": "Doubt an old label for good reasons",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test in a sensible order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Change treatment safely",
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
   "intro": "<p>Her label says <b>type 1</b>. She injects <b>only 10 units a day</b>, and often less.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Age and signs at the start, ketones ever; insulin dose, forgotten days; low sugars; weight; relatives: who, from what age, how treated; kidney, hearing, womb problems; birth weight; pregnancy planned",
       "a": "<b>Found by chance at 16; never ketones; nine days without insulin last winter; mother since 24, grandmother since 26; hearing and kidneys normal; wants children in a few years.</b>",
       "k": "key",
       "min": 1,
       "why": "Real type 1 without insulin: vomiting and ketones within days. She had nothing.",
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
       "t": "Weight, neck folds, thyroid, injection sites, feet, eyes, pressure",
       "a": "<b>Slim, no dark neck folds; injection sites smooth; feet and eyes healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "No sign of insulin resistance: it does not look like type 2 either.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Antibodies (GAD, IA-2, ZnT8)",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "In type 1 at least one is mostly positive.",
       "sec": "invest"
      },
      {
       "t": "C-peptide with a raised glucose",
       "tier": 1,
       "tat": 15,
       "a": "<b>620 pmol/L after six years.</b>",
       "k": "key",
       "why": "Over 200 after three years: she still makes insulin of her own.",
       "sec": "invest"
      },
      {
       "t": "Ketones today",
       "tier": 1,
       "tat": 2,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Before any insulin is changed this must be clear.",
       "sec": "invest"
      },
      {
       "t": "Gene test (sent abroad)",
       "tier": 2,
       "tat": 15,
       "a": "<b>HNF1A changed.</b>",
       "k": "key",
       "why": "It gives the name, and the right tablet.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The label",
     "q": "What speaks most strongly against type 1?",
     "sec": "glance",
     "teach": "Slim + young + 2 or more generations + no antibodies + own insulin after 3 years + no ketones = single-gene diabetes (MODY).",
     "options": [
      {
       "t": "Nine days without insulin and no ketones, after six years, and three generations with the same story",
       "ok": true,
       "why": "A pancreas without insulin does not forgive nine days.",
       "ref": "MODY chapter, glance, presentation, ddx and invest"
      },
      {
       "t": "Her age",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Type 1 is quite usual at 16."
      },
      {
       "t": "That she is a woman",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It says nothing about the kind of diabetes."
      },
      {
       "t": "HbA1c of 8.1%",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Every kind can have this value."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In what order",
     "q": "The gene test costs much and goes abroad. What do you do first, here?",
     "sec": "invest",
     "teach": "Antibodies + C-peptide first. Antibodies positive or C-peptide near zero = type 1, no gene test. Then talk with the specialist.",
     "options": [
      {
       "t": "Antibodies and C-peptide, and only if they fit the gene test",
       "ok": true,
       "why": "Two blood tubes sort out who needs the expensive one.",
       "ref": "MODY chapter, glance, Bhutan note and invest"
      },
      {
       "t": "Stop insulin for two weeks, and see whether she gets ill",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If it were type 1 after all, this could kill her."
      },
      {
       "t": "The gene test for every diabetic",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Most people with diabetes have type 1 or 2."
      },
      {
       "t": "No test: diabetes is diabetes",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Here the kind decides between needle and tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The switch",
     "q": "HNF1A is proved. How do you change her treatment?",
     "sec": "manage",
     "teach": "These patients react strongly to sulfonylureas. Start LOW: gliclazide 20–40 mg with breakfast, insulin down/out under supervision, measure 4 times a day, ketones known.",
     "options": [
      {
       "t": "A very small dose of a sulfonylurea such as gliclazide 20–40 mg, and take insulin away with close checks",
       "ok": true,
       "why": "Her cells answer to this tablet far more strongly than others do.",
       "ref": "MODY chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "Gliclazide 320 mg from the first day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The full dose could throw her into a deep low."
      },
      {
       "t": "Only metformin",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does not hit the fault, the tablet that does is known."
      },
      {
       "t": "Double the insulin",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She needs less needle, not more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another slim woman",
     "q": "In the antenatal clinic: 27 years, slim, fasting glucose has been 115 for ten years, HbA1c 6.4%, father the same. Never complaints. What do you suspect?",
     "sec": "scenarios",
     "teach": "GCK form: thermostat set higher. Steady, HbA1c under 7.8%, hardly harms: no treatment outside pregnancy. IN pregnancy: depends on the child's gene and growth: specialist, ultrasound.",
     "options": [
      {
       "t": "The GCK kind: a thermostat set a little higher. Outside pregnancy it needs no treatment",
       "ok": true,
       "why": "In pregnancy the growth of the child decides.",
       "ref": "MODY chapter, glance, manage, populations and scenarios"
      },
      {
       "t": "Insulin for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would bring lows, and no gain."
      },
      {
       "t": "Type 1, just beginning",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It would not stand still for ten years."
      },
      {
       "t": "Hold her on 800 calories a day in pregnancy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Hunger in pregnancy harms the child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What follows",
     "multi": true,
     "q": "What belongs to her care from now on? Select all.",
     "sec": "manage",
     "teach": "HNF1A: eyes, kidneys, heart need the SAME checks as other diabetes. Each child 1 in 2. Baby with diabetes before 6 months: gene test always, often tablets instead of insulin.",
     "options": [
      {
       "t": "Eyes, kidneys and feet every year, as before",
       "ok": true,
       "why": "This form harms the vessels if sugar stays high.",
       "ref": "MODY chapter, manage; yearly checks STANDARD"
      },
      {
       "t": "Test her mother, who has injected for 25 years",
       "ok": true,
       "why": "Perhaps she can leave the needle as well.",
       "ref": "MODY chapter, manage"
      },
      {
       "t": "Plan each pregnancy with the clinic beforehand",
       "ok": true,
       "why": "Treatment must be reviewed, and each child has a chance of one in two.",
       "ref": "MODY chapter, manage and populations; chance STANDARD"
      },
      {
       "t": "No more checks, as it is only a gene",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The gene is no protection from blindness."
      },
      {
       "t": "Tell her that it is healed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is easier to treat, but not gone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, slim, three generations, no ketones without insulin: doubt 'type 1'.</b></li><li>First antibodies and C-peptide, then the gene test.</li><li>HNF1A: a small sulfonylurea dose. GCK: mostly nothing.</li><li>Diabetes before six months of age: always a gene test.</li></ul>"
  });

  add({
   "id": "every-evening-at-six-27f",
   "chapter": "adult-onset-still-disease",
   "chapterTitle": "Adult-onset Still disease",
   "title": "Every evening at six",
   "teaser": "For three weeks a 27-year-old woman burns with 39.8 °C every evening at six, and by morning it is gone. A pink rash comes and goes with it. Five antibiotics have failed. Her ferritin is 9,400.",
   "specialty": "Rheumatology / Infectious disease",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Six O'Clock Fever",
   "diagnosis": "Adult-onset Still's disease",
   "patient": "Woman, 27 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.8 °C (evening)",
    "Pulse": "112",
    "BP": "108/68",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Overlooked, her defence can start to eat her own blood cells. Labelled too early, a lymphoma or TB is missed."
   },
   "objectives": [
    {
     "t": "Read the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude first, name afterwards",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the storm",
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
   "intro": "<p>It began with <b>a sore throat</b>. Now <b>wrists and knees hurt and swell</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever: times, chills; rash: when, itching; throat, joints; journeys, animals, raw milk, tick bites; TB contact; weight, night sweat; medicines; partner; heart; pregnancy",
       "a": "<b>Fever once a day, normal in between; rash only with fever, hardly itches; no journey, no raw milk; no TB contact; not pregnant; antibiotics without effect.</b>",
       "k": "key",
       "min": 1,
       "why": "Once a day like a clock, and well in between: an unusual rhythm for an infection.",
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
       "t": "In the EVENING: skin, scratch test, joints, nodes, spleen, heart, lungs, dark tick crust, mouth",
       "a": "<b>Salmon-pink patches on trunk and arms; wrists and knees swollen; small nodes, spleen just felt; no crust; no heart murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "In the morning nothing would be seen. Come at six.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, liver, ferritin",
       "tier": 1,
       "tat": 15,
       "a": "<b>White cells 21,000, 88% neutrophils; CRP 190; ALT 96; ferritin 9,400; platelets 420.</b>",
       "k": "key",
       "why": "Very high ferritin fits, but does not prove it.",
       "sec": "invest"
      },
      {
       "t": "Three blood cultures, scrub typhus, typhoid, brucella, malaria, dengue, HIV, TB tests, heart ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "In Bhutan this list comes BEFORE the rare name.",
       "sec": "invest"
      },
      {
       "t": "CT of chest and belly, node or marrow sample",
       "tier": 1,
       "tat": 30,
       "a": "<b>Reactive node, no lymphoma, no TB.</b>",
       "k": "key",
       "why": "Steroid before the sample could hide a lymphoma for months.",
       "sec": "invest"
      },
      {
       "t": "Rheumatoid factor, ANA",
       "tier": 2,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "This belongs to the picture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "Which pattern do you recognise?",
     "sec": "presentation",
     "teach": "Daily fever 39 °C or more (over a week) + salmon rash that comes with it + joints + neutrophils over 80% + sore throat + very high ferritin.",
     "options": [
      {
       "t": "Fever once a day, a rash that comes and goes with it, joints, sore throat: Still's disease is possible",
       "ok": true,
       "why": "The four come together, and have their own clock.",
       "ref": "Still's disease chapter, glance and presentation"
      },
      {
       "t": "A sixth antibiotic is needed",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Five have failed, and all cultures are clean."
      },
      {
       "t": "An allergy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not keep to six o'clock for three weeks."
      },
      {
       "t": "She makes it up",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nobody can make up a ferritin of 9,400."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not yet",
     "q": "'Then prednisolone today!' What do you say?",
     "sec": "pearls",
     "teach": "It is a diagnosis of exclusion: infections of this country, endocarditis, TB, HIV, lymphoma. Until then naproxen/paracetamol if kidneys allow.",
     "options": [
      {
       "t": "First exclude infection and lymphoma, with a sample if in doubt",
       "ok": true,
       "why": "Steroid would make TB flare up and hide a lymphoma.",
       "ref": "Still's disease chapter, Bhutan note, invest and pearls"
      },
      {
       "t": "Yes: she has waited long enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Two days of tests are shorter than a missed lymphoma."
      },
      {
       "t": "Yes, and TB treatment too, to be safe",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Two blind treatments make everything unclear."
      },
      {
       "t": "No, never steroid",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Once the rest is excluded she needs it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "All is excluded. 52 kg, fever every day, sore joints. What do you start?",
     "sec": "manage",
     "teach": "Prednisolone 0.5–1 mg/kg = 25–50 mg a day, then slowly down. Early anakinra/tocilizumab if available; here methotrexate WEEKLY + folic acid for joints. Pregnancy excluded, contraception.",
     "options": [
      {
       "t": "Prednisolone 25–50 mg a day, and plan early for a second drug so that steroid can go down",
       "ok": true,
       "why": "Long high steroid would harm her more than help.",
       "ref": "Still's disease chapter, Bhutan note, manage and pearls"
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It does not put out a fire like this."
      },
      {
       "t": "Methotrexate 15 mg every DAY",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is taken once a WEEK. Daily it kills."
      },
      {
       "t": "Only paracetamol",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Her joints would be destroyed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The storm",
     "q": "Two weeks later: fever now all day, she is drowsy. Platelets from 420 to 74, ferritin 41,000, ESR suddenly NORMAL. 'The ESR is better!' What is really happening?",
     "sec": "pearls",
     "teach": "Macrophage activation: platelets fall, fibrinogen used up (so ESR falls), triglycerides + ferritin up. ICU, methylprednisolone 1 g/day × 3 (STANDARD), anakinra, ciclosporin. Search for infection.",
     "options": [
      {
       "t": "Her defence is eating her own blood cells: intensive care and high-dose methylprednisolone today",
       "ok": true,
       "why": "ESR falls because fibrinogen is used up. That is bad news.",
       "ref": "Still's disease chapter, glance, manage, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "She is recovering",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Falling platelets and drowsiness are no recovery."
      },
      {
       "t": "Stop steroid, as it harms the blood",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would take away the only brake."
      },
      {
       "t": "Check the ferritin again in a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "This storm kills within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Long run",
     "multi": true,
     "q": "She recovers. What does she need for the coming year? Select all.",
     "sec": "drugs",
     "teach": "Aim: no signs of illness, then steroid out. Methotrexate: blood count, liver, no alcohol, no pregnancy. Vitamin D + calcium. Card: fever that stays, bleeding, drowsy = the same day.",
     "options": [
      {
       "t": "Lower the steroid step by step under the protection of the second drug",
       "ok": true,
       "why": "So fever and side effects both stay small.",
       "ref": "Still's disease chapter, manage and scenarios"
      },
      {
       "t": "Blood count and liver regularly, and reliable contraception on methotrexate",
       "ok": true,
       "why": "The drug harms blood, liver and an unborn child.",
       "ref": "Still's disease chapter, drugs; checks STANDARD"
      },
      {
       "t": "Tell her: fever all day, bruises or drowsiness mean hospital the same day",
       "ok": true,
       "why": "So the next storm is caught early.",
       "ref": "Still's disease chapter, glance and scenarios"
      },
      {
       "t": "Stop everything as soon as she has no fever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Fever often returns when the brake is let go at once."
      },
      {
       "t": "Methotrexate and ara at weekends",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Together they attack the liver."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever once a day, a rash that comes with it, joints, sore throat, huge ferritin.</b></li><li>First exclude infection, TB and lymphoma.</li><li>Prednisolone, with an early second drug.</li><li>Platelets fall, ferritin climbs, ESR 'gets better': the storm. Act today.</li></ul>"
  });
})();
