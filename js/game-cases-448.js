/* Clinical Quest cases, set 448 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: bones and spine.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "spine-ankylosing-low-fall-collar-forced-weak",
   "chapter": "spinal-injury-adult",
   "chapterTitle": "Spinal injury — adults",
   "title": "A small fall, a stiff neck",
   "teaser": "A 58-year-old man from Paro with ankylosing spondylitis slipped on his doorstep. The ambulance pushed his bent neck straight into a collar. He walked to the ambulance; now his hands are weak. The neck X-ray is reported as 'old changes, no fracture'.",
   "specialty": "Orthopaedics / Emergency",
   "hue": 212,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bamboo Breaks",
   "diagnosis": "Unstable cervical fracture in ankylosing spondylitis with cord injury",
   "patient": "Man, 58 (70 kg)",
   "setting": "Emergency department",
   "vitals": {
    "BP": "82/46",
    "Pulse": "48",
    "SpO2": "94%",
    "Skin": "warm"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each movement at the break cuts further into the cord."
   },
   "objectives": [
    {
     "t": "Protect the spine as it is",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the right shock",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find every fracture",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p><b>Ankylosing spondylitis</b>, a small fall, a <b>forced collar</b>, and hands that are now weak.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fall, neck pain, usual posture, weakness timing, passing urine, breathing, blood thinners, drinking",
       "a": "<b>New neck pain; chin has pointed down for 10 years; weakness began when the collar was fitted; no urine since; no blood thinners or alcohol.</b>",
       "k": "key",
       "min": 1,
       "why": "New pain in a stiff spine is a fracture until excluded; weakness after the collar means that the forced posture did harm.",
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
       "t": "Bleeding first: chest, belly, pelvis, long bones; power, feeling, anal tone, breathing",
       "a": "<b>No bleeding site; power: shoulders 5, hands 2, legs 2; feeling lost below C7; weak anal tone; breathing with the belly.</b>",
       "k": "key",
       "min": 1,
       "why": "Bleeding must be excluded before blaming the nerves; belly breathing means weak chest muscles.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the whole spine",
       "tier": 1,
       "tat": 30,
       "a": "<b>Fracture straight through C6–C7, open at the front; a second one at T10.</b>",
       "k": "key",
       "why": "X-rays miss breaks in a fused spine; one fracture means the whole spine is imaged.",
       "sec": "invest"
      },
      {
       "t": "FAST scan, Hb, lactate",
       "tier": 1,
       "tat": 10,
       "a": "<b>No free fluid; Hb 14.1; lactate 1.8.</b>",
       "k": "key",
       "why": "These support that the low pressure is not from bleeding.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 2,
       "tat": 60,
       "a": "<b>Cord swollen at C7, with a small epidural clot.</b>",
       "k": "key",
       "why": "MRI follows CT whenever there are nerve signs; a clot may need surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The collar",
     "q": "What do you do about the collar?",
     "sec": "populations",
     "teach": "Fixed deformity: do not force into a collar. Keep in the usual posture with pillows, blocks and manual hold.",
     "options": [
      {
       "t": "Remove it and support his neck in its usual bent posture with pillows and blocks",
       "ok": true,
       "why": "Straightening opens the break at the front.",
       "ref": "Spinal injury chapter, populations"
      },
      {
       "t": "Tighten it",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It opens the fracture further."
      },
      {
       "t": "Take it off and let him sit up",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "His spine is unstable, and moving can cut the cord."
      },
      {
       "t": "Pull the head straight before CT",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This could cut the cord completely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Shock",
     "q": "BP 82/46, pulse 48, warm skin, no bleeding found. What is it, and what do you give?",
     "sec": "manage",
     "teach": "Neurogenic shock: slow pulse, warm skin. Fluids (small, 250–500 mL), then noradrenaline for MAP 75–80 (not actively above 90–95), 3–7 days; atropine for symptomatic bradycardia. Now: MAP = (82 + 2×46) ÷ 3 = 58.",
     "options": [
      {
       "t": "Neurogenic shock: a small fluid bolus, noradrenaline to a MAP of 75–80, atropine if the slow pulse causes trouble",
       "ok": true,
       "why": "His MAP is 58, and the injured cord needs flow.",
       "ref": "Spinal injury chapter, circulation"
      },
      {
       "t": "Bleeding; 5 litres of saline",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "No bleeding was found, and this much floods his lungs."
      },
      {
       "t": "BP 82 is good for the cord",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Low pressure kills more cord."
      },
      {
       "t": "Labetalol",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would slow the heart further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "A colleague asks for high-dose methylprednisolone. What do you say?",
     "sec": "manage",
     "teach": "NICE: do not use methylprednisolone, nimodipine or naloxone. AO Spine allows a 24 h infusion within 8 h as an option: surgeon's decision only.",
     "options": [
      {
       "t": "Not routine: harms are clear and benefit is doubtful; only the spinal surgeon may decide",
       "ok": true,
       "why": "It raises infection and bleeding.",
       "ref": "Spinal injury chapter, management"
      },
      {
       "t": "Give 30 mg/kg to all cord injuries",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "NICE advises against this."
      },
      {
       "t": "Dexamethasone for a month",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It has no proven role here."
      },
      {
       "t": "Nimodipine instead",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "NICE advises against this as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ward care",
     "multi": true,
     "q": "What else must be done in the first hours? Select all.",
     "sec": "manage",
     "teach": "Call the spinal surgeon at once; catheter; pressure care with log roll; watch breathing (vital capacity); clot prevention once safe; morphine titrated.",
     "options": [
      {
       "t": "Spinal surgeon now; urinary catheter",
       "ok": true,
       "why": "The clot and unstable fracture may need surgery.",
       "ref": "Spinal injury chapter, management"
      },
      {
       "t": "Turn by log roll every 2 hours, and check his breathing often",
       "ok": true,
       "why": "His skin has no feeling, and his chest muscles are weak.",
       "ref": "Spinal injury chapter, management and complications; interval STANDARD"
      },
      {
       "t": "Leave him on the hard board until surgery",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Sores begin within hours."
      },
      {
       "t": "Food and drink now",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "His gut is still, and he may vomit and need surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next fall",
     "scene": "<p>Next: a healthy <b>70-year-old</b> woman fell from standing. She has mild neck pain, full power, and can turn her head.</p>",
     "q": "Does she need imaging?",
     "sec": "presentation",
     "teach": "Canadian C-spine rule: age ≥ 65 is high risk → image (CT), even after a minor fall.",
     "options": [
      {
       "t": "Yes: aged 65 or over, so CT of the neck",
       "ok": true,
       "why": "Old bone breaks from a minor fall.",
       "ref": "Spinal injury chapter, populations"
      },
      {
       "t": "No: she can turn her head",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Age makes her high risk before movement is even tested."
      },
      {
       "t": "Give a collar for 6 weeks without a scan",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It treats a guess and causes sores."
      },
      {
       "t": "Bend and twist her neck to test it",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Never test movement in a high-risk neck."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Stiff fused spine + any fall + new pain = fracture</b>, even with a 'normal' X-ray. CT the whole spine.</li><li>Never force a bent neck straight.</li><li>Slow pulse + warm + low pressure = neurogenic, <b>after</b> bleeding is excluded. MAP 75–80.</li><li>Age 65 or over: image the neck even after small falls.</li></ul>"
  });

  add({
   "id": "hipfx-occult-normal-xray-aortic-stenosis-fall",
   "chapter": "hipfx-adult",
   "chapterTitle": "Hip Fracture in Older Adults",
   "title": "The X-ray is normal, but she cannot walk",
   "teaser": "An 84-year-old woman from Trashigang fell in the kitchen yesterday. Her hip X-ray is 'normal', so she was sent to the ward to 'mobilise'. She screams when her leg is turned. She says that she fainted before she fell.",
   "specialty": "Orthopaedics / Geriatrics",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Normal Is Not Enough",
   "diagnosis": "Occult hip fracture after a faint from aortic stenosis",
   "patient": "Woman, 84 (45 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "108/84",
    "Pulse": "92",
    "SpO2": "95%",
    "Hb": "9.9 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every day in bed brings pneumonia, sores and clots."
   },
   "objectives": [
    {
     "t": "Find the hidden break",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find why she fell",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Operate and get her walking",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p><b>Cannot stand</b> after a fall, with a <b>'normal' X-ray</b> and a faint.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the fall: dizzy, chest pain, breathless, palpitations; time on the floor, tablets, walking, memory",
       "a": "<b>Fainted while carrying water; breathless on stairs for months; on the floor for 9 hours; two pressure tablets; walked alone before; memory good.</b>",
       "k": "key",
       "min": 1,
       "why": "Fainting on effort points to the heart; hours on the floor injure muscle and kidney.",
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
       "t": "Leg position, gentle rotation, heel tap, nerves and pulses, heart, skin, chest, memory score",
       "a": "<b>Leg not short; severe groin pain on turning and heel tap; pulses good; harsh systolic murmur to the neck with slow-rising pulse; red heel; AMT 9/10.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain on turning with a normal film is a hidden fracture; the murmur explains the faint.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI (or CT) of the hip",
       "tier": 1,
       "tat": 60,
       "a": "<b>Undisplaced fracture through the neck of the femur.</b>",
       "k": "key",
       "why": "This finds the fracture that the X-ray misses.",
       "sec": "invest"
      },
      {
       "t": "ECG, echo",
       "tier": 1,
       "tat": 60,
       "a": "<b>Sinus rhythm, thick left ventricle; severe aortic stenosis, valve area 0.7 cm², good pumping.</b>",
       "k": "key",
       "why": "It changes the anaesthetic, not the need for surgery.",
       "sec": "invest"
      },
      {
       "t": "CK, creatinine, potassium, Hb, group",
       "tier": 1,
       "tat": 40,
       "a": "<b>CK 6,800; creatinine 1.6; K 4.6; Hb 9.9.</b>",
       "k": "key",
       "why": "A long lie broke down muscle; fluids protect the kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hidden",
     "q": "What does the 'normal' X-ray mean?",
     "sec": "ddx",
     "teach": "Occult hip fracture: normal X-ray + pain on turning or unable to stand → MRI or CT within a day.",
     "options": [
      {
       "t": "She may still have a fracture: MRI or CT today, and no walking until then",
       "ok": true,
       "why": "Walking on it could displace the bone.",
       "ref": "Hip fracture chapter, differential"
      },
      {
       "t": "No fracture; get her walking",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It can shift and need a bigger operation."
      },
      {
       "t": "A bruise; go home with paracetamol",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She cannot stand, so home is unsafe."
      },
      {
       "t": "Repeat the X-ray in 6 weeks",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Six weeks in bed could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain",
     "q": "What is the best pain relief for her?",
     "sec": "manage",
     "teach": "Paracetamol 1 g 6-hourly (45 kg: 15 mg/kg ≈ 650 mg if < 50 kg, STANDARD) + fascia iliaca block: bupivacaine up to 2 mg/kg = 90 mg = 18 mL of 0.5%. Small opioid doses. No NSAID (kidney).",
     "options": [
      {
       "t": "Paracetamol 650 mg 6-hourly and a fascia iliaca block with no more than 90 mg of bupivacaine",
       "ok": true,
       "why": "The maximum is 2 mg/kg × 45 kg = 90 mg.",
       "ref": "Hip fracture chapter, manage and drugs; paracetamol weight dose STANDARD"
      },
      {
       "t": "Bupivacaine 0.5% 40 mL",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is 200 mg, more than twice her maximum, and can stop the heart."
      },
      {
       "t": "Ibuprofen 400 mg three times daily",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Her kidneys are already injured."
      },
      {
       "t": "Nothing, as pain relief causes confusion",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Untreated pain causes more confusion."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heart",
     "q": "The echo shows severe aortic stenosis. The ward wants to cancel surgery. What do you say?",
     "sec": "manage",
     "teach": "Operate within 36 h: do not delay for the valve. Senior anaesthetist, arterial line, keep pressure up, avoid sudden vasodilation (careful with spinal). Refer the valve later.",
     "options": [
      {
       "t": "Operate within 36 hours with a senior anaesthetist who knows about the valve",
       "ok": true,
       "why": "Bed rest is more dangerous than careful surgery.",
       "ref": "Hip fracture chapter, manage; valve care STANDARD"
      },
      {
       "t": "Cancel; treat with bed rest",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Most people who are not operated on do badly."
      },
      {
       "t": "Replace the valve first, in 3 months",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The hip cannot wait for 3 months."
      },
      {
       "t": "Full-dose spinal without telling the anaesthetist",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Sudden loss of pressure with this valve can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 1",
     "multi": true,
     "q": "What do you order after surgery? Select all.",
     "sec": "manage",
     "teach": "Full weight-bearing, up on day 1, enoxaparin 40 mg daily (20 mg if creatinine clearance < 30, STANDARD), delirium prevention, food, bone protection: vitamin D and calcium first. CrCl: (140 − 84) × 45 × 0.85 ÷ (72 × 1.6) = 18.6: NO alendronate for her (not under 35); specialist: denosumab, watching calcium closely.",
     "options": [
      {
       "t": "Out of bed on day 1 with full weight on the leg",
       "ok": true,
       "why": "This prevents clots, sores and pneumonia.",
       "ref": "Hip fracture chapter, manage"
      },
      {
       "t": "Enoxaparin at the reduced dose of 20 mg daily",
       "ok": true,
       "why": "Her clearance is about 19 mL/min.",
       "ref": "Hip fracture chapter, drugs; reduced dose STANDARD"
      },
      {
       "t": "Vitamin D and calcium, and bone treatment chosen for her kidneys",
       "ok": true,
       "why": "She has osteoporosis by definition.",
       "ref": "Hip fracture chapter, secondary prevention"
      },
      {
       "t": "Bed rest for 6 weeks",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It is the main killer after a hip fracture."
      },
      {
       "t": "Restart both pressure tablets at full dose",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "BP 108 with aortic stenosis: this risks another faint."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Night 2",
     "q": "On night 2 she is confused and pulls out her drip. What do you do?",
     "sec": "complications",
     "teach": "Delirium: search for cause: pain, infection, urine retention, low oxygen, drugs, sodium. Family, glasses, light, sleep. No restraints; no benzodiazepine.",
     "options": [
      {
       "t": "Look for causes: oxygen, bladder, pain, infection, sodium; family beside her, light and glasses",
       "ok": true,
       "why": "Delirium is a sign of something to fix.",
       "ref": "Hip fracture chapter, complications; steps STANDARD"
      },
      {
       "t": "Diazepam 10 mg",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It deepens confusion and slows breathing."
      },
      {
       "t": "Tie her hands",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Restraint worsens fear and injury."
      },
      {
       "t": "It is dementia, so nothing can be done",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Her memory was 9/10 two days ago."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old person, fall, cannot stand, normal X-ray: still a hip fracture</b> → MRI or CT.</li><li>Always ask <b>why</b> she fell: a murmur changed the anaesthetic.</li><li>Block + paracetamol by weight. Surgery within 36 h. Up on day 1.</li><li>Calculate the kidney clearance before enoxaparin.</li></ul>"
  });

  add({
   "id": "shoulder-posterior-seizure-lightbulb-both-arms",
   "chapter": "shoulder-dislocation",
   "chapterTitle": "Shoulder dislocation",
   "title": "Both shoulders after the fit",
   "teaser": "A 33-year-old man from Phuentsholing had his first seizure last night. This morning he cannot turn either arm outwards. The front X-ray is reported as normal. The doctor calls it 'muscle pain after the fit' and gives diclofenac.",
   "specialty": "Orthopaedics / Emergency",
   "hue": 275,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Light Bulb",
   "diagnosis": "Bilateral posterior shoulder dislocation after a seizure",
   "patient": "Man, 33 (68 kg)",
   "setting": "Hospital, Phuentsholing",
   "vitals": {
    "Pulse": "88",
    "BP": "126/78",
    "SpO2": "98%",
    "Pain": "8/10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The dented bone heads are being ground down."
   },
   "objectives": [
    {
     "t": "See the hidden dislocation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Put it back safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause and nerves",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>After a <b>seizure</b>, both arms are <b>locked turned inwards</b>, with a 'normal' X-ray.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Seizure story, warning, tongue, alcohol, sleep, tablets, fever, past dislocation, numbness",
       "a": "<b>Shook for 3 minutes, bit his tongue; stopped heavy drinking 2 days ago; no past fits or dislocations; no numbness.</b>",
       "k": "key",
       "min": 1,
       "why": "Alcohol withdrawal explains the first fit; strong inward muscles pushed both shoulders backwards.",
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
       "t": "Outline, outward turning, feeling over the outer arm, wrist and finger power, pulses",
       "a": "<b>Front of both shoulders flat, coracoid sticks out; no outward turning at all; feeling and pulses normal.</b>",
       "k": "key",
       "min": 1,
       "why": "No outward turning is the key sign; nerve checks come before any pull.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Scapular Y or axillary view of both shoulders",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both heads lie behind the socket; dent in each head, about 20% of the surface.</b>",
       "k": "key",
       "why": "The front view misses half of these; one more view shows it.",
       "sec": "invest"
      },
      {
       "t": "CT of the shoulders",
       "tier": 1,
       "tat": 40,
       "a": "<b>Dents 20% and 25%; no other fracture.</b>",
       "k": "key",
       "why": "A dent over about 25% or a neck fracture changes the plan.",
       "sec": "invest"
      },
      {
       "t": "Glucose, sodium, calcium, magnesium; CT of the brain",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal except magnesium 0.6; CT normal.</b>",
       "k": "key",
       "why": "A first fit needs a cause; low magnesium belongs to heavy drinking.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is the diagnosis?",
     "sec": "presentation",
     "teach": "Posterior dislocation: seizure or electric shock; arm locked in internal rotation; nearly normal from the front ('light-bulb' head). Needs Y or axillary view.",
     "options": [
      {
       "t": "Posterior dislocation of both shoulders",
       "ok": true,
       "why": "Locked inward after a fit, proved on the second view.",
       "ref": "Shoulder chapter, presentation and populations"
      },
      {
       "t": "Muscle pain after the fit",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Sore muscles still allow outward turning."
      },
      {
       "t": "Frozen shoulder",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It takes months, not one night."
      },
      {
       "t": "Anterior dislocation",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Then the arm would be turned outwards."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before",
     "q": "What must be recorded before the reduction?",
     "sec": "presentation",
     "teach": "Axillary nerve (deltoid patch), radial pulse, hand sensation and movement, before and after. X-ray before in seizure cases: a neck fracture can be displaced by pulling.",
     "options": [
      {
       "t": "Feeling over the outer arm, pulse and hand movement, and an X-ray showing no neck fracture",
       "ok": true,
       "why": "Pulling on a hidden neck fracture separates the head.",
       "ref": "Shoulder chapter, presentation and tests"
      },
      {
       "t": "Nothing; pull at once",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "A fracture or nerve injury would be missed or blamed on you."
      },
      {
       "t": "Only his signature",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Consent is needed, but so is the nerve check."
      },
      {
       "t": "Full shoulder movements",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is locked, and forcing it breaks bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sedation",
     "q": "What sedation do you give for the reduction (68 kg)?",
     "sec": "drugs",
     "teach": "Ketamine 1–1.5 mg/kg IV = 68–102 mg by trained staff with monitoring; or morphine 0.1 mg/kg ≈ 7 mg + intra-articular lidocaine. Gentle traction with the arm bent across, then slow outward turning. Max plain lidocaine: 3 mg/kg would be 204 mg, so stop at the 200 mg limit = 20 mL of 1%.",
     "options": [
      {
       "t": "Ketamine 70–100 mg IV with a trained person, oxygen and monitoring; gentle traction then slow outward turning",
       "ok": true,
       "why": "This is 1–1.5 mg/kg × 68 kg.",
       "ref": "Shoulder chapter, drugs and manage; manoeuvre STANDARD"
      },
      {
       "t": "Ketamine 700 mg IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Four people pull hard without drugs",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Force breaks the dented head."
      },
      {
       "t": "Midazolam 15 mg with no monitoring",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "multi": true,
     "q": "What does he need for the fit itself? Select all.",
     "sec": "populations",
     "teach": "Alcohol withdrawal seizure: thiamine before glucose, magnesium, benzodiazepine by withdrawal score, no long-term antiseizure drug; no driving; follow-up. (STANDARD)",
     "options": [
      {
       "t": "Thiamine, magnesium replacement and a benzodiazepine by withdrawal score",
       "ok": true,
       "why": "The next fit or delirium may come within 2 days.",
       "ref": "STANDARD (not in chapter): alcohol withdrawal seizure"
      },
      {
       "t": "No driving or heights until reviewed; help with alcohol",
       "ok": true,
       "why": "Another fit on a roof or a road could kill him.",
       "ref": "STANDARD (not in chapter): first seizure advice"
      },
      {
       "t": "Phenytoin for life",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "A withdrawal seizure does not need lifelong treatment."
      },
      {
       "t": "A glass of ara to calm him",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "More alcohol restarts the cycle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "Both are back in place. What follows?",
     "sec": "manage",
     "teach": "Post-reduction X-ray, repeat nerve check, brace in slight outward rotation (not the usual inward sling; STANDARD), physiotherapy, orthopaedics. Dent > 25–40% or unstable: surgery.",
     "options": [
      {
       "t": "X-ray, repeat nerve check, brace with arms turned slightly outwards, orthopaedic review of the dents",
       "ok": true,
       "why": "An inward sling can let it slip out again.",
       "ref": "Shoulder chapter, after reduction; brace STANDARD"
      },
      {
       "t": "Usual sling with arms turned inwards, no X-ray",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This is the position in which it dislocated."
      },
      {
       "t": "Weight lifting next week",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "The capsule needs weeks to heal."
      },
      {
       "t": "No follow-up",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Dents can wear out the joint."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After a fit or electric shock, no outward turning = posterior dislocation.</b> Get a Y or axillary view.</li><li>A 'normal' front X-ray does not exclude it. Look at both sides.</li><li>Check nerve, pulse and neck fracture before pulling.</li><li>Then treat the fit: alcohol withdrawal, thiamine, no driving.</li></ul>"
  });

  add({
   "id": "supracondylar-pink-pulseless-passive-stretch-pain",
   "chapter": "supracondylar-child",
   "chapterTitle": "Supracondylar Fracture of the Humerus (Children)",
   "title": "His hand is pink",
   "teaser": "A 7-year-old boy from Haa fell from an apple tree. His elbow is broken with no pulse at the wrist, but 'the hand is pink, so it's fine'. A tight plaster was put on with the elbow fully bent. Six hours later he screams for more pain relief.",
   "specialty": "Paediatric orthopaedics",
   "hue": 140,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pink Is Not Safe",
   "diagnosis": "Displaced supracondylar fracture with artery injury and compartment syndrome",
   "patient": "Boy, 7 (22 kg)",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "132",
    "Pain": "10/10",
    "Hand": "pink, no pulse",
    "Fingers": "stiff"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The forearm muscles die within about six hours."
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
     "t": "Free, straighten and operate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the hand for life",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p><b>No wrist pulse</b>, a <b>tight bent plaster</b>, and pain that morphine does not touch.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of fall, wound, first pulse, plaster time, pain relief given, numbness, last meal",
       "a": "<b>Fell at 8 am; plaster at 10 am; pain worse since noon; two doses of morphine without relief; tingling fingers; ate at 7 am.</b>",
       "k": "key",
       "min": 1,
       "why": "Rising pain after a splint and despite morphine is the first sign of compartment syndrome.",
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
       "t": "Split the plaster to look: skin, forearm, passive finger stretch, OK sign, pulse, colour",
       "a": "<b>Forearm hard as wood; screams on gentle finger straightening; cannot make an OK sign; no pulse; hand still pink, refill 3 s.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain on stretching is the most reliable sign; the failed OK sign is a nerve injury; pink colour does not exclude it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray, front and side",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fully displaced (type III) fracture; the upper bone end points to the artery.</b>",
       "k": "key",
       "why": "This shows the size of the shift; it must not delay the release.",
       "sec": "invest"
      },
      {
       "t": "Doppler at the wrist",
       "tier": 1,
       "tat": 3,
       "a": "<b>Very faint flow.</b>",
       "k": "key",
       "why": "Pink from small side vessels only: the main artery is trapped.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What do you do in the next minute?",
     "sec": "manage",
     "teach": "Remove the whole plaster and padding to skin, extend the elbow to 20–30° of flexion, limb at heart level. No tight circular bandage.",
     "options": [
      {
       "t": "Cut off everything down to the skin and ease the elbow to 20–30° of bend",
       "ok": true,
       "why": "A bent, tight elbow closes the artery.",
       "ref": "Supracondylar chapter, management"
      },
      {
       "t": "Raise the arm high in a sling",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Height reduces blood flow in this case."
      },
      {
       "t": "More morphine and look in the morning",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The muscles will be dead by then."
      },
      {
       "t": "Bend the elbow more to hold the bone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This cuts off the last blood supply."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Pain is worse on stretching, and the forearm is hard. What is it?",
     "sec": "complications",
     "teach": "Compartment syndrome: clinical diagnosis; pain out of proportion + passive stretch. Pulse and pallor are late. Untreated → Volkmann contracture.",
     "options": [
      {
       "t": "Compartment syndrome: theatre for release now",
       "ok": true,
       "why": "Muscle is dying under pressure.",
       "ref": "Supracondylar chapter, complications"
      },
      {
       "t": "Normal fracture pain",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Normal pain settles with splint and morphine."
      },
      {
       "t": "A spoiled child",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is losing the use of his hand."
      },
      {
       "t": "No, as his hand is pink",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Skin can be pink while muscle dies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surgery",
     "multi": true,
     "q": "What happens in theatre? Select all.",
     "sec": "manage",
     "teach": "Urgent closed (or open) reduction and pins. Pulse returns in most. If white or no flow after reduction: explore the artery. Release (fasciotomy) for compartment syndrome.",
     "options": [
      {
       "t": "Reduce and pin the fracture, then check the pulse",
       "ok": true,
       "why": "Straightening the bone often frees the artery.",
       "ref": "Supracondylar chapter, management"
      },
      {
       "t": "Open the tight forearm compartments",
       "ok": true,
       "why": "Only the knife relieves this pressure.",
       "ref": "Supracondylar chapter, complications; fasciotomy STANDARD"
      },
      {
       "t": "Explore the artery if blood flow does not return",
       "ok": true,
       "why": "A trapped or torn artery must be repaired.",
       "ref": "Supracondylar chapter, white pulseless hand"
      },
      {
       "t": "A new full plaster only",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The pressure would rebuild."
      },
      {
       "t": "Traction for 3 weeks",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "This leaves the muscle to die."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain drugs",
     "q": "What pain relief for 22 kg while theatre prepares?",
     "sec": "drugs",
     "teach": "Morphine 0.1 mg/kg = 2.2 mg IV titrated; paracetamol 15 mg/kg = 330 mg. No nerve block before release (hides pain). Do not delay for a full stomach: rapid-sequence induction.",
     "options": [
      {
       "t": "Morphine 2.2 mg IV titrated and paracetamol 330 mg; no nerve block",
       "ok": true,
       "why": "0.1 mg/kg and 15 mg/kg × 22 kg; a block would hide the warning pain.",
       "ref": "Supracondylar chapter, drugs"
      },
      {
       "t": "Morphine 22 mg IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose and can stop his breathing."
      },
      {
       "t": "A long-acting nerve block",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It would hide continuing muscle death."
      },
      {
       "t": "No drugs until surgery",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "He is in severe pain and needs relief now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "After surgery the pulse is back. He still cannot make an OK sign. What do you tell his parents?",
     "sec": "presentation",
     "teach": "AIN palsy: usually recovers in 6–12 weeks, up to 6 months. Hourly neurovascular checks for 24 h. Pins out at 3–4 weeks. Return for growth deformity.",
     "options": [
      {
       "t": "This nerve usually recovers over weeks to months; hourly checks tonight, pins out at 3–4 weeks",
       "ok": true,
       "why": "Bruised nerves heal once the bone is straight.",
       "ref": "Supracondylar chapter, typical patient and management; time STANDARD"
      },
      {
       "t": "The nerve is cut; the hand is lost",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Most of these nerves recover fully."
      },
      {
       "t": "Explore the nerve tonight",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It is watched first, as most recover."
      },
      {
       "t": "No checks needed now",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Swelling can return overnight."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child with a broken elbow: pulse, OK sign, thumbs-up, finger spread</b>, before and after.</li><li>Pink with no pulse is not safe.</li><li>Pain despite morphine + pain on finger stretch = <b>compartment syndrome</b>: split to skin, then theatre.</li><li>Splint at 20–30°, never fully bent, never tight.</li></ul>"
  });

  add({
   "id": "childfx-baby-5m-femur-rolled-off-bed-bruise",
   "chapter": "fractures-child",
   "chapterTitle": "Common fractures in children",
   "title": "He rolled off the bed",
   "teaser": "A 5-month-old baby has a swollen thigh. The X-ray shows a broken femur. The father says, 'He rolled off the bed.' The mother stays silent and looks at the floor. The team plans a plaster and discharge tonight.",
   "specialty": "Paediatrics / Child protection",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Those Who Cannot Walk",
   "diagnosis": "Femoral fracture in a non-mobile infant: suspected abuse",
   "patient": "Boy, 5 months (6.6 kg)",
   "setting": "Emergency department",
   "vitals": {
    "Pulse": "162",
    "Temp": "36.8 °C",
    "Hb": "9.1 g/dL",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next injury may be to his brain."
   },
   "objectives": [
    {
     "t": "Match the story to the age",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for more injuries",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep him safe",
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
     "t": "Unsafe drug or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying limb- or life-saving care."
    }
   ],
   "intro": "<p>A <b>broken femur</b> in a baby who cannot roll, crawl or walk.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact story from each parent alone, when, delay, what he can do, birth, bone disease in family, who cares for him",
       "a": "<b>Father: 'this morning'; mother alone: 'last night; I was afraid'; he cannot roll yet; normal birth; no bone disease in the family; father was alone with him.</b>",
       "k": "key",
       "min": 1,
       "why": "Two different stories, a delay and an act he cannot do: these are the warning signs.",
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
       "t": "Whole baby undressed: skin, ears, mouth, head size, eyes, ribs, belly, thigh pulses; growth",
       "a": "<b>Finger-shaped bruise on the chest, torn skin under the upper lip; fontanelle soft; thigh swollen, foot warm; weight falling across lines; whites of eyes normal, not blue.</b>",
       "k": "key",
       "min": 1,
       "why": "Bruises in a baby who does not move are never normal; white eyes argue against brittle bones.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Skeletal survey (with a repeat at 11–14 days)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Spiral break of the femur, and three healing back-rib breaks about 2 weeks old.</b>",
       "k": "key",
       "why": "Broken back ribs of different age come from squeezing.",
       "sec": "invest"
      },
      {
       "t": "CT of the head; eye specialist",
       "tier": 1,
       "tat": 60,
       "a": "<b>No bleed; no bleeding in the retina.</b>",
       "k": "key",
       "why": "A baby under one with suspected abuse needs his brain checked even if he looks well.",
       "sec": "invest"
      },
      {
       "t": "CBC, clotting, calcium, phosphate, ALP, vitamin D",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal except Hb 9.1.</b>",
       "k": "key",
       "why": "These exclude bleeding disease and rickets as causes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The story",
     "q": "Does the story fit?",
     "sec": "populations",
     "teach": "Non-mobile infant + any fracture → safeguarding. A 5-month-old who does not roll cannot roll off the bed.",
     "options": [
      {
       "t": "No: he cannot roll yet; this needs a child-protection assessment",
       "ok": true,
       "why": "Story and ability do not match.",
       "ref": "Child fractures chapter, populations"
      },
      {
       "t": "Yes: babies fall all the time",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A short fall rarely breaks a femur, and he cannot roll."
      },
      {
       "t": "The father is respected, so yes",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Status does not decide whether a child is safe."
      },
      {
       "t": "Brittle bones for sure",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is tested, but bruises and healing ribs point to injury."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pain",
     "q": "Pain relief for 6.6 kg?",
     "sec": "drugs",
     "teach": "Paracetamol 15 mg/kg = 99 mg 6-hourly; ibuprofen 10 mg/kg = 66 mg (from 3 months, STANDARD); morphine 0.1 mg/kg = 0.66 mg IV (reduce to 0.05 mg/kg under 6 months, STANDARD). Splint first.",
     "options": [
      {
       "t": "Splint, paracetamol 100 mg and ibuprofen 66 mg; small IV morphine 0.3 mg if still in pain, with monitoring",
       "ok": true,
       "why": "Doses by 6.6 kg; young babies are sensitive to morphine.",
       "ref": "Child fractures chapter, drugs; infant dose STANDARD"
      },
      {
       "t": "Morphine 6.6 mg IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose and can stop his breathing."
      },
      {
       "t": "Babies do not feel pain",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "They do, and it raises stress and blood loss."
      },
      {
       "t": "Aspirin",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is not given to children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "What do you do tonight? Select all.",
     "sec": "manage",
     "teach": "Admit to a safe place; tell a senior and the child-protection service; talk calmly, no accusation; document words exactly, with drawings and photographs by policy; check siblings.",
     "options": [
      {
       "t": "Admit him, and call the senior doctor and child-protection service now",
       "ok": true,
       "why": "A child who is hurt once is hurt again.",
       "ref": "Child fractures chapter, safeguarding; Bhutan pathway STANDARD"
      },
      {
       "t": "Write the exact words of each parent, and draw every bruise",
       "ok": true,
       "why": "Accurate notes protect him later.",
       "ref": "STANDARD (not in chapter): safeguarding records"
      },
      {
       "t": "Ask about brothers and sisters, and his mother's own safety",
       "ok": true,
       "why": "Others in the home may be in danger too.",
       "ref": "STANDARD (not in chapter): household safety"
      },
      {
       "t": "Accuse the father in the corridor",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It can make him take the baby away."
      },
      {
       "t": "Plaster and home, with review next week",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He would return to the place of danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "They leave",
     "q": "The father says, 'We are leaving now,' and picks him up. What do you do?",
     "sec": "manage",
     "teach": "Child's safety first: do not let the baby leave; call senior, security, child-protection officer/police by hospital protocol. Stay calm.",
     "options": [
      {
       "t": "Stay calm, explain that he needs hospital treatment, and call the senior, security and child-protection officer at once",
       "ok": true,
       "why": "His safety comes before his parents' wishes.",
       "ref": "STANDARD (not in chapter): child protection law and hospital protocol"
      },
      {
       "t": "Let them sign and go",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A signature does not protect a baby."
      },
      {
       "t": "Fight for the baby",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "A struggle can injure him."
      },
      {
       "t": "Ask the grandmother to decide",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The law and the doctors must act."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A toddler",
     "scene": "<p>Next: a <b>2-year-old</b> who runs everywhere refuses to walk after tripping on a mat. Same story from all; no bruises; X-ray normal; no fever; tender over the lower shin.</p>",
     "q": "What is likely?",
     "sec": "invest",
     "teach": "Toddler's fracture: walking child, twist, normal first film; repeat at 7–10 days. Check temperature and CRP for bone infection.",
     "options": [
      {
       "t": "Toddler's fracture: splint, and repeat the X-ray at 7–10 days",
       "ok": true,
       "why": "The story fits the age, and new bone will show the crack.",
       "ref": "Child fractures chapter, tests"
      },
      {
       "t": "Abuse; police at once",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The story, age and body all fit an accident."
      },
      {
       "t": "Nothing is wrong; make him walk",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A normal first film does not exclude it."
      },
      {
       "t": "MRI and biopsy tonight",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "He is well, with no fever."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Those who don't cruise rarely bruise, and rarely break.</b></li><li>Fracture before walking: undress the baby, skeletal survey, CT head if under one year.</li><li>Hear each parent alone. Write the exact words. Do not accuse.</li><li>Do not let a child go home into danger.</li></ul>"
  });
})();
