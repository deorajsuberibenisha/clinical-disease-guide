/* Clinical Quest cases, set 486 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: numbers that need a story.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "two-arms-two-pressures-23f",
   "chapter": "takayasu-arteritis",
   "chapterTitle": "Takayasu arteritis",
   "title": "Two arms, two pressures",
   "teaser": "A 23-year-old weaver's left arm tires at the loom. Her blood pressure there is perfect: 112/70. Nobody has measured the other arm.",
   "specialty": "Rheumatology / Cardiology",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure Both Arms",
   "diagnosis": "Inflammation of the aorta and its branches (Takayasu arteritis)",
   "patient": "Woman, 23 years, 47 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "112/70 left arm",
    "Pulse": "88",
    "Temp": "37.6 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her true pressure is dangerously high, and nobody knows."
   },
   "objectives": [
    {
     "t": "Compare pulses and pressures",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it by pictures, not only by blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm first, repair later",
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
   "intro": "<p>Her <b>left arm aches after ten minutes of weaving</b>. She has been <b>tired and losing weight</b> for months.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Arm on effort, legs, dizziness, sight, neck pain, fever, weight, headache, TB, pregnancy plans, periods",
       "a": "<b>Arm gives up at work, and recovers with rest; dizzy on looking up; pain along the neck; evening fever; lost 5 kg; headaches; uncle had TB; wants children.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain on use that stops with rest means too little blood, also in an arm.",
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
       "t": "Pulse and pressure in BOTH arms and in the legs, sounds over neck and belly, heart, back of the eye",
       "a": "<b>Left wrist pulse hardly there; right arm 178/104, left 112/70; rushing sound over the left collarbone and beside the navel; soft blowing murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "A gap of more than 10 is suspicious. The left arm lies, as its artery is narrow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR and CRP, blood count, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>ESR 62 mm/h; CRP 24 mg/L; creatinine 0.9 mg/dL.</b>",
       "k": "key",
       "why": "Normal values would not exclude an active disease.",
       "sec": "invest"
      },
      {
       "t": "CT or MR pictures of the aorta and branches",
       "tier": 1,
       "tat": 45,
       "a": "<b>Thick walls; left arm artery narrow over 5 cm; right kidney artery narrow.</b>",
       "k": "key",
       "why": "The kidney artery explains the high pressure.",
       "sec": "invest"
      },
      {
       "t": "TB and syphilis tests, hepatitis B, pregnancy test",
       "tier": 2,
       "tat": 40,
       "a": "<b>TB skin test positive, chest X-ray clear; the others negative.</b>",
       "k": "key",
       "why": "Needed before months of steroid.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "A young woman, weak pulse in one arm, 66 mmHg between the arms. What is it?",
     "sec": "glance",
     "teach": "Takayasu: women under 40, tired + fever, then narrow big arteries: weak pulse, pressure gap, rushing sounds.",
     "options": [
      {
       "t": "Inflammation of the aorta and its large branches",
       "ok": true,
       "why": "Age, pulse, pressure gap and wall fit together.",
       "ref": "Takayasu chapter, glance and presentation"
      },
      {
       "t": "Overwork of the arm",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not make a pulse vanish."
      },
      {
       "t": "A pinched nerve",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It gives tingling, but no gap in pressure."
      },
      {
       "t": "Hardening of arteries from fat",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "At 23 it would be very rare, without fever and ESR."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which number",
     "q": "Which blood pressure do you treat?",
     "sec": "pearls",
     "teach": "Always the highest, in the healthiest limb: right arm 178/104. Mark it on the chart.",
     "options": [
      {
       "t": "178/104, from the right arm. All later readings are taken there",
       "ok": true,
       "why": "The left number only shows what gets through a narrow pipe.",
       "ref": "Takayasu chapter, manage and pearls"
      },
      {
       "t": "112/70, as it is normal",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Her heart and brain feel 178."
      },
      {
       "t": "The mean of both, 145/87",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It exists nowhere in her body."
      },
      {
       "t": "None, as she is young",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Strokes happen in this disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What treatment do you start, at 47 kg?",
     "sec": "glance",
     "teach": "Prednisolone 40–60 mg daily (about 1 mg/kg) PLUS azathioprine or methotrexate from the start. Child wish: azathioprine, not methotrexate. TB prevention.",
     "options": [
      {
       "t": "Prednisolone about 45 mg daily with azathioprine, and preventive TB treatment",
       "ok": true,
       "why": "Steroid alone fails in many. Azathioprine fits her wish for a child.",
       "ref": "Takayasu chapter, glance and populations; TB prevention STANDARD"
      },
      {
       "t": "Prednisolone alone for two weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would flare up at once."
      },
      {
       "t": "Methotrexate, although she may become pregnant",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can harm a baby severely."
      },
      {
       "t": "Pain tablets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The wall of the artery would go on thickening."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Repair?",
     "q": "A surgeon offers to widen the narrow arteries next week. Is it the right time?",
     "sec": "pearls",
     "teach": "Not in the active phase, unless organ or life is in danger: vessels close again. Calm the disease for months first.",
     "options": [
      {
       "t": "No: first calm the inflammation, except in an emergency",
       "ok": true,
       "why": "In inflamed walls repairs close again.",
       "ref": "Takayasu chapter, scenarios and pearls"
      },
      {
       "t": "Yes, all arteries at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most would close, with great risk."
      },
      {
       "t": "Never in her life",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "In a quiet phase it can help very much."
      },
      {
       "t": "Yes, instead of tablets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It does not treat the disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "What do you watch in the next years? Select all.",
     "sec": "pearls",
     "teach": "All pulses and four-limb pressure, new pain on effort, pictures at intervals even with normal CRP, kidney values with an ACE inhibitor (danger if both kidney arteries are narrow), bones, sugar.",
     "options": [
      {
       "t": "Pulses and pressures in all limbs at each visit",
       "ok": true,
       "why": "A new difference is an early sign.",
       "ref": "Takayasu chapter, pearls"
      },
      {
       "t": "Pictures at intervals, even if CRP is normal",
       "ok": true,
       "why": "The disease can go on silently.",
       "ref": "Takayasu chapter, scenarios and pearls"
      },
      {
       "t": "Creatinine after starting an ACE inhibitor",
       "ok": true,
       "why": "With both kidney arteries narrow, kidneys can fail.",
       "ref": "Takayasu chapter, populations"
      },
      {
       "t": "Only CRP: if normal, all is well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This misses silent progress."
      },
      {
       "t": "Pregnancy at once, whatever the activity",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Plan it in a quiet phase."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young woman with fatigue or high pressure: pulse and pressure in both arms.</b></li><li>Treat the highest number.</li><li>Prednisolone plus a second drug from the start.</li><li>Normal CRP does not mean quiet. Repairs come in the quiet phase.</li></ul>"
  });

  add({
   "id": "big-spleen-good-liver-8m",
   "chapter": "portal-vein-thrombosis",
   "chapterTitle": "Portal Vein Thrombosis",
   "title": "Blood, but the liver is healthy",
   "teaser": "An eight-year-old boy suddenly vomits a bowl of blood. His spleen is large. All his liver tests are normal. As a newborn he lay for two weeks with a tube in his navel.",
   "specialty": "Paediatrics / Gastroenterology",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Blocked River",
   "diagnosis": "Old clot in the portal vein with bleeding varices",
   "patient": "Boy, 8 years, 21 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "142",
    "BP": "82/50",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Veins in his food pipe have burst, and may bleed again tonight."
   },
   "objectives": [
    {
     "t": "Read the big spleen with the good liver",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the bleeding without flooding him",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the old cause",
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
   "intro": "<p>He was well at breakfast. Then he <b>vomited a bowl of dark blood</b>. His <b>belly has always been big</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Newborn time, navel tube, infections, earlier bleeding, jaundice, tablets such as ibuprofen, school, growth, black stool",
       "a": "<b>Born early; blood infection; navel tube for 14 days; never yellow; ibuprofen for two days for a cold; black stool today.</b>",
       "k": "key",
       "min": 1,
       "why": "The navel tube and infection closed the vein years ago. Ibuprofen opened the door for bleeding.",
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
       "t": "Refill, eyes, spleen, liver, belly fluid, skin veins, bleeding places",
       "a": "<b>Refills in 4 seconds; not yellow; spleen 8 cm; liver not enlarged; no fluid; no liver marks on the skin.</b>",
       "k": "key",
       "min": 1,
       "why": "Large spleen + healthy liver: the block is before the liver.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, blood group and crossmatch",
       "tier": 1,
       "tat": 15,
       "a": "<b>Haemoglobin 6.4; platelets 68,000; white cells 2,900.</b>",
       "k": "key",
       "why": "A large spleen keeps blood cells back.",
       "sec": "invest"
      },
      {
       "t": "ALT, albumin, INR",
       "tier": 1,
       "tat": 25,
       "a": "<b>Normal; INR 1.2.</b>",
       "k": "key",
       "why": "His liver works. That is a good sign for life.",
       "sec": "invest"
      },
      {
       "t": "Doppler ultrasound",
       "tier": 1,
       "tat": 25,
       "a": "<b>Portal vein replaced by a tangle of small vessels; liver normal.</b>",
       "k": "key",
       "why": "It is the detour that has grown since he was a baby.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where is the block",
     "q": "Vomiting blood, a big spleen, and normal liver tests in a child. What is it?",
     "sec": "scenarios",
     "teach": "Portal vein blocked before the liver: big spleen + bleeding veins + good liver. Cirrhosis: poor albumin, INR, skin signs.",
     "options": [
      {
       "t": "An old clot in the portal vein, with burst veins in the food pipe",
       "ok": true,
       "why": "The blood takes a detour through thin veins.",
       "ref": "PVT chapter, presentation and scenarios"
      },
      {
       "t": "Cirrhosis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The liver works perfectly."
      },
      {
       "t": "A stomach ulcer from ibuprofen only",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not enlarge the spleen."
      },
      {
       "t": "A nosebleed he swallowed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not give a spleen of 8 cm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "Two drips, blood 10 mL/kg = 210 mL to a haemoglobin of 7–8, no overfilling, octreotide 1 µg/kg then 1 µg/kg/h, ceftriaxone, endoscopy within 12–24 h (doses STANDARD).",
     "options": [
      {
       "t": "Red cells in small steps, up to a haemoglobin of 7–8 g/dL",
       "ok": true,
       "why": "Too much blood raises the pressure in the veins again.",
       "ref": "PVT chapter, complications; target STANDARD"
      },
      {
       "t": "Octreotide 21 micrograms IV, and then a drip",
       "ok": true,
       "why": "It lowers the pressure in the burst veins. 1 × 21.",
       "ref": "PVT chapter; STANDARD"
      },
      {
       "t": "Arrange endoscopy to band the veins",
       "ok": true,
       "why": "Banding closes the source of the bleeding.",
       "ref": "PVT chapter, scenarios and manage"
      },
      {
       "t": "Ibuprofen for his pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It helped to cause the bleeding."
      },
      {
       "t": "Blood up to 14 g/dL",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would start the bleeding again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thin the blood?",
     "q": "He has a clot. Does he need a blood thinner now?",
     "sec": "glance",
     "teach": "Old closed clot with a detour + active bleeding: no. Fresh clot: yes, after the veins are checked.",
     "options": [
      {
       "t": "No: the clot is old, and he is bleeding",
       "ok": true,
       "why": "A blood thinner opens fresh clots, not old scars.",
       "ref": "PVT chapter, glance and pearls"
      },
      {
       "t": "Yes, full dose today",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With burst veins he could bleed to death."
      },
      {
       "t": "Yes, tablets for life, without a look at the veins",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The veins must be seen and treated first."
      },
      {
       "t": "Yes, aspirin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Aspirin makes his bleeding worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Long term",
     "q": "The veins have been banded. What next?",
     "sec": "manage",
     "teach": "Repeat banding until gone, propranolol in selected children, refer: a bypass (Rex shunt) can cure. No contact sport with a large spleen, no NSAIDs, vaccines (STANDARD).",
     "options": [
      {
       "t": "Band until the veins are gone, and refer him: a bypass operation may cure him",
       "ok": true,
       "why": "A healthy liver makes it possible.",
       "ref": "PVT chapter, Bhutan note and populations; bypass STANDARD"
      },
      {
       "t": "A liver transplant",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His liver is healthy. The vein is not."
      },
      {
       "t": "Remove the spleen first",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It could take away the way for the bypass, and opens the door to infection. STANDARD."
      },
      {
       "t": "Nothing more",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without follow-up he would bleed again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fresh clot",
     "q": "A man of 45 has had pancreatitis. Now: new severe pain, and a FRESH clot in the portal vein on CT. Bowel well supplied. What does he need?",
     "sec": "glance",
     "teach": "Enoxaparin 1 mg/kg every 12 hours now, warfarin (INR 2–3) for at least 6 months. Hard belly or bloody stool: surgeon at once.",
     "options": [
      {
       "t": "A full-dose blood thinner now, for at least six months, and close watch on his bowel",
       "ok": true,
       "why": "A fresh clot can still open, and may otherwise kill the bowel.",
       "ref": "PVT chapter, glance and scenarios"
      },
      {
       "t": "Watch and wait",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The clot can grow into the bowel veins."
      },
      {
       "t": "Two weeks of treatment",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At least six months are needed."
      },
      {
       "t": "Morphine only",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It hides the signs of a dying bowel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomits blood + big spleen + normal liver tests: portal vein blocked.</b></li><li>Blood only to 7–8, octreotide, band the veins.</li><li>Old clot: no blood thinner. Fresh clot: at once, for six months or more.</li><li>No ibuprofen.</li></ul>"
  });

  add({
   "id": "three-tablets-still-high-42m",
   "chapter": "primary-aldosteronism",
   "chapterTitle": "Primary aldosteronism (Conn syndrome)",
   "title": "Three tablets, and still 168",
   "teaser": "A 42-year-old man takes three pressure tablets faithfully. His pressure stays at 168/102. His legs feel weak. 'He is not taking them,' says the note.",
   "specialty": "Endocrinology / Cardiology",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Aldosterone and Renin",
   "diagnosis": "Too much aldosterone from one adrenal gland",
   "patient": "Man, 42 years, 70 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "168/102",
    "Pulse": "78",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One small gland is damaging his heart, and could be removed."
   },
   "objectives": [
    {
     "t": "Believe the patient, and look for a cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test properly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose surgery only with proof of the side",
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
   "intro": "<p>In spite of <b>three tablets</b> his pressure stays high. He has <b>cramps, weak legs</b>, and gets up at night to pass urine.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablets seen and counted, salt, ara, pain tablets, liquorice, snoring, cramps, urine, family, age at start, palpitations",
       "a": "<b>All tablets right: amlodipine, losartan, hydrochlorothiazide; salt tea three times a day; no pain tablets; father had a stroke at 45; palpitations.</b>",
       "k": "key",
       "min": 1,
       "why": "A stroke at 45 in the family is a strong hint.",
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
       "t": "Pressure in both arms, correct cuff, pulses, sounds over the belly, face and skin, legs",
       "a": "<b>Equal in both arms; no sound; no signs of too much cortisol; thighs slightly weak.</b>",
       "k": "key",
       "min": 1,
       "why": "It excludes a narrow artery and Cushing at the bedside, at least roughly.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 2.9; creatinine 1.0 mg/dL.</b>",
       "k": "key",
       "why": "It is often normal in this disease. Low gives an extra hint.",
       "sec": "invest"
      },
      {
       "t": "Morning aldosterone and renin, after potassium is corrected",
       "tier": 1,
       "tat": 45,
       "a": "<b>Aldosterone high; renin almost zero.</b>",
       "k": "key",
       "why": "With low potassium the test can be falsely normal.",
       "sec": "invest"
      },
      {
       "t": "ECG, CT of the adrenals",
       "tier": 2,
       "tat": 45,
       "a": "<b>Thick left heart; 1.4 cm lump on the left.</b>",
       "k": "key",
       "why": "A lump need not be the culprit.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suspicion",
     "q": "What makes you test aldosterone in this man?",
     "sec": "glance",
     "teach": "5–10% of all with high pressure have it. Test at best everyone once; surely: 3 drugs without success, low potassium, young, adrenal lump, AF.",
     "options": [
      {
       "t": "Three drugs without success, low potassium, and an early stroke in the family",
       "ok": true,
       "why": "Each alone would be a good reason.",
       "ref": "Primary aldosteronism chapter, glance and Bhutan note"
      },
      {
       "t": "Nothing: he is lying",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "His tablets have been counted."
      },
      {
       "t": "His weight",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "70 kg does not explain it."
      },
      {
       "t": "His age",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "42 rather speaks for a hidden cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the test",
     "q": "Potassium is 2.9. What do you do before the blood test?",
     "sec": "pearls",
     "teach": "Potassium up to about 4.0 first. Most pressure tablets may go on; stopping spironolactone-type drugs is a specialist decision.",
     "options": [
      {
       "t": "Correct potassium first",
       "ok": true,
       "why": "Low potassium presses aldosterone down, and hides the disease.",
       "ref": "Primary aldosteronism chapter, invest and pearls"
      },
      {
       "t": "Stop all pressure tablets for six weeks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At 168/102 it is dangerous, and seldom needed."
      },
      {
       "t": "Nothing: test today",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It could be falsely normal."
      },
      {
       "t": "Give salt tablets for a month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "His pressure could rise dangerously."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which side",
     "q": "CT shows a lump of 1.4 cm on the left. May the surgeon remove it?",
     "sec": "pearls",
     "teach": "CT alone picks the wrong side, or misses that both are active, in many. Vein sampling first (under 35 with clear picture: exceptions, STANDARD).",
     "options": [
      {
       "t": "Not yet: blood from both adrenal veins must show that the left one is the culprit",
       "ok": true,
       "why": "A harmless lump is common, and the true source may be on the right.",
       "ref": "Primary aldosteronism chapter, manage and pearls"
      },
      {
       "t": "Yes, a lump is proof",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He could lose the wrong gland."
      },
      {
       "t": "Yes, remove both",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He would need hormones for life."
      },
      {
       "t": "A needle sample of the lump",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It gives no answer here, and is dangerous before other tests."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No surgery",
     "q": "His cousin has the same disease, from both glands. What is the treatment?",
     "sec": "manage",
     "teach": "Spironolactone 12.5–25 mg, up slowly to 50–100 (doses STANDARD). Check potassium and creatinine after 1 and 4 weeks. Less salt.",
     "options": [
      {
       "t": "Spironolactone in small steps, less salt, and checks of potassium",
       "ok": true,
       "why": "It blocks exactly this hormone, and is cheap.",
       "ref": "Primary aldosteronism chapter, manage and Bhutan note; dose STANDARD"
      },
      {
       "t": "Remove both glands",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It creates a new lifelong disease."
      },
      {
       "t": "A fourth and fifth ordinary tablet",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They pass by the true cause, aldosterone."
      },
      {
       "t": "Potassium tablets only",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They leave pressure and heart damage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On spironolactone",
     "multi": true,
     "q": "What do you tell the cousin, and what do you check? Select all.",
     "sec": "scenarios",
     "teach": "Potassium can rise too high, above all with losartan or kidney disease. Breast pain in men: eplerenone. Not in pregnancy. No salt substitute with potassium.",
     "options": [
      {
       "t": "Blood test for potassium after one week, and again after four",
       "ok": true,
       "why": "It can rise dangerously with losartan.",
       "ref": "Primary aldosteronism chapter, manage; times STANDARD"
      },
      {
       "t": "Tell him that breasts may swell or hurt, and that another drug exists",
       "ok": true,
       "why": "Otherwise he stops it silently.",
       "ref": "Primary aldosteronism chapter, scenarios"
      },
      {
       "t": "Stop the potassium tablets when spironolactone works",
       "ok": true,
       "why": "Both together can be too much. STANDARD.",
       "ref": "Primary aldosteronism chapter, manage; STANDARD"
      },
      {
       "t": "Eat many bananas and salt substitute",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Potassium could climb too high."
      },
      {
       "t": "No checks are needed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "High potassium gives no warning."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High pressure in spite of three drugs, or low potassium: aldosterone and renin.</b></li><li>Correct potassium before the test.</li><li>CT is no proof of the side.</li><li>One gland: surgery. Both: spironolactone.</li></ul>"
  });

  add({
   "id": "six-litres-a-day-27m",
   "chapter": "diabetes-insipidus",
   "chapterTitle": "Diabetes insipidus (AVP deficiency and AVP resistance)",
   "title": "Never keep water from him",
   "teaser": "Two days after a head injury a 27-year-old man passes six litres of water-clear urine. 'He drinks too much,' says someone, and takes the jug away.",
   "specialty": "Endocrinology / Neurosurgery",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Give Him Water",
   "diagnosis": "Lack of the water-saving hormone after head injury (AVP deficiency, diabetes insipidus)",
   "patient": "Man, 27 years, 64 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Pulse": "112",
    "BP": "100/62",
    "Temp": "37.0 °C",
    "Glucose": "98 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without water his brain dries out within hours."
   },
   "objectives": [
    {
     "t": "Measure before you judge",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give water, and the missing hormone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the opposite danger",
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
   "intro": "<p>He is <b>terribly thirsty</b>, and fills bottle after bottle with <b>clear urine</b>. He is getting <b>confused</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, litres in and out, night, cold water, injury, sugar, lithium, sight, mood, drips given",
       "a": "<b>Began on day 2 after the accident; 6.2 litres out, 3 litres in; asks for iced water; no diabetes; no lithium; sight normal; 0.9% saline 2 litres.</b>",
       "k": "key",
       "min": 1,
       "why": "A sudden start after a head injury points to the pituitary.",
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
       "t": "Mouth, skin folds, mind, sight fields, clear fluid from the nose, weight",
       "a": "<b>Tongue like leather; restless; fields full; no fluid from the nose; 3 kg lighter than on admission.</b>",
       "k": "key",
       "min": 1,
       "why": "3 kg = about 3 litres of water lost.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium and blood concentration",
       "tier": 1,
       "tat": 20,
       "a": "<b>Sodium 156; osmolality 324.</b>",
       "k": "key",
       "why": "Too much drinking would make sodium LOW.",
       "sec": "invest"
      },
      {
       "t": "Urine concentration",
       "tier": 1,
       "tat": 20,
       "a": "<b>88 mOsm/kg: almost water.</b>",
       "k": "key",
       "why": "With dry blood the urine should be thick. The kidney has no order to save water.",
       "sec": "invest"
      },
      {
       "t": "Glucose, calcium, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "It excludes the common other causes of much urine.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drinks too much?",
     "q": "Sodium 156 with urine like water. Does he drink too much?",
     "sec": "ddx",
     "teach": "Sodium HIGH + thin urine = loses water. Sodium low-normal + thin urine = drinks too much.",
     "options": [
      {
       "t": "No: he loses water, as the hormone that saves it is missing",
       "ok": true,
       "why": "Drinking would only push sodium down.",
       "ref": "DI chapter, ddx and scenarios"
      },
      {
       "t": "Yes: take the jug away",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Without water he could die within a day."
      },
      {
       "t": "He has sugar disease",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "His glucose is 98 mg/dL: normal."
      },
      {
       "t": "His kidneys recover, all is well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then sodium would not climb to 156."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What do you give now?",
     "sec": "manage",
     "teach": "Water to drink freely; if confused 5% glucose or 0.45% saline by drip. Desmopressin 1–2 µg SC/IV (STANDARD). Lower sodium by at most 10 mmol/L in 24 h (STANDARD).",
     "options": [
      {
       "t": "Water as he likes, a drip of 5% glucose or half-strength saline, and desmopressin 1–2 micrograms",
       "ok": true,
       "why": "It replaces the water, and stops the loss.",
       "ref": "DI chapter, manage and scenarios; dose STANDARD"
      },
      {
       "t": "0.9% saline only, four litres",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It holds more salt than his kidney can leave behind in this state."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It drives out still more water."
      },
      {
       "t": "Desmopressin 20 micrograms by vein",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times the dose would hold water for a day, and make his brain swell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other side",
     "q": "Desmopressin works. Next day the nurse runs four litres of 5% glucose as yesterday. What can happen?",
     "sec": "complications",
     "teach": "Now the kidney holds everything: sodium falls, fits, brain swelling. After each dose: less fluid, sodium every 4–6 h, next dose only when much thin urine returns.",
     "options": [
      {
       "t": "Water stays in the body, sodium crashes, and he has fits",
       "ok": true,
       "why": "Drug and drip must be matched every few hours.",
       "ref": "DI chapter, complications and manage; schedule STANDARD"
      },
      {
       "t": "Nothing: he needs fluid",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The need has changed since the dose."
      },
      {
       "t": "His sugar disease gets worse",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He has no sugar disease at all."
      },
      {
       "t": "His urine turns blue",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The drug does not colour the urine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "What do you write on tonight's ward order? Select all.",
     "sec": "populations",
     "teach": "Fluid in and out every hour, sodium every 4–6 h, weight daily, thirst believed, jug in reach, call at > 250 mL/h of urine for 2 h (STANDARD).",
     "options": [
      {
       "t": "Fluid in and out, every hour",
       "ok": true,
       "why": "It shows the change before the blood does.",
       "ref": "DI chapter, populations"
      },
      {
       "t": "Sodium every four to six hours",
       "ok": true,
       "why": "It can swing by 10 in a night.",
       "ref": "DI chapter, populations; interval STANDARD"
      },
      {
       "t": "Water always within his reach",
       "ok": true,
       "why": "His thirst is the best regulator while he is awake.",
       "ref": "DI chapter, manage and pearls"
      },
      {
       "t": "No drinks after eight",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die of thirst in hospital."
      },
      {
       "t": "Desmopressin every hour by the clock",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is given by urine and sodium, not by the clock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two others",
     "q": "A woman on lithium for years passes five litres. A man drinks eight litres, with a sodium of 131. Does desmopressin help them?",
     "sec": "scenarios",
     "teach": "Lithium: the kidney does not hear the hormone. Check level, talk to psychiatry, thiazide. Drinks too much: desmopressin is dangerous, less water, help for the mind.",
     "options": [
      {
       "t": "No: her kidneys no longer hear the hormone, and for him it would be dangerous",
       "ok": true,
       "why": "Same bottles, three diseases.",
       "ref": "DI chapter, scenarios and pearls"
      },
      {
       "t": "Yes, both",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He could have fits from low sodium."
      },
      {
       "t": "Only him",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He is the one it could kill."
      },
      {
       "t": "Stop lithium at once without asking anyone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Speak with psychiatry first: a severe relapse threatens."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Much clear urine + high sodium: he LOSES water. Give it back.</b></li><li>Desmopressin in small doses, by urine and sodium.</li><li>After the dose: less fluid, or sodium crashes.</li><li>Low sodium + much drinking: never desmopressin.</li></ul>"
  });

  add({
   "id": "low-count-before-the-birth-29f",
   "chapter": "thrombocytopenia-pregnancy",
   "chapterTitle": "Thrombocytopenia in pregnancy",
   "title": "Three women, three low counts",
   "teaser": "Three pregnant women have low platelets: 98, 34 and 62 thousand. One needs nothing, one needs tablets, and one must give birth tonight.",
   "specialty": "Obstetrics / Haematology",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Same Number, Other Story",
   "diagnosis": "Immune thrombocytopenia in pregnancy",
   "patient": "Woman, 29 years, 58 kg, 15 weeks pregnant",
   "setting": "Regional hospital antenatal clinic",
   "vitals": {
    "BP": "110/68",
    "Pulse": "82",
    "Temp": "36.7 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The time in pregnancy and the pressure tell which disease it is."
   },
   "objectives": [
    {
     "t": "Read number, week and pressure together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat only who needs it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the birth, and think of the baby",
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
   "intro": "<p>She is <b>15 weeks pregnant</b>, feels well, and has <b>many small bruises</b>. Her platelets are <b>34 thousand</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Count before pregnancy, bleeding, gums, periods, tablets, fever, joints, earlier losses, HIV, family, herbs",
       "a": "<b>96 thousand two years ago; heavy periods since her youth; gums bleed; no fever; no losses; no tablets; no herbs.</b>",
       "k": "key",
       "min": 1,
       "why": "Low already before the pregnancy: it is not caused by it.",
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
       "t": "Skin, mouth, spleen, nodes, pressure, liver area, reflexes",
       "a": "<b>Tiny red dots on the shins; spleen not felt; no nodes; pressure normal; no pain on the right.</b>",
       "k": "key",
       "min": 1,
       "why": "A large spleen or nodes would point to another disease.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood film",
       "tier": 1,
       "tat": 15,
       "a": "<b>Really few platelets, some large; red and white cells normal; no clumps, no broken cells.</b>",
       "k": "key",
       "why": "Clumps would mean a false alarm. Broken cells would mean a deadly emergency.",
       "sec": "invest"
      },
      {
       "t": "Liver tests, LDH, creatinine, clotting, urine protein",
       "tier": 1,
       "tat": 25,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "It excludes HELLP.",
       "sec": "invest"
      },
      {
       "t": "HIV, hepatitis C, clotting antibodies",
       "tier": 2,
       "tat": 30,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Test in every case.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First woman",
     "q": "34 thousand at 15 weeks, normal pressure, normal film. What is it?",
     "sec": "glance",
     "teach": "Under 50 or early: not the harmless form. Low before pregnancy + clean film = ITP.",
     "options": [
      {
       "t": "Immune thrombocytopenia (ITP)",
       "ok": true,
       "why": "It is early, very low, and was low before.",
       "ref": "Thrombocytopenia in pregnancy chapter, glance and scenarios"
      },
      {
       "t": "The harmless fall of late pregnancy",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That one comes late, and stays above 70."
      },
      {
       "t": "HELLP",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Pressure, liver and LDH are normal, and it is too early."
      },
      {
       "t": "A laboratory error",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The film shows no clumps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat her?",
     "q": "She has dots, but no bleeding. Do you treat at 34 thousand?",
     "sec": "manage",
     "teach": "Treat with bleeding, under 20–30, or before birth. At 34 without bleeding: watch every 2–4 weeks, with haematology; low-dose prednisolone if it falls (limits STANDARD).",
     "options": [
      {
       "t": "Close checks with the blood specialist, and prednisolone if she bleeds or falls under 30",
       "ok": true,
       "why": "Each week without steroid spares her sugar, pressure and bones.",
       "ref": "Thrombocytopenia in pregnancy chapter, manage; limits STANDARD"
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This disease does not call for it at all."
      },
      {
       "t": "Platelets by drip every week",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They are destroyed within hours."
      },
      {
       "t": "Remove her spleen now",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is a last step, and rarely done in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Second woman",
     "q": "36 weeks, 98 thousand, normal pressure and tests, normal before. What does she need?",
     "sec": "glance",
     "teach": "Harmless fall: late, above 70–80, normal before, no signs. Repeat in 1–2 weeks. Spinal allowed. Gone after birth.",
     "options": [
      {
       "t": "Nothing but another count in one to two weeks",
       "ok": true,
       "why": "It is the commonest and harmless form.",
       "ref": "Thrombocytopenia in pregnancy chapter, glance and scenarios"
      },
      {
       "t": "Prednisolone",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She would get only its harm."
      },
      {
       "t": "A caesarean tomorrow",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is no reason for it."
      },
      {
       "t": "No spinal under any condition",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "At 98, stable, it is allowed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Third woman",
     "q": "34 weeks, 62 thousand, BP 166/112, pain under the right ribs, ALT 290. What now?",
     "sec": "scenarios",
     "teach": "HELLP: magnesium 4 g, lower the pressure, steroid for the baby's lungs without waiting for it, birth soon.",
     "options": [
      {
       "t": "HELLP: magnesium, lower the pressure, and give birth tonight",
       "ok": true,
       "why": "Her liver and brain are in danger.",
       "ref": "Thrombocytopenia in pregnancy chapter, scenarios"
      },
      {
       "t": "ITP: prednisolone, and see in a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She could be dead by then."
      },
      {
       "t": "Heartburn tablets",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The pain comes from the liver."
      },
      {
       "t": "Platelets, and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Only the birth ends the disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Birth plan",
     "multi": true,
     "q": "The first woman is now 36 weeks, with 41 thousand. What do you plan? Select all.",
     "sec": "glance",
     "teach": "Goal 50 or more for birth, 70–80 for a spinal: prednisolone or immunoglobulin 1–2 weeks before. No vacuum, no scalp needle. Baby: cord count, and again on days 2–5. No ibuprofen.",
     "options": [
      {
       "t": "Raise the count to at least 50 thousand before birth",
       "ok": true,
       "why": "Steroid or immunoglobulin need days to work.",
       "ref": "Thrombocytopenia in pregnancy chapter, glance and manage"
      },
      {
       "t": "Birth in a hospital with platelets and a children's team",
       "ok": true,
       "why": "Bleeding of mother and baby is possible.",
       "ref": "Thrombocytopenia in pregnancy chapter, Bhutan note"
      },
      {
       "t": "Count the baby's platelets at birth, and on days 2–5",
       "ok": true,
       "why": "The lowest point comes after some days.",
       "ref": "Thrombocytopenia in pregnancy chapter, glance and pearls"
      },
      {
       "t": "Vacuum to shorten the birth",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The baby could bleed into the head."
      },
      {
       "t": "A caesarean only because of ITP",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The birth canal is safe for ITP."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low platelets in pregnancy: which week, how low, which pressure?</b></li><li>Late, over 70, well: harmless.</li><li>Early or under 50: ITP. High pressure or liver pain: HELLP, deliver.</li><li>Birth: 50 or more. Spinal: 70–80. Check the baby on days 2–5.</li></ul>"
  });
})();
