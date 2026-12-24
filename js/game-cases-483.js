/* Clinical Quest cases, set 483 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: theatre and trauma.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "cannot-lift-her-arms-33f",
   "chapter": "spinal-anaesthesia",
   "chapterTitle": "Spinal anaesthesia: practice, complications and safety",
   "title": "Doctor, I can't breathe",
   "teaser": "Four minutes after a spinal injection for a caesarean, a 33-year-old woman whispers that she cannot breathe. Her hands are weak. Her pulse is 42.",
   "specialty": "Anaesthesia",
   "hue": 198,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Block Climbs",
   "diagnosis": "Spinal anaesthesia that has risen too high",
   "patient": "Woman, 33 years, 58 kg",
   "setting": "District hospital operating theatre",
   "vitals": {
    "Pulse": "42",
    "BP": "64/30",
    "SpO2": "90%",
    "RR": "8"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two lives depend on the next three minutes."
   },
   "objectives": [
    {
     "t": "Name it from the hands and the voice",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Breathe, squeeze, tilt",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it, and spot the late danger",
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
   "intro": "<p>The spinal was easy. Now she <b>whispers</b>, her <b>hands are weak</b>, and she <b>feels sick</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dose, level, position, earlier epidural, weight and height, bleeding, allergy, blood thinners, start of symptoms",
       "a": "<b>Heavy bupivacaine 2.4 mL (12 mg) at L3–4; lay flat with the head down; height 1.46 m; no epidural; no allergy; no blood thinner; began with nausea.</b>",
       "k": "key",
       "min": 1,
       "why": "Short, pregnant, head down: the drug runs upwards.",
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
       "t": "Grip, voice, breathing, touch or cold level, skin rash, airway swelling, pupils",
       "a": "<b>Grip almost gone; whispers; only shallow belly breathing; no cold felt up to the neck; no rash, no swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "Weak hands mean the block has reached the neck. The breathing muscle comes next.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood pressure, every minute",
       "tier": 1,
       "tat": 1,
       "a": "<b>64/30, then 58/28.</b>",
       "k": "key",
       "why": "The womb has no reserve: the baby suffers at once.",
       "sec": "invest"
      },
      {
       "t": "Baby's heartbeat",
       "tier": 1,
       "tat": 1,
       "a": "<b>82.</b>",
       "k": "key",
       "why": "It follows her pressure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Weak hands, whispering, slow pulse, low pressure, four minutes after a spinal. What is it?",
     "sec": "scenarios",
     "teach": "High spinal: hands weak, voice weak, breath short, slow pulse, low pressure. Ask every patient: 'Squeeze my hands.'",
     "options": [
      {
       "t": "The spinal block has climbed too high",
       "ok": true,
       "why": "Hands and voice give it away.",
       "ref": "Spinal anaesthesia chapter, scenarios and glance"
      },
      {
       "t": "Fear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Fear makes the pulse fast."
      },
      {
       "t": "Allergy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No rash or swelling, and the pulse is slow."
      },
      {
       "t": "Poisoning by the drug in the blood",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It begins with ringing ears and fits, and the dose is small."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three minutes",
     "multi": true,
     "q": "What do you do at once? Select all.",
     "sec": "glance",
     "teach": "Call for help. 100% oxygen, help her breathe, tube if needed. Womb to the left. Adrenaline 10–50 µg IV steps or ephedrine; atropine 0.6 mg. Fluid. Deliver soon (doses STANDARD).",
     "options": [
      {
       "t": "Oxygen 100%, and breathe for her with bag and mask, then a tube if needed",
       "ok": true,
       "why": "Her muscles cannot do it.",
       "ref": "Spinal anaesthesia chapter, scenarios and glance"
      },
      {
       "t": "Push the womb to the left, and lift the legs",
       "ok": true,
       "why": "The womb presses on the great vein.",
       "ref": "Spinal anaesthesia chapter, populations; legs STANDARD"
      },
      {
       "t": "Adrenaline in small steps of 10–50 micrograms IV, and atropine",
       "ok": true,
       "why": "It raises pulse and pressure together.",
       "ref": "Spinal anaesthesia chapter, drugs; dose STANDARD"
      },
      {
       "t": "Put her head down further",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The drug would climb still higher."
      },
      {
       "t": "Adrenaline 1 mg IV while she has a pulse",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is far too much, and can stop the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Speak",
     "q": "She cannot move, but hears everything. What do you do for that?",
     "sec": "presentation",
     "teach": "Tell her: 'You are safe. We breathe for you. It will wear off.' Give a little sleep drug once the pressure holds.",
     "options": [
      {
       "t": "Tell her calmly what is happening, that you are breathing for her, and that it will pass",
       "ok": true,
       "why": "Being awake and unable to move is terrifying.",
       "ref": "Spinal anaesthesia chapter; STANDARD"
      },
      {
       "t": "Nothing: she notices nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She is awake, and notices everything."
      },
      {
       "t": "A full dose of thiopental now",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Her pressure would vanish."
      },
      {
       "t": "Say aloud that she may die",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She is awake, and hears every word."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drugs before",
     "q": "Another woman takes enoxaparin 60 mg twice a day for a clot. The last dose was 12 hours ago. May she have a spinal?",
     "sec": "scenarios",
     "teach": "Treatment dose: 24 hours. Preventive dose: 12 hours. Otherwise bleeding around the cord.",
     "options": [
      {
       "t": "No: after a treatment dose wait 24 hours, or choose another anaesthetic",
       "ok": true,
       "why": "Bleeding in the spine can paralyse her for ever.",
       "ref": "Spinal anaesthesia chapter, scenarios and pearls"
      },
      {
       "t": "Yes, twelve hours are always enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That is only for the small preventive dose."
      },
      {
       "t": "Yes, with a thicker needle",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would bleed even more."
      },
      {
       "t": "Never again in her life",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "With the right gap it is safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Late danger",
     "q": "Ten hours after a spinal a man still cannot move his legs, and his back hurts. 'It is just slow,' says the ward. What do you do?",
     "sec": "scenarios",
     "teach": "Block longer than 4–6 hours, or returning weakness, or new back pain: blood clot around the cord. MRI now. Surgery within 8–12 hours saves the legs (times STANDARD).",
     "options": [
      {
       "t": "An emergency MRI now, and call the spine surgeon",
       "ok": true,
       "why": "Within hours the damage becomes permanent.",
       "ref": "Spinal anaesthesia chapter, scenarios and pearls"
      },
      {
       "t": "Wait until morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He might never walk again."
      },
      {
       "t": "Physiotherapy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Exercise cannot remove a clot in the spine."
      },
      {
       "t": "A second spinal for the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would make everything worse."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After a spinal: 'Squeeze my hands.' Weak hands = high block.</b></li><li>Breathe for her, tilt the womb, small adrenaline steps.</li><li>Enoxaparin treatment dose: wait 24 hours.</li><li>Legs still weak after many hours: MRI at once.</li></ul>"
  });

  add({
   "id": "three-hour-road-in-traction-22m",
   "chapter": "fat-embolism-syndrome",
   "chapterTitle": "Fat Embolism Syndrome",
   "title": "Confused on the second day",
   "teaser": "Two days ago a 22-year-old man broke his thigh in a road crash. Tonight he picks at the sheets, and does not know the year. 'He wants ara,' says the ward.",
   "specialty": "Orthopaedics / Critical care",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look in the Armpit",
   "diagnosis": "Fat embolism syndrome",
   "patient": "Man, 22 years, 60 kg",
   "setting": "Regional hospital orthopaedic ward",
   "vitals": {
    "SpO2": "85%",
    "RR": "34",
    "Pulse": "128",
    "Temp": "38.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His lungs and brain are being blocked by drops of fat."
   },
   "objectives": [
    {
     "t": "Put lung, brain and skin together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the treatment that exists: oxygen and time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fix the bone early",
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
   "intro": "<p>His <b>thigh fracture waits for surgery</b>. Since this evening he is <b>confused and breathes fast</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Injury, journey, head injury, awake after it, start of breathing trouble, ara, drugs, drips, fits, leg pain",
       "a": "<b>Both thigh and shin broken; three hours of rough road; no blow to the head; clear until noon; oxygen fell first, then confusion; ara only at festivals; morphine small doses.</b>",
       "k": "key",
       "min": 1,
       "why": "He was clear for two days. A head injury would have shown itself earlier.",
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
       "t": "Armpits, chest, eyelids, palate, pupils, limbs, lungs, legs, bladder",
       "a": "<b>Tiny red dots in both armpits, on the upper chest and inside the eyelids; pupils equal; moves all limbs; crackles on both sides; calves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The dots come late and fade within days. Look for them, but do not wait for them.",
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
       "a": "<b>PaO₂ 48 mmHg in air.</b>",
       "k": "key",
       "why": "Low oxygen is the first sign, and causes part of the confusion.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Spots like snow on both sides.</b>",
       "k": "key",
       "why": "It can be normal in the first hours.",
       "sec": "invest"
      },
      {
       "t": "Blood count; CT of the head; CT of the lung vessels if unclear",
       "tier": 2,
       "tat": 40,
       "a": "<b>Haemoglobin 8.4; platelets 88,000; head CT normal.</b>",
       "k": "key",
       "why": "It excludes a bleed. A clot in the lung is the main rival.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Low oxygen, confusion and tiny red dots on day 2 after a thigh fracture. What is it?",
     "sec": "glance",
     "teach": "Fat embolism: lung first, then brain, then skin, 12–72 hours after a broken long bone.",
     "options": [
      {
       "t": "Fat drops from the broken bone in lung, brain and skin",
       "ok": true,
       "why": "The three organs and the time fit exactly.",
       "ref": "Fat embolism chapter, glance"
      },
      {
       "t": "Alcohol withdrawal",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He hardly drinks, and withdrawal does not give 85%."
      },
      {
       "t": "Too much morphine",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He would breathe slowly, not 34 a minute."
      },
      {
       "t": "Fear of the operation",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not give red dots in the armpits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "What is the treatment?",
     "sec": "manage",
     "teach": "No specific drug. Oxygen (94–98%), breathing support, careful fluid, blood if needed, ICU. No routine steroid or heparin.",
     "options": [
      {
       "t": "Oxygen, early breathing support, balanced fluid, and intensive care",
       "ok": true,
       "why": "The body clears the fat within days, if he is carried through.",
       "ref": "Fat embolism chapter, manage and drugs"
      },
      {
       "t": "Haloperidol for the confusion",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It treats the noise, and not the lack of oxygen."
      },
      {
       "t": "High-dose steroid for a week",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is unproven, and raises infections."
      },
      {
       "t": "Heparin at full dose",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not dissolve fat, and his fracture bleeds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bone",
     "q": "When should the thigh be fixed?",
     "sec": "glance",
     "teach": "Early, when he is stable enough: within 24 hours is ideal for prevention. Too ill: a quick outside frame. Each movement of a loose bone sends more fat.",
     "options": [
      {
       "t": "As soon as lungs and pressure allow, if need be with a quick outer frame",
       "ok": true,
       "why": "A loose bone goes on sending fat.",
       "ref": "Fat embolism chapter, glance and pearls; frame STANDARD"
      },
      {
       "t": "In six weeks, when he has recovered",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The bone would go on doing harm."
      },
      {
       "t": "Never: keep him in traction",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Weeks in bed bring clots, sores and more fat."
      },
      {
       "t": "Pull it straight again and again on the ward",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Each pull sends a new shower."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next patient",
     "multi": true,
     "q": "What prevents this in the next patient from a far village? Select all.",
     "sec": "scenarios",
     "teach": "Good splint at once, few movements, oxygen level checked through 72 hours, early fixing, enough fluid, transfer early.",
     "options": [
      {
       "t": "A good splint before the journey",
       "ok": true,
       "why": "A quiet bone sends less fat.",
       "ref": "Fat embolism chapter, scenarios and Bhutan note"
      },
      {
       "t": "Oxygen level checked regularly for three days",
       "ok": true,
       "why": "It falls hours before the confusion.",
       "ref": "Fat embolism chapter, Bhutan note and pearls"
      },
      {
       "t": "Fixing the bone within a day, if he is stable",
       "ok": true,
       "why": "It is the best-proven prevention.",
       "ref": "Fat embolism chapter, glance and pearls; time STANDARD"
      },
      {
       "t": "Steroid for everyone with a fracture",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It is not routine, and has its own harm."
      },
      {
       "t": "Checking the bone's movement every hour",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It hurts, and sends more fat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rival",
     "q": "In another man, sudden breathlessness comes on day 9, with one swollen calf and no red dots. What do you think of now?",
     "sec": "ddx",
     "teach": "Clot in the lung (PE): later, calf swelling, no dots. CT of the lung vessels, blood thinner if bleeding risk allows.",
     "options": [
      {
       "t": "A blood clot in the lung",
       "ok": true,
       "why": "Later start, and a swollen calf.",
       "ref": "Fat embolism chapter, ddx"
      },
      {
       "t": "Fat again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It comes in the first three days."
      },
      {
       "t": "Pneumonia, so wait",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is not sudden, and has no swollen calf."
      },
      {
       "t": "Muscle pain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not take the breath away."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Broken thigh + falling oxygen + confusion within three days: fat embolism.</b></li><li>Look for tiny red dots: armpits, chest, eyelids.</li><li>Oxygen and support. No special drug.</li><li>Good splint and early fixing prevent it.</li></ul>"
  });

  add({
   "id": "knee-against-the-dashboard-35m",
   "chapter": "hip-dislocation",
   "chapterTitle": "Traumatic Hip Dislocation",
   "title": "The clock in the hip",
   "teaser": "A 35-year-old driver's knee struck the dashboard. His leg is short, turned in, and cannot be moved. The orthopaedic surgeon is seven hours away.",
   "specialty": "Orthopaedics / Emergency",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Hip Clock",
   "diagnosis": "Backward dislocation of the hip",
   "patient": "Man, 35 years, 66 kg",
   "setting": "District hospital with a trained doctor",
   "vitals": {
    "BP": "128/78",
    "Pulse": "104",
    "SpO2": "97%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With each hour the head of his thigh bone loses more of its blood."
   },
   "objectives": [
    {
     "t": "Read the position of the leg",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the fracture that forbids pulling",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Beat the clock",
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
   "intro": "<p>Two hours after a <b>head-on crash</b> his <b>right leg is short, bent and turned inwards</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of the crash, seat belt, knee against the dashboard, other pains, numbness, last meal, allergies",
       "a": "<b>Two hours ago; belt worn; right knee struck; no belly or neck pain; tingling on top of the foot; ate four hours ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Force through the knee drives the hip out backwards.",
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
       "t": "Whole-body injury check, leg position, foot up and down, touch, pulses, knee",
       "a": "<b>No other danger; leg short, bent, turned in; lifts the foot weakly; less feeling on top of the foot; pulses good; knee bruised, but stable.</b>",
       "k": "key",
       "min": 1,
       "why": "The sciatic nerve is stretched. Write it down BEFORE you pull.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the pelvis, before pulling",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hip out backwards; small chip of the socket; neck of the thigh bone intact.</b>",
       "k": "key",
       "why": "A broken neck would forbid pulling.",
       "sec": "invest"
      },
      {
       "t": "CT after the hip is back",
       "tier": 3,
       "tat": 30,
       "a": "<b>Joint fits well, no loose pieces.</b>",
       "k": "key",
       "why": "Pieces in the joint destroy it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "q": "Short, bent and turned INWARDS. What does the position tell you?",
     "sec": "glance",
     "teach": "In: backward dislocation (80–90%). Out and spread: forward dislocation. Short and turned out in an old person: broken neck of the thigh bone.",
     "options": [
      {
       "t": "The hip is out of its socket, backwards",
       "ok": true,
       "why": "The position is almost a diagnosis.",
       "ref": "Hip dislocation chapter, glance and ddx"
      },
      {
       "t": "The neck of the thigh bone is broken",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then the leg turns outwards."
      },
      {
       "t": "A pulled muscle",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would not lock the leg like this."
      },
      {
       "t": "The knee is the only problem",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The knee was only the way in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The decision",
     "q": "The surgeon is seven hours away. Two hours have gone. What do you do?",
     "sec": "scenarios",
     "teach": "Goal: back in within 6 hours. The journey takes seven. A trained doctor tries once here, with good sedation, then transfer for CT.",
     "options": [
      {
       "t": "Put it back here now, under sedation or spinal, and then transfer him for CT",
       "ok": true,
       "why": "At nine hours the bone could already be dying.",
       "ref": "Hip dislocation chapter, scenarios and Bhutan note"
      },
      {
       "t": "Send him as he is",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He would arrive after nine hours."
      },
      {
       "t": "Wait for tomorrow's clinic",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The head of the bone would die."
      },
      {
       "t": "Pull without any medicine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It fails through muscle spasm, and is cruel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never pull",
     "q": "Which finding on the X-ray would forbid pulling?",
     "sec": "manage",
     "teach": "Fracture of the neck of the thigh bone: pulling would tear it apart. Then: surgery. That is why the X-ray comes first.",
     "options": [
      {
       "t": "A broken neck of the thigh bone",
       "ok": true,
       "why": "Pulling would separate the head, and kill it.",
       "ref": "Hip dislocation chapter, manage and scenarios"
      },
      {
       "t": "A small chip of the socket",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It needs a CT afterwards, and does not forbid it."
      },
      {
       "t": "A bruised knee",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Examine it, but it does not decide."
      },
      {
       "t": "Old age changes",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Such changes do not forbid pulling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safe sedation",
     "multi": true,
     "q": "What belongs to a safe attempt? Select all.",
     "sec": "manage",
     "teach": "Nerve exam noted, monitor, oxygen, a second person only for the airway, ketamine 1 mg/kg = 66 mg slowly (STANDARD), steady pull, at most 2–3 tries.",
     "options": [
      {
       "t": "Write down nerve and pulse before and after",
       "ok": true,
       "why": "A new loss after pulling means a trapped nerve.",
       "ref": "Hip dislocation chapter, manage and pearls"
      },
      {
       "t": "One person who watches only his breathing, with a monitor and oxygen",
       "ok": true,
       "why": "The one who pulls cannot do both.",
       "ref": "Hip dislocation chapter, manage; STANDARD"
      },
      {
       "t": "Ketamine about 66 mg IV slowly, then a steady pull",
       "ok": true,
       "why": "1 mg × 66 kg. Relaxed muscles let the hip slip in.",
       "ref": "Hip dislocation chapter, drugs; dose STANDARD"
      },
      {
       "t": "Ketamine 660 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times the dose."
      },
      {
       "t": "Ten attempts with growing force",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Growing force breaks the bone or cartilage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "It slips back with a clunk. But now he cannot lift his foot at all. What do you do?",
     "sec": "scenarios",
     "teach": "New nerve loss after reduction: maybe trapped nerve or bone piece: urgent orthopaedics and CT. All: X-ray, CT, check the knee, follow for bone death for 1–2 years (STANDARD).",
     "options": [
      {
       "t": "Call the orthopaedic surgeon at once, and arrange an urgent CT",
       "ok": true,
       "why": "The nerve may be caught in the joint.",
       "ref": "Hip dislocation chapter, scenarios and manage"
      },
      {
       "t": "Wait six weeks for it to recover",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "A trapped nerve dies in that time."
      },
      {
       "t": "Send him home with crutches",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Joint and nerve have not been checked."
      },
      {
       "t": "Pull it out and in again",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could tear the trapped nerve."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leg short, bent, turned in after a crash: hip out backwards.</b></li><li>Back in within six hours. If the road is longer, do it here.</li><li>X-ray first: a broken neck forbids pulling.</li><li>Foot movement before and after, and CT.</li></ul>"
  });

  add({
   "id": "spade-and-manure-31m",
   "chapter": "tibial-shaft-fracture",
   "chapterTitle": "Tibial shaft fractures (including open fractures)",
   "title": "Bone and manure",
   "teaser": "A 31-year-old man's shin is broken, with the bone out through the skin, full of manure. After surgery he screams when you touch his toes. 'The pulse is fine,' says the note.",
   "specialty": "Orthopaedics",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pulse Lies",
   "diagnosis": "Open fracture of the shin, then compartment syndrome",
   "patient": "Man, 31 years, 58 kg",
   "setting": "BHU, and then regional hospital",
   "vitals": {
    "BP": "118/72",
    "Pulse": "110",
    "Temp": "36.9 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "First infection threatens his leg, and then pressure."
   },
   "objectives": [
    {
     "t": "Use the first hour",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep hands off the wound, but antibiotic in the vein",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Believe the pain, not the pulse",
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
   "intro": "<p>A power tiller <b>broke his shin</b>. The <b>bone looks out of the wound</b>, with earth and manure in it.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, machine, dirt, bleeding, numbness, tetanus vaccine, diabetes, smoking, allergies, last meal",
       "a": "<b>50 minutes ago; power tiller in a stable yard; moderate bleeding, now stopped; no numbness; last tetanus vaccine 12 years ago; smokes; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Manure carries tetanus and gas gangrene germs.",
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
       "t": "Other injuries, wound size, bone, muscle, foot pulse, feeling, toes up and down",
       "a": "<b>No other injury; wound of 11 cm with bone and manure; muscle red; foot pulse good; feeling and toes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Over 10 cm and full of dirt: the severe group (grade III).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the whole shin with knee and ankle",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both bones broken in the middle; joints free.</b>",
       "k": "key",
       "why": "Always see the joint above and below.",
       "sec": "invest"
      },
      {
       "t": "A photo of the wound, once",
       "tier": 1,
       "tat": 2,
       "a": "<b>Taken, and sent to the surgeon.</b>",
       "k": "key",
       "why": "Then nobody has to open the dressing again.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "He is at the BHU. What do you do in the first hour? Select all.",
     "sec": "glance",
     "teach": "Cefazolin 2 g IV within the hour (STANDARD), tetanus vaccine + immunoglobulin, photo, wet salt-water dressing, splint, pain relief. Then transfer.",
     "options": [
      {
       "t": "Cefazolin 2 g IV now, before the journey",
       "ok": true,
       "why": "Each hour without it raises the risk of infection.",
       "ref": "Tibial fracture chapter, glance and Bhutan note; dose STANDARD"
      },
      {
       "t": "Tetanus vaccine and tetanus immunoglobulin",
       "ok": true,
       "why": "A dirty wound, and the last dose 12 years ago.",
       "ref": "Tibial fracture chapter, manage and drugs; rule STANDARD"
      },
      {
       "t": "Photo, a wet clean dressing, and a splint",
       "ok": true,
       "why": "Cover it once, and leave it covered.",
       "ref": "Tibial fracture chapter, manage and pearls"
      },
      {
       "t": "Scrub the wound with a brush here",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It drives dirt deeper. It belongs in theatre."
      },
      {
       "t": "Sew the skin over the bone",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It locks manure and germs inside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In theatre",
     "q": "When must this wound be cleaned in theatre, and with which extra drug?",
     "sec": "scenarios",
     "teach": "Farm dirt or no blood flow: at once. Others: within 12 hours. Add gentamicin 5 mg/kg = 290 mg once (STANDARD), and penicillin or metronidazole for farm soil (STANDARD).",
     "options": [
      {
       "t": "At once on arrival, with gentamicin 290 mg added once",
       "ok": true,
       "why": "Manure does not wait for the morning list. 5 × 58.",
       "ref": "Tibial fracture chapter, scenarios and drugs; dose STANDARD"
      },
      {
       "t": "In three days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The bone would be infected."
      },
      {
       "t": "Within a week, if it smells",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The smell means that it is too late."
      },
      {
       "t": "At once, with gentamicin 2,900 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose destroys kidneys and hearing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Night",
     "q": "Eight hours after the operation he screams when you stretch his toes. Morphine does not help. The foot pulse is good. What is it?",
     "sec": "scenarios",
     "teach": "Compartment syndrome: pain out of proportion, pain on stretching the toes, tight calf. The pulse stays until late. An open fracture does not protect.",
     "options": [
      {
       "t": "Pressure in the muscle compartments: a compartment syndrome",
       "ok": true,
       "why": "The pulse is normal until the muscle is dead.",
       "ref": "Tibial fracture chapter, scenarios and pearls"
      },
      {
       "t": "Normal pain after surgery",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Normal pain answers morphine."
      },
      {
       "t": "He is addicted",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is a dangerous, common mistake."
      },
      {
       "t": "It cannot be, as the wound was open",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One open place does not empty all four chambers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hours count",
     "q": "What do you do now?",
     "sec": "manage",
     "teach": "Split plaster and all dressings to the skin, leg at heart level, call the surgeon: all four compartments opened within the hour. 6 hours: muscle dies (time STANDARD).",
     "options": [
      {
       "t": "Open plaster and dressings down to the skin, leg at heart level, and surgery to open all compartments now",
       "ok": true,
       "why": "Muscle dies within about six hours.",
       "ref": "Tibial fracture chapter, manage and scenarios; steps STANDARD"
      },
      {
       "t": "Raise the leg high, and give more morphine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "High up it gets even less blood, and morphine hides it."
      },
      {
       "t": "Measure again in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The muscle would be dead."
      },
      {
       "t": "Ice and a tighter bandage",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It raises the pressure in the muscle further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later",
     "q": "What does he need so that the bone heals?",
     "sec": "glance",
     "teach": "Nail or frame, skin cover within 72 hours, no smoking, food with protein, follow-up. Smoking and diabetes: bones often fail to join.",
     "options": [
      {
       "t": "Soft tissue cover within three days, a stable bone, and help to stop smoking",
       "ok": true,
       "why": "Smoking is a leading reason why a shin does not join.",
       "ref": "Tibial fracture chapter, glance and populations"
      },
      {
       "t": "Leave the bone open for a month",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Bare bone dries out, dies and gets infected."
      },
      {
       "t": "Antibiotics for six months for everyone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "A few days are usual. STANDARD."
      },
      {
       "t": "Walk without support tomorrow",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It would break the repair."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Open fracture: antibiotic within the first hour, tetanus, photo, dressing, splint.</b></li><li>Farm dirt: theatre at once.</li><li>Pain on stretching the toes = compartment syndrome. The pulse lies.</li><li>Open everything to the skin, and then the surgeon.</li></ul>"
  });

  add({
   "id": "three-days-of-tablets-27f",
   "chapter": "tubo-ovarian-abscess",
   "chapterTitle": "Tubo-ovarian abscess (TOA)",
   "title": "The tablets are not enough",
   "teaser": "A 27-year-old woman got tablets for a pelvic infection. After four days she still has a fever, and now there is a painful lump. She is told to finish the packet.",
   "specialty": "Gynaecology",
   "hue": 332,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "When Tablets Fail",
   "diagnosis": "Pus around the tube and ovary (tubo-ovarian abscess)",
   "patient": "Woman, 27 years, 49 kg",
   "setting": "BHU, and then regional hospital",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "116",
    "BP": "104/62",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If it bursts, she can die of blood poisoning within hours."
   },
   "objectives": [
    {
     "t": "Admit, do not repeat the tablets",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Cover all three groups of germs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Set the clock for drainage",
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
   "intro": "<p>In spite of <b>four days of tablets</b> she has <b>fever, strong pain low on the left</b>, and vomits.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, discharge, last period, pregnancy test, partner, coil, tablets taken, bowels, urine, earlier infections",
       "a": "<b>Ten days; yellow discharge; last period three weeks ago; one partner, who has burning; no coil; tablets vomited twice; no diarrhoea.</b>",
       "k": "key",
       "min": 1,
       "why": "She vomited the tablets, and the partner was never treated.",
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
       "t": "Belly, guarding, internal examination with consent and a chaperone, lump, wound",
       "a": "<b>Tender low on the left, no hard belly; pain on moving the neck of the womb; a tender lump beside the womb.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft belly means it has not burst. Look again every few hours.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, always first",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "A pregnancy outside the womb can look the same.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, lactate, cultures, HIV and syphilis tests",
       "tier": 1,
       "tat": 25,
       "a": "<b>White cells 21,000; CRP 240; lactate 1.8.</b>",
       "k": "key",
       "why": "A strong infection, without shock yet.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 25,
       "a": "<b>7 cm mass with thick wall and pus beside the left ovary.</b>",
       "k": "key",
       "why": "This size often needs drainage.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Place",
     "q": "She has a 7 cm collection of pus. Where is she treated?",
     "sec": "pearls",
     "teach": "Every tubo-ovarian abscess: hospital, antibiotics into the vein, surgeon informed.",
     "options": [
      {
       "t": "In hospital, with antibiotics into the vein",
       "ok": true,
       "why": "Tablets do not reach enough, and it can burst.",
       "ref": "Tubo-ovarian abscess chapter, glance and pearls"
      },
      {
       "t": "At home, with the same tablets",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They have already failed."
      },
      {
       "t": "At home, with stronger pain tablets",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "They hide the moment when it bursts."
      },
      {
       "t": "Nowhere: it will drain by itself",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It drains into the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotics",
     "q": "Which combination covers it?",
     "sec": "glance",
     "teach": "Ceftriaxone 1 g IV daily + doxycycline 100 mg twice daily + metronidazole 500 mg twice daily (doses STANDARD). At least 14 days in all.",
     "options": [
      {
       "t": "Ceftriaxone, doxycycline and metronidazole",
       "ok": true,
       "why": "They reach gonorrhoea, chlamydia and the germs that live without air.",
       "ref": "Tubo-ovarian abscess chapter, glance and pearls"
      },
      {
       "t": "Ceftriaxone alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Chlamydia and germs without air remain."
      },
      {
       "t": "Metronidazole alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It misses gonorrhoea and chlamydia."
      },
      {
       "t": "Fluconazole",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It treats fungus, and these are bacteria."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "She is stable with 7 cm of pus. What about drainage?",
     "sec": "scenarios",
     "teach": "Large pocket: drain early with imaging. Every one: no better in 48–72 hours = drain or operate. The size limit differs (3–7 cm).",
     "options": [
      {
       "t": "Plan drainage guided by ultrasound, together with the antibiotics",
       "ok": true,
       "why": "Large pockets seldom heal by medicine alone.",
       "ref": "Tubo-ovarian abscess chapter, scenarios and glance"
      },
      {
       "t": "Only if she is not better in three weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The limit is three days, not three weeks."
      },
      {
       "t": "Remove womb and ovaries at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She is 27, and stable. It is far too much."
      },
      {
       "t": "A needle on the ward without a picture",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It could hit bowel or vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It bursts",
     "q": "At night a sudden tearing pain. Her belly is as hard as a board, BP 78/40, pulse 146. What now?",
     "sec": "scenarios",
     "teach": "Burst abscess: fluid, noradrenaline, antibiotics, and theatre at once. No scan that costs time.",
     "options": [
      {
       "t": "Resuscitate, and take her to theatre at once",
       "ok": true,
       "why": "Only washing out and removing pus will save her.",
       "ref": "Tubo-ovarian abscess chapter, scenarios and Bhutan note"
      },
      {
       "t": "More morphine, and see in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would probably die during the night."
      },
      {
       "t": "Change the antibiotic, and wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It cannot clean the belly."
      },
      {
       "t": "A CT in a town four hours away",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She does not have four hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before home",
     "multi": true,
     "q": "What belongs to a good discharge? Select all.",
     "sec": "glance",
     "teach": "Finish 14 days, treat partner(s), no sex until both are done, HIV and syphilis tests, scan again, talk about fertility and early test in the next pregnancy. After menopause: look for cancer.",
     "options": [
      {
       "t": "Treat her partner too",
       "ok": true,
       "why": "Otherwise she gets it back within weeks.",
       "ref": "Tubo-ovarian abscess chapter, glance"
      },
      {
       "t": "Finish at least 14 days, and scan again",
       "ok": true,
       "why": "Remaining pus can flare up again.",
       "ref": "Tubo-ovarian abscess chapter, glance; repeat scan STANDARD"
      },
      {
       "t": "Tell her to test early in the next pregnancy",
       "ok": true,
       "why": "A scarred tube raises the risk of a pregnancy outside the womb. STANDARD.",
       "ref": "Tubo-ovarian abscess chapter, complications; STANDARD"
      },
      {
       "t": "Tell her that she can never have children",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Many women still can after this."
      },
      {
       "t": "Tell her family everything",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her illness is hers to tell, not yours."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pelvic infection + lump + fever: admit. Tablets are not enough.</b></li><li>Pregnancy test first.</li><li>Ceftriaxone + doxycycline + metronidazole. No better in 72 hours: drain.</li><li>Hard belly and low pressure: theatre now. Treat the partner.</li></ul>"
  });
})();
