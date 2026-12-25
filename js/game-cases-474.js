/* Clinical Quest cases, set 474 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the hour that decides.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "under-the-beam-29m",
   "chapter": "crush-syndrome",
   "chapterTitle": "Crush injury and crush syndrome",
   "title": "Do not lift the beam yet",
   "teaser": "A 29-year-old man's legs have been under a beam for six hours after a landslide. He talks and jokes. The rescuers are ready to lift. 'Wait,' you say.",
   "specialty": "Emergency / Disaster",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before You Lift",
   "diagnosis": "Crush syndrome",
   "patient": "Man, 29 years, 65 kg",
   "setting": "Landslide on the highway, then district hospital",
   "vitals": {
    "Pulse": "108",
    "BP": "110/70",
    "SpO2": "97%",
    "Temp": "35.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "When the weight comes off, poison from dead muscle rushes to his heart."
   },
   "objectives": [
    {
     "t": "Prepare before the release",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the potassium",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the kidneys, and watch the limb",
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
   "intro": "<p>Both his legs have been <b>under a beam for six hours</b>. He is <b>awake, and jokes with the rescuers</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time trapped, which parts, feeling, urine, drink, other pain, breath, illness, medicines, tetanus",
       "a": "<b>Six hours; both thighs; legs numb; no urine since morning; no chest or belly pain; healthy; tetanus unknown.</b>",
       "k": "key",
       "min": 1,
       "why": "More than one hour under a heavy weight is enough for danger.",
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
       "t": "What you can reach: airway, chest, belly, pelvis, arms, veins; then the legs after release",
       "a": "<b>Chest and belly normal; good arm veins; after release the legs are pale, swollen and hard, although the foot pulses are present.</b>",
       "k": "key",
       "min": 1,
       "why": "A pulse in the foot does not prove that the muscle lives.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart monitor, during and after the release",
       "tier": 1,
       "tat": 1,
       "a": "<b>Normal before. Ten minutes after: tall, pointed T waves.</b>",
       "k": "key",
       "why": "The monitor sees the potassium before the laboratory does.",
       "sec": "invest"
      },
      {
       "t": "Potassium, CK, creatinine, calcium",
       "tier": 1,
       "tat": 25,
       "a": "<b>Potassium 7.1; CK 86,000 U/L; creatinine 2.0 mg/dL; calcium 1.8 mmol/L.</b>",
       "k": "key",
       "why": "Dead muscle gives out potassium and takes up calcium.",
       "sec": "invest"
      },
      {
       "t": "Urine strip",
       "tier": 1,
       "tat": 5,
       "a": "<b>Blood strongly positive, no red cells; cola colour.</b>",
       "k": "key",
       "why": "Muscle pigment, which can block the kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the lift",
     "multi": true,
     "q": "What do you do before the beam is lifted? Select all.",
     "sec": "manage",
     "teach": "Drip in the arm, normal saline about 1 litre an hour, heart monitor, calcium ready, pain relief. But do not hold up the rescue if the place is unsafe.",
     "options": [
      {
       "t": "Start normal saline, about 1 litre an hour",
       "ok": true,
       "why": "It thins the poison, and keeps the kidneys working.",
       "ref": "Crush syndrome chapter, manage"
      },
      {
       "t": "Put on a heart monitor, and draw up calcium",
       "ok": true,
       "why": "The dangerous minutes come right after the release.",
       "ref": "Crush syndrome chapter, manage and scenarios"
      },
      {
       "t": "Give pain relief: morphine or ketamine in small steps",
       "ok": true,
       "why": "Pain returns with the blood.",
       "ref": "Crush syndrome chapter, drugs"
      },
      {
       "t": "Ringer's lactate, as fast as possible",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It contains potassium, and his is about to rise."
      },
      {
       "t": "Lift at once, and think later",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "People have died minutes after a cheerful rescue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ten minutes later",
     "q": "Tall T waves appear, and he feels faint. What do you give first?",
     "sec": "manage",
     "teach": "Calcium gluconate 10%, 30 mL IV over 10 minutes (UK Kidney Association 2026). Then insulin with glucose, and salbutamol. Potassium 7.1 confirms it.",
     "options": [
      {
       "t": "Calcium gluconate IV now, then insulin with glucose, and salbutamol",
       "ok": true,
       "why": "Calcium shields the heart in minutes. The others move potassium into the cells.",
       "ref": "Crush syndrome chapter, manage; dose STANDARD"
      },
      {
       "t": "Wait for the potassium result",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The ECG has already told you."
      },
      {
       "t": "Adrenaline 1 mg IV",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That dose is for a stopped heart. His is beating."
      },
      {
       "t": "Potassium, since muscle has lost it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His blood already has far too much of it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kidneys",
     "q": "What is the goal of the fluid after his rescue?",
     "sec": "manage",
     "teach": "Saline to keep urine about 200–300 mL an hour. If no urine comes in spite of good filling: stop the flood, and arrange dialysis.",
     "options": [
      {
       "t": "Urine of about 200–300 mL an hour, guided by a chart",
       "ok": true,
       "why": "It washes the muscle pigment out.",
       "ref": "Crush syndrome chapter, manage"
      },
      {
       "t": "As little fluid as possible",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Muscle pigment would block the kidneys."
      },
      {
       "t": "Ten litres, even if no urine comes",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His lungs would fill with water."
      },
      {
       "t": "Bicarbonate for everyone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is no longer advised as a routine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The leg",
     "q": "The left calf is hard as wood. Moving his toes hurts terribly. The foot pulse is present. What now?",
     "sec": "scenarios",
     "teach": "Compartment syndrome: measure if you can, surgeon now. Muscle dies in about 6 hours (STANDARD). A pulse does not exclude it.",
     "options": [
      {
       "t": "Loosen everything, and call the surgeon at once",
       "ok": true,
       "why": "The pressure is above that of the small vessels, not of the artery.",
       "ref": "Crush syndrome chapter, scenarios"
      },
      {
       "t": "The pulse is there, so it is safe",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The pulse goes last. This error costs legs."
      },
      {
       "t": "Raise the leg high, and use ice",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It lowers the blood flow still more."
      },
      {
       "t": "A tight bandage for the swelling",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It adds pressure to a leg already too tight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Many victims",
     "q": "Three trapped people, one bag of saline, one monitor. Who gets them first?",
     "sec": "glance",
     "teach": "Whoever is about to be freed after more than one hour under a heavy weight. Others are prepared next. Do not delay a rescue from a deadly place.",
     "options": [
      {
       "t": "The one about to be released after hours under a heavy weight",
       "ok": true,
       "why": "The danger comes at the moment of release.",
       "ref": "Crush syndrome chapter, glance and Bhutan note"
      },
      {
       "t": "The one who shouts loudest",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Quiet people may be in greater danger."
      },
      {
       "t": "The one with a cut finger",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A cut finger can safely wait."
      },
      {
       "t": "Nobody, until a doctor arrives from the capital",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The rescue will not wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Trapped more than an hour: drip and monitor before you lift.</b></li><li>Normal saline. No Ringer's lactate.</li><li>Tall T waves: calcium first.</li><li>A foot pulse does not exclude a dying calf.</li></ul>"
  });

  add({
   "id": "thrown-from-the-truck-38m",
   "chapter": "pelvic-fractures",
   "chapterTitle": "Pelvic ring fractures and pelvic haemorrhage",
   "title": "The sheet that saves lives",
   "teaser": "A 38-year-old man was thrown from a truck. He is pale, with no wound that bleeds, and one leg looks shorter. A student presses his hips to 'test' them.",
   "specialty": "Trauma / Orthopaedics",
   "hue": 5,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Folded Sheet",
   "diagnosis": "Unstable pelvic fracture with hidden bleeding",
   "patient": "Man, 38 years, 68 kg",
   "setting": "District hospital on the national highway",
   "vitals": {
    "BP": "78/48",
    "Pulse": "138",
    "SpO2": "95%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The pelvis can hide litres of blood."
   },
   "objectives": [
    {
     "t": "Think of the pelvis in shock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bind it at the right height",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid three harmful acts",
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
   "intro": "<p>He was <b>thrown from a truck</b> 45 minutes ago. He is <b>grey and sweating</b>, and there is no blood to be seen.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speed, pain, legs, passing urine, blood thinners, time, treatment so far",
       "a": "<b>High speed; pain deep in the groin and back; cannot move his legs for pain; has not passed urine; no blood thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "High energy and shock without a visible wound: suspect chest, belly, pelvis and thighs.",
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
       "t": "Look, do not press: hips, leg length, skin between the legs, penis tip, rectum, chest, belly",
       "a": "<b>Left leg shorter and turned out; bruise between the legs; a drop of blood at the penis tip; chest equal; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "The drop of blood means that the urine passage may be torn.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bedside ultrasound of chest and belly",
       "tier": 1,
       "tat": 3,
       "a": "<b>No blood in the belly or chest.</b>",
       "k": "key",
       "why": "That leaves the pelvis as the source.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the pelvis",
       "tier": 1,
       "tat": 10,
       "a": "<b>Opened at the front by 5 cm, broken at the back.</b>",
       "k": "key",
       "why": "An 'open book': the space for bleeding has grown.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, group and match",
       "tier": 1,
       "tat": 20,
       "a": "<b>9.8 g/dL; four units being prepared.</b>",
       "k": "key",
       "why": "It will fall further as he bleeds and is filled.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop the student",
     "q": "The student is about to press the hips a second time. Why do you stop them?",
     "sec": "pearls",
     "teach": "Never spring the pelvis: it breaks the clot and restarts the bleeding. Look, bind, X-ray.",
     "options": [
      {
       "t": "Pressing can tear the clot off, and start the bleeding again",
       "ok": true,
       "why": "The X-ray gives the answer without harm.",
       "ref": "Pelvic fracture chapter, glance and pearls"
      },
      {
       "t": "It is painful, but useful",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is dangerous, and tells you little."
      },
      {
       "t": "It should be done by three people",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "More hands only do more harm."
      },
      {
       "t": "It should be done after the X-ray",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "There is no reason to do it at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bind",
     "q": "You have no pelvic binder, only a bed sheet. Where does it go?",
     "sec": "glance",
     "teach": "Centre it over the bony points at the top of the thighs (trochanters), not over the hip crests. Knees together. Tie firmly.",
     "options": [
      {
       "t": "Round the hips, at the bony points on the top of the thighs, tied firmly",
       "ok": true,
       "why": "At that height it closes the ring.",
       "ref": "Pelvic fracture chapter, glance, pearls and Bhutan note"
      },
      {
       "t": "Round the waist",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is too high, and can open the pelvis further."
      },
      {
       "t": "Round the knees only",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It helps a little, but does not close the ring."
      },
      {
       "t": "No sheet: wait for the real binder",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It is four hours away, and he is bleeding now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Give",
     "multi": true,
     "q": "What else does he need in the first half hour? Select all.",
     "sec": "manage",
     "teach": "Blood early, tranexamic acid 1 g (within 3 hours), warmth, call the surgeon. Still unstable: packing with outside fixation, or closing the artery by catheter.",
     "options": [
      {
       "t": "Blood, with little salt water",
       "ok": true,
       "why": "He is losing blood, not water.",
       "ref": "Pelvic fracture chapter, manage"
      },
      {
       "t": "Tranexamic acid 1 g IV over 10 minutes",
       "ok": true,
       "why": "It is only 45 minutes since the injury.",
       "ref": "Pelvic fracture chapter, manage; dose from the trauma chapter"
      },
      {
       "t": "Warm blankets, and an early call to the referral hospital",
       "ok": true,
       "why": "Cold blood does not clot, and the road is long.",
       "ref": "Pelvic fracture chapter, Bhutan note"
      },
      {
       "t": "Enoxaparin now, against leg clots",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Only when the bleeding has stopped."
      },
      {
       "t": "Make him walk to check stability",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Standing would open the pelvis, and he could bleed to death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The catheter",
     "q": "He has blood at the tip of the penis, and cannot pass urine. What do you do?",
     "sec": "scenarios",
     "teach": "No catheter through the penis. X-ray with dye first, or a tube through the belly wall, by the urology or surgical team.",
     "options": [
      {
       "t": "No catheter through the penis: ask the surgeon for a dye X-ray or a tube through the belly wall",
       "ok": true,
       "why": "A half-torn passage could be torn through completely.",
       "ref": "Pelvic fracture chapter, scenarios and pearls"
      },
      {
       "t": "Push a catheter gently",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Even gentle pushing can complete the tear."
      },
      {
       "t": "Use a bigger catheter",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would do still more damage."
      },
      {
       "t": "Give much fluid until he can pass urine",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The passage is torn, and the bladder would swell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 81 slipped in her kitchen. X-ray: a small crack in the front of the pelvis. She is stable. What is the best plan?",
     "sec": "scenarios",
     "teach": "Low-energy crack: pain relief, stand and walk early, falls review, bone treatment (vitamin D, calcium, alendronate). No binder. Pain at the back: look for a sacral crack by CT.",
     "options": [
      {
       "t": "Good pain relief, walking within a day or two, and treatment of weak bones",
       "ok": true,
       "why": "Bed rest kills more old people than this crack.",
       "ref": "Pelvic fracture chapter, scenarios and manage"
      },
      {
       "t": "Six weeks in bed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Clots, pneumonia and lost muscle would follow."
      },
      {
       "t": "A tight binder for a month",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is for unstable bleeding pelves."
      },
      {
       "t": "Immediate surgery",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It heals without surgery."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Shock with no visible bleeding: think of the pelvis, and bind it.</b></li><li>A folded sheet at the top of the thighs, not at the waist.</li><li>Do not press the pelvis. No catheter with blood at the tip.</li><li>Blood, tranexamic acid, warmth, transfer.</li></ul>"
  });

  add({
   "id": "stiff-as-iron-26m",
   "chapter": "neuroleptic-malignant-syndrome",
   "chapterTitle": "Neuroleptic malignant syndrome (NMS)",
   "title": "Stiff as an iron rod",
   "teaser": "A 26-year-old man was given injections for four days because he was agitated. Today he is silent, burning hot, and his arm bends like a lead pipe.",
   "specialty": "Psychiatry / Critical care",
   "hue": 270,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop the Injection",
   "diagnosis": "Neuroleptic malignant syndrome",
   "patient": "Man, 26 years, 60 kg",
   "setting": "Psychiatry ward",
   "vitals": {
    "Temp": "40.1 °C",
    "Pulse": "136",
    "BP": "168/98",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His muscles are breaking down and will block his kidneys."
   },
   "objectives": [
    {
     "t": "See a drug poisoning, not a worse psychosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop, cool, fill, and watch",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Separate it from its look-alikes",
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
   "intro": "<p>On day four of <b>calming injections</b> he is <b>burning hot, silent and rigid</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "All drugs and doses, start dates, other medicines, stomach drugs, heat, infection, past reaction",
       "a": "<b>Haloperidol 10 mg by injection twice daily for four days; metoclopramide for vomiting; drank little; no antidepressant; never had it before.</b>",
       "k": "key",
       "min": 1,
       "why": "Metoclopramide blocks the same brain chemical. It must be stopped too.",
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
       "t": "Muscle tone, reflexes, jerks at the ankle, pupils, skin, neck, chest, awareness",
       "a": "<b>All limbs stiff like lead pipes; reflexes normal; no ankle jerking; pupils normal; soaked in sweat; neck stiff with the rest; does not speak.</b>",
       "k": "key",
       "min": 1,
       "why": "Stiffness without ankle jerking separates it from serotonin poisoning.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, creatinine, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>CK 14,200 U/L; creatinine 1.9 mg/dL; potassium 5.6.</b>",
       "k": "key",
       "why": "Hours of stiffness destroy muscle.",
       "sec": "invest"
      },
      {
       "t": "White cells, cultures, malaria test",
       "tier": 1,
       "tat": 25,
       "a": "<b>White cells 15,800; cultures sent; malaria negative.</b>",
       "k": "key",
       "why": "White cells rise here even without infection, but you must look.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture after CT",
       "tier": 2,
       "tat": 45,
       "a": "<b>Both normal.</b>",
       "k": "key",
       "why": "Fever with silence can be a brain infection. Exclude it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Hot, rigid, sweating and silent on day 4 of haloperidol, with CK 14,200. What is it?",
     "sec": "glance",
     "teach": "Fever + lead-pipe stiffness + changed mind + unstable pulse and pressure, 1–3 days to develop, often in the first 2 weeks.",
     "options": [
      {
       "t": "Poisoning by the calming drug (neuroleptic malignant syndrome)",
       "ok": true,
       "why": "The four signs and the CK fit together.",
       "ref": "NMS chapter, glance and presentation"
      },
      {
       "t": "The psychosis is worse",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Psychosis does not give 40 °C."
      },
      {
       "t": "He is pretending",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nobody can pretend a CK of 14,200."
      },
      {
       "t": "Heat from the ward",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Heat alone does not make the limbs rigid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "The evening injection is due. What do you do?",
     "sec": "glance",
     "teach": "STOP every drug that blocks dopamine: haloperidol, olanzapine, risperidone, metoclopramide. It is the first treatment.",
     "options": [
      {
       "t": "Stop haloperidol and metoclopramide, both, today",
       "ok": true,
       "why": "Nothing else works while they go on.",
       "ref": "NMS chapter, glance and drugs"
      },
      {
       "t": "Give more, as he is unwell",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could kill him tonight."
      },
      {
       "t": "Change to olanzapine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It belongs to the same group."
      },
      {
       "t": "Give half",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Half of a poison is still poison."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What does he need in intensive care? Select all.",
     "sec": "manage",
     "teach": "Cooling, much IV fluid, lorazepam or diazepam, clot prevention, potassium checks. Moderate or severe: bromocriptine 2.5 mg every 8 hours by tube (or dantrolene).",
     "options": [
      {
       "t": "Active cooling, and generous IV fluid",
       "ok": true,
       "why": "It saves the brain and the kidneys.",
       "ref": "NMS chapter, manage"
      },
      {
       "t": "A benzodiazepine for the stiffness and fear",
       "ok": true,
       "why": "It loosens muscles without blocking dopamine.",
       "ref": "NMS chapter, manage"
      },
      {
       "t": "Bromocriptine 2.5 mg by tube every 8 hours",
       "ok": true,
       "why": "It gives back the signal that was blocked.",
       "ref": "NMS chapter, manage and Bhutan note"
      },
      {
       "t": "Metoclopramide for vomiting",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is one of the culprits."
      },
      {
       "t": "Dantrolene together with verapamil",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That pair can stop the circulation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alike",
     "q": "A woman on sertraline was given linezolid. After hours: shaking, ankle jerking, diarrhoea, 39 °C. What is this?",
     "sec": "scenarios",
     "teach": "Serotonin syndrome: hours, jerking ankles, brisk reflexes, big pupils, diarrhoea. NMS: days, lead-pipe stiffness, reflexes normal or slow.",
     "options": [
      {
       "t": "Serotonin syndrome: stop both drugs, and give a benzodiazepine",
       "ok": true,
       "why": "Speed and ankle jerking give it away.",
       "ref": "NMS chapter, ddx and scenarios"
      },
      {
       "t": "The same illness as his",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She had no dopamine blocker, and it came within hours."
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not make ankles jerk."
      },
      {
       "t": "Give haloperidol for the restlessness",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can bring more heat and fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another ward",
     "q": "A man with Parkinson's disease is 'nil by mouth' before surgery. After two days without tablets he is hot and rigid. What went wrong?",
     "sec": "scenarios",
     "teach": "Stopping levodopa suddenly causes the same crisis. Give it back at once, by stomach tube. Never leave it out, even before surgery.",
     "options": [
      {
       "t": "His levodopa was stopped: give it back by stomach tube now",
       "ok": true,
       "why": "The same brain signal was cut, this time by omission.",
       "ref": "NMS chapter, populations and scenarios"
      },
      {
       "t": "It is only his disease: wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could die of the heat and stiffness."
      },
      {
       "t": "Haloperidol for the confusion",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It blocks the little dopamine he has left."
      },
      {
       "t": "An antibiotic alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Look for infection, but it will not replace the levodopa."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + stiffness on a calming drug: stop it now.</b></li><li>Metoclopramide counts too.</li><li>Cool, fluids, benzodiazepine, CK and potassium.</li><li>Never stop levodopa suddenly.</li></ul>"
  });

  add({
   "id": "ear-pushed-forward-4f",
   "chapter": "acute-mastoiditis",
   "chapterTitle": "Acute mastoiditis",
   "title": "One ear sticks out",
   "teaser": "A four-year-old girl had ear pain last week. Her mother stopped the medicine when the pain was better. Today one ear stands away from her head.",
   "specialty": "ENT / Paediatrics",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Thin Wall of Bone",
   "diagnosis": "Acute mastoiditis",
   "patient": "Girl, 4 years, 15 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "134",
    "RR": "28",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Only a thin wall of bone separates this infection from her brain."
   },
   "objectives": [
    {
     "t": "Look behind the ear",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start treatment before the transfer",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Search for spread to the brain",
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
   "intro": "<p>Her <b>right ear sticks out</b>, and the skin behind it is <b>red and very sore</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ear pain, discharge, medicine taken, headache, vomiting, sleepiness, neck, walking, vaccines, past ears",
       "a": "<b>Ear pain for nine days; amoxicillin for two days only; pus since yesterday; one vomit; plays less; vaccines complete.</b>",
       "k": "key",
       "min": 1,
       "why": "Two days of medicine calmed the pain, but not the infection in the bone.",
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
       "t": "Behind both ears, eardrum, face, neck, eyes, walking, awareness",
       "a": "<b>Right ear pushed down and forward; soft swelling behind it, 3 cm; eardrum bulging; face moves equally; neck free; awake.</b>",
       "k": "key",
       "min": 1,
       "why": "Always examine the face, neck, eyes and walk. They tell you about spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, blood culture, ear swab",
       "tier": 1,
       "tat": 20,
       "a": "<b>White cells 21,000; cultures sent.</b>",
       "k": "key",
       "why": "The culture guides the later antibiotic.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast of the ear and head",
       "tier": 2,
       "tat": 50,
       "a": "<b>Pus under the skin behind the ear; bone cells clouded; brain and veins normal.</b>",
       "k": "key",
       "why": "The swelling is soft, so an abscess is likely. CT shows how far it goes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look",
     "q": "An ear pushed forward, with a sore red swelling behind it. What is it?",
     "sec": "glance",
     "teach": "Mastoiditis: middle ear infection has broken into the bone. Look-alikes: a swollen gland (ear not pushed out, normal eardrum), outer ear infection (pain on pulling the ear).",
     "options": [
      {
       "t": "Infection of the bone behind the ear",
       "ok": true,
       "why": "A bulging eardrum and the pushed-out ear belong together.",
       "ref": "Mastoiditis chapter, glance"
      },
      {
       "t": "A swollen gland",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not push the ear out, and the eardrum would be normal."
      },
      {
       "t": "Mumps",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Mumps swells in front of and below the ear."
      },
      {
       "t": "An insect bite",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not make the eardrum bulge."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you start here, at 15 kg, before the transfer?",
     "sec": "glance",
     "teach": "Ceftriaxone IV 50–100 mg/kg once daily (STANDARD): 15 kg = 750–1,500 mg. ENT the same day. Pain relief. No tablets at home.",
     "options": [
      {
       "t": "Ceftriaxone 750–1,500 mg IV now, and ENT today",
       "ok": true,
       "why": "The first dose must not wait for the journey. 50–100 × 15.",
       "ref": "Mastoiditis chapter, glance and Bhutan note; dose STANDARD"
      },
      {
       "t": "Amoxicillin syrup at home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is far too weak for infected bone."
      },
      {
       "t": "Ceftriaxone 150 mg",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is a tenth of the full dose."
      },
      {
       "t": "Ear drops alone",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They do not reach the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pus",
     "q": "The swelling behind her ear is soft and moves under your finger. What does it need?",
     "sec": "scenarios",
     "teach": "Soft = pus: it must be drained, usually with a small cut in the eardrum and sometimes removal of infected bone.",
     "options": [
      {
       "t": "Drainage by the ENT surgeon, with antibiotics",
       "ok": true,
       "why": "Antibiotics reach pus poorly.",
       "ref": "Mastoiditis chapter, scenarios"
      },
      {
       "t": "Warm oil in the ear",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It delays care, and can harm."
      },
      {
       "t": "Antibiotics for three weeks, and no drainage",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "The pus could break into the brain meanwhile."
      },
      {
       "t": "Squeeze it out by hand",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It could spread to the veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Spread",
     "q": "On the way she gets a severe headache, vomits, and looks double. What do you fear?",
     "sec": "scenarios",
     "teach": "A clot in the vein beside the bone, or a brain abscess. CT/MRI with veins, now. Add metronidazole. Neurosurgeon and ENT together. No lumbar puncture before the scan.",
     "options": [
      {
       "t": "Spread to a brain vein or into the brain: scan at once, and add metronidazole",
       "ok": true,
       "why": "Only thin bone lies between.",
       "ref": "Mastoiditis chapter, scenarios and drugs"
      },
      {
       "t": "Travel sickness",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Double vision is never travel sickness."
      },
      {
       "t": "A side effect of ceftriaxone",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would be a deadly guess."
      },
      {
       "t": "A lumbar puncture in the ambulance",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With pressure in the head it can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "multi": true,
     "q": "How could this be prevented in the next child? Select all.",
     "sec": "pearls",
     "teach": "Finish the antibiotic when one is needed, return if not better in 2–3 days (STANDARD), always look behind the ear, pneumococcal vaccine, hearing test afterwards.",
     "options": [
      {
       "t": "Finish the full course, even when the pain has gone",
       "ok": true,
       "why": "Pain leaves before the germs do.",
       "ref": "Mastoiditis chapter; course STANDARD"
      },
      {
       "t": "Come back if fever or pain is no better after 2–3 days",
       "ok": true,
       "why": "That is when complications begin.",
       "ref": "Mastoiditis chapter; safety-net STANDARD"
      },
      {
       "t": "Look behind both ears in every ear infection",
       "ok": true,
       "why": "It takes five seconds and finds this early.",
       "ref": "Mastoiditis chapter, presentation"
      },
      {
       "t": "Clean the ears deeply with sticks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It injures the canal and the eardrum."
      },
      {
       "t": "Antibiotics for every cold",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Colds do not need them, and germs become resistant."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ear infection: always look behind the ear.</b></li><li>Ear pushed out + sore bone = hospital, IV ceftriaxone, ENT today.</li><li>Headache, vomiting, double vision: scan the brain and veins.</li><li>Soft swelling = pus = drainage.</li></ul>"
  });

  add({
   "id": "rash-in-week-five-43f",
   "chapter": "dress-syndrome",
   "chapterTitle": "DRESS (drug reaction with eosinophilia and systemic symptoms)",
   "title": "The rash that came five weeks late",
   "teaser": "A 43-year-old woman's face is swollen and her whole body is red. 'I have eaten nothing new,' she says. Five weeks ago she began a tablet for fits.",
   "specialty": "Dermatology / Medicine",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About Three Months",
   "diagnosis": "DRESS caused by carbamazepine",
   "patient": "Woman, 43 years, 55 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "112",
    "BP": "110/70",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her liver is inflamed, and may fail."
   },
   "objectives": [
    {
     "t": "Connect a late rash with a drug",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop it, and treat the organs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose a safe replacement",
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
   "intro": "<p>She has <b>fever, a swollen face and a rash from head to thigh</b>. Two clinics treated 'an allergy to food'.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "All medicines of the last three months with dates, first sign, fever, mouth, eyes, urine, past reactions, family",
       "a": "<b>Carbamazepine for five weeks; then fever, then rash; two antibiotics since; mouth and eyes not sore; dark urine; a brother reacted to a fit medicine.</b>",
       "k": "key",
       "min": 1,
       "why": "A new drug 2–8 weeks ago is the first suspect. The brother makes it stronger.",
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
       "t": "Face, skin, mouth, eyes, blisters, nodes, liver, chest",
       "a": "<b>Face puffy; red rash over more than half of the body; no blisters or raw skin; mouth normal; nodes in neck and groin; liver edge tender.</b>",
       "k": "key",
       "min": 1,
       "why": "No blisters and a normal mouth make the skin-peeling reaction (SJS/TEN) unlikely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with film",
       "tier": 1,
       "tat": 20,
       "a": "<b>Eosinophils 3,100 per µL; odd-looking lymphocytes.</b>",
       "k": "key",
       "why": "High eosinophils with fever and rash point to a drug.",
       "sec": "invest"
      },
      {
       "t": "Liver tests, INR, creatinine, urine",
       "tier": 1,
       "tat": 25,
       "a": "<b>ALT 812; bilirubin 3.1 mg/dL; INR 1.3; creatinine 1.0.</b>",
       "k": "key",
       "why": "The liver is the organ hit most often. INR tells you whether it is failing.",
       "sec": "invest"
      },
      {
       "t": "ECG and troponin",
       "tier": 2,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "The heart can be hit too, sometimes weeks later.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Connect",
     "q": "Which question solves the case?",
     "sec": "pearls",
     "teach": "'Which medicines did you start in the last three months?' DRESS comes 2–8 weeks after the start. Common causes: carbamazepine, phenytoin, allopurinol, TB drugs, some antibiotics.",
     "options": [
      {
       "t": "'Which medicines did you begin in the last three months?'",
       "ok": true,
       "why": "Late reactions are missed when you ask only about yesterday.",
       "ref": "DRESS chapter, glance and pearls"
      },
      {
       "t": "'What did you eat yesterday?'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Food does not give fever and liver damage after weeks."
      },
      {
       "t": "'Which soap do you use?'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Soap does not inflame the liver."
      },
      {
       "t": "'Are you worried?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is kind, but it does not find the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "q": "She asks whether she may lower carbamazepine slowly. What do you say?",
     "sec": "manage",
     "teach": "Stop at once, for ever, and cover the fits with levetiracetam. Avoid all drugs you do not need, including new antibiotics.",
     "options": [
      {
       "t": "No: stop it today, and never take it again",
       "ok": true,
       "why": "Each further tablet feeds the reaction.",
       "ref": "DRESS chapter, glance and manage"
      },
      {
       "t": "Yes, over a month",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The liver could fail in that month."
      },
      {
       "t": "Take half with an antihistamine",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It does not stop this reaction."
      },
      {
       "t": "Go on: the rash will fade",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Going on with the drug can kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Replace",
     "q": "Which drug protects her from fits now?",
     "sec": "populations",
     "teach": "Not phenytoin, phenobarbital, lamotrigine or oxcarbazepine: they can cross-react. Levetiracetam is safe. Valproate harms an inflamed liver (STANDARD) and is avoided in women who may become pregnant.",
     "options": [
      {
       "t": "Levetiracetam",
       "ok": true,
       "why": "It has a different structure, and spares the liver.",
       "ref": "DRESS chapter, populations and pearls"
      },
      {
       "t": "Phenytoin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is a close relative, and can set off the same reaction."
      },
      {
       "t": "Phenobarbital",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is another close relative."
      },
      {
       "t": "Valproate",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It can harm a liver that is already inflamed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "ALT is 812. What treatment, at 55 kg?",
     "sec": "manage",
     "teach": "Organ involved: prednisolone 0.5–1 mg/kg/day = 27.5–55 mg, lowered over weeks to months. Fast tapering = relapse. Watch INR and glucose.",
     "options": [
      {
       "t": "Prednisolone about 30–55 mg daily, and a slow taper over weeks",
       "ok": true,
       "why": "0.5–1 mg × 55 kg. It calms the attack on the liver.",
       "ref": "DRESS chapter, manage"
      },
      {
       "t": "Prednisolone for three days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The reaction would flare up again."
      },
      {
       "t": "Only an antihistamine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It treats itching, not hepatitis."
      },
      {
       "t": "A new broad antibiotic, in case",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A new drug can worsen it. Treat infection only if you find it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "What do you do before she leaves? Select all.",
     "sec": "manage",
     "teach": "Written allergy card with drug names and relatives. Tell the family (genes play a part). Blood tests for liver, thyroid and sugar for months. Slow taper plan.",
     "options": [
      {
       "t": "A written card: no carbamazepine, phenytoin, phenobarbital, oxcarbazepine or lamotrigine",
       "ok": true,
       "why": "A second time could be fatal.",
       "ref": "DRESS chapter, manage; full list STANDARD"
      },
      {
       "t": "Tell her brother and children about it",
       "ok": true,
       "why": "The tendency runs in families.",
       "ref": "DRESS chapter; family advice STANDARD"
      },
      {
       "t": "Check liver, thyroid and glucose over the next months",
       "ok": true,
       "why": "Thyroid disease and diabetes can follow.",
       "ref": "DRESS chapter, complications"
      },
      {
       "t": "A test tablet of carbamazepine next month",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A single test tablet could kill her."
      },
      {
       "t": "Stop the steroid on the day of discharge",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The reaction would come back within days."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever, swollen face, rash: ask about every drug of the last three months.</b></li><li>Eosinophils and liver tests the same day.</li><li>Stop it for ever, and use levetiracetam for fits.</li><li>Prednisolone, lowered slowly over weeks.</li></ul>"
  });
})();
