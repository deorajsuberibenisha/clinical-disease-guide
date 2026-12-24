/* Clinical Quest cases, set 528 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: when calm words mislead.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "day-six-still-no-wind-66m",
   "chapter": "postoperative-ileus",
   "chapterTitle": "Postoperative ileus",
   "title": "Day six, and still no wind",
   "teaser": "'The bowel is just lazy, that's normal after such an operation.' On day two that was right. On day three as well. Today is day six, his pulse is 118, and since the morning he has been afraid without knowing why.",
   "specialty": "Surgery",
   "hue": 26,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lazy or Leaking?",
   "diagnosis": "Leak at the bowel join, mistaken for ileus",
   "patient": "Man, 66 years, 72 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Pulse": "118",
    "Temp": "38.1 °C",
    "RR": "26",
    "BP": "104/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every hour in which stool runs into the belly costs him strength. The word 'ileus' has been calming everyone for three days."
   },
   "objectives": [
    {
     "t": "Know until which day a lazy bowel is normal",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the pulse before the belly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do everything that wakes a truly lazy bowel",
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
   "intro": "<p>Six days after removal of part of the colon. <b>Belly blown up, sick, no wind.</b> He <b>says that he 'has a bad feeling'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation: which join, how long, blood loss, steroid; day by day: wind, stool, vomiting, food; pain: more or different?; opioids: how much; potassium; breath, shoulder pain; shivers; fluid from the drain; what do the nurses say?",
       "a": "<b>Join in the left colon; on day 3 he had wind once, then nothing more; pain increasing since yesterday; morphine 60 mg a day; prednisolone 20 mg for his lungs.</b>",
       "k": "key",
       "min": 1,
       "why": "It was better, then worse again: that is not laziness. And prednisolone hides a hard belly.",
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
       "t": "Look: grey, sweat, restless?; breathing rate; belly: tender away from the wound, guarding; hernia openings; wound; calves; lungs; drain",
       "a": "<b>Grey, breathes 26; belly tight, tender on the left below, 'only moderately' hard; bowel sounds none; drain cloudy.</b>",
       "k": "key",
       "min": 1,
       "why": "RR 26 is often the first sign of a leak, before any fever.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP day by day",
       "tier": 1,
       "tat": 5,
       "a": "<b>Day 3: 168, day 4: 190, day 6: 296 mg/L.</b>",
       "k": "key",
       "why": "After such an operation it should FALL from day 3. Over about 150 on day 3–5: look.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, creatinine, lactate",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.0; 0.6; 1.7; 3.4.</b>",
       "k": "key",
       "why": "Low potassium makes a lazy bowel, but no lactate of 3.4.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast (vein AND from below)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Contrast and air beside the join, fluid in the pelvis.</b>",
       "k": "key",
       "why": "The most important picture of the day. It should have been taken yesterday.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long normal",
     "q": "How long may a bowel be 'lazy' after an operation?",
     "sec": "glance",
     "teach": "Stomach 1–2, small bowel under 1, colon 3–5 days. After day 4: 'prolonged' = find the CAUSE. Better, then worse = alarm on any day.",
     "options": [
      {
       "t": "Until about day four. After that, or if it gets worse again, one looks for a cause",
       "ok": true,
       "why": "The calendar is a diagnostic tool.",
       "ref": "Postoperative ileus chapter, glance"
      },
      {
       "t": "Two weeks is normal",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "By then he would be dead."
      },
      {
       "t": "Until he complains",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He has been complaining since this morning."
      },
      {
       "t": "It depends on the age alone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Age delays it a little, but does not explain the pulse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What tells the leak",
     "q": "What tells you that this is NOT just a lazy bowel?",
     "sec": "scenarios",
     "teach": "Pulse over 100–110, breathing over 20, fever, new pain, CRP rising after day 3, confusion, new AF, 'bad feeling', creatinine up. Steroid/old: soft belly possible. → CT the same day, surgeon.",
     "options": [
      {
       "t": "Pulse 118, breathing 26, rising CRP, growing pain, and his own fear",
       "ok": true,
       "why": "A lazy bowel doesn't make anyone grey.",
       "ref": "Postoperative ileus chapter, scenarios and pearls; signs STANDARD"
      },
      {
       "t": "That there is no wind",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No wind is found in both."
      },
      {
       "t": "That he is full",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is found in both, too."
      },
      {
       "t": "Nothing: CT only if the belly is as hard as a board",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With prednisolone it may never get so hard."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "The CT shows the leak. What happens in the next hour?",
     "sec": "manage",
     "teach": "Sepsis: 2 veins, balanced fluid 30 mL/kg = 2.2 L in steps, piperacillin-tazobactam 4.5 g, stomach tube, potassium/magnesium, stress steroid 50–100 mg hydrocortisone (on prednisolone 20!). Surgeon: wash out + stoma tonight. Small walled-off: drain.",
     "options": [
      {
       "t": "Fluid, antibiotics, stomach tube, hydrocortisone because of his prednisolone, and to theatre tonight",
       "ok": true,
       "why": "Sepsis is treated from two sides: drug and knife.",
       "ref": "Postoperative ileus chapter, scenarios; sepsis bundle STANDARD"
      },
      {
       "t": "Antibiotics, and CT again in three days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Stool would run on for three days."
      },
      {
       "t": "Metoclopramide and walking",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It pushes more stool through the hole."
      },
      {
       "t": "An enema",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could tear the join right open."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Truly lazy",
     "q": "Next bed: day 3, vomiting, belly soft, pulse 82, CRP falling, potassium 2.9, morphine every 4 hours. What do you do?",
     "sec": "scenarios",
     "teach": "True ileus: tube ONLY if vomiting; potassium to 4+, magnesium; opioid down: paracetamol 1 g × 4 ± ibuprofen (kidney!) ± nerve block; walk 4 × a day, chewing gum, sips. No CT needed today. Look again tomorrow.",
     "options": [
      {
       "t": "Stomach tube as he vomits, raise potassium and magnesium, paracetamol instead of so much morphine, walk and chew gum",
       "ok": true,
       "why": "The bowel wakes when one stops putting it to sleep.",
       "ref": "Postoperative ileus chapter, glance, Bhutan note, manage, drugs and scenarios"
      },
      {
       "t": "Open him again today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nothing speaks for a leak."
      },
      {
       "t": "More morphine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It puts the bowel to sleep even more."
      },
      {
       "t": "Nothing to eat for ten days",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "His bowel needs a small task again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next operation",
     "multi": true,
     "q": "What helps so that the bowel wakes sooner after the next operations? Select all.",
     "sec": "glance",
     "teach": "Keyhole if possible; no routine stomach tube; sips on the evening, food on day 1; gum; out of bed the same day; little salt-water overload; regional block; opioids sparing. CRP on day 3 as a routine.",
     "options": [
      {
       "t": "Drink on the same evening, light food on day one, chewing gum",
       "ok": true,
       "why": "The bowel follows the mouth.",
       "ref": "Postoperative ileus chapter, glance and Bhutan note"
      },
      {
       "t": "Out of bed on the same day",
       "ok": true,
       "why": "Moving legs wake up the belly.",
       "ref": "Postoperative ileus chapter, Bhutan note; timing STANDARD"
      },
      {
       "t": "CRP on day three: if it is still high, look more closely",
       "ok": true,
       "why": "It would have warned three days ago.",
       "ref": "Postoperative ileus chapter, invest; day-3 rule STANDARD"
      },
      {
       "t": "A stomach tube for everyone until there is wind",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It slows recovery, and brings pneumonia."
      },
      {
       "t": "Bed rest until the stitches are out",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then come clots, pneumonia and a lazy bowel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lazy bowel is normal until about day four. After that: look for the cause.</b></li><li>Fast pulse, fast breath, rising CRP: leak until the CT disproves it.</li><li>Steroid hides a hard belly.</li><li>True ileus: potassium, less opioid, walking, gum.</li></ul>"
  });

  add({
   "id": "new-fever-on-day-five-70f",
   "chapter": "hospital-acquired-pneumonia",
   "chapterTitle": "Hospital-acquired and ventilator-associated pneumonia (HAP/VAP)",
   "title": "The strongest one, to be safe",
   "teaser": "Fever on day five in hospital. 'Meropenem and vancomycin, to be on the safe side!' For whom is it safe? For her perhaps. Not for the woman in the next bed, who will catch what survives.",
   "specialty": "Medicine / Infections",
   "hue": 158,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Strong Is Not Safe",
   "diagnosis": "Hospital-acquired pneumonia",
   "patient": "Woman, 70 years, 50 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "38.7 °C",
    "SpO2": "90%",
    "RR": "26",
    "BP": "118/68"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Too weak a drug can cost her life, too strong a one can cost the ward its last drugs."
   },
   "objectives": [
    {
     "t": "Prove it before naming it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose by risk, not by fear",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make it narrower after 48 hours, and stop on day 7",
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
   "intro": "<p>On day 5 after a hip operation: <b>cough with yellow sputum, fever, tired</b>. Before that she was <b>well, and has had no antibiotic for a year apart from one dose in theatre</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day in hospital, ventilated?; antibiotic in the last 90 days; earlier resistant germs; ward outbreak; choking, false teeth, drowsy; clot signs; kidney; allergy; drip, catheter",
       "a": "<b>Day 5; none in 90 days; coughs when drinking since the operation; lies flat; creatinine 1.3.</b>",
       "k": "key",
       "min": 1,
       "why": "'Coughs when drinking': the reason lies in her throat.",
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
       "t": "Breathing, chest, calves, wound, cannula, urine; awake?; mouth: coating, teeth; does she swallow a sip of water without coughing?",
       "a": "<b>Crackles at the right base; calves alike; wound dry; mouth with thick coating; coughs after a sip.</b>",
       "k": "key",
       "min": 1,
       "why": "A dirty mouth is a germ store above the lungs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>New shadow, right base.</b>",
       "k": "key",
       "why": "Without a new shadow: no pneumonia. Think of clot, fluid, collapse.",
       "sec": "invest"
      },
      {
       "t": "Sputum and two blood cultures BEFORE the first dose",
       "tier": 1,
       "tat": 10,
       "a": "<b>Later: Klebsiella, sensitive to ceftriaxone, NOT an ESBL.</b>",
       "k": "key",
       "why": "This makes it possible to go narrower in two days.",
       "sec": "invest"
      },
      {
       "t": "White cells, CRP, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>15.8; 184; 1.3 (clearance about 32 mL/min).</b>",
       "k": "key",
       "why": "(140 − 70) × 50 × 0.85 ÷ (72 × 1.3) = 32: adjust doses!",
       "sec": "invest"
      },
      {
       "t": "The ward's germ statistics (antibiogram)",
       "tier": 1,
       "tat": 2,
       "a": "<b>Hangs on the wall of the laboratory, from last year.</b>",
       "k": "key",
       "why": "The best consultant for the first dose.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is it",
     "q": "Fever on day 5. What must be there before you say 'hospital pneumonia'?",
     "sec": "presentation",
     "teach": "≥ 48 h in hospital + NEW shadow + 2 of: fever, pus sputum, white cells, more oxygen. Otherwise: clot in the lung, collapse, fluid, urine, wound, cannula, drug fever.",
     "options": [
      {
       "t": "At least 48 hours in hospital, a new shadow on the X-ray, and signs such as fever, sputum and lack of oxygen",
       "ok": true,
       "why": "Without a new shadow the search goes on.",
       "ref": "Hospital-acquired pneumonia chapter, glance, presentation and ddx"
      },
      {
       "t": "Fever is enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Fever on day five has at least six fathers."
      },
      {
       "t": "A positive sputum alone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Germs live in every throat."
      },
      {
       "t": "A cough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "After an operation many cough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First dose",
     "q": "Stable, no antibiotic in 90 days, no resistant germ known. What do you start?",
     "sec": "drugs",
     "teach": "ONE drug against hospital germs by the local list: piperacillin-tazobactam 4.5 g/6 h (clearance 20–40: 3.375 g/6 h for this use). NO vancomycin without MRSA risk. TWO + vancomycin only: shock, ventilated + earlier antibiotics. First dose within ~1–4 h.",
     "options": [
      {
       "t": "After the cultures ONE drug by the hospital list, such as piperacillin-tazobactam adapted to her kidney",
       "ok": true,
       "why": "Enough for her, without burning the last reserve.",
       "ref": "Hospital-acquired pneumonia chapter, glance, Bhutan note, drugs and scenarios; renal dose STANDARD"
      },
      {
       "t": "Meropenem + vancomycin + gentamicin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For this woman it is too much, and her kidney pays."
      },
      {
       "t": "Amoxicillin tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too weak for hospital germs."
      },
      {
       "t": "Wait for the culture, 48 hours",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her oxygen is falling today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "48 hours",
     "q": "Klebsiella, sensitive to ceftriaxone. She has no fever. The colleague: 'It's working, don't change anything!' What do you say?",
     "sec": "manage",
     "teach": "Change to the NARROWEST that works: ceftriaxone 2 g/day; soon by mouth. This protects bowel (C. difficile) and ward. Cultures negative + well: narrow/stop as well.",
     "options": [
      {
       "t": "Just because it works, we now change to ceftriaxone: narrower works equally well here",
       "ok": true,
       "why": "The culture was taken for this moment.",
       "ref": "Hospital-acquired pneumonia chapter, manage and pearls; ceftriaxone dose STANDARD"
      },
      {
       "t": "Never change a winning team",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It wins against her good germs, too."
      },
      {
       "t": "Add another one",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes nothing better, only diarrhoea."
      },
      {
       "t": "Stop everything today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "After two days it is too early."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "How long do you treat, if she is getting better?",
     "sec": "glance",
     "teach": "7 days in all, ventilated people too, if improving. Write the END date into the chart on day 1. No improvement after 72 h: pus (empyema), wrong germ, clot, TB. X-ray lags behind for weeks.",
     "options": [
      {
       "t": "Seven days in all, and the end date is written into the chart on the first day",
       "ok": true,
       "why": "An antibiotic without an end date goes on by itself.",
       "ref": "Hospital-acquired pneumonia chapter, glance, manage and pearls; end-date rule STANDARD"
      },
      {
       "t": "Fourteen, better safe",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No better, but more resistant germs."
      },
      {
       "t": "Until the X-ray is clean",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The X-ray needs weeks to clear."
      },
      {
       "t": "Until CRP is zero",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is the woman who is treated, not a number."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not again",
     "multi": true,
     "q": "How would this pneumonia have been prevented, and how is the next one? Select all.",
     "sec": "manage",
     "teach": "Head up 30–45°, teeth/mouth 2–3 × a day (free!), swallow test with a sip of water before eating, out of bed day 1, little sedation, breathing exercises, hands. No acid blocker without a reason.",
     "options": [
      {
       "t": "Raise the head of the bed, and brush teeth and mouth twice a day",
       "ok": true,
       "why": "It costs no more than a toothbrush.",
       "ref": "Hospital-acquired pneumonia chapter, manage"
      },
      {
       "t": "A swallow test with a sip of water before the first meal, and out of bed on day one",
       "ok": true,
       "why": "She had been coughing for five days, nobody asked why.",
       "ref": "Hospital-acquired pneumonia chapter, manage and populations; bedside test STANDARD"
      },
      {
       "t": "Clean hands between two patients",
       "ok": true,
       "why": "The germ comes on our fingers.",
       "ref": "Hospital-acquired pneumonia chapter, manage; hand hygiene STANDARD"
      },
      {
       "t": "An antibiotic for everyone after an operation, for a week",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This is how resistant germs are bred."
      },
      {
       "t": "Omeprazole for all in bed",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes pneumonia more likely."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hospital pneumonia: 48 hours, new shadow, signs. Cultures first.</b></li><li>One drug by local list; two plus vancomycin only for shock or known risk.</li><li>After 48 hours narrower, after 7 days stop.</li><li>Toothbrush, raised head, swallow test and walking prevent it.</li></ul>"
  });

  add({
   "id": "the-foot-that-slaps-39m",
   "chapter": "sciatica-radiculopathy",
   "chapterTitle": "Sciatica (lumbar radiculopathy)",
   "title": "The foot that slaps on the floor",
   "teaser": "For three weeks pain from the bottom to the big toe. Pregabalin 300, then 600. Now he hardly has any pain, and is happy. But one hears him coming: one foot slaps on the floor at each step.",
   "specialty": "General practice / Neurosurgery",
   "hue": 232,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Listen to His Step",
   "diagnosis": "L5 nerve root compression with a growing foot drop",
   "patient": "Man, 39 years, 70 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "126/78",
    "Pulse": "76",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Less pain with more weakness is no improvement. The nerve is falling silent because it is dying."
   },
   "objectives": [
    {
     "t": "Tell improvement from a dying nerve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the root with three simple movements",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Leave out what does not help, and hurry when needed",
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
   "intro": "<p>A porter. <b>Since the day before yesterday the pain has suddenly been less, but he keeps stumbling over his toes.</b> He is <b>dizzy from the tablets</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: course to which toe; since when weaker; ASK DIRECTLY: numb when wiping, urine: feeling and force, stool, erection; both legs?; fever, cancer, weight, steroid; accident; job; tablets, driving",
       "a": "<b>Buttock, outer shin, top of the foot, big toe; weaker for three days; urine and seat normal; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Ask about urine and wiping in plain words. Otherwise hardly anyone tells.",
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
       "t": "Walk on HEELS, on TOES, squat; big toe up against your finger; feeling; reflexes; straight leg raise; one-leg stand; feeling around the anus; foot pulses",
       "a": "<b>Cannot walk on the right heel; big toe strength 2/5, foot 3/5; numb on top of the foot; Achilles reflex normal; pain at 40°; seat normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Heel = L4/5, tiptoe = S1, stairs/squat = L3/4. Ten seconds.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the lower back, within one or two days",
       "tier": 2,
       "tat": 30,
       "a": "<b>Large disc prolapse L4/5 on the right, presses root L5.</b>",
       "k": "key",
       "why": "Because of the growing weakness. Without it one would wait weeks.",
       "sec": "invest"
      },
      {
       "t": "Bladder ultrasound after passing urine",
       "tier": 1,
       "tat": 5,
       "a": "<b>20 mL.</b>",
       "k": "key",
       "why": "Over 200: the horse's tail (cauda equina) may be involved: tonight.",
       "sec": "invest"
      },
      {
       "t": "CRP, if fever, cancer or weight loss",
       "tier": 1,
       "tat": 10,
       "a": "<b>3.</b>",
       "k": "key",
       "why": "No sign of pus or tumour.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Less pain",
     "q": "Less pain, but he stumbles. What do you conclude?",
     "sec": "ddx",
     "teach": "Pain gone + weakness NEW/growing = root failing: emergency within 24–48 h. Pain gone + strength good = healing. ALWAYS test strength, not only ask about pain.",
     "options": [
      {
       "t": "The nerve is failing: an MRI and a surgeon within a day or two",
       "ok": true,
       "why": "A silent nerve is not a healthy one.",
       "ref": "Sciatica chapter, ddx and scenarios; time frame STANDARD"
      },
      {
       "t": "It is healing, congratulations",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In a week the foot could stay paralysed."
      },
      {
       "t": "It is only the pregabalin",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It makes dizzy, not one big toe weak."
      },
      {
       "t": "Better shoes",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would stumble more elegantly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which root",
     "q": "Big toe and foot cannot be lifted, top of the foot numb, Achilles reflex normal. Which root?",
     "sec": "presentation",
     "teach": "L4: knee reflex, inner shin. L5: big toe up, HEEL walk, top of the foot, no reflex. S1: tiptoe, Achilles reflex, outer edge. Peroneal nerve at the knee: also foot drop, but turning INWARDS + hip sideways strong, back painless.",
     "options": [
      {
       "t": "L5: big toe up, walking on the heel, top of the foot",
       "ok": true,
       "why": "The foot tells the address.",
       "ref": "Sciatica chapter, presentation; peroneal contrast STANDARD"
      },
      {
       "t": "S1",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Then tiptoe and Achilles reflex would be missing."
      },
      {
       "t": "L2",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "L2 lifts the thigh, not the toe."
      },
      {
       "t": "The brain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would not spare the reflex and make a pain to the big toe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregabalin",
     "q": "He is on pregabalin 600 mg. What do you do with it?",
     "sec": "drugs",
     "teach": "Trials: gabapentin/pregabalin do NOT help sciatica, but make dizzy, dependent, falls. Taper over at least 1 week, slower after long use (e.g. 75–100 mg less each week), do not stop suddenly. Also no: prednisolone tablets, diazepam, long opioids. Paracetamol/NSAID short.",
     "options": [
      {
       "t": "Taper it off in steps: it does not help in sciatica, and hides that he is unsteady",
       "ok": true,
       "why": "The benefit is zero, the dizziness is not.",
       "ref": "Sciatica chapter, glance, manage, drugs and pearls; tapering STANDARD"
      },
      {
       "t": "Increase it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "600 is already the maximum."
      },
      {
       "t": "Stop it today",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Suddenly stopped it can bring restlessness and even fits."
      },
      {
       "t": "Add diazepam",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Both together can stop the breath."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His colleague",
     "q": "Colleague, 35: the same pain for two weeks, strength and urine normal. He asks for an MRI and bed rest. What do you say?",
     "sec": "scenarios",
     "teach": "No red flag: NO MRI (discs are seen in many healthy people). Stay active, walk, change posture, warmth, short NSAID. Most better in 6–12 weeks. See again 4–6 weeks + SHEET with alarm signs. Then injection/operation if still severe.",
     "options": [
      {
       "t": "No MRI for now: keep moving, and he gets a sheet with the alarm signs. Most are much better in 6–12 weeks",
       "ok": true,
       "why": "And the sheet is part of the treatment.",
       "ref": "Sciatica chapter, glance, invest, manage and scenarios"
      },
      {
       "t": "Three weeks in bed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would get weaker and take longer."
      },
      {
       "t": "MRI at once for everyone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It shows discs in healthy people, and frightens."
      },
      {
       "t": "Operation straight away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Most people heal without an operation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sheet",
     "multi": true,
     "q": "What is on the sheet: 'Come at once, also at night'? Select all.",
     "sec": "ddx",
     "teach": "Cauda equina: numb seat, urine doesn't come/runs unnoticed, stool, sex, BOTH legs. Growing weakness. Fever + back pain. Cancer known + new back pain. Not: pain when coughing.",
     "options": [
      {
       "t": "Numb when wiping, or you can't feel your urine, or can't pass it",
       "ok": true,
       "why": "Here hours decide over the bladder for life.",
       "ref": "Sciatica chapter, ddx and pearls"
      },
      {
       "t": "The foot or leg is getting weaker, or both legs are affected",
       "ok": true,
       "why": "Even if the pain is less.",
       "ref": "Sciatica chapter, ddx and scenarios"
      },
      {
       "t": "Fever with severe back pain",
       "ok": true,
       "why": "It can be pus beside the nerves.",
       "ref": "Sciatica chapter, ddx"
      },
      {
       "t": "Pain when coughing",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is usual with a disc, and no danger."
      },
      {
       "t": "Pain after a long day",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is unpleasant, but does not need a night journey."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Less pain but more weakness: the nerve is dying. MRI within a day or two.</b></li><li>Heel walk L5, tiptoe S1, knee L4.</li><li>No pregabalin, no prednisolone, no bed rest for sciatica.</li><li>Everyone gets a sheet with the alarm signs.</li></ul>"
  });

  add({
   "id": "the-red-cord-on-the-thigh-52f",
   "chapter": "superficial-thrombophlebitis",
   "chapterTitle": "Superficial vein thrombosis (superficial thrombophlebitis)",
   "title": "The red cord on the thigh",
   "teaser": "'Only a superficial vein: ointment, and back to work.' The red cord began at the knee on Monday. On Thursday it ends a hand's breadth below the groin. It climbs. Someone should take out a tape measure.",
   "specialty": "General practice / Vessels",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure to the Groin",
   "diagnosis": "Superficial vein thrombosis close to the deep veins",
   "patient": "Woman, 52 years, 78 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "88",
    "BP": "132/80",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Where the superficial vein meets the deep one, a clot needs three centimetres to become life-threatening."
   },
   "objectives": [
    {
     "t": "Know the three numbers: 5 cm, 3 cm, 45 days",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Leave out the antibiotic",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask when it comes without a reason",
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
   "intro": "<p>She has had <b>varicose veins for years</b>. Since Monday <b>a hard, red, painful cord on the inner thigh</b>. She <b>has been given an antibiotic</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, climbing?; varicose veins, pregnancy, pill, journey, plaster, drip; earlier clots, family; cancer signs: weight, blood, appetite; other places before (wandering!); breath, chest; bleeding risk, kidney; mouth ulcers (Behçet)",
       "a": "<b>Five days, climbs 5 cm a day; eight-hour bus ride a week ago; no weight loss; breath good.</b>",
       "k": "key",
       "min": 1,
       "why": "'Climbs' is the word that turns ointment into an injection.",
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
       "t": "Standing: varicose veins, mark the end of the cord with a pen, measure to the groin; calf girth of both legs; skin: area or line?; breathing",
       "a": "<b>Cord 18 cm, end marked; calves equal; redness only along the vein, no area.</b>",
       "k": "key",
       "min": 1,
       "why": "Line = vein. Area with fever = skin infection.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the WHOLE leg vein: length, distance to the mouth, deep veins, also the other leg",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clot 18 cm long, its tip 2 cm before the groin junction; deep veins free.</b>",
       "k": "key",
       "why": "In up to a quarter there is already a deep clot. Never judge by looking.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 260,000; creatinine 0.8.</b>",
       "k": "key",
       "why": "Before every blood thinner.",
       "sec": "invest"
      },
      {
       "t": "Search for cancer: only with signs, or if it wanders/returns without varicose veins",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed: varicose veins and bus journey explain it.</b>",
       "k": "key",
       "why": "Up-to-date breast and cervix checks are enough.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Only superficial",
     "q": "'Only superficial.' Why is this not true here?",
     "sec": "glance",
     "teach": "≥ 5 cm long, or climbing, above the knee: ultrasound the same/next day. Three questions: how long? how far to the junction? deep veins free?",
     "options": [
      {
       "t": "Because it is long and climbs towards the junction with the deep vein: today an ultrasound",
       "ok": true,
       "why": "Superficial is where it lies, not how harmless it is.",
       "ref": "Superficial thrombophlebitis chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "It is true: ointment",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At this speed it reaches the deep vein tomorrow."
      },
      {
       "t": "Because it is red",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Red and hot is normal with this."
      },
      {
       "t": "Because she is over 50",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The number of centimetres decides, not of years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two centimetres",
     "q": "The tip lies 2 cm before the junction. 78 kg. What does she get?",
     "sec": "manage",
     "teach": "≤ 3 cm from the junction: treat like a DEEP clot: full dose ≥ 3 months: apixaban 10 mg × 2 for 7 days, then 5 mg × 2; or enoxaparin 1 mg/kg × 2 = 80 mg.",
     "options": [
      {
       "t": "The full dose, as for a deep clot, for at least three months",
       "ok": true,
       "why": "At two centimetres one no longer bets.",
       "ref": "Superficial thrombophlebitis chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Aspirin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is too weak for a clot that climbs."
      },
      {
       "t": "Small dose for 10 days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Too little and too short for this place."
      },
      {
       "t": "Enoxaparin 800 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: she would bleed to death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Farther away",
     "q": "Another woman: 9 cm long, 12 cm away from the junction, deep veins free. What does she get?",
     "sec": "glance",
     "teach": "≥ 5 cm AND > 3 cm away: small dose for 45 DAYS: fondaparinux 2.5 mg/day, or enoxaparin 40 mg, or rivaroxaban 10 mg. In a large study: complications 5.9 → 0.9%. Under 5 cm without risks: ibuprofen gel, stocking, walking, look again in a week.",
     "options": [
      {
       "t": "A small preventive dose every day for 45 days, such as enoxaparin 40 mg",
       "ok": true,
       "why": "45 days, not 10: with too short a course it returns.",
       "ref": "Superficial thrombophlebitis chapter, glance, Bhutan note and manage; doses STANDARD"
      },
      {
       "t": "The full dose for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is more than she needs."
      },
      {
       "t": "Only a stocking",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At 9 cm this is not enough."
      },
      {
       "t": "Pull the vein today",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "In the inflamed state one rather waits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "She has had cloxacillin for two days. Go on with it?",
     "sec": "pearls",
     "teach": "Sterile inflammation around a clot: antibiotic useless. EXCEPT: at a cannula with pus, fever, shivers = infected vein: cannula out, blood culture, IV antibiotic, surgeon if pus.",
     "options": [
      {
       "t": "Stop it: there are no germs in it. It would be different with a cannula, pus and shivers",
       "ok": true,
       "why": "Red does not always mean germs.",
       "ref": "Superficial thrombophlebitis chapter, ddx and pearls; septic form STANDARD"
      },
      {
       "t": "Continue for ten days",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It brings diarrhoea, but no benefit."
      },
      {
       "t": "A stronger one",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The clot won't be impressed."
      },
      {
       "t": "Add prednisolone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Prednisolone can promote clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look further",
     "multi": true,
     "q": "What else do you talk about, and when do you look further? Select all.",
     "sec": "presentation",
     "teach": "MOVE, do not lie. Stocking if foot pulses are good. Breath/chest pain: at once. After 3+ months: treat varicose veins. Wandering/in healthy veins/again: cancer (pancreas, lung), thrombophilia, Behçet. Pregnant: enoxaparin.",
     "options": [
      {
       "t": "Walk, don't lie down, and come at once with breathlessness or chest pain",
       "ok": true,
       "why": "Lying down feeds the clot.",
       "ref": "Superficial thrombophlebitis chapter, manage; warning STANDARD"
      },
      {
       "t": "If it ever wanders or comes in healthy veins: look for cancer and clotting disease",
       "ok": true,
       "why": "A vein that wanders is a messenger.",
       "ref": "Superficial thrombophlebitis chapter, invest, scenarios"
      },
      {
       "t": "Have the varicose veins treated in some months",
       "ok": true,
       "why": "The next cord is waiting in them.",
       "ref": "Superficial thrombophlebitis chapter, presentation; timing STANDARD"
      },
      {
       "t": "Whole-body CT for everyone with a red vein",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "With varicose veins the cause is clear."
      },
      {
       "t": "Two weeks of strict bed rest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It can turn a small clot into a large one."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red cord: measure! 5 cm long, 3 cm from the junction.</b></li><li>Up to 3 cm away: full dose for 3 months. Longer than 5 cm: small dose for 45 days.</li><li>No antibiotic without pus.</li><li>Wandering cord or healthy veins: look for the cause.</li></ul>"
  });

  add({
   "id": "her-sugar-falls-at-night-only-9f",
   "chapter": "factitious-disorder",
   "chapterTitle": "Factitious disorder (imposed on self and on another)",
   "title": "It only happens when they are alone",
   "teaser": "Six admissions, eleven low sugars, all at night, all found by the same loving mother, who knows more about sugar than the ward doctor. The tests for rare diseases cost a fortune. One tube of blood, taken at the right minute, was missing.",
   "specialty": "Paediatrics / Child protection",
   "hue": 274,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Right Minute",
   "diagnosis": "Illness induced in a child by a carer (insulin)",
   "patient": "Girl, 9 years, 26 kg",
   "setting": "National referral hospital children's ward",
   "vitals": {
    "Pulse": "124",
    "BP": "104/62",
    "Temp": "36.4 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If you say your suspicion aloud too soon, the girl may be gone in the morning. If you say nothing, perhaps for ever."
   },
   "objectives": [
    {
     "t": "Save the child, and secure the proof in the same minute",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read three values together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect first, talk later",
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
   "intro": "<p>3 am: <b>cannot be woken, glucose 28 mg/dL</b>. Her mother is <b>calm, and explains to the young doctor what to do</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Quietly, from the files of ALL hospitals: when, who present, who found it; at school, at grandmother's?; brothers and sisters ill or dead; mother: job, illness, diabetes in the family (insulin in the house!); what happens when she is absent",
       "a": "<b>Never in school, never on the two weekends with her grandmother; a brother died at three 'of unknown cause'; the grandfather injects insulin at home; mother has some nurse's training.</b>",
       "k": "key",
       "min": 1,
       "why": "A loving, competent mother proves nothing: neither guilt nor innocence. The pattern counts.",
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
       "t": "After the emergency: whole skin: needle marks (belly, thighs, scalp), bruises, scars; weight curve; how does the girl behave with and without her mother?",
       "a": "<b>Three tiny dots on the thigh; growth normal; falls silent when her mother comes in.</b>",
       "k": "key",
       "min": 1,
       "why": "Write down what you SEE, with time and drawing. No guesses.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "A tube at the moment of low sugar, BEFORE glucose: insulin, C-peptide, ketones, cortisol; + drug screen for sugar tablets",
       "tier": 1,
       "tat": 2,
       "a": "<b>Insulin very high; C-peptide almost ZERO; ketones none; no tablets.</b>",
       "k": "key",
       "why": "The body always makes insulin and C-peptide together. Insulin without C-peptide: from a syringe.",
       "sec": "invest"
      },
      {
       "t": "Same tube, second laboratory, chain of names and times",
       "tier": 2,
       "tat": 20,
       "a": "<b>Confirmed.</b>",
       "k": "key",
       "why": "It can become evidence before a court. Some assays do not measure modern insulins: ask.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three in the morning",
     "q": "Glucose 28, unconscious, 26 kg. What do you do, and in which order?",
     "sec": "invest",
     "teach": "Vein → 5 mL blood into tubes (20 seconds) → at once glucose 10% 2 mL/kg = 52 mL IV, control after 5 min, then drip (injected insulin acts for hours!). No vein: glucagon 1 mg IM (from 25 kg). Label: time, name.",
     "options": [
      {
       "t": "When putting in the vein draw one tube, then at once 52 mL of glucose 10%, and check every few minutes",
       "ok": true,
       "why": "Twenty seconds that solve six admissions.",
       "ref": "Factitious disorder chapter, invest and scenarios; doses STANDARD"
      },
      {
       "t": "Glucose first, the tube tomorrow",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Tomorrow the proof is gone, for the seventh time."
      },
      {
       "t": "Wait with glucose until the laboratory answers",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Her brain is starving at this minute."
      },
      {
       "t": "520 mL of glucose 10% quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: her brain could swell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three values",
     "q": "Insulin very high, C-peptide almost zero, no ketones. What does it mean?",
     "sec": "scenarios",
     "teach": "Insulin ↑ + C-peptide ↑ = own (tumour, sugar tablets: do the screen). Insulin ↑ + C-peptide ↓ = INJECTED. Both ↓ + ketones ↑ = fasting/hormone. Hardly ever antibodies.",
     "options": [
      {
       "t": "The insulin was injected: she did not make it herself",
       "ok": true,
       "why": "Someone else must have given it to her.",
       "ref": "Factitious disorder chapter, invest and scenarios"
      },
      {
       "t": "A tumour in the pancreas",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then C-peptide would be high as well."
      },
      {
       "t": "She ate too little",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then insulin would be low and ketones high."
      },
      {
       "t": "The laboratory has made a mistake",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "So confirm it, but protect her meanwhile."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you say now",
     "q": "The mother asks: 'And, what have you found?' What do you do?",
     "sec": "pearls",
     "teach": "Child FIRST safe: never alone with her, 1:1 nurse, food/drip/syringes watched, own drugs away. Call child protection (hospital focal person, NCWC/police by law) BEFORE any confrontation. Neutral words. Talk by a prepared team, together.",
     "options": [
      {
       "t": "'We are still examining it.' And at once: a nurse at the bedside around the clock, and call the child protection team",
       "ok": true,
       "why": "First the shield, then the truth.",
       "ref": "Factitious disorder chapter, Bhutan note, manage and pearls; wording STANDARD"
      },
      {
       "t": "'You are injecting her with insulin!'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She could take the child and be gone tonight."
      },
      {
       "t": "Tell her everything kindly, and discharge both",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The child would go home with the danger."
      },
      {
       "t": "Say nothing to anyone, one can be wrong",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Then the brother was perhaps not the last."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And if I am wrong",
     "q": "What protects an innocent mother AND the child at the same time?",
     "sec": "ddx",
     "teach": "Facts, not feelings: confirmed sample, timeline (episodes × who present), second opinion, rare causes excluded once. Decision by a team, not one person. Rare diseases exist! Respect for the mother all the time.",
     "options": [
      {
       "t": "A confirmed sample, a timeline by date and people present, and a decision by a team instead of a single person",
       "ok": true,
       "why": "To take care is not to mistrust.",
       "ref": "Factitious disorder chapter, ddx, invest and manage; team decision STANDARD"
      },
      {
       "t": "My good knowledge of people",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It fails with nobody so often as here."
      },
      {
       "t": "A lie detector",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A lie detector is no medical test."
      },
      {
       "t": "Asking the child in front of her mother",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She falls silent, and may pay for it later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "The girl is safe, and has had no low sugar for ten days. What still has to be done? Select all.",
     "sec": "manage",
     "teach": "Girl: a safe home (grandmother, court), child psychologist; tell her: 'It is not your fault.' Other children in the house: check TODAY. Mother: psychiatric help (often own trauma), not alone with children. One doctor holds the threads. Adults who harm THEMSELVES: speak without shame, no trap, treat depression.",
     "options": [
      {
       "t": "Check other children in the house today, and have the brother's death reviewed",
       "ok": true,
       "why": "The danger does not live only in one bed.",
       "ref": "Factitious disorder chapter, presentation (siblings) and manage; STANDARD"
      },
      {
       "t": "Psychological help for the girl, and the sentence 'It is not your fault'",
       "ok": true,
       "why": "She is missing her mother all the same.",
       "ref": "Factitious disorder chapter, manage; child support STANDARD"
      },
      {
       "t": "Psychiatric help for the mother, who is ill as well",
       "ok": true,
       "why": "To understand is not to excuse.",
       "ref": "Factitious disorder chapter, invest and manage"
      },
      {
       "t": "Tell the story in the ward kitchen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can destroy the proceedings and the people."
      },
      {
       "t": "Go on looking for rare diseases for two years",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Further tests would now be further harm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low sugar: draw one tube at that minute, then glucose at once.</b></li><li>High insulin without C-peptide: injected.</li><li>Protect the child first, inform the child protection team, only then talk.</li><li>Facts and a team protect the child and the innocent.</li></ul>"
  });
})();
