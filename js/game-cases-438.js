/* Clinical Quest cases, set 438 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: trauma, burns and snakebite.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "fracture-tibia-open-cast-tight-compartment",
   "chapter": "fracture-adult",
   "chapterTitle": "Fractures: First Management & Open Fractures",
   "title": "More morphine, please",
   "teaser": "A 24-year-old man broke his shin in a farm-road accident near Lhuentse. There is a 3 cm wound over the bone. He was splinted with a tight full bandage. Six hours later he is begging for more morphine, although his foot is pink and has a pulse. The nurse thinks that he is 'low on pain tolerance'.",
   "specialty": "Orthopaedics",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pulse Lied",
   "diagnosis": "Open tibial fracture with acute compartment syndrome",
   "patient": "Man, 24 (60 kg)",
   "setting": "District hospital, Lhuentse",
   "vitals": {
    "Pulse": "112",
    "BP": "128/76",
    "Temp": "37.2 °C",
    "Pain": "10/10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Muscle dies after about six hours of high pressure."
   },
   "objectives": [
    {
     "t": "Recognise compartment syndrome",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the open fracture",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Transfer safely",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>Open tibial fracture in a tight bandage; <b>pain out of proportion</b>, with a normal foot pulse.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of injury, wound soil, first aid, tetanus, allergy, morphine given, numbness",
       "a": "<b>Injured 7 hours ago; soil in the wound; no antibiotic yet; last tetanus 9 years ago; no allergy; morphine 12 mg given; toes tingling.</b>",
       "k": "key",
       "min": 1,
       "why": "Rising need for morphine with tingling is an early sign; the antibiotic is already late.",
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
       "t": "Leg after opening the bandage, passive toe stretch, sensation, pulses, other injuries",
       "a": "<b>Calf tense like wood; screams on passive toe stretch; reduced feeling in the first web space; pulse present; no other injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain on passive stretch is the key sign; a pulse remains until very late.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray, two views with knee and ankle",
       "tier": 1,
       "tat": 15,
       "a": "<b>Displaced mid-shaft fracture of tibia and fibula.</b>",
       "k": "key",
       "why": "Both joints must be seen, and a displaced fracture needs fixation.",
       "sec": "invest"
      },
      {
       "t": "Hb, creatinine, potassium, CK",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 12.1; creatinine 1.0; K 4.6; CK 6,800.</b>",
       "k": "key",
       "why": "CK shows muscle injury, and potassium must be watched.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "Why is he in so much pain?",
     "sec": "presentation",
     "teach": "Compartment syndrome: pain out of proportion, pain on passive stretch, tense limb. A pulse does not exclude it, and an open wound does not decompress it (STANDARD).",
     "options": [
      {
       "t": "Acute compartment syndrome, despite a pulse and an open wound",
       "ok": true,
       "why": "Tense calf and pain on passive stretch are enough to act.",
       "ref": "Fractures chapter, emergencies"
      },
      {
       "t": "Normal fracture pain",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Well-splinted fractures hurt less, not more."
      },
      {
       "t": "Impossible, as he has a foot pulse",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The pulse is lost only when the leg is dying."
      },
      {
       "t": "Drug seeking",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This label has cost patients their legs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Act now",
     "multi": true,
     "q": "What do you do in the next minutes? Select all.",
     "sec": "manage",
     "teach": "Remove all casts and bandages to the skin, keep the limb at heart level (STANDARD), refer at once for fasciotomy. Morphine 0.1 mg/kg titrated.",
     "options": [
      {
       "t": "Split and remove every layer down to the skin",
       "ok": true,
       "why": "Tight dressings alone can cause or worsen it.",
       "ref": "Fractures chapter, emergencies"
      },
      {
       "t": "Call the surgeon for fasciotomy now, and arrange the fastest transfer",
       "ok": true,
       "why": "Only opening the compartments saves the muscle.",
       "ref": "Fractures chapter, emergencies"
      },
      {
       "t": "Raise the leg high on pillows",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "High elevation lowers blood flow to starving muscle."
      },
      {
       "t": "Ice packs and review in the morning",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "By morning the muscle will be dead."
      },
      {
       "t": "More bandage for support",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This raises the pressure further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wound",
     "q": "He has had no antibiotic. What do you give? He weighs 60 kg.",
     "sec": "drugs",
     "teach": "Open fracture: cefazolin 2 g IV 8-hourly within 1 hour (ceftriaxone 2 g if none). Grade III: add gentamicin 5 mg/kg = 300 mg. Tetanus 0.5 mL IM if none within 5 years.",
     "options": [
      {
       "t": "Cefazolin 2 g IV now and tetanus toxoid 0.5 mL IM; wash, cover with sterile saline dressing, splint",
       "ok": true,
       "why": "The antibiotic is overdue, and his last tetanus was 9 years ago.",
       "ref": "Fractures chapter, drugs"
      },
      {
       "t": "Oral amoxicillin after the wound is closed",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is too weak and too late, and the wound must not be closed."
      },
      {
       "t": "Stitch the wound shut first",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Closing soil inside invites gas gangrene."
      },
      {
       "t": "Gentamicin 3 g IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times 5 mg/kg."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Debridement time",
     "q": "The wound is contaminated with farm soil. When should it be debrided in theatre?",
     "sec": "manage",
     "teach": "Theatre debridement within 24 hours; within 12 hours for heavy contamination. Here it is done with the emergency fasciotomy.",
     "options": [
      {
       "t": "Now, with the fasciotomy; heavy contamination alone needs it within 12 hours",
       "ok": true,
       "why": "Farm soil is heavy contamination, and he is going to theatre anyway.",
       "ref": "Fractures chapter, management"
      },
      {
       "t": "Within 3 days, if the wound looks clean",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "The limit is 24 hours for any open fracture."
      },
      {
       "t": "Not needed if antibiotics are given",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Antibiotics do not clear dead tissue and soil."
      },
      {
       "t": "Only if pus appears",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "By then the bone is infected."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day two",
     "scene": "<p>After fasciotomy and fixation he becomes <b>breathless and confused</b> on day 2, with SpO₂ 84% and tiny red spots over his chest and armpits.</p>",
     "q": "What is the most likely cause?",
     "sec": "complications",
     "teach": "Fat embolism: 1–3 days after a long-bone fracture; breathlessness, confusion, petechiae (STANDARD). Treatment is oxygen and support, in HDU or ICU.",
     "options": [
      {
       "t": "Fat embolism syndrome: oxygen, critical care, supportive treatment",
       "ok": true,
       "why": "Lungs, brain and petechiae after a long-bone fracture.",
       "ref": "Fractures chapter, complications; triad STANDARD"
      },
      {
       "t": "Morphine overdose",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It slows breathing, and does not cause petechiae."
      },
      {
       "t": "Anxiety",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "SpO₂ of 84% is not anxiety."
      },
      {
       "t": "Transfusion reaction",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "He has not received any blood products."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain out of proportion + pain on passive stretch = compartment syndrome</b>, even with a pulse or an open wound.</li><li>Strip dressings to the skin, limb at heart level, fasciotomy.</li><li>Open fracture: cefazolin 2 g within 1 hour, tetanus, theatre within 24 h (12 h if soiled).</li><li>Day 1–3 confusion + hypoxia + petechiae: fat embolism.</li></ul>"
  });

  add({
   "id": "burns-40pct-bukhari-hoarse-parkland-clock",
   "chapter": "burns-adult",
   "chapterTitle": "Burns — Adults",
   "title": "The fluid clock started two hours ago",
   "teaser": "A 35-year-old woman (50 kg) was burned when kerosene was thrown on a bukhari in a closed room. Burns cover her face, both arms and the front of her trunk. Her voice is becoming hoarse. She arrives 2 hours later. SpO₂ reads 99%, and the team calls her airway 'fine'.",
   "specialty": "Emergency / Surgery",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hoarse Is Late",
   "diagnosis": "Major flame burn (40% TBSA) with inhalation injury",
   "patient": "Woman, 35 (50 kg)",
   "setting": "Emergency department, Mongar",
   "vitals": {
    "SpO2": "99% (probe)",
    "RR": "28",
    "Pulse": "128",
    "BP": "104/68"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her airway is swelling shut, and burn shock is starting."
   },
   "objectives": [
    {
     "t": "Protect the airway",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right fluid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect limbs and wounds",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>Closed-room fire: facial burns, <b>hoarse voice</b>, burns over <b>40%</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, enclosed space, smoke time, explosion, pregnancy, epilepsy, tetanus, first aid",
       "a": "<b>Burned 2 hours ago; in smoke for 5 minutes; brief blackout; headache; period last week; toothpaste applied; tetanus unknown.</b>",
       "k": "key",
       "min": 1,
       "why": "Closed room, blackout and headache suggest carbon monoxide; the clock for fluid starts at the burn.",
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
       "t": "Mouth, voice, neck, chest movement, burn depth and area, limb circulation",
       "a": "<b>Soot in the mouth, singed nose hairs, hoarse; TBSA: face 4%, both arms 18%, front of trunk 18% = 40%; left forearm burned all round, cool hand.</b>",
       "k": "key",
       "min": 1,
       "why": "Soot with hoarseness means airway burn; a circumferential burn with a cool hand threatens the limb.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas with carboxyhaemoglobin",
       "tier": 1,
       "tat": 5,
       "a": "<b>Carboxyhaemoglobin 24%; pO₂ normal; lactate 3.6.</b>",
       "k": "key",
       "why": "The probe cannot tell carbon monoxide from oxygen, so 99% was false.",
       "sec": "invest"
      },
      {
       "t": "FBC, creatinine, potassium, pregnancy test, group and save",
       "tier": 1,
       "tat": 25,
       "a": "<b>Hb 16.2 (concentrated); creatinine 1.0; K 4.4; pregnancy test negative.</b>",
       "k": "key",
       "why": "A high Hb shows plasma loss, and a baseline is needed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Airway",
     "q": "Oxygen saturation is 99% and she is talking. What about her airway?",
     "sec": "manage",
     "teach": "Hoarseness, soot, facial burns, enclosed space: early intubation by an experienced person, as swelling worsens over hours. 100% oxygen for smoke exposure.",
     "options": [
      {
       "t": "Early intubation by the most experienced person, with 100% oxygen",
       "ok": true,
       "why": "In an hour the swelling may make it impossible.",
       "ref": "Burns chapter, management"
      },
      {
       "t": "Watch her, as the saturation is 99%",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The probe is falsely normal in carbon monoxide poisoning."
      },
      {
       "t": "Intubate only when stridor starts",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Stridor means that the airway is almost closed."
      },
      {
       "t": "Dexamethasone and nebulisers",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Steroids do not stop burn swelling of the airway."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "Calculate the first fluid. 50 kg, 40% TBSA, burned 2 hours ago.",
     "sec": "drugs",
     "teach": "Parkland: 4 × 50 × 40 = 8,000 mL Ringer's lactate in 24 h. Half (4,000 mL) in the first 8 h from the burn. 2 h have passed: 4,000 ÷ 6 h ≈ 670 mL/h. Titrate to urine 0.5 mL/kg/h (25 mL/h).",
     "options": [
      {
       "t": "About 670 mL/h of Ringer's lactate for 6 hours, titrated to urine of 25 mL/h",
       "ok": true,
       "why": "Half of 8,000 mL is due within 8 hours of the burn, and 2 have gone.",
       "ref": "Burns chapter, management"
      },
      {
       "t": "500 mL/h for 8 hours from now",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "This starts the clock at arrival, so she falls behind."
      },
      {
       "t": "8,000 mL in the first 8 hours",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This doubles the volume and causes oedema and compartment syndrome."
      },
      {
       "t": "Dextrose 5% at 670 mL/h",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Dextrose does not stay in the circulation and lowers sodium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cool hand",
     "q": "Her left forearm is burned all round, leathery and painless. The hand is cool. What does it need?",
     "sec": "manage",
     "teach": "Escharotomy for circumferential full-thickness burns with limb ischaemia or restricted breathing, by trained staff. Remove rings and elevate.",
     "options": [
      {
       "t": "Escharotomy by a trained surgeon, rings off, arm raised",
       "ok": true,
       "why": "Burned skin cannot stretch, so swelling cuts off the blood.",
       "ref": "Burns chapter, management"
      },
      {
       "t": "Wait for the plastic surgeon next week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The hand would be dead within hours."
      },
      {
       "t": "Tight bandage to reduce swelling",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This would finish the blood supply."
      },
      {
       "t": "More fluid to push blood in",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Extra fluid adds to the swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do and don't",
     "multi": true,
     "q": "What else belongs in her first-day care? Select all.",
     "sec": "manage",
     "teach": "Morphine 0.1 mg/kg IV = 5 mg titrated; tetanus; keep warm; catheter; early feeding; DVT prevention. No NSAIDs. Antibiotics only for infection.",
     "options": [
      {
       "t": "Morphine 5 mg IV titrated, tetanus cover, keep her warm",
       "ok": true,
       "why": "0.1 mg/kg × 50 kg = 5 mg; large burns lose heat fast.",
       "ref": "Burns chapter, management"
      },
      {
       "t": "Urinary catheter with hourly urine, and early high-protein feeding",
       "ok": true,
       "why": "Urine guides fluid, and early feeding supports healing.",
       "ref": "Burns chapter, management"
      },
      {
       "t": "Prophylactic ceftriaxone for 7 days",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Antibiotics are only for infection, or resistant bacteria follow."
      },
      {
       "t": "Diclofenac for pain",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "NSAIDs in major burns injure the kidneys."
      },
      {
       "t": "Ice packs on the burns",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Ice deepens burns and causes hypothermia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At home",
     "scene": "<p>Next door, a <b>30-year-old</b> man with epilepsy scalds his hand (1%, blistered) at the stove. His brother reaches for toothpaste.</p>",
     "q": "What should they do?",
     "sec": "manage",
     "teach": "Cool running water for 20 minutes, no ice or toothpaste. Hand burns need assessment. Burns from fits: seizure control and stove safety.",
     "options": [
      {
       "t": "Cool running water for 20 minutes, cover with a clean dressing, come for a hand check and seizure review",
       "ok": true,
       "why": "Cooling limits depth, and burns in epilepsy show poor control.",
       "ref": "Burns chapter, first aid and populations"
      },
      {
       "t": "Toothpaste and a cloth",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Toothpaste traps heat and causes infection."
      },
      {
       "t": "Ice for 20 minutes",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Ice causes further tissue injury."
      },
      {
       "t": "Break the blisters at home and add oil",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Broken blisters and oil invite infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hoarse + soot + closed room = intubate early.</b> SpO₂ is falsely normal in carbon monoxide poisoning.</li><li>Parkland 4 × kg × %: half in 8 h <b>from the burn</b>, not from arrival; then follow urine.</li><li>A burn all round a limb with a cool hand: escharotomy.</li><li>No ice, no NSAIDs, no routine antibiotics. Tetanus, warmth, food.</li></ul>"
  });

  add({
   "id": "snakebite-krait-floor-ptosis-dawn-no-swelling",
   "chapter": "snakebite-adult",
   "chapterTitle": "Snakebite — Adults & Children",
   "title": "No bite mark, no swelling",
   "teaser": "A 19-year-old labourer in Samdrup Jongkhar slept on the floor. He woke at 4 am with belly pain and droopy eyelids. He has no bite mark or swelling, and the clinic has written 'hysteria'. He is now struggling to swallow. A tight rope is around his calf because his friend saw a black-and-white banded snake.",
   "specialty": "Emergency",
   "hue": 95,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Eyelids at Dawn",
   "diagnosis": "Neurotoxic envenoming by a krait",
   "patient": "Man, 19 (55 kg)",
   "setting": "Hospital, Samdrup Jongkhar",
   "vitals": {
    "RR": "24 shallow",
    "SpO2": "94%",
    "BP": "136/84",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Paralysis goes down from the eyelids to the breathing muscles."
   },
   "objectives": [
    {
     "t": "Recognise the krait",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Antivenom and airway",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Compare with a viper bite",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>Slept on the <b>floor</b>, woke with <b>ptosis</b>, belly pain and difficulty swallowing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Sleep place, time, snake, swallowing, double vision, bleeding, urine, drugs, first aid",
       "a": "<b>On the floor, no net; pain at 2 am; double vision; no bleeding; urine clear; no pesticide; rope for 2 hours; healer's powder.</b>",
       "k": "key",
       "min": 1,
       "why": "Sleeping on the floor with night onset is the krait pattern; no pesticide excludes organophosphate.",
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
       "t": "Lids, eye movements, neck flexion, single-breath count, limb, pupils, sweating",
       "a": "<b>Ptosis both sides; cannot lift his head; counts to 9 in one breath; limb normal under the rope; pupils normal, no sweating.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak neck and a breath count of 9 mean the breathing muscles are failing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "20-minute whole blood clotting test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clots in 20 minutes.</b>",
       "k": "key",
       "why": "This makes a haemotoxic bite unlikely; repeat 6-hourly for 24 hours.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, potassium, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>pCO₂ 49; K 4.0; creatinine 0.9.</b>",
       "k": "key",
       "why": "A rising pCO₂ is early respiratory failure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is this?",
     "sec": "presentation",
     "teach": "Sleeping on the floor = krait. Painless, almost invisible bite, no swelling; ptosis, bulbar weakness, abdominal pain, onset at night.",
     "options": [
      {
       "t": "Krait bite with neurotoxic envenoming",
       "ok": true,
       "why": "Floor sleeper, night, ptosis, no swelling.",
       "ref": "Snakebite chapter, presentation"
      },
      {
       "t": "Hysteria",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Ptosis with a weak neck cannot be made up."
      },
      {
       "t": "A dry bite",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A dry bite has no signs after 24 hours, and he is paralysed."
      },
      {
       "t": "Viper bite",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Vipers cause swelling and unclotted blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antivenom",
     "q": "What do you give for the venom?",
     "sec": "manage",
     "teach": "Antivenom 10 vials IV over 60 minutes, same dose at any weight. Premedicate: adrenaline 0.25 mL of 1:1000 SC; adrenaline IM ready. Neurotoxic: repeat 10 if worse over 2 h (max 20).",
     "options": [
      {
       "t": "10 vials IV over 60 minutes after adrenaline 0.25 mL SC, with IM adrenaline ready",
       "ok": true,
       "why": "Systemic envenoming is present, so it is given now.",
       "ref": "Snakebite chapter, section B"
      },
      {
       "t": "1 test vial, then wait",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Test doses do not predict reactions and waste time."
      },
      {
       "t": "10 vials IM into the leg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is absorbed too slowly to save his breathing."
      },
      {
       "t": "None, as there is no swelling",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Krait venom causes paralysis without swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Breathing",
     "multi": true,
     "q": "Along with antivenom, what do you do? Select all.",
     "sec": "manage",
     "teach": "Paralysis: airway and ventilation; a bag and mask can keep him alive for days. Atropine then neostigmine 0.01 mg/kg = 0.5 mg (max 0.5 mg) trial. Release the rope carefully with antivenom ready.",
     "options": [
      {
       "t": "Prepare to intubate or bag now, and stay with him",
       "ok": true,
       "why": "Antivenom does not quickly reverse krait paralysis.",
       "ref": "Snakebite chapter, section C"
      },
      {
       "t": "Trial of atropine, then neostigmine 0.5 mg",
       "ok": true,
       "why": "0.01 × 55 = 0.55 mg, capped at 0.5 mg.",
       "ref": "Snakebite chapter, drugs"
      },
      {
       "t": "Release the rope slowly once antivenom is running",
       "ok": true,
       "why": "A sudden release can flood venom into the body.",
       "ref": "Snakebite chapter, section A"
      },
      {
       "t": "Diazepam for his anxiety",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would stop his weak breathing."
      },
      {
       "t": "Cut and suck the bite",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It removes no venom and causes bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stopped breathing",
     "q": "He stops breathing before the ambulance comes. There is no ventilator. What then?",
     "sec": "manage",
     "teach": "Bag-mask ventilation can keep a patient alive for days until paralysis wears off. He may be fully conscious: talk to him.",
     "options": [
      {
       "t": "Bag him by hand in turns and transfer him, talking to him",
       "ok": true,
       "why": "Paralysis is reversible, and he may hear everything.",
       "ref": "Snakebite chapter, section C"
      },
      {
       "t": "Declare him dead: no movement, fixed eyelids",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Complete krait paralysis imitates brain death."
      },
      {
       "t": "Another 30 vials of antivenom",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "The neurotoxic maximum is 20 vials."
      },
      {
       "t": "Wait for a ventilator before moving",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Bagging works now and during the journey."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another bite",
     "scene": "<p>Next: a farmer bitten in a paddy field. His foot is swelling fast, his gums bleed, and his blood <b>does not clot at 20 minutes</b>. 10 vials have been given. At 6 hours it is <b>still unclotted</b>.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Haemotoxic: repeat 5 vials every 6 hours until clotted (max 30). No IM injections, heparin, tranexamic acid or NSAIDs. FFP only for persistent bleeding.",
     "options": [
      {
       "t": "Give 5 more vials and repeat the clotting test every 6 hours, max 30 vials",
       "ok": true,
       "why": "Unclotted at 6 hours means that venom is still active.",
       "ref": "Snakebite chapter, section B"
      },
      {
       "t": "Tranexamic acid",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is not used in venom coagulopathy."
      },
      {
       "t": "Fasciotomy for the swelling now",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Cutting before clotting is corrected can bleed him to death."
      },
      {
       "t": "Heparin for DIC",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Heparin increases the bleeding."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Slept on the floor + ptosis at dawn = krait</b>, with no mark and no swelling.</li><li>10 vials IV over 60 min, the same at any weight. Neurotoxic max 20, haemotoxic max 30.</li><li><b>Bag him: krait paralysis is reversible.</b> Fixed eyelids are not brain death.</li><li>Unclotted at 6 h: 5 more vials. No fasciotomy or IM injection until clotting is corrected.</li></ul>"
  });

  add({
   "id": "headinjury-warfarin-drunk-fine-then-pupil",
   "chapter": "headinjury-adult",
   "chapterTitle": "Head Injury — Adults",
   "title": "He's just drunk",
   "teaser": "A 58-year-old man who takes warfarin for a mechanical heart valve fell down the steps after a tshechu. He smells of ara. He was talking when he arrived, and is now snoring and hard to wake. One pupil is bigger. The note says 'let him sleep it off'.",
   "specialty": "Emergency / Neurosurgery",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Blame the Ara",
   "diagnosis": "Acute traumatic intracranial haemorrhage on warfarin with uncal herniation",
   "patient": "Man, 58 (70 kg)",
   "setting": "Emergency department, JDWNRH",
   "vitals": {
    "GCS": "7 (was 14)",
    "Pulse": "52",
    "BP": "192/104",
    "RR": "10 irregular"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain is being pushed down through the skull base."
   },
   "objectives": [
    {
     "t": "See the danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Buy time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reverse and operate",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>Head injury on <b>warfarin</b>: GCS from <b>14 to 7</b> and a <b>dilated pupil</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mechanism, time, fits, vomiting, last INR and dose, valve type, alcohol, neck pain",
       "a": "<b>Fell 8 steps 90 minutes ago; vomited twice; no fit; warfarin for a mechanical mitral valve; last INR 3.4; 4 cups of ara.</b>",
       "k": "key",
       "min": 1,
       "why": "A talk-then-deteriorate pattern on warfarin is bleeding until proven otherwise; the time matters for tranexamic acid.",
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
       "t": "GCS parts, pupils, scalp, skull base signs, limbs, neck, other bleeding",
       "a": "<b>E1 V2 M4; right pupil 6 mm and fixed; boggy right temple; left arm weak; blood pressure high with slow pulse; no other bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "A fixed pupil with opposite weakness is herniation; high BP with a slow pulse is the Cushing response.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose now",
       "tier": 1,
       "tat": 1,
       "a": "<b>112 mg/dL.</b>",
       "k": "key",
       "why": "Low glucose must be excluded in anyone with alcohol and a low GCS.",
       "sec": "invest"
      },
      {
       "t": "CT head and neck",
       "tier": 1,
       "tat": 15,
       "a": "<b>Right acute subdural 18 mm, midline shift 12 mm; cervical spine normal.</b>",
       "k": "key",
       "why": "This is large with shift, so it needs surgery at once.",
       "sec": "invest"
      },
      {
       "t": "INR, platelets, group and save",
       "tier": 1,
       "tat": 15,
       "a": "<b>INR 3.6; platelets 180,000.</b>",
       "k": "key",
       "why": "The clot will grow until the INR is corrected.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drunk?",
     "q": "What explains his state?",
     "sec": "ddx",
     "teach": "Intoxicated: treat as head-injured until proven otherwise. A blood alcohol level never explains a low GCS alone. Danger: GCS falls ≥ 2, unequal pupil, Cushing response.",
     "options": [
      {
       "t": "Expanding intracranial bleed with herniation",
       "ok": true,
       "why": "GCS fell by 7, the pupil is fixed, and the pulse is slow.",
       "ref": "Head injury chapter, danger signs"
      },
      {
       "t": "Alcohol; let him sleep",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Alcohol does not enlarge one pupil."
      },
      {
       "t": "Low blood sugar",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "His glucose is normal at 112 mg/dL."
      },
      {
       "t": "A stroke from his valve",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "He fell first and then deteriorated, with a boggy temple."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Buy time",
     "multi": true,
     "q": "What do you do in the next 10 minutes? Select all.",
     "sec": "manage",
     "teach": "Intubate at GCS ≤ 8 with spinal care. 3% saline 250 mL over 10–20 min, or mannitol 0.5–1 g/kg (35–70 g). Head up 30°. Brief hyperventilation only for herniation.",
     "options": [
      {
       "t": "Skilled intubation with neck protection; SpO₂ 94–98%, normal CO₂",
       "ok": true,
       "why": "GCS 7 cannot protect the airway.",
       "ref": "Head injury chapter, section B"
      },
      {
       "t": "3% saline 250 mL over 10–20 minutes, head up 30°",
       "ok": true,
       "why": "It shrinks the brain while theatre is prepared.",
       "ref": "Head injury chapter, section B"
      },
      {
       "t": "Dexamethasone 8 mg",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The CRASH trial found more deaths with steroids."
      },
      {
       "t": "Lower the blood pressure to 120 quickly",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "He needs that pressure to perfuse his brain."
      },
      {
       "t": "5% dextrose at maintenance",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Hypotonic fluid swells the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warfarin",
     "q": "INR is 3.6 and he has a mechanical valve. Reverse the warfarin?",
     "sec": "manage",
     "teach": "Bleeding: reverse with vitamin K and prothrombin complex (or FFP). A mechanical valve does not stop reversal of a life-threatening bleed; restart is a joint decision with cardiology (STANDARD).",
     "options": [
      {
       "t": "Yes, now: vitamin K IV and prothrombin complex, or FFP",
       "ok": true,
       "why": "The bleed kills within hours, while a valve clot takes days.",
       "ref": "Head injury chapter, section C; valve advice STANDARD"
      },
      {
       "t": "No, his valve will clot",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Without reversal he will not live to have a valve problem."
      },
      {
       "t": "Skip warfarin tonight only",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The INR would stay high for days."
      },
      {
       "t": "Start heparin instead",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Heparin would enlarge the bleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tranexamic acid",
     "q": "The injury was 90 minutes ago. Does he get tranexamic acid?",
     "sec": "manage",
     "teach": "TXA 1 g over 10 min then 1 g over 8 h within 3 h of injury, for GCS 9–15 or bleeding on CT. Least benefit with severe injury and unreactive pupils (CRASH-3), so never let it delay theatre. Mechanical valve: weigh the clot risk.",
     "options": [
      {
       "t": "It is within the 3-hour window with a CT bleed, so discuss it with the surgeon, but never delay theatre for it",
       "ok": true,
       "why": "He meets the chapter's criteria, although benefit is small once a pupil is fixed.",
       "ref": "Head injury chapter, section B (CRASH-3)"
      },
      {
       "t": "Give it at 6 hours if he is still bleeding",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "After 3 hours it may cause harm."
      },
      {
       "t": "Give 10 g to be certain",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Give it instead of surgery",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Only evacuation will relieve the pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next head",
     "scene": "<p>Next: a <b>70-year-old</b> woman on apixaban bumped her head on a door 3 hours ago. She is completely well, GCS 15.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Anticoagulated: CT within 8 hours even if well (NICE). Over 65: lower threshold. Then written advice and a responsible adult.",
     "options": [
      {
       "t": "CT head within 8 hours of the injury, even though she is well",
       "ok": true,
       "why": "Anticoagulants allow slow bleeding to appear late.",
       "ref": "Head injury chapter, section C"
      },
      {
       "t": "Send her home, as GCS is 15",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The man before her was talking too."
      },
      {
       "t": "Skull X-ray",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A skull X-ray does not show bleeding and is not recommended."
      },
      {
       "t": "Stop apixaban for ever",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "The decision follows the CT and her stroke risk."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A drunk patient with a low GCS has a head injury until CT says otherwise.</b></li><li>GCS down by 2, a big pupil, slow pulse with high BP: airway, 3% saline, theatre.</li><li>Reverse warfarin even with a mechanical valve. No steroids, no dextrose.</li><li>On an anticoagulant: CT within 8 h even if well.</li></ul>"
  });

  add({
   "id": "scaphoid-archer-normal-xray-perilunate",
   "chapter": "wrist-fractures",
   "chapterTitle": "Wrist fractures (distal radius and scaphoid)",
   "title": "The X-ray is normal",
   "teaser": "A 23-year-old archer from Paro fell on his outstretched right hand. The wrist X-ray is normal and he was told 'sprain, back to archery on Saturday'. He hurts at the base of his thumb and cannot grip his bow.",
   "specialty": "Orthopaedics",
   "hue": 45,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Snuffbox First",
   "diagnosis": "Suspected scaphoid fracture with normal first X-ray",
   "patient": "Man, 23, right-handed",
   "setting": "District hospital, Paro",
   "vitals": {
    "Pulse": "76",
    "BP": "118/72",
    "Pain": "6/10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A missed scaphoid fracture can lose its blood supply and leave a painful wrist for life."
   },
   "objectives": [
    {
     "t": "Examine for it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect and confirm",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the other wrists",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>Fall on an outstretched hand, <b>snuffbox pain</b>, and a <b>normal X-ray</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mechanism, hand, work, past injury, numbness, smoking",
       "a": "<b>Fell backwards onto the right palm; dominant hand; archer and farmer; no numbness; smokes.</b>",
       "k": "key",
       "min": 1,
       "why": "This is the classic mechanism, and smoking slows scaphoid healing.",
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
       "t": "Snuffbox, thumb compression, resisted supination, median nerve, elbow, skin",
       "a": "<b>Tender in the snuffbox, worse with the hand bent to the little finger; pain on thumb compression; median nerve normal; elbow normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Snuffbox tenderness and axial thumb pain are the scaphoid signs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Four scaphoid views",
       "tier": 1,
       "tat": 20,
       "a": "<b>No fracture seen.</b>",
       "k": "key",
       "why": "Early scaphoid views are often normal, so this does not exclude a fracture.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Your view",
     "q": "The scaphoid views are normal. What do you tell him?",
     "sec": "presentation",
     "teach": "Scaphoid X-rays are often normal at first. Snuffbox tenderness is treated as a fracture until proven otherwise.",
     "options": [
      {
       "t": "He may still have a scaphoid fracture, and he needs treatment for one until it is excluded",
       "ok": true,
       "why": "The signs outweigh an early normal X-ray.",
       "ref": "Wrist fracture chapter, tests"
      },
      {
       "t": "It is a sprain; shoot on Saturday",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A missed fracture may never heal."
      },
      {
       "t": "Distal radius fracture",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The radius is normal and not tender."
      },
      {
       "t": "No injury at all",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He cannot grip, and is tender in the snuffbox."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plan",
     "multi": true,
     "q": "What do you do today? Select all.",
     "sec": "manage",
     "teach": "Normal X-ray with suspicion: thumb spica splint; MRI (NICE first choice), or re-examine and repeat X-ray at about 1 week.",
     "options": [
      {
       "t": "Thumb spica splint",
       "ok": true,
       "why": "It protects the bone until the diagnosis is settled.",
       "ref": "Wrist fracture chapter, scaphoid"
      },
      {
       "t": "MRI if available, or re-examine and repeat the X-ray in about 1 week",
       "ok": true,
       "why": "MRI is the most accurate; repeat films show the line as bone resorbs.",
       "ref": "Wrist fracture chapter, scaphoid"
      },
      {
       "t": "Elastic bandage and keep shooting",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This moves the fracture ends apart."
      },
      {
       "t": "Review in 3 months",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "By then non-union may be established."
      },
      {
       "t": "Inject steroid into the snuffbox",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It hides pain and harms healing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Result",
     "q": "MRI shows an undisplaced fracture through the waist of the scaphoid. Treatment?",
     "sec": "manage",
     "teach": "Undisplaced: thumb spica cast up to 6–8 weeks (longer for the proximal pole), X-ray or CT to confirm union. Displaced or proximal pole: refer for fixation.",
     "options": [
      {
       "t": "Thumb spica cast for 6–8 weeks, then imaging to confirm union; stop smoking",
       "ok": true,
       "why": "This heals most undisplaced waist fractures.",
       "ref": "Wrist fracture chapter, scaphoid"
      },
      {
       "t": "Splint for 1 week",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "One week is far too short for this bone."
      },
      {
       "t": "Remove the cast when pain stops",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Pain stops before the bone unites."
      },
      {
       "t": "Fuse the wrist",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Fusion is a salvage operation for arthritis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tingling hand",
     "scene": "<p>Another man fell from a roof. His wrist is hugely swollen, his <b>thumb, index and middle fingers are numb</b>, and the lateral X-ray shows the <b>lunate tipped forward</b>.</p>",
     "q": "What is this?",
     "sec": "ddx",
     "teach": "Perilunate or lunate dislocation: high-energy injury with median nerve symptoms; lateral film shows a tipped lunate. Urgent reduction.",
     "options": [
      {
       "t": "Lunate dislocation with median nerve compression: urgent reduction and orthopaedic surgery",
       "ok": true,
       "why": "The nerve is crushed by the displaced bone.",
       "ref": "Wrist fracture chapter, differential"
      },
      {
       "t": "Carpal tunnel syndrome; night splint",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It began with an injury today, not over months."
      },
      {
       "t": "A bad sprain",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A tipped lunate is a dislocation."
      },
      {
       "t": "Scaphoid cast and review at 6 weeks",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The nerve will not survive 6 weeks of pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Older wrist",
     "scene": "<p>Next: a <b>68-year-old</b> woman slipped indoors. Her wrist looks like a <b>dinner fork</b>. The skin is intact and the median nerve is normal.</p>",
     "q": "What is the complete plan?",
     "sec": "manage",
     "teach": "Colles: reduction under haematoma block (10 mL of 1% lignocaine), splint, post-reduction X-ray, early finger movement. Low-energy fracture over 50: assess osteoporosis.",
     "options": [
      {
       "t": "Reduce under haematoma block with 10 mL of 1% lignocaine, splint, check X-ray, move fingers daily, and assess bone density",
       "ok": true,
       "why": "This treats both the wrist and the cause of the fracture.",
       "ref": "Wrist fracture chapter, distal radius and bone health"
      },
      {
       "t": "Bier's block with bupivacaine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Bupivacaine in the circulation can stop the heart."
      },
      {
       "t": "Cast only, and nothing about bones",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Her next fracture may be a hip."
      },
      {
       "t": "Cast to the fingertips for 10 weeks",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Stiff fingers follow long, full immobilisation."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Snuffbox tender + normal X-ray = scaphoid fracture until excluded.</b></li><li>Thumb spica; MRI, or repeat films at 1 week. Cast for 6–8 weeks.</li><li>Numb thumb and index with a tipped lunate: emergency.</li><li>Colles after 50: treat the wrist and the <b>bones</b>. Never bupivacaine in a Bier's block.</li></ul>"
  });
})();
