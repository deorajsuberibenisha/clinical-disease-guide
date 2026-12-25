/* Clinical Quest cases, set 542 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "pink-water-on-day-seven-63m",
   "chapter": "wound-dehiscence",
   "chapterTitle": "Abdominal wound dehiscence and burst abdomen",
   "title": "Pink water on day seven",
   "teaser": "The skin looks beautiful. Only the dressing is wet, pink as weak tea, and has been changed for the third time since morning. 'It's draining nicely,' says the ward. Then he coughs. Whoever knows this water has about a day's head start.",
   "specialty": "Surgery",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pink Water",
   "diagnosis": "Burst abdomen (wound dehiscence) after an emergency operation",
   "patient": "Man, 63 years, 50 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "104",
    "BP": "112/68",
    "SpO2": "92%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under intact skin the deep layer has torn. The next cough may bring the bowel onto the bed sheet. One in six dies of it, mostly of what lies behind it."
   },
   "objectives": [
    {
     "t": "Recognise the warning before it bursts",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the right thing in the first five minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the reason, so it doesn't burst again",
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
   "intro": "<p><b>Seventh day after an operation for a burst stomach ulcer.</b> <b>Coughs a lot (COPD, smoker), hardly eats.</b> The wound <b>drips pinkish since last night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when wet, colour, how much; 'something gave way?'; cough, vomiting, wind, stool; pain; fever; eats; steroid, diabetes, smoking, alcohol; which operation, how closed, how contaminated; blood thinner",
       "a": "<b>Felt 'a tear' while coughing yesterday evening; no wind since yesterday; prednisolone 10 mg for his lungs; lost 9 kg before.</b>",
       "k": "key",
       "min": 1,
       "why": "'Something gave way' is meant literally here.",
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
       "t": "Look at the dressing; clean gloves: is the deep layer (fascia) closed? gap, bowel visible?; skin red; belly: hard?; lungs; mouth, muscles; let him cough only with a hand on it",
       "a": "<b>Skin closed, a gap of 6 cm can be felt underneath, soft bowel just behind; belly tender on the left.</b>",
       "k": "key",
       "min": 1,
       "why": "The finger decides. The skin lies.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, albumin, sugar, potassium, lactate",
       "tier": 1,
       "tat": 10,
       "a": "<b>White 16; 188; 2.2; 168; 3.2; 1.9.</b>",
       "k": "key",
       "why": "CRP should have been falling by day seven: something's burning inside.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast, if he's stable and nothing is hanging out",
       "tier": 1,
       "tat": 30,
       "a": "<b>Gap in the wall; pus under the diaphragm, 5 cm.</b>",
       "k": "key",
       "why": "The hidden cause. Without it the next stitches burst too.",
       "sec": "invest"
      },
      {
       "t": "Cross-match, ECG, chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Ready; right lower lung hazy.</b>",
       "k": "key",
       "why": "He's going to theatre today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pink water",
     "q": "Beautiful skin, much pink watery fluid, day seven. What does it mean?",
     "sec": "pearls",
     "teach": "Serosanguinous discharge day 5–8(–10) = FASCIA torn until disproved. Not a seroma. Glove, finger, surgeon today. Risk: emergency, cough, infection, hunger, steroid, > 60, diabetes, fat, bad stitches.",
     "options": [
      {
       "t": "The deep layer has probably torn. Take off the dressing, check with a clean finger, and call the surgeon now",
       "ok": true,
       "why": "This water comes from inside the belly.",
       "ref": "Wound dehiscence chapter, glance, presentation, ddx and pearls; risk factors STANDARD"
      },
      {
       "t": "Good healing, it's draining",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A closed belly doesn't drip."
      },
      {
       "t": "A thicker dressing",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It hides what's just opening."
      },
      {
       "t": "Open the skin and let him go home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The skin is all that's holding the bowel back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It bursts",
     "q": "He coughs, and loops of bowel are lying on the sheet. What do you do in the first five minutes?",
     "sec": "manage",
     "teach": "Lie flat, knees bent; stay, calm, shout. LARGE sterile cloths soaked in WARM saline over it, film/cling film on top, keep warm. Don't push in, don't let dry. O₂, 2 veins, fluid, nil by mouth, stomach tube, morphine 2–3 mg steps, piperacillin-tazobactam 4.5 g. THEATRE.",
     "options": [
      {
       "t": "Knees up, cover the bowel with sterile cloths soaked in warm saline, drip, pain relief, antibiotic, and straight to theatre",
       "ok": true,
       "why": "And someone holds his hand, for he's seeing it.",
       "ref": "Wound dehiscence chapter, glance, manage, drugs, scenarios; first-aid details STANDARD"
      },
      {
       "t": "Push the bowel back in and put on a tight bandage",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be kinked, torn and dirty inside."
      },
      {
       "t": "Dry gauze over it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It sticks, dries it out and tears it."
      },
      {
       "t": "Pour iodine over it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Iodine solution burns the bare bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The reason",
     "q": "Before the surgeon closes it again: what must he look for?",
     "sec": "pearls",
     "teach": "LEAK/ABSCESS/dead tissue: wash out, drain, culture. Then: healthy fascia, small bites (5 mm × 5 mm, thread ≥ 4 × wound), slowly absorbable. Can't be closed without tension: OPEN abdomen with vacuum, mesh later. Not by force: compartment syndrome.",
     "options": [
      {
       "t": "The pus under the diaphragm and a leak in the ulcer stitches. Otherwise the wound bursts for a second time",
       "ok": true,
       "why": "The belly didn't burst because of the thread.",
       "ref": "Wound dehiscence chapter, glance, manage, scenarios and pearls; suture detail STANDARD"
      },
      {
       "t": "Nothing, simply sew faster",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Beneath it the pus goes on burning."
      },
      {
       "t": "A thicker thread",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Thread holds only as well as what it's sewn into."
      },
      {
       "t": "Close with great tension, so it stays shut",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The pressure would throttle kidneys and lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not every gap",
     "q": "Woman, 38, day nine after a planned operation. Skin healed, well, eats. Under the skin a gap of 2 cm, no bowel in front, dry. Theatre too?",
     "sec": "scenarios",
     "teach": "SMALL covered gap, skin intact, well: binder, no lifting, cough treated, look daily, later hernia repair (≥ 6–12 months). OPERATE: bowel out, bowel stuck, sepsis, growing. Only skin apart + fascia holds: rinse, moist/vacuum, heals.",
     "options": [
      {
       "t": "Not today: a belly binder, no lifting, look every day. A hernia will probably form later and be repaired calmly",
       "ok": true,
       "why": "Whoever is well may take her time.",
       "ref": "Wound dehiscence chapter, ddx, scenarios; hernia timing STANDARD"
      },
      {
       "t": "Yes, at once, every gap",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The second operation in ten days is the more dangerous one."
      },
      {
       "t": "Home, no advice",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She'd lift her child tomorrow."
      },
      {
       "t": "Sit-ups, to strengthen it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The gap would tear further with each one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that it holds",
     "multi": true,
     "q": "What belongs to his next two weeks? Select all.",
     "sec": "populations",
     "teach": "FOOD: protein 1.5 g/kg = 75 g/day, tube if < 60% eaten; refeeding check (thiamine, phosphate). COUGH: salbutamol, physio, pillow pressed on the belly, no smoke. Steroid: lowest dose, stress cover hydrocortisone 100 mg i.v. at the operation, then 50 mg every 6 h until he eats, then back to his usual dose. Enoxaparin 40 mg. Sugar 140–180. Laxative. Binder. HELICOBACTER!",
     "options": [
      {
       "t": "Feed him: about 75 g of protein a day, by tube if necessary",
       "ok": true,
       "why": "Nobody can knit without wool.",
       "ref": "Wound dehiscence chapter, glance (nutrition), populations; amounts STANDARD"
      },
      {
       "t": "Treat his cough, and press a pillow on the belly while coughing",
       "ok": true,
       "why": "Each cough pulls at every stitch.",
       "ref": "Wound dehiscence chapter, glance; cough support STANDARD"
      },
      {
       "t": "Enoxaparin 40 mg daily, and get him out of bed with help",
       "ok": true,
       "why": "The next danger already lies in his calves.",
       "ref": "Wound dehiscence chapter, drugs; dose STANDARD"
      },
      {
       "t": "Strict bed rest for four weeks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It makes clots, pneumonia and thin legs."
      },
      {
       "t": "Stop prednisolone from one day to the next",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His own cortisol is still asleep."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Much pink watery fluid on day 5–8: the deep layer has torn. Check with your finger, surgeon today.</b></li><li>Bowel outside: warm wet sterile cloths, don't push in, theatre.</li><li>Look for pus and a leak, or it'll burst again.</li><li>Protein, treat the cough, no smoking.</li></ul>"
  });

  add({
   "id": "the-line-came-out-sitting-50m",
   "chapter": "central-venous-catheter",
   "chapterTitle": "Central venous catheter: indications, insertion and care",
   "title": "It hissed for a second",
   "teaser": "The line in his neck was no longer needed. He was sitting in the armchair, breakfast before him. Someone pulled it out. It hissed for a second. Then he said: 'I feel so strange.' Now he's grey, and the monitor's screaming.",
   "specialty": "Intensive care",
   "hue": 218,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Sitting Up",
   "diagnosis": "Air embolism after removal of a central line",
   "patient": "Man, 50 years, 66 kg",
   "setting": "National referral hospital ward",
   "vitals": {
    "BP": "74/40",
    "Pulse": "134",
    "SpO2": "78%",
    "RR": "34"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A few seconds of suction are enough: air foams in the right heart and stops the pump. You have about a minute in which the right move costs nothing."
   },
   "objectives": [
    {
     "t": "Recognise it in the moment",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Close, tilt, oxygen: in this order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the other three accidents of this line",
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
   "intro": "<p><b>Getting better after pneumonia. The neck line was pulled while he sat upright.</b> <b>Suddenly breathless, chest pain, confused.</b> A <b>small open hole on the neck</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Just now: what happened? sitting?, was he breathing in, coughing; how long open; which line, how thick; before: clot in arm/leg; hole in the heart known; stroke sign: arm, speech; other causes: attack, clot, tension pneumothorax, anaphylaxis (what was injected?)",
       "a": "<b>12-French dialysis line, sitting, laughing at a joke; hole open for some seconds; nothing injected.</b>",
       "k": "key",
       "min": 1,
       "why": "Thick line + sitting + breathing in = suction.",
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
       "t": "Hole on the neck: closed?; breath sounds both sides, windpipe; neck veins; heart: 'mill-wheel' noise; arms, face, speech; skin",
       "a": "<b>Breath sounds equal; neck veins full; splashing sound over the heart; left arm weaker.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak arm: air has also reached the brain, perhaps through a hole in the heart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the heart, now, at the bedside",
       "tier": 1,
       "tat": 2,
       "a": "<b>Snowstorm in the right heart, right chamber wide.</b>",
       "k": "key",
       "why": "Proof within ten seconds, if somebody's standing beside it. Never wait for it.",
       "sec": "invest"
      },
      {
       "t": "ECG, blood gas",
       "tier": 1,
       "tat": 5,
       "a": "<b>Racing, right strain; PaO₂ 48.</b>",
       "k": "key",
       "why": "Alongside, not before treatment.",
       "sec": "invest"
      },
      {
       "t": "Later: CT of the head, chest X-ray",
       "tier": 2,
       "tat": 20,
       "a": "<b>After stabilising.</b>",
       "k": "key",
       "why": "Finds air in the brain and other causes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first minute",
     "q": "Grey, 74/40, open hole on the neck. What do you do first?",
     "sec": "manage",
     "teach": "1 CLOSE the hole: finger/airtight dressing. 2 LEFT side + HEAD DOWN (Durant): air stays away from the outlet. 3 OXYGEN 100% (15 L): washes nitrogen out. 4 Shout. 5 Fluid, noradrenaline/adrenaline. Cardiac arrest: on the back, CPR (breaks the foam).",
     "options": [
      {
       "t": "Finger on the hole, onto his left side with the head down, 100% oxygen, and shout for help",
       "ok": true,
       "why": "Four movements, one breath.",
       "ref": "Central line chapter, manage (air embolism prevention); emergency treatment STANDARD"
      },
      {
       "t": "Sit him up so he can breathe better",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Each breath would suck in more."
      },
      {
       "t": "CT of the chest first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He'd die in the lift on the way there."
      },
      {
       "t": "Thrombolysis because of a clot in the lung",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's air, and it would make him bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "q": "Oxygen's running, he's lying on the left, pressure 82/50. What next?",
     "sec": "manage",
     "teach": "Another central line there with its tip at the atrium? ASPIRATE air. Noradrenaline 0.05–0.5 µg/kg/min; fluid 500 mL. No laughing gas. Brain signs: hyperbaric chamber if reachable (within hours; flying low!). ICU. CT. Intubate careful.",
     "options": [
      {
       "t": "Noradrenaline and fluid, suck out air if another line lies in the heart, ICU, and with the weak arm ask about a pressure chamber",
       "ok": true,
       "why": "The foam breaks up within the hour, if he lives through it.",
       "ref": "Central line chapter, drugs (noradrenaline); haemodynamic and hyperbaric care STANDARD"
      },
      {
       "t": "Furosemide because of the full neck veins",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They're full because the pump is blocked."
      },
      {
       "t": "Laughing gas against the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It makes each bubble larger."
      },
      {
       "t": "Wait, air dissolves by itself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It does. Whether he lives to see it is the question."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How it's done",
     "q": "You show the ward how to remove a central line. How?",
     "sec": "manage",
     "teach": "LYING, head slightly down. 'Breathe in, out, and hold/press' – pull at the END of breathing out – PRESS 5–10 min – AIRTIGHT dressing (paraffin gauze + film) 24 h – stay lying 30 min. Check: tip whole? Never for sitting/coughing. Same with each open hub: clamps!",
     "options": [
      {
       "t": "Lying flat with the head down, he breathes out and presses, then pull, press for minutes, airtight dressing, and lie for half an hour",
       "ok": true,
       "why": "It costs four minutes longer than yesterday.",
       "ref": "Central line chapter, manage (removal); times STANDARD"
      },
      {
       "t": "Sitting, with a deep breath in",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's exactly how the accident happened."
      },
      {
       "t": "Quickly pull it out, gauze on top",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Gauze lets air through into the vein."
      },
      {
       "t": "Cut it off and leave the rest",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It'd swim into the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three other accidents",
     "q": "Three colleagues call you while putting in lines. Which one gets the advice 'Don't pull it out!'?",
     "sec": "scenarios",
     "teach": "A dilator in the ARTERY: LEAVE, vessel surgeon (pulling: bleeds, stroke). B breathless after subclavian: PNEUMOTHORAX: ultrasound/X-ray, drain; pressure falls: needle at once. C wire gone: X-ray today, radiology fishes it. Prevention: ultrasound, check the wire in the VEIN before dilating, never let go of the wire, count it.",
     "options": [
      {
       "t": "'Bright red blood is spurting out of the large dilator': leave it in, press lightly around it, call the vascular surgeon",
       "ok": true,
       "why": "While it's in, it's a cork.",
       "ref": "Central line chapter, scenarios and pearls (arterial injury)"
      },
      {
       "t": "'She's breathless since the needle under the collarbone'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her lung has a hole: ultrasound and drain."
      },
      {
       "t": "'I can't find the wire any more'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "X-ray today, and it's fished out."
      },
      {
       "t": "'I only hit the artery with the thin needle'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Pull it out, and press for ten minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The line nobody needs",
     "multi": true,
     "q": "What do you change on the ward? Select all.",
     "sec": "pearls",
     "teach": "Daily: 'Still needed?' (peripheral instead?). Insertion checklist: hands, full barrier, chlorhexidine-alcohol 2%, dry!, ULTRASOUND; tip confirmed before use. Hub scrubbed 15 s; clamps closed. Fever: 2 cultures (line + arm). Tell him openly, report without blame, training.",
     "options": [
      {
       "t": "Ask daily whether the line's still needed. His was superfluous for three days",
       "ok": true,
       "why": "A line that isn't there can't do harm.",
       "ref": "Central line chapter, glance, manage and pearls"
      },
      {
       "t": "A checklist for putting in and taking out, hanging on the trolley",
       "ok": true,
       "why": "Nobody reads up when it's urgent.",
       "ref": "Central line chapter, manage (asepsis, technique); checklist STANDARD"
      },
      {
       "t": "Tell him and his wife honestly what happened, and train the ward without blaming anyone",
       "ok": true,
       "why": "The nurse who pulled it will teach it best.",
       "ref": "Central line chapter, manage; open disclosure STANDARD"
      },
      {
       "t": "Leave every line in until discharge, just in case",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Each day brings germs and clots."
      },
      {
       "t": "Only doctors may touch lines",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It wasn't the profession but the missing step."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Suddenly grey after removing or opening a central line: air. Close, left side, head down, 100% oxygen.</b></li><li>Remove only lying down, while breathing out, airtight dressing.</li><li>Large dilator in the artery: leave it, call the surgeon.</li><li>Ask every day: is it still needed?</li></ul>"
  });

  add({
   "id": "a-new-colour-for-losar-47f",
   "chapter": "contact-dermatitis",
   "chapterTitle": "Contact dermatitis (irritant and allergic) including hand eczema",
   "title": "A new colour for Losar",
   "teaser": "On Sunday she coloured her hair black for the new year. On Tuesday her eyes were swollen shut and her forehead was weeping. The health unit gave antibiotics for erysipelas. She's hot in the face, but not ill. And why does it stop exactly where the hair ends?",
   "specialty": "Skin",
   "hue": 14,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Follow the Edge",
   "diagnosis": "Allergic contact dermatitis from hair dye (PPD)",
   "patient": "Woman, 47 years, 60 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "80",
    "BP": "126/78",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She'll dye her hair again, for she's gone grey. The next time comes faster and worse. And in many a sun cream and dental syringe a relative of the dye is waiting."
   },
   "objectives": [
    {
     "t": "Read shape and time of a rash",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell it from erysipelas and from true swelling of the airways",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect her for life, and still leave her beautiful",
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
   "intro": "<p><b>Itching, weeping, both eyelids swollen shut, ears and hair line red</b> since the second day after dyeing. <b>No fever, breathes and swallows well.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What NEW on hair, skin, eyes in the last 1–3 days; earlier: slight itch after dyeing? 'black henna' tattoo?; ITCH or pain; how long after; breath, tongue, voice; fever; work: wet hands, gloves, cement; creams used now; jewellery, watch; atopic; local anaesthetic, sulfa",
       "a": "<b>Itches terribly; last year already 'a bit itchy'; tattoo with black henna in India; no trouble breathing.</b>",
       "k": "key",
       "min": 1,
       "why": "24–72 hours later, and itching: a delayed allergy.",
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
       "t": "Edge: sharp, shape of the contact?; blisters, weeping; both sides?; warm, painful?; tongue, throat, voice; lungs; eyes: cornea, vision; hands; nodes",
       "a": "<b>Both sides, runs along the hair line and behind the ears; little blisters; tongue and voice normal; sees normally when one opens the lids.</b>",
       "k": "key",
       "min": 1,
       "why": "Erysipelas is one-sided, sharp, hot, with fever and shivers.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "None is needed today",
       "tier": 2,
       "tat": 5,
       "a": "<b>The history is the test.</b>",
       "k": "key",
       "why": "CRP and swab only with fever, pain, yellow crusts.",
       "sec": "invest"
      },
      {
       "t": "Patch test, 6 weeks after healing (abroad/large clinic), read on day 2 and 4",
       "tier": 2,
       "tat": 20,
       "a": "<b>Later: para-phenylenediamine (PPD) +++.</b>",
       "k": "key",
       "why": "Not on inflamed skin, not under prednisolone. Skin PRICK is the wrong test.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The shape",
     "q": "Itches, both sides, along the hair line, two days after dyeing, no fever. What is it?",
     "sec": "glance",
     "teach": "ALLERGIC contact dermatitis: 24–72 h, itch, blisters, shape of contact, eyelids (thin). Erysipelas: one-sided, pain, fever. Angio-oedema: minutes–hours, no scales/blisters, tongue. Shingles: one side, pain, forehead–nose. Dermatomyositis: violet lids, weak.",
     "options": [
      {
       "t": "A delayed allergy to the hair dye",
       "ok": true,
       "why": "The rash has drawn the outline of the dye.",
       "ref": "Contact dermatitis chapter, glance, presentation and scenarios; contrasts STANDARD"
      },
      {
       "t": "Erysipelas: more penicillin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No fever, no pain, both sides."
      },
      {
       "t": "Anaphylaxis: adrenaline",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It comes within minutes, not on Tuesday."
      },
      {
       "t": "Food allergy",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It doesn't know where the hair begins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Both eyes swollen shut, weeping. 60 kg. What does she get?",
     "sec": "manage",
     "teach": "WASH out several times (mild shampoo, much water). Severe/face: prednisolone 0.5 mg/kg = 30 mg in the morning, 5–7 days, then down over 10–14 days (too short: comes back). Body/scalp: potent steroid (betamethasone 0.1%); FACE: hydrocortisone 1% few days. Cool wet cloths, vaseline. Stop antibiotic. Cetirizine helps little.",
     "options": [
      {
       "t": "Wash the rest of the dye out thoroughly, prednisolone 30 mg in the morning, reduced over two weeks, cool wet cloths",
       "ok": true,
       "why": "On the third day she sees her grandchildren again.",
       "ref": "Contact dermatitis chapter, manage, drugs and scenarios; oral steroid plan STANDARD"
      },
      {
       "t": "Prednisolone for only two days",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It'd return on Saturday, just as strong."
      },
      {
       "t": "Clobetasol on the eyelids for a month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It thins the lids and raises the eye pressure."
      },
      {
       "t": "An antihistamine cream",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It could itself cause the next allergy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The relatives of the dye",
     "q": "PPD has relatives. What must she tell the dentist and the chemist?",
     "sec": "glance",
     "teach": "PPD cross-reacts: PPD/PTD hair dyes ('ammonia-free' and 'herbal' often too), BLACK henna; benzocaine/procaine (NOT lidocaine), sulfonamide cream, PABA sun cream, azo textile dye, rubber (IPPD). Allowed: pure red/brown henna (list!), lidocaine.",
     "options": [
      {
       "t": "No benzocaine. Lidocaine is allowed. And no hair dye with PPD, nor black henna",
       "ok": true,
       "why": "'Natural' on the box means nothing.",
       "ref": "Contact dermatitis chapter, glance (hair dye) and scenarios; cross-reactions STANDARD"
      },
      {
       "t": "No anaesthetic at all ever again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Lidocaine belongs to another family."
      },
      {
       "t": "Nothing, it only concerns the hair",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The body recognises the relatives."
      },
      {
       "t": "A test at home: dye a bit every month",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Each contact makes it worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hands of the nurse",
     "q": "The nurse who treats her has cracked red hands herself, worse on working days. No blisters. What do you advise her?",
     "sec": "scenarios",
     "teach": "IRRITANT (soap, water, gloves): hands not visibly dirty: ALCOHOL rub instead of soap (gentler!), lukewarm water, cream after each wash + thick at night with cotton gloves; cotton under gloves; potent steroid 1–2 weeks. NITRILE without accelerator if rubber allergy. Infection risk. Fungus? scrape if one hand only.",
     "options": [
      {
       "t": "Alcohol rub with moisturiser instead of soap, cream many times a day, cotton under the gloves, a strong steroid ointment for one to two weeks",
       "ok": true,
       "why": "Alcohol stings, but soap destroys.",
       "ref": "Contact dermatitis chapter, glance, manage, drugs, populations, scenarios; durations STANDARD"
      },
      {
       "t": "Wash more often with soap",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's the illness itself."
      },
      {
       "t": "Weak hydrocortisone for a year",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Too weak for the thick skin of the hand."
      },
      {
       "t": "Give up her profession",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "First four things that nobody's yet tried."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "What do you give the patient for life? Select all.",
     "sec": "pearls",
     "teach": "NAME on paper: 'para-phenylenediamine (PPD), CI 76060'; read boxes. Grey is beautiful / dyes without PPD/PTD, first behind the ear 48 h (specialist). AT ONCE: breath, tongue, fever + pain, eye pain/worse sight. Hairdressers' hands. Children: no black henna! Eyes: check if blurred.",
     "options": [
      {
       "t": "A card with the exact name: para-phenylenediamine, PPD",
       "ok": true,
       "why": "'Allergic to dye' helps nobody in a shop.",
       "ref": "Contact dermatitis chapter, scenarios (avoid dyes); card STANDARD"
      },
      {
       "t": "Fever, pain, yellow crusts, trouble breathing or bad sight: at once",
       "ok": true,
       "why": "Broken skin is an open door for germs.",
       "ref": "Contact dermatitis chapter, complications; warning signs STANDARD"
      },
      {
       "t": "Tell her daughters: no black henna, not even at the wedding",
       "ok": true,
       "why": "A painting for one evening, an allergy for life.",
       "ref": "Contact dermatitis chapter, populations; henna warning STANDARD"
      },
      {
       "t": "She may dye again if she takes prednisolone beforehand",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The allergy would only come more quietly."
      },
      {
       "t": "Antibiotics at home for the next time",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The next time isn't an infection either."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Itch, blisters, shape of the contact, 1–3 days later: contact allergy. Follow the edge.</b></li><li>Wash out, strong steroid, for face and eyes prednisolone over 2 weeks.</li><li>PPD: no black henna, no benzocaine. Lidocaine is allowed.</li><li>Hands: alcohol rub instead of soap, cream, cotton under gloves.</li></ul>"
  });

  add({
   "id": "blue-and-always-there-14f",
   "chapter": "vascular-malformations",
   "chapterTitle": "Vascular malformations (venous, lymphatic, arteriovenous)",
   "title": "Blue, and always been there",
   "teaser": "'A blood sponge,' they said when she was born, 'it'll go away.' She's fourteen now, and it's grown with her: blue, soft, as big as a hand on her thigh. Since yesterday there's a hard painful pea inside. Tomorrow a surgeon wants to cut it out. Has anyone looked at her clotting?",
   "specialty": "Surgery / Child and adolescent",
   "hue": 232,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It Grew Up with Her",
   "diagnosis": "Venous malformation with a fresh clot inside",
   "patient": "Girl, 14 years, 44 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "82",
    "BP": "108/68",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong name brought her the wrong hope for fourteen years. The wrong operation tomorrow could make her bleed without it stopping."
   },
   "objectives": [
    {
     "t": "Tell a tumour of the vessels from a malformation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ease a painful clot",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Test clotting before anybody cuts",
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
   "intro": "<p><b>Soft blue swelling on the left thigh since birth, fills when standing, empties when lying down.</b> <b>Since yesterday one hard, very painful place.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From birth? grew with her, or fast and then smaller?; pain: morning, cold, period; swells when standing; bleeding from skin, stool, long periods; breath, chest; lumps elsewhere, brown spots, one leg longer; mouth, neck, airway; school, sport, clothes: how does she live with it; pill; family",
       "a": "<b>Since birth, never smaller; pain every few months; heavy periods; wears only long clothes, no swimming.</b>",
       "k": "key",
       "min": 1,
       "why": "Haemangiomas appear after weeks, grow quickly, shrink by school age. Hers never did.",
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
       "t": "Press, let go; lying/standing, leg up; warm, buzzing, pulsing (= artery!); hard peas; compare leg lengths and girth; skin; calf; belly; joints, knee movement",
       "a": "<b>Cool, soft, empties when raised, no buzzing; one hard tender pea; left leg 1.5 cm longer; knee free.</b>",
       "k": "key",
       "min": 1,
       "why": "Cool + quiet = veins. Warm + buzzing = artery, an entirely different danger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Doppler ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Slow flow, wide veins, round chalk stones; deep leg veins open.</b>",
       "k": "key",
       "why": "Little stones in veins (phleboliths) are almost proof.",
       "sec": "invest"
      },
      {
       "t": "D-dimer, fibrinogen, platelets, INR",
       "tier": 1,
       "tat": 15,
       "a": "<b>D-dimer 6 × normal; fibrinogen 1.1 g/L (low); 178; 1.2.</b>",
       "k": "key",
       "why": "Clots all the time inside, and uses up the clotting. Before a cut: an alarm.",
       "sec": "invest"
      },
      {
       "t": "MRI with contrast",
       "tier": 2,
       "tat": 40,
       "a": "<b>Runs through the thigh muscle as far as the knee.</b>",
       "k": "key",
       "why": "What's seen on the skin is only the shore.",
       "sec": "invest"
      },
      {
       "t": "Hb, ferritin",
       "tier": 1,
       "tat": 10,
       "a": "<b>10.8; 8.</b>",
       "k": "key",
       "why": "Heavy periods, perhaps from the same clotting problem.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The right name",
     "q": "Since birth, grew along with her, cool, soft, blue. What is it?",
     "sec": "pearls",
     "teach": "MALFORMATION (vein): there at birth, grows with the child, never goes by itself. HAEMANGIOMA (tumour): from week 2–4, quick, shrinks by ~4–5 years: propranolol. Propranolol does NOT help her. ARTERIAL: warm, buzzes, bleeds. LYMPH: clear cysts, infection.",
     "options": [
      {
       "t": "A malformation of the veins: not a tumour, doesn't disappear by itself, and propranolol doesn't help",
       "ok": true,
       "why": "For fourteen years she waited for something that couldn't come.",
       "ref": "Vascular malformations chapter, glance, ddx, drugs and pearls; time course STANDARD"
      },
      {
       "t": "A haemangioma, it'll still go away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At fourteen that ship has long sailed."
      },
      {
       "t": "A cancer",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It wouldn't have waited fourteen years so quietly."
      },
      {
       "t": "A bruise from a blow",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A bruise doesn't last since birth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pea",
     "q": "The hard, painful pea: what is it, and what does she get?",
     "sec": "manage",
     "teach": "Local CLOT (phlebothrombosis): pain days–2 weeks. Deep veins open: compression stocking, ibuprofen 400 mg × 3 (10 mg/kg; only if platelets/fibrinogen allow, not heavy bleeding) or paracetamol 15 mg/kg = 660 mg; often/low fibrinogen: enoxaparin 0.5–1 mg/kg/day (haematologist). Move.",
     "options": [
      {
       "t": "A small clot in the malformation: compression, pain relief, keep moving. With low fibrinogen discuss enoxaparin with a haematologist",
       "ok": true,
       "why": "Her deep veins are open, so no panic.",
       "ref": "Vascular malformations chapter, presentation, manage and drugs; doses STANDARD"
      },
      {
       "t": "An abscess: cut it open",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would bleed, and hardly stop."
      },
      {
       "t": "Thrombolysis",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For a pea in the skin the danger is far too great."
      },
      {
       "t": "Bed rest for two weeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the next clot comes into the deep vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow's operation",
     "q": "Fibrinogen 1.1, D-dimer six times normal, down to the muscle. The operation is tomorrow. What do you do?",
     "sec": "pearls",
     "teach": "STOP. Localised clotting (LIC): under the knife → DIC. Before each procedure: enoxaparin ~10–14 days until fibrinogen > 1.5–2; blood ready; team. Large + in muscle: not cut out: SCLEROTHERAPY in sessions. Small, bounded: surgery ok.",
     "options": [
      {
       "t": "Cancel it: first bring clotting into order with enoxaparin, and it's too deep to be cut out anyway. Closing it by injections comes first",
       "ok": true,
       "why": "The surgeon thanks you. He'd not seen the slip.",
       "ref": "Vascular malformations chapter, glance, manage, drugs and pearls; preparation STANDARD"
      },
      {
       "t": "Go ahead, two bags of blood will do",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It isn't blood she lacks but clotting."
      },
      {
       "t": "Cut out only the visible part",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The rest would bleed, and come back."
      },
      {
       "t": "Amputation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "For something benign that one can treat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warm and buzzing",
     "q": "A boy of 11 has a red, WARM lump on the ear that buzzes under the finger and suddenly bleeds in spurts. The same treatment?",
     "sec": "scenarios",
     "teach": "ARTERIOVENOUS: press firmly 10+ min, not cut, not tie from outside; CT angiography; EMBOLISATION, then complete removal by a team. Partial cut/tying the artery = grows more aggressively. Heart strain. BABY with large neck cyst + stridor: AIRWAY now.",
     "options": [
      {
       "t": "No: this is a short circuit with an artery. Press firmly, refer today, close it from inside, never cut out only a part",
       "ok": true,
       "why": "Half an operation makes it twice as wild.",
       "ref": "Vascular malformations chapter, manage, scenarios and pearls; first aid STANDARD"
      },
      {
       "t": "Stocking and ibuprofen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For an artery that's bleeding?"
      },
      {
       "t": "Cut it off quickly in the clinic",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd bleed to death in your hands."
      },
      {
       "t": "Propranolol drops",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They work on another disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fourteen",
     "multi": true,
     "q": "What else does a girl of fourteen with this need? Select all.",
     "sec": "manage",
     "teach": "PILL with oestrogen: NO (clot): progestogen/IUD. Iron, periods treated. Leg length: insole, orthopaedist yearly while growing. Stocking new every 6 months. Pregnancy later: team. Severe: sirolimus (specialist), PIK3CA. SHAME: talk, sport, swimming allowed. Breathless, thick leg: at once.",
     "options": [
      {
       "t": "No pill with oestrogen, now or later. There are others",
       "ok": true,
       "why": "Someone will write it for her because of the heavy periods.",
       "ref": "Vascular malformations chapter, populations (puberty, pregnancy); contraception advice STANDARD"
      },
      {
       "t": "Iron, and an insole for the shorter leg",
       "ok": true,
       "why": "Two small things that somebody had to see.",
       "ref": "Vascular malformations chapter, presentation (limb overgrowth); iron and leg-length care STANDARD"
      },
      {
       "t": "Ask how she lives with it: swimming, clothes, friends. And give her the right name for it",
       "ok": true,
       "why": "'It isn't contagious, it's a vein that took a wrong turning.'",
       "ref": "Vascular malformations chapter, presentation; psychosocial support STANDARD"
      },
      {
       "t": "Forbid all sport",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Movement empties the veins."
      },
      {
       "t": "Prick it at home when it's full",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would bleed and become infected."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>There since birth, grows along, soft, blue, cool: venous malformation, not a haemangioma.</b></li><li>Hard painful pea: clot inside. Compression, pain relief.</li><li>Before any operation: fibrinogen and D-dimer.</li><li>Warm and buzzing: artery. Never cut out only a part.</li></ul>"
  });

  add({
   "id": "mist-in-the-belly-59f",
   "chapter": "sclerosing-mesenteritis",
   "chapterTitle": "Mesenteric panniculitis (sclerosing mesenteritis)",
   "title": "Mist in the belly",
   "teaser": "'Misty mesentery, lymphoma cannot be excluded.' She came because of an appendix that turned out to be healthy. Now she carries this sentence around with her like a stone. Is it a finding, an illness, or only a mist? There are four things that decide, and they're all already on the CT.",
   "specialty": "Gastroenterology / Radiology",
   "hue": 160,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Four Things in the Mist",
   "diagnosis": "Mesenteric panniculitis found by chance",
   "patient": "Woman, 59 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "130/80",
    "Pulse": "72",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Most often it's nothing, and each further test only makes it bigger. Sometimes though a lymphoma hides exactly here. One must look, once, properly, and then dare to stop."
   },
   "objectives": [
    {
     "t": "Read a chance finding by fixed signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the few who need a biopsy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not treat a picture",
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
   "intro": "<p><b>CT two weeks ago for belly pain that passed on its own within a day.</b> <b>Well, weight steady.</b> She's already heard <b>'perhaps cancer of the lymph nodes'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain now?, after eating, vomiting; weight, night sweat, fever; stool, flushing + diarrhoea (carcinoid!); cancer ever; belly operations, injury, pancreas; IgG4: yellow, glands, urine flow; TB contact; drugs; what was she told",
       "a": "<b>No complaints since; no sweats; weight steady for years; no cancer; gallbladder out 2011.</b>",
       "k": "key",
       "min": 1,
       "why": "No weight loss, no sweats: two good signs.",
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
       "t": "Weight, temperature; nodes: neck, armpit, groin; liver, spleen, lump in the belly; breast; swelling; pressure",
       "a": "<b>No nodes, no lump, no spleen.</b>",
       "k": "key",
       "min": 1,
       "why": "The nodes you can touch cost nothing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the CT with the radiologist: nodes, mass, calcium, vessels",
       "tier": 1,
       "tat": 15,
       "a": "<b>Fat hazy around the vessels, thin rim; largest node 6 mm; no mass, no calcium, vessels open.</b>",
       "k": "key",
       "why": "Nodes over 10 mm, lump, calcium, pulled-in bowel: something else.",
       "sec": "invest"
      },
      {
       "t": "Blood count, film, CRP, LDH, albumin",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Quiet blood fits quiet mist.",
       "sec": "invest"
      },
      {
       "t": "Age-appropriate cancer check: breast, cervix, bowel (FIT)",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "She'd be due for these anyway.",
       "sec": "invest"
      },
      {
       "t": "Biopsy (by keyhole) or PET",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only with the signs. A needle in the root of the bowel isn't a trifle.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "How do you translate 'misty mesentery' for her?",
     "sec": "glance",
     "teach": "Fat that carries the bowel's vessels is slightly inflamed/denser: in ~1% of CTs, mostly by chance, mostly for ever harmless. Also: water (heart, liver), pancreatitis, bleeding, after operation. Not cancer itself.",
     "options": [
      {
       "t": "'The fat that carries your bowel looks a little hazy. In about one in a hundred CTs one sees that, and mostly it means nothing'",
       "ok": true,
       "why": "She asks you to say it once more, for her husband.",
       "ref": "Sclerosing mesenteritis chapter, glance, presentation and ddx; frequency STANDARD"
      },
      {
       "t": "'Cancer of the lymph nodes, early'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nothing on the picture says that."
      },
      {
       "t": "'Your bowel is inflamed'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It's the fat next to it, not the bowel."
      },
      {
       "t": "'I don't know either'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The four signs on the CT do know."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four things",
     "q": "Which signs would really make you look for a lymphoma or something else?",
     "sec": "ddx",
     "teach": "1 nodes > 10 mm (or many, elsewhere too), 2 solid lump, 3 calcium + star shape (CARCINOID), 4 weight loss/sweats/fever/blood changed. Then: biopsy/PET, chromogranin. Vessels closed, blocked bowel: treat.",
     "options": [
      {
       "t": "Nodes over 10 mm, a solid lump, calcium with a star shape, or loss of weight and night sweats",
       "ok": true,
       "why": "She has none of the four.",
       "ref": "Sclerosing mesenteritis chapter, glance, invest, scenarios and pearls; star sign STANDARD"
      },
      {
       "t": "Being over 50",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then half of all would need a biopsy."
      },
      {
       "t": "That she had pain for a day",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It's gone, and it was the reason for the CT, not the result."
      },
      {
       "t": "That it says 'cannot be excluded'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "This sentence protects the writer, not the patient."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "To treat?",
     "q": "The colleague wants to begin prednisolone 'against the inflammation'. What do you say?",
     "sec": "manage",
     "teach": "No complaints = NO treatment. Symptomatic (pain, vomiting, weight, CRP high) + other excluded: prednisolone 40 mg → down over 3 months ± tamoxifen 10 mg × 2 (clot risk!); colchicine/azathioprine. Before steroid: lymphoma excluded (it blurs the biopsy), TB, sugar.",
     "options": [
      {
       "t": "No: she's well. Treatment is only for people with complaints, and steroid could hide a lymphoma",
       "ok": true,
       "why": "A picture has no pain and needs no tablet.",
       "ref": "Sclerosing mesenteritis chapter, glance, manage and pearls; regimen and caution STANDARD"
      },
      {
       "t": "Yes, 40 mg for half a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Sugar, bones and eyes would pay for a mist."
      },
      {
       "t": "Yes, and take out the mesentery",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There the vessels of the whole bowel run."
      },
      {
       "t": "TB drugs on suspicion",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without a sign of TB it's six months for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Control or not",
     "q": "'And how often must I now go into the tube?' What do you say?",
     "sec": "scenarios",
     "teach": "Typical + well: once more after 6–12 months OPTIONAL (or none), then finish. Agree on it, enter a date, then close it. Known cancer/lymphoma: oncologist. Radiation, contrast, fear: also side effects.",
     "options": [
      {
       "t": "'At most once more, in six to twelve months. If it looks the same, then never again because of this'",
       "ok": true,
       "why": "An end date is also a medicine.",
       "ref": "Sclerosing mesenteritis chapter, glance, scenarios and pearls"
      },
      {
       "t": "Every three months for five years",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Twenty CTs for one harmless mist."
      },
      {
       "t": "'Come if you feel anxious'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She'd come every week, more anxious each time."
      },
      {
       "t": "PET every year",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It glows with each inflammation, and frightens again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other two",
     "multi": true,
     "q": "Who, with a similar report, needs more? Select all.",
     "sec": "scenarios",
     "teach": "A node 15 mm + −8 kg: biopsy/PET: LYMPHOMA. B flushing, diarrhoea, star with calcium: CARCINOID: 5-HIAA/chromogranin, Ga-PET. C vomiting, distended, no wind: blocked bowel: surgeon. For her: come with weight loss, sweats, lump, vomiting. Clear words in the letter.",
     "options": [
      {
       "t": "The man with a node of 15 mm who's lost 8 kg",
       "ok": true,
       "why": "His mist has a hard core inside it.",
       "ref": "Sclerosing mesenteritis chapter, scenarios and pearls (nodes, weight loss)"
      },
      {
       "t": "The woman with flushing, diarrhoea and a star with calcium in it",
       "ok": true,
       "why": "A carcinoid pulls the bowel together like that.",
       "ref": "Sclerosing mesenteritis chapter, glance and ddx (carcinoid); clinical pattern STANDARD"
      },
      {
       "t": "Our patient too, should she lose weight, sweat at night or vomit one day",
       "ok": true,
       "why": "The all-clear is valid for today's findings.",
       "ref": "Sclerosing mesenteritis chapter, presentation; safety net STANDARD"
      },
      {
       "t": "The healthy woman with a hazy fat and nodes of 5 mm",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That's our patient's twin sister."
      },
      {
       "t": "Everybody with bloating",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the tube would never be free."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Misty mesentery' by chance, well: mostly harmless. Look for four signs.</b></li><li>Nodes over 10 mm, lump, calcium star, weight loss or sweats: biopsy or PET.</li><li>No complaints: no steroid.</li><li>One optional control, then finish.</li></ul>"
  });
})();
