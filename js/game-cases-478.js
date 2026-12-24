/* Clinical Quest cases, set 478 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: when minutes and molecules decide.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "vomiting-second-week-boy",
   "chapter": "congenital-adrenal-hyperplasia",
   "chapterTitle": "Congenital adrenal hyperplasia (CAH)",
   "title": "Not milk, not stomach",
   "teaser": "A 15-day-old boy vomits, and gets thinner although he sucks well. The team plans an operation for a tight stomach outlet. Then the potassium comes back.",
   "specialty": "Paediatric endocrinology",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Read the Salts",
   "diagnosis": "Salt-losing crisis of congenital adrenal hyperplasia",
   "patient": "Boy, 15 days, 2.8 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "186",
    "BP": "48/28",
    "Temp": "35.9 °C",
    "Glucose": "38 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without one hormone, he will die within hours."
   },
   "objectives": [
    {
     "t": "Let the salts name the disease",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the missing hormone first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep him safe for life",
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
   "intro": "<p>In his second week he <b>vomits and loses weight</b>. Now he is <b>cold, grey and floppy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth weight, vomit colour, feeding, urine, fever, sisters or brothers who died, parents related, eye or skin colour",
       "a": "<b>Born at 3.2 kg; vomit is milk, not green; sucks eagerly; many wet nappies although he is dry; no fever; a brother died at two weeks 'of vomiting'; parents are cousins.</b>",
       "k": "key",
       "min": 1,
       "why": "Wet nappies in a dry baby mean that he loses salt in the urine. The brother's death is the loudest clue.",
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
       "t": "Colour, refill, soft spot, belly, genitals, skin folds",
       "a": "<b>Grey; refills in 5 seconds; soft spot sunken; belly soft, no lump; normal boy's genitals, dark scrotum and nipples.</b>",
       "k": "key",
       "min": 1,
       "why": "Boys look normal, so they are missed. Girls may be born with genitals that look like a boy's.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sodium, potassium, blood gas",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sodium 119; potassium 7.8; pH 7.18, bicarbonate 11.</b>",
       "k": "key",
       "why": "A tight stomach outlet gives LOW potassium and alkaline blood. This is the opposite.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>38 mg/dL.</b>",
       "k": "key",
       "why": "Cortisol keeps the sugar up. He has none.",
       "sec": "invest"
      },
      {
       "t": "17-OHP and cortisol, before the hormone if it causes no delay",
       "tier": 2,
       "tat": 5,
       "a": "<b>Taken; result in days.</b>",
       "k": "key",
       "why": "It proves the disease later. Treatment does not wait.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Tall T waves.</b>",
       "k": "key",
       "why": "The heart feels the potassium.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The salts",
     "q": "Low sodium, high potassium, acid blood and low sugar at two weeks. What is it?",
     "sec": "ddx",
     "teach": "Adrenal crisis from CAH, in weeks 1–3. Pyloric stenosis: potassium low, blood alkaline, hungry baby of 3–6 weeks.",
     "options": [
      {
       "t": "The adrenal glands make too little cortisol and salt hormone",
       "ok": true,
       "why": "All four values point there.",
       "ref": "CAH chapter, glance, presentation and ddx"
      },
      {
       "t": "A tight stomach outlet: operate",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "An anaesthetic now would kill him."
      },
      {
       "t": "Milk allergy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not give potassium of 7.8."
      },
      {
       "t": "Too much water in the milk",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It lowers sodium, but does not raise potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Save him",
     "multi": true,
     "q": "What do you give at once, at 2.8 kg? Select all.",
     "sec": "manage",
     "teach": "Saline 10–20 mL/kg (28–56 mL), 10% glucose 2 mL/kg (about 6 mL), hydrocortisone 25 mg IV (doses STANDARD). ECG monitor; calcium if the ECG worsens.",
     "options": [
      {
       "t": "Hydrocortisone 25 mg IV, or into the muscle if there is no vein",
       "ok": true,
       "why": "It is the missing hormone, and the real cure.",
       "ref": "CAH chapter, manage and scenarios; dose STANDARD"
      },
      {
       "t": "0.9% saline, 28–56 mL quickly, and again if needed",
       "ok": true,
       "why": "He has lost salt and water.",
       "ref": "CAH chapter, manage; dose STANDARD"
      },
      {
       "t": "10% glucose, about 6 mL",
       "ok": true,
       "why": "2 mL × 2.8 kg. His brain needs it now.",
       "ref": "CAH chapter, manage; dose STANDARD"
      },
      {
       "t": "Potassium in the drip",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could die of it at once."
      },
      {
       "t": "Wait for the 17-OHP",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It takes days. He has hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "q": "He recovers. What will he take?",
     "sec": "manage",
     "teach": "Hydrocortisone 10–15 mg/m²/day in 3 doses + fludrocortisone + salt in infancy. No dexamethasone or prednisolone while growing: they stunt growth.",
     "options": [
      {
       "t": "Hydrocortisone three times daily, fludrocortisone, and extra salt",
       "ok": true,
       "why": "They replace exactly what is missing.",
       "ref": "CAH chapter, manage"
      },
      {
       "t": "Dexamethasone once daily",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is too strong and long, and stops his growth."
      },
      {
       "t": "Hydrocortisone for two weeks only",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The next crisis would follow."
      },
      {
       "t": "Only salt",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Salt alone cannot replace cortisol."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ill day",
     "q": "At eight months he has fever, and vomits his medicine twice. What must his mother do?",
     "sec": "pearls",
     "teach": "Fever: double or triple the dose. Vomiting: hydrocortisone into the muscle (25 mg under 1 year, STANDARD), and hospital. Card and injection always at hand.",
     "options": [
      {
       "t": "Give the hydrocortisone injection, and come to hospital at once",
       "ok": true,
       "why": "Without absorbed tablets he has hours.",
       "ref": "CAH chapter, manage and pearls; dose STANDARD"
      },
      {
       "t": "Wait until he stops vomiting",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He may be in shock by then."
      },
      {
       "t": "Leave out the dose, as he is ill",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Illness needs more, not less."
      },
      {
       "t": "Paracetamol, and see tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Paracetamol does not replace the hormone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A sister",
     "q": "Two years later a baby is born whose genitals are not clearly a girl's or a boy's. The relatives ask, 'Boy or girl?' What do you say?",
     "sec": "scenarios",
     "teach": "'We need a few days of tests.' No guess. Check salts daily from day 3–5 on, 17-OHP after 48 hours, chromosomes, ultrasound. Watch for a crisis.",
     "options": [
      {
       "t": "'Your baby is healthy and well looked after. We need some tests before we can tell you', and check salts and 17-OHP",
       "ok": true,
       "why": "A hasty name is hard to take back, and a crisis may be coming.",
       "ref": "CAH chapter, scenarios and Bhutan note"
      },
      {
       "t": "'A boy, surely'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It may be a girl with CAH."
      },
      {
       "t": "'Operate this week'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is never urgent. Decisions are shared, later."
      },
      {
       "t": "'Something went wrong. Tell nobody'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Shame harms the family. This is a treatable condition."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting baby in weeks 1–3: test sodium, potassium and sugar.</b></li><li>Low sodium + high potassium = hydrocortisone now.</li><li>Low potassium + alkaline = stomach outlet.</li><li>Fever: more hormone. Vomiting: injection, and hospital.</li></ul>"
  });

  add({
   "id": "did-not-eat-overnight-18mo",
   "chapter": "fatty-acid-oxidation-disorders",
   "chapterTitle": "Fatty acid oxidation disorders (MCAD, VLCAD, LCHAD deficiency)",
   "title": "He only skipped supper",
   "teaser": "An 18-month-old boy had a mild stomach bug, and went to bed without supper. In the morning nobody can wake him. The glucose is 32. There are no ketones.",
   "specialty": "Paediatrics / Metabolic",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Low Sugar, No Ketones",
   "diagnosis": "Fat-burning disorder (MCAD deficiency)",
   "patient": "Boy, 18 months, 11 kg",
   "setting": "District hospital",
   "vitals": {
    "Glucose": "32 mg/dL",
    "Pulse": "150",
    "GCS": "8",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His body has no fuel for the brain, and cannot make any from fat."
   },
   "objectives": [
    {
     "t": "Take the sample before the sugar",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use ketones as a signpost",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next night",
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
   "intro": "<p>A healthy boy with a <b>mild stomach bug</b> slept <b>13 hours without food</b>. Now he <b>cannot be woken</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last meal, vomiting, medicines in the house, ara, aspirin, earlier spells, deaths of brothers and sisters, parents related",
       "a": "<b>Last ate 13 hours ago; vomited twice; no tablets or ara; no aspirin; sleepy in one earlier illness; a sister died suddenly at 10 months; parents distantly related.</b>",
       "k": "key",
       "min": 1,
       "why": "A sister who died suddenly may have had the same disease.",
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
       "t": "Awareness, breathing, wetness, liver, muscles, smell, injuries",
       "a": "<b>Unrousable; breathing regular; mildly dry; liver 3 cm; no smell of acetone; no injuries.</b>",
       "k": "key",
       "min": 1,
       "why": "After a night without food a healthy child smells of acetone. He does not.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose and ketones at the bedside",
       "tier": 1,
       "tat": 1,
       "a": "<b>32 mg/dL; ketones 0.2 mmol/L.</b>",
       "k": "key",
       "why": "With sugar this low, ketones should be high. Nearly none: he cannot burn fat.",
       "sec": "invest"
      },
      {
       "t": "Blood set aside before the sugar: insulin, cortisol, acylcarnitines, ammonia, lactate, liver tests",
       "tier": 1,
       "tat": 3,
       "a": "<b>Ammonia raised; ALT 210; insulin low; blood spot sent abroad.</b>",
       "k": "key",
       "why": "Two minutes of blood-taking now can explain the whole family.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two minutes",
     "q": "Glucose is 32. The drip is in. What is the best order?",
     "sec": "pearls",
     "teach": "Blood sample first (seconds, from the drip), then 10% glucose 2 mL/kg = 22 mL IV (STANDARD), then a running 10% drip. If blood does not come at once, give the sugar.",
     "options": [
      {
       "t": "Draw blood from the cannula, and at once give 22 mL of 10% glucose, and then a drip",
       "ok": true,
       "why": "The sample is worthless after the sugar. But never delay the sugar for it.",
       "ref": "FAOD chapter, invest and pearls; dose STANDARD"
      },
      {
       "t": "Send him for a brain scan first",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "His brain is starving now, and the scan can wait."
      },
      {
       "t": "Sweet tea by mouth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He cannot swallow, and would choke."
      },
      {
       "t": "220 mL of 10% glucose quickly",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Ten times the dose can harm his brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The signpost",
     "q": "Low sugar and almost no ketones. Which two groups of disease remain?",
     "sec": "glance",
     "teach": "Low ketones: cannot burn fat (FAOD), or too much insulin (hyperinsulinism). High ketones: simple fasting, cortisol or growth hormone lack.",
     "options": [
      {
       "t": "He cannot burn fat, or he makes too much insulin",
       "ok": true,
       "why": "His insulin is low, so the fat-burning disorder remains.",
       "ref": "FAOD chapter, glance and ddx"
      },
      {
       "t": "Simple hunger",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the ketones would be high."
      },
      {
       "t": "Diabetes",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Untreated diabetes gives high sugar, not low."
      },
      {
       "t": "Meningitis alone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Think of it, but it does not switch off ketones."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the sugar",
     "q": "He wakes within minutes, and smiles. The parents want to go home. What do you say?",
     "sec": "manage",
     "teach": "No. The drip of 10% glucose with salts goes on until he eats well. The danger returns within hours if he vomits or sleeps without food.",
     "options": [
      {
       "t": "Stay: 10% glucose goes on until he eats and keeps it down",
       "ok": true,
       "why": "The cause is still there tonight.",
       "ref": "FAOD chapter, manage and pearls"
      },
      {
       "t": "Go home, as he is cured",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die in his bed tonight."
      },
      {
       "t": "Go home with vitamin syrup",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It holds no fuel for the night."
      },
      {
       "t": "Stay, but nothing by mouth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "For this boy, food is the medicine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rule",
     "multi": true,
     "q": "The blood spot confirms it. Which rules keep him alive? Select all.",
     "sec": "manage",
     "teach": "No long gaps without food (8–12 hours at most by age), bedtime snack, glucose drinks every 2–3 hours when ill, vomiting = hospital drip, letter, no valproate.",
     "options": [
      {
       "t": "Never a long night without food, and a snack before bed",
       "ok": true,
       "why": "Fasting is the only thing that harms him.",
       "ref": "FAOD chapter, glance and manage"
      },
      {
       "t": "In illness, sugar drinks every 2–3 hours. If he vomits, hospital for a drip",
       "ok": true,
       "why": "Do not wait for him to get sleepy.",
       "ref": "FAOD chapter, manage and scenarios"
      },
      {
       "t": "An emergency letter, and tests for brothers and sisters",
       "ok": true,
       "why": "The next doctor may never have heard of it.",
       "ref": "FAOD chapter, Bhutan note; sibling tests STANDARD"
      },
      {
       "t": "A fat-free diet for life",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "In this form normal food is fine. The timing matters."
      },
      {
       "t": "Fasting, to train his body",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "One long fast could kill him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operation",
     "q": "At four he needs a hernia operation. 'Nothing by mouth from midnight,' says the form. What do you change?",
     "sec": "pearls",
     "teach": "First on the list, clear sugary drink until 1–2 hours before (STANDARD), and a 10% glucose drip while he fasts, until he eats again.",
     "options": [
      {
       "t": "First on the list, and a 10% glucose drip while he fasts",
       "ok": true,
       "why": "The usual rule could kill this boy.",
       "ref": "FAOD chapter, populations and pearls"
      },
      {
       "t": "Nothing: rules are rules",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could fall into a coma before the operation."
      },
      {
       "t": "Fast longer, to be safe",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be deadly for him."
      },
      {
       "t": "Never operate",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "With glucose running it is safe."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Drowsy after a missed meal: glucose and ketones, at once.</b></li><li>Low sugar + low ketones = cannot burn fat, or too much insulin.</li><li>Blood first if it takes seconds, then sugar.</li><li>Prevention is simple: never a long time without food.</li></ul>"
  });

  add({
   "id": "legs-gone-at-breakfast-63m",
   "chapter": "spinal-cord-infarction",
   "chapterTitle": "Spinal cord infarction",
   "title": "His legs were gone in ten minutes",
   "teaser": "At breakfast a 63-year-old man felt a stab in his back. Ten minutes later his legs did not obey. He still feels exactly how you move his toes.",
   "specialty": "Neurology / Vascular",
   "hue": 230,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Aorta",
   "diagnosis": "Stroke of the spinal cord",
   "patient": "Man, 63 years, 68 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "98/60",
    "Pulse": "92",
    "Temp": "36.7 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A torn great artery could be the cause, and it could kill him today."
   },
   "objectives": [
    {
     "t": "Read the pattern of what is lost and spared",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude the two emergencies",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Support the cord and the person",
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
   "intro": "<p>After a <b>sudden pain in his back</b> he <b>lost the power of both legs within ten minutes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Speed, pain, fever, injury, recent surgery, bladder, chest pain, pressure history, cancer, blood thinners",
       "a": "<b>Ten minutes; stabbing between the shoulders, now dull; no fever or injury; cannot pass urine; high pressure and smoking; no cancer; no blood thinner.</b>",
       "k": "key",
       "min": 1,
       "why": "Minutes mean a vessel. Hours to days mean inflammation. Weeks mean pressure from outside.",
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
       "t": "Power, pin-prick, temperature, toe position, vibration, reflexes, bladder, pressure in both arms, pulses in the groin",
       "a": "<b>No power in the legs; no pin or cold below the navel; toe position and vibration perfect; reflexes absent; bladder full; arms and groin pulses equal.</b>",
       "k": "key",
       "min": 1,
       "why": "The front artery feeds power and pain. The back of the cord, for position, has its own supply.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the aorta with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>No tear. Severe hardening of the artery wall.</b>",
       "k": "key",
       "why": "Always first: back pain with paralysis can be a torn aorta.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine with diffusion",
       "tier": 1,
       "tat": 45,
       "a": "<b>No pressure on the cord; bright signal in the front of the cord.</b>",
       "k": "key",
       "why": "It can be normal in the first hours. Repeat after 24–72 hours.",
       "sec": "invest"
      },
      {
       "t": "Glucose, fats, HbA1c, ECG",
       "tier": 2,
       "tat": 20,
       "a": "<b>LDL 168 mg/dL; HbA1c 6.1%; normal rhythm.</b>",
       "k": "key",
       "why": "The same enemies that cause a stroke in the brain.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pattern",
     "q": "Power and pain are lost, but position and vibration are spared. Which artery?",
     "sec": "glance",
     "teach": "Front spinal artery: power + pain/temperature lost, position kept. Inflammation or pressure usually takes everything, and more slowly.",
     "options": [
      {
       "t": "The artery at the front of the spinal cord",
       "ok": true,
       "why": "It feeds the front two thirds of the cord. STANDARD.",
       "ref": "Cord infarction chapter, glance"
      },
      {
       "t": "An artery of the brain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would take one side, with the face or speech."
      },
      {
       "t": "An artery of the leg",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Pulses are present, and both legs went together."
      },
      {
       "t": "No artery: it is in his mind",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His bladder is full, and his reflexes are gone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before all else",
     "q": "Which two causes must be excluded within the hour?",
     "sec": "glance",
     "teach": "Torn aorta (CT) and something pressing on the cord: abscess, blood, tumour, disc (MRI). Both need surgery fast.",
     "options": [
      {
       "t": "A torn aorta, and something pressing on the cord",
       "ok": true,
       "why": "Both can still be treated, if found now.",
       "ref": "Cord infarction chapter, glance and pearls"
      },
      {
       "t": "Vitamin lack and thyroid disease",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They do not strike in ten minutes."
      },
      {
       "t": "Kidney stones and gout",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Neither of them paralyses both legs."
      },
      {
       "t": "None: wait for a neurologist next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Both could kill or cripple by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "BP is 98/60. What do you do with it?",
     "sec": "glance",
     "teach": "Mean = (98 + 2 × 60) ÷ 3 = 73. Target mean 85–90: stop pressure tablets, fluid, then noradrenaline. After aortic surgery: also drain spinal fluid.",
     "options": [
      {
       "t": "Raise the mean pressure to at least 85–90: fluid, then noradrenaline",
       "ok": true,
       "why": "The cord lives on the pressure that is left. His mean is 73.",
       "ref": "Cord infarction chapter, glance and pearls"
      },
      {
       "t": "Give his evening pressure tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would enlarge the damage."
      },
      {
       "t": "Leave it: it is low, but stable",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For this cord it is too low."
      },
      {
       "t": "Raise it to 220",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would endanger his heart and brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First days",
     "multi": true,
     "q": "What prevents the next harm? Select all.",
     "sec": "manage",
     "teach": "Bladder catheter, turning every 2 hours, clot prevention, aspirin and a statin when no bleeding or tear, early physiotherapy, bowel plan, talk.",
     "options": [
      {
       "t": "A catheter today, as he cannot pass urine",
       "ok": true,
       "why": "An overfull bladder is damaged for ever, and he does not feel it.",
       "ref": "Cord infarction chapter, glance and complications"
      },
      {
       "t": "Turn him every two hours, and look at the skin",
       "ok": true,
       "why": "Pressure sores begin within hours.",
       "ref": "Cord infarction chapter, complications; interval STANDARD"
      },
      {
       "t": "Clot prevention, aspirin and early physiotherapy",
       "ok": true,
       "why": "Still legs form clots, and lost weeks weaken.",
       "ref": "Cord infarction chapter, drugs and pearls"
      },
      {
       "t": "A hot water bottle on his cold feet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He cannot feel heat, and would be burnt."
      },
      {
       "t": "High-dose steroid for ten days",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It has no proven benefit in this disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His question",
     "q": "'Will I walk again?' What do you say on day 2?",
     "sec": "manage",
     "teach": "Honest and open: some recover much, others little. The first weeks show the direction. Rehabilitation helps either way. Not a promise, not a verdict.",
     "options": [
      {
       "t": "'I do not know yet. Some people regain much, others less. We begin training today'",
       "ok": true,
       "why": "It is true, and gives him something to do.",
       "ref": "Cord infarction chapter, manage; wording STANDARD"
      },
      {
       "t": "'No, never'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nobody can know that on day 2."
      },
      {
       "t": "'Yes, in a week'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A false promise breaks his trust."
      },
      {
       "t": "'Do not think about it'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He thinks of nothing else."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Legs lost within minutes, with back pain: CT aorta and MRI now.</b></li><li>Power and pain gone, position kept = front spinal artery.</li><li>Keep the mean pressure at 85–90.</li><li>Catheter, skin, clots and physiotherapy from day one.</li></ul>"
  });

  add({
   "id": "one-pupil-blows-51f",
   "chapter": "raised-icp-adult",
   "chapterTitle": "Raised intracranial pressure in adults",
   "title": "One pupil opens wide",
   "teaser": "A 51-year-old woman has had headaches every morning for six weeks. Tonight she is hard to wake. While you talk with her sister, one of her pupils opens wide.",
   "specialty": "Critical care / Neurosurgery",
   "hue": 240,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Minutes, Not Hours",
   "diagnosis": "Brain tumour with dangerous pressure and squeezing of the brain",
   "patient": "Woman, 51 years, 60 kg",
   "setting": "Regional hospital, four hours from the neurosurgeon",
   "vitals": {
    "Pulse": "48",
    "BP": "196/92",
    "RR": "10",
    "GCS": "7"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her brain is being pushed through a narrow opening."
   },
   "objectives": [
    {
     "t": "Recognise the last warning",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Buy time with simple steps",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the steps that kill",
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
   "intro": "<p>After six weeks of <b>morning headaches</b> she is <b>hard to wake</b>, and her <b>right pupil is wide</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache pattern, vomiting, vision, fits, weakness, personality, cancer, injury, blood thinners, pregnancy",
       "a": "<b>Worse on waking; vomits without nausea; blurred when bending; one fit last week; left arm clumsy; smoker's cough; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Worse after lying down, with vomiting: pressure. The cough makes you think of a spread from the lung.",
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
       "t": "Awareness, pupils, limbs, breathing, neck, back of the eye, chest",
       "a": "<b>Bends the arms to pain; right pupil 7 mm, no reaction; left side stiff; slow breathing; neck free; swollen discs.</b>",
       "k": "key",
       "min": 1,
       "why": "A wide pupil on the right means that the right side of the brain presses on the eye nerve.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head, as soon as she is safer",
       "tier": 1,
       "tat": 15,
       "a": "<b>4 cm mass with much swelling on the right; middle pushed over by 11 mm.</b>",
       "k": "key",
       "why": "Treat first, scan next. She must not die in the scanner.",
       "sec": "invest"
      },
      {
       "t": "Sodium, glucose, clotting",
       "tier": 1,
       "tat": 15,
       "a": "<b>Sodium 136; glucose 118 mg/dL; clotting normal.</b>",
       "k": "key",
       "why": "Low sodium swells the brain further.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sign",
     "q": "Pulse 48, BP 196/92, slow breaths, one wide pupil. What does it mean?",
     "sec": "glance",
     "teach": "Slow pulse + high pressure + abnormal breathing (Cushing) + a wide pupil = the brain is herniating. Minutes.",
     "options": [
      {
       "t": "Her brain is being squeezed downwards",
       "ok": true,
       "why": "It is the last warning before breathing stops.",
       "ref": "Raised ICP chapter, glance"
      },
      {
       "t": "A pressure crisis: lower it quickly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The high pressure is what keeps blood in her brain."
      },
      {
       "t": "Eye drops",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She has had none, and she is in coma."
      },
      {
       "t": "Deep sleep",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Sleep does not widen one pupil."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five minutes",
     "multi": true,
     "q": "What do you do in the next five minutes? Select all.",
     "sec": "glance",
     "teach": "Head up 30°, neck straight, airway and oxygen, mannitol 0.5–1 g/kg = 30–60 g (150–300 mL of 20%) or 3% saline 250 mL (doses STANDARD). Brief faster breathing as a bridge only.",
     "options": [
      {
       "t": "Head up 30°, neck straight, and secure the airway",
       "ok": true,
       "why": "Blood drains from the head, and oxygen reaches it.",
       "ref": "Raised ICP chapter, glance"
      },
      {
       "t": "Mannitol 20%, 150–300 mL IV, or 3% saline 250 mL",
       "ok": true,
       "why": "It draws water out of the swollen brain. 0.5–1 g × 60 kg.",
       "ref": "Raised ICP chapter, glance and scenarios; dose STANDARD"
      },
      {
       "t": "Breathe for her slightly faster, for minutes only",
       "ok": true,
       "why": "It narrows the vessels and buys time.",
       "ref": "Raised ICP chapter, scenarios and pearls"
      },
      {
       "t": "Lay her flat for a lumbar puncture",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could pull the brain down and kill her."
      },
      {
       "t": "5% glucose, two litres",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It becomes water, and swells the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "CT shows a tumour with much swelling. Does dexamethasone help?",
     "sec": "glance",
     "teach": "Yes for tumour and abscess: 10 mg IV, then 4 mg every 6 hours (STANDARD). No for head injury (more deaths), stroke or bleeding.",
     "options": [
      {
       "t": "Yes: it reduces the swelling around a tumour",
       "ok": true,
       "why": "It works over hours, and carries her to the operation.",
       "ref": "Raised ICP chapter, glance and scenarios"
      },
      {
       "t": "No, steroids are never used in the head",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "For tumours they are standard."
      },
      {
       "t": "Yes, and for every head injury too",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "In injury it raises the number of deaths."
      },
      {
       "t": "Only after surgery",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She needs it now, to survive until surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The road",
     "q": "Her pupil becomes smaller again. The neurosurgeon is four hours away. How does she travel?",
     "sec": "glance",
     "teach": "With a breathing tube, a doctor escort, mannitol or 3% saline for the road, head up, glucose and pressure watched, surgeon informed with the pictures.",
     "options": [
      {
       "t": "With a secured airway, a doctor, a second dose ready, and the pictures sent ahead",
       "ok": true,
       "why": "The effect of the drug lasts only hours.",
       "ref": "Raised ICP chapter, Bhutan note"
      },
      {
       "t": "Alone with the driver, as she is better",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The pupil can widen again on the road."
      },
      {
       "t": "Next week, when she is stronger",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The swelling will win long before then."
      },
      {
       "t": "By helicopter only, or not at all",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A road with a good escort is far better than waiting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another woman",
     "q": "A woman of 26 on the pill has headaches and swollen discs. The CT is normal. What next?",
     "sec": "scenarios",
     "teach": "Scan of the brain veins first (clot, CVST). If the veins are open: lumbar puncture with pressure measurement (idiopathic raised pressure: protect sight).",
     "options": [
      {
       "t": "A scan of the brain veins, and then a lumbar puncture with a pressure reading",
       "ok": true,
       "why": "A clot in the veins hides behind a normal CT.",
       "ref": "Raised ICP chapter, scenarios"
      },
      {
       "t": "Migraine tablets, as the CT is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Swollen discs are never migraine."
      },
      {
       "t": "Glasses",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She could go blind from the pressure."
      },
      {
       "t": "Mannitol every day at home",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not treat the cause."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Slow pulse + high pressure + a wide pupil: act in minutes.</b></li><li>Head up, airway, mannitol or 3% saline.</li><li>No lumbar puncture before a scan.</li><li>Dexamethasone for tumour or abscess, never for head injury.</li></ul>"
  });

  add({
   "id": "put-salt-in-his-tea-44m",
   "chapter": "viral-encephalitis",
   "chapterTitle": "Viral encephalitis (HSV, VZV and other causes)",
   "title": "He put salt in his tea",
   "teaser": "For two days a 44-year-old teacher has been strange. He put salt in his tea, and called his wife by a wrong name. Now he has a fever, and one hand twitches.",
   "specialty": "Neurology / Infectious disease",
   "hue": 290,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Aciclovir Now",
   "diagnosis": "Herpes encephalitis",
   "patient": "Man, 44 years, 65 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "104",
    "GCS": "13",
    "BP": "132/80"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Each hour of delay costs memory, or his life."
   },
   "objectives": [
    {
     "t": "Hear illness in strange behaviour",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before the proof",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not stop too early",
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
   "intro": "<p>He has <b>fever and strange behaviour</b>. The family first took him to a healer. Now his <b>right hand twitches</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Order of events, fever, headache, speech, fits, travel, mosquitoes, animals, ticks, HIV, drugs, vaccines",
       "a": "<b>Headache and fever first, then wrong words and odd acts; one short staring spell; no travel to the south; no bites; HIV not known; no drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever first, then the mind: think of the brain, not of madness.",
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
       "t": "Awareness, language, neck, limbs, twitching, skin, eyes",
       "a": "<b>Awake, but cannot name a pen; neck slightly stiff; right arm a little weak; right hand twitches; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "Language and the right hand belong to the left temporal lobe, the virus's favourite place.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It is normal in many on the first days. It only makes the lumbar puncture safe.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture: cells, protein, glucose, HSV PCR, JE antibody",
       "tier": 1,
       "tat": 40,
       "a": "<b>86 cells, mostly lymphocytes; protein 88 mg/dL; glucose normal; PCR sent.</b>",
       "k": "key",
       "why": "Lymphocytes with normal glucose suggest a virus.",
       "sec": "invest"
      },
      {
       "t": "Glucose, sodium, malaria, HIV",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose normal; sodium 128; malaria and HIV negative.</b>",
       "k": "key",
       "why": "Low sodium is common here, and causes fits.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 2,
       "tat": 60,
       "a": "<b>Bright swelling in the left temporal lobe.</b>",
       "k": "key",
       "why": "The typical place of herpes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Fever, wrong words, odd behaviour and a twitching hand. What must you assume?",
     "sec": "glance",
     "teach": "Encephalitis: fever + changed mind or behaviour + fits or signs from one part of the brain. Herpes is the commonest treatable cause.",
     "options": [
      {
       "t": "Infection of the brain itself, probably by herpes virus",
       "ok": true,
       "why": "Fever with a changed mind is the brain until proved otherwise.",
       "ref": "Encephalitis chapter, glance"
      },
      {
       "t": "A sudden mental illness",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "New psychosis does not come with 39.1 °C."
      },
      {
       "t": "A spirit, so only a healer",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Prayer may accompany him, but aciclovir saves him."
      },
      {
       "t": "Tiredness",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Tired people can name a pen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the proof",
     "q": "The PCR takes days. What do you give now, at 65 kg?",
     "sec": "manage",
     "teach": "Aciclovir 10 mg/kg = 650 mg IV every 8 hours, over an hour, with good fluid. Plus ceftriaxone until bacteria are excluded. Do not wait for PCR or MRI.",
     "options": [
      {
       "t": "Aciclovir 650 mg IV every 8 hours, over an hour, with fluid, and ceftriaxone until bacteria are excluded",
       "ok": true,
       "why": "Untreated, most die or lose their memory. 10 × 65 = 650.",
       "ref": "Encephalitis chapter, manage and Bhutan note"
      },
      {
       "t": "Aciclovir 65 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is a tenth of the dose."
      },
      {
       "t": "Aciclovir tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They do not reach the brain in sufficient amount."
      },
      {
       "t": "Nothing until the PCR comes",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Brain is lost by the hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Negative",
     "q": "The first PCR, taken on day 1, is negative. But the MRI shows the temporal lobe. Do you stop?",
     "sec": "scenarios",
     "teach": "No. An early PCR can be falsely negative. Continue, repeat the lumbar puncture on day 3–7. Stop only with two negatives and another cause or a normal MRI.",
     "options": [
      {
       "t": "Continue, and repeat the lumbar puncture between day 3 and 7",
       "ok": true,
       "why": "The virus can hide on the first day.",
       "ref": "Encephalitis chapter, glance and scenarios"
      },
      {
       "t": "Stop: negative is negative",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could cost his memory or life."
      },
      {
       "t": "Change to tablets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The level in the brain would be too low."
      },
      {
       "t": "Give steroid alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The virus would go on destroying the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "multi": true,
     "q": "What do you watch during 14–21 days of treatment? Select all.",
     "sec": "complications",
     "teach": "Kidneys (aciclovir crystals: fluid, slow drip, dose by kidney function), sodium (128: no plain water), fits (also hidden: EEG), pressure in the head.",
     "options": [
      {
       "t": "Creatinine and urine",
       "ok": true,
       "why": "The drug can crystallise in dry kidneys.",
       "ref": "Encephalitis chapter, complications and manage"
      },
      {
       "t": "Sodium",
       "ok": true,
       "why": "128 can fall further, and cause fits.",
       "ref": "Encephalitis chapter, pearls"
      },
      {
       "t": "Fits, even without shaking: an EEG if he stays confused",
       "ok": true,
       "why": "Silent fits damage the brain.",
       "ref": "Encephalitis chapter, glance"
      },
      {
       "t": "Nothing: aciclovir is harmless",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It can stop the kidneys within days."
      },
      {
       "t": "Give only 5% glucose drips",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They lower the sodium, and swell the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the south",
     "q": "In August a boy in Samtse has fever, fits and stiff arms. Many paddies and pigs are near. What do you also think of?",
     "sec": "glance",
     "teach": "Japanese encephalitis: mosquitoes, paddies, pigs, monsoon. No drug cures it: support, fits, pressure. JE antibody to the national lab. Vaccine and nets protect. Still give aciclovir first.",
     "options": [
      {
       "t": "Japanese encephalitis: send the antibody test, start aciclovir until it is clear, and report it",
       "ok": true,
       "why": "You cannot tell them apart at the bedside on the first day.",
       "ref": "Encephalitis chapter, glance and Bhutan note"
      },
      {
       "t": "Only JE, so no treatment at all",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It may be herpes or bacteria, which can be cured."
      },
      {
       "t": "Heat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Heat does not explain days of fever and fits."
      },
      {
       "t": "Kill the pigs, and stop there",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The boy needs care now, and the village needs vaccine and nets."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + strange behaviour = the brain. Aciclovir now, 10 mg/kg every 8 hours.</b></li><li>A normal CT excludes nothing.</li><li>One early negative PCR is not enough to stop.</li><li>In the south, in the monsoon: also Japanese encephalitis.</li></ul>"
  });
})();
