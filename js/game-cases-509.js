/* Clinical Quest cases, set 509 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: seconds and years.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-ball-hit-him-in-the-chest-13m",
   "chapter": "commotio-cordis",
   "chapterTitle": "Commotio cordis",
   "title": "Just out of breath?",
   "teaser": "A cricket ball hits a 13-year-old in the middle of the chest. He takes two steps, and falls. 'Give him air, the wind's been knocked out of him!' You are the only health worker on the pitch.",
   "specialty": "Sports medicine / Emergency",
   "hue": 112,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Steps",
   "diagnosis": "Heart stopped by a blow to the chest (commotio cordis)",
   "patient": "Boy, 13 years, 40 kg",
   "setting": "School sports ground",
   "vitals": {
    "Awareness": "no response",
    "Breathing": "a gasp now and then",
    "Pulse": "not felt",
    "Time": "20 seconds"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart is healthy. It only quivers. Each minute without a shock takes away about a tenth of his chance."
   },
   "objectives": [
    {
     "t": "Recognise the stopped heart in ten seconds",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Push, and shock",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make the pitch safer, and let him live",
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
   "intro": "<p>The ball <b>was not even very fast</b>. He <b>lies still, eyes half open, and gasps once</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Blow: where, seconds until the fall; known heart illness, fainting in sport before, sudden deaths in the family; medicines; head or neck hit",
       "a": "<b>Middle of the breastbone, two steps, then down; always healthy; nobody died young; head not hit.</b>",
       "k": "key",
       "min": 1,
       "why": "Blow, then fall within seconds: the heart was hit in the wrong hundredth of a second.",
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
       "t": "Talk to him, shake him, look at the breathing for at most 10 seconds",
       "a": "<b>No reaction; one snoring gasp every ten seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "Gasping is NOT breathing. It is a sign of the stopped heart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Defibrillator (AED): switch on, stick the pads on",
       "tier": 1,
       "tat": 2,
       "a": "<b>'Shock advised.'</b>",
       "k": "key",
       "why": "It decides by itself. Anybody may use it.",
       "sec": "invest"
      },
      {
       "t": "Afterwards in hospital: ECG, troponin, heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>ECG normal, QT normal; troponin hardly raised; heart built normally.</b>",
       "k": "key",
       "why": "It excludes a bruise and a hidden heart illness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ten seconds",
     "q": "He does not react, and gasps once. What is it?",
     "sec": "glance",
     "teach": "No reaction + not breathing normally = heart stopped. Do not search long for a pulse. Fall after a blow to the chest = VF.",
     "options": [
      {
       "t": "His heart has stopped: start pushing, shout for help and the defibrillator",
       "ok": true,
       "why": "Every second of doubt costs him.",
       "ref": "Commotio cordis chapter, glance, presentation and pearls"
      },
      {
       "t": "The wind is knocked out: lift his legs, and wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "This sentence has cost many boys their lives."
      },
      {
       "t": "A fit: put something between his teeth",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It loses minutes, and injures."
      },
      {
       "t": "Fainting: water on his face",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Someone who has fainted breathes calmly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Push",
     "q": "How do you push on this 40-kilo boy, until the box is there?",
     "sec": "manage",
     "teach": "Middle of chest, 100–120 a minute, 5–6 cm (a third of the chest), let it rise fully, change every 2 min. Trained: 30:2 alone, 15:2 with two (child). Otherwise only push.",
     "options": [
      {
       "t": "Hard and fast in the middle of the chest, 100–120 a minute, without pauses",
       "ok": true,
       "why": "Until the box comes your hands are his heart.",
       "ref": "Commotio cordis chapter, manage; rates STANDARD"
      },
      {
       "t": "Gently, because of the bruise",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Gentle pushing moves no blood."
      },
      {
       "t": "Five breaths, and then look for his pulse for a minute",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A minute without pushing is a minute without blood."
      },
      {
       "t": "Carry him to the car first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In arms and car nobody can push well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Shock",
     "q": "The box is there after two minutes. What next?",
     "sec": "scenarios",
     "teach": "Switch on, chest dry, pads, all away, press. Then AT ONCE push on for 2 minutes, without looking. Over 25 kg/8 years: adult pads. Two shocks failed + team: adrenaline 0.4 mg (0.01 mg/kg), after the third.",
     "options": [
      {
       "t": "Pads on, everybody away, press the button, and go on pushing at once",
       "ok": true,
       "why": "More than half survive when the shock comes in the first minutes.",
       "ref": "Commotio cordis chapter, glance and scenarios; steps STANDARD"
      },
      {
       "t": "Wait for the ambulance: only doctors may shock",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The box was made for everybody."
      },
      {
       "t": "Press, and then feel for a pulse for a minute",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "After the shock the heart still needs help."
      },
      {
       "t": "Pour water over him, and shock",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Water leads the current away over the skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Play again?",
     "q": "He wakes up, and is healthy after a week. 'When may I play again?'",
     "sec": "scenarios",
     "teach": "ECG, ultrasound, MRI, stress test, rhythm. All normal: after some weeks with sports cardiologist, certified chest protector (ND200), softer ball. A very light blow: look for inherited rhythm illness.",
     "options": [
      {
       "t": "After a complete heart check, step by step, with a certified chest protector and a softer ball",
       "ok": true,
       "why": "His heart was healthy, it was the moment.",
       "ref": "Commotio cordis chapter, glance, scenarios and pearls"
      },
      {
       "t": "Tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "First one must know whether a hidden illness lies behind it."
      },
      {
       "t": "Never again any sport",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "If all is normal this is not needed."
      },
      {
       "t": "With his old foam chest guard",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Many older ones do not protect against this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pitch",
     "multi": true,
     "q": "What do you propose to the school, the football and the khuru club? Select all.",
     "sec": "glance",
     "teach": "AED within 3 minutes' reach, known place, battery checked. Coaches + pupils learn CPR each year. Emergency number + address on the wall. Technique: turn the chest away.",
     "options": [
      {
       "t": "A defibrillator at the pitch, which everyone knows how to find",
       "ok": true,
       "why": "A locked box in the office saves nobody.",
       "ref": "Commotio cordis chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "CPR for coaches and pupils each year",
       "ok": true,
       "why": "The next helper will be a classmate.",
       "ref": "Commotio cordis chapter, Bhutan note"
      },
      {
       "t": "Age-suited softer balls, and teach how to turn away",
       "ok": true,
       "why": "A softer ball sets it off less often.",
       "ref": "Commotio cordis chapter, glance"
      },
      {
       "t": "Ban ball games",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Moving saves many more hearts."
      },
      {
       "t": "An ECG for each child, and no defibrillator",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would not have found him: his heart is healthy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blow to the chest and collapse: the heart has stopped. Push at once.</b></li><li>Gasping is not breathing.</li><li>Shock in the first minutes, then push on.</li><li>A defibrillator and trained people at every pitch.</li></ul>"
  });

  add({
   "id": "three-years-of-the-wrong-nerve-label-50m",
   "chapter": "poems-syndrome",
   "chapterTitle": "POEMS syndrome",
   "title": "Nerves, skin, bones: one hand",
   "teaser": "For three years a 50-year-old man's feet have been dying off from below. Expensive infusions did not help. No one has mentioned in one sentence that his skin is darker, his legs swollen and his platelets high.",
   "specialty": "Neurology / Haematology",
   "hue": 282,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Five Letters",
   "diagnosis": "POEMS syndrome",
   "patient": "Man, 50 years, 57 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "118/72",
    "Pulse": "88",
    "Temp": "36.8 °C",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without the right name he will be in a wheelchair in a year."
   },
   "objectives": [
    {
     "t": "Doubt when treatment fails",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search for the small clone and the bone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the source",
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
   "intro": "<p>He <b>can no longer walk without sticks, and his feet burn</b>. The label says <b>CIDP</b>, an attack of the body on its nerves.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Nerves: beginning, speed, pain; treatment and effect; skin, hair, nails; swelling, breath; potency, breasts, thirst; headache, sight; weight; bones; clots; cough",
       "a": "<b>From the toes upwards for three years, burning; immunoglobulin 14 times and steroid without effect; skin darker for two years; impotent; breasts grew; swollen legs; blurred at times.</b>",
       "k": "key",
       "min": 1,
       "why": "Skin, hormones, water, nerves: far too much for a mere nerve illness.",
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
       "t": "Strength, reflexes, feeling; skin, small red lumps, nails, breasts, liver, spleen, nodes, legs, back of the eye",
       "a": "<b>Feet hardly move, no reflexes; dark skin, small red blood-lumps, white nails; breasts enlarged; liver and spleen felt; water in legs; discs slightly swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Each letter can be found with hands and eyes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Protein in the blood WITH immunofixation",
       "tier": 1,
       "tat": 15,
       "a": "<b>First test normal; immunofixation: small IgA lambda band.</b>",
       "k": "key",
       "why": "The simple test misses it. Here it is almost always lambda.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 680, Hb 16.</b>",
       "k": "key",
       "why": "In CIDP they are normal, in myeloma rather low.",
       "sec": "invest"
      },
      {
       "t": "CT of the bones (or PET)",
       "tier": 1,
       "tat": 30,
       "a": "<b>One dense WHITE spot of 3 cm in the pelvis.</b>",
       "k": "key",
       "why": "Myeloma makes holes, POEMS makes white spots.",
       "sec": "invest"
      },
      {
       "t": "VEGF (sent away)",
       "tier": 2,
       "tat": 15,
       "a": "<b>Eleven times the normal value.</b>",
       "k": "key",
       "why": "This substance makes vessels leak: water, skin, nerves.",
       "sec": "invest"
      },
      {
       "t": "TSH, testosterone, glucose, cortisol; lung function",
       "tier": 2,
       "tat": 20,
       "a": "<b>Thyroid slow, testosterone low; gas transfer lowered.</b>",
       "k": "key",
       "why": "The hormones are easily replaced.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Doubt",
     "q": "14 infusions without effect. What do you think?",
     "sec": "glance",
     "teach": "'CIDP' without response, painful, from the feet upwards, with skin/water/platelets = immunofixation + VEGF + bones. Also amyloid.",
     "options": [
      {
       "t": "The label is wrong: look for a protein band in the blood and spots in the bones",
       "ok": true,
       "why": "If the third key does not fit, it is the wrong door.",
       "ref": "POEMS chapter, glance, Bhutan note, scenarios and pearls"
      },
      {
       "t": "Infusion number 15",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would be the 15th failure."
      },
      {
       "t": "Diabetes: his sugar is normal, but who knows",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It explains neither skin nor platelets."
      },
      {
       "t": "He is not trying",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "No reflexes cannot be pretended."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The band",
     "q": "The simple protein test was normal. Is that the end of it?",
     "sec": "pearls",
     "teach": "Always immunofixation + free light chains. The clone is tiny. P: nerves, O: organs, E: hormones, M: clone, S: skin.",
     "options": [
      {
       "t": "No: only immunofixation sees such a small band",
       "ok": true,
       "why": "He was tested, but with too coarse a net.",
       "ref": "POEMS chapter, invest and pearls"
      },
      {
       "t": "Yes, normal is normal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "So three years were lost."
      },
      {
       "t": "Yes, now a nerve sample is enough",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not show where it comes from."
      },
      {
       "t": "No: remove the spleen, to look",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A blood tube tells it without a knife."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The source",
     "q": "One single white spot in the pelvis, marrow clean. What is the treatment?",
     "sec": "scenarios",
     "teach": "1–2 spots + clean marrow: RADIATION 40–50 Gy (STANDARD). Many spots or clone in marrow: transplant of own stem cells or lenalidomide + dexamethasone.",
     "options": [
      {
       "t": "Radiation of this spot",
       "ok": true,
       "why": "In it sits the source of the substance that harms him.",
       "ref": "POEMS chapter, glance and scenarios; dose STANDARD"
      },
      {
       "t": "Radiation of the feet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The nerves suffer, but the cause is in the pelvis."
      },
      {
       "t": "Immunoglobulin for life",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It has not helped him 14 times."
      },
      {
       "t": "Only vitamin B",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not reach the source."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lenalidomide",
     "q": "Another patient with many spots is to get lenalidomide. What belongs to it without fail?",
     "sec": "drugs",
     "teach": "Clot prevention: enoxaparin 40 mg or aspirin; two safe contraceptives (malformations like thalidomide), men: condom. Blood count weekly. NOT thalidomide/bortezomib lightly: nerves. Kidney dose.",
     "options": [
      {
       "t": "Protection against clots, strict contraception, and regular blood counts",
       "ok": true,
       "why": "The drug clots, and destroys unborn children.",
       "ref": "POEMS chapter, drugs and populations; contraception STANDARD"
      },
      {
       "t": "Nothing: it is a tablet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is one of the most dangerous for the unborn."
      },
      {
       "t": "Tranexamic acid, as many bleed",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would raise the danger of clots."
      },
      {
       "t": "Vitamin K",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It has nothing to do with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until it works",
     "multi": true,
     "q": "The nerves need one to two years. What do you do until then? Select all.",
     "sec": "populations",
     "teach": "Splints for the feet, physiotherapy, gabapentin/amitriptyline for burning; thyroxine (cortisol first), testosterone; careful with water tablets; eyes; breath. VEGF every 3 months.",
     "options": [
      {
       "t": "Foot splints, exercise, and treat the burning pain",
       "ok": true,
       "why": "He should be able to walk when the nerves come back.",
       "ref": "POEMS chapter, populations; drugs STANDARD"
      },
      {
       "t": "Replace the missing hormones, cortisol tested first",
       "ok": true,
       "why": "So he gains strength quickly.",
       "ref": "POEMS chapter, invest; order STANDARD"
      },
      {
       "t": "Measure VEGF regularly",
       "ok": true,
       "why": "It falls months before the feet get better, and gives courage.",
       "ref": "POEMS chapter, invest; STANDARD"
      },
      {
       "t": "Stop if he does not walk after four weeks",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Nerves grow a millimetre a day."
      },
      {
       "t": "Much salt against weakness",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He has water in legs and belly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'CIDP' that no treatment helps: immunofixation, VEGF, bones.</b></li><li>Nerves + dark skin + swelling + hormones + high platelets: POEMS.</li><li>One spot: radiation. Many: transplant or lenalidomide.</li><li>The nerves recover slowly, but they do.</li></ul>"
  });

  add({
   "id": "dry-tap-and-a-huge-spleen-55m",
   "chapter": "hairy-cell-leukaemia",
   "chapterTitle": "Hairy cell leukaemia",
   "title": "The needle stayed dry",
   "teaser": "Three times they drilled into the marrow of a 55-year-old carpenter. The needle stayed dry. 'So the marrow is empty.' But then why is his spleen so large that he cannot button his gho?",
   "specialty": "Haematology",
   "hue": 46,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Whole Count",
   "diagnosis": "Hairy cell leukaemia",
   "patient": "Man, 55 years, 64 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "92",
    "BP": "122/76",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With the wrong name he would get the wrong treatment. With the right one he may live for decades."
   },
   "objectives": [
    {
     "t": "Notice the number nobody reads",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude what is common here",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Time the treatment well",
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
   "intro": "<p>He has <b>had two pneumonias this year</b>, gets bruises easily, and is <b>full after a few bites</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Infections, fever, sweat, weight; belly, food; bleeding; liver, alcohol; travel to Assam/Bihar, sandflies; malaria; TB; chemicals, radiation; joints; earlier counts",
       "a": "<b>Two pneumonias; no fever now; no alcohol; never away from the mountains; no solvents; counts falling for two years.</b>",
       "k": "key",
       "min": 1,
       "why": "No journey to kala-azar regions, no cirrhosis: two frequent reasons become unlikely.",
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
       "t": "Spleen, liver, nodes, skin, mouth, lungs, signs of liver illness",
       "a": "<b>Spleen down to the navel; liver just felt; NO nodes; bruises; no spider veins.</b>",
       "k": "key",
       "min": 1,
       "why": "Large spleen WITHOUT nodes: a narrow list.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with ALL white cells",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 9.2; platelets 58; neutrophils 0.8; MONOCYTES 0.02.</b>",
       "k": "key",
       "why": "Monocytes almost zero: the quiet sign of this illness.",
       "sec": "invest"
      },
      {
       "t": "Smear, looked at by a specialist",
       "tier": 1,
       "tat": 20,
       "a": "<b>Some cells with fine hairs all round.</b>",
       "k": "key",
       "why": "Only few of them in the blood: one must look for them.",
       "sec": "invest"
      },
      {
       "t": "Cell markers (flow), BRAF gene",
       "tier": 1,
       "tat": 20,
       "a": "<b>CD11c, CD25, CD103, CD123; BRAF V600E.</b>",
       "k": "key",
       "why": "So the name is sure, without a wet tap.",
       "sec": "invest"
      },
      {
       "t": "Marrow CYLINDER (trephine)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Full, not empty: cells like fried eggs in a net of fibres.</b>",
       "k": "key",
       "why": "The net holds everything back: therefore the dry needle.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B and C, HIV, TB; kala-azar test",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "It must be done before any drug that lowers defence.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Empty?",
     "q": "Dry needle = empty marrow (aplastic anaemia)? What speaks against it?",
     "sec": "pearls",
     "teach": "Aplastic: NO large spleen. Dry + spleen: myelofibrosis, hairy cells, metastasis. Always cylinder.",
     "options": [
      {
       "t": "His huge spleen: in an empty marrow it is not large. Take a cylinder of the marrow",
       "ok": true,
       "why": "The marrow is too full and netted, not empty.",
       "ref": "Hairy cell chapter, presentation, ddx and pearls"
      },
      {
       "t": "Nothing: transplant him",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would get the wrong, dangerous treatment."
      },
      {
       "t": "A fourth needle in the same place",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "It would stay dry as well."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Both illnesses occur at the age of 55."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "Which number in the blood count is the quiet hint?",
     "sec": "glance",
     "teach": "Monocytes under 0.1 together with low counts + spleen. Few monocytes = also TB and fungi easily.",
     "options": [
      {
       "t": "Monocytes 0.02",
       "ok": true,
       "why": "Nobody reads this line. It leads to the diagnosis.",
       "ref": "Hairy cell chapter, glance, scenarios and pearls"
      },
      {
       "t": "Hb 9.2",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is low in a hundred illnesses."
      },
      {
       "t": "Platelets 58",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Each large spleen swallows platelets."
      },
      {
       "t": "None",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is there, in the last line."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In Bhutan",
     "q": "Large spleen and low counts, seen in a district. What do you think of first?",
     "sec": "ddx",
     "teach": "Cirrhosis with portal pressure, malaria, kala-azar (travel), TB, lymphoma, then rare ones. Fever: treat infections at once.",
     "options": [
      {
       "t": "Cirrhosis, malaria, kala-azar after travel, TB and lymphoma, and only then the rare ones",
       "ok": true,
       "why": "The frequent and curable comes first.",
       "ref": "Hairy cell chapter, Bhutan note and ddx"
      },
      {
       "t": "Always hairy cells",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is rare, and most here have another cause."
      },
      {
       "t": "Typhoid, and nothing else",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Two years of falling counts do not fit."
      },
      {
       "t": "Take out the spleen, then think",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The operation would be dangerous, and may be needless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When",
     "q": "Counts are low, so he should be treated. But today he has 38.9 °C and a cough. What comes first?",
     "sec": "populations",
     "teach": "Infection first: neutrophils 0.8 + fever = meropenem/piperacillin-tazobactam within an hour, search TB/fungi. Then cladribine 5 days ± rituximab. No symptoms + good counts: watch.",
     "options": [
      {
       "t": "First treat the infection, within the hour, and only then the leukaemia",
       "ok": true,
       "why": "Cladribine takes away defence for months.",
       "ref": "Hairy cell chapter, Bhutan note, manage and populations; antibiotic STANDARD"
      },
      {
       "t": "Cladribine tonight",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With pneumonia it could kill him."
      },
      {
       "t": "Neither: hairy cells grow slowly",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The leukaemia may be slow, the pneumonia is not."
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would only help the germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After cladribine",
     "multi": true,
     "q": "He has had the five days. What protects him in the months after? Select all.",
     "sec": "manage",
     "teach": "Cotrimoxazole + aciclovir for at least 6 months/until CD4 over 200 (STANDARD). Only irradiated blood. No live vaccines. Fever = hospital. Marrow after 4–6 months. Over 80% remission for years.",
     "options": [
      {
       "t": "Cotrimoxazole and aciclovir against sleeping germs",
       "ok": true,
       "why": "The defence stays low for months.",
       "ref": "Hairy cell chapter, manage and pearls; duration STANDARD"
      },
      {
       "t": "Only irradiated blood",
       "ok": true,
       "why": "Foreign white cells could attack his body.",
       "ref": "Hairy cell chapter, manage"
      },
      {
       "t": "Fever: to the hospital the same hour, day or night",
       "ok": true,
       "why": "So one dies of fever, not of hairy cells.",
       "ref": "Hairy cell chapter, scenarios; STANDARD"
      },
      {
       "t": "A live vaccine to strengthen him",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With so little defence it could make him ill."
      },
      {
       "t": "Tell him that he has months to live",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With treatment most live for decades."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Huge spleen, low counts, hardly any monocytes, dry needle: hairy cells.</b></li><li>Dry does not mean empty: take a cylinder.</li><li>First the frequent: cirrhosis, malaria, kala-azar, TB.</li><li>First the infection, then cladribine, then protection.</li></ul>"
  });

  add({
   "id": "warm-then-itching-on-the-ct-table-44f",
   "chapter": "contrast-reactions",
   "chapterTitle": "Reactions to iodinated contrast media",
   "title": "Ninety seconds on the CT table",
   "teaser": "'It is getting warm,' says the 44-year-old woman in the CT. 'That is normal,' you call. Then she coughs. Then she says nothing more. The adrenaline is in a cupboard two corridors away.",
   "specialty": "Radiology / Emergency",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Kit in the Room",
   "diagnosis": "Severe allergic reaction to X-ray contrast",
   "patient": "Woman, 44 years, 60 kg",
   "setting": "Regional hospital CT room",
   "vitals": {
    "BP": "68/40",
    "Pulse": "134",
    "SpO2": "82%",
    "RR": "34"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Swelling closes the throat, and vessels run empty. She has five to fifteen minutes."
   },
   "objectives": [
    {
     "t": "Tell harmless warmth from danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the one drug in the right place",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it the next time",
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
   "intro": "<p><b>A minute and a half after the contrast</b> she is <b>red all over, wheezes and her voice is gone</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before EVERY contrast: earlier reaction to contrast, asthma, allergies, beta-blocker, kidneys, thyroid, pregnancy; what for",
       "a": "<b>After a CT four years ago 'wheals', she told it at the desk, nobody passed it on; asthma; atenolol; kidneys good.</b>",
       "k": "key",
       "min": 1,
       "why": "The strongest warning is an earlier reaction. Atenolol weakens adrenaline.",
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
       "t": "Voice, throat, lungs, skin, pressure, pulse",
       "a": "<b>Hoarse, stridor; wheeze on both sides; red wheals; pulse FAST.</b>",
       "k": "key",
       "min": 1,
       "why": "Fast pulse + wheals = allergy. SLOW pulse + pale = fainting (vagus).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Nothing before treatment",
       "tier": 1,
       "tat": 1,
       "a": "<b>It is a matter of seconds.</b>",
       "k": "key",
       "why": "No result changes the first injection.",
       "sec": "invest"
      },
      {
       "t": "Tryptase after 1–2 hours",
       "tier": 2,
       "tat": 5,
       "a": "<b>38 µg/L (under 11).</b>",
       "k": "key",
       "why": "It proves allergy for the file.",
       "sec": "invest"
      },
      {
       "t": "What does the CT show?",
       "tier": 2,
       "tat": 5,
       "a": "<b>Appendix inflamed.</b>",
       "k": "key",
       "why": "Her real illness must not be forgotten.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warm or dangerous",
     "q": "Which of these is harmless after contrast?",
     "sec": "presentation",
     "teach": "Harmless: warmth, metal taste, short nausea. Mild: few wheals. Danger: cough, hoarse, wheeze, wheals spreading, dizzy, silence.",
     "options": [
      {
       "t": "Warmth through the body and a taste of metal for a minute",
       "ok": true,
       "why": "Almost everybody feels it.",
       "ref": "Contrast chapter, presentation; taste STANDARD"
      },
      {
       "t": "Coughing and a hoarse voice",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It means that the throat is swelling."
      },
      {
       "t": "She suddenly stops answering",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The brain has too little blood."
      },
      {
       "t": "Wheals spreading over the whole body",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is on the way to something worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First injection",
     "q": "Hoarse, 68/40, 82%. What do you give first?",
     "sec": "manage",
     "teach": "Stop contrast. Adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the outer THIGH; again every 5 min. Flat, legs up, oxygen 15 L, saline 1 L fast. Airway help.",
     "options": [
      {
       "t": "Adrenaline 0.5 mg into the outer thigh, at once",
       "ok": true,
       "why": "The only drug that opens throat, lungs and vessels.",
       "ref": "Contrast chapter, glance, manage and drugs"
      },
      {
       "t": "Hydrocortisone, and wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Steroid works only after hours."
      },
      {
       "t": "Cetirizine tablet",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It does not stop shock, and she cannot swallow."
      },
      {
       "t": "Adrenaline 0.5 mg into the vein in one go",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can cause a deadly rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It does not work",
     "q": "Two injections, still 74/42. She takes atenolol. What now?",
     "sec": "ddx",
     "teach": "Beta-blocker: GLUCAGON 1–2 mg slowly IV (vomiting: side!), then drip; adrenaline drip 0.05–0.1 µg/kg/min; 2–3 L fluid; breathing tube early (STANDARD).",
     "options": [
      {
       "t": "Glucagon 1–2 mg slowly into the vein, an adrenaline drip, more fluid, and an anaesthetist",
       "ok": true,
       "why": "Atenolol blocks the door through which adrenaline acts. Glucagon has its own.",
       "ref": "Contrast chapter, ddx (beta-blockers); treatment STANDARD"
      },
      {
       "t": "More atenolol against the fast pulse",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be the last tablet of her life."
      },
      {
       "t": "Give up adrenaline: it does not work",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It still works, only weaker."
      },
      {
       "t": "Sit her up, to breathe better",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her heart could run empty, and stop."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Shrimps and iodine",
     "q": "The next patient: 'I am allergic to shrimps and brown iodine.' He needs a contrast CT for a suspected torn artery. What do you say?",
     "sec": "pearls",
     "teach": "No special risk: neither shrimps nor povidone-iodine. It would delay the diagnosis. Asthma/earlier reaction: raises risk.",
     "options": [
      {
       "t": "'It is no obstacle.' CT now, with the emergency box in the room",
       "ok": true,
       "why": "An old belief must not cost him his life.",
       "ref": "Contrast chapter, ddx and pearls"
      },
      {
       "t": "'Then no CT'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The torn artery would kill him."
      },
      {
       "t": "'First two days of steroid'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He does not have two days, nor need it."
      },
      {
       "t": "'Then without contrast, it is just as good'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without contrast one could miss the tear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "multi": true,
     "q": "She will need a CT again some day. What do you write down, and what do you change in the CT room? Select all.",
     "sec": "glance",
     "teach": "Card: name of the agent. Better another test. If a must: OTHER agent + prednisolone 50 mg at 13, 7, 1 h + antihistamine 1 h. Urgent: hydrocortisone 200 mg at 5 h and 1 h. Still ready for all.",
     "options": [
      {
       "t": "Name of the agent, date and reaction on a card and in the file",
       "ok": true,
       "why": "'Allergic to contrast' alone helps nobody to choose.",
       "ref": "Contrast chapter, invest and glance"
      },
      {
       "t": "Another agent, and prednisolone 50 mg 13, 7 and 1 hour before",
       "ok": true,
       "why": "Changing the agent helps even more than the tablets.",
       "ref": "Contrast chapter, glance, manage and pearls"
      },
      {
       "t": "Adrenaline, oxygen and fluid IN the CT room, and ask everyone about earlier reactions",
       "ok": true,
       "why": "Two corridors were too far.",
       "ref": "Contrast chapter, Bhutan note"
      },
      {
       "t": "With tablets before, it can no longer happen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can break through in spite of them."
      },
      {
       "t": "The same agent, but slower",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Allergy does not ask about speed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cough, hoarse, wheeze or silence after contrast: adrenaline 0.5 mg into the thigh.</b></li><li>On a beta-blocker: glucagon.</li><li>Shrimps and iodine are no obstacle.</li><li>Next time another agent, preparation, and the kit in the room.</li></ul>"
  });

  add({
   "id": "home-after-the-transplant-28f",
   "chapter": "graft-versus-host-disease",
   "chapterTitle": "Graft-versus-host disease (after stem cell transplant)",
   "title": "The new blood attacks",
   "teaser": "Twenty-six days after a transplant in India a 28-year-old woman comes home. Her palms burn, she has two litres of diarrhoea. 'Food poisoning,' they think. Her new blood is attacking her body.",
   "specialty": "Haematology / Shared care",
   "hue": 322,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Palms, Gut, Liver",
   "diagnosis": "Acute graft-versus-host disease",
   "patient": "Woman, 28 years, 49 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "116",
    "BP": "96/60",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Treated in the first days most get better. Later the gut lies open, and germs come in."
   },
   "objectives": [
    {
     "t": "Read the three places",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude infection, and treat without waiting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect her for the long time after",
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
   "intro": "<p>She got <b>her brother's marrow for leukaemia</b>. For four days <b>a burning rash on palms and soles, and watery stool</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day after transplant, donor, tablets: ciclosporin/tacrolimus, dose, vomited, new drugs; stool: litres, blood, pain; rash: where first; eyes yellow; contact, food; phone number of the centre",
       "a": "<b>Day 26; brother; ciclosporin vomited for two days; 2 L of stool, no blood yet; rash began on palms, ears, neck; the centre's number is on a card.</b>",
       "k": "key",
       "min": 1,
       "why": "Two days without ciclosporin: the brake is off.",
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
       "t": "Skin in percent, blisters; mouth, eyes; belly; water loss; lungs; line site",
       "a": "<b>Rash on 40% of the skin, palms sore, no blisters; eyes slightly yellow; belly soft; line clean; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Skin, liver, gut: the classic three.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool: C. difficile, germs, viruses; blood: CMV PCR, cultures",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "CMV and C. difficile look the same, and need quite other drugs.",
       "sec": "invest"
      },
      {
       "t": "Liver, creatinine, potassium, blood count",
       "tier": 1,
       "tat": 15,
       "a": "<b>Bilirubin 3.4; potassium 2.9; creatinine 1.3; neutrophils 1.6.</b>",
       "k": "key",
       "why": "It shows the grade, and what she is losing.",
       "sec": "invest"
      },
      {
       "t": "Ciclosporin level",
       "tier": 1,
       "tat": 15,
       "a": "<b>Far too low.</b>",
       "k": "key",
       "why": "It explains why it began just now.",
       "sec": "invest"
      },
      {
       "t": "Sample of the last bowel or skin",
       "tier": 2,
       "tat": 30,
       "a": "<b>Cells dying one by one: fits.</b>",
       "k": "key",
       "why": "It confirms, but treatment does not wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Food poisoning?",
     "q": "Rash on the palms, 2 L of diarrhoea, yellow eyes, day 26. What is it?",
     "sec": "glance",
     "teach": "Acute GVHD: skin (palms, soles, ears), gut, liver, mostly before day 100. Also: drug rash, CMV, C. difficile. Amounts: grade III.",
     "options": [
      {
       "t": "Her brother's defence cells are attacking skin, gut and liver",
       "ok": true,
       "why": "Three places, one attacker.",
       "ref": "GVHD chapter, glance, ddx and scenarios"
      },
      {
       "t": "Food poisoning: water and rest",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It gives no rash on the palms."
      },
      {
       "t": "An allergy: antihistamine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It explains neither gut nor liver."
      },
      {
       "t": "The leukaemia is back",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not look like this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Call",
     "q": "What do you do in the first hour, alongside fluid?",
     "sec": "manage",
     "teach": "Ringer's + potassium, cultures, tests for CMV/C. difficile, CALL THE CENTRE, ciclosporin IV instead of tablets. Fever + low cells: antibiotic.",
     "options": [
      {
       "t": "Call the transplant centre, send stool and blood for infections, and give ciclosporin through the vein",
       "ok": true,
       "why": "Those who know her decide with you.",
       "ref": "GVHD chapter, Bhutan note, invest and pearls; IV route STANDARD"
      },
      {
       "t": "Loperamide in a high dose, and wait",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can hide an infection, and does not treat the attack."
      },
      {
       "t": "Stop ciclosporin, as the kidneys are a bit weak",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The brake would be off altogether."
      },
      {
       "t": "Send her to the centre by a two-day drive first",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She is dry, and potassium is 2.9."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Infections are being tested, grade III. What is the treatment today?",
     "sec": "manage",
     "teach": "Methylprednisolone 2 mg/kg/day = 98 mg, about 50 mg × 2. Grade I (skin only): steroid ointment. After 5 days no better: ruxolitinib. Potassium, food by vein if needed.",
     "options": [
      {
       "t": "Methylprednisolone 1–2 mg per kg a day, so about 50 mg twice a day",
       "ok": true,
       "why": "A sample takes days: treatment starts today.",
       "ref": "GVHD chapter, glance, manage and scenarios"
      },
      {
       "t": "Steroid ointment only",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is enough only when just some skin is affected."
      },
      {
       "t": "Methylprednisolone 1 g for a month",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would open the door to fungi and viruses."
      },
      {
       "t": "Wait for the sample",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The gut lining would be gone by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood",
     "q": "In a week she needs red cells. What must you tell the blood bank?",
     "sec": "pearls",
     "teach": "IRRADIATED, leucocyte-poor. Otherwise donor cells attack: almost always deadly. None in the hospital: ask early (JDWNRH/centre). Group: may have changed!",
     "options": [
      {
       "t": "'Irradiated blood, please. She is a transplant patient, and her blood group may have changed'",
       "ok": true,
       "why": "Unirradiated blood could attack her a second time.",
       "ref": "GVHD chapter, Bhutan note, populations and pearls; group STANDARD"
      },
      {
       "t": "Nothing special",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could be deadly within weeks."
      },
      {
       "t": "'Blood from her brother, it fits best'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Relatives' blood is the most dangerous for this."
      },
      {
       "t": "'No blood, never'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She needs it, only the right kind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The long time",
     "multi": true,
     "q": "She gets well. What do you watch for in the next two years? Select all.",
     "sec": "presentation",
     "teach": "Chronic form: dry eyes/mouth, hard skin, stiff joints, breath (FEV₁ every 3 months). Cotrimoxazole, aciclovir, antifungal, penicillin; vaccines anew from 6–12 months. Sun protection.",
     "options": [
      {
       "t": "Breathlessness: lung function at once",
       "ok": true,
       "why": "The attack can scar the small airways for ever.",
       "ref": "GVHD chapter, presentation, invest and scenarios"
      },
      {
       "t": "Dry eyes and mouth, hard skin, stiff joints",
       "ok": true,
       "why": "They are the first signs of the long form.",
       "ref": "GVHD chapter, glance and presentation"
      },
      {
       "t": "Cotrimoxazole and the other protective drugs, as long as she takes steroid",
       "ok": true,
       "why": "Most later deaths come from infections.",
       "ref": "GVHD chapter, manage and pearls"
      },
      {
       "t": "Stop everything after three months",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The centre lowers it step by step."
      },
      {
       "t": "Live vaccines before her school starts",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "For at least two years they are dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After a transplant: rash on the palms, diarrhoea, yellow eyes: the new defence is attacking.</b></li><li>Call the centre. Test CMV and C. difficile.</li><li>Methylprednisolone the same day.</li><li>Only irradiated blood. Later watch the breath.</li></ul>"
  });
})();
