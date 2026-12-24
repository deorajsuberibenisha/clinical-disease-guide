/* Clinical Quest cases, set 470 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: heat, falls and failing organs.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "too-hot-to-touch-23m",
   "chapter": "stimulant-toxicity",
   "chapterTitle": "Stimulant toxicity (amphetamine, methamphetamine, cocaine, MDMA)",
   "title": "Too hot to touch",
   "teaser": "Police bring in a 23-year-old man who was running in the road, soaked in sweat. Four people hold him face down. He suddenly becomes quiet.",
   "specialty": "Emergency / Toxicology",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Cool the Brain",
   "diagnosis": "Stimulant toxicity with dangerous overheating",
   "patient": "Man, 23 years, 60 kg",
   "setting": "Border district hospital emergency room",
   "vitals": {
    "Temp": "41.3 °C",
    "Pulse": "168",
    "BP": "186/108",
    "RR": "38"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "At 41 °C, muscle, brain and liver begin to cook."
   },
   "objectives": [
    {
     "t": "See the medical emergency behind the behaviour",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calm and cool at the same time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the drugs that make it worse",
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
   "intro": "<p>He was <b>wild, sweating and burning hot</b>. Now he has gone <b>quiet under four men</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What he took and when, tablets, alcohol, past illness, chest pain, headache, fits, packets swallowed",
       "a": "<b>Friends say 'ice', smoked through the night; no alcohol; no illness; clutched his chest earlier; no fit; swallowed nothing.</b>",
       "k": "key",
       "min": 1,
       "why": "Ask friends gently, and promise that you are there to treat, not to judge.",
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
       "t": "Turn him off his face first; then pupils, skin, muscle tone, jerks at the ankle, neck, chest, urine",
       "a": "<b>Big pupils; soaking wet; no ankle jerking; neck soft; heart sounds normal; urine like cola.</b>",
       "k": "key",
       "min": 1,
       "why": "Wet skin separates this from the dry, hot poisonings. Cola urine means broken muscle.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, sodium, potassium, CK, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Glucose 88 mg/dL; sodium 138; potassium 5.8; CK 24,000 U/L; creatinine 1.8 mg/dL.</b>",
       "k": "key",
       "why": "Muscle is breaking down and leaking potassium.",
       "sec": "invest"
      },
      {
       "t": "ECG and troponin",
       "tier": 1,
       "tat": 10,
       "a": "<b>Fast sinus rhythm, no ST rise; first troponin normal.</b>",
       "k": "key",
       "why": "He clutched his chest. These drugs can close the heart's arteries.",
       "sec": "invest"
      },
      {
       "t": "Urine strip",
       "tier": 1,
       "tat": 5,
       "a": "<b>Blood strongly positive, but no red cells under the microscope.</b>",
       "k": "key",
       "why": "That is muscle pigment, not bleeding.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "He is quiet now, face down under four men. What do you do first?",
     "sec": "pearls",
     "teach": "Never hold a hot, agitated person face down. Quiet may mean that he has stopped breathing. Turn him over, open the airway, and check breathing.",
     "options": [
      {
       "t": "Turn him over at once, and check his airway and breathing",
       "ok": true,
       "why": "Struggling against force raises heat and acid, and people die this way.",
       "ref": "Stimulant chapter, pearls"
      },
      {
       "t": "Good, he is calm at last: write the notes",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He may be dying in front of you."
      },
      {
       "t": "Tie his wrists and ankles more tightly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It adds heat and muscle damage."
      },
      {
       "t": "Wait for the police report",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His body cannot wait for paper."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calm",
     "q": "He begins to fight again. Which drug first, for 60 kg?",
     "sec": "manage",
     "teach": "Benzodiazepine IV in steps: diazepam 5–10 mg or midazolam 2.5–5 mg, repeated. It treats agitation, pressure, pulse and fits together.",
     "options": [
      {
       "t": "Diazepam 5–10 mg IV, repeated until he is calm",
       "ok": true,
       "why": "One drug lowers the heat, the pulse and the pressure.",
       "ref": "Stimulant chapter, manage"
      },
      {
       "t": "Propranolol for the fast pulse",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "With some stimulants it can close the heart's arteries and raise the pressure."
      },
      {
       "t": "Haloperidol alone as the first drug",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It can make overheating and fits more likely."
      },
      {
       "t": "Diazepam 100 mg IV at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose would stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heat",
     "q": "The temperature is 41.3 °C. How do you bring it down?",
     "sec": "scenarios",
     "teach": "Above 40 °C: undress, spray and fan, ice packs or an ice bath, now. Paracetamol does not work, as the heat comes from muscle (STANDARD). Not controlled: paralyse and ventilate.",
     "options": [
      {
       "t": "Undress him, wet and fan him, and add ice packs or an ice bath",
       "ok": true,
       "why": "Each minute above 40 °C costs brain and liver.",
       "ref": "Stimulant chapter, manage and scenarios"
      },
      {
       "t": "Paracetamol by mouth",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The heat comes from muscles, not from fever, so it will not work."
      },
      {
       "t": "A blanket, as he is shivering",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would trap the heat inside him."
      },
      {
       "t": "Wait for the sedation to cool him",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "That is far too slow at 41.3 °C."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dark urine",
     "multi": true,
     "q": "CK 24,000, potassium 5.8 and cola urine. What is needed? Select all.",
     "sec": "manage",
     "teach": "Much IV fluid, hourly urine, ECG and potassium checks, search for swollen limbs. If he needs a tube: rocuronium, never succinylcholine.",
     "options": [
      {
       "t": "Plenty of IV fluid, with hourly urine measurement",
       "ok": true,
       "why": "It washes the pigment out of the kidneys.",
       "ref": "Stimulant chapter, manage"
      },
      {
       "t": "Repeat potassium and ECG within hours",
       "ok": true,
       "why": "Dying muscle goes on leaking potassium.",
       "ref": "Stimulant chapter, investigations"
      },
      {
       "t": "Avoid succinylcholine if he must be intubated",
       "ok": true,
       "why": "It would push the potassium higher and could stop his heart.",
       "ref": "Stimulant chapter, pearls"
      },
      {
       "t": "Furosemide first, before any fluid",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "He is dry from hours of sweating."
      },
      {
       "t": "Ibuprofen for the muscle pain",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It harms kidneys that are already failing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "After a party a woman of 20 has a fit. She drank many litres of water with an ecstasy tablet. Sodium is 121. What stops the fits?",
     "sec": "scenarios",
     "teach": "MDMA + much water = low sodium. With fits: 3% saline (100–150 mL quickly, STANDARD). No more plain water. Do not correct too far, too fast.",
     "options": [
      {
       "t": "A small, quick dose of 3% saline",
       "ok": true,
       "why": "A small rise in sodium lets the brain swell less, and the fit stops.",
       "ref": "Stimulant chapter, scenarios; volume STANDARD"
      },
      {
       "t": "Two litres of 5% dextrose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is water with sugar, and lowers the sodium further."
      },
      {
       "t": "Phenytoin alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The fits come from low sodium, and will go on."
      },
      {
       "t": "Let her drink more water",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Too much water is what caused it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wild, wet and hot is a medical emergency, not bad behaviour.</b></li><li>Benzodiazepine first, and cool at the same time.</li><li>Never hold anyone face down.</li><li>Dark urine: fluids, potassium, CK.</li></ul>"
  });

  add({
   "id": "fell-from-the-roof-41m",
   "chapter": "foot-fractures",
   "chapterTitle": "Foot fractures: metatarsal, Lisfranc and calcaneal",
   "title": "He landed on his feet",
   "teaser": "A 41-year-old man slipped from a roof and landed on both feet. 'Only my heels hurt,' he says. The ward wants to walk him to the X-ray room.",
   "specialty": "Orthopaedics / Trauma",
   "hue": 95,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Heels Point to the Spine",
   "diagnosis": "Heel bone fractures with a hidden spine fracture",
   "patient": "Man, 41 years, 66 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "96",
    "BP": "134/84",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "An unstable spine can injure the cord with one careless move."
   },
   "objectives": [
    {
     "t": "Follow the force upwards",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the spine",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch the foot, and find the missed injuries",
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
   "intro": "<p>He <b>fell four metres and landed on his heels</b>. Both heels are swollen and very painful.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Height, landing, head, neck, back, belly, numbness, passing urine, medicines, tetanus",
       "a": "<b>Four metres; both heels; did not hit his head; 'a little' back pain, only when asked; no numbness; has passed urine; no blood thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain in the heels hides pain in the back. You must ask.",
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
       "t": "Both heels and soles, calves, knees, hips, pelvis, whole spine by log-roll, legs, saddle feeling",
       "a": "<b>Heels wide and bruised; soles soft; spine very tender at one point at the waist; legs strong; feeling normal; pelvis stable.</b>",
       "k": "key",
       "min": 1,
       "why": "Force travels from heel to knee, hip, pelvis and spine. Examine every stop.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-rays of both heels",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both heel bones crushed.</b>",
       "k": "key",
       "why": "Always film both sides after such a fall.",
       "sec": "invest"
      },
      {
       "t": "X-ray or CT of the spine",
       "tier": 1,
       "tat": 30,
       "a": "<b>Burst fracture of the first lumbar bone; canal not narrowed much.</b>",
       "k": "key",
       "why": "This was the injury that nobody had mentioned.",
       "sec": "invest"
      },
      {
       "t": "CT of the heels",
       "tier": 2,
       "tat": 40,
       "a": "<b>The joint surface is in several pieces on the right.</b>",
       "k": "key",
       "why": "It decides whether an operation can help.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next look",
     "q": "Both heel bones are broken. Which other injury must you look for?",
     "sec": "scenarios",
     "teach": "Fall from height + heel fracture = look at the lumbar spine. Also the other heel, knees, hips, pelvis.",
     "options": [
      {
       "t": "A fracture of the lower spine",
       "ok": true,
       "why": "The same force that crushed the heels went up the back.",
       "ref": "Foot fracture chapter, scenarios and Bhutan note"
      },
      {
       "t": "A broken nose",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He did not hit his face, and it is no threat."
      },
      {
       "t": "A shoulder dislocation",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The force did not pass through his arms."
      },
      {
       "t": "None: he would have complained",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He said 'only my heels hurt'."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Move him",
     "q": "He needs to go to X-ray. How does he travel?",
     "sec": "pearls",
     "teach": "Flat on a firm trolley, log-rolled by four people, until the spine is cleared. No sitting, no walking.",
     "options": [
      {
       "t": "Lying flat on a firm trolley, turned like a log",
       "ok": true,
       "why": "A broken spine can shift and injure the cord.",
       "ref": "Foot fracture chapter, pearls; method STANDARD"
      },
      {
       "t": "Walking on his toes",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Each step could harm the cord."
      },
      {
       "t": "Sitting in a wheelchair",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Sitting bends and loads the broken bone."
      },
      {
       "t": "On a colleague's back",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It bends the spine in the worst way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The foot",
     "q": "Six hours later he has terrible pain in the right foot, worse when you move his toes. The sole is hard. What is it?",
     "sec": "complications",
     "teach": "Compartment syndrome of the foot: pain beyond the injury, pain on stretching the toes, hard sole. Pulses may be normal. Urgent surgeon.",
     "options": [
      {
       "t": "Pressure trapped in the foot: loosen everything, and call the surgeon now",
       "ok": true,
       "why": "Muscle dies within hours, even with a normal pulse.",
       "ref": "Foot fracture chapter, complications"
      },
      {
       "t": "Normal pain after a fracture: more tablets",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This pain is out of proportion, and growing."
      },
      {
       "t": "A tight bandage and ice",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would add pressure to a tight space."
      },
      {
       "t": "Wait until the pulse disappears",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The pulse goes far too late to save the muscle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Plan",
     "multi": true,
     "q": "What belongs in the plan for his heels? Select all.",
     "sec": "manage",
     "teach": "Raise, ice, rest from weight, CT, surgery later when the swelling has gone (if indicated), blood clot risk check, stop smoking.",
     "options": [
      {
       "t": "Raise the feet, and let no weight on them",
       "ok": true,
       "why": "It limits swelling and blisters.",
       "ref": "Foot fracture chapter, manage"
      },
      {
       "t": "CT, and surgery later if the joint surface needs it",
       "ok": true,
       "why": "Skin that is swollen heals badly after surgery.",
       "ref": "Foot fracture chapter, manage"
      },
      {
       "t": "Check his risk of leg clots while he cannot walk",
       "ok": true,
       "why": "Both legs are out of use, which raises the risk.",
       "ref": "Foot fracture chapter, manage"
      },
      {
       "t": "Walk early to 'harden' the bone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would crush the pieces further."
      },
      {
       "t": "Massage with hot oil",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It adds swelling and skin damage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Missed midfoot",
     "q": "A footballer twisted his foot. X-ray lying down is 'normal', but he cannot stand on it, and there is a bruise on the sole. What do you do?",
     "sec": "scenarios",
     "teach": "Bruise on the sole + pain in the middle of the foot = Lisfranc injury until excluded. X-ray while standing, or CT.",
     "options": [
      {
       "t": "Take X-rays while he stands, or a CT",
       "ok": true,
       "why": "The gap between the bones only shows under weight.",
       "ref": "Foot fracture chapter, scenarios and pearls"
      },
      {
       "t": "Call it a sprain, and let him play next week",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The arch can collapse, with pain for life."
      },
      {
       "t": "Inject steroid",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hides the pain and weakens the ligaments."
      },
      {
       "t": "Plaster for one week, without a diagnosis",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is too short, and the injury stays unknown."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Landed on the heels? Examine the spine.</b></li><li>Flat and log-rolled until the spine is cleared.</li><li>Pain out of proportion with a hard sole: surgeon now.</li><li>Bruise on the sole: standing X-ray.</li></ul>"
  });

  add({
   "id": "upside-down-sleep-54m",
   "chapter": "hepatic-encephalopathy",
   "chapterTitle": "Hepatic encephalopathy",
   "title": "Awake all night, asleep all day",
   "teaser": "A 54-year-old man with a scarred liver sleeps by day and wanders by night. Today he put his boots in the oven. The family asks for a sleeping tablet.",
   "specialty": "Hepatology / Medicine",
   "hue": 50,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clear the Fog",
   "diagnosis": "Hepatic encephalopathy set off by infected belly fluid",
   "patient": "Man, 54 years, 59 kg",
   "setting": "Regional hospital medical ward",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "98",
    "BP": "102/62",
    "Glucose": "94 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The poison his liver cannot clear is reaching his brain."
   },
   "objectives": [
    {
     "t": "Recognise a failing liver's brain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Hunt the trigger",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Clear the poison, and feed him",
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
   "intro": "<p>He <b>sleeps by day, wanders by night</b>, and today does not know the month. His belly is swollen.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alcohol, last drink, bowels, black stool, new tablets, water tablets, fever, falls, food, past attacks",
       "a": "<b>Ara for 20 years, stopped four months ago; no stool for four days; no black stool; cough syrup with codeine; furosemide; belly pain since yesterday; no fall; first attack.</b>",
       "k": "key",
       "min": 1,
       "why": "Constipation, codeine and infection are three triggers in one man.",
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
       "t": "Orientation, hands held out, eyes, belly, stool on the glove, head, limbs",
       "a": "<b>Wrong month; hands flap like wings; yellow eyes; belly full of fluid and tender; brown hard stool; no head injury; limbs equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Flapping with disorientation in time is grade II.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Belly fluid by needle: cells and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Neutrophils 640 per µL; culture pending.</b>",
       "k": "key",
       "why": "250 or more means infected fluid. It must be tested in every such patient. Limit STANDARD.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, creatinine, blood count, INR",
       "tier": 1,
       "tat": 25,
       "a": "<b>Sodium 129; potassium 2.9; creatinine 1.4 mg/dL; haemoglobin 10.6 g/dL; INR 1.9.</b>",
       "k": "key",
       "why": "Low potassium makes the body produce more ammonia.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>94 mg/dL.</b>",
       "k": "key",
       "why": "Low sugar is common in liver failure, and quickly excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Night wandering, wrong month, flapping hands, scarred liver. What is this?",
     "sec": "presentation",
     "teach": "Hepatic encephalopathy, grade II. I: sleep turned round. II: disorientated in time, flap. III: sleepy but rousable. IV: coma. Always exclude low sugar, bleeding in the head, infection.",
     "options": [
      {
       "t": "Hepatic encephalopathy, grade II",
       "ok": true,
       "why": "The flap and the sleep pattern are typical.",
       "ref": "Encephalopathy chapter, presentation"
      },
      {
       "t": "Dementia",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not begin within days."
      },
      {
       "t": "Alcohol withdrawal",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "His last drink was four months ago."
      },
      {
       "t": "Bad temper",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A confused man with liver disease is ill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ammonia",
     "q": "The laboratory cannot measure ammonia. Does that stop you?",
     "sec": "pearls",
     "teach": "No. Diagnosis is by the bedside. Ammonia does not grade or guide treatment. (A normal value makes it unlikely.)",
     "options": [
      {
       "t": "No: the diagnosis is made at the bedside",
       "ok": true,
       "why": "The number neither proves it nor guides treatment.",
       "ref": "Encephalopathy chapter, glance and pearls"
      },
      {
       "t": "Yes: send blood to another town first",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "He would lose days while his brain worsens."
      },
      {
       "t": "Yes: treat only if it is above 100",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No such limit guides treatment."
      },
      {
       "t": "No: just wait and see",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He needs treatment today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Trigger",
     "multi": true,
     "q": "Which triggers do you treat today? Select all.",
     "sec": "manage",
     "teach": "Infected fluid: cefotaxime or ceftriaxone + albumin (STANDARD). Replace potassium. Stop codeine and pause the diuretic. Open the bowels.",
     "options": [
      {
       "t": "The infected belly fluid: antibiotics now",
       "ok": true,
       "why": "Neutrophils of 640 mean infection, which can kill within days.",
       "ref": "Encephalopathy chapter, manage and scenarios"
      },
      {
       "t": "The low potassium, and pause the water tablet",
       "ok": true,
       "why": "2.9 raises ammonia and endangers the heart.",
       "ref": "Encephalopathy chapter, manage"
      },
      {
       "t": "Stop codeine",
       "ok": true,
       "why": "It slows the bowels and clouds the brain.",
       "ref": "Encephalopathy chapter, manage"
      },
      {
       "t": "Give a sleeping tablet at night",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A sedative can push him into coma."
      },
      {
       "t": "Ignore the fever: 37.9 °C is mild",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In a failing liver, infection may show no more than this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lactulose",
     "q": "How do you use lactulose?",
     "sec": "manage",
     "teach": "20–30 mL two to four times a day. Aim: 2–3 soft stools a day. More is not better: diarrhoea dries him out. Cannot swallow: by tube or enema.",
     "options": [
      {
       "t": "20–30 mL two to four times a day, until he has 2–3 soft stools a day",
       "ok": true,
       "why": "It traps ammonia in the bowel and carries it out.",
       "ref": "Encephalopathy chapter, manage"
      },
      {
       "t": "Until he has ten watery stools a day",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He would lose water and salts, and become more confused."
      },
      {
       "t": "One spoon at bedtime",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "That will not clear the ammonia."
      },
      {
       "t": "Only if constipated",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It treats the brain as well as the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Food",
     "q": "The family has stopped all eggs, meat and lentils, 'to rest the liver'. What do you advise?",
     "sec": "pearls",
     "teach": "Do not restrict protein: 1.2–1.5 g/kg × 59 kg = 71–89 g a day, with a late evening snack. Add rifaximin if it returns despite lactulose.",
     "options": [
      {
       "t": "Give him protein again, about 70–90 g a day, and a snack at bedtime",
       "ok": true,
       "why": "Muscle also clears ammonia, and starving him makes it worse.",
       "ref": "Encephalopathy chapter, manage and pearls"
      },
      {
       "t": "Good: no protein for a year",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would waste away, and the attacks would increase."
      },
      {
       "t": "Only sugar water",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not feed the muscle that he needs."
      },
      {
       "t": "A cup of ara for appetite",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It destroys what liver is left."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Confused with liver disease: check sugar, tap the belly, find the trigger.</b></li><li>Lactulose to 2–3 soft stools a day.</li><li>No sedatives, and no codeine.</li><li>Feed protein. Do not starve him.</li></ul>"
  });

  add({
   "id": "one-white-lung-19f",
   "chapter": "tb-pleural-effusion",
   "chapterTitle": "Tuberculous pleural effusion",
   "title": "Half of her chest is silent",
   "teaser": "A 19-year-old student has had fever and a stabbing side pain for three weeks. Two antibiotics did not help. One side of her chest gives no sound.",
   "specialty": "Respiratory / Infectious disease",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lymphocytes Tell",
   "diagnosis": "Tuberculous pleural effusion",
   "patient": "Woman, 19 years, 44 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.2 °C",
    "Pulse": "102",
    "RR": "26",
    "SpO2": "94%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Fluid is squeezing her lung."
   },
   "objectives": [
    {
     "t": "Read the fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat without waiting for a germ",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when it is not TB",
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
   "intro": "<p>Three weeks of <b>evening fever and a stabbing pain</b> on the right side. Now she is breathless on the stairs.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever pattern, sweats, weight, cough, sputum, contact, HIV, joint pains, leg swelling, smoking",
       "a": "<b>Evening fever; night sweats; lost 3 kg; dry cough; dormitory friend treated for TB; no joint pain or leg swelling; never smoked.</b>",
       "k": "key",
       "min": 1,
       "why": "Three weeks, sweats, weight loss and a contact in a young woman point to TB.",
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
       "t": "Tapping and listening, windpipe, nodes, joints, legs",
       "a": "<b>Right side dull like stone up to the shoulder blade, with no breath sounds; windpipe slightly to the left; no nodes; legs normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Stony dullness means fluid. Pneumonia sounds dull, but with loud breath sounds.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray and ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fluid fills half of the right side; no pockets inside.</b>",
       "k": "key",
       "why": "Ultrasound finds the safe place for the needle.",
       "sec": "invest"
      },
      {
       "t": "Fluid: colour, protein, LDH, cells, glucose, ADA, Xpert, culture, cancer cells",
       "tier": 1,
       "tat": 45,
       "a": "<b>Straw-coloured; protein 5.2 g/dL; 90% lymphocytes; ADA 68 U/L; Xpert negative; no cancer cells.</b>",
       "k": "key",
       "why": "ADA above 40 with lymphocytes in a young adult here is TB until proved otherwise.",
       "sec": "invest"
      },
      {
       "t": "Sputum for Xpert, and HIV test",
       "tier": 1,
       "tat": 60,
       "a": "<b>Sputum negative; HIV negative.</b>",
       "k": "key",
       "why": "Even without much cough, always test the sputum.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read it",
     "q": "Lymphocytes 90%, high protein, ADA 68, Xpert negative. What do you conclude?",
     "sec": "glance",
     "teach": "Lymphocytes + protein + ADA above 40 + young + TB is common = TB. Germs are few in the fluid: smear is positive in under 10%.",
     "options": [
      {
       "t": "TB of the lung lining is very likely, although no germ was found",
       "ok": true,
       "why": "The body's reaction makes the fluid. The germs are few.",
       "ref": "TB effusion chapter, glance"
      },
      {
       "t": "Xpert is negative, so it is not TB",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That would miss most patients."
      },
      {
       "t": "Heart failure",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That gives thin fluid with little protein, usually on both sides."
      },
      {
       "t": "Bacterial pus",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Pus has neutrophils and low sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the treatment, at 44 kg?",
     "sec": "glance",
     "teach": "Standard TB treatment for 6 months: 2 months of four drugs, 4 months of two (STANDARD), by weight band. Take off enough fluid for relief. No routine steroid.",
     "options": [
      {
       "t": "Six months of standard TB treatment, and removal of fluid to ease her breathing",
       "ok": true,
       "why": "It cures nearly all, and the lung opens again.",
       "ref": "TB effusion chapter, glance and manage"
      },
      {
       "t": "Another antibiotic for two weeks",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Two have failed, and TB would spread later."
      },
      {
       "t": "Prednisolone for a month with it, for everyone",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Studies show no lasting benefit."
      },
      {
       "t": "Wait eight weeks for the culture",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Treatment should start now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Draining",
     "q": "You drain fluid slowly. After 1.4 litres she coughs hard, and her chest feels tight. What do you do?",
     "sec": "manage",
     "teach": "Stop. Too much too fast can flood the lung as it re-opens. Usual limit about 1.5 litres at one time (STANDARD).",
     "options": [
      {
       "t": "Stop now, sit her up, and check oxygen and an X-ray",
       "ok": true,
       "why": "The cough is a warning that the lung is opening too quickly.",
       "ref": "TB effusion chapter, manage; limit STANDARD"
      },
      {
       "t": "Go on until it is dry",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Her lung could fill with fluid."
      },
      {
       "t": "Pull harder with a pump",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It raises the risk further."
      },
      {
       "t": "Remove the needle, and send her home at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She must be watched first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not everyone",
     "q": "A man of 68, a smoker, has the same kind of fluid with lymphocytes, but ADA is 25. What do you do?",
     "sec": "scenarios",
     "teach": "Older smoker, low ADA: think of cancer. Send cancer cells again, CT, and a biopsy of the lining.",
     "options": [
      {
       "t": "Look for cancer: fluid cells again, CT and biopsy",
       "ok": true,
       "why": "Treating him 'for TB' could cost months.",
       "ref": "TB effusion chapter, scenarios and pearls"
      },
      {
       "t": "Start TB tablets, and review in six months",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A cancer would grow in the meantime."
      },
      {
       "t": "Do nothing, as the ADA is low",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The fluid still needs a cause."
      },
      {
       "t": "Give antibiotics for a week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "There is no sign of a bacterial infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow",
     "multi": true,
     "q": "What will you tell her and her family? Select all.",
     "sec": "complications",
     "teach": "Finish 6 months, watch for yellow eyes, test contacts. The fluid can grow at first even on good treatment: come back, but do not stop.",
     "options": [
      {
       "t": "Take every dose for six months, even when you feel well",
       "ok": true,
       "why": "Stopping early brings it back, sometimes resistant.",
       "ref": "TB effusion chapter, manage"
      },
      {
       "t": "Come at once with yellow eyes or vomiting",
       "ok": true,
       "why": "The tablets can injure the liver. STANDARD.",
       "ref": "TB effusion chapter, drugs; STANDARD"
      },
      {
       "t": "Your room-mates and family should be tested",
       "ok": true,
       "why": "Someone near her may be coughing out TB.",
       "ref": "TB effusion chapter; contact tracing STANDARD"
      },
      {
       "t": "If the fluid increases in week 3, stop the tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can happen while healing. Continue, and drain it."
      },
      {
       "t": "Never study again",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She can return to class. Her sputum is negative."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, three weeks of fever, one silent side: tap the fluid.</b></li><li>Lymphocytes with ADA above 40 = treat as TB.</li><li>A negative Xpert does not exclude it.</li><li>An older smoker with low ADA: look for cancer.</li></ul>"
  });

  add({
   "id": "messages-from-the-radio-21m",
   "chapter": "schizophrenia",
   "chapterTitle": "Schizophrenia",
   "title": "The radio speaks about him",
   "teaser": "A 21-year-old man left college eight months ago. He covers the windows and says that the radio reports his thoughts. The family is ashamed and has told nobody.",
   "specialty": "Psychiatry",
   "hue": 255,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hope Is Evidence-Based",
   "diagnosis": "First episode of schizophrenia",
   "patient": "Man, 21 years, 58 kg",
   "setting": "District hospital mental health clinic",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "82",
    "BP": "118/74",
    "Glucose": "92 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each month without treatment makes recovery harder."
   },
   "objectives": [
    {
     "t": "Listen, and judge the risk",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude a physical or drug cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the person, not only the voices",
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
   "intro": "<p>For eight months he has <b>stayed in his room</b>. He says that <b>the radio speaks his thoughts aloud</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone and then with family: voices, beliefs, sleep, mood, drugs, alcohol, fits, head injury, thoughts of dying, harm to others, family",
       "a": "<b>Two voices comment on him; believes neighbours put a device in the wall; mood flat; cannabis at 17, none for two years; no fits; has thought of dying 'to stop the voices', without a plan; an uncle was ill in the same way.</b>",
       "k": "key",
       "min": 1,
       "why": "Asking about suicide does not plant the idea. It opens the door to safety.",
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
       "t": "Awareness, attention, thyroid, nervous system, skin, weight",
       "a": "<b>Awake and orientated; answers slowly; no thyroid swelling; nerves normal; 58 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear awareness makes delirium unlikely. Write down the weight before any medicine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine drug screen",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Stimulants and cannabis can cause the same picture.",
       "sec": "invest"
      },
      {
       "t": "Thyroid, B12, HIV, syphilis, glucose, fats, liver, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "They exclude other causes and give a starting point for later checks.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; QTc 410 ms.</b>",
       "k": "key",
       "why": "Some medicines lengthen the QT interval.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Eight months of withdrawal, commenting voices and fixed beliefs, awake and drug-free. What is it?",
     "sec": "presentation",
     "teach": "Schizophrenia: 6 months or more of decline with at least a month of voices, fixed beliefs or muddled thinking (time limits STANDARD). Onset 15–35 years.",
     "options": [
      {
       "t": "Schizophrenia",
       "ok": true,
       "why": "The length, the voices, the beliefs and the withdrawal fit together.",
       "ref": "Schizophrenia chapter, presentation and glance"
      },
      {
       "t": "Laziness",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He cannot do what he did before, and he suffers."
      },
      {
       "t": "Drug psychosis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The screen is negative, and he stopped cannabis two years ago."
      },
      {
       "t": "Delirium",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is awake and orientated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Medicine",
     "q": "Which way of starting medicine is best?",
     "sec": "manage",
     "teach": "One antipsychotic, chosen with him: for example risperidone 1–2 mg at night to start (dose STANDARD). Slowly up, 4–6 weeks at a good dose before judging. No routine pairs.",
     "options": [
      {
       "t": "One antipsychotic, started low, chosen with him, and judged after 4–6 weeks",
       "ok": true,
       "why": "One drug works as well as two, with fewer side effects.",
       "ref": "Schizophrenia chapter, manage; dose STANDARD"
      },
      {
       "t": "Two antipsychotics together from the first day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It adds side effects, not benefit."
      },
      {
       "t": "Risperidone 20 mg on the first night",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Ten times the dose brings stiffness and collapse."
      },
      {
       "t": "Diazepam alone for a year",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not treat voices, and causes dependence."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than tablets",
     "multi": true,
     "q": "What else improves his life? Select all.",
     "sec": "manage",
     "teach": "Talking therapy, family sessions, work or study support, no cannabis or alcohol, and checks of weight, sugar, fats and blood pressure.",
     "options": [
      {
       "t": "Teach the family about the illness, and how to lower tension at home",
       "ok": true,
       "why": "Family work prevents relapse.",
       "ref": "Schizophrenia chapter, manage"
      },
      {
       "t": "Help him return to study or work",
       "ok": true,
       "why": "A role in life is part of recovery.",
       "ref": "Schizophrenia chapter, manage"
      },
      {
       "t": "Check weight, sugar, fats and pressure regularly",
       "ok": true,
       "why": "These patients die early from heart disease more than from the illness itself.",
       "ref": "Schizophrenia chapter, manage and pearls"
      },
      {
       "t": "Lock him in his room for safety",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is cruel, and makes him worse."
      },
      {
       "t": "Tell him that the voices are silly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He will stop talking to you. Respect his distress."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relapse",
     "q": "He recovers. Seven months later he stops the tablets because 'I am cured', and the voices return. What do you do?",
     "sec": "scenarios",
     "teach": "Restart, without blame. Ask why he stopped (side effects?). Offer a long-acting injection if he prefers it. Family sessions.",
     "options": [
      {
       "t": "Restart, ask why he stopped, and offer a monthly injection as a choice",
       "ok": true,
       "why": "Stopping is common. The reason tells you what to change.",
       "ref": "Schizophrenia chapter, scenarios"
      },
      {
       "t": "Tell him that he has failed",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Shame drives people away from care."
      },
      {
       "t": "Add a second and a third drug",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The first one worked, when he took it."
      },
      {
       "t": "Wait to see if it passes",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Each relapse can leave more damage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 28 has taken risperidone and then olanzapine, each properly for six weeks, with no real benefit. What is next?",
     "sec": "scenarios",
     "teach": "Two good trials failed = treatment-resistant. Clozapine is the most effective drug here. It needs regular blood counts, and attention to the bowels (STANDARD).",
     "options": [
      {
       "t": "Clozapine, with regular blood counts, by a psychiatrist",
       "ok": true,
       "why": "It helps many whom other drugs have failed.",
       "ref": "Schizophrenia chapter, manage and pearls"
      },
      {
       "t": "A third similar drug, then a fourth",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "It wastes months or years of her life."
      },
      {
       "t": "Both old drugs together at high doses",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "More side effects, little benefit."
      },
      {
       "t": "Tell the family that nothing can be done",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is not true: a strong option remains."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Early treatment and an informed family change the future.</b></li><li>One antipsychotic, low to start, 4–6 weeks before judging.</li><li>Ask about suicide, every time.</li><li>Two failures: clozapine, not a cocktail.</li></ul>"
  });
})();
