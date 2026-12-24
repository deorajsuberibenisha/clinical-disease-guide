/* Clinical Quest cases, set 477 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: poison, smoke and a closing throat.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "snow-before-his-eyes-37m",
   "chapter": "toxic-alcohol-poisoning",
   "chapterTitle": "Toxic alcohol poisoning (methanol and ethylene glycol)",
   "title": "Snow in June",
   "teaser": "The morning after a feast, a 37-year-old man says that he sees 'only snow'. His friends laugh: a hangover. Two of them also have headaches and blurred sight.",
   "specialty": "Toxicology / Emergency",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "An Alcohol Against an Alcohol",
   "diagnosis": "Methanol poisoning",
   "patient": "Man, 37 years, 60 kg",
   "setting": "District hospital",
   "vitals": {
    "RR": "36",
    "Pulse": "110",
    "BP": "118/70",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The body is turning the drink into an acid that destroys the eyes."
   },
   "objectives": [
    {
     "t": "Recognise more than a hangover",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Block, clear and remove the poison",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the others",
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
   "intro": "<p>Eighteen hours after drinking <b>cheap spirit from a can</b> he breathes deep and fast, and <b>sees only white</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What, how much, when, who else, label, vision, belly pain, own-made or bought, other drugs",
       "a": "<b>About 300 mL of 'cleaning spirit' mixed with juice, 18 hours ago; five people drank it; vision went white this morning; belly pain; nothing else.</b>",
       "k": "key",
       "min": 1,
       "why": "The poison works after 12–24 hours. If they also drank normal alcohol, it comes later still.",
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
       "t": "Awareness, breath, eyes (sight, pupils, back of the eye), belly, nerves",
       "a": "<b>Clear in mind; deep fast breathing; counts fingers at one metre; pupils wide and slow; optic discs red and swollen; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "A sober man who breathes like this has acid in his blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas, sodium, chloride",
       "tier": 1,
       "tat": 10,
       "a": "<b>pH 7.09; bicarbonate 7; sodium 140; chloride 104.</b>",
       "k": "key",
       "why": "Gap = 140 − 104 − 7 = 29. Normal is up to about 12.",
       "sec": "invest"
      },
      {
       "t": "Lactate, ketones, glucose",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lactate 3.0; ketones low; glucose 110 mg/dL.</b>",
       "k": "key",
       "why": "These do not explain a gap of 29. Another acid is present.",
       "sec": "invest"
      },
      {
       "t": "Measured osmolality, creatinine",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not available here; creatinine 1.1 mg/dL.</b>",
       "k": "key",
       "why": "A normal gap in osmolality would not exclude it at this late stage.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "White vision, deep breathing and an acid gap of 29 after spirit. What is it?",
     "sec": "glance",
     "teach": "Methanol: blurred or 'snow' vision + acid. Ethylene glycol (antifreeze): kidney failure + crystals in urine. A hangover has neither.",
     "options": [
      {
       "t": "Methanol poisoning",
       "ok": true,
       "why": "The eye signs with the acid settle it.",
       "ref": "Toxic alcohol chapter, glance"
      },
      {
       "t": "A hangover",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not turn the world white or the blood acid."
      },
      {
       "t": "Diabetic crisis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Glucose is 110, and ketones are low."
      },
      {
       "t": "Migraine",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not make the pH 7.09."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "Fomepizole is not in the country. What do you give now, at 60 kg?",
     "sec": "manage",
     "teach": "Ethanol blocks the enzyme that makes the poison. About 0.8 g/kg first: 48 g = roughly 150 mL of a 40% spirit by tube, diluted (40% ≈ 32 g per 100 mL, STANDARD). Then steady doses. Check glucose.",
     "options": [
      {
       "t": "Ethanol: about 48 g first, for example 150 mL of measured 40% spirit, diluted, by tube, and then steady doses",
       "ok": true,
       "why": "0.8 × 60 = 48 g. It keeps the enzyme busy, so that no more acid is made.",
       "ref": "Toxic alcohol chapter, manage and Bhutan note; conversion STANDARD"
      },
      {
       "t": "Nothing: no more alcohol for him",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The poison would go on turning into acid."
      },
      {
       "t": "1,500 mL of the same spirit",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose would stop his breathing."
      },
      {
       "t": "More of the spirit from the can",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is the very poison that blinded him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More",
     "multi": true,
     "q": "What else saves his sight and life? Select all.",
     "sec": "manage",
     "teach": "Sodium bicarbonate for pH under 7.3, folic or folinic acid 50 mg IV every 4–6 hours, haemodialysis (vision, severe acid). During dialysis raise the ethanol.",
     "options": [
      {
       "t": "Sodium bicarbonate for the acid",
       "ok": true,
       "why": "Less acid enters the eye nerve and brain.",
       "ref": "Toxic alcohol chapter, manage"
      },
      {
       "t": "Folic or folinic acid 50 mg IV every 4–6 hours",
       "ok": true,
       "why": "It helps the body to break down the acid.",
       "ref": "Toxic alcohol chapter, manage"
      },
      {
       "t": "Urgent transfer for dialysis, with ethanol going on",
       "ok": true,
       "why": "It removes the poison itself. Vision loss is a reason by itself.",
       "ref": "Toxic alcohol chapter, manage"
      },
      {
       "t": "Stop ethanol when dialysis begins",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The poison would act again. Increase it."
      },
      {
       "t": "Glasses",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His eye nerve is poisoned."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "Four friends drank from the same can. Two feel well. What do you do?",
     "sec": "scenarios",
     "teach": "Find all of them tonight. Feeling well means that it is early. Start ethanol, blood gas, watch vision. Report to public health, and secure the can.",
     "options": [
      {
       "t": "Bring in all four now, treat them on suspicion, and report it",
       "ok": true,
       "why": "The well ones can still be saved from any harm.",
       "ref": "Toxic alcohol chapter, scenarios and populations"
      },
      {
       "t": "Only those with symptoms",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The others may be blind tomorrow."
      },
      {
       "t": "Tell them to sleep it off",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Some of them would never wake up."
      },
      {
       "t": "Call the police first, and patients later",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "People come before paper: treat first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another alcohol",
     "q": "A child drank a sweet green liquid from the garage one hour ago, and is well. What now?",
     "sec": "scenarios",
     "teach": "Antifreeze (ethylene glycol): treat now, before symptoms. Ethanol or fomepizole, watch gas, calcium and kidneys. Thiamine and pyridoxine.",
     "options": [
      {
       "t": "Start the antidote now, and watch acid, calcium and kidneys",
       "ok": true,
       "why": "A small amount can destroy the kidneys, and starts silently.",
       "ref": "Toxic alcohol chapter, scenarios and populations"
      },
      {
       "t": "Wait for symptoms",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then the kidneys are damaged."
      },
      {
       "t": "Make the child vomit",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can enter the lungs, and does not remove enough."
      },
      {
       "t": "Milk, and go home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Milk does not block the poison."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Drunk' and breathing deeply, or with white vision: think methanol.</b></li><li>Ethanol blocks, bicarbonate protects, dialysis removes.</li><li>Do not wait for a methanol level.</li><li>Find everyone who drank.</li></ul>"
  });

  add({
   "id": "pain-balm-bottle-2f",
   "chapter": "salicylate-poisoning",
   "chapterTitle": "Salicylate (aspirin) poisoning",
   "title": "The smell of pain balm",
   "teaser": "A two-year-old girl smells strongly of her grandfather's pain oil. Half of the small bottle is empty. She breathes fast, and everyone thinks of pneumonia.",
   "specialty": "Paediatrics / Toxicology",
   "hue": 75,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Teaspoon",
   "diagnosis": "Salicylate poisoning from pain oil",
   "patient": "Girl, 2 years, 11 kg",
   "setting": "Regional hospital",
   "vitals": {
    "RR": "64",
    "Pulse": "168",
    "Temp": "38.8 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A single teaspoon of this oil can kill a small child."
   },
   "objectives": [
    {
     "t": "Match the breathing with the smell",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Trap the poison in the urine",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when to dialyse, and the tube that kills",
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
   "intro": "<p>She <b>breathes deep and fast</b>, vomits, and <b>smells of wintergreen</b>. Her chest is clear.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What, how much, when, vomiting, hearing, sleep, other medicines, who else",
       "a": "<b>Oil of wintergreen (methyl salicylate), about 5 mL, three hours ago; vomited four times; restless; no other medicine.</b>",
       "k": "key",
       "min": 1,
       "why": "5 mL of this oil holds about 7 g of salicylate (STANDARD). 7,000 ÷ 11 kg = over 600 mg/kg.",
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
       "t": "Awareness, breathing, lungs, skin, wetness, liver, smell",
       "a": "<b>Restless; deep fast breaths; lungs clear; hot and sweating; dry mouth; strong mint smell.</b>",
       "k": "key",
       "min": 1,
       "why": "Fast deep breathing with clear lungs means acid, not pneumonia.",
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
       "tat": 10,
       "a": "<b>pH 7.36; carbon dioxide 18 mmHg; bicarbonate 10.</b>",
       "k": "key",
       "why": "The pH looks normal only because two problems fight each other: fast breathing and acid.",
       "sec": "invest"
      },
      {
       "t": "Salicylate level now, and every 2–4 hours",
       "tier": 2,
       "tat": 60,
       "a": "<b>Sent to the referral laboratory; result in hours.</b>",
       "k": "key",
       "why": "It can go on rising. One level is never enough.",
       "sec": "invest"
      },
      {
       "t": "Potassium, glucose, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>Potassium 2.9; glucose 64 mg/dL; creatinine 0.4 mg/dL.</b>",
       "k": "key",
       "why": "Low potassium will stop the main treatment from working.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not pneumonia",
     "q": "Deep fast breathing, clear lungs, a mint smell and vomiting. What is it?",
     "sec": "glance",
     "teach": "Salicylate: vomiting, ringing ears, sweating, deep breaths, fever. Gas: low CO₂ + low bicarbonate. Sources: pain balm, oil, aspirin.",
     "options": [
      {
       "t": "Poisoning by the pain oil",
       "ok": true,
       "why": "The smell and the gas agree.",
       "ref": "Salicylate chapter, glance and Bhutan note"
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The lungs are clear, and oxygen is 99%."
      },
      {
       "t": "Asthma",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is no wheeze, and the lungs are clear."
      },
      {
       "t": "Teething",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not cause acid blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Trap it",
     "q": "How do you make her kidneys remove the poison, at 11 kg?",
     "sec": "manage",
     "teach": "Sodium bicarbonate 1–2 mmol/kg = 11–22 mmol first (8.4% = 1 mmol/mL, diluted), then a drip. Target urine pH 7.5 or more, blood pH not above 7.55.",
     "options": [
      {
       "t": "Sodium bicarbonate 11–22 mmol IV, then a drip, until the urine pH is 7.5 or more",
       "ok": true,
       "why": "In alkaline urine the poison is trapped, and cannot return.",
       "ref": "Salicylate chapter, manage"
      },
      {
       "t": "Sodium bicarbonate 150 mmol at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much can kill her."
      },
      {
       "t": "Vitamin C, to make the urine acid",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would send the poison back into the brain."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It dries her out further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It fails",
     "q": "After three hours the urine pH is still 6. What was forgotten?",
     "sec": "pearls",
     "teach": "Potassium: when it is low, the kidney keeps potassium and lets out acid. The urine never turns alkaline until potassium is replaced.",
     "options": [
      {
       "t": "Potassium: hers is 2.9, and it must be replaced",
       "ok": true,
       "why": "Without it the kidney keeps making acid urine.",
       "ref": "Salicylate chapter, scenarios and pearls"
      },
      {
       "t": "Calcium",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not change the urine pH."
      },
      {
       "t": "An antibiotic",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is not an infection."
      },
      {
       "t": "Nothing: give up",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It can be put right within hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tube",
     "q": "She is tired. A doctor wants to intubate her with 'normal settings'. What do you say?",
     "sec": "scenarios",
     "teach": "Dangerous: her fast breathing keeps the acid away. A normal rate = acid rises = poison enters the brain and heart stops. Only with a senior, bicarbonate first, and a fast deep setting. Better: dialysis.",
     "options": [
      {
       "t": "Avoid it if possible. If it must be, give bicarbonate first and breathe for her just as fast",
       "ok": true,
       "why": "Slowing her breath even for a minute can stop her heart.",
       "ref": "Salicylate chapter, manage, scenarios and pearls"
      },
      {
       "t": "Yes, and let her rest at 20 breaths a minute",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could kill her within minutes."
      },
      {
       "t": "Give a sedative and no tube",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It slows the breathing just as dangerously."
      },
      {
       "t": "Give oxygen, and nothing else",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her oxygen is fine. The acid is the danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dialysis",
     "multi": true,
     "q": "Which signs call for dialysis? Select all.",
     "sec": "glance",
     "teach": "Confusion, fits, water on lungs, kidney failure, very high level (above 7.2 mmol/L), or worsening in spite of treatment. Older people on daily aspirin: earlier.",
     "options": [
      {
       "t": "Confusion or a fit",
       "ok": true,
       "why": "The poison is in the brain.",
       "ref": "Salicylate chapter, glance"
      },
      {
       "t": "Water on the lungs or failing kidneys",
       "ok": true,
       "why": "She can no longer remove it herself.",
       "ref": "Salicylate chapter, glance"
      },
      {
       "t": "A level that keeps rising in spite of bicarbonate",
       "ok": true,
       "why": "The oil is still being absorbed.",
       "ref": "Salicylate chapter, glance and invest; worsening STANDARD"
      },
      {
       "t": "Vomiting once",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is common, and not enough alone."
      },
      {
       "t": "The mint smell",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It shows the cause, not the severity."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain oil is not harmless: one teaspoon can kill a child.</b></li><li>Fast deep breathing with clear lungs = acid.</li><li>Bicarbonate and potassium, to turn the urine alkaline.</li><li>A breathing tube with normal settings can kill.</li></ul>"
  });

  add({
   "id": "out-of-the-burning-room-48f",
   "chapter": "cyanide-poisoning",
   "chapterTitle": "Cyanide poisoning",
   "title": "Out of the burning room",
   "teaser": "A 48-year-old woman was pulled unconscious from a smoky room. Her skin is hardly burnt, and the finger clip reads 99%. Yet her blood pressure is falling.",
   "specialty": "Emergency / Toxicology",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Finger Clip Lies",
   "diagnosis": "Smoke poisoning with cyanide and carbon monoxide",
   "patient": "Woman, 48 years, 55 kg",
   "setting": "Regional hospital, winter night",
   "vitals": {
    "SpO2": "99%",
    "BP": "78/44",
    "GCS": "6",
    "Pulse": "58"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her cells are drowning in oxygen that they cannot use."
   },
   "objectives": [
    {
     "t": "Distrust the finger clip",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use lactate as the clue",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the antidote on suspicion",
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
   "intro": "<p>She was found in a <b>closed room full of smoke</b>. She is <b>deeply unconscious</b>, with soot in her nose.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Closed room, time inside, what burnt, others, fall, medicines",
       "a": "<b>Shut room, 20 minutes; foam mattress and plastic burnt; husband has a headache; no fall.</b>",
       "k": "key",
       "min": 1,
       "why": "Burning foam, plastic and wool give off cyanide.",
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
       "t": "Airway, soot, voice, burns, breath, pupils, skin colour, chest",
       "a": "<b>Soot in nose and throat; slow breathing; pupils wide; skin pink; small burn on the hand; chest wheezy.</b>",
       "k": "key",
       "min": 1,
       "why": "Soot in the airway warns of swelling within hours. She will need a tube soon.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood gas with lactate",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.05; lactate 14 mmol/L; vein blood as bright red as artery blood.</b>",
       "k": "key",
       "why": "Above 8–10 after a fire points to cyanide. Bright vein blood: the cells take no oxygen.",
       "sec": "invest"
      },
      {
       "t": "Carbon monoxide level (carboxyhaemoglobin)",
       "tier": 1,
       "tat": 5,
       "a": "<b>28%.</b>",
       "k": "key",
       "why": "The finger clip cannot tell it from oxygen. So 99% was false.",
       "sec": "invest"
      },
      {
       "t": "Blood samples before the antidote",
       "tier": 1,
       "tat": 2,
       "a": "<b>Taken.</b>",
       "k": "key",
       "why": "The red antidote disturbs many laboratory tests afterwards.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "99%",
     "q": "The clip shows 99%. Is her oxygen all right?",
     "sec": "glance",
     "teach": "No. Carbon monoxide reads as oxygen. Cyanide stops cells from using it. Look at the patient, the gas, the lactate.",
     "options": [
      {
       "t": "No: the clip cannot see carbon monoxide or cyanide",
       "ok": true,
       "why": "Coma, falling pressure and lactate 14 tell the truth.",
       "ref": "Cyanide chapter, glance"
      },
      {
       "t": "Yes: 99% is perfect, so no oxygen is needed",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She needs 100% oxygen this minute."
      },
      {
       "t": "Yes, she is only frightened",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She is deeply unconscious, not frightened."
      },
      {
       "t": "The clip must be on the wrong finger",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would read the same on every finger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "Coma, low pressure, lactate 14 after a fire. What do you give without waiting?",
     "sec": "glance",
     "teach": "Hydroxocobalamin 5 g IV over 15 minutes. Not in stock: sodium thiosulphate 12.5 g IV. Plus 100% oxygen. No cyanide test can be waited for.",
     "options": [
      {
       "t": "Hydroxocobalamin 5 g IV over 15 minutes, or thiosulphate 12.5 g IV if there is none",
       "ok": true,
       "why": "It catches the cyanide, and frees the cells.",
       "ref": "Cyanide chapter, glance and manage"
      },
      {
       "t": "Vitamin B12 ampoules of 1 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "You would need 5,000 of them."
      },
      {
       "t": "Sodium nitrite",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "After smoke it takes away still more oxygen carriers."
      },
      {
       "t": "Wait for the cyanide level",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The result takes days. She has minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Also",
     "multi": true,
     "q": "What else does she need now? Select all.",
     "sec": "manage",
     "teach": "100% oxygen, early tube (soot, coma), noradrenaline for pressure, treat fits, treat carbon monoxide, look for burns and injuries.",
     "options": [
      {
       "t": "100% oxygen by tight mask or tube",
       "ok": true,
       "why": "It drives carbon monoxide off the blood.",
       "ref": "Cyanide chapter, manage"
      },
      {
       "t": "An early breathing tube by the best person",
       "ok": true,
       "why": "Her throat may swell shut within hours.",
       "ref": "Cyanide chapter, manage; soot sign STANDARD"
      },
      {
       "t": "Noradrenaline if the pressure stays low",
       "ok": true,
       "why": "The heart and brain need pressure.",
       "ref": "Cyanide chapter, drugs"
      },
      {
       "t": "Bicarbonate only, and wait",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It does not touch the cause."
      },
      {
       "t": "Milk through a tube",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is an old custom that can enter the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Red urine",
     "q": "The next day her skin and urine are red, and the kidney tests look strange. What do you think?",
     "sec": "complications",
     "teach": "A harmless colour from hydroxocobalamin, for days. It disturbs colour-based tests and dialysis machines. That is why blood was taken before.",
     "options": [
      {
       "t": "It is the colour of the antidote: harmless, but it can falsify tests",
       "ok": true,
       "why": "The samples taken before it are the true ones.",
       "ref": "Cyanide chapter, invest and complications"
      },
      {
       "t": "She is bleeding: stop everything",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Check once, and then calm the family."
      },
      {
       "t": "It is an allergy: adrenaline",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She has no wheeze or fall in pressure."
      },
      {
       "t": "Her kidneys have died",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Do not trust colour tests now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The house",
     "q": "Her husband has a headache and nausea. He says, 'I am fine, I only opened the door.' What do you do?",
     "sec": "presentation",
     "teach": "Everyone from the smoke: 100% oxygen, blood test for carbon monoxide, ECG. Headache is the first sign. Advise: open windows, chimney, no charcoal in closed rooms.",
     "options": [
      {
       "t": "Give him 100% oxygen too, and test his blood and heart",
       "ok": true,
       "why": "A headache after smoke is poisoning until proved otherwise.",
       "ref": "Cyanide chapter, ddx; carbon monoxide care STANDARD"
      },
      {
       "t": "Give paracetamol, and send him home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would go back, with poison in his blood."
      },
      {
       "t": "A finger clip reading is enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The clip lied for his wife."
      },
      {
       "t": "Tell him to sleep in the smoky house",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The smoke in the house could kill him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fire + coma + low pressure + lactate above 8–10 = cyanide. Give the antidote.</b></li><li>A normal finger clip means nothing after smoke.</li><li>100% oxygen for everyone from the smoke.</li><li>No nitrite after a fire.</li></ul>"
  });

  add({
   "id": "tongue-grows-in-his-mouth-64m",
   "chapter": "upper-airway-obstruction-adult",
   "chapterTitle": "Upper airway obstruction and stridor in adults",
   "title": "His tongue fills his mouth",
   "teaser": "A 64-year-old man woke with a thick tongue. Two injections of adrenaline did not help. He has no itching. He has taken the same pressure tablet for two years.",
   "specialty": "Emergency / ENT",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Tablet He Always Took",
   "diagnosis": "Swelling of the airway caused by enalapril",
   "patient": "Man, 64 years, 70 kg",
   "setting": "District hospital at night",
   "vitals": {
    "SpO2": "96%",
    "RR": "26",
    "Pulse": "104",
    "BP": "158/92"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His airway can close in minutes, while the oxygen still looks good."
   },
   "objectives": [
    {
     "t": "Read the airway, not the oxygen",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know why adrenaline fails",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Secure it before it closes",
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
   "intro": "<p>His <b>tongue and lips have been swelling for four hours</b>. He <b>drools</b> and speaks as if he had a hot potato in his mouth.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, itching, hives, food, sting, medicines and years, earlier attacks, family, voice, swallowing",
       "a": "<b>Four hours; no itching or hives; no new food or sting; enalapril for two years; slight lip swelling last month; family healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "No itching or hives, and enalapril: this is not an allergy, even after two years.",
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
       "t": "From a distance: position, drool, sound, voice, tongue, skin, neck",
       "a": "<b>Sits forward; drools; soft high sound on breathing in; voice muffled; tongue fills the mouth; no hives; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "The sound on breathing in means that more than half of the airway has gone.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ENT looks through the nose with a thin camera, if there is time",
       "tier": 2,
       "tat": 10,
       "a": "<b>Tongue base and voice box swollen; vocal cords just visible.</b>",
       "k": "key",
       "why": "It must be done by someone who can also secure the airway.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "96%",
     "q": "Oxygen is 96%. The ward says that it can wait until morning. What do you say?",
     "sec": "pearls",
     "teach": "Oxygen falls last. Alarm signs: high sound on breathing in, drooling, changed voice, sitting forward. Call anaesthetist and ENT/surgeon now.",
     "options": [
      {
       "t": "No: the sound, the drool and the voice mean danger now",
       "ok": true,
       "why": "When the oxygen falls, there are only minutes left.",
       "ref": "Upper airway chapter, glance and pearls"
      },
      {
       "t": "Yes, if he lies flat and sleeps",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Lying flat could close the airway."
      },
      {
       "t": "Yes, after an X-ray in another building",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could die in the corridor."
      },
      {
       "t": "Yes, with a throat spray",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not treat this swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why no effect",
     "q": "Why did adrenaline not help?",
     "sec": "scenarios",
     "teach": "Allergy: histamine (itch, hives, minutes, adrenaline works). Enalapril: bradykinin (no itch, hours, adrenaline and antihistamine hardly work). First dose was right, as allergy kills faster.",
     "options": [
      {
       "t": "The swelling comes from enalapril, by another chemical than allergy",
       "ok": true,
       "why": "Bradykinin does not obey adrenaline.",
       "ref": "Upper airway chapter, scenarios; mechanism STANDARD"
      },
      {
       "t": "The dose was ten times too small: give 5 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That dose could stop his heart."
      },
      {
       "t": "He is pretending",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "You can see and hear that it is real."
      },
      {
       "t": "It must be a tooth",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A tooth does not swell the whole tongue so evenly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "glance",
     "teach": "Sit up, oxygen, stop enalapril for ever, icatibant 30 mg or C1 inhibitor if available; plasma may help (STANDARD). Adrenaline mist can buy time. Airway team present.",
     "options": [
      {
       "t": "Let him sit up, with oxygen and adrenaline mist",
       "ok": true,
       "why": "It buys minutes, not a cure.",
       "ref": "Upper airway chapter, glance"
      },
      {
       "t": "Stop enalapril for ever",
       "ok": true,
       "why": "The next attack could be the last.",
       "ref": "Upper airway chapter, scenarios"
      },
      {
       "t": "Icatibant if you have it, or plasma if you do not",
       "ok": true,
       "why": "They act on the right chemical.",
       "ref": "Upper airway chapter, scenarios and drugs; plasma STANDARD"
      },
      {
       "t": "Press the tongue down to see the throat",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It could close the last gap."
      },
      {
       "t": "A sleeping injection to calm him",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tube",
     "q": "He gets worse. How should the airway be secured?",
     "sec": "glance",
     "teach": "Awake, sitting, through the nose with a camera, in theatre, by the best person, with the neck marked and a knife ready (front-of-neck access).",
     "options": [
      {
       "t": "Awake, through the nose with a camera, with the neck prepared for a cut",
       "ok": true,
       "why": "If it fails, the cut comes within seconds.",
       "ref": "Upper airway chapter, glance"
      },
      {
       "t": "Put him to sleep and paralyse him first, and then look",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "If no tube passes, he cannot breathe at all."
      },
      {
       "t": "Wait until he faints",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It is the worst moment for it."
      },
      {
       "t": "Ambulance for four hours, without a tube or an escort",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could die on the first hill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another bed",
     "q": "Four hours after thyroid surgery a woman's neck swells, and she makes a high sound. What do you do at the bedside?",
     "sec": "scenarios",
     "teach": "Bleeding in the neck. SCOOP: Skin exposed, Cut stitches, Open skin, Open muscles, Pack. At the bedside, now, by whoever is there.",
     "options": [
      {
       "t": "Open the wound at the bedside now, and let the blood out",
       "ok": true,
       "why": "The clot presses on the airway. Opening it saves her.",
       "ref": "Upper airway chapter, glance and scenarios"
      },
      {
       "t": "A tighter bandage",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A tighter bandage would strangle her."
      },
      {
       "t": "CT of the neck",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She could die in the scanner."
      },
      {
       "t": "Wait for the surgeon from home",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She has minutes. Any trained person must open it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High sound, drool, changed voice: the airway is closing, whatever the oxygen says.</b></li><li>Swelling without itching or hives: ask about enalapril.</li><li>Stop it for ever.</li><li>Swelling neck after thyroid surgery: open the wound at the bedside.</li></ul>"
  });

  add({
   "id": "after-the-wedding-feast-45m",
   "chapter": "oesophageal-perforation",
   "chapterTitle": "Oesophageal Perforation and Boerhaave Syndrome",
   "title": "The crackle in his neck",
   "teaser": "After a wedding feast, a 45-year-old man vomited hard, and then felt a tearing pain in his chest. The ECG is normal. 'Gastritis,' says the note.",
   "specialty": "Surgery / Emergency",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Feel the Neck",
   "diagnosis": "Torn food pipe after vomiting",
   "patient": "Man, 45 years, 63 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "122",
    "BP": "104/68",
    "Temp": "38.2 °C",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Food and acid are leaking around his heart."
   },
   "objectives": [
    {
     "t": "Ask what came first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find air where it does not belong",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Beat the 24-hour clock",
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
   "intro": "<p>He <b>vomited violently</b>, then felt a <b>tearing pain</b> in the chest. Five hours later he has fever.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What came first, pain or vomiting; blood; breath; swallowing; drink since then; alcohol; heart disease; bones swallowed",
       "a": "<b>Vomiting first, and then the pain; no blood; painful to swallow; drank antacid an hour ago; much ara; no heart disease.</b>",
       "k": "key",
       "min": 1,
       "why": "In a heart attack the pain comes first. Here vomiting came first.",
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
       "t": "Neck and chest skin, heart sounds, lungs, belly, pressure in both arms",
       "a": "<b>Skin above the collarbone crackles like snow; crunching with each heartbeat; quiet breath sounds at the left base; belly tense at the top; arms equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Air under the skin of the neck without a wound means that a pipe has torn.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and troponin",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "They make a heart attack unlikely, but do not explain the pain.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Air beside the heart; fluid on the left.</b>",
       "k": "key",
       "why": "In the first hours it can be normal, so do not stop there.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest with swallowed water-soluble contrast",
       "tier": 1,
       "tat": 35,
       "a": "<b>Contrast leaks from the lower food pipe into the left chest.</b>",
       "k": "key",
       "why": "Water-soluble, never barium first.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "Vomiting first, then pain, and a crackling neck. What is it?",
     "sec": "glance",
     "teach": "Tear of the food pipe. The full triad (vomiting, pain, crackle) is present in only about 14%. So suspect it from the order alone.",
     "options": [
      {
       "t": "A tear through the food pipe",
       "ok": true,
       "why": "Air and food have left the pipe.",
       "ref": "Oesophageal perforation chapter, glance"
      },
      {
       "t": "Gastritis",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It does not put air under the skin."
      },
      {
       "t": "A heart attack",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "ECG and troponin are normal, and vomiting came first."
      },
      {
       "t": "A pulled muscle",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Muscles do not crackle or cause fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He is thirsty",
     "q": "He begs for water, and the nurse brings tea. What do you say?",
     "sec": "pearls",
     "teach": "Nothing by mouth: each sip goes into the chest. Drip instead. Moisten the lips.",
     "options": [
      {
       "t": "Nothing by mouth: fluid by drip only",
       "ok": true,
       "why": "Each swallow leaks around the heart.",
       "ref": "Oesophageal perforation chapter, manage and pearls"
      },
      {
       "t": "Tea is good for the stomach",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would flow into his chest."
      },
      {
       "t": "Only antacid",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It leaks in the same way."
      },
      {
       "t": "Milk, to coat the tear",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It feeds the infection in the chest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you give in the first hour? Select all.",
     "sec": "manage",
     "teach": "Broad antibiotic (piperacillin–tazobactam, or ceftriaxone + metronidazole), IV acid blocker, fluid, morphine, oxygen, chest drain for the fluid, surgeon.",
     "options": [
      {
       "t": "Ceftriaxone with metronidazole, or piperacillin–tazobactam, IV",
       "ok": true,
       "why": "Mouth germs are pouring into the chest.",
       "ref": "Oesophageal perforation chapter, manage"
      },
      {
       "t": "IV fluid and IV acid blocker",
       "ok": true,
       "why": "He is dry, and acid burns the tissue.",
       "ref": "Oesophageal perforation chapter, manage"
      },
      {
       "t": "Morphine for the pain",
       "ok": true,
       "why": "It does not hide anything that the CT cannot show.",
       "ref": "Oesophageal perforation chapter, drugs"
      },
      {
       "t": "A stomach tube pushed blindly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It could go through the tear."
      },
      {
       "t": "Aspirin and heparin, in case it is the heart",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He may need surgery within hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "It is evening. The surgeon is six hours away. Do you send him tonight?",
     "sec": "glance",
     "teach": "Yes. Within 24 hours the risk of death is small; after 24 hours about 40%. Repair, stent or drainage is chosen there.",
     "options": [
      {
       "t": "Tonight, with antibiotics running and a drain if there is much fluid",
       "ok": true,
       "why": "After 24 hours, about four in ten die.",
       "ref": "Oesophageal perforation chapter, glance"
      },
      {
       "t": "Tomorrow, as he is stable",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would lose his best chance."
      },
      {
       "t": "In a week, after antibiotics",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The infection would spread around the heart."
      },
      {
       "t": "No: a small tear heals alone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Very few do, and only under a specialist's eye."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other tears",
     "q": "Which other patient could have the same problem?",
     "sec": "scenarios",
     "teach": "After an endoscopy or stretching, or a swallowed bone: pain, fever, painful swallowing, crackle = tear until proved otherwise.",
     "options": [
      {
       "t": "A woman with neck pain and fever the day after an endoscopy",
       "ok": true,
       "why": "The instrument can tear the pipe.",
       "ref": "Oesophageal perforation chapter, scenarios"
      },
      {
       "t": "A man with heartburn for ten years, unchanged",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not begin suddenly."
      },
      {
       "t": "A child who swallowed a grape without trouble",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It passes by itself without any harm."
      },
      {
       "t": "A woman with hiccups for an hour",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Without pain or fever it is harmless."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting first, then chest pain: feel the neck for a crackle.</b></li><li>Nothing by mouth. Antibiotics now.</li><li>CT with water-soluble contrast.</li><li>Surgeon the same day: after 24 hours about 40% die.</li></ul>"
  });
})();
