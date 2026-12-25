/* Clinical Quest cases, set 459 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: heart, potassium and lungs.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "endocarditis-39m-tb-tablets-pr-long-root-abscess",
   "chapter": "endocarditis-adult",
   "chapterTitle": "Infective Endocarditis",
   "title": "Six weeks of fever, and TB tablets",
   "teaser": "A 39-year-old driver from Punakha has had fever and sweats for six weeks. Two courses of antibiotics helped for some days. TB treatment was started without a sputum result. Today he is breathless, and his pulse has dropped to 44.",
   "specialty": "Cardiology / Infectious disease",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three Bottles First",
   "diagnosis": "Infective endocarditis of the aortic valve with a root abscess",
   "patient": "Man, 39 (60 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "38.7 °C",
    "Pulse": "44",
    "BP": "108/38",
    "SpO2": "91%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The infection is eating through the root of his heart valve."
   },
   "objectives": [
    {
     "t": "Suspect the valve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Culture, then treat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Send for surgery in time",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Six weeks of fever</b>, relief with each antibiotic, and now a <b>slow pulse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever pattern, weight, teeth, injections, known murmur, sore throats, animals, antibiotics, weakness, urine colour, fainting",
       "a": "<b>Lost 7 kg; tooth pulled 9 weeks ago; told of a murmur in the army; two courses of amoxicillin; no drug injection; dark urine once; nearly fainted today.</b>",
       "k": "key",
       "min": 1,
       "why": "Tooth, murmur and fever that returns after each antibiotic are the story of an infected valve.",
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
       "t": "Hands, eyes, murmur, pulse, lungs, spleen, legs, power, teeth, spine",
       "a": "<b>Splinter marks under two nails; red spot in the eyelid; soft falling murmur at the left edge of the breastbone; bounding pulse; crackles; spleen just felt; power normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A low second pressure with a falling murmur means a leaking aortic valve; normal power argues against a brain embolus today.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Complete heart block, rate 44; last month PR was normal.</b>",
       "k": "key",
       "why": "A new block in endocarditis means an abscess in the valve root.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures",
       "tier": 1,
       "tat": 15,
       "a": "<b>Three sets from separate veins: enterococcus in all, after 20 hours.</b>",
       "k": "key",
       "why": "Three sets catch almost all, and the name decides the drugs.",
       "sec": "invest"
      },
      {
       "t": "Echo",
       "tier": 1,
       "tat": 30,
       "a": "<b>14 mm growth on the aortic valve, severe leak, a pocket beside the root.</b>",
       "k": "key",
       "why": "It shows damage and the need for surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is the diagnosis?",
     "sec": "presentation",
     "teach": "Fever + murmur = endocarditis until cultures say otherwise. Partial response to short antibiotics is typical.",
     "options": [
      {
       "t": "Infective endocarditis of the aortic valve",
       "ok": true,
       "why": "Growth on the valve, positive cultures and a new leak.",
       "ref": "Endocarditis chapter, presentation and tests"
      },
      {
       "t": "Tuberculosis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It was never proved, and does not cause this murmur."
      },
      {
       "t": "Acute rheumatic fever",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It does not grow germs in the blood."
      },
      {
       "t": "Typhoid with a slow pulse",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This slow pulse is a heart block on ECG."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before",
     "q": "The nurse is ready with an antibiotic. What must come first?",
     "sec": "invest",
     "teach": "Three sets from separate veins, 8–10 mL per bottle, before antibiotic; in acute illness within 1–2 h then start. Stable: may wait for organism.",
     "options": [
      {
       "t": "Three sets of blood cultures from separate veins, then the first dose within the hour",
       "ok": true,
       "why": "He is seriously ill, so cultures are quick, and treatment follows.",
       "ref": "Endocarditis chapter, tests and first steps"
      },
      {
       "t": "Antibiotic first, cultures tomorrow",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It hides the germ for weeks."
      },
      {
       "t": "One small bottle is enough",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "One bottle can miss it, or give a false germ."
      },
      {
       "t": "Wait 5 days without treatment",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He has heart block and failure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "The culture grows enterococcus, sensitive to ampicillin. What is the regimen?",
     "sec": "manage",
     "teach": "Ampicillin 2 g IV 4-hourly + ceftriaxone 2 g IV 12-hourly × 6 weeks (kidney-safe). Empirical before: vancomycin + ceftriaxone.",
     "options": [
      {
       "t": "Ampicillin 2 g IV every 4 hours with ceftriaxone 2 g every 12 hours, for 6 weeks",
       "ok": true,
       "why": "Two drugs together are needed to kill this germ.",
       "ref": "Endocarditis chapter, organism regimens"
      },
      {
       "t": "Ceftriaxone alone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Enterococcus is resistant to it alone."
      },
      {
       "t": "Oral amoxicillin for 2 weeks",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It has already failed twice."
      },
      {
       "t": "Continue TB tablets",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They do not treat this germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surgery",
     "multi": true,
     "q": "What makes surgery urgent here? Select all.",
     "sec": "complications",
     "teach": "Heart failure from acute severe regurgitation; root abscess/heart block; persistent infection; large mobile vegetation > 10 mm with embolism. Temporary pacing. No balloon pump in AR (STANDARD).",
     "options": [
      {
       "t": "Heart failure from a severe leak",
       "ok": true,
       "why": "Drugs cannot repair a torn valve.",
       "ref": "Endocarditis chapter, complications"
      },
      {
       "t": "An abscess with new heart block",
       "ok": true,
       "why": "Antibiotics do not enter an abscess well.",
       "ref": "Endocarditis chapter, complications"
      },
      {
       "t": "Finish 6 weeks of antibiotics first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He would die before then."
      },
      {
       "t": "Beta-blocker to protect his heart",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "With heart block and a leak it could kill him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before he goes",
     "q": "His pulse falls to 28, and he is grey. What do you do while the surgeon is called?",
     "sec": "complications",
     "teach": "Complete heart block: atropine 0.6–1 mg may fail; pace through skin, then wire; adrenaline/dopamine drip as bridge. (STANDARD)",
     "options": [
      {
       "t": "Pace through the skin now, with an adrenaline drip as a bridge, then a pacing wire",
       "ok": true,
       "why": "The block is below the level where atropine works.",
       "ref": "STANDARD (not in chapter): complete heart block"
      },
      {
       "t": "Wait for the surgeon",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He will arrest within minutes."
      },
      {
       "t": "Amlodipine",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It lowers the pressure he needs."
      },
      {
       "t": "Metoprolol IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This drug would stop his heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever for weeks + murmur = three blood cultures before any antibiotic.</b></li><li>Relief that fades after each course is a clue.</li><li>ECG every day: a longer PR means an abscess.</li><li>Failure, abscess or big moving growth: surgeon today.</li></ul>"
  });

  add({
   "id": "unstable-angina-58m-sildenafil-nitrate-verapamil",
   "chapter": "angina-adult",
   "chapterTitle": "Stable Angina & Chronic Coronary Disease — Adults",
   "title": "The blue tablet he did not mention",
   "teaser": "A 58-year-old hotel owner in Paro has had chest tightness on hills for a year. This week it comes at rest. A colleague is about to put a nitrate under his tongue. His wife whispers that he 'takes something from the shop for the night'.",
   "specialty": "Cardiology",
   "hue": 220,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask Before the Nitrate",
   "diagnosis": "Unstable angina, with recent sildenafil use",
   "patient": "Man, 58 (76 kg)",
   "setting": "Emergency department",
   "vitals": {
    "BP": "118/74",
    "Pulse": "92",
    "SpO2": "96%",
    "Pain": "for 25 minutes"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A nitrate on top of that tablet can drop his pressure to nothing."
   },
   "objectives": [
    {
     "t": "Ask the private question",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat as a heart attack warning",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Build safe long-term care",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Chest tightness now comes <b>at rest</b>, and he <b>took something last night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: pain pattern, sildenafil or similar and when, asthma, bleeding, ulcers, allergy, smoking, tests before",
       "a": "<b>'Sildenafil 100 mg, twelve hours ago'; pain at rest three times this week; smokes 20; no asthma or bleeding; no test ever done.</b>",
       "k": "key",
       "min": 1,
       "why": "He answers only when alone; pain that is new at rest is no longer stable angina.",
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
       "t": "Both arms, murmur, lungs, pallor, legs, pulse",
       "a": "<b>Equal pressures; no murmur; lungs clear; not pale; leg pulses weak.</b>",
       "k": "key",
       "min": 1,
       "why": "Equal arms argue against a torn aorta; no murmur excludes severe aortic stenosis, where nitrates are also dangerous.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG, repeated every 15–30 minutes in pain",
       "tier": 1,
       "tat": 3,
       "a": "<b>ST down 2 mm in V4–V6 with pain; normal without it.</b>",
       "k": "key",
       "why": "Changes that come and go with pain prove poor blood flow.",
       "sec": "invest"
      },
      {
       "t": "Troponin now and at 1–3 hours; Hb, creatinine, glucose",
       "tier": 1,
       "tat": 20,
       "a": "<b>Troponin normal twice; Hb 14; creatinine 0.9; HbA1c 7.9%.</b>",
       "k": "key",
       "why": "Normal twice means unstable angina and not a heart attack; anaemia is excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nitrate",
     "q": "The nitrate tablet is ready. What do you do?",
     "sec": "drugs",
     "teach": "Never nitrate within 24 h of sildenafil/vardenafil, 48 h of tadalafil. (Intervals STANDARD)",
     "options": [
      {
       "t": "Stop it: no nitrate for 24 hours after sildenafil; use small doses of morphine for pain",
       "ok": true,
       "why": "The two together can cause a fatal fall in pressure.",
       "ref": "Angina chapter, relief of attacks; interval STANDARD"
      },
      {
       "t": "Give it, as his pressure is good",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It may fall to 50 within minutes."
      },
      {
       "t": "Give half",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Half a dose can also collapse him."
      },
      {
       "t": "Give two for quick relief",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Two tablets double the danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name",
     "q": "Is this stable angina?",
     "sec": "ddx",
     "teach": "Pain at rest, new or crescendo = ACS even with normal troponin: unstable angina.",
     "options": [
      {
       "t": "No: pain at rest with ECG changes is unstable angina, and needs admission",
       "ok": true,
       "why": "He may have a heart attack within days.",
       "ref": "Angina chapter, differential"
      },
      {
       "t": "Yes, as troponin is normal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Troponin is normal in unstable angina."
      },
      {
       "t": "Acid",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Acid does not move the ST segment."
      },
      {
       "t": "Anxiety about his secret",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The ECG shows a problem of the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you give today? Select all.",
     "sec": "manage",
     "teach": "Aspirin 300 mg, clopidogrel 300 mg, enoxaparin 1 mg/kg = 76 → 80 mg 12-hourly, bisoprolol 2.5 mg, atorvastatin 80 mg; angiography within 24–72 h. (ACS doses: ACS chapter/STANDARD)",
     "options": [
      {
       "t": "Aspirin 300 mg, clopidogrel 300 mg, and enoxaparin 80 mg every 12 hours",
       "ok": true,
       "why": "1 mg/kg × 76 kg is 76 mg; clots are forming on his artery.",
       "ref": "ACS chapter; doses STANDARD"
      },
      {
       "t": "Bisoprolol 2.5 mg and atorvastatin 80 mg",
       "ok": true,
       "why": "They reduce the heart's work and calm the plaque.",
       "ref": "Angina chapter, drugs"
      },
      {
       "t": "Streptokinase",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It helps only ST elevation, and harms here."
      },
      {
       "t": "Home with ranolazine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could die at home tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Verapamil",
     "q": "A week later a junior wants to add verapamil to his bisoprolol. What do you say?",
     "sec": "manage",
     "teach": "Beta-blocker + verapamil/diltiazem: heart block, asystole. Use amlodipine 5 mg.",
     "options": [
      {
       "t": "No: together they can stop the heart; add amlodipine 5 mg",
       "ok": true,
       "why": "Amlodipine does not slow the heart.",
       "ref": "Angina chapter, preventing attacks"
      },
      {
       "t": "Yes, both slow the heart nicely",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They can cause complete heart block."
      },
      {
       "t": "Yes, but double bisoprolol",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It makes the danger greater."
      },
      {
       "t": "Stop bisoprolol at once and give nothing",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Sudden stopping can bring a heart attack."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "He had a stent. What does he need to know?",
     "sec": "manage",
     "teach": "Nitrate plan: sit, 1 dose, repeat at 5 min, call if still pain 5 min after second; no sildenafil with nitrate; aspirin lifelong + clopidogrel 12 months; stop smoking; DM; sex advice openly.",
     "options": [
      {
       "t": "Written plan for chest pain, never the blue tablet with a nitrate, no missed aspirin or clopidogrel, stop smoking, treat diabetes",
       "ok": true,
       "why": "Knowing it can save him when nobody is near.",
       "ref": "Angina chapter, manage; stent duration STANDARD"
      },
      {
       "t": "Stop clopidogrel when he feels well",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The stent can block, and half of these patients die."
      },
      {
       "t": "Say nothing about sex, to avoid shame",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Silence led to today's danger."
      },
      {
       "t": "Nitrate daily, and sildenafil at weekends",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is exactly the fatal mix."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before any nitrate, ask alone: 'Any tablets for sexual function?'</b> No nitrate for 24 h (48 h tadalafil).</li><li>New pain at rest = unstable angina, even with normal troponin.</li><li>Never beta-blocker + verapamil.</li><li>A written chest-pain plan for every patient.</li></ul>"
  });

  add({
   "id": "aortic-stenosis-71m-syncope-gtn-collapse-dental",
   "chapter": "valvular-heart-disease",
   "chapterTitle": "Valvular Heart Disease (incl. aortic stenosis)",
   "title": "He faints when he climbs",
   "teaser": "A 71-year-old man from Wangdue fainted on the steps of the dzong. He also gets chest tightness on hills. He was given a nitrate spray, and fainted again. The note says 'low blood pressure from the heat'.",
   "specialty": "Cardiology",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Tight Door",
   "diagnosis": "Severe symptomatic aortic stenosis",
   "patient": "Man, 71 (58 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "104/82",
    "Pulse": "78",
    "SpO2": "95%",
    "Glucose": "102 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Half of such patients die within about two years without a new valve."
   },
   "objectives": [
    {
     "t": "Hear the valve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Avoid harmful drugs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Send for a new valve",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Faints on effort</b>, chest tightness, and worse after a <b>nitrate</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before, during and after the faint, effort, palpitations, breath, bleeding, drugs, family, rheumatic fever, teeth",
       "a": "<b>Fainted on the 20th step without warning, awake in a minute; breathless for 6 months; nitrate made him faint; dark stools at times; no palpitations; bad teeth.</b>",
       "k": "key",
       "min": 1,
       "why": "A faint during effort is the heart until proved otherwise; dark stools can come from fragile vessels in this disease.",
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
       "t": "Pulse in the neck, murmur and where it goes, second sound, apex, stand and strain, lungs, pallor",
       "a": "<b>Slow weak pulse; harsh murmur at the right top edge into the neck; second sound almost gone; softer on straining; bases clear; a little pale.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow pulse and lost second sound mean severe; a murmur that grows on straining would suggest a thick heart muscle.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 3,
       "a": "<b>Thick left heart; no block; no pauses.</b>",
       "k": "key",
       "why": "It excludes block as the cause of the faint, for today.",
       "sec": "invest"
      },
      {
       "t": "Echo with Doppler",
       "tier": 1,
       "tat": 30,
       "a": "<b>Valve area 0.6 cm²; mean gradient 58 mmHg; pumping 55%.</b>",
       "k": "key",
       "why": "Severe is under 1.0 cm² or over 40 mmHg.",
       "sec": "invest"
      },
      {
       "t": "Hb, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 9.4, iron low; creatinine 1.2.</b>",
       "k": "key",
       "why": "Anaemia worsens every symptom, and can be corrected.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Why does he faint?",
     "sec": "presentation",
     "teach": "SAD: Syncope, Angina, Dyspnoea on effort: severe AS. Fixed output: vessels open with effort, pressure falls.",
     "options": [
      {
       "t": "Severe aortic stenosis: his heart cannot push more blood through the narrow valve on effort",
       "ok": true,
       "why": "All three classic symptoms are present.",
       "ref": "Valve chapter, presentation"
      },
      {
       "t": "Heat",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not make this murmur."
      },
      {
       "t": "Epilepsy",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He woke within a minute, clear, after effort."
      },
      {
       "t": "Low sugar",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "His glucose was normal at 102."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nitrate",
     "q": "Why did the nitrate make him faint?",
     "sec": "manage",
     "teach": "Nitrates lower filling and pressure; the narrow valve cannot compensate. Avoid nitrates, hypotension, overdiuresis; caution with vasodilators.",
     "options": [
      {
       "t": "It lowers filling and pressure, which a narrow valve cannot make up: mark it as forbidden for him",
       "ok": true,
       "why": "The next nurse with a spray could kill him.",
       "ref": "Valve chapter, manage"
      },
      {
       "t": "He needs a higher dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A higher dose could stop his heart."
      },
      {
       "t": "Allergy",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "This is a predictable effect."
      },
      {
       "t": "The spray was old",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The danger is the drug itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "What is the treatment?",
     "sec": "manage",
     "teach": "Severe + symptoms = valve replacement (surgical or TAVI) — soon. No drug delays it. Balloon = bridge only.",
     "options": [
      {
       "t": "Refer now for a new valve, by surgery or by catheter",
       "ok": true,
       "why": "It gives him back a near-normal life.",
       "ref": "Valve chapter, aortic stenosis"
      },
      {
       "t": "Tablets and review in a year",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "With symptoms he may be dead by then."
      },
      {
       "t": "He is too old",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Age 71 alone is not a reason to refuse."
      },
      {
       "t": "Balloon as the final treatment",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It narrows again within months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Waiting",
     "multi": true,
     "q": "He waits three weeks for surgery. What keeps him alive? Select all.",
     "sec": "manage",
     "teach": "No heavy effort; keep fluid; treat iron deficiency and look for bleeding; dentist now; careful furosemide only if congested; treat AF at once.",
     "options": [
      {
       "t": "No heavy effort; enough fluid; no nitrate; treat pressure only with great care",
       "ok": true,
       "why": "He depends on filling and pressure.",
       "ref": "Valve chapter, manage"
      },
      {
       "t": "Treat iron lack, look for bowel bleeding, dentist before surgery",
       "ok": true,
       "why": "Anaemia strains him, and bad teeth infect the new valve.",
       "ref": "Valve chapter, manage; anaemia care STANDARD"
      },
      {
       "t": "Exercise test to see how bad it is",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is dangerous with symptoms."
      },
      {
       "t": "Large doses of furosemide for prevention",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "An empty heart cannot push through this valve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Metal valve",
     "scene": "<p>Next: a woman of 45 with a <b>metal valve</b> asks to change warfarin for a new blood thinner 'without blood tests'.</p>",
     "q": "What do you say?",
     "sec": "drugs",
     "teach": "Mechanical valve: warfarin only, lifelong; DOACs fail (valve thrombosis, stroke).",
     "options": [
      {
       "t": "No: with a metal valve only warfarin is safe, with regular INR",
       "ok": true,
       "why": "The newer tablets let clots form on metal.",
       "ref": "Valve chapter, other valves"
      },
      {
       "t": "Yes, rivaroxaban 20 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It risks a stroke or a blocked valve."
      },
      {
       "t": "Aspirin only",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is far too weak for a metal valve."
      },
      {
       "t": "Stop all after 5 years",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Metal needs protection for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fainting, chest tightness or breathlessness on effort + murmur to the neck = severe aortic stenosis.</b></li><li>No nitrate. Avoid low pressure and an empty heart.</li><li>Symptoms mean a new valve soon.</li><li>Metal valve: warfarin only, for life.</li></ul>"
  });

  add({
   "id": "hyperkalaemia-58m-spironolactone-cotrimoxazole-sine-wave",
   "chapter": "potassium-adult",
   "chapterTitle": "Hypokalaemia & Hyperkalaemia",
   "title": "Too weak to stand, with a strange ECG",
   "teaser": "A 58-year-old man from Trongsa with heart failure takes enalapril and spironolactone. Last week he got co-trimoxazole for a cough. Now he cannot stand. The machine calls his ECG a 'heart attack'. Streptokinase is being drawn up.",
   "specialty": "Emergency / Nephrology",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Calcium, Then Think",
   "diagnosis": "Severe hyperkalaemia from drug combination",
   "patient": "Man, 58 (65 kg)",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "38",
    "BP": "88/50",
    "Potassium": "8.4",
    "Creatinine": "3.6 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart can stop at the next beat."
   },
   "objectives": [
    {
     "t": "Read the ECG as potassium",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect, shift and remove",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next time",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Weak legs</b>, slow pulse, and an ECG with <b>very wide waves</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Chest pain, tablets with doses and dates, salt substitute, urine, diarrhoea, kidney disease, leg weakness",
       "a": "<b>No chest pain; enalapril 20 mg, spironolactone 50 mg, co-trimoxazole for 6 days, 'low-salt salt', ibuprofen; little urine for 2 days.</b>",
       "k": "key",
       "min": 1,
       "why": "Five things raise potassium at once; no chest pain argues against a heart attack.",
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
       "t": "Power, reflexes, lungs, bladder, breathing, dialysis fistula, muscles",
       "a": "<b>Weak legs, weak reflexes; crackles at both bases; bladder empty; muscles soft.</b>",
       "k": "key",
       "min": 1,
       "why": "An empty bladder excludes a blockage below it; soft muscles argue against crush injury.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 2,
       "a": "<b>Rate 38, no P waves, QRS 0.20 s joining tall T waves: almost a sine wave.</b>",
       "k": "key",
       "why": "Treatment starts from this, without waiting for the laboratory.",
       "sec": "invest"
      },
      {
       "t": "Venous gas with potassium",
       "tier": 1,
       "tat": 3,
       "a": "<b>K 8.4; pH 7.14; bicarbonate 10; glucose 110.</b>",
       "k": "key",
       "why": "The gas gives potassium within minutes, and acid worsens it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "ECG",
     "q": "What is this ECG?",
     "sec": "presentation",
     "teach": "Hyperkalaemia: peaked T → flat P → wide QRS → sine wave → arrest. Can mimic STEMI.",
     "options": [
      {
       "t": "Very high potassium, close to arrest",
       "ok": true,
       "why": "No P waves, wide QRS and a slow rate, in a man on five potassium-raising things.",
       "ref": "Potassium chapter, presentation"
      },
      {
       "t": "Heart attack; streptokinase",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would not help, and he could bleed while he arrests."
      },
      {
       "t": "Digoxin poisoning",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Digoxin is not among his tablets."
      },
      {
       "t": "Machine fault",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He is weak, with a pulse of 38."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "What do you inject first?",
     "sec": "manage",
     "teach": "10% calcium gluconate 30 mL over 10 min (faster when arresting), repeat if ECG not better in 5–10 min. It protects 30–60 min, does not lower K.",
     "options": [
      {
       "t": "Calcium gluconate 10%, 30 mL IV, and repeat if the ECG is still wide",
       "ok": true,
       "why": "It protects the heart within minutes.",
       "ref": "Potassium chapter, hyperkalaemia"
      },
      {
       "t": "Insulin first",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It needs 20 minutes, which he may not have."
      },
      {
       "t": "Furosemide only",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He makes almost no urine now."
      },
      {
       "t": "Potassium chloride",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This drug would stop his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "multi": true,
     "q": "The QRS is narrow again. What next? Select all.",
     "sec": "manage",
     "teach": "Insulin 10 units (0.25 mL of 40 units/mL) + 25 g glucose (100 mL of 25% or 50 mL of 50%); glucose checks for 6 h, and 10% glucose 50 mL/h for 5 h if it was under 7 mmol/L before insulin; salbutamol 10–20 mg nebulised (lower 10 mg with heart disease); bicarbonate as acidotic; dialysis as oliguric.",
     "options": [
      {
       "t": "Soluble insulin 10 units IV with 25 g of glucose, and glucose checks for 6 hours",
       "ok": true,
       "why": "It drives potassium into cells; low sugar comes later.",
       "ref": "Potassium chapter, hyperkalaemia"
      },
      {
       "t": "Salbutamol 10 mg by nebuliser; bicarbonate, as pH is 7.14",
       "ok": true,
       "why": "Each adds to the shift into the cells.",
       "ref": "Potassium chapter, hyperkalaemia and drugs"
      },
      {
       "t": "Call for dialysis: K 8.4 with almost no urine",
       "ok": true,
       "why": "Shifted potassium returns within hours.",
       "ref": "Potassium chapter, hyperkalaemia"
      },
      {
       "t": "Insulin 100 units",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose, with fatal low sugar."
      },
      {
       "t": "Stop monitoring, as the ECG is normal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Calcium wears off in under an hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lab",
     "scene": "<p>Next: a well man has <b>K 7.1</b> on a sample that sat for 9 hours on the road from a BHU. His ECG is normal.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "Pseudohyperkalaemia: haemolysed/delayed, high platelets/WBC: repeat fresh now; treat if ECG abnormal.",
     "options": [
      {
       "t": "Repeat a fresh sample now with an ECG and monitor; treat only if true",
       "ok": true,
       "why": "Old samples leak potassium from cells.",
       "ref": "Potassium chapter, differential"
      },
      {
       "t": "Insulin at once",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It could give a healthy man a dangerous low sugar."
      },
      {
       "t": "Ignore it",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The result could still be true."
      },
      {
       "t": "Dialysis",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is not needed for a false result."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "How do you prevent another attack?",
     "sec": "complications",
     "teach": "Stop: co-trimoxazole, ibuprofen, KCl salt; hold ACEi/spironolactone, restart one at a time at low dose with K + creatinine at 1 and 4 weeks; sick-day rule. (STANDARD)",
     "options": [
      {
       "t": "No co-trimoxazole, ibuprofen or potassium salt; restart heart drugs one by one with blood tests at 1 and 4 weeks; pause them when ill",
       "ok": true,
       "why": "He needs his heart drugs, but safely.",
       "ref": "STANDARD (not in chapter): potassium safety with heart drugs"
      },
      {
       "t": "Stop all heart drugs for ever",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "His heart failure would worsen."
      },
      {
       "t": "Restart everything tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would bring him back in a week."
      },
      {
       "t": "Eat many bananas for strength",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Bananas add more potassium."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Weak + slow + wide QRS = potassium.</b> Calcium first, before the laboratory.</li><li>Shift: insulin + glucose, salbutamol. Remove: dialysis if no urine.</li><li>Check glucose for 6 hours.</li><li>ACE inhibitor + spironolactone + co-trimoxazole can kill.</li></ul>"
  });

  add({
   "id": "pneumothorax-23m-altitude-flight-tension-ventilated",
   "chapter": "pneumothorax-adult",
   "chapterTitle": "Pneumothorax — adults",
   "title": "A bubble that grew on the mountain road",
   "teaser": "A tall 23-year-old student in Thimphu has a small collapse of the lung on X-ray. He is told to go home to Trashigang by car over the high passes. At the pass he cannot breathe. In the nearest hospital his pressure is 66/40, and someone orders an X-ray.",
   "specialty": "Emergency / Respiratory",
   "hue": 175,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Time for a Picture",
   "diagnosis": "Tension pneumothorax",
   "patient": "Man, 23 (62 kg, 186 cm)",
   "setting": "Hospital near a high pass",
   "vitals": {
    "BP": "66/40",
    "Pulse": "150",
    "SpO2": "74%",
    "RR": "44"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each breath traps more air, and his heart cannot fill."
   },
   "objectives": [
    {
     "t": "Treat without a picture",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Finish with a drain",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Advise on height, flying and smoking",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>A <b>known small collapse</b>, then <b>high passes</b>, and now shock.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, side, first X-ray, injury, smoking, asthma, family, height travelled",
       "a": "<b>Right side, 2 cm rim yesterday; suddenly worse at 3,300 m; smokes tobacco and cannabis; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Trapped air grows as outside pressure falls with height; smoking multiplies the risk.",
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
       "t": "Chest movement, tap, sounds, windpipe, neck veins, skin",
       "a": "<b>Right side still and drum-like, no sound; windpipe pushed left; neck veins full.</b>",
       "k": "key",
       "min": 1,
       "why": "These with shock are tension pneumothorax; full neck veins argue against bleeding.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bedside ultrasound, only if already in the hand",
       "tier": 1,
       "tat": 1,
       "a": "<b>No sliding on the right.</b>",
       "k": "key",
       "why": "It takes seconds, and must never delay the needle.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "X-ray?",
     "q": "The X-ray team is on its way. What do you do?",
     "sec": "invest",
     "teach": "Tension = clinical diagnosis: no X-ray. High-flow O2, needle now.",
     "options": [
      {
       "t": "Put a needle in the right chest now",
       "ok": true,
       "why": "An X-ray of tension pneumothorax is a picture of a mistake.",
       "ref": "Pneumothorax chapter, tests and tension"
      },
      {
       "t": "Wait for the X-ray",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He may arrest while you wait."
      },
      {
       "t": "Salbutamol for asthma",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "One side is silent, and the windpipe is pushed."
      },
      {
       "t": "Two litres of saline first",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The block is air, not lack of fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where",
     "q": "Where does the needle go in this adult?",
     "sec": "manage",
     "teach": "4th–5th intercostal space just in front of the mid-axillary line (ATLS 10), or 2nd space mid-clavicular; long cannula (≥ 5 cm, STANDARD), just above the rib.",
     "options": [
      {
       "t": "4th–5th space just in front of the mid-axillary line, above the rib, with a long cannula",
       "ok": true,
       "why": "The chest wall is thinner there than at the front.",
       "ref": "Pneumothorax chapter, tension"
      },
      {
       "t": "Below the last rib",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would enter the liver."
      },
      {
       "t": "Left side",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The left lung is his only working lung."
      },
      {
       "t": "Middle of the breastbone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The heart lies just below it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next",
     "q": "Air hisses out, and pressure is 110/70. What now?",
     "sec": "manage",
     "teach": "Chest drain at once: needle kinks or blocks. Oxygen, X-ray after, admit, watch for re-expansion oedema.",
     "options": [
      {
       "t": "Chest drain now, then X-ray and admission",
       "ok": true,
       "why": "The needle can block within minutes.",
       "ref": "Pneumothorax chapter, tension"
      },
      {
       "t": "Remove the needle, and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would come back on the road."
      },
      {
       "t": "Continue by car to Trashigang",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "There are more passes ahead."
      },
      {
       "t": "Tape the needle and wait for morning",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It can kink while he sleeps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Advice",
     "multi": true,
     "q": "What do you tell him before he goes home? Select all.",
     "sec": "complications",
     "teach": "No high passes/flight until X-ray shows full recovery (≥ 1 week after resolution); no diving ever unless surgery both sides; stop smoking; return at once; surgery after second or as now considered. (Intervals STANDARD)",
     "options": [
      {
       "t": "No flight or high pass until an X-ray shows a full lung, and a week more",
       "ok": true,
       "why": "Trapped air expands with height.",
       "ref": "Pneumothorax chapter, flying after 7 days; high passes STANDARD"
      },
      {
       "t": "Stop tobacco and cannabis; no scuba diving",
       "ok": true,
       "why": "Both raise the risk of another collapse.",
       "ref": "Pneumothorax chapter, advice; diving STANDARD"
      },
      {
       "t": "Come at once for sudden pain or breathlessness",
       "ok": true,
       "why": "About one in five has another.",
       "ref": "Pneumothorax chapter, recurrence"
      },
      {
       "t": "Bed rest for 3 months",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "He can live normally once healed."
      },
      {
       "t": "Balloon blowing daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Hard blowing may reopen the leak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Small one",
     "scene": "<p>Next: a healthy <b>20-year-old</b> has a small first collapse. He walks and talks easily, with SpO₂ 97%, and lives 10 minutes from the hospital.</p>",
     "q": "What is the treatment?",
     "sec": "manage",
     "teach": "Conservative: 94% re-expand by 8 weeks; fewer recurrences than drain (8.8% vs 16.8%). Review 24–48 h, 1–2 weeks. Clear return advice.",
     "options": [
      {
       "t": "Watch at home with a check in a day or two, clear warnings, and X-ray until healed",
       "ok": true,
       "why": "Most heal alone, with fewer later collapses than after a drain.",
       "ref": "Pneumothorax chapter, options"
      },
      {
       "t": "Chest drain for all",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It adds pain and risk without benefit here."
      },
      {
       "t": "Needle as for tension",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "There is no tension in this patient."
      },
      {
       "t": "Ignore it",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He needs review until the lung is full."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Silent drum-like side + shock = needle now, no X-ray.</b></li><li>4th–5th space, in front of the mid-axillary line. Then a drain.</li><li>No high pass or flight with air in the chest.</li><li>Small, well and near help: watching is a treatment.</li></ul>"
  });
})();
