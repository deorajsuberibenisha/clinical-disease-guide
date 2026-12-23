/* Clinical Quest cases, set 434 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: child infections.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "tbchild-4y-grandmother-cough-xpert-negative",
   "chapter": "tb-child",
   "chapterTitle": "Tuberculosis — Children & Adolescents",
   "title": "The test is negative, so it isn't TB?",
   "teaser": "A 4-year-old girl (13 kg) from Pemagatshel has coughed for 5 weeks and has not gained weight in 3 months. Two courses of amoxicillin have failed. Her grandmother, who shares her bed, has coughed for two months. The child's Xpert Ultra on stool and gastric aspirate is negative, and so is her skin test.",
   "specialty": "Paediatrics",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Source Is at Home",
   "diagnosis": "Non-severe pulmonary tuberculosis, clinically diagnosed",
   "patient": "Girl, 4 (13 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "RR": "28",
    "SpO2": "97%",
    "Weight": "13 kg, flat for 3 months"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated TB in a small child can spread to the meninges within months."
   },
   "objectives": [
    {
     "t": "Diagnose without a positive test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose regimen and dose",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the household",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or a danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Cough for <b>5 weeks</b>, <b>flat weight</b> and a coughing grandmother; tests negative.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Contact, cough, fever, weight chart, headache, HIV, BCG, previous TB",
       "a": "<b>Shares a bed with a coughing grandmother; evening fevers; weight flat for 3 months; no headache or vomiting; BCG given.</b>",
       "k": "key",
       "min": 1,
       "why": "Close contact plus a flat growth curve is the strongest clue in childhood TB.",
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
       "t": "Nutrition, chest, nodes, neck stiffness, spine, abdomen",
       "a": "<b>Thin, no oedema; reduced air entry right mid-zone; small neck nodes; neck soft; spine and abdomen normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft neck and normal behaviour make meningitis unlikely, which decides the regimen.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Enlarged right hilar node with a small patch in one lobe; no cavity, no airway narrowing.</b>",
       "k": "key",
       "why": "X-ray supports the diagnosis and grades severity.",
       "sec": "invest"
      },
      {
       "t": "HIV test",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Every child with TB needs an HIV test, as it changes treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "Xpert and skin test are negative. What do you conclude?",
     "sec": "invest",
     "teach": "Childhood TB is paucibacillary. Up to 40% of culture-confirmed children have a negative skin test. Diagnosis rests on contact, symptoms, growth and X-ray.",
     "options": [
      {
       "t": "Clinically diagnosed TB: treat",
       "ok": true,
       "why": "Contact, failure to thrive, failed antibiotics and a hilar node are enough.",
       "ref": "TB in children chapter (BT-PED 2024)"
      },
      {
       "t": "TB is excluded; try a third antibiotic",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Negative tests do not exclude TB in a child."
      },
      {
       "t": "Asthma; start an inhaler",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "There is no wheeze, and asthma does not stop weight gain."
      },
      {
       "t": "Wait and repeat Xpert in 3 months",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Delay risks miliary TB and meningitis at this age."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "q": "How severe is it, and what regimen follows?",
     "sec": "glance",
     "teach": "Non-severe: nodes without obstruction, uncomplicated effusion, or non-cavitary disease in one lobe. Then 2HRZE/2HR (4 months), for ages 3 months to under 16 years.",
     "options": [
      {
       "t": "Non-severe: 2HRZE/2HR, 4 months in total",
       "ok": true,
       "why": "One lobe, no cavity and no airway obstruction meet the criteria.",
       "ref": "TB in children chapter"
      },
      {
       "t": "Severe: 2HRZE/10HR",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "That is the 12-month regimen for TB meningitis."
      },
      {
       "t": "Isoniazid alone for 6 months",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "That is preventive treatment, and it breeds resistance in active disease."
      },
      {
       "t": "2HRZE/4HR for every child",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "Six months is for severe disease; she qualifies for four."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dose",
     "q": "She weighs 13 kg. What does she take in the intensive phase?",
     "sec": "manage",
     "teach": "12–15 kg: 3 dispersible RHZ 75/50/150 tablets plus 3 ethambutol 100 mg tablets daily. This gives rifampicin 225 mg (17 mg/kg) and isoniazid 150 mg (11.5 mg/kg), both within range.",
     "options": [
      {
       "t": "3 RHZ dispersible tablets plus 3 ethambutol 100 mg tablets, once daily",
       "ok": true,
       "why": "This is the 12–15 kg band, and the doses fall within range.",
       "ref": "TB in children chapter, dose table"
      },
      {
       "t": "3 adult 4-FDC tablets",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Adult tablets are for children of 25 kg and over."
      },
      {
       "t": "1 RHZ tablet and 1 ethambutol tablet",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "That is the 4–7 kg band, so she would be under-dosed."
      },
      {
       "t": "Leave out ethambutol because of her eyes",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Bhutan keeps ethambutol in the intensive phase; watch for visual signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Household",
     "multi": true,
     "q": "What do you do for the household? Select all.",
     "sec": "glance",
     "teach": "Find and treat the adult source. Contacts under 5 without active TB get preventive treatment (3HR or 6H). A newborn gets BCG. Notify.",
     "options": [
      {
       "t": "Test the grandmother with sputum Xpert this week",
       "ok": true,
       "why": "She is the likely source and keeps infecting others.",
       "ref": "TB in children chapter, at a glance"
      },
      {
       "t": "Screen her 2-year-old brother; if he is well, give preventive treatment",
       "ok": true,
       "why": "Contacts under 5 are at the highest risk of severe disease.",
       "ref": "TB in children chapter, at a glance"
      },
      {
       "t": "Notify the case",
       "ok": true,
       "why": "TB is notifiable, and contact tracing depends on it.",
       "ref": "TB in adults chapter"
      },
      {
       "t": "Give preventive treatment to the brother without screening",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Active TB must be excluded first, or resistance may follow."
      },
      {
       "t": "Keep the girl out of the house until cured",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Most small children are not infectious; the grandmother is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week 6",
     "scene": "<p>At week 6 she has gained weight, but now she is <b>irritable, vomiting and drowsy</b>, and does not look to the left.</p>",
     "q": "What is the danger, and what do you do?",
     "sec": "complications",
     "teach": "TB meningitis: headache, vomiting, irritability, drowsiness, nerve palsies. Admit, treat, add prednisolone 2–4 mg/kg/day (max 60 mg) for 4 weeks then taper; regimen becomes 2HRZE/10HR.",
     "options": [
      {
       "t": "Suspected TB meningitis: admit, urgent imaging and LP if safe, prednisolone, extend to 2HRZE/10HR",
       "ok": true,
       "why": "Drowsiness with a nerve palsy means the brain is involved.",
       "ref": "TB in children chapter, complications and steroids"
      },
      {
       "t": "Drug nausea: give an antiemetic and go home",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Drowsiness and a gaze palsy are not side effects of these drugs."
      },
      {
       "t": "Stop all TB drugs until she is better",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Stopping treatment now could be fatal."
      },
      {
       "t": "Repeat the chest X-ray in one month",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "X-rays are not used to monitor, and her brain is in danger now."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Contact + flat weight + cough over 2 weeks = TB until proved otherwise. <b>Negative tests do not exclude it.</b></li><li>Non-severe: <b>2HRZE/2HR</b>. 12–15 kg: 3 RHZ + 3 E tablets.</li><li>Find the adult source; preventive treatment for well contacts under 5.</li><li>Drowsy, vomiting or a new squint: <b>TB meningitis</b>.</li></ul>"
  });

  add({
   "id": "scrubchild-puffy-ceftriaxone-day3-nappy-eschar",
   "chapter": "scrub-child",
   "chapterTitle": "Scrub Typhus & Rickettsial Fevers — Children",
   "title": "Three days of ceftriaxone and still burning",
   "teaser": "A 3-year-old boy (14 kg) from Dagana has had fever for 9 days. After 3 days of ceftriaxone he is still 39.5 °C. His face and feet are puffy, and he is breathing fast. The plan says 'nephrotic syndrome with pneumonia: 20 mL/kg saline, add gentamicin'.",
   "specialty": "Paediatrics",
   "hue": 95,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Take the Nappy Off",
   "diagnosis": "Severe scrub typhus with capillary leak and pneumonitis",
   "patient": "Boy, 3 (14 kg)",
   "setting": "District hospital, September",
   "vitals": {
    "Temp": "39.5 °C",
    "RR": "48",
    "SpO2": "90%",
    "BP": "88/50"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without the right antibiotic he moves towards ARDS, shock and encephalitis."
   },
   "objectives": [
    {
     "t": "Find the real diagnosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat severe disease",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Judge the response",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or a danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Nine days</b> of fever, no response to ceftriaxone, puffy face, fast breathing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Village exposure, urine, rash, fits, dengue contacts, drugs, vaccines",
       "a": "<b>Plays on grass near the cardamom field; urine a little less; faint rash 3 days ago, gone now; no fits; vaccinated.</b>",
       "k": "key",
       "min": 1,
       "why": "Grass exposure in September and a brief rash suggest scrub typhus.",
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
       "t": "Fully undressed: nappy area, groin, axillae, ears, scalp; nodes, liver, heart, neck",
       "a": "<b>A black scab with a red rim under the scrotum; groin nodes; liver 4 cm, spleen tip; no gallop; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "In children the eschar hides in the nappy area, behind the ears or on the scalp.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine dipstick and albumin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Protein trace; albumin 2.4 g/dL.</b>",
       "k": "key",
       "why": "A trace of protein rules out nephrotic syndrome; low albumin is from capillary leak.",
       "sec": "invest"
      },
      {
       "t": "CBC, LFT, scrub RDT, dengue NS1, malaria RDT, chest X-ray",
       "tier": 1,
       "tat": 40,
       "a": "<b>Platelets 74,000; ALT 130; scrub IgM positive; others negative; bilateral interstitial shadowing.</b>",
       "k": "key",
       "why": "These support scrub typhus with pneumonitis and exclude the main mimics.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What explains fever, puffiness and fast breathing?",
     "sec": "presentation",
     "teach": "Puffy face and feet in scrub typhus come from capillary leak and low albumin, and can mimic nephrotic syndrome. Fast breathing is pneumonitis.",
     "options": [
      {
       "t": "Scrub typhus with capillary leak and pneumonitis",
       "ok": true,
       "why": "Eschar, nodes, big liver, low platelets and failed ceftriaxone fit.",
       "ref": "Scrub typhus in children chapter"
      },
      {
       "t": "Nephrotic syndrome with pneumonia",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Urine protein is only a trace."
      },
      {
       "t": "Kawasaki disease",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The eschar and lung findings point to scrub typhus."
      },
      {
       "t": "Resistant typhoid",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Typhoid does not cause an eschar with groin nodes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "Which antibiotics, for severe disease at 14 kg?",
     "sec": "manage",
     "teach": "Severe: doxycycline 2.2 mg/kg twice daily plus azithromycin 10 mg/kg once daily for 7–10 days. 14 kg: 30.8 mg (about 3 mL of 10 mg/mL) twice daily, and 140 mg once daily.",
     "options": [
      {
       "t": "Doxycycline 31 mg twice daily plus azithromycin 140 mg once daily, 7–10 days",
       "ok": true,
       "why": "2.2 × 14 = 31 mg and 10 × 14 = 140 mg.",
       "ref": "Scrub typhus in children chapter, section B"
      },
      {
       "t": "Avoid doxycycline; he is under 8",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Short courses are recommended at all ages in scrub typhus."
      },
      {
       "t": "Change to meropenem",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Beta-lactams do not work against Orientia."
      },
      {
       "t": "Doxycycline 310 mg twice daily",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "That is ten times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluids & oxygen",
     "multi": true,
     "q": "SpO₂ is 90%. What supportive care? Select all.",
     "sec": "manage",
     "teach": "Oxygen; careful fluids because of capillary leak and pneumonitis; inotropes for myocarditis or shock; PICU if shocked or hypoxic.",
     "options": [
      {
       "t": "Oxygen and close monitoring, with an early PICU discussion",
       "ok": true,
       "why": "He is hypoxic from pneumonitis.",
       "ref": "Scrub typhus in children chapter, section B"
      },
      {
       "t": "Restrict to maintenance and reassess; no routine bolus",
       "ok": true,
       "why": "He is leaking, not dehydrated, and a bolus would flood his lungs.",
       "ref": "Scrub typhus in children chapter, section B"
      },
      {
       "t": "Watch for myocarditis: gallop, poor perfusion",
       "ok": true,
       "why": "Myocarditis changes treatment from fluid to inotropes.",
       "ref": "Scrub typhus in children chapter, complications"
      },
      {
       "t": "20 mL/kg saline bolus as planned",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "His BP is adequate, and fluid would worsen the hypoxia."
      },
      {
       "t": "Add gentamicin",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It does not treat scrub typhus and can injure the kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Response",
     "q": "When should the fever fall, and what if it does not?",
     "sec": "glance",
     "teach": "Expect defervescence within about 48 hours of doxycycline; if not, rethink the diagnosis. Continue for at least 3 days after the fever settles.",
     "options": [
      {
       "t": "Within about 48 hours; if not, look for another diagnosis or complication",
       "ok": true,
       "why": "Quick response is typical and almost diagnostic.",
       "ref": "Scrub typhus chapters"
      },
      {
       "t": "Within 10 days, so just wait",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "Waiting this long hides a wrong diagnosis."
      },
      {
       "t": "Stop on the first afebrile day",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Treatment continues at least 3 days after fever settles."
      },
      {
       "t": "Repeat the IgM daily",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Antibody levels do not track response."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His cousin",
     "scene": "<p>His 6-year-old cousin (20 kg) has 6 days of fever, a groin eschar, is playing and drinks well. You are phoned by the <b>BHU</b>.</p>",
     "q": "What do you advise?",
     "sec": "manage",
     "teach": "BHU: doxycycline by weight on suspicion. 2.2 × 20 = 44 mg twice daily (4.4 mL of 10 mg/mL) for 7 days. Refer danger signs.",
     "options": [
      {
       "t": "Start doxycycline 44 mg twice daily for 7 days now, and return at once for danger signs",
       "ok": true,
       "why": "A BHU can treat on suspicion, and this is his weight-based dose.",
       "ref": "Scrub typhus in children chapter, sections A and D"
      },
      {
       "t": "Refer first; no treatment at the BHU",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "Delay is the main cause of severe disease."
      },
      {
       "t": "Amoxicillin for 5 days, then review",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Amoxicillin does not work, as the first child showed."
      },
      {
       "t": "Ciprofloxacin syrup",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Fluoroquinolones are not recommended in children (Bhutan 2025)."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fever ≥ 5 days that ignores beta-lactams: <b>undress fully</b> and look for an eschar.</li><li>Puffy face with only a trace of urine protein = capillary leak, not nephrotic syndrome.</li><li>Severe: <b>doxycycline 2.2 mg/kg BD + azithromycin 10 mg/kg OD</b>. Doxycycline is allowed at any age.</li><li>Leaky lungs: oxygen and careful fluids. Expect the fever to fall in 48 hours.</li></ul>"
  });

  add({
   "id": "denguechild-8y-fever-gone-cold-hands-crackles",
   "chapter": "dengue-child",
   "chapterTitle": "Dengue — Children, Infants & Neonates",
   "title": "The fever has gone, but she is quiet",
   "teaser": "An 8-year-old girl (25 kg) in Phuentsholing had high fever for 4 days. This morning the fever stopped, and her parents want to go home. She is quiet, her hands are cold and her belly hurts. Her haematocrit has gone from 36% to 45%. Her BP is 98/82.",
   "specialty": "Paediatrics",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pulse Pressure Falls First",
   "diagnosis": "Dengue with compensated shock, then fluid overload in recovery",
   "patient": "Girl, 8 (25 kg)",
   "setting": "Phuentsholing Hospital",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "136",
    "BP": "98/82",
    "CRT": "4 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Compensated shock can become cardiac arrest within hours."
   },
   "objectives": [
    {
     "t": "Recognise shock",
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
     "t": "Know when to stop",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or a danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Day 5: fever gone, <b>cold hands</b>, belly pain, <b>pulse pressure 16 mmHg</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of illness, vomiting, bleeding, urine, drugs, previous dengue",
       "a": "<b>Day 5; vomited 4 times; no urine for 7 hours; gums bled a little; given ibuprofen once; dengue 2 years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "The critical phase comes as fever settles, and a second infection raises the risk.",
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
       "t": "Perfusion, pulse pressure, liver, effusions, bleeding, mental state",
       "a": "<b>Cold hands, weak pulse, CRT 4 s; liver 3 cm and tender; dull right lung base; quiet but orientated.</b>",
       "k": "key",
       "min": 1,
       "why": "Narrow pulse pressure with cold hands is shock even with a normal systolic BP.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haematocrit, platelets, glucose, NS1/IgM",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hct 45% (36% two days ago); platelets 38,000; glucose 62; NS1 positive.</b>",
       "k": "key",
       "why": "45 against 36 is a 25% rise, which shows heavy plasma leak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Status",
     "q": "Her systolic BP is normal. How do you classify her?",
     "sec": "presentation",
     "teach": "Pulse pressure = 98 − 82 = 16 mmHg. A pulse pressure of 20 mmHg or less (STANDARD) with poor perfusion is compensated dengue shock.",
     "options": [
      {
       "t": "Compensated dengue shock (Group C)",
       "ok": true,
       "why": "Pulse pressure 16 mmHg with cold hands and CRT 4 s is shock.",
       "ref": "Dengue in children chapter; 20 mmHg cut-off STANDARD"
      },
      {
       "t": "Recovery: the fever has gone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The critical phase starts exactly when fever settles."
      },
      {
       "t": "Dengue without warning signs",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She has belly pain, vomiting, a big liver and a rising haematocrit."
      },
      {
       "t": "Viral gastritis",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A 25% haematocrit rise is not gastritis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "q": "What fluid in the first hour?",
     "sec": "manage",
     "teach": "Compensated shock: crystalloid 10–20 mL/kg over 1 hour = 250–500 mL for 25 kg; then 10 → 7 → 5 → 3 mL/kg/h if improving.",
     "options": [
      {
       "t": "Ringer's lactate 250–500 mL over 1 hour, then reassess with haematocrit",
       "ok": true,
       "why": "10–20 mL/kg × 25 kg = 250–500 mL.",
       "ref": "Dengue in children chapter, section D"
      },
      {
       "t": "5% dextrose 500 mL over 1 hour",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Hypotonic fluid leaks out and lowers sodium."
      },
      {
       "t": "Maintenance fluid only",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "She is in shock and needs volume now."
      },
      {
       "t": "Platelets first, as they are 38,000",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Platelets are for significant bleeding, and the problem is plasma leak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still shocked",
     "scene": "<p>After two boluses she is still cold, pulse 150. Haematocrit has <b>fallen to 32%</b>, but she looks no better.</p>",
     "q": "What does this mean?",
     "sec": "manage",
     "teach": "Not improved with a falling haematocrit = bleeding: packed cells 5–10 mL/kg (125–250 mL) or whole blood 10–20 mL/kg.",
     "options": [
      {
       "t": "Hidden bleeding: give packed cells 125–250 mL or whole blood 250–500 mL",
       "ok": true,
       "why": "A falling haematocrit without improvement means blood loss.",
       "ref": "Dengue in children chapter, section D"
      },
      {
       "t": "She is improving, as the haematocrit is lower",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A falling haematocrit is good only when perfusion improves."
      },
      {
       "t": "Another two litres of saline",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This dilutes her blood and fills her lungs."
      },
      {
       "t": "Tranexamic acid and wait",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "It does not replace lost blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 7",
     "scene": "<p>Two days later she is warm and passing a lot of urine, BP 104/66, haematocrit 34%. Now her <b>eyes are puffy</b>, she breathes fast, and has crackles. The drip is still running at 5 mL/kg/h.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Recovery phase: leaked fluid returns. Overload signs → stop fluids; furosemide 1 mg/kg (25 mg) if BP is stable.",
     "options": [
      {
       "t": "Stop IV fluids and give furosemide 25 mg IV",
       "ok": true,
       "why": "She is reabsorbing plasma, and BP is stable.",
       "ref": "Dengue in children chapter, section F"
      },
      {
       "t": "Increase fluids for the fast breathing",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The cause is too much fluid."
      },
      {
       "t": "Start ceftriaxone for pneumonia and keep the drip",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The timing and puffy eyes point to overload."
      },
      {
       "t": "Continue at the same rate until 72 hours",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Fluids stop as soon as leak ends, usually within 24–48 hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Teach the parents",
     "multi": true,
     "q": "Her brother has dengue without warning signs, and is drinking well. What do you tell them? Select all.",
     "sec": "manage",
     "teach": "Paracetamol 10–15 mg/kg 6-hourly (max 60 mg/kg/day); no ibuprofen or aspirin; drink enough to pass urine every 4–6 hours; daily CBC until past the critical phase; warning signs.",
     "options": [
      {
       "t": "Paracetamol only; no ibuprofen or aspirin",
       "ok": true,
       "why": "NSAIDs and aspirin raise the bleeding risk.",
       "ref": "Dengue in children chapter, section A"
      },
      {
       "t": "Bring him every day for a blood count, above all when the fever stops",
       "ok": true,
       "why": "The dangerous time is when he seems better.",
       "ref": "Dengue in children chapter, section A"
      },
      {
       "t": "Return at once for belly pain, vomiting, bleeding, cold hands or drowsiness",
       "ok": true,
       "why": "These warning signs come before shock.",
       "ref": "Dengue in children chapter, section A"
      },
      {
       "t": "No need to return once the fever has gone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This is exactly when his sister went into shock."
      },
      {
       "t": "Papaya leaf juice instead of review",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "It is not a substitute for monitoring."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fever gone + quiet child + cold hands = <b>danger, not recovery</b>.</li><li><b>Pulse pressure narrows before systolic BP falls.</b></li><li>Shock: 10–20 mL/kg crystalloid over 1 h. Falling haematocrit without improvement = bleeding, so give blood.</li><li>Puffy eyes and crackles in recovery: stop fluids, furosemide 1 mg/kg.</li></ul>"
  });

  add({
   "id": "measles-8m-cloudy-cornea-vita-third-dose",
   "chapter": "measles-child",
   "chapterTitle": "Measles, Mumps & Rubella",
   "title": "A rash in the waiting room",
   "teaser": "An 8-month-old girl (7 kg), back from Jaigaon, has had fever, cough and red eyes for 5 days and now a rash that began on her face. She is breathing at 58 a minute, and one eye looks cloudy. The waiting room is full of babies and there is a pregnant nurse.",
   "specialty": "Paediatrics / Public health",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Vitamin A Saves Sight",
   "diagnosis": "Complicated measles: pneumonia and corneal clouding",
   "patient": "Girl, 8 months (7 kg)",
   "setting": "General hospital, Phuentsholing",
   "vitals": {
    "Temp": "39.2 °C",
    "RR": "58",
    "SpO2": "91%",
    "Weight": "7 kg"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pneumonia can kill her, the eye can be lost, and the waiting room is being exposed."
   },
   "objectives": [
    {
     "t": "Recognise and isolate",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the complications",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the contacts",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or a danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Fever, cough, red eyes, then a rash from the face down; <b>fast breathing</b> and a <b>cloudy cornea</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vaccines, travel, contacts, feeding, diarrhoea, fits, urine",
       "a": "<b>No measles vaccine yet; cousin in Jaigaon has a rash; breastfeeding poorly; loose stools; no fits; passing urine.</b>",
       "k": "key",
       "min": 1,
       "why": "Contact and travel support measles; feeding and stool decide severity.",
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
       "t": "Mouth, rash, eyes, chest, ears, hydration, nutrition",
       "a": "<b>White spots on red inner cheeks; rash on face and trunk; right cornea hazy, no perforation; chest indrawing; no wasting or oedema.</b>",
       "k": "key",
       "min": 1,
       "why": "Koplik's spots are typical; corneal clouding threatens sight; indrawing means severe pneumonia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Measles IgM and throat swab PCR through surveillance",
       "tier": 1,
       "tat": 10,
       "a": "<b>Taken and sent.</b>",
       "k": "key",
       "why": "Every suspected case is tested, but notification does not wait for the result.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Patchy right lower lobe consolidation.</b>",
       "k": "key",
       "why": "This confirms pneumonia as a complication.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First action",
     "q": "What is the first thing to do?",
     "sec": "glance",
     "teach": "Measles is airborne and very contagious (R0 12–18). Bhutan was verified as having eliminated it in 2017, so every suspected case is a public health event: isolate and notify the same day.",
     "options": [
      {
       "t": "Isolate her now, notify today, and list everyone in the waiting room",
       "ok": true,
       "why": "One case can infect most susceptible people sharing that air.",
       "ref": "Measles chapter, at a glance and patho"
      },
      {
       "t": "Wait for IgM before notifying",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Notification is for suspected cases, on the same day."
      },
      {
       "t": "Keep her in the waiting room until a bed is free",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Each minute exposes more babies."
      },
      {
       "t": "Call it a viral rash and send her home",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Severe pneumonia and a cloudy eye would be missed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Vitamin A",
     "q": "She is 8 months old with corneal clouding. How much vitamin A?",
     "sec": "drugs",
     "teach": "Age 6–11 months: 100,000 IU on days 1 and 2. A third dose if there are eye signs (WHO; at 2–4 weeks, STANDARD). The STG gives one dose; the chapter follows WHO.",
     "options": [
      {
       "t": "100,000 IU today and tomorrow, with a third dose later because of the eye signs",
       "ok": true,
       "why": "This is the 6–11 month dose, with a third for eye disease.",
       "ref": "Measles chapter, conflicts table (WHO)"
      },
      {
       "t": "200,000 IU daily for 5 days",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "That is the older-child dose and too many days, risking toxicity."
      },
      {
       "t": "1,000,000 IU once",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times her dose."
      },
      {
       "t": "None, as she is breastfed",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Measles depletes vitamin A, and her cornea is already affected."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pneumonia",
     "q": "She has chest indrawing, SpO₂ 91% and poor feeding. Treatment?",
     "sec": "manage",
     "teach": "Severe pneumonia: ampicillin + gentamicin, oxygen, admission. Oral amoxicillin 40 mg/kg 12-hourly is for non-severe pneumonia.",
     "options": [
      {
       "t": "Admit to isolation: oxygen, ampicillin plus gentamicin, feeding support",
       "ok": true,
       "why": "This is the listed treatment for severe measles pneumonia.",
       "ref": "Measles chapter, management"
      },
      {
       "t": "Oral amoxicillin at home",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It suits non-severe pneumonia; she is hypoxic with poor feeding."
      },
      {
       "t": "No antibiotic, as measles is a virus",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Bacterial pneumonia is a leading cause of measles death."
      },
      {
       "t": "Steroids for the rash",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Steroids do not treat measles and add immune suppression."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other care",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "manage",
     "teach": "Eyes: clean, tetracycline ointment; corneal clouding = urgent eye care. Diarrhoea: ORS and zinc. Continue breastfeeding. Mouth care with salt water.",
     "options": [
      {
       "t": "Tetracycline eye ointment and an urgent eye specialist review",
       "ok": true,
       "why": "Corneal clouding can progress to perforation and blindness.",
       "ref": "Measles chapter, management"
      },
      {
       "t": "ORS and zinc for loose stools; continue breastfeeding",
       "ok": true,
       "why": "Diarrhoea and undernutrition add to measles deaths.",
       "ref": "Measles chapter, management"
      },
      {
       "t": "Steroid eye drops for the redness",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Steroid drops can melt an ulcerated cornea."
      },
      {
       "t": "Stop breastfeeding until the rash fades",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "She needs the fluid, energy and antibodies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Contacts",
     "q": "Who needs what among the exposed? A healthy 10-month-old and a 14-week pregnant nurse were in the room 2 hours ago.",
     "sec": "drugs",
     "teach": "MMR/MR within 72 hours for susceptible contacts. Live vaccines are avoided in pregnancy; check her immunity (STANDARD) and get specialist advice on immunoglobulin.",
     "options": [
      {
       "t": "Vaccinate the 10-month-old within 72 hours; check the nurse's immunity and take specialist advice, no live vaccine",
       "ok": true,
       "why": "Vaccine works after exposure, but it is not given in pregnancy.",
       "ref": "Measles chapter; pregnancy advice STANDARD"
      },
      {
       "t": "Vaccinate both today",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "MMR is a live vaccine and is not given in pregnancy."
      },
      {
       "t": "Wait to see who develops a rash",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The 72-hour window would be lost."
      },
      {
       "t": "Antibiotics for every contact",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Antibiotics do not prevent measles."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fever + 3 Cs + rash from the face = <b>isolate and notify the same day</b>.</li><li><b>Vitamin A</b> days 1 and 2 (6–11 months: 100,000 IU); a third dose for eye signs.</li><li>Indrawing or hypoxia: ampicillin + gentamicin and oxygen. Cloudy cornea: urgent eye care, never steroid drops.</li><li>Vaccinate susceptible contacts within 72 h; no live vaccine in pregnancy.</li></ul>"
  });

  add({
   "id": "otitis-3y-ear-pushed-forward-mastoiditis",
   "chapter": "otitis-child",
   "chapterTitle": "Otitis Media and Otitis Externa — Children",
   "title": "The ear sticks out",
   "teaser": "A 3-year-old boy (14 kg) had an ear infection 8 days ago and was given ear drops only. Now he has a fever of 39.4 °C, and his mother says that his left ear 'sticks out'. A colleague suggests stronger drops and review in a week.",
   "specialty": "Paediatrics / ENT",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Behind the Ear",
   "diagnosis": "Acute mastoiditis complicating otitis media",
   "patient": "Boy, 3 (14 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "Pulse": "140",
    "RR": "30",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus next to the brain can cause meningitis, abscess and sinus thrombosis."
   },
   "objectives": [
    {
     "t": "Recognise the complication",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat and refer",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it next time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or a danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Eight days after an ear infection: fever and a <b>pinna pushed forward</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ear pain, discharge, treatment, headache, vomiting, drowsiness, hearing, allergy",
       "a": "<b>Pain for 8 days, discharge stopped 3 days ago; drops only; no headache, vomiting or drowsiness; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Discharge that stops while fever returns suggests pus is trapped.",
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
       "t": "Behind the ear, drum, facial nerve, neck, eyes, gait",
       "a": "<b>Red tender swelling behind the ear, crease lost, pinna pushed down and forward; drum bulging; face symmetrical; neck soft; gait steady.</b>",
       "k": "key",
       "min": 1,
       "why": "Swelling behind the ear is mastoiditis; nerve, neck and gait check for spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "FBC, CRP, blood culture",
       "tier": 1,
       "tat": 30,
       "a": "<b>WBC 21,000; CRP 160; culture sent.</b>",
       "k": "key",
       "why": "Cultures before IV antibiotics help if he does not respond.",
       "sec": "invest"
      },
      {
       "t": "CT temporal bones at the referral hospital",
       "tier": 3,
       "tat": 240,
       "a": "<b>Coalescent mastoiditis with a 1.5 cm subperiosteal abscess; no brain abscess.</b>",
       "k": "key",
       "why": "CT is used in suspected mastoiditis to find an abscess or spread.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Danger sign: swelling, redness or tenderness behind the ear, or the ear pushed forward = mastoiditis.",
     "options": [
      {
       "t": "Acute mastoiditis",
       "ok": true,
       "why": "Post-auricular swelling with a displaced pinna after otitis is typical.",
       "ref": "Otitis chapter, danger signs"
      },
      {
       "t": "Otitis externa",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "There, the canal is swollen and the tragus tender, not the mastoid."
      },
      {
       "t": "A swollen lymph node",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "A node does not push the pinna forward or efface the crease."
      },
      {
       "t": "Mumps",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Mumps swells in front of and below the ear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "He weighs 14 kg. What do you start?",
     "sec": "manage",
     "teach": "IV ceftriaxone 50–100 mg/kg/day = 700–1400 mg for 14 kg, and urgent ENT referral.",
     "options": [
      {
       "t": "Ceftriaxone 1 g IV daily and urgent ENT referral today",
       "ok": true,
       "why": "1000 ÷ 14 = 71 mg/kg/day, within 50–100.",
       "ref": "Otitis chapter, section D"
      },
      {
       "t": "Oral amoxicillin and review in 48 hours",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Mastoiditis needs IV treatment and ENT."
      },
      {
       "t": "Stronger ear drops for a week",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Drops cannot reach the mastoid."
      },
      {
       "t": "Ceftriaxone 10 g IV",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is about ten times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Abscess",
     "q": "CT shows a subperiosteal abscess. What next?",
     "sec": "manage",
     "teach": "Surgery for a subperiosteal abscess, with IV antibiotics.",
     "options": [
      {
       "t": "Surgical drainage by ENT, continuing IV antibiotics",
       "ok": true,
       "why": "Pus must be drained when an abscess has formed.",
       "ref": "Otitis chapter, section D"
      },
      {
       "t": "Antibiotics alone for 6 weeks",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Antibiotics penetrate an abscess poorly."
      },
      {
       "t": "Needle it at the bedside and discharge",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "This is incomplete drainage beside the brain, without follow-up."
      },
      {
       "t": "Hot compresses",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Heat does not treat a bony infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Spread",
     "multi": true,
     "q": "Which new signs would make you suspect spread to the brain or nearby structures? Select all.",
     "sec": "presentation",
     "teach": "Neck stiffness, drowsiness, persistent vomiting, seizures, severe headache; facial weakness, squint, unsteadiness.",
     "options": [
      {
       "t": "Drowsiness, severe headache or persistent vomiting",
       "ok": true,
       "why": "These suggest meningitis, abscess or lateral sinus thrombosis.",
       "ref": "Otitis chapter, danger signs"
      },
      {
       "t": "Facial weakness or a new squint",
       "ok": true,
       "why": "These show cranial nerve involvement.",
       "ref": "Otitis chapter, danger signs"
      },
      {
       "t": "Unsteadiness or neck stiffness",
       "ok": true,
       "why": "These suggest labyrinthitis, cerebellar abscess or meningitis.",
       "ref": "Otitis chapter, danger signs"
      },
      {
       "t": "Mild hearing loss in that ear",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Temporary conductive loss is expected with middle-ear fluid."
      },
      {
       "t": "A runny nose",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Colds often precede otitis and do not show spread."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first visit",
     "scene": "<p>You review the first visit. An 18-month-old (10 kg) sits in clinic today with <b>both</b> eardrums bulging.</p>",
     "q": "What should happen now?",
     "sec": "manage",
     "teach": "Antibiotic now if under 6 months, discharge, severe, or under 2 years with both ears affected. Amoxicillin 40–45 mg/kg twice daily = 400–450 mg, 10 days under 2 years. (STG: 15 mg/kg TDS.)",
     "options": [
      {
       "t": "Amoxicillin 400–450 mg twice daily for 10 days, pain relief, clear return advice",
       "ok": true,
       "why": "He is under 2 with both ears affected, so he needs treatment now.",
       "ref": "Otitis chapter, section A"
      },
      {
       "t": "Watchful waiting for a week",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "That suits older children with mild, one-sided disease."
      },
      {
       "t": "Decongestant and antihistamine syrup",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "These do not help otitis and can harm small children."
      },
      {
       "t": "Ear drops only",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The drum is intact, so drops do not reach the infection."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Look behind every infected ear.</b> A pinna pushed forward = mastoiditis.</li><li>Ceftriaxone 50–100 mg/kg/day IV + ENT today; drain an abscess.</li><li>Drowsy, vomiting, facial weakness, squint, unsteady: spread to the brain.</li><li>Treat now: < 6 months, discharge, severe, or < 2 years with both ears. Amoxicillin 40–45 mg/kg BD.</li></ul>"
  });
})();
