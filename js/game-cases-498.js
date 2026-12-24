/* Clinical Quest cases, set 498 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: veins, scars and water.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "arm-swells-after-the-roof-24m",
   "chapter": "upper-extremity-dvt",
   "chapterTitle": "Upper extremity deep vein thrombosis (including catheter-related and Paget–Schroetter syndrome)",
   "title": "Two days on the roof",
   "teaser": "A 24-year-old man laid roof sheets for two days with his arms above his head. Now his right arm is thick and blue. 'Strained,' they said, and gave him an ointment.",
   "specialty": "Vascular / Emergency",
   "hue": 218,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Blue Arm",
   "diagnosis": "Clot in the arm vein after heavy overhead work",
   "patient": "Man, 24 years, 66 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "82",
    "BP": "122/76",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He is young and lives from this arm. Treated by halves, it stays thick and tired."
   },
   "objectives": [
    {
     "t": "Do not call it a strain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find out why the vein closed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause as well as the clot",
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
   "intro": "<p>Since yesterday <b>his right arm has been swollen, heavy and bluish</b>. <b>Veins stand out on his shoulder</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Work or sport, start, drip or line, pacemaker, fever, wound, cancer, weight loss, breath, chest pain, earlier clots, family, blood thinner",
       "a": "<b>Two days overhead; right-handed; arm went to sleep earlier when he lifted it; no drip; no weight loss; no breathlessness; nobody with clots.</b>",
       "k": "key",
       "min": 1,
       "why": "'It went to sleep when lifted': the space between collarbone and first rib is tight.",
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
       "t": "Both arms: measure, colour, warmth, pulses with the arm down and up, shoulder veins, neck, armpit nodes, feeling",
       "a": "<b>3.5 cm thicker; bluish; not red or hot; net of veins on the shoulder; pulse weakens when the arm is lifted; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "The shoulder veins are the detour around the block.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the arm veins up to the collarbone",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fresh clot in the armpit vein and under the collarbone.</b>",
       "k": "key",
       "why": "It proves the diagnosis. The part behind the bone may be hidden: then CT or MRI.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, clotting",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It is needed for the dose of the blood thinner.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 2,
       "tat": 15,
       "a": "<b>No extra rib, lung normal.</b>",
       "k": "key",
       "why": "An extra neck rib can narrow the gap.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not a strain",
     "q": "What speaks against a strain?",
     "sec": "presentation",
     "teach": "Swelling of the WHOLE arm + blue + shoulder veins = vein. Strain: one painful muscle.",
     "options": [
      {
       "t": "The whole arm is thick and blue, and veins show on the shoulder",
       "ok": true,
       "why": "Blood flows in, but cannot get out.",
       "ref": "Arm DVT chapter, glance and presentation"
      },
      {
       "t": "Nothing: he worked hard",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The work caused the clot."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Exactly young, strong people get this form."
      },
      {
       "t": "That there is no fever",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A strain has none either."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat now",
     "q": "The clot is proven. What does he get today?",
     "sec": "manage",
     "teach": "Enoxaparin 1 mg/kg = 65 mg (60–70) every 12 h, or apixaban 10 mg × 2 for 7 days, then 5 mg × 2 (doses STANDARD), at least 3 months. Arm raised.",
     "options": [
      {
       "t": "A blood thinner in full dose, today, for at least three months",
       "ok": true,
       "why": "It keeps the clot from growing, and from going to the lung.",
       "ref": "Arm DVT chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Ointment and a sling",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The clot would go on growing."
      },
      {
       "t": "Aspirin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is too weak for a clot in a vein."
      },
      {
       "t": "Strong massage",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can send the clot to the lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is that enough?",
     "q": "He is 24, right-handed, second day. Is the blood thinner alone enough?",
     "sec": "pearls",
     "teach": "Effort clot (Paget-Schroetter): early (within 14 days, STANDARD) dissolve by catheter, then remove the first rib. Refer now.",
     "options": [
      {
       "t": "No: call the vessel surgeon now, about dissolving the clot and widening the narrow gap",
       "ok": true,
       "why": "Otherwise it closes again, and the arm stays heavy.",
       "ref": "Arm DVT chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, then back onto the roof",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bone goes on squeezing the vein."
      },
      {
       "t": "Yes, with a tight bandage for life",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It treats neither clot nor cause."
      },
      {
       "t": "Refer in half a year",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "By then the clot is hard as a scar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another arm",
     "q": "In the ward: a woman with cancer has a clot around her arm line (PICC). It works, and she needs it. Do you pull it?",
     "sec": "scenarios",
     "teach": "Works + needed + no infection: leave it in, blood thinner while it is there and at least 3 months. Out: infected, blocked, not needed, or thinner impossible.",
     "options": [
      {
       "t": "No: leave it in, and give a blood thinner",
       "ok": true,
       "why": "A new line would soon have the same clot.",
       "ref": "Arm DVT chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, at once, always",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She would lose her way to treatment."
      },
      {
       "t": "Yes, and a new one in the other arm",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then both arms could be blocked."
      },
      {
       "t": "No, and no blood thinner either",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Without a blood thinner the clot would grow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch out",
     "multi": true,
     "q": "What do you tell him to watch for? Select all.",
     "sec": "manage",
     "teach": "Breathless, chest pain, coughs blood: lung clot, come at once. Black stool, head injury: bleeding. White, cold, no feeling: artery. No overhead work for months.",
     "options": [
      {
       "t": "Sudden breathlessness or chest pain",
       "ok": true,
       "why": "The clot may have gone to the lung.",
       "ref": "Arm DVT chapter; STANDARD"
      },
      {
       "t": "Black stools, or a blow to the head",
       "ok": true,
       "why": "He takes a blood thinner.",
       "ref": "Arm DVT chapter, drugs; STANDARD"
      },
      {
       "t": "No heavy work overhead until the surgeon allows it",
       "ok": true,
       "why": "It would squeeze the vein again.",
       "ref": "Arm DVT chapter, pearls; STANDARD"
      },
      {
       "t": "Never use the arm again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Gentle movement helps the arm to recover."
      },
      {
       "t": "No green vegetables with apixaban",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "That is a rule for warfarin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Thick, blue arm with veins on the shoulder: ultrasound, not ointment.</b></li><li>Blood thinner for at least three months.</li><li>Young and after effort: vessel surgeon now.</li><li>A working, needed line stays in.</li></ul>"
  });

  add({
   "id": "foamy-urine-then-side-pain-49m",
   "chapter": "renal-vein-thrombosis",
   "chapterTitle": "Renal vein thrombosis",
   "title": "He lost more than protein",
   "teaser": "A 49-year-old man is swollen from a kidney disease. His water tablets were doubled. Now his left side hurts, his urine is red, and a clot is the last thing on the list.",
   "specialty": "Nephrology",
   "hue": 32,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Albumin Eighteen",
   "diagnosis": "Clot in the kidney vein in nephrotic syndrome",
   "patient": "Man, 49 years, 70 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "104/66",
    "Pulse": "104",
    "SpO2": "93%",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With the protein he also loses what keeps his blood fluid."
   },
   "objectives": [
    {
     "t": "Think of a clot in swollen patients",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look at the lungs as well",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it in the next one",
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
   "intro": "<p>He has <b>membranous kidney disease</b> and foamy urine. Since yesterday <b>pain in the left side and red urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, urine, breath, chest, legs, water tablets, vomiting, drinks, earlier clots, bleeding, stones, fever",
       "a": "<b>Pain dull and steady; breathless since this morning; furosemide doubled five days ago, lost 6 kg; no stones; no fever; no bleeding tendency.</b>",
       "k": "key",
       "min": 1,
       "why": "Six kilos in five days: his blood has become thick.",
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
       "t": "Side, legs, calves, lungs, neck veins, pressure standing, belly",
       "a": "<b>Left side sore and full; both legs swollen, left calf sore; lungs clear; pressure falls on standing.</b>",
       "k": "key",
       "min": 1,
       "why": "Breathless with clear lungs: think of a lung clot.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Albumin, creatinine, protein in the urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Albumin 1.8 g/dL; creatinine 1.4 to 2.3; 9 g/g.</b>",
       "k": "key",
       "why": "Under 2.0–2.5 the danger of clots is high.",
       "sec": "invest"
      },
      {
       "t": "Doppler ultrasound or CT of the veins",
       "tier": 1,
       "tat": 30,
       "a": "<b>Left kidney large, clot in its vein.</b>",
       "k": "key",
       "why": "CT with contrast shows it best.",
       "sec": "invest"
      },
      {
       "t": "CT of the lung arteries",
       "tier": 1,
       "tat": 30,
       "a": "<b>Small clots on both sides.</b>",
       "k": "key",
       "why": "He is breathless: it must be asked.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why clots",
     "q": "Why does this man get clots?",
     "sec": "glance",
     "teach": "He loses antithrombin and more in the urine; the liver makes more clotting factors; blood is thick from water loss. Membranous: highest danger.",
     "options": [
      {
       "t": "He loses natural clot-blockers in his urine, and his blood has become thick",
       "ok": true,
       "why": "Albumin of 1.8 shows how much is leaving him.",
       "ref": "Renal vein thrombosis chapter, glance and pearls"
      },
      {
       "t": "He ate too much fat",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Fat in food does not cause such clots."
      },
      {
       "t": "By chance",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is a well-known danger of this disease."
      },
      {
       "t": "From an infection",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No fever, and it does not explain the vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Clots in the kidney vein and lungs. What does he get?",
     "sec": "manage",
     "teach": "Enoxaparin 1 mg/kg = 70 mg every 12 h (creatinine clearance under 30: once daily, or unfractionated heparin; STANDARD), then warfarin INR 2–3. New tablets: little proof at such low albumin. Check anti-Xa.",
     "options": [
      {
       "t": "Heparin in full dose, dose checked against his kidneys, and then warfarin",
       "ok": true,
       "why": "Warfarin can be measured. The new tablets are little tested here.",
       "ref": "Renal vein thrombosis chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Aspirin 75 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is not enough for such clots."
      },
      {
       "t": "Remove the kidney",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The kidney can recover once the vein opens."
      },
      {
       "t": "Wait for his creatinine to fall",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The next lung clot could be larger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "How long does he take it?",
     "sec": "pearls",
     "teach": "At least 6–12 months, and as long as he is nephrotic (albumin under 2.5–3).",
     "options": [
      {
       "t": "At least six to twelve months, and as long as he loses so much protein",
       "ok": true,
       "why": "As long as the cause is there, so is the danger.",
       "ref": "Renal vein thrombosis chapter, manage and pearls"
      },
      {
       "t": "Two weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He would have the next clot by then."
      },
      {
       "t": "Until the pain has gone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Pain goes long before the danger does."
      },
      {
       "t": "For life, even when healed",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "When protein loss ends, so does the reason."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Water tablets",
     "q": "What about the doubled furosemide?",
     "sec": "pearls",
     "teach": "Slow down: 0.5–1 kg a day (STANDARD), less salt, no NSAID. Very low pressure: albumin with furosemide in hospital. Treat the disease itself: ACE inhibitor when stable, rituximab etc.",
     "options": [
      {
       "t": "Lower it: aim at half a kilo to one kilo a day, with less salt",
       "ok": true,
       "why": "Lost too fast, the water comes out of the blood itself.",
       "ref": "Renal vein thrombosis chapter, manage and pearls; rate STANDARD"
      },
      {
       "t": "Double it again",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "His blood would become thicker still."
      },
      {
       "t": "Add ibuprofen for the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could stop his kidneys altogether."
      },
      {
       "t": "Drink five litres a day",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would swell up like a balloon."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next one",
     "multi": true,
     "q": "A woman with the same kidney disease, albumin 1.9, no clot yet, does not bleed easily. What prevents one? Select all.",
     "sec": "scenarios",
     "teach": "Membranous + albumin under 2.0–2.5 + low bleeding risk: preventive blood thinner. Children: not routinely. Walk, drink enough, vaccines.",
     "options": [
      {
       "t": "Offer a preventive blood thinner after weighing the bleeding risk",
       "ok": true,
       "why": "In this form the benefit is greatest.",
       "ref": "Renal vein thrombosis chapter, glance and scenarios"
      },
      {
       "t": "Gentle water loss, and walking every day",
       "ok": true,
       "why": "Thick, standing blood clots.",
       "ref": "Renal vein thrombosis chapter, pearls; walking STANDARD"
      },
      {
       "t": "Teach her: side pain, red urine, one thick leg, breathlessness",
       "ok": true,
       "why": "She will notice it first.",
       "ref": "Renal vein thrombosis chapter, presentation; STANDARD"
      },
      {
       "t": "The contraceptive pill with oestrogen",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It raises the danger of clots many times."
      },
      {
       "t": "Strict bed rest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Lying still invites the clot."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Nephrotic + side pain, red urine or breathlessness: look for a clot.</b></li><li>Albumin under 2.5 in membranous disease: consider prevention.</li><li>Heparin, then warfarin, as long as protein is lost.</li><li>Remove water slowly.</li></ul>"
  });

  add({
   "id": "velcro-at-the-bottom-of-the-lungs-69m",
   "chapter": "idiopathic-pulmonary-fibrosis",
   "chapterTitle": "Idiopathic pulmonary fibrosis (IPF) and progressive pulmonary fibrosis",
   "title": "Like Velcro being opened",
   "teaser": "For two years a 69-year-old man has taken prednisolone for 'chronic bronchitis'. He is getting more breathless, not less. Whoever listens at his back hears the diagnosis.",
   "specialty": "Respiratory / Palliative care",
   "hue": 182,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listen at the Back",
   "diagnosis": "Scarring lung disease (idiopathic pulmonary fibrosis)",
   "patient": "Man, 69 years, 60 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "94%, after 100 m 82%",
    "RR": "24",
    "Pulse": "92",
    "BP": "132/78"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Steroid for years shortens life in this disease."
   },
   "objectives": [
    {
     "t": "Hear it, and measure on walking",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude what can be cured",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do less harm, and more good",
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
   "intro": "<p>He has a <b>dry cough and gets breathless</b> on ever smaller hills. Sprays and <b>steroid tablets do not help</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cough dry or wet, start, dust, stone work, birds, hay, feather bed, bukhari smoke, joints, dry mouth, fingers in the cold, tablets, TB, family, reflux, what he misses most",
       "a": "<b>Dry; three years; was a clerk, no dust; no birds or hay; joints fine; no nitrofurantoin or amiodarone; TB tests negative three times; 'I can no longer walk to the temple'.</b>",
       "k": "key",
       "min": 1,
       "why": "Birds, hay, dust, drugs and joint disease must be asked: with them the treatment is quite different.",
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
       "t": "Fingers, back of the lungs at the bottom, heart, neck veins, legs, joints, skin; oxygen while WALKING",
       "a": "<b>Clubbed fingers; fine crackles like Velcro at the bottom on both sides; heart and joints normal; 94% to 82%.</b>",
       "k": "key",
       "min": 1,
       "why": "A resting value of 94% deceives. The walk shows the truth.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fine-slice CT (HRCT)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Scars at the bottom and edge, like honeycomb.</b>",
       "k": "key",
       "why": "In a man over 60 without another cause no biopsy is needed.",
       "sec": "invest"
      },
      {
       "t": "Lung function with gas transfer",
       "tier": 1,
       "tat": 30,
       "a": "<b>Vital capacity 62%, gas transfer 38%.</b>",
       "k": "key",
       "why": "Asthma and COPD look quite different: there the outflow is narrow.",
       "sec": "invest"
      },
      {
       "t": "ANA, rheumatoid factor, anti-CCP",
       "tier": 2,
       "tat": 30,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It looks for a joint disease that attacks the lung.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bronchitis?",
     "q": "What speaks against 'chronic bronchitis'?",
     "sec": "presentation",
     "teach": "Dry cough + Velcro at the bottom + clubbed fingers + fall on walking + stiff lungs. COPD: phlegm, smoke, wheeze, no clubbing.",
     "options": [
      {
       "t": "Dry cough, Velcro crackles, clubbed fingers, and no help from sprays",
       "ok": true,
       "why": "Two years of failed treatment are a finding too.",
       "ref": "IPF chapter, glance and presentation"
      },
      {
       "t": "Nothing: old men cough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is losing his lungs, and nobody has listened."
      },
      {
       "t": "His weight",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "His weight says nothing about the cause."
      },
      {
       "t": "The normal resting oxygen",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It falls to 82% on walking."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the name",
     "q": "What must you exclude, as it can be treated in another way?",
     "sec": "ddx",
     "teach": "Birds/hay/mould (HP), silica, asbestos, TB, joint diseases, drugs (nitrofurantoin, amiodarone, methotrexate), heart failure.",
     "options": [
      {
       "t": "Birds and hay, stone dust, TB, joint diseases, drugs and heart failure",
       "ok": true,
       "why": "Some of them get better when the cause goes.",
       "ref": "IPF chapter, Bhutan note, ddx and pearls"
      },
      {
       "t": "Nothing: scar is scar",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A bird keeper could be saved by giving the birds away."
      },
      {
       "t": "Only cancer",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Cancer is only one of many possible causes."
      },
      {
       "t": "Stomach acid, and treat it for life",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Acid blockers do not treat this disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prednisolone",
     "q": "What about his prednisolone 20 mg, after two years?",
     "sec": "populations",
     "teach": "Harm: more deaths and hospital stays. After two years lower slowly over months (adrenals sleep, STANDARD). Bones, sugar.",
     "options": [
      {
       "t": "Lower it slowly, and stop it",
       "ok": true,
       "why": "In this disease it harms in the long run. Suddenly stopping would be dangerous too.",
       "ref": "IPF chapter, populations and pearls; slow lowering STANDARD"
      },
      {
       "t": "Raise it to 60 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would be more of what already harms him."
      },
      {
       "t": "Stop it today",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "After two years his body cannot do without it at once."
      },
      {
       "t": "Add azathioprine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The combination led to more deaths."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps",
     "multi": true,
     "q": "What really helps him in Bhutan? Select all.",
     "sec": "manage",
     "teach": "Oxygen when walking, breathing and walking training, vaccines (flu, pneumococcus, COVID), no smoke at home, morphine 2.5 mg for breathlessness/cough (STANDARD), nintedanib/pirfenidone if affordable: slows, does not heal.",
     "options": [
      {
       "t": "Oxygen on walking, and lung training",
       "ok": true,
       "why": "He could reach his temple again.",
       "ref": "IPF chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Vaccines, and a smokeless house",
       "ok": true,
       "why": "Each infection costs him lung for ever.",
       "ref": "IPF chapter, manage; smoke STANDARD"
      },
      {
       "t": "Small doses of morphine against breathlessness and cough",
       "ok": true,
       "why": "They ease without harming, if started small.",
       "ref": "IPF chapter, drugs; dose STANDARD"
      },
      {
       "t": "Antibiotics every month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There is no infection that they could treat."
      },
      {
       "t": "Sell the house for the tablet",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It slows a little, and heals nothing. Tell him honestly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suddenly worse",
     "q": "Within ten days he is so breathless that he cannot speak. What do you think of?",
     "sec": "scenarios",
     "teach": "Exclude: infection, lung clot, heart, collapsed lung. Otherwise flare: often fatal (about half, STANDARD). Steroid is tried. Speak EARLY about wishes: hospital, breathing machine, home.",
     "options": [
      {
       "t": "An acute flare, after excluding infection, clot, heart and collapsed lung, and talk about his wishes",
       "ok": true,
       "why": "He should have had this talk while he could still speak.",
       "ref": "IPF chapter, manage, scenarios and pearls"
      },
      {
       "t": "Normal progress: nothing to be done",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Clot and infection can be treated."
      },
      {
       "t": "Breathing machine for everyone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It seldom helps here. His wish counts."
      },
      {
       "t": "More cough syrup",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not answer the danger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dry cough, Velcro at the bottom, clubbed fingers: scarring lungs.</b></li><li>Measure oxygen while walking. Ask about birds, dust, drugs, joints.</li><li>No long-term steroid.</li><li>Oxygen, training, vaccines, morphine, and an early honest talk.</li></ul>"
  });

  add({
   "id": "water-on-the-right-side-only-53m",
   "chapter": "hepatic-hydrothorax",
   "chapterTitle": "Hepatic hydrothorax",
   "title": "Do not leave the tube in",
   "teaser": "A 53-year-old man with a scarred liver has two litres of water around his right lung. 'Put in a chest tube,' says the night team. In him this tube could be the last one.",
   "specialty": "Hepatology / Respiratory",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle, Not Tube",
   "diagnosis": "Belly water that has passed into the chest (hepatic hydrothorax)",
   "patient": "Man, 53 years, 62 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "89%",
    "RR": "30",
    "BP": "102/60",
    "Temp": "37.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Water flows from belly to chest through tiny holes, faster than a tube can drain it."
   },
   "objectives": [
    {
     "t": "Always look into the water first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Relieve him safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think beyond the next needle",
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
   "intro": "<p>For a week he has been <b>more breathless each day</b>. X-ray: <b>water on the right</b>. He has <b>scarred liver from alcohol</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath, fever, cough, belly, salt, water tablets, alcohol, bleeding, confusion, TB contact, weight, earlier needles",
       "a": "<b>Mild fever for two days; eats suja and dried meat; stopped water tablets a month ago; last drink five weeks ago; no TB contact; no confusion.</b>",
       "k": "key",
       "min": 1,
       "why": "Salt and no water tablets: the tank is filling.",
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
       "t": "Lungs, windpipe, belly, legs, hands (flapping), skin, awareness, heart, neck veins",
       "a": "<b>Dull on the right to the middle; little belly water; no flapping; neck veins flat; heart normal.</b>",
       "k": "key",
       "min": 1,
       "why": "There may be hardly any belly water: the chest sucks it up.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Water from the chest: cells, culture in blood bottles, protein, LDH, albumin, TB test, cancer cells",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clear yellow; 380 neutrophils per µL; protein 1.6; E. coli grows later.</b>",
       "k": "key",
       "why": "Over 250 neutrophils (with a positive culture; over 500 without) = infected (second limit STANDARD).",
       "sec": "invest"
      },
      {
       "t": "Creatinine, sodium, INR, platelets",
       "tier": 1,
       "tat": 20,
       "a": "<b>1.2; 129; INR 1.8; platelets 61,000.</b>",
       "k": "key",
       "why": "For a needle these need no plasma.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It excludes the heart as the source.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look inside",
     "q": "'With a scarred liver we know what it is.' Do you still take a sample?",
     "sec": "pearls",
     "teach": "Always the first time, and with fever, pain, confusion or worse kidneys: infection, TB, cancer.",
     "options": [
      {
       "t": "Yes, always: it could be infected, TB or cancer",
       "ok": true,
       "why": "Here it was infected, without anybody knowing.",
       "ref": "Hepatic hydrothorax chapter, glance and pearls"
      },
      {
       "t": "No, it is always the same",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would have died of the infection."
      },
      {
       "t": "Only when he gets worse",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He is already breathing 30 times a minute."
      },
      {
       "t": "Not with an INR of 1.8",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not forbid a needle guided by ultrasound."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plasma first?",
     "q": "INR 1.8, platelets 61,000. Do you give plasma before the needle?",
     "sec": "glance",
     "teach": "No routine correction: INR does not show bleeding risk in liver disease, plasma adds volume.",
     "options": [
      {
       "t": "No: needle guided by ultrasound, by an experienced hand",
       "ok": true,
       "why": "Plasma would not lower the risk, but fill him up more.",
       "ref": "Hepatic hydrothorax chapter, glance and pearls"
      },
      {
       "t": "Six bags of plasma",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would add over a litre of fluid."
      },
      {
       "t": "Vitamin K, and wait three days",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "His breath and the infection do not wait."
      },
      {
       "t": "No needle at all",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would go without diagnosis and relief."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tube or needle",
     "q": "How do you drain the two litres?",
     "sec": "scenarios",
     "teach": "Needle, 1–1.5 L at a time, take out again. Chest tube left in: litres of water, salt and protein run out: kidneys fail, infection.",
     "options": [
      {
       "t": "With a needle, up to about 1.5 litres, and then take it out again",
       "ok": true,
       "why": "He breathes at once, and nothing goes on running.",
       "ref": "Hepatic hydrothorax chapter, glance, scenarios and pearls; amount STANDARD"
      },
      {
       "t": "A chest tube, and leave it for a week",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would run dry: kidney failure and death."
      },
      {
       "t": "No draining, only tablets",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "With 89% he needs relief today, not next week."
      },
      {
       "t": "Both sides, to be safe",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The left side is healthy, so leave it alone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Infected",
     "multi": true,
     "q": "380 neutrophils. What does he get? Select all.",
     "sec": "drugs",
     "teach": "Ceftriaxone 2 g daily for 7 days. Albumin 1.5 g/kg = 93 g day 1, 1 g/kg = 62 g day 3 (STANDARD, as with belly infection). Stop: NSAID, water tablets for now if kidneys are worse. Second sample after 48 h.",
     "options": [
      {
       "t": "Ceftriaxone 2 g IV, today",
       "ok": true,
       "why": "Each hour's delay raises the danger of death.",
       "ref": "Hepatic hydrothorax chapter, drugs and scenarios; dose STANDARD"
      },
      {
       "t": "Albumin through the vein",
       "ok": true,
       "why": "It protects the kidneys during the infection.",
       "ref": "Hepatic hydrothorax chapter; STANDARD"
      },
      {
       "t": "No ibuprofen or gentamicin",
       "ok": true,
       "why": "They would push his kidneys over the edge.",
       "ref": "Hepatic hydrothorax chapter; STANDARD"
      },
      {
       "t": "A chest tube, as with other pus",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Here it does harm, if there is no thick pus."
      },
      {
       "t": "Wait for the culture",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The cell count is enough to begin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After that",
     "q": "After six weeks the water returns every 14 days, despite little salt and water tablets. What next?",
     "sec": "scenarios",
     "teach": "Spironolactone 100 + furosemide 40 mg, salt under 5 g (STANDARD). Returns every 2 weeks: TIPS or new liver (abroad). Not suited: needles, comfort, honest talk. No alcohol.",
     "options": [
      {
       "t": "Refer him early for a new liver or a shunt (TIPS), and go on with needles until then",
       "ok": true,
       "why": "The water is a sign that the liver is at its end.",
       "ref": "Hepatic hydrothorax chapter, glance, Bhutan note, manage and scenarios"
      },
      {
       "t": "A lasting chest tube at home",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Protein loss and infection would kill him."
      },
      {
       "t": "Furosemide 400 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "At such a dose the kidneys would fail."
      },
      {
       "t": "Nothing more can be done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Needles, food and a good talk always help."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Scarred liver and water on the right: take a sample, always.</b></li><li>Over 250 neutrophils: ceftriaxone and albumin.</li><li>Needle and out again. No chest tube left in.</li><li>It returns: think of the liver, refer early.</li></ul>"
  });

  add({
   "id": "womb-pushed-to-one-side-26f",
   "chapter": "postpartum-urinary-retention",
   "chapterTitle": "Postpartum urinary retention",
   "title": "She does pass a little",
   "teaser": "Nine hours after a birth with forceps a 26-year-old woman passes 'a little' every half hour. Her womb sits high and to the right, and she bleeds. More oxytocin is being drawn up.",
   "specialty": "Obstetrics / Midwifery",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The First Six Hours",
   "diagnosis": "Overfull bladder after birth",
   "patient": "Woman, 26 years, 55 kg, 9 hours after birth",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "98",
    "BP": "108/68",
    "Temp": "37.0 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One day of overstretching can weaken a bladder for life."
   },
   "objectives": [
    {
     "t": "Do not trust drops",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Empty the bladder before the drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Let the bladder rest, then test it",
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
   "intro": "<p>She has <b>pressure in her lower belly</b> and <b>only passes drops</b>. She <b>bleeds more than expected</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Hour of birth, numbing in the back, forceps, tear, first urine and HOW MUCH, urge, pain, drip, catheter in labour, leg weakness, saddle feeling",
       "a": "<b>9 hours; injection in the back; 14 hours of labour; stitches; 30–40 mL each time; hardly any urge; 3 L by drip; legs strong, saddle feeling back.</b>",
       "k": "key",
       "min": 1,
       "why": "Three litres went in, hardly anything came out. No urge: the bladder is still asleep.",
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
       "t": "Belly: womb, height, middle or side, bladder; bleeding; stitches; legs, feeling",
       "a": "<b>Womb soft, above the navel, to the RIGHT; tense swelling below; blood soaks two pads an hour; no lump at the stitches.</b>",
       "k": "key",
       "min": 1,
       "why": "A full bladder pushes the womb aside, and it cannot squeeze.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder scan, or measure with a catheter",
       "tier": 1,
       "tat": 3,
       "a": "<b>920 mL.</b>",
       "k": "key",
       "why": "Over 150 mL after passing is too much, over 500 mL needs a catheter for a day or two.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 9.8.</b>",
       "k": "key",
       "why": "She has bled about 600 mL.",
       "sec": "invest"
      },
      {
       "t": "Urine test",
       "tier": 2,
       "tat": 10,
       "a": "<b>No infection.</b>",
       "k": "key",
       "why": "It excludes the other common reason for passing drops.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drops",
     "q": "'She passes urine, it is fine.' What do you answer?",
     "sec": "pearls",
     "teach": "Small and often = overflow. Every woman: first urine within 6 h, amount WRITTEN DOWN (goal over 200 mL, STANDARD).",
     "options": [
      {
       "t": "'Drops every half hour are an overflow. Let us measure what stays behind'",
       "ok": true,
       "why": "A full jug spills over too.",
       "ref": "Postpartum retention chapter, glance, presentation and pearls"
      },
      {
       "t": "'Good, then she can go home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her bladder would be damaged tomorrow."
      },
      {
       "t": "'It is an infection: antibiotics'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The urine test is clean: no infection."
      },
      {
       "t": "'She must drink more'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would overfill the bladder further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bleeding",
     "q": "The womb is soft and to the side, and she bleeds. What first?",
     "sec": "pearls",
     "teach": "Empty the bladder, then rub the womb: often it becomes hard at once. Then oxytocin 10 units if needed. Still bleeding: 4 T, tranexamic acid.",
     "options": [
      {
       "t": "Empty the bladder, and then rub the womb",
       "ok": true,
       "why": "Without room the womb cannot contract, even with oxytocin.",
       "ref": "Postpartum retention chapter, presentation and pearls; steps STANDARD"
      },
      {
       "t": "Oxytocin again and again, bladder later",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It pushes against a wall of water."
      },
      {
       "t": "Operate at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The simplest cause must go first."
      },
      {
       "t": "Wait: some bleeding is normal",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Two pads an hour are not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "920 mL come out. Do you take the catheter out at once?",
     "sec": "glance",
     "teach": "Over 500 mL: leave in 24–48 h (many longer with more than 1 L), then test without. 150–500 mL: empty, measure again within 4–6 h.",
     "options": [
      {
       "t": "No: leave it in for 24–48 hours, and then test",
       "ok": true,
       "why": "The stretched muscle needs rest.",
       "ref": "Postpartum retention chapter, glance, manage and scenarios"
      },
      {
       "t": "Yes, she can pass it by herself now",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would be full again tonight."
      },
      {
       "t": "Leave it for six weeks",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It brings infection without need."
      },
      {
       "t": "Clamp it every half hour",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not help the muscle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The test",
     "q": "After 48 hours the catheter comes out. How do you test?",
     "sec": "scenarios",
     "teach": "Drinks normally, passes within 4–6 h; measure amount and what stays. Under 150: fine. Fails twice: learn to empty it herself 4–6 times a day, gynaecologist. Almost always recovers.",
     "options": [
      {
       "t": "Let her pass urine within six hours, and measure what is left. If it fails twice, teach her to empty it herself",
       "ok": true,
       "why": "Almost all recover, if the bladder is never overfull again.",
       "ref": "Postpartum retention chapter, glance and scenarios"
      },
      {
       "t": "Ask whether she feels well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Many feel nothing, and are full."
      },
      {
       "t": "Home at once, and call if needed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without measuring you do not know."
      },
      {
       "t": "A water tablet as a test",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It fills a bladder that cannot empty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Every woman",
     "multi": true,
     "q": "What prevents this on your ward? Select all.",
     "sec": "manage",
     "teach": "Note time + amount of the first urine for EVERY mother. In labour: empty every 4 h, with numbing by catheter. Pain relief, privacy, warm water, upright. No bladder scan: a thin catheter once.",
     "options": [
      {
       "t": "Write down the time and amount of the first urine for every mother",
       "ok": true,
       "why": "What is not written is not noticed.",
       "ref": "Postpartum retention chapter, Bhutan note and pearls"
      },
      {
       "t": "Empty the bladder regularly during labour, above all with numbing in the back",
       "ok": true,
       "why": "So it does not get overstretched at all.",
       "ref": "Postpartum retention chapter, populations; interval STANDARD"
      },
      {
       "t": "Privacy, pain relief and warm water",
       "ok": true,
       "why": "Many can then do it by themselves.",
       "ref": "Postpartum retention chapter, drugs; STANDARD"
      },
      {
       "t": "No pain relief in labour",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is not the numbing, but the missing watch."
      },
      {
       "t": "A catheter for all for a week",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Most mothers do not need a catheter at all."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After birth: first urine within six hours, amount written down.</b></li><li>Drops every half hour = overflow. Measure.</li><li>Womb to one side and bleeding: empty the bladder first.</li><li>Over 500 mL: catheter for 24–48 hours, then test.</li></ul>"
  });
})();
