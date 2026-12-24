/* Clinical Quest cases, set 468 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: slow poisons and late dangers.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "swallowing-in-his-sleep-6m",
   "chapter": "post-tonsillectomy-haemorrhage",
   "chapterTitle": "Post-tonsillectomy haemorrhage",
   "title": "He keeps swallowing in his sleep",
   "teaser": "A six-year-old boy had throat surgery seven days ago. He spat out a little blood at supper. Now he sleeps, pale, and swallows again and again.",
   "specialty": "ENT / Emergency",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Sleeping Swallow",
   "diagnosis": "Bleeding on day 7 after tonsillectomy",
   "patient": "Boy, 6 years, 18 kg",
   "setting": "District hospital, three hours from the ENT surgeon",
   "vitals": {
    "Pulse": "148",
    "BP": "98/60",
    "RR": "28",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He is swallowing blood that nobody can see."
   },
   "objectives": [
    {
     "t": "See the hidden bleeding",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Hold it until theatre",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Judge loss by a child's size",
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
   "intro": "<p>Seven days after <b>tonsil surgery</b>, he spat blood once. Now he is <b>pale, sleepy and keeps swallowing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Operation day, amount seen, vomiting, bleeding in the family, medicines, fever, last meal",
       "a": "<b>Day 7; a tablespoon of blood at supper; then vomited something like coffee grounds; no family bleeding; ibuprofen for pain; ate rice one hour ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Dark vomit is swallowed blood. The late bleed comes on days 5 to 10, when the scab falls.",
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
       "t": "Look with a light, without provoking him: throat, pulse, skin, belly, bruises",
       "a": "<b>Clot in the right side, with fresh blood trickling behind it; hands cool; pulse 148; belly soft; no bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "A clot does not mean that it has stopped. Fresh blood behind it means that it has not.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, group and match, clotting",
       "tier": 1,
       "tat": 25,
       "a": "<b>Haemoglobin 8.9 g/dL; clotting normal; two units being matched.</b>",
       "k": "key",
       "why": "Haemoglobin falls late. Do not wait for it while he bleeds.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How serious",
     "q": "His blood pressure is 98/60. The nurse says, 'The pressure is fine.' What do you answer?",
     "sec": "pearls",
     "teach": "Children hold their pressure until late. A fast pulse, pallor and constant swallowing are the alarm. Blood volume: 80 mL × 18 kg = 1,440 mL.",
     "options": [
      {
       "t": "He is in early shock: pulse 148, pale and swallowing blood",
       "ok": true,
       "why": "In a child, low pressure is the last sign before collapse.",
       "ref": "Tonsil bleed chapter, presentation and pearls"
      },
      {
       "t": "Good: he can sleep until morning",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could bleed to death in his sleep."
      },
      {
       "t": "A tablespoon is too little to matter",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "You saw a tablespoon. He swallowed the rest."
      },
      {
       "t": "He is only tired",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Pale, with cool hands and pulse 148, is not tiredness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "multi": true,
     "q": "What do you do at once? Select all.",
     "sec": "manage",
     "teach": "Sit up, lean forward, spit out. Two IV lines, senior and ENT help, blood matched. Suction only where you can see.",
     "options": [
      {
       "t": "Sit him up, leaning forward, and let him spit",
       "ok": true,
       "why": "Blood runs out, and not into the lungs.",
       "ref": "Tonsil bleed chapter, manage"
      },
      {
       "t": "Two IV lines, fluid, and blood when ready",
       "ok": true,
       "why": "He has lost more than he shows.",
       "ref": "Tonsil bleed chapter, manage"
      },
      {
       "t": "Phone the ENT surgeon and an experienced anaesthetist",
       "ok": true,
       "why": "A bleeding throat with a full stomach is a hard anaesthetic.",
       "ref": "Tonsil bleed chapter, manage"
      },
      {
       "t": "Lay him flat to raise the pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Blood would run into his windpipe."
      },
      {
       "t": "Another dose of ibuprofen",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Avoid it in active bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "How much tranexamic acid does he need, at 18 kg?",
     "sec": "drugs",
     "teach": "15 mg/kg × 18 kg = 270 mg IV slowly (maximum 1 g). By nebuliser, it can hold the bleeding during the journey.",
     "options": [
      {
       "t": "270 mg slowly IV, and by nebuliser as a bridge",
       "ok": true,
       "why": "15 × 18 = 270. It helps the clot to hold.",
       "ref": "Tonsil bleed chapter, glance and drugs"
      },
      {
       "t": "2,700 mg IV",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose can cause fits."
      },
      {
       "t": "27 mg IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A tenth of the dose will not help."
      },
      {
       "t": "1 g, as for adults",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That is almost four times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It stopped?",
     "q": "The bleeding slows after treatment. His father asks to go home. What do you say?",
     "sec": "scenarios",
     "teach": "A small 'herald' bleed often comes before a big one. Admit all of them. Late bleeds also get an antibiotic. Persistent bleeding: theatre.",
     "options": [
      {
       "t": "He stays, and goes to the ENT centre with blood and trained staff",
       "ok": true,
       "why": "He is still pale, and the next bleed can be larger.",
       "ref": "Tonsil bleed chapter, scenarios"
      },
      {
       "t": "Home, with advice to gargle",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Many who died had been sent home after a small bleed."
      },
      {
       "t": "Home, and return if it bleeds again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They live hours away, and a big bleed kills in minutes."
      },
      {
       "t": "Remove the clot in the ward with a finger",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can restart the bleeding with nobody ready."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much",
     "q": "In theatre, 300 mL of blood is found in his stomach. What part of his blood is that?",
     "sec": "populations",
     "teach": "300 ÷ 1,440 = 0.21, about one fifth. In an adult of 70 kg, a fifth would be about one litre (STANDARD: 70 mL/kg = 4,900 mL).",
     "options": [
      {
       "t": "About one fifth: he needs blood",
       "ok": true,
       "why": "For an adult that would be like losing a litre.",
       "ref": "Tonsil bleed chapter, populations"
      },
      {
       "t": "About one fiftieth: nothing to worry about",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Work it out: 300 ÷ 1,440."
      },
      {
       "t": "All of it",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "He would not be alive with that loss."
      },
      {
       "t": "It cannot be estimated",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Weight × 80 mL gives a good estimate."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Any bleeding after tonsil surgery: hospital, even if it has stopped.</b></li><li>Constant swallowing in a sleeping child = hidden bleeding.</li><li>Sit up, lean forward. Tranexamic acid 15 mg/kg.</li><li>A fifth of a small child's blood is only 300 mL.</li></ul>"
  });

  add({
   "id": "sleeping-tablets-for-pain-31f",
   "chapter": "tricyclic-overdose",
   "chapterTitle": "Tricyclic antidepressant (TCA) overdose",
   "title": "The widening line",
   "teaser": "A 31-year-old woman took her mother's 'nerve pain tablets' two hours ago. She was talking when she arrived. Now she is hard to wake, and the ECG is changing.",
   "specialty": "Toxicology / Emergency",
   "hue": 275,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measure the QRS",
   "diagnosis": "Amitriptyline overdose",
   "patient": "Woman, 31 years, 50 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "136",
    "BP": "88/50",
    "GCS": "9",
    "Temp": "37.9 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Fits and a fatal rhythm come within the first hours."
   },
   "objectives": [
    {
     "t": "Read the ECG as a poison test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right antidote",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid the drugs that kill",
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
   "intro": "<p>Two hours after swallowing <b>about 40 tablets</b>, she is <b>drowsy, dry and flushed</b>, with a racing heart.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablets, strength, number, time, other drugs, alcohol, fits, pregnancy, reason",
       "a": "<b>Amitriptyline 25 mg, 40 tablets, two hours ago; no alcohol; one glass of water; no fit yet; not pregnant; wanted to die after a loss.</b>",
       "k": "key",
       "min": 1,
       "why": "40 × 25 mg = 1,000 mg. 1,000 ÷ 50 kg = 20 mg/kg. More than 10 is dangerous.",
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
       "t": "Pupils, skin, bladder, bowel sounds, limbs, airway",
       "a": "<b>Large pupils; hot dry skin; full bladder; no bowel sounds; muscle jerks; weak gag.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry, hot, wide-eyed and confused is the pattern of this drug family.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now, then every 1–2 hours",
       "tier": 1,
       "tat": 5,
       "a": "<b>QRS 128 ms; tall last R wave in aVR; QTc 510 ms.</b>",
       "k": "key",
       "why": "Above 100 ms: risk of fits. Above 160 ms: risk of deadly rhythms.",
       "sec": "invest"
      },
      {
       "t": "Glucose, blood gas, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 104 mg/dL; pH 7.24; potassium 3.6.</b>",
       "k": "key",
       "why": "Acid blood makes the poison bind harder to the heart.",
       "sec": "invest"
      },
      {
       "t": "Paracetamol level",
       "tier": 2,
       "tat": 45,
       "a": "<b>Not detected.</b>",
       "k": "key",
       "why": "Always test: many people take several drugs.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Key number",
     "q": "Which single number on the ECG tells you to act now?",
     "sec": "glance",
     "teach": "QRS above 100 ms, a fit or low pressure = sodium bicarbonate. Hers is 128 ms, with a pressure of 88/50.",
     "options": [
      {
       "t": "QRS 128 ms",
       "ok": true,
       "why": "The poison is blocking the heart's sodium channels.",
       "ref": "Tricyclic chapter, glance"
      },
      {
       "t": "Heart rate 136",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A fast heart is expected, and does not decide the antidote."
      },
      {
       "t": "The P wave height",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not measure this poison."
      },
      {
       "t": "None: treat only if a rhythm problem begins",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then it may be too late to save her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "What do you give, and how much, for 50 kg?",
     "sec": "manage",
     "teach": "Sodium bicarbonate 1–2 mmol/kg × 50 kg = 50–100 mmol. 8.4% holds 1 mmol per mL, so 50–100 mL. Repeat until the QRS narrows. Target pH 7.45–7.55.",
     "options": [
      {
       "t": "8.4% sodium bicarbonate, 50–100 mL IV, repeated until the QRS narrows",
       "ok": true,
       "why": "It gives sodium and makes the blood less acid, so the poison lets go of the heart.",
       "ref": "Tricyclic chapter, manage"
      },
      {
       "t": "8.4% sodium bicarbonate, 5 mL",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is a tenth of the lowest dose."
      },
      {
       "t": "Amiodarone IV",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can widen the QRS and worsen the poisoning."
      },
      {
       "t": "Physostigmine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It can stop the heart in this poisoning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Coma",
     "q": "A doctor suggests flumazenil 'to wake her up'. What do you say?",
     "sec": "pearls",
     "teach": "Never flumazenil here: it can bring on fits. Protect the airway, breathe for her slightly fast, and do not let the blood turn acid.",
     "options": [
      {
       "t": "Never: it can cause fits. Protect her airway instead",
       "ok": true,
       "why": "A fit makes the blood more acid and the heart worse.",
       "ref": "Tricyclic chapter, pearls"
      },
      {
       "t": "Yes, in small steps",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Even small steps can bring on a fit."
      },
      {
       "t": "Yes, if she took no diazepam",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Then it could not help at all, only harm."
      },
      {
       "t": "Give coffee by tube",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does nothing useful, and can enter her lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If she fits",
     "multi": true,
     "q": "She has a fit, and the pressure falls to 74/40. What is right? Select all.",
     "sec": "manage",
     "teach": "Benzodiazepine for the fit (never phenytoin), more bicarbonate, fluid, noradrenaline. Last resort: lipid emulsion, ECMO.",
     "options": [
      {
       "t": "Diazepam or lorazepam IV",
       "ok": true,
       "why": "It stops the fit without harming the heart.",
       "ref": "Tricyclic chapter, manage"
      },
      {
       "t": "Another dose of bicarbonate",
       "ok": true,
       "why": "The fit has made her blood more acid.",
       "ref": "Tricyclic chapter, manage"
      },
      {
       "t": "Fluid, and then noradrenaline",
       "ok": true,
       "why": "The vessels are wide open, and need tightening.",
       "ref": "Tricyclic chapter, manage"
      },
      {
       "t": "Phenytoin",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It blocks the same sodium channels."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her pressure is 74/40, and she needs fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man took 'a few' of the same tablets. He is well at one hour, and his ECG is normal. When can he leave the monitor?",
     "sec": "scenarios",
     "teach": "Watch for at least 6 hours with repeated ECGs. Well, with normal ECGs at 6 hours: medically fit. Then a mental health assessment.",
     "options": [
      {
       "t": "After at least 6 hours, with repeated normal ECGs, and then a mental health assessment",
       "ok": true,
       "why": "Most deaths come in the first 6 hours, often after a calm start.",
       "ref": "Tricyclic chapter, glance and scenarios"
      },
      {
       "t": "Now, as the first ECG is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One early ECG does not prove safety."
      },
      {
       "t": "After 30 minutes",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is still being absorbed."
      },
      {
       "t": "After 7 days in intensive care",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It is not needed if he stays well."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Overdose + QRS above 100 ms = sodium bicarbonate now.</b></li><li>1–2 mmol/kg: 8.4% is 1 mmol in each mL.</li><li>Never flumazenil, phenytoin or amiodarone.</li><li>Watch for 6 hours with repeated ECGs, even if well.</li></ul>"
  });

  add({
   "id": "cold-slow-grandmother-78f",
   "chapter": "myxoedema-coma",
   "chapterTitle": "Myxoedema coma",
   "title": "The coldest patient in the ward",
   "teaser": "A 78-year-old woman from a high village was found drowsy by her stove. The thermometer reads 32.8 °C. She has become slower for a year.",
   "specialty": "Endocrinology / Critical care",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Steroid Before Thyroxine",
   "diagnosis": "Myxoedema coma",
   "patient": "Woman, 78 years, 56 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "32.8 °C",
    "Pulse": "44",
    "BP": "90/60",
    "RR": "9"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She is breathing too little, and carbon dioxide is rising."
   },
   "objectives": [
    {
     "t": "See more than the cold",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give two hormones in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Warm and support gently",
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
   "intro": "<p>In January she was found <b>cold, drowsy and puffy</b>, with a very slow pulse.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "The past year, neck surgery, tablets, cough, bowels, voice, sedatives, heart",
       "a": "<b>Slower, hoarse and constipated for a year; neck surgery 15 years ago; stopped 'small white tablets' last winter; cough for five days; took a sleeping tablet yesterday; no known heart disease.</b>",
       "k": "key",
       "min": 1,
       "why": "Three triggers at once: stopped thyroxine, infection and a sedative.",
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
       "t": "Neck, face, tongue, skin, reflexes, lungs, legs, mind",
       "a": "<b>Scar on the neck; puffy face; big tongue; dry cold skin; reflexes very slow to relax; crackles at the left base; swelling that does not pit; wakes to voice for seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "The neck scar tells the story. Ordinary cold does not make a big tongue.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, free T4, and cortisol before the steroid",
       "tier": 2,
       "tat": 60,
       "a": "<b>TSH 88; free T4 not measurable; cortisol pending.</b>",
       "k": "key",
       "why": "Take the blood, then treat without waiting.",
       "sec": "invest"
      },
      {
       "t": "Sodium, glucose, blood gas",
       "tier": 1,
       "tat": 15,
       "a": "<b>Sodium 118; glucose 58 mg/dL; pH 7.26 with high carbon dioxide.</b>",
       "k": "key",
       "why": "Low sodium, low sugar and shallow breathing can each deepen the coma.",
       "sec": "invest"
      },
      {
       "t": "ECG and chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Slow, small waves; left lower pneumonia; large heart shadow.</b>",
       "k": "key",
       "why": "Small waves with a large shadow suggest fluid around the heart.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than cold",
     "q": "The team says 'hypothermia from winter'. What does not fit?",
     "sec": "presentation",
     "teach": "Cold + slow + drowsy + neck scar + puffy skin + slow reflexes + low sodium = myxoedema coma. A trigger is almost always present.",
     "options": [
      {
       "t": "The scar, the big tongue, the slow reflexes and a year of slowing: this is thyroid failure",
       "ok": true,
       "why": "Winter was only the last push.",
       "ref": "Myxoedema chapter, presentation"
      },
      {
       "t": "Nothing: warm her, and she will recover",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without hormone she would die."
      },
      {
       "t": "A stroke",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would not cool her to 32.8 °C or make her puffy."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Old age does not cause coma."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "Which hormone do you give first?",
     "sec": "manage",
     "teach": "Hydrocortisone 100 mg IV every 8 hours first. Then thyroxine. If the adrenals are also weak, thyroxine alone can cause a fatal crisis.",
     "options": [
      {
       "t": "Hydrocortisone 100 mg IV, before the thyroid hormone",
       "ok": true,
       "why": "It covers a hidden adrenal failure until the cortisol result comes.",
       "ref": "Myxoedema chapter, glance and manage"
      },
      {
       "t": "Thyroxine first, steroid only if the cortisol is low",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The result comes too late to protect her."
      },
      {
       "t": "Neither until all results are back",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She may not live that long."
      },
      {
       "t": "Insulin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Her sugar is already 58, and it would fall further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thyroxine",
     "q": "The heart of a 78-year-old is fragile. Which first dose of thyroxine?",
     "sec": "manage",
     "teach": "200–400 micrograms IV once, then 50–100 micrograms daily. Use the lower end in older people. No IV form: give it by stomach tube.",
     "options": [
      {
       "t": "200 micrograms IV once, then 50 micrograms daily, or by stomach tube if there is no IV form",
       "ok": true,
       "why": "The low end protects the heart, and still saves her.",
       "ref": "Myxoedema chapter, glance and manage"
      },
      {
       "t": "200 milligrams IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That is a thousand times too much: check the unit."
      },
      {
       "t": "25 micrograms by mouth, raised each month",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "That is for a stable outpatient. She is dying."
      },
      {
       "t": "2,000 micrograms IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the dose can bring a heart attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else helps her survive? Select all.",
     "sec": "manage",
     "teach": "Ventilation if carbon dioxide rises, passive warming with blankets, slow correction of sodium, glucose, antibiotics, no sedatives.",
     "options": [
      {
       "t": "Blankets and a warm room, not hot packs",
       "ok": true,
       "why": "Fast warming opens the skin vessels, and the pressure collapses.",
       "ref": "Myxoedema chapter, manage and pearls"
      },
      {
       "t": "Support her breathing early",
       "ok": true,
       "why": "At 9 breaths a minute, carbon dioxide is putting her to sleep.",
       "ref": "Myxoedema chapter, manage"
      },
      {
       "t": "Antibiotics and glucose",
       "ok": true,
       "why": "Pneumonia is a trigger, and 58 mg/dL is too low.",
       "ref": "Myxoedema chapter, manage"
      },
      {
       "t": "Another sleeping tablet, so that she rests",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could stop her breathing."
      },
      {
       "t": "Raise the sodium to normal within six hours",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Fast correction can destroy brain tissue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "She goes home three weeks later. What prevents the next crisis?",
     "sec": "scenarios",
     "teach": "Thyroxine every day for life. The family knows: never stop it. Check TSH after 6–8 weeks (STANDARD), and warn about winter, infection and sedatives.",
     "options": [
      {
       "t": "Daily thyroxine for life, a family that understands, and planned blood tests",
       "ok": true,
       "why": "She fell ill because the tablets were stopped.",
       "ref": "Myxoedema chapter; follow-up time STANDARD"
      },
      {
       "t": "Thyroxine only in winter",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The body needs it every day."
      },
      {
       "t": "Stop when she feels well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That is what brought her here."
      },
      {
       "t": "Iodised salt instead",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her thyroid was removed, and salt cannot replace it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cold + slow + drowsy: look for a neck scar, and think of the thyroid.</b></li><li>Hydrocortisone first, and then thyroxine.</li><li>Micrograms, not milligrams.</li><li>Blankets, breathing support, antibiotics, and no sedatives.</li></ul>"
  });

  add({
   "id": "first-good-meal-33m",
   "chapter": "refeeding-syndrome",
   "chapterTitle": "Refeeding syndrome",
   "title": "Worse after the first good meals",
   "teaser": "A 33-year-old man, starved by a long illness, was fed generously by a kind family. On the third day he cannot stand, his ankles swell and his breathing is weak.",
   "specialty": "Nutrition / Medicine",
   "hue": 85,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Feed Slowly",
   "diagnosis": "Refeeding syndrome",
   "patient": "Man, 33 years, 40 kg",
   "setting": "Regional hospital medical ward",
   "vitals": {
    "Pulse": "124",
    "BP": "96/60",
    "RR": "30",
    "SpO2": "92%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart and breathing muscles are running out of phosphate."
   },
   "objectives": [
    {
     "t": "Know who is at risk",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Correct what the food has used up",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Feed at a safe pace",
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
   "intro": "<p>He is <b>skin and bone</b>. After <b>three days of rich food</b>, he is weaker than before.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight before, time without food, illness, alcohol, what he has eaten, tingling, vision, urine",
       "a": "<b>Was 56 kg six months ago; almost no food for two weeks; TB treatment begun last week; no alcohol; three days of rice, butter, sweets and juice; tingling hands.</b>",
       "k": "key",
       "min": 1,
       "why": "He lost 16 of 56 kg: 29%. More than 15% is high risk by itself.",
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
       "t": "Height, muscles, ankles, eyes, power, heart, lungs, mind",
       "a": "<b>1.70 m; ribs and hips stand out; ankles swollen; eye movements normal; weak neck and thighs; fine crackles; orientated.</b>",
       "k": "key",
       "min": 1,
       "why": "BMI = 40 ÷ (1.70 × 1.70) = 13.8. Below 16 is high risk.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Phosphate, potassium, magnesium",
       "tier": 1,
       "tat": 30,
       "a": "<b>Phosphate 0.38 mmol/L; potassium 2.7 mmol/L; magnesium 0.48 mmol/L.</b>",
       "k": "key",
       "why": "Insulin from the food drives all three into the cells.",
       "sec": "invest"
      },
      {
       "t": "Glucose and ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 128 mg/dL; fast rhythm with extra beats and a long QT.</b>",
       "k": "key",
       "why": "Low salts make the heart unstable.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What happened",
     "q": "Why is he worse after food?",
     "sec": "presentation",
     "teach": "In starvation the body lives on fat. Sudden sugar brings insulin, and insulin pushes phosphate, potassium and magnesium into cells. The blood levels crash, usually within 72 hours.",
     "options": [
      {
       "t": "Food brought insulin, and insulin emptied his blood of phosphate, potassium and magnesium",
       "ok": true,
       "why": "It explains the weakness, the swelling and the extra heartbeats.",
       "ref": "Refeeding chapter, glance and presentation"
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He has no vomiting or diarrhoea."
      },
      {
       "t": "The TB is resistant",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Resistance does not act in three days."
      },
      {
       "t": "He needs even more food",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That would drive the levels lower still."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do in the next hour? Select all.",
     "sec": "manage",
     "teach": "Thiamine, IV phosphate + potassium + magnesium, heart monitor, slower feeding, careful fluid. Do not stop food for days.",
     "options": [
      {
       "t": "Phosphate IV, with potassium and magnesium",
       "ok": true,
       "why": "0.38 mmol/L can stop his breathing muscles and heart.",
       "ref": "Refeeding chapter, scenarios and manage"
      },
      {
       "t": "Thiamine at once",
       "ok": true,
       "why": "Sugar uses up the last of it, and the brain suffers.",
       "ref": "Refeeding chapter, manage"
      },
      {
       "t": "A heart monitor, and a slower feed",
       "ok": true,
       "why": "Fatal rhythms are the main killer.",
       "ref": "Refeeding chapter, scenarios"
      },
      {
       "t": "Fast glucose drip",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "More sugar means more insulin."
      },
      {
       "t": "Two litres of saline quickly",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His heart is weak, and he is already swollen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much food",
     "q": "How many calories should he have had on the first day, at 40 kg?",
     "sec": "glance",
     "teach": "High risk: up to 10 kcal/kg/day. Extreme risk (BMI near 14, two weeks without food): 5 kcal/kg × 40 kg = 200 kcal. Full needs over 4–7 days.",
     "options": [
      {
       "t": "About 200 kcal, raised step by step over 4–7 days",
       "ok": true,
       "why": "5 × 40 = 200. He is at extreme risk.",
       "ref": "Refeeding chapter, manage and scenarios"
      },
      {
       "t": "About 2,000 kcal at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the safe start. This is what harmed him."
      },
      {
       "t": "No food for a week",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would starve further and grow weaker."
      },
      {
       "t": "Only sweets and juice",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Pure sugar is the most dangerous choice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Check",
     "q": "How often do you check phosphate, potassium and magnesium in the first days?",
     "sec": "manage",
     "teach": "Before feeding, then daily for the first 3–5 days, and as needed after that. More often while the values are this low (STANDARD).",
     "options": [
      {
       "t": "Every day for the first 3–5 days, and more often while they are this low",
       "ok": true,
       "why": "The fall is silent until it is dangerous.",
       "ref": "Refeeding chapter, manage and pearls"
      },
      {
       "t": "Once, after a week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The danger is in the first 72 hours."
      },
      {
       "t": "Only if he faints",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Fainting may be his last sign."
      },
      {
       "t": "Never, if he enjoys his food",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Appetite does not protect him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A thin woman who drinks heavily is given glucose IV. Hours later she is confused, staggers, and her eyes flicker. What is it?",
     "sec": "scenarios",
     "teach": "Wernicke: confusion, unsteady walk, eye signs. High-dose IV thiamine at once. It should always come before the glucose.",
     "options": [
      {
       "t": "Lack of thiamine in the brain: high-dose thiamine IV now",
       "ok": true,
       "why": "Hours decide whether her memory returns.",
       "ref": "Refeeding chapter, scenarios"
      },
      {
       "t": "Drunkenness: let her sleep it off",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could leave her without memory for life."
      },
      {
       "t": "A stroke: wait for the scan",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Thiamine is harmless, and cannot wait."
      },
      {
       "t": "More glucose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would use up what thiamine is left."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Very thin, or long without food: thiamine first, then food slowly.</b></li><li>Start with 5–10 kcal/kg a day, and build up over 4–7 days.</li><li>Phosphate, potassium and magnesium every day.</li><li>Worse on day 2–3 of feeding = check phosphate.</li></ul>"
  });

  add({
   "id": "belly-like-a-drum-72m",
   "chapter": "sigmoid-volvulus",
   "chapterTitle": "Sigmoid volvulus",
   "title": "He cannot button his gho",
   "teaser": "A 72-year-old man from a high valley has not passed stool or wind for three days. His belly is so large that he cannot button his gho.",
   "specialty": "Surgery",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Untwist, Then Operate",
   "diagnosis": "Sigmoid volvulus",
   "patient": "Man, 72 years, 58 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Pulse": "102",
    "BP": "122/76",
    "Temp": "37.1 °C",
    "RR": "24"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The twisted bowel is losing its blood supply."
   },
   "objectives": [
    {
     "t": "Recognise the twist",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Untwist without tearing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the return",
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
   "intro": "<p><b>No stool or wind for three days</b>, and a belly as <b>tight and hollow as a drum</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Bowels, earlier attacks, vomiting, weight, blood, diet, medicines, last meal",
       "a": "<b>Constipated for years; a similar attack last year 'burst away'; vomited once today; no weight loss or blood; diet of much roughage; no opioids.</b>",
       "k": "key",
       "min": 1,
       "why": "An earlier attack that ended with a flood of wind and stool suggests that it untwisted by itself.",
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
       "t": "Belly, one side higher, bowel sounds, tenderness, rectum, hernia openings",
       "a": "<b>Huge, hollow and lopsided; mild tenderness; not rigid; rectum empty; no hernia.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft belly without rigidity means that the bowel is probably still alive.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the belly",
       "tier": 1,
       "tat": 15,
       "a": "<b>One giant loop rising from the pelvis to the right ribs, like a coffee bean.</b>",
       "k": "key",
       "why": "The coffee bean is the classic picture.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly",
       "tier": 2,
       "tat": 35,
       "a": "<b>Whirl of the bowel and its vessels; wall enhances well; no free gas.</b>",
       "k": "key",
       "why": "It confirms the twist, and shows that the wall still has blood.",
       "sec": "invest"
      },
      {
       "t": "Lactate, blood count, potassium",
       "tier": 1,
       "tat": 25,
       "a": "<b>Lactate 1.6; white cells 9,400; potassium 3.4.</b>",
       "k": "key",
       "why": "A normal lactate is reassuring, but does not guarantee living bowel.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Giant loop from the pelvis, empty rectum, three days without wind. What is it?",
     "sec": "presentation",
     "teach": "Volvulus: the loop of the sigmoid twists on its stalk. Others: cancer (weight loss, blood), Ogilvie (sick patient, no block), caecal twist (needs surgery).",
     "options": [
      {
       "t": "A twisted sigmoid colon",
       "ok": true,
       "why": "The coffee bean and the whirl on CT prove it.",
       "ref": "Volvulus chapter, glance"
      },
      {
       "t": "Simple constipation: stronger laxatives",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Laxatives push against a closed loop, and can burst it."
      },
      {
       "t": "Fluid in the belly from the liver",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Fluid sounds dull. His belly sounds like a drum."
      },
      {
       "t": "Irritable bowel",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It never stops wind for three days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First treatment",
     "q": "There is no rigidity and no fever. What is the first treatment?",
     "sec": "glance",
     "teach": "No peritonitis or dead bowel: untwist it with an endoscope, and leave a tube in the rectum. No endoscope: rigid sigmoidoscope with a tube.",
     "options": [
      {
       "t": "Untwist it with an endoscope or rigid scope, and leave a flatus tube",
       "ok": true,
       "why": "A rush of gas gives instant relief, and avoids an emergency operation.",
       "ref": "Volvulus chapter, glance and manage"
      },
      {
       "t": "An enema at home",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It cannot open the twist, and wastes hours."
      },
      {
       "t": "Immediate removal of the bowel for everyone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "If it is alive, untwisting first is much safer."
      },
      {
       "t": "A needle through the skin into the loop",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Stool would leak into the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dark lining",
     "q": "In another man, the scope shows dark, dusky lining and foul fluid. What now?",
     "sec": "scenarios",
     "teach": "Dusky or black lining = dead bowel. Stop, do not blow more air, and go straight to laparotomy.",
     "options": [
      {
       "t": "Stop the scope, and take him to theatre at once",
       "ok": true,
       "why": "Dead bowel tears with a touch.",
       "ref": "Volvulus chapter, scenarios"
      },
      {
       "t": "Push on and untwist it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could burst, and release poison into the blood."
      },
      {
       "t": "Look again tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He will be in septic shock by then."
      },
      {
       "t": "Antibiotics alone",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "They cannot bring dead bowel back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After relief",
     "q": "He feels wonderful and wants to go home the same evening. What do you advise?",
     "sec": "glance",
     "teach": "It returns in many, often soon. The 2023 guideline advises planned removal of the loop in the same admission, if he is fit.",
     "options": [
      {
       "t": "Stay for a planned operation in this admission",
       "ok": true,
       "why": "The twist often returns, and the next one may kill.",
       "ref": "Volvulus chapter, glance and pearls"
      },
      {
       "t": "Home for good",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The long loop is still there."
      },
      {
       "t": "A softer diet will prevent it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Diet does not shorten the loop."
      },
      {
       "t": "Keep the tube for ever",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The tube is only for some days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alikes",
     "multi": true,
     "q": "Which statements about look-alikes are right? Select all.",
     "sec": "scenarios",
     "teach": "Caecal twist: surgery, not the scope. Cancer: look for it once the bowel is relieved. Rigid belly: surgery, never the scope.",
     "options": [
      {
       "t": "A twist of the caecum needs surgery, not a scope",
       "ok": true,
       "why": "The scope rarely reaches or holds it.",
       "ref": "Volvulus chapter, scenarios"
      },
      {
       "t": "A rigid belly forbids the scope",
       "ok": true,
       "why": "The bowel is dead or already open.",
       "ref": "Volvulus chapter, pearls"
      },
      {
       "t": "Cancer can also block the bowel, so look for it",
       "ok": true,
       "why": "A narrowed bowel can hide behind the swelling.",
       "ref": "Volvulus chapter, differential"
      },
      {
       "t": "Pregnant women cannot have it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is rare, but dangerous for mother and baby."
      },
      {
       "t": "A normal lactate proves that the bowel is alive",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It can be normal early in dead bowel. STANDARD."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old, constipated, huge hollow belly: X-ray for the coffee bean.</b></li><li>Soft belly: untwist with a scope, and leave a tube.</li><li>Rigid belly or dark lining: straight to theatre.</li><li>Relief is not cure: plan surgery in the same admission.</li></ul>"
  });
})();
