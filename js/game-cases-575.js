/* Clinical Quest cases, set 575 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-minute-before-the-tube-45m",
   "chapter": "rapid-sequence-intubation",
   "chapterTitle": "Rapid sequence induction and intubation (emergency RSI)",
   "title": "The minute before the tube",
   "teaser": "Everyone's looking at the throat. The laryngoscope's lit, the tube is lubricated, someone calls, 'Quickly, he's at 86!' Only the old anaesthetic nurse isn't looking at the throat. She's looking at the blood pressure and says very calmly, 'If you put him to sleep now, he'll die. Not of the tube. Of the sleep.'",
   "specialty": "Emergency",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treats the Pressure First",
   "diagnosis": "Emergency intubation in septic shock from pneumonia",
   "patient": "Man, 45 years, 60 kg, 165 cm",
   "setting": "Emergency room, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "39.6 °C",
    "Pulse": "134",
    "BP": "82/46",
    "SpO2": "86%",
    "RR": "40"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A sick person holds his blood pressure up with fear and with his own breathing. A sleeping drug takes away both in a second. That's why most disasters with the tube don't happen in the throat, but in the circulation. The minute BEFORE decides. It belongs to the preparation, not to the hurry."
   },
   "objectives": [
    {
     "t": "Decide whether and when the tube is needed",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Raise pressure and oxygen first, with the right small dose",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Say plans A to D out loud, and prove that the tube's in the right place",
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
   "intro": "<p><b>Pneumonia on both sides, exhausted, only opens his eyes when shouted at.</b> <b>86% with 15 litres of oxygen through a mask.</b> Two litres of fluid already in.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "In 30 seconds: ALLERGY; last MEAL; earlier ANAESTHETIC (difficult?, fever?); MUSCLE illness, lying paralysed, BURN/crush > 24 h, KIDNEY failure, potassium (no suxamethonium!); medicines; heart; teeth; snores; who's his family: 'Do you know what he'd want?'",
       "a": "<b>No allergy; ate six hours ago; no anaesthetic; kidney healthy so far; brother: 'Do everything, he's got small children.'</b>",
       "k": "key",
       "min": 1,
       "why": "Six questions, half a minute. Afterwards he can't answer them any more.",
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
       "t": "AIRWAY: mouth 3 fingers, chin, neck, TEETH, beard, goitre; can you hold a mask tightly?; breathing: exhausted, sweating, paradox; PRESSURE, refill; clear?; stomach full; veins: TWO?",
       "a": "<b>Mouth opens three fingers; neck free; short beard; breathes 40 and shallow; refill 5 seconds; two thin veins.</b>",
       "k": "key",
       "min": 1,
       "why": "The throat is easy. The circulation is the difficult airway today.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.18; CO2 52; O2 49; lactate 6.4.</b>",
       "k": "key",
       "why": "Breathing 40 and CO2 yet 52: he can't manage any more. NOW it's time.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>4.3; 1.7.</b>",
       "k": "key",
       "why": "Under 5.5: suxamethonium would be possible. Rocuronium is just as good.",
       "sec": "invest"
      },
      {
       "t": "Lung ultrasound, heart ultrasound",
       "tier": 2,
       "tat": 5,
       "a": "<b>Both lungs solid below; no air around the lung; heart beats strongly, empty; big vein collapses.</b>",
       "k": "key",
       "why": "No collapsed lung that would blow up under the machine.",
       "sec": "invest"
      },
      {
       "t": "Pressure through the artery or every minute",
       "tier": 1,
       "tat": 2,
       "a": "<b>82/46.</b>",
       "k": "key",
       "why": "Under 90 before the sleep: 1 in 4 crashes. Correct it first.",
       "sec": "invest"
      },
      {
       "t": "CO2 curve connected and tested by breathing into it yourself",
       "tier": 1,
       "tat": 1,
       "a": "<b>Works.</b>",
       "k": "key",
       "why": "The most important device in the room. Test it BEFORE, not when you need it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now?",
     "q": "86%, 82/46, exhausted. The colleague already has propofol in his hand. What do you do first?",
     "sec": "complications",
     "teach": "PRESSURE before SLEEP. Shock index (pulse ÷ upper pressure) = 134 ÷ 82 = 1.6 (> 0.9: danger). NORADRENALINE running (vein is OK for hours) 0.05–0.1 µg/kg/min, goal upper pressure > 100; FLUID; push dose ready (adrenaline 10 µg). OXYGEN ≥ 3 min: SITTING, tight mask + PEEP or CPAP, + nasal 15 L that STAYS on. ANTIBIOTIC now.",
     "options": [
      {
       "t": "Start noradrenaline, sit him up, oxygen with a tight mask and PEEP for three minutes, plus 15 litres by nose",
       "ok": true,
       "why": "Three minutes that feel like an hour and save a life.",
       "ref": "RSI chapter, subtitle (haemodynamic optimisation; preoxygenation), scenarios (septic shock needs intubation)"
      },
      {
       "t": "Propofol 120 mg and in with the tube",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "82 becomes 40, and 40 becomes nothing."
      },
      {
       "t": "Midazolam first, so that he lies still",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He's fighting for air, not out of naughtiness."
      },
      {
       "t": "Wait for the X-ray",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He won't be breathing by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which dose?",
     "q": "Now 104/60 with noradrenaline, 94%. Which drugs, which doses?",
     "sec": "drugs",
     "teach": "SHOCK: SLEEP small, MUSCLE full. KETAMINE 0.5–1 mg/kg = 30–60 mg (healthy: 1–2). ROCURONIUM 1.2 mg/kg = 72 mg (blood flows slowly: rather more; wait 60 s). OR SUXAMETHONIUM 1.5 = 90 mg: NOT with potassium high, burns/crush/paralysis > 24–48 h, muscle illness, family with anaesthetic fever. FENTANYL: leave out in shock.",
     "options": [
      {
       "t": "Ketamine 30 mg, then rocuronium 72 mg, wait a full minute",
       "ok": true,
       "why": "Half the sleep, the whole relaxation.",
       "ref": "RSI chapter, subtitle (ketamine 0.5–1 in shock; rocuronium 1.2 mg/kg), glance"
      },
      {
       "t": "Ketamine 300 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Five to ten times too much for a heart at the end of its strength."
      },
      {
       "t": "Rocuronium first, ketamine when there's time",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Paralysed and awake: a nightmare that stays."
      },
      {
       "t": "Ketamine without a muscle relaxant",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He bites, vomits, and the first try fails."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Out loud",
     "multi": true,
     "q": "Forty seconds remain. What must be said aloud before the first drug goes in? Select all that apply.",
     "sec": "manage",
     "teach": "CHECKLIST, one person READS. PLAN A: camera laryngoscope + guide (bougie). B: LARYNGEAL mask. C: face mask, two people. D: KNIFE: skin, membrane, bougie, tube 6. ROLES: who gives the drug, who watches PRESSURE, who counts. 'STOP at 93%: mask'. Max 3 tries. SUCTION on, under the pillow. Neck marked. STOMACH.",
     "options": [
      {
       "t": "'If it doesn't work: laryngeal mask, then face mask, then a cut in the neck. The knife is lying here'",
       "ok": true,
       "why": "Who's said it out loud also dares to do it.",
       "ref": "RSI chapter, subtitle (verbalised plan A to D), scenarios (CICO)"
      },
      {
       "t": "'You call out as soon as the oxygen falls below 93. Then we stop and give air'",
       "ok": true,
       "why": "The person at the throat loses all sense of time.",
       "ref": "RSI chapter, subtitle (limit attempts; oxygenate if SpO2 falls)"
      },
      {
       "t": "'You only watch the blood pressure, and have adrenaline 10 micrograms ready'",
       "ok": true,
       "why": "One pair of eyes for the real danger.",
       "ref": "RSI chapter, subtitle (push-dose vasopressor ready); dose STANDARD"
      },
      {
       "t": "'Everybody quiet, I'll manage'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Silence is the most dangerous sound in this room."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is it in?",
     "q": "Tube in. The colleague listens: 'Both sides good!' The CO2 curve: flat. SpO2 still 95%. What do you do?",
     "sec": "pearls",
     "teach": "NO CURVE = WRONG PLACE. Listening LIES, mist LIES, oxygen falls only after MINUTES. OUT at once, mask with 100%, then again. EVEN in cardiac arrest there's a small curve. CURVE there: note the depth (~22 cm at the teeth), both sides, X-ray, fix. THEN again falls: DOPES: Displaced, Obstructed, Pneumothorax, Equipment, Stacked breaths.",
     "options": [
      {
       "t": "Take the tube out, ventilate with the mask, try again: no curve, wrong place",
       "ok": true,
       "why": "He was in the gullet. Nobody will ever notice, except the curve.",
       "ref": "RSI chapter, subtitle ('no trace = wrong place'), glance, complications (oesophageal intubation)"
      },
      {
       "t": "Good: 95% and sounds on both sides",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In four minutes it will be 40%."
      },
      {
       "t": "Wait for the X-ray, to be sure",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The picture takes 15 minutes, his brain four."
      },
      {
       "t": "The CO2 device is certainly broken",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It worked a minute ago, when you breathed into it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hour",
     "q": "Now with a curve. He's lying still. Which settings, and what mustn't be forgotten?",
     "sec": "followup",
     "teach": "VOLUME by HEIGHT: ideal weight 50 + 0.91 × (165 − 152.4) = 61.5 kg × 6 = about 370 ml. RATE 24–28 (he'd breathed 40: acid!), PEEP 8–10, oxygen down to 92–96%. ROCURONIUM works 45–60 MIN, ketamine 15: SEDATE + PAIN at once: fentanyl + small ketamine/midazolam. HEAD up 30°, stomach tube, gas after 20 min, pressure! TRANSFER.",
     "options": [
      {
       "t": "About 370 ml, rate 26, PEEP 8; at once a drip against pain and for sleep, because the paralysis lasts longer than the ketamine",
       "ok": true,
       "why": "He can't move and can't say he's awake. You think for him.",
       "ref": "RSI chapter, subtitle (sedation and analgesia infusions, lung-protective ventilation); numbers STANDARD (ARDSNet)"
      },
      {
       "t": "700 ml, rate 12",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It bursts the lungs, and the acid kills."
      },
      {
       "t": "No sedation, he's lying quite still",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Because he's paralysed. Not because he's asleep."
      },
      {
       "t": "100% oxygen for the next two days",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Lower it as soon as 92–96% is reached."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Treats the pressure first.</b></li><li>Most catastrophes with the tube come from the blood pressure, not from the throat.</li><li>Shock: noradrenaline running, a small dose of ketamine, a full dose of the relaxant.</li><li>Say plans A to D out loud. Stop at 93% and give air.</li><li>No CO2 curve: the tube is in the wrong place. Then sedate at once.</li></ul>"
  });

  add({
   "id": "the-arm-wrestler-26m",
   "chapter": "humerus-fractures-adult",
   "chapterTitle": "Humerus fractures in adults (proximal and shaft)",
   "title": "The arm-wrestler",
   "teaser": "The whole table heard it crack. He was winning. Now the hand of the winner hangs down like a wet glove, and he can't lift it. 'The nerve's torn, he must go to theatre tonight,' says the friend who drove him, who has already rung a clinic across the border.",
   "specialty": "Bones and joints",
   "hue": 226,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tests the Thumb First",
   "diagnosis": "Broken upper arm shaft with a bruised radial nerve",
   "patient": "Man, 26 years, 74 kg",
   "setting": "Emergency room, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "92",
    "BP": "132/80",
    "SpO2": "99%",
    "RR": "16"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "In the upper arm a nerve winds round the bone like a snake round a stick. When the stick breaks, the snake is nearly always only pinched. Nine out of ten recover by themselves if you leave them in peace and don't let the hand grow stiff in the meantime. Patience has to be explained, though, or it looks like laziness."
   },
   "objectives": [
    {
     "t": "Test and write down the nerve before the plaster",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know what heals without an operation, and what can't wait",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep the hand supple while the nerve sleeps",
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
   "intro": "<p><b>Crack in the middle of the right upper arm while arm-wrestling an hour ago.</b> <b>Wrist and fingers can't be lifted; back of the thumb numb.</b> Skin intact.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HOW: twist, blow, fall, or almost NOTHING (then: tumour!); pain there BEFORE?; crack; since when is the hand weak: AT ONCE or only after the plaster/pulling?; other injuries, head, neck; tablets, cortisone; cancer earlier; work, which hand; alcohol; nerve illness; tetanus",
       "a": "<b>Full strength against each other; never pain before; hand weak at once; right-handed, carpenter.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak at once: usually bruised. Weak only AFTER setting: the nerve may be trapped: a different urgency.",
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
       "t": "SKIN all round: a tiny hole = open break; PULSE, refill, warm?; NERVES: lift wrist + fingers + THUMB up (radial); 'O' of thumb and finger (median); spread fingers (ulnar); feeling: between thumb and first finger at the back; shoulder + elbow; muscle compartments soft?",
       "a": "<b>Skin closed; pulse good; wrist, fingers and thumb can't be lifted; 'O' and spreading good; numb between thumb and index finger at the back.</b>",
       "k": "key",
       "min": 1,
       "why": "Support the wrist while testing the spreading, or you'll believe two nerves are ill.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the upper arm in two planes, with shoulder and elbow",
       "tier": 1,
       "tat": 30,
       "a": "<b>Spiral break between the middle and lower third, bent 12 degrees, no hole or shadow in the bone.</b>",
       "k": "key",
       "why": "Always both joints. And look at the bone itself: moth-eaten? Then it's a tumour.",
       "sec": "invest"
      },
      {
       "t": "Write down: which movement, which feeling, what time, BEFORE plaster",
       "tier": 1,
       "tat": 3,
       "a": "<b>Written, with a small drawing.</b>",
       "k": "key",
       "why": "That's the most important document. After the plaster everyone will ask: 'Was it like that before?'",
       "sec": "invest"
      },
      {
       "t": "Pressure in the arm by hand: soft, stretch the fingers",
       "tier": 1,
       "tat": 2,
       "a": "<b>Soft, stretching isn't painful.</b>",
       "k": "key",
       "why": "Hard + pain on stretching: compartment syndrome, theatre at once.",
       "sec": "invest"
      },
      {
       "t": "Nerve measurement now",
       "tier": 1,
       "tat": 60,
       "a": "<b>Nothing useful yet.</b>",
       "k": "key",
       "why": "In the first three weeks it can't tell bruised from torn.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Theatre tonight?",
     "q": "Closed break, wrist drop at once, pulse good. The friend wants an operation tonight. What do you say?",
     "sec": "manage",
     "teach": "WRIST drop + CLOSED break: ~10% of shaft breaks; 85–90% RECOVER on their own (first sign 6–12 weeks). WAIT. OPERATE/look NOW: OPEN break + wrist drop; VESSEL torn; stab/bullet; several breaks; elbow + shoulder ('floating'); wrist drop NEW after setting (discuss); break can't be held. BONE heals in 10–12 weeks in a brace.",
     "options": [
      {
       "t": "'No. The nerve is almost certainly only bruised. Nine out of ten recover by themselves. We'll support the arm and hand and check regularly'",
       "ok": true,
       "why": "The clinic across the border was already warming up the theatre.",
       "ref": "Humerus chapter, subtitle (palsy ~10%, most recover spontaneously), manage, scenarios (wrist drop: splint, observe)"
      },
      {
       "t": "'Yes, tonight, otherwise the hand stays lame'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The knife adds danger to a nerve that's only asleep."
      },
      {
       "t": "'The hand will stay like that'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Wrong nine times out of ten. And he's a carpenter."
      },
      {
       "t": "'The hand has nothing to do with it, sprained'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then nobody would check it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How to hold it?",
     "q": "How do you treat the bone?",
     "sec": "glance",
     "teach": "DAY 0: U-SHAPED plaster from the armpit round the elbow over the shoulder, collar and cuff, SITTING (weight of the arm pulls straight), pain tablets. DAY 7–14: change to BRACE (plastic, tightened daily). SLEEP half sitting. ACCEPT: bend 20° forward/30° sideways, 3 cm shorter. ELBOW + shoulder move EARLY. X-RAY weekly for 3 weeks. NO hanging sling under the elbow pushing up.",
     "options": [
      {
       "t": "U-shaped plaster now, after one to two weeks a brace, sleep half sitting, move elbow and fingers early",
       "ok": true,
       "why": "The weight of his own arm is the best surgeon.",
       "ref": "Humerus chapter, manage (U-slab to functional brace), subtitle (Sarmiento)"
      },
      {
       "t": "A stiff plaster from the hand to the shoulder for three months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The bone may heal, elbow and shoulder will be like wood."
      },
      {
       "t": "A bandage and off to work",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The break wobbles, the nerve is chafed."
      },
      {
       "t": "A plate for everyone, that's modern",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A choice in some. In him now, more risk than gain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "While the nerve sleeps",
     "multi": true,
     "q": "What do you do for the hand in the meantime? Select all that apply.",
     "sec": "followup",
     "teach": "SPLINT: wrist lifted 20–30°, fingers free: he can GRIP again at once. SEVERAL times a day: stretch fingers + wrist passively with the other hand. SKIN numb at the back of the thumb: heat. FIRST sign: forearm muscle below the elbow twitches, wrist lifts at 2–4 months; TAP sign moves down the arm 1 mm/DAY. NERVE measurement 3–4 weeks/3 months. NOTHING at 3–4 MONTHS: explore/transfer tendons.",
     "options": [
      {
       "t": "A wrist splint that holds the hand up, so that he can grip",
       "ok": true,
       "why": "He holds his cup again on the first evening.",
       "ref": "Humerus chapter, manage (wrist splint), scenarios"
      },
      {
       "t": "Stretch all the fingers and the wrist several times a day",
       "ok": true,
       "why": "A nerve that wakes up needs joints that aren't rusty.",
       "ref": "Hand therapy STANDARD; Humerus chapter, manage (physio)"
      },
      {
       "t": "Check every four weeks; nerve measurement if there's no sign after three months",
       "ok": true,
       "why": "Patience with a date isn't forgetting.",
       "ref": "Humerus chapter, manage (EMG if no recovery by 3–4 months)"
      },
      {
       "t": "Prednisolone and vitamin B injections so that the nerve grows faster",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Neither makes it grow faster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the plaster",
     "q": "Another patient: hand was good before the plaster. An hour after pulling and plastering he can't lift it any more. What do you do?",
     "sec": "complications",
     "teach": "NEW after setting: loosen plaster + undo the position, CHECK again, orthopaedic surgeon the SAME day: nerve may be TRAPPED in the gap (lower third, spiral!): often explored. ALSO: tight plaster: pain, cold, blue: split to the SKIN. PULSE gone: AT ONCE. ONLY because it was written down BEFORE does anyone know that it's new.",
     "options": [
      {
       "t": "Open the plaster, test again, ring the orthopaedic surgeon today: the nerve may be trapped",
       "ok": true,
       "why": "The small drawing from before is now worth gold.",
       "ref": "Humerus chapter, pearls (no nerve exam documented), invest (documented before and after reduction)"
      },
      {
       "t": "That happens, it always comes back",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "That goes for 'at once'. Not for 'after setting'."
      },
      {
       "t": "Tighten the plaster so that nothing slips",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "You could squeeze the last blood out."
      },
      {
       "t": "Note it and look in six weeks",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In six weeks it's grown into the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else breaks an arm?",
     "q": "Four other broken upper arms. In whom is the arm not the real problem?",
     "sec": "populations",
     "teach": "BROKE from almost NOTHING (turning a key, lifting a jug), pain BEFORE, > 40, cancer earlier: PATHOLOGICAL: X-ray whole bone, calcium, electrophoresis, breast, lung, kidney, thyroid, prostate. OLD + fall: neck of the humerus: sling, pendulum from week 1–2, BONE medicine. CHILD < 3 with a story that doesn't fit: protect. SEIZURE: shoulder out at the BACK.",
     "options": [
      {
       "t": "Woman, 58, turned a stiff key and it broke; pain at night there for two months",
       "ok": true,
       "why": "The bone was ill long before. Look for the tumour.",
       "ref": "Humerus chapter, populations (pathological fracture: metastasis work-up), ddx"
      },
      {
       "t": "Woman, 81, slipped on ice, broke the neck of the bone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Sling, early movement, bone medicine. The usual."
      },
      {
       "t": "Man, 30, fell from a motorcycle",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The force explains the break."
      },
      {
       "t": "Boy, 11, fell out of a tree on his shoulder",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Heals and grows straight."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tests the thumb first.</b></li><li>Before the plaster: can he lift wrist, fingers and thumb? Write it down with the time.</li><li>Closed break with an immediate wrist drop: nine out of ten recover by themselves.</li><li>A splint lifts the hand, stretching keeps it supple.</li><li>Weak only after setting, open, or no pulse: act today. Broken by almost nothing: look for a tumour.</li></ul>"
  });

  add({
   "id": "the-heart-is-fine-they-said-71f",
   "chapter": "hfpef-adult",
   "chapterTitle": "Heart failure with preserved ejection fraction (HFpEF)",
   "title": "The heart is fine, they said",
   "teaser": "'Your heart pumps with 62 percent, perfect!' the report was read out to her. She was glad and walked home. It took her forty minutes for a path that used to take ten. At night she sleeps in the armchair. Because of her back, she says.",
   "specialty": "Heart and vessels",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Whether It Fills",
   "diagnosis": "Heart failure with a normal pumping figure (HFpEF)",
   "patient": "Woman, 71 years, 78 kg, 150 cm",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "96",
    "BP": "158/84",
    "SpO2": "94%",
    "RR": "20"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "A bellows can fail in two ways: it no longer squeezes, or it no longer opens. Everybody measures the squeezing. Her bellows is made of stiff leather: it pushes out 62 percent, but of too little, and the rest waits in the lungs. Half of all heart failure looks like this. And it's missed with the friendliest sentence in medicine: 'All normal.'"
   },
   "objectives": [
    {
     "t": "Recognise heart failure in spite of a normal pumping figure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the sister illnesses that need a different treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat what makes the leather stiff",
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
   "intro": "<p><b>Breathless on walking for a year, now on dressing; ankles swollen in the evening.</b> <b>Heart ultrasound: 'pumps normally'.</b> High pressure, diabetes, overweight.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What can't she do any more, since when; sleeps on how many pillows/ARMCHAIR, wakes up short of breath, coughs at night; swelling, weight +; chest pain, FAINT; heartbeat uneven; snoring, daytime sleep; tablets: IBUPROFEN, amlodipine, cortisone, pioglitazone; salt, suja; HANDS numb (carpal tunnel), tongue (amyloid); smoke at the stove; pale",
       "a": "<b>Armchair for three months, not because of the back; snores loudly; ibuprofen for her knees; four cups of suja; no faint, hands good.</b>",
       "k": "key",
       "min": 1,
       "why": "'Because of my back' is the most common excuse of this illness.",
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
       "t": "Pulse UNEVEN?; pressure; neck veins at 45°; heart: murmur (narrow valve?), third sound; lungs: crackles below, wheeze; liver, ankles; weight, height; pale, thyroid; walk 50 m with the oxygen clip",
       "a": "<b>Pulse quite irregular; neck veins full; fine crackles below; pitting to the shins; no murmur; 94% falls to 88% after 50 m.</b>",
       "k": "key",
       "min": 1,
       "why": "The heart that's normal at rest shows its true face after fifty metres.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Atrial fibrillation, 96.</b>",
       "k": "key",
       "why": "In a stiff heart the last push of the atrium is missing. That's worth a quarter of the filling.",
       "sec": "invest"
      },
      {
       "t": "NT-proBNP",
       "tier": 2,
       "tat": 120,
       "a": "<b>1,340 (over 125 at rest, over 365 with atrial fibrillation: conspicuous).</b>",
       "k": "key",
       "why": "The heart's call for help. In very overweight people it calls more quietly.",
       "sec": "invest"
      },
      {
       "t": "Read the ultrasound AGAIN: not only the 62%",
       "tier": 2,
       "tat": 20,
       "a": "<b>Walls 13 mm; left atrium large; E/e' 16; pressure in the lung circulation 46; valves good.</b>",
       "k": "key",
       "why": "Everything was there. Only the one number was read aloud.",
       "sec": "invest"
      },
      {
       "t": "Blood count, iron, kidney, potassium, thyroid, HbA1c",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Hb 12.4; ferritin 60; eGFR 54; 4.6; normal; 8.1%.</b>",
       "k": "key",
       "why": "Lack of iron (< 100 in heart failure) makes breathless too.",
       "sec": "invest"
      },
      {
       "t": "Points: BMI over 30 (2), two pressure tablets (1), atrial fibrillation (3), lung pressure (1), over 60 (1), E/e' over 9 (1)",
       "tier": 1,
       "tat": 5,
       "a": "<b>9 of 9.</b>",
       "k": "key",
       "why": "From 6 points on it's very likely. No catheter needed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "62 percent",
     "q": "'My heart is normal, isn't it?' What do you say?",
     "sec": "glance",
     "teach": "HEART FAILURE = complaints + signs + proof, NOT a percentage. ≥ 50% = HFpEF: HALF of all. TYPICAL: OLDER woman, PRESSURE, WEIGHT, DIABETES, ATRIAL FIBRILLATION, kidney. PROOF: NT-proBNP + thick wall/large atrium/E/e'. DON'T label: 'old', 'fat', 'unfit', 'asthma'. LOOK also: anaemia, lungs, narrow VALVE.",
     "options": [
      {
       "t": "'It squeezes well, but it's become stiff and no longer fills properly. That's heart failure too, and it can be treated'",
       "ok": true,
       "why": "She pointed to the armchair. Her daughter began to understand.",
       "ref": "HFpEF chapter, glance, pearls (normal EF = no HF), overview (half of heart failure)"
      },
      {
       "t": "'Yes, it's your weight'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The weight plays a part. The water in the lungs is from the heart."
      },
      {
       "t": "'It's age'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Age doesn't sleep in an armchair."
      },
      {
       "t": "'It's asthma, here's a spray'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would race the heart, and the water would stay."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "multi": true,
     "q": "What do you begin? Select all that apply.",
     "sec": "manage",
     "teach": "ALL: DAPAGLIFLOZIN 10 mg × 1 (genital thrush, pause when vomiting/fasting; insulin less). WATER: FUROSEMIDE 20–40 mg until the ankles are thin, then as little as possible. ATRIAL FIBRILLATION: BLOOD THINNER (apixaban 5 mg × 2) + rate < 110: BISOPROLOL. PRESSURE < 130/80. SPIRONOLACTONE 25 mg: perhaps (potassium!). IRON. WEIGHT, WALK, CPAP. NO ibuprofen.",
     "options": [
      {
       "t": "Dapagliflozin 10 mg once daily",
       "ok": true,
       "why": "It helps heart, kidney and sugar with one tablet.",
       "ref": "HFpEF chapter, glance (SGLT2 inhibitor to all), bt note, pearls (no SGLT2i)"
      },
      {
       "t": "Furosemide 40 mg until the ankles are thin, then reduce",
       "ok": true,
       "why": "She can lie down again after three nights.",
       "ref": "HFpEF chapter, manage (diuretics for congestion)"
      },
      {
       "t": "Apixaban 5 mg twice daily because of the atrial fibrillation",
       "ok": true,
       "why": "Woman over 65 with pressure, diabetes and heart failure: high risk of stroke.",
       "ref": "HFpEF chapter, scenarios (HFpEF + AF: anticoagulate); dose STANDARD (ESC 2024)"
      },
      {
       "t": "Continue ibuprofen for the knees",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It holds water and salt, and with apixaban she bleeds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The impostors",
     "q": "In which of these four would you look for a quite different heart illness?",
     "sec": "scenarios",
     "teach": "AMYLOID: MAN > 65, CARPAL TUNNEL both sides years earlier, narrow spine, THICK walls but SMALL waves in the ECG, tolerates pressure tablets badly: electrophoresis/light chains + bone scan: TAFAMIDIS. FAINT on exertion + murmur: narrow AORTIC valve/thick muscle. Neck veins RISE when breathing in, TB: tight PERICARDIUM. HOT hands: thyroid, anaemia, beriberi.",
     "options": [
      {
       "t": "Man, 76, thick heart walls, tiny waves in the ECG, both carpal tunnels operated ten years ago",
       "ok": true,
       "why": "Protein between the muscle fibres: amyloid. There's a treatment that works only early.",
       "ref": "HFpEF chapter, scenarios (ATTR amyloid), pearls (missing amyloid), subtitle"
      },
      {
       "t": "Woman, 74, pressure for 20 years, atrial fibrillation, thick walls and large waves",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "That's the usual form of a stiff heart."
      },
      {
       "t": "Woman, 68, BMI 38, diabetes, sleep apnoea",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The usual form. Weight and CPAP help a lot."
      },
      {
       "t": "Man, 70, kidney weak, pressure 170",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Treat pressure and kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Losar",
     "q": "After three days of feasting: 4 kg heavier, breathless, foot like dough, 92%. Creatinine unchanged. What do you do?",
     "sec": "complications",
     "teach": "ASK what it was: SALT, tablets forgotten, ibuprofen, infection, heartbeat fast, infarction, thyroid. FUROSEMIDE i.v. 40–80 mg (≥ her daily dose), URINE > 100–150 ml/h after 6 h, else double. WEIGH daily: −1 kg/day. POTASSIUM. DAPAGLIFLOZIN stays if she eats. HOME: 'from +2 kg in 3 days: take one more tablet and CALL'.",
     "options": [
      {
       "t": "Furosemide 80 mg into the vein, measure the urine, weigh daily, and work out together what tipped it over",
       "ok": true,
       "why": "Seven butter teas and three pieces of dried meat a day. She laughed herself.",
       "ref": "HFpEF chapter, followup (weight, symptoms, renal function); acute dose STANDARD (ESC 2021)"
      },
      {
       "t": "Stop dapagliflozin and furosemide because of the kidney",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The kidney is unchanged, the water is the problem."
      },
      {
       "t": "Two litres of saline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That would be another feast."
      },
      {
       "t": "Tell her off",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Next time she won't come."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What counts",
     "q": "Half a year later: 71 kg, sleeps in bed. She asks what helps most, now that the tablets are right. What do you say?",
     "sec": "followup",
     "teach": "MOVEMENT: 30 min walking 5 × a week + strength 2 ×: improves breath MORE than most tablets. WEIGHT −5 to 10%: clearly better (semaglutide where obtainable). SALT < 5 g. SLEEP apnoea: CPAP. PRESSURE. IRON (ferritin < 100) into the vein. VACCINES: flu, pneumococci. SCALES every morning. MOOD, company. KIDNEY + potassium every 3–6 months.",
     "options": [
      {
       "t": "'Walk every day, even if slowly, go on losing weight, little salt, and weigh yourself each morning'",
       "ok": true,
       "why": "She does the ten-minute path in fourteen now. And back.",
       "ref": "HFpEF chapter, subtitle (exercise training, weight loss), manage (comorbidities)"
      },
      {
       "t": "'Rest a lot, to spare the heart'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A stiff heart gets stiffer through resting."
      },
      {
       "t": "'Drink three litres of water a day'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would end up in the ankles."
      },
      {
       "t": "'Now you can leave out the tablets'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They're why she sleeps in bed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks whether it fills.</b></li><li>A normal pumping figure doesn't rule out heart failure. Half of all patients have one.</li><li>Older, high pressure, overweight, diabetes, atrial fibrillation, breathless: NT-proBNP and read the whole ultrasound.</li><li>Dapagliflozin for all, furosemide against the water, blood thinner with atrial fibrillation.</li><li>Older man, carpal tunnel, thick walls with small waves: think of amyloid.</li></ul>"
  });

  add({
   "id": "seven-infections-no-germ-34f",
   "chapter": "genitourinary-tuberculosis",
   "chapterTitle": "Genitourinary tuberculosis",
   "title": "Seven infections, no germ",
   "teaser": "She knows the prescription by heart, she could write it out herself. Seven bladder infections in fourteen months, seven antibiotics. Each time the urine was full of pus. Each time the laboratory found: nothing. No one has laid the seven sheets side by side. You do it, on the bedspread.",
   "specialty": "Infection and kidney",
   "hue": 84,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lays Seven Sheets Side by Side",
   "diagnosis": "Tuberculosis of the kidney and bladder",
   "patient": "Woman, 34 years, 47 kg",
   "setting": "Medical outpatient, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "80",
    "BP": "124/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Pus without a germ is like smoke without a fire: one simply hasn't seen the fire. This germ doesn't grow on the usual plate. It grows so slowly that everyone has long been reading the next result. It sits up in the kidney, for years, and on its way down leaves scars behind it, which one day close the pipe."
   },
   "objectives": [
    {
     "t": "Ask what's behind pus without a germ",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Catch the germ: the right urine at the right time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the kidney during the treatment, not only from the germ",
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
   "intro": "<p><b>Burning, 15 times a day and 5 times at night, for over a year.</b> <b>Pus and blood in the urine, but never a germ in the culture.</b> Ciprofloxacin 'helps for a week'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How long; fever, sweat, weight (often NOTHING!); TB earlier, in the family; cough; blood in the urine; flank pain; childlessness, period weaker, pelvic pain; partner: hard lump at the testicle; antibiotics: which (QUINOLONES mask TB!); ketamine; stones; sex: chlamydia; radiation; smoker (tumour!); HIV",
       "a": "<b>Grandmother had TB in her house when she was 9; married for six years without a child; periods scanty; 3 kg less; no cough; seven courses, four of them ciprofloxacin.</b>",
       "k": "key",
       "min": 1,
       "why": "Childless, scanty periods: it probably also sits in the tubes. Ciprofloxacin half-treats it and hides it.",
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
       "t": "Belly, flanks (tapping); bladder; back; nodes, scars at the neck; lungs; pressure; pelvic: tubes thick?; skin; weight",
       "a": "<b>Left flank a little tender; old scar on the neck; tubes thickened on the left; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "The old scar on the neck: a lymph node from childhood. The germ has been living here for 25 years.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lay all the urine results next to each other",
       "tier": 1,
       "tat": 10,
       "a": "<b>Seven times: white cells ++, blood +, acid; seven times 'no growth'.</b>",
       "k": "key",
       "why": "One result is a riddle. Seven are a diagnosis.",
       "sec": "invest"
      },
      {
       "t": "Three urines, each the FIRST of the morning: GeneXpert and TB culture",
       "tier": 2,
       "tat": 4320,
       "a": "<b>GeneXpert: TB found, rifampicin works; culture grows after four weeks.</b>",
       "k": "key",
       "why": "The first morning urine has gathered all night. Three days, because the germ comes in spurts.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, then CT with a contrast late picture",
       "tier": 2,
       "tat": 120,
       "a": "<b>Left: calyces eaten away, pipe narrow at the bottom, kidney congested; bladder small (150 ml).</b>",
       "k": "key",
       "why": "The congestion is the danger. The bladder has shrunk: hence 20 times a day.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, HIV, chest X-ray, liver, pregnancy test",
       "tier": 1,
       "tat": 1440,
       "a": "<b>1.0; negative; small old scar at the top right; normal; negative.</b>",
       "k": "key",
       "why": "Healthy lungs don't rule out TB of the kidney: in most the X-ray is almost normal.",
       "sec": "invest"
      },
      {
       "t": "Sample of the womb lining (GeneXpert, microscope)",
       "tier": 2,
       "tat": 10080,
       "a": "<b>TB nodules.</b>",
       "k": "key",
       "why": "It explains the six childless years.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "An eighth antibiotic?",
     "q": "Pus in the urine, no growth, for the eighth time. What do you do?",
     "sec": "presentation",
     "teach": "PUS without GERM: 1. antibiotic already taken; 2. CHLAMYDIA/gonorrhoea; 3. TB; 4. STONE; 5. TUMOUR (blood!, > 40, smoker); 6. bladder pain, KETAMINE; 7. kidney inflammation (NSAID). TB: ACID urine, BLOOD, months, antibiotic helps briefly. ALWAYS ≥ 2 'infections' without a germ: STOP, search. NO 'trial' of quinolone.",
     "options": [
      {
       "t": "Give no eighth antibiotic, and look for tuberculosis: three morning urines for GeneXpert and culture",
       "ok": true,
       "why": "The most important prescription is the one that isn't written.",
       "ref": "GU TB chapter, glance (sterile pyuria), bt note (persistent 'UTI' with sterile urine)"
      },
      {
       "t": "Ciprofloxacin, this time for four weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It half-kills the germ and makes it resistant."
      },
      {
       "t": "A preventive tablet every evening for a year",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Prevention against a germ she hasn't got."
      },
      {
       "t": "It's an irritable bladder, relax",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "An irritable bladder makes no pus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which urine?",
     "q": "The houseman sends a urine from 14:00 in a normal pot for 'culture'. What do you change?",
     "sec": "invest",
     "teach": "FIRST urine in the MORNING, WHOLE portion (≥ 50 ml), on THREE days, to the TB laboratory AT ONCE (cool). GENEXPERT: finds ~9 of 10; negative doesn't rule out. CULTURE 2–8 WEEKS + resistance. STRIP/normal plate can't show TB. NO quinolone, no rifampicin beforehand. ALSO: from the sinus, womb lining, epididymis.",
     "options": [
      {
       "t": "The first urine of the morning, on three days, to the TB laboratory: GeneXpert and long culture",
       "ok": true,
       "why": "With the wrong pot you'd have an eighth sheet with 'nothing'.",
       "ref": "GU TB chapter, invest (three early-morning samples), glance (Xpert ~89%)"
      },
      {
       "t": "It'll do, urine is urine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In the afternoon it's thinned, and on the normal plate TB never grows."
      },
      {
       "t": "The skin test is enough",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It doesn't say whether the kidney is ill."
      },
      {
       "t": "Urine isn't suitable for TB, only sputum",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She has no cough. The germ is in the urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "TB of the kidney, bladder and womb. 47 kg. What does she get?",
     "sec": "manage",
     "teach": "REPORT, TB programme. 2 MONTHS HRZE + 4 MONTHS HR: 35–54 kg: 3 COMBINATION tablets (75/150/400/275) daily on an empty stomach. PYRIDOXINE 10–25 mg. EYES (ethambutol). LIVER. PILL loses effect through rifampicin: another method. KIDNEY weak: ethambutol/pyrazinamide 3 × a week. HOUSEHOLD checked. CONGESTION: see next!",
     "options": [
      {
       "t": "Three combination tablets a day for two months, then isoniazid and rifampicin for four, with vitamin B6 and observed intake",
       "ok": true,
       "why": "Six months for a germ that's lived there for 25 years.",
       "ref": "GU TB chapter, manage (standard 6-month ATT with pyridoxine), bt note; weight band STANDARD (WHO, Bhutan NTP)"
      },
      {
       "t": "Only isoniazid for nine months",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Alone it breeds resistance."
      },
      {
       "t": "Take out the kidney at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It's still working. First medicines and a splint for the pipe."
      },
      {
       "t": "Two months, then she'll be well again",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She'd feel well, but she wouldn't be healed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Healing can harm",
     "q": "After six weeks of treatment she feels better. The ultrasound: the left kidney is MORE congested than before. What do you do?",
     "sec": "complications",
     "teach": "SCARS shrink while HEALING: pipe closes, SILENTLY: kidney lost although the germ dies. ULTRASOUND after 1, 2–3 MONTHS and at the end, WITHOUT complaints too. CONGESTED: STENT (from below) or tube through the back WITHIN DAYS; GO ON with tablets; prednisolone sometimes. FEVER + congestion: SAME day. LATER: re-plant the pipe, enlarge the bladder with gut.",
     "options": [
      {
       "t": "A splint in the ureter within days, go on with the TB tablets, repeat the ultrasound",
       "ok": true,
       "why": "The germ dies and the scar strangles. One has to beat both.",
       "ref": "GU TB chapter, scenarios (hydronephrosis at 2 months of ATT: stent), manage (strictures may worsen with healing)"
      },
      {
       "t": "She's better, so all's well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The kidney dies without pain."
      },
      {
       "t": "Stop the tablets, they're harming the kidney",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's the scar that harms, not the tablets."
      },
      {
       "t": "Add a fifth antibiotic",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No antibiotic opens a pipe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "Six months done, urine free of germs. What do you talk about with her and her husband? Select all that apply.",
     "sec": "followup",
     "teach": "CHILD: tubes often shut: X-ray/keyhole; IVF possible AFTER healing if the lining's good; pregnancy in the TUBE more common: ultrasound EARLY (week 6). KIDNEY ultrasound + creatinine at 3, 6, 12 months. BLADDER small: training, surgery. HUSBAND: urine/lump at the testicle? check. BACK: again pus without a germ: come. HER name off the 'infection' list.",
     "options": [
      {
       "t": "An honest talk about the wish for a child: tubes may be scarred, but there are ways",
       "ok": true,
       "why": "For six years she's thought it was her fault.",
       "ref": "GU TB chapter, manage (infertility counselling, IVF), subtitle (infertility is often permanent)"
      },
      {
       "t": "Examine the husband: urine, and a lump at the testicle?",
       "ok": true,
       "why": "TB of the genitals can also lie in him, and he has lived with her for years.",
       "ref": "GU TB chapter, presentation (scrotal mass); contact care STANDARD (Bhutan NTP)"
      },
      {
       "t": "Ultrasound of the kidneys and creatinine again after three, six and twelve months",
       "ok": true,
       "why": "Scars go on working for a year.",
       "ref": "GU TB chapter, followup (imaging for strictures)"
      },
      {
       "t": "As a precaution one TB tablet a day for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Healed is healed. Nobody needs it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lays seven sheets side by side.</b></li><li>Pus in the urine twice without a germ: no further antibiotic, but look for TB.</li><li>The first morning urine on three days, GeneXpert and TB culture.</li><li>A clear chest X-ray doesn't rule it out. Childless, scanty periods: think of the tubes.</li><li>Scars can close the pipe during healing: ultrasound even when she feels well.</li></ul>"
  });

  add({
   "id": "strong-as-a-yak-31m",
   "chapter": "male-infertility",
   "chapterTitle": "Male infertility",
   "title": "Strong as a yak",
   "teaser": "Three years without a child. She's had: seven blood tests, two operations, one pilgrimage and many comments from the aunts. He's had: no question at all. He sits beside her, arms like tree trunks, and says kindly, 'With me everything's fine, Doctor. You can see that.'",
   "specialty": "Men's health",
   "hue": 212,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks the Man, Too",
   "diagnosis": "No sperm because of testosterone injections from the gym",
   "patient": "Man, 31 years, 92 kg, 174 cm",
   "setting": "Fertility clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "144/90",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The brain sends the testicles orders: 'Make sperm!' If plenty of testosterone comes from outside, the brain thinks the testicles are working like mad, and falls silent. The muscles grow, the factory closes. So the most masculine-looking man in the clinic can be the one without a single sperm. The good news: the factory can usually be reopened."
   },
   "objectives": [
    {
     "t": "Examine both partners at the same time",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask about injections without judging",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what reopens the factory, and what would lock it for good",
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
   "intro": "<p><b>No pregnancy after three years; the wife (29) has been examined twice, everything normal.</b> <b>He's never been examined.</b> Feels very well.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Both together, then each ALONE; how long, how often, when; children from before; TESTICLES: high as a child, operated, MUMPS, twisted, injury; infections; chemo; erection, desire, ejaculation; FEVER in the last 3 months, sauna, hot laptop; tobacco, ara, cannabis; MEDICINES + GYM: 'Many who train take injections or tablets. You too?'; smell sense; cough + sinus (cystic fibrosis)",
       "a": "<b>'Only testosterone, one injection a week, for four years. From a friend. Is that bad?' Never mumps; descended normally; desire was very strong, now up and down.</b>",
       "k": "key",
       "min": 1,
       "why": "Asked without blame, answered in one sentence. Three years of searching, one question.",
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
       "t": "Body: beard, hair, BREASTS, muscles, acne; TESTICLES: size (oval beads: normal ≥ 15 ml), hard lump (tumour!); cord: feel the SPERM DUCT on both sides; varicocele standing + pressing; penis; pressure; smell",
       "a": "<b>Very muscular; acne on the back; small breast lumps; both testicles 7 ml, soft; ducts felt; no varicocele, no lump.</b>",
       "k": "key",
       "min": 1,
       "why": "Big muscles, small testicles: the picture tells everything.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Semen, after 2–7 days' pause, two samples",
       "tier": 1,
       "tat": 2880,
       "a": "<b>No sperm at all, twice; volume 3 ml.</b>",
       "k": "key",
       "why": "Normal volume: the pipes are open, the factory is standing still. (Normal: from 16 million per ml.)",
       "sec": "invest"
      },
      {
       "t": "FSH, LH, testosterone, prolactin, in the morning",
       "tier": 2,
       "tat": 1440,
       "a": "<b>FSH under 0.1; LH under 0.1; testosterone 1,450; prolactin normal.</b>",
       "k": "key",
       "why": "Orders at zero, testosterone sky-high: it's coming from outside. FSH HIGH would mean: the factory itself is broken.",
       "sec": "invest"
      },
      {
       "t": "Blood count, fats, liver, pressure",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Haematocrit 55%; HDL 22; ALT 64; 144/90.</b>",
       "k": "key",
       "why": "Thick blood: danger of clots and stroke. The injections don't only cost children.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the testicles",
       "tier": 1,
       "tat": 20,
       "a": "<b>Small, even, no tumour.</b>",
       "k": "key",
       "why": "Childless men have testicular cancer more often. Feel or look once.",
       "sec": "invest"
      },
      {
       "t": "Chromosomes, Y test",
       "tier": 2,
       "tat": 40320,
       "a": "<b>Not needed here.</b>",
       "k": "key",
       "why": "They're needed if there's no sperm and FSH is HIGH.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whose turn is it?",
     "q": "The gynaecologist wants to do a third keyhole operation on the wife. What do you suggest?",
     "sec": "overview",
     "teach": "MAN involved in HALF of all couples. AFTER 12 months (woman ≥ 35: 6): BOTH at the same time: he: talk, examine, SEMEN × 2: cheap, painless, 1 day. FIRST that, then a knife for her. ALWAYS both in the room: 'We're looking for the reason, not for a guilty person.' NORMAL erection/muscles say NOTHING about sperm.",
     "options": [
      {
       "t": "Cancel it: first examine the man, two semen samples",
       "ok": true,
       "why": "A cup for a few ngultrum before a third anaesthetic.",
       "ref": "Male infertility chapter, glance (~50%), pearls (investigating woman only)"
      },
      {
       "t": "Good idea, perhaps something was overlooked",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In her, twice nothing. In him, never looked."
      },
      {
       "t": "IVF straight away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "IVF needs at least a few living sperm."
      },
      {
       "t": "Wait another year",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Three years have already gone by unused."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why zero?",
     "q": "Sperm zero, FSH and LH zero, testosterone 1,450. How do you explain it to him?",
     "sec": "patho",
     "teach": "INJECTION → brain sees plenty → FSH/LH OFF → testicles sleep, shrink. TESTOSTERONE = works like a male PILL. SAME: gel, 'boosters' from the internet, nandrolone. FSH HIGH + small: factory destroyed (Klinefelter, mumps, chemo). FSH normal + testicles normal + volume small: PIPE shut/missing (cystic fibrosis gene). HEADACHE, no smell: brain.",
     "options": [
      {
       "t": "'The injections tell your brain that there's enough. So it doesn't send any more orders, and the factory stands still. It usually starts up again'",
       "ok": true,
       "why": "He looked at his arms. Then at his wife.",
       "ref": "Male infertility chapter, subtitle (exogenous testosterone suppresses spermatogenesis), scenarios (azoospermia on testosterone)"
      },
      {
       "t": "'You're infertile, think about adopting'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Wrong for most: it comes back."
      },
      {
       "t": "'You have too little testosterone'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's got three times too much."
      },
      {
       "t": "'It's stress'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Stress doesn't make a hormone of zero."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How out of it?",
     "q": "'Good, I'll stop today. How long does it take?' What do you say and do?",
     "sec": "manage",
     "teach": "STOP everything. EXPECT: 2–4 months TIRED, low mood, no desire, weaker: SAY SO BEFOREHAND, mood check, wife knows. SPERM back: half in ~6, most in 12, almost all by 24 MONTHS. FASTER: HCG 1,500–3,000 units 3 × a week ± FSH, or CLOMIPHENE 25 mg: specialist. SEMEN every 3 months. NEVER testosterone 'against the tiredness'.",
     "options": [
      {
       "t": "'Usually six to twelve months, sometimes two years. The first months will be hard. We'll see each other every four weeks and can help with hormones that wake the factory'",
       "ok": true,
       "why": "Whoever knows the valley doesn't turn back in it.",
       "ref": "Male infertility chapter, scenarios (stop; recovery months), manage (hCG ± FSH), drugs (clomiphene)"
      },
      {
       "t": "'By next week it'll be normal'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A sperm alone needs about 74 days to mature."
      },
      {
       "t": "'Then a testosterone gel, it's milder'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same order: 'Close the factory'."
      },
      {
       "t": "'Halve the injections'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Half is still far too much for the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three other men",
     "multi": true,
     "q": "Other childless men. Which decisions are right? Select all that apply.",
     "sec": "scenarios",
     "teach": "VARICOCELE felt + poor semen + woman with good reserve: operate: 3–6 months. TALL, small HARD testicles, breasts, FSH high: chromosomes: KLINEFELTER: sperm can sometimes be found in the testicle. DUCT not felt, volume < 1.5 ml: CFTR gene, wife too! CHEMO coming: FREEZE sperm BEFORE. LUMP: ultrasound today. ARA, tobacco, heat, weight: 3 months.",
     "options": [
      {
       "t": "Man, 27, chemotherapy for Hodgkin's begins on Monday: freeze sperm before that",
       "ok": true,
       "why": "One day that can't be made up for.",
       "ref": "Male infertility chapter, populations (sperm banking before treatment)"
      },
      {
       "t": "Man, 34, varicocele you can feel, few sperm, wife 30 and healthy: operation",
       "ok": true,
       "why": "Better semen after a few months in about two out of three.",
       "ref": "Male infertility chapter, scenarios (grade 3 varicocele: repair), manage"
      },
      {
       "t": "Man, 29, sperm ducts can't be felt, little semen: gene test for cystic fibrosis, his wife's too",
       "ok": true,
       "why": "Sperm are there, only the road is missing. And the child could inherit it.",
       "ref": "Male infertility chapter, subtitle (congenital absence of the vas, CFTR)"
      },
      {
       "t": "Man, 36, tired, wants children, testosterone low: testosterone injections",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "So the last sperm disappears too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fourteen months later",
     "q": "18 million per ml. She's six weeks pregnant. A friend at the gym laughs about his thinner arms. What else do you talk about with him?",
     "sec": "followup",
     "teach": "RELAPSE: 1 in 3 starts again: IMAGE of himself (muscle addiction): talk, coach, wife. HEART: pressure, fats, haematocrit after 3 months: normal? LIVER. NEEDLES shared: HEPATITIS B, C, HIV. TESTOSTERONE stays low at 12 months: hormone clinic. TELL others: poster in the gym. EARLY ultrasound for her. HIS story helps other couples.",
     "options": [
      {
       "t": "Hepatitis B, C and HIV because of the needles, check pressure and blood thickness, and ask how he's getting on with his mirror image",
       "ok": true,
       "why": "The needle leaves more traces than muscles.",
       "ref": "Male infertility chapter, bt note (gym users); needle risk and dependence STANDARD"
      },
      {
       "t": "Nothing, the aim has been reached",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The aim is now a healthy father."
      },
      {
       "t": "'After the birth you can start again'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Perhaps they'd like a second one. And his heart would like to live."
      },
      {
       "t": "Take away his training",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Training is good. Only the needle wasn't."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks the man, too.</b></li><li>In half of all childless couples the man is involved. Two semen samples before any operation on the woman.</li><li>Testosterone from outside closes the sperm factory. FSH and LH are then near zero.</li><li>Stop it: usually sperm come back in six to twelve months. Never testosterone when there's a wish for a child.</li><li>Freeze sperm before chemotherapy.</li></ul>"
  });
})();
