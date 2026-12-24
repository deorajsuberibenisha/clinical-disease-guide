/* Clinical Quest cases, set 504 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: do not say it is nothing.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-day-after-the-cremation-66f",
   "chapter": "takotsubo-cardiomyopathy",
   "chapterTitle": "Takotsubo syndrome (stress cardiomyopathy)",
   "title": "The day after the cremation",
   "teaser": "The day after her husband's cremation a 66-year-old woman clutches her chest. ECG like an infarct, but the heart vessels are clear. 'Then it is nothing.' Her pressure is falling.",
   "specialty": "Cardiology",
   "hue": 334,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clear Vessels, Weak Heart",
   "diagnosis": "Stress heart (takotsubo) with blocked outflow",
   "patient": "Woman, 66 years, 50 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "78/52",
    "Pulse": "116",
    "SpO2": "92%",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "For some days her heart is as weak as after a large infarct. Some die in exactly these days."
   },
   "objectives": [
    {
     "t": "Treat as an infarct until proved otherwise",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look into the heart before giving a drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stay beside her until the heart recovers",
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
   "intro": "<p>Yesterday they burned her husband. Since this morning she has had <b>pressure in the chest and little air</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: hour, spreading; breath, fainting; event before it; earlier heart disease, risks; headache like a blow; racing attacks with sweat and paleness; tablets",
       "a": "<b>Pressure for five hours after the ceremony; not fainted; no earlier heart trouble; no sudden headache; no attacks; no tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "A bleed in the brain or an adrenal tumour can make the same picture: ask.",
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
       "t": "Heart sounds, lungs, neck veins, hands, awareness, neck stiffness",
       "a": "<b>Harsh NEW sound at the left edge in systole; crackles at the bottom; cold hands; neck free.</b>",
       "k": "key",
       "min": 1,
       "why": "A new harsh sound: is something narrowing the way out?",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, troponin",
       "tier": 1,
       "tat": 10,
       "a": "<b>ST up in V2–V5; troponin 0.9, only slightly raised.</b>",
       "k": "key",
       "why": "So much muscle standing still, so little troponin: it does not match.",
       "sec": "invest"
      },
      {
       "t": "Heart catheter",
       "tier": 1,
       "tat": 30,
       "a": "<b>Vessels without a narrowing.</b>",
       "k": "key",
       "why": "ONLY this separates it from an infarct.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound WITH measuring of the outflow",
       "tier": 1,
       "tat": 15,
       "a": "<b>Tip still and ballooned, base beats wildly; pressure step in the outflow 64 mmHg; no clot.</b>",
       "k": "key",
       "why": "The wildly beating base closes the way out. This decides the treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At first",
     "q": "ST elevation in a grieving woman. 'It is the grief.' What do you do?",
     "sec": "pearls",
     "teach": "Infarct until the catheter shows clear vessels: aspirin, heparin, catheter. Far away: clot-dissolving by protocol. Grief also triggers real infarcts.",
     "options": [
      {
       "t": "Treat her as an infarct until the vessels have been seen",
       "ok": true,
       "why": "Grief excludes no infarct, it can even trigger one.",
       "ref": "Takotsubo chapter, glance, Bhutan note, manage and pearls"
      },
      {
       "t": "A calming injection, and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She could die of an infarct."
      },
      {
       "t": "Prayer, and an ECG tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Prayer comforts, but it does not replace the ECG today."
      },
      {
       "t": "Call a psychiatrist first",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Her pressure is 78, so her body comes first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clear vessels",
     "q": "The vessels are clear. 'Then it is nothing.' What do you answer?",
     "sec": "glance",
     "teach": "Stress heart: tip stands still, beyond one vessel's area. Also think of: heart muscle inflammation (MRI), brain bleed, adrenal tumour. Monitor 48–72 h.",
     "options": [
      {
       "t": "'The tip of her heart stands still. Stress hormones have stunned it, and she needs intensive care'",
       "ok": true,
       "why": "Clear vessels do not mean a healthy heart.",
       "ref": "Takotsubo chapter, glance, ddx, invest and manage"
      },
      {
       "t": "'Yes, she can go home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In the first days dangerous rhythms and shock occur."
      },
      {
       "t": "'She is pretending'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The picture shows it, and so does her pressure."
      },
      {
       "t": "'Then a stent to be safe'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is nothing to widen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "78 over 52",
     "q": "Shock, and the outflow is narrowed by 64 mmHg. Someone draws up dobutamine. What do you say?",
     "sec": "scenarios",
     "teach": "Narrow outflow: NO dobutamine, no nitrate, no furosemide. Small amounts of fluid (250 mL), legs up, beta-blocker short-acting, phenylephrine (STANDARD). Without narrowing: quite different.",
     "options": [
      {
       "t": "Stop: it makes the base beat harder and closes the outflow. A little fluid, and a careful beta-blocker",
       "ok": true,
       "why": "Here the usual shock drug would be the wrong one.",
       "ref": "Takotsubo chapter, manage, scenarios and pearls; amounts STANDARD"
      },
      {
       "t": "Yes, and quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The pressure would collapse completely."
      },
      {
       "t": "Nitrate against the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It empties the heart, and the way out closes further."
      },
      {
       "t": "Furosemide 80 mg for the crackles",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The emptier, the narrower."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Days",
     "multi": true,
     "q": "What do you watch for in the next days? Select all.",
     "sec": "manage",
     "teach": "QT often long: no ondansetron, haloperidol, erythromycin; potassium over 4 (STANDARD). Ultrasound again for clots: blood thinner about 3 months. ACE inhibitor when pressure allows.",
     "options": [
      {
       "t": "The ECG: QT gets long, so no drugs that lengthen it",
       "ok": true,
       "why": "Dangerous rhythms come on day two or three.",
       "ref": "Takotsubo chapter, glance and manage; drug list STANDARD"
      },
      {
       "t": "A clot in the still tip: ultrasound again",
       "ok": true,
       "why": "Blood stands still there, as after an infarct.",
       "ref": "Takotsubo chapter, invest, scenarios and drugs"
      },
      {
       "t": "Ultrasound after some weeks, to see that all beats again",
       "ok": true,
       "why": "If it stays weak, it was something else.",
       "ref": "Takotsubo chapter, glance and pearls"
      },
      {
       "t": "Nothing: young or old, all recover by themselves",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Some die in the first week."
      },
      {
       "t": "Exercise test on day three",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It could stun the heart again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What she asks",
     "q": "She asks, 'Did my heart break?' What do you say?",
     "sec": "presentation",
     "teach": "'In a way yes. It was stunned by grief, and it will heal in weeks.' Do not leave her alone: family, monk, someone who calls. Sleep, food. May return in about 1 of 10 (STANDARD).",
     "options": [
      {
       "t": "'In a way, yes. The grief stunned it. It will very probably recover in some weeks. Who is with you at home?'",
       "ok": true,
       "why": "True, kind, and with a plan.",
       "ref": "Takotsubo chapter, glance; wording STANDARD"
      },
      {
       "t": "'No, that is only a story'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It is a real illness, with a picture."
      },
      {
       "t": "'You must not cry any more'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Grief needs room, not a ban."
      },
      {
       "t": "'It will never recover'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is wrong: it almost always does."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Infarct picture after great stress: first exclude the infarct by catheter.</b></li><li>Clear vessels do not mean healthy: the tip stands still.</li><li>Measure the outflow before giving any shock drug.</li><li>Watch QT and clots. It heals in weeks.</li></ul>"
  });

  add({
   "id": "four-days-without-a-stool-31m",
   "chapter": "clozapine-monitoring",
   "chapterTitle": "Clozapine: starting, monitoring and managing adverse effects",
   "title": "The voices are gone, and so is his appetite",
   "teaser": "For the first time in years a 31-year-old man no longer hears voices. His family is happy. In passing his mother says, 'He has not been to the toilet for six days.' This sentence can save him.",
   "specialty": "Psychiatry / Surgery",
   "hue": 228,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Bowel",
   "diagnosis": "Bowel paralysis from clozapine",
   "patient": "Man, 31 years, 70 kg",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "118",
    "BP": "104/66",
    "Temp": "37.4 °C",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A standing bowel can burst within a day. More people die of it than of the feared lack of white cells."
   },
   "objectives": [
    {
     "t": "Ask what no one tells",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open the bowel, not the old illness",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the whole safety plan",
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
   "intro": "<p>He has <b>been getting clozapine for nine weeks</b>. Since yesterday he <b>has not eaten, his belly is swollen, he has vomited</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last stool, wind, pain, vomiting; dose and new tablets; fever, throat; breath, chest; smoking changed; spit at night; voices; alcohol",
       "a": "<b>Six days no stool, no wind since last night; 400 mg; BENZHEXOL (trihexyphenidyl) added two weeks ago for the dribbling; no sore throat; smokes as before; no voices for five weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "Benzhexol also slows the bowel: two brakes at once.",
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
       "t": "Belly: look, listen, press; rectum; throat, heart, lungs, awareness, water loss",
       "a": "<b>Belly drum-tight, very quiet, sore everywhere but not hard; hard stool in the rectum; throat clean; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "If it becomes hard as a board: a hole.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the belly, better CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Large bowel 9 cm wide, full of stool, no air outside.</b>",
       "k": "key",
       "why": "Over 12 cm it threatens to burst (STANDARD).",
       "sec": "invest"
      },
      {
       "t": "White cells with neutrophils, CRP",
       "tier": 1,
       "tat": 15,
       "a": "<b>Neutrophils 5.2; CRP 48.</b>",
       "k": "key",
       "why": "Under 1.5 caution, under 1.0 stop at once.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine, lactate",
       "tier": 1,
       "tat": 15,
       "a": "<b>3.1; 1.4; 2.4.</b>",
       "k": "key",
       "why": "Low potassium slows the bowel further.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin",
       "tier": 2,
       "tat": 10,
       "a": "<b>Fast, troponin normal.</b>",
       "k": "key",
       "why": "Heart muscle inflammation comes mostly in the first month.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In passing",
     "q": "'He has not been for six days.' How do you react?",
     "sec": "pearls",
     "teach": "No stool for 3 days on clozapine = see him today. Belly pain, vomiting, swollen = hospital. Many feel no pain.",
     "options": [
      {
       "t": "Alarm: clozapine can paralyse the bowel. X-ray and surgeon today",
       "ok": true,
       "why": "He complains little, though it is dangerous.",
       "ref": "Clozapine chapter, glance and pearls; three-day rule STANDARD"
      },
      {
       "t": "Bananas and more water",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "For that it is too late today."
      },
      {
       "t": "It belongs to his mental illness",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This sentence has cost many lives."
      },
      {
       "t": "He is imagining it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His belly is as tight as a drum."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "No hole, 9 cm. What do you do now?",
     "sec": "manage",
     "teach": "Stop clozapine for now + benzhexol; tube through the nose, drip, potassium, enema, surgeon beside you; X-ray again after 12–24 h. Not better/hard/over 12 cm: operation.",
     "options": [
      {
       "t": "Stop clozapine and benzhexol for now, stomach tube, drip with potassium, enemas, and the surgeon beside you",
       "ok": true,
       "why": "Take away the brakes, and take off the pressure.",
       "ref": "Clozapine chapter, manage and drugs; steps STANDARD"
      },
      {
       "t": "Raise clozapine, as it works so well",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would paralyse the bowel completely."
      },
      {
       "t": "Loperamide",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It stops the bowel further."
      },
      {
       "t": "A strong laxative by mouth against the blocked bowel, and home",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Under pressure it could burst."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back again",
     "q": "After five days he is well. The voices whisper again. May he have clozapine again?",
     "sec": "scenarios",
     "teach": "Psychiatrist decides. More than 48 h missed: begin again with 12.5 mg (once or twice), raise slowly. Full dose: collapse, fits, breathing stops. With laxative from day one, without benzhexol.",
     "options": [
      {
       "t": "Perhaps, with the psychiatrist: from the beginning with 12.5 mg, with a laxative every day",
       "ok": true,
       "why": "After 48 hours his body has forgotten the drug.",
       "ref": "Clozapine chapter, glance, manage and pearls; dose STANDARD"
      },
      {
       "t": "400 mg tonight",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could collapse, and stop breathing."
      },
      {
       "t": "Never treat him again",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The voices would take his life from him."
      },
      {
       "t": "1.25 g, to catch up",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is a hundred times the starting dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safety plan",
     "multi": true,
     "q": "What belongs to the plan of everyone on clozapine? Select all.",
     "sec": "glance",
     "teach": "White cells weekly for 18 weeks, then every 2 weeks to 1 year, then monthly (local rule). Troponin/CRP weekly × 4. Bowel each visit. Weight, sugar, fat. Smoking.",
     "options": [
      {
       "t": "White cells weekly for the first 18 weeks. Fever or sore throat: at once",
       "ok": true,
       "why": "Without neutrophils a sore throat can kill.",
       "ref": "Clozapine chapter, glance, Bhutan note and manage"
      },
      {
       "t": "Troponin and CRP weekly in the first month",
       "ok": true,
       "why": "Heart muscle inflammation comes early, with fever and a racing heart.",
       "ref": "Clozapine chapter, glance and scenarios"
      },
      {
       "t": "Ask about stool at every visit, and give a laxative from the first day",
       "ok": true,
       "why": "It is the simplest question with the greatest effect.",
       "ref": "Clozapine chapter, glance and pearls"
      },
      {
       "t": "A blood count only if he looks ill",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "By the time he looks ill it is often late."
      },
      {
       "t": "Benzhexol for all against dribbling",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It brakes the bowel even further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He gives up smoking",
     "q": "Another patient on clozapine proudly gives up smoking. Ten days later he is drowsy, and his arms jerk. Why?",
     "sec": "scenarios",
     "teach": "Smoke speeds the breakdown. Without it the level rises by about half or more within a week. Measure level, lower dose by about a third (psychiatrist; STANDARD). Same with ciprofloxacin.",
     "options": [
      {
       "t": "Without smoke the liver breaks clozapine down more slowly: check the level, and lower the dose",
       "ok": true,
       "why": "He should be praised, and his dose adapted BEFORE.",
       "ref": "Clozapine chapter, glance, scenarios and pearls; amounts STANDARD"
      },
      {
       "t": "He lacks nicotine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not make arms jerk like this."
      },
      {
       "t": "He should smoke again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A lower dose solves it better."
      },
      {
       "t": "Raise the dose against the restlessness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The level is already too high: a fit would follow."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Clozapine: ask about stool at every visit. Three days without: see him today.</b></li><li>Never together with benzhexol, if it can be avoided.</li><li>48 hours missed: begin again with 12.5 mg.</li><li>Fever: white cells and troponin. Gives up smoking: lower the dose.</li></ul>"
  });

  add({
   "id": "breathing-eighty-times-a-minute-0d",
   "chapter": "transient-tachypnoea-newborn",
   "chapterTitle": "Transient tachypnoea of the newborn (TTN)",
   "title": "Eighty breaths a minute",
   "teaser": "A baby born by planned caesarean at 37 weeks breathes 80 times a minute. 'Only wet lungs, that passes.' It is probably true. But how do you know that this is not the one who is dying?",
   "specialty": "Neonatology",
   "hue": 188,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Better by the Hour",
   "diagnosis": "Fluid still in the newborn's lungs (transient fast breathing)",
   "patient": "Newborn, 2 hours, 2.9 kg",
   "setting": "District hospital newborn unit",
   "vitals": {
    "RR": "82",
    "Pulse": "152",
    "SpO2": "88% on room air",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In the first hours blood poisoning, a burst lung and wet lungs look the same."
   },
   "objectives": [
    {
     "t": "Help him breathe, and do not feed him now",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for what is dangerous",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Notice when it does not fit any more",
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
   "intro": "<p>The boy <b>is pink but breathes very fast and grunts softly</b>. His mother <b>had no labour</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Why caesarean, week, labour, waters: when, colour; mother: fever, infection, sugar; steroid injection; Apgar, water in the airway, vitamin K; first drink; ultrasound of the heart",
       "a": "<b>Planned at 37 weeks for convenience of the date; no labour; waters clear, at birth; no fever; sugar normal; Apgar 8/9; not yet drunk.</b>",
       "k": "key",
       "min": 1,
       "why": "Labour squeezes water out of the lungs. Before 39 weeks and without labour it stays inside.",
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
       "t": "Chest: both sides, drawing in, grunting; colour, heart sound, pulses at the groin, belly, tone, temperature",
       "a": "<b>Both sides the same; slightly drawn in; no murmur; groin pulses good; belly soft, not hollow; good tone.</b>",
       "k": "key",
       "min": 1,
       "why": "One side silent: burst lung. Hollow belly: bowel in the chest.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oxygen at right hand and foot",
       "tier": 1,
       "tat": 3,
       "a": "<b>88% and 88%.</b>",
       "k": "key",
       "why": "A difference points to heart or lung vessels.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 3,
       "a": "<b>58 mg/dL.</b>",
       "k": "key",
       "why": "Low sugar also makes breath fast. Every fast-breathing baby is tested.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Streaks from the middle, fluid in the gap between lobes, lungs well filled.</b>",
       "k": "key",
       "why": "Finely clouded small lungs would mean missing lung foam (RDS).",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, blood culture",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal at first; culture running.</b>",
       "k": "key",
       "why": "A normal CRP in the first hours excludes nothing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First help",
     "q": "82 breaths, 88%. What does he need now?",
     "sec": "manage",
     "teach": "Warm, oxygen to 91–95%, CPAP 5–6 cm H₂O if drawing in/grunting. More oxygen harms eyes and lungs in preterm babies.",
     "options": [
      {
       "t": "Warmth, CPAP and only so much oxygen that he has 91–95%",
       "ok": true,
       "why": "The pressure drives water out of the air sacs.",
       "ref": "Transient tachypnoea chapter, glance, Bhutan note and manage; pressure STANDARD"
      },
      {
       "t": "100% oxygen, so that he reaches 100%",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Too much oxygen also harms eyes and lungs."
      },
      {
       "t": "Furosemide against the water",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not help here, and drains salts."
      },
      {
       "t": "Salbutamol by mask",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is not recommended as routine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hungry",
     "q": "The grandmother wants him to drink. He breathes 82 times. May he?",
     "sec": "pearls",
     "teach": "Over 60–80 a minute: not by mouth. Drip glucose 10% 60–80 mL/kg/day = 174–232 mL (7–10 mL/h; STANDARD) or tube with mother's milk. Mother expresses. Skin to skin when stable.",
     "options": [
      {
       "t": "Not by mouth yet: drip or tube, and the mother expresses milk",
       "ok": true,
       "why": "He would breathe in the milk.",
       "ref": "Transient tachypnoea chapter, glance, manage and pearls; amounts STANDARD"
      },
      {
       "t": "Yes, it calms him",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It could go into his lungs."
      },
      {
       "t": "Nothing at all for two days",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without any sugar his glucose would fall."
      },
      {
       "t": "Sugar water by spoon",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can be breathed in too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "No risk factors for infection. Must he have ampicillin and gentamicin?",
     "sec": "manage",
     "teach": "Risk (fever, waters over 18 h, preterm, ill mother) or he looks ill or unsure: culture + ampicillin 50 mg/kg = 145 mg × 2 + gentamicin 4–5 mg/kg = about 13 mg once (STANDARD). Stop after 36–48 h if all is clean.",
     "options": [
      {
       "t": "If infection cannot be excluded: take a culture, begin, and stop after 36–48 hours if all is clean",
       "ok": true,
       "why": "With breathing help and no clear proof one decides for safety.",
       "ref": "Transient tachypnoea chapter, Bhutan note, manage and drugs"
      },
      {
       "t": "Never: it is only water",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Whoever calls infection water loses the child."
      },
      {
       "t": "Yes, for 14 days without a culture",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It harms his gut, and helps nobody."
      },
      {
       "t": "Gentamicin 130 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the dose: deaf, and kidneys damaged."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six hours",
     "q": "After eight hours he needs 50% oxygen and draws his chest in deeply. 'It will pass.' What do you say?",
     "sec": "scenarios",
     "teach": "Wet lungs get BETTER by the hour. Over 40% oxygen or worse after 6 h: think again: lung foam missing, infection, burst lung, heart, lung vessels. Light through the chest, X-ray, transfer.",
     "options": [
      {
       "t": "'No: wet lungs get better. X-ray again, look for a burst lung, infection and heart, and transfer him'",
       "ok": true,
       "why": "The course is the best test.",
       "ref": "Transient tachypnoea chapter, Bhutan note, ddx and scenarios"
      },
      {
       "t": "'Yes, it lasts three days'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Three days of getting better, not worse."
      },
      {
       "t": "More oxygen, and go to sleep",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "A burst lung would kill him during the night."
      },
      {
       "t": "Take away the CPAP",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without that help he would soon tire."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next caesarean",
     "multi": true,
     "q": "What prevents this in the next baby? Select all.",
     "sec": "pearls",
     "teach": "Planned caesarean at 39 weeks or later. Earlier for a good reason: consider steroid. Mother's sugar well controlled. Clamp the cord late (STANDARD).",
     "options": [
      {
       "t": "No planned caesarean before 39 weeks without a medical reason",
       "ok": true,
       "why": "Each week less makes it more frequent.",
       "ref": "Transient tachypnoea chapter, glance and pearls"
      },
      {
       "t": "If it must be earlier: talk about steroid for the lungs",
       "ok": true,
       "why": "It lowers the risk, and has its own disadvantages.",
       "ref": "Transient tachypnoea chapter, glance and drugs"
      },
      {
       "t": "Good sugar in the mother during pregnancy",
       "ok": true,
       "why": "High sugar slows the drying of the lungs.",
       "ref": "Transient tachypnoea chapter, populations"
      },
      {
       "t": "Choose the date by a lucky day at 37 weeks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The best day is a mature one."
      },
      {
       "t": "Hold every baby upside down",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not press the water out, and is dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fast breathing after caesarean: often wet lungs, but only if it gets better.</b></li><li>CPAP, oxygen to 91–95%, nothing by mouth over 60–80 breaths.</li><li>Infection cannot be excluded: culture and antibiotics for 36–48 hours.</li><li>Over 40% oxygen or worse after six hours: think again and transfer.</li></ul>"
  });

  add({
   "id": "milk-in-the-blood-tube-39m",
   "chapter": "hypertriglyceridaemia",
   "chapterTitle": "Hypertriglyceridaemia",
   "title": "The laboratory sends it back",
   "teaser": "The laboratory returns the blood of a 39-year-old man: 'Useless, looks like milk.' The ward wants to take new blood. But the milk is the diagnosis.",
   "specialty": "Emergency / Metabolic medicine",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Milky Tube",
   "diagnosis": "Inflamed pancreas from extremely high blood fats",
   "patient": "Man, 39 years, 80 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "124",
    "BP": "102/64",
    "Temp": "38.1 °C",
    "Glucose": "412 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His pancreas is digesting itself. As long as the fat stays high, it goes on."
   },
   "objectives": [
    {
     "t": "Read the tube",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bring the fat down",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away what feeds it",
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
   "intro": "<p>Since last night he has had <b>pain like a belt around the upper belly</b> and vomits. He is <b>often thirsty, and drinks ara daily</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, fever, gallstones; alcohol how much, last drink; thirst, sugar; food; tablets: steroid, oestrogen, HIV; family with early pancreas trouble; earlier attacks; skin",
       "a": "<b>Ara half a bottle daily, last one yesterday noon; thirsty for months, never tested; no tablets; second attack in a year; brother 'has fat blood'.</b>",
       "k": "key",
       "min": 1,
       "why": "Two drivers: alcohol and hidden diabetes. Last drink yesterday: withdrawal is coming tomorrow.",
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
       "t": "Belly, skin on elbows, back and buttocks, eyes: vessels; breath, awareness, lungs, hands",
       "a": "<b>Upper belly very sore; crops of small yellow bumps with a red rim on elbows and buttocks; eye vessels cream-coloured; no deep breathing.</b>",
       "k": "key",
       "min": 1,
       "why": "Fat has settled in his skin: over 10 mmol/L, usually over 20.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Triglycerides, lipase",
       "tier": 1,
       "tat": 20,
       "a": "<b>Triglycerides 48 mmol/L (4,250 mg/dL); lipase 1,900.</b>",
       "k": "key",
       "why": "Over 10 the danger begins. Lipase can be falsely normal in milky blood.",
       "sec": "invest"
      },
      {
       "t": "Sodium, calcium, glucose, ketones, blood gas",
       "tier": 1,
       "tat": 15,
       "a": "<b>Sodium 126 (falsely low from the fat); calcium 1.9; ketones slight; pH 7.33.</b>",
       "k": "key",
       "why": "Do not treat the 126 with strong salt: the fat pushes it down.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>No stones, fatty liver.</b>",
       "k": "key",
       "why": "Stones and alcohol are the most frequent causes. Both must be asked.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Useless?",
     "q": "'The sample is useless, take a new one.' What do you say?",
     "sec": "presentation",
     "teach": "Milky serum = very high triglycerides. In every inflamed pancreas measure them, on day one: they fall quickly without food.",
     "options": [
      {
       "t": "'The milk is the diagnosis. Please measure the triglycerides in it'",
       "ok": true,
       "why": "Two days later nobody would see it any more.",
       "ref": "Hypertriglyceridaemia chapter, Bhutan note, presentation and pearls"
      },
      {
       "t": "Take new blood until it is clear",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the cause has escaped you."
      },
      {
       "t": "He drank milk",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Milk never gets into the blood like that."
      },
      {
       "t": "Throw it away",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would come back in the third attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bring it down",
     "q": "48 mmol/L, glucose 412. What brings the fat down fastest here?",
     "sec": "manage",
     "teach": "Insulin drip 0.1 units/kg/h = 8 units/h, glucose drip as soon as sugar is under 250, potassium! Goal under 5.6–10 (STANDARD). Nothing to eat for 24–48 h. Severe: wash blood (plasma exchange). NO heparin routine.",
     "options": [
      {
       "t": "Insulin by drip with potassium checks, and no food for now",
       "ok": true,
       "why": "Insulin wakes the enzyme that clears fat, and lowers his sugar.",
       "ref": "Hypertriglyceridaemia chapter, Bhutan note, manage and scenarios; doses STANDARD"
      },
      {
       "t": "A fat drip, so that he does not starve",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be oil on the fire."
      },
      {
       "t": "Fenofibrate alone today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The tablet takes weeks to work."
      },
      {
       "t": "80 units of insulin an hour",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the dose: deadly low sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first day",
     "multi": true,
     "q": "What else does he need in the first 24 hours? Select all.",
     "sec": "manage",
     "teach": "Ringer's 1.5 mL/kg/h = 120 mL/h (first 10 mL/kg = 800 mL if dry). Morphine. Early light, LOW-FAT food. No antibiotics by routine. Alcohol withdrawal: thiamine 200–300 mg IV before glucose, diazepam by signs (all STANDARD).",
     "options": [
      {
       "t": "Fluid in measured amounts, and good pain relief with morphine",
       "ok": true,
       "why": "Too little and too much both harm.",
       "ref": "Hypertriglyceridaemia chapter, manage; amounts STANDARD"
      },
      {
       "t": "Thiamine before glucose, and watch for alcohol withdrawal",
       "ok": true,
       "why": "Tomorrow his hands will tremble.",
       "ref": "Hypertriglyceridaemia chapter, Bhutan note; STANDARD"
      },
      {
       "t": "Watch breathing, urine and calcium",
       "ok": true,
       "why": "So one sees early if he is getting severely ill.",
       "ref": "Hypertriglyceridaemia chapter; STANDARD"
      },
      {
       "t": "3% salt because of the sodium of 126",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is false: the fat takes up the room."
      },
      {
       "t": "Meropenem for each inflamed pancreas",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Without infection it does not help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "q": "He is well after a week, triglycerides 7. What prevents the third attack?",
     "sec": "glance",
     "teach": "No alcohol. Sugar under control (HbA1c 11: insulin/metformin). Under 20–30 g fat/day until under 10. Fenofibrate. Statin by heart risk. NOT gemfibrozil + statin.",
     "options": [
      {
       "t": "No alcohol, treat the diabetes, very little fat, and fenofibrate if it stays over 10",
       "ok": true,
       "why": "Without the two drivers it falls almost by itself.",
       "ref": "Hypertriglyceridaemia chapter, glance, Bhutan note, manage and pearls"
      },
      {
       "t": "Fenofibrate, and he may go on drinking",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With ara no tablet will hold it."
      },
      {
       "t": "Gemfibrozil with atorvastatin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Together they can destroy his muscles."
      },
      {
       "t": "Nothing: 7 is fine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would be over 40 again by New Year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brother",
     "q": "The brother 'has fat blood' as well. He is 34 and feels well. What do you do?",
     "sec": "ddx",
     "teach": "Test fasting triglycerides, sugar, TSH, liver, kidneys. Children with over 10 without a cause: rare inherited form. In pregnancy it rises: check.",
     "options": [
      {
       "t": "Test him fasting, look for sugar, thyroid and kidneys, and teach him about alcohol and fat",
       "ok": true,
       "why": "He can still avoid the first attack.",
       "ref": "Hypertriglyceridaemia chapter, ddx, invest and populations"
      },
      {
       "t": "Wait for the pain",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The first attack can be deadly."
      },
      {
       "t": "The same insulin drip",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The brother is not ill, and needs no drip."
      },
      {
       "t": "Tell him that nothing can be done with genes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Alcohol, weight and food make the greatest difference."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Milky blood + belly pain: triglycerides, on the first day.</b></li><li>Insulin drip with potassium checks, no fat, fluid, morphine.</li><li>The low sodium is false.</li><li>Alcohol and diabetes are the drivers.</li></ul>"
  });

  add({
   "id": "brain-dead-they-said-61f",
   "chapter": "baclofen-toxicity-withdrawal",
   "chapterTitle": "Baclofen toxicity and withdrawal",
   "title": "No reflex, no breath, no hope?",
   "teaser": "A 61-year-old woman lies in deep coma. No reflexes, cold, slow pulse. The word 'brain-dead' has already been said. Her daughter holds a small box: 'She got this for her cramps three days ago.'",
   "specialty": "Intensive care / Nephrology",
   "hue": 252,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Days in a Box",
   "diagnosis": "Baclofen poisoning in kidney failure",
   "patient": "Woman, 61 years, 47 kg",
   "setting": "National referral hospital intensive care",
   "vitals": {
    "Temp": "34.2 °C",
    "Pulse": "44",
    "BP": "96/54",
    "RR": "6"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever switches off now switches off a woman who could walk home next week."
   },
   "objectives": [
    {
     "t": "Doubt before the final word",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the drug and get it out",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Never stop it suddenly either",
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
   "intro": "<p>She has <b>been on dialysis for two years</b>. Since the day before yesterday she <b>was confused, then no longer woke up</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Box: which, how much, since when, how many missing; last dialysis; urine; other tablets: opioid, gabapentin; fall, fever, fit; sugar",
       "a": "<b>Baclofen 10 mg three times a day for three days, nine tablets missing, exactly as prescribed; last dialysis four days ago, one missed; no urine; no other sedatives; no fall.</b>",
       "k": "key",
       "min": 1,
       "why": "She made no mistake: this ordinary dose is far too much without kidneys.",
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
       "t": "Pupils, reflexes of eye, throat, limbs, tone; temperature; breathing; skin; lungs, neck",
       "a": "<b>Pupils 3 mm, hardly react; no reflexes at all; limp; no wounds; neck free.</b>",
       "k": "key",
       "min": 1,
       "why": "Limp and cold in EVERYTHING: this looks like a drug, not like a stroke.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, sodium, CO₂, urea, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 104; sodium 137; CO₂ 78; urea high; potassium 5.6.</b>",
       "k": "key",
       "why": "CO₂ of 78: she needs breathing help at once.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal for her age.</b>",
       "k": "key",
       "why": "A normal picture in 'brain death': stop and think.",
       "sec": "invest"
      },
      {
       "t": "EEG",
       "tier": 2,
       "tat": 30,
       "a": "<b>Slow waves with pauses.</b>",
       "k": "key",
       "why": "Baclofen can even make it almost flat, and yet she may wake up.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The word",
     "q": "'Brain-dead.' May that be said here?",
     "sec": "pearls",
     "teach": "Never with: drugs that sedate, under 36 °C (STANDARD), severe salt/sugar disorder, no cause found. Baclofen imitates brain death.",
     "options": [
      {
       "t": "No: she is cold, a sedating drug is in her body, and the CT is normal",
       "ok": true,
       "why": "First everything that could be reversed must be excluded.",
       "ref": "Baclofen chapter, glance and pearls; temperature STANDARD"
      },
      {
       "t": "Yes, no reflex is enough",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "People with exactly these findings have walked home."
      },
      {
       "t": "Yes, because of her age and kidneys",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "These are not signs of brain death."
      },
      {
       "t": "Let the family vote",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is a medical question, and the answer is no."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How it happened",
     "q": "Three tablets a day, as prescribed. How can it poison her?",
     "sec": "glance",
     "teach": "70–80% leaves by the kidney (STANDARD). GFR under 30/dialysis: avoid. Moderate: 5 mg, rarely. Each new drug: ask about kidney function.",
     "options": [
      {
       "t": "Baclofen leaves through the kidneys. Without them each tablet adds to the last",
       "ok": true,
       "why": "An ordinary dose became an overdose.",
       "ref": "Baclofen chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "She swallowed the whole box",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nine are missing, exactly as prescribed."
      },
      {
       "t": "An allergy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not make reflexes disappear."
      },
      {
       "t": "The box was a fake",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The contents were exactly right."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "6 breaths, CO₂ 78. What do you do in the next hours?",
     "sec": "manage",
     "teach": "Breathing tube, warm slowly, atropine 0.5 mg if pulse + pressure fall (STANDARD). DIALYSIS today, often again tomorrow. No antidote.",
     "options": [
      {
       "t": "Breathing tube and machine, warmth, and dialysis today",
       "ok": true,
       "why": "Four hours of dialysis take away as much as days of waiting.",
       "ref": "Baclofen chapter, glance, manage and scenarios"
      },
      {
       "t": "Flumazenil",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It works against diazepam, not baclofen."
      },
      {
       "t": "Naloxone again and again",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Baclofen is no opioid, so naloxone does nothing."
      },
      {
       "t": "Wait until she wakes up by herself",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She is not breathing enough, and has no kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mirror image",
     "q": "In another room: a paraplegic man has taken 80 mg a day for years. Someone stopped it four days ago. He itches, cramps, sees things, 40.1 °C. What is it?",
     "sec": "presentation",
     "teach": "Withdrawal: itching → cramps → fever, muscle breakdown, death. Give it back (oral dose), diazepam, cool, CK, fluid. Pump: oral is not enough: fill the pump.",
     "options": [
      {
       "t": "Baclofen withdrawal: give it back, with diazepam and cooling",
       "ok": true,
       "why": "Stopped suddenly, the same drug can kill as well.",
       "ref": "Baclofen chapter, glance, presentation, drugs and scenarios"
      },
      {
       "t": "Allergy: antihistamine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It explains neither fever nor cramps."
      },
      {
       "t": "Blood poisoning, nothing else",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It must be checked, but the missing drug is on the chart."
      },
      {
       "t": "Haloperidol for what he sees",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can worsen stiffness and fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three rules",
     "multi": true,
     "q": "She woke up on day three and asks for tea. What do you write for the hospital? Select all.",
     "sec": "glance",
     "teach": "Cramps on dialysis: check water removal, stretch, no baclofen/quinine. Pharmacy list 'kidney: stop or reduce': baclofen, gabapentin, morphine, metformin, NSAID (STANDARD).",
     "options": [
      {
       "t": "'On dialysis: no baclofen'",
       "ok": true,
       "why": "It is the simplest protection of all.",
       "ref": "Baclofen chapter, Bhutan note and pearls"
      },
      {
       "t": "'Before each new drug: how are the kidneys?'",
       "ok": true,
       "why": "One question would have been enough.",
       "ref": "Baclofen chapter, pearls; STANDARD"
      },
      {
       "t": "'Long-term baclofen is reduced over weeks, never stopped suddenly'",
       "ok": true,
       "why": "Both ends of this drug are dangerous.",
       "ref": "Baclofen chapter, glance and Bhutan note"
      },
      {
       "t": "'Double the dose if cramps persist'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The next patient would lie here."
      },
      {
       "t": "Nothing, so that nobody is blamed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without a report it will happen again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Coma without reflexes, cold, limp: think of drugs before brain death.</b></li><li>Kidney failure + baclofen: even a normal dose poisons. Dialysis.</li><li>Stopped suddenly: itching, cramps, fever. Give it back.</li><li>Before each new drug: how are the kidneys?</li></ul>"
  });
})();
