/* Clinical Quest cases, set 452 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: cholera, flu, throat and sinus.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "cholera-32m-rice-water-dextrose-saline-6-litres",
   "chapter": "cholera",
   "chapterTitle": "Cholera",
   "title": "Water like rice broth",
   "teaser": "After floods in Phuentsholing a 32-year-old man passes litres of white watery stool. His pulse cannot be felt. The nurse has a drip of 5% dextrose and a vial of dopamine. Six more people from the same lane are at the door.",
   "specialty": "Emergency / Public health",
   "hue": 190,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Litres, Not Drips",
   "diagnosis": "Cholera with severe dehydration and shock",
   "patient": "Man, 32 (60 kg)",
   "setting": "Hospital, Phuentsholing",
   "vitals": {
    "Pulse": "not felt",
    "BP": "60/?",
    "Eyes": "sunken",
    "Glucose": "74 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He can die within hours, and recover within hours."
   },
   "objectives": [
    {
     "t": "Give enough of the right fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Match losses and add salts",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the outbreak",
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
   "intro": "<p><b>White watery stool</b>, no pulse at the wrist, sunken eyes, after floods.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, number and look of stools, vomiting, cramps, urine, water source, others, kidney disease",
       "a": "<b>Since 5 am, over 20 stools like rice water, no pain or blood; vomiting; leg cramps; no urine for 8 hours; pipe broken by the flood; six neighbours ill.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless rice-water stool with neighbours ill is cholera; one shared pipe is the likely source.",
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
       "t": "Skin fold, eyes, thirst, mind, refill, lungs, weight",
       "a": "<b>Skin fold stays up for 4 s; drowsy; refill 6 s; lungs clear; 60 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "These signs mean severe dehydration, about 10% of body weight: 6 litres.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, potassium, bicarbonate, creatinine",
       "tier": 1,
       "tat": 30,
       "a": "<b>Glucose 74; K 2.9; bicarbonate 9; creatinine 2.8.</b>",
       "k": "key",
       "why": "Stool carries away potassium and bicarbonate; results never delay the drip.",
       "sec": "invest"
      },
      {
       "t": "Stool dipstick and culture",
       "tier": 1,
       "tat": 15,
       "a": "<b>Dipstick positive; culture sent.</b>",
       "k": "key",
       "why": "Needed to confirm the outbreak, not to treat him.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "Which fluid, how much and how fast (60 kg)?",
     "sec": "manage",
     "teach": "Ringer's lactate 100 mL/kg = 6 L: 30 mL/kg (1.8 L) in 30 min, then 70 mL/kg (4.2 L) in 2½ h. Repeat the first step if pulse is still weak. Never plain dextrose.",
     "options": [
      {
       "t": "Ringer's lactate 1.8 litres in 30 minutes, then 4.2 litres in 2½ hours, through two wide cannulas",
       "ok": true,
       "why": "30 + 70 mL/kg × 60 kg = 6 litres.",
       "ref": "Cholera chapter, manage"
      },
      {
       "t": "5% dextrose 1 litre in 4 hours",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It has no salt, and is far too slow."
      },
      {
       "t": "Dopamine to raise the pressure",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He is empty; the vessels need water and salt."
      },
      {
       "t": "ORS by spoon only",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He is in shock, and too drowsy to drink."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "multi": true,
     "q": "He wakes, and passes 700 mL of stool each hour. What next? Select all.",
     "sec": "manage",
     "teach": "Replace stool for stool: ORS as soon as he drinks; RL if he cannot keep up; potassium 10–15 mmol/L in IV fluid; feed early; cholera cot with a bucket. Doxycycline 300 mg once.",
     "options": [
      {
       "t": "Measure the stool, and replace each litre with a litre of ORS or Ringer's lactate",
       "ok": true,
       "why": "Losses go on for a day or more.",
       "ref": "Cholera chapter, manage"
      },
      {
       "t": "Potassium in the fluid once he passes urine, and early food",
       "ok": true,
       "why": "His potassium is only 2.9.",
       "ref": "Cholera chapter, manage"
      },
      {
       "t": "Doxycycline 300 mg once",
       "ok": true,
       "why": "It cuts the volume and length of illness.",
       "ref": "Cholera chapter, drugs"
      },
      {
       "t": "Loperamide",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It keeps litres of fluid inside the bowel."
      },
      {
       "t": "Stop fluids, as the pulse is back",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He would be in shock again within hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnant",
     "q": "His neighbour is 28 weeks pregnant with severe dehydration. What about fluid and antibiotic?",
     "sec": "populations",
     "teach": "Same RL volumes, on left side; stillbirth risk from shock. Antibiotic: Merck: same doses, doxycycline 300 mg once is first line in pregnancy too; azithromycin 1 g is an alternative.",
     "options": [
      {
       "t": "Full Ringer's lactate volumes, lying on her left side, and a single-dose antibiotic (doxycycline 300 mg or azithromycin 1 g)",
       "ok": true,
       "why": "Shock is what kills the baby.",
       "ref": "Cholera chapter, populations and drugs"
      },
      {
       "t": "Half the fluid, to protect the baby",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Too little fluid causes stillbirth."
      },
      {
       "t": "No antibiotic at all",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "A single dose is safe and shortens it."
      },
      {
       "t": "Emergency caesarean",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She needs water, not surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Child",
     "q": "A thin 3-year-old (9 kg) with swollen feet has the same stools. Which fluid?",
     "sec": "populations",
     "teach": "Severe malnutrition: not Plan C. If shock: RL with 5% glucose 15 mL/kg over 1 h with checks; otherwise ReSoMal/ORS slowly. (In cholera with SAM use standard ORS, STANDARD.) Zinc 20 mg daily 10–14 days.",
     "options": [
      {
       "t": "The malnutrition plan: small, slow fluid with glucose and frequent checks, then ORS, and zinc",
       "ok": true,
       "why": "Fast litres can cause heart failure.",
       "ref": "Cholera chapter, populations"
      },
      {
       "t": "900 mL of Ringer's lactate in 3 hours",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is the plan for a well-nourished child."
      },
      {
       "t": "No fluid, as his feet are swollen",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He can be swollen and empty at once."
      },
      {
       "t": "Plain water by bottle",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Water without salt causes fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Outbreak",
     "q": "What stops the outbreak?",
     "sec": "manage",
     "teach": "Notify at once; safe water (boil/chlorinate), latrines, handwashing, food safety; line list; ORS points; oral vaccine by health authority. No mass antibiotics.",
     "options": [
      {
       "t": "Report today, fix and chlorinate the water, ORS points in each lane, handwashing",
       "ok": true,
       "why": "Water carries it, and ORS saves most lives.",
       "ref": "Cholera chapter, manage"
      },
      {
       "t": "Antibiotics for the whole town",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It breeds resistance, and does not clean the pipe."
      },
      {
       "t": "Keep it quiet to avoid fear",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Silence lets cholera spread."
      },
      {
       "t": "Wait for the culture",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Each day adds more cases."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No pulse + rice-water stool: 100 mL/kg of Ringer's lactate</b>, the first 30 mL/kg in 30 minutes.</li><li>Then litre for litre, potassium, ORS, single-dose antibiotic.</li><li>Never dextrose or vasopressors in place of salt water.</li><li>Report the first case. The cure for a town is clean water.</li></ul>"
  });

  add({
   "id": "influenza-pregnant-29w-day3-oseltamivir-relapse",
   "chapter": "influenza",
   "chapterTitle": "Influenza (Seasonal Flu)",
   "title": "Only the seasonal flu",
   "teaser": "A 29-year-old teacher in Thimphu, 29 weeks pregnant, is in her third day of flu. She is breathless. The rapid test is negative. She is told that the antiviral is 'only for the first 48 hours, and unsafe in pregnancy'.",
   "specialty": "Medicine / Obstetrics",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Day Three Still Counts",
   "diagnosis": "Severe influenza in pregnancy with later staphylococcal pneumonia",
   "patient": "Woman, 29, 29 weeks pregnant (68 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "39.4 °C",
    "SpO2": "91%",
    "RR": "32",
    "Pulse": "124"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pregnant women with flu can need a ventilator within a day."
   },
   "objectives": [
    {
     "t": "Treat without a test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Support mother and baby",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Catch the second infection",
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
   "intro": "<p>Flu on day 3 in <b>pregnancy</b> with <b>SpO₂ 91%</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of illness, contacts, breathlessness, baby's movements, vaccine, asthma, waters, leg pain",
       "a": "<b>Day 3; half of her class is ill; breathless since last night; baby moves less; no flu vaccine this year; no leg swelling.</b>",
       "k": "key",
       "min": 1,
       "why": "A school outbreak makes flu very likely; clot in the lung must stay in mind in pregnancy.",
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
       "t": "Lungs, work of breathing, womb, fetal heart, legs, mind",
       "a": "<b>Crackles on both sides; short sentences; womb soft; fetal heart 172; legs normal; alert.</b>",
       "k": "key",
       "min": 1,
       "why": "Both lungs are involved; the baby's heart is fast from her fever and low oxygen.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "PCR nasal swab; chest X-ray with shield",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both lower lungs cloudy; PCR sent.</b>",
       "k": "key",
       "why": "A rapid antigen test misses many; X-ray is safe enough and needed.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, CBC, lactate",
       "tier": 1,
       "tat": 10,
       "a": "<b>pO₂ 58, pCO₂ 38; WBC 4,100; lactate 1.9.</b>",
       "k": "key",
       "why": "In pregnancy a normal pCO₂ is about 30, so 38 means that she is tiring.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antiviral",
     "q": "The rapid test is negative and it is day 3. Do you give oseltamivir?",
     "sec": "manage",
     "teach": "Admitted, severe or high-risk: start at once without a result, at any time. Rapid antigen negative does not exclude. Pregnancy: 75 mg twice daily × 5 days, the preferred drug.",
     "options": [
      {
       "t": "Yes: 75 mg twice daily now, without waiting",
       "ok": true,
       "why": "Severe flu in pregnancy benefits even after 48 hours.",
       "ref": "Influenza chapter, management and populations"
      },
      {
       "t": "No: 48 hours have passed",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "That limit is for healthy outpatients."
      },
      {
       "t": "No: it harms the baby",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is the preferred drug in pregnancy."
      },
      {
       "t": "750 mg twice daily",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else does she need now? Select all.",
     "sec": "populations",
     "teach": "Oxygen to keep SpO₂ ≥ 95% in pregnancy (STANDARD), left tilt, paracetamol, HDU, fetal monitoring, steroids for baby only if birth likely; droplet isolation.",
     "options": [
      {
       "t": "Oxygen to keep SpO₂ at 95% or above, left tilt, high-dependency bed",
       "ok": true,
       "why": "The baby lives on her oxygen.",
       "ref": "STANDARD (not in chapter): oxygen target in pregnancy"
      },
      {
       "t": "Paracetamol for fever, and fetal monitoring",
       "ok": true,
       "why": "Fever and low oxygen both strain the baby.",
       "ref": "Influenza chapter, management"
      },
      {
       "t": "Single room and masks",
       "ok": true,
       "why": "Other pregnant women are near.",
       "ref": "Influenza chapter, management"
      },
      {
       "t": "Aspirin 600 mg for fever",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can bleed and harm the baby near term."
      },
      {
       "t": "Target SpO₂ of 88%",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This is too low for a baby."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tiring",
     "q": "pCO₂ is 38. The intern says, 'Normal gas.' What do you say?",
     "sec": "complications",
     "teach": "Pregnancy: normal pCO₂ 28–32. 38 = failing. Senior anaesthetist, early ICU, plan airway (STANDARD).",
     "options": [
      {
       "t": "It is high for pregnancy: she is tiring; call ICU now",
       "ok": true,
       "why": "Pregnant women breathe faster, so their normal value is about 30.",
       "ref": "STANDARD (not in chapter): blood gas in pregnancy"
      },
      {
       "t": "Normal: observe",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It misses early breathing failure."
      },
      {
       "t": "Diazepam to slow her breathing",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could stop her breathing."
      },
      {
       "t": "Immediate caesarean for the flu",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Birth is for obstetric reasons or failing oxygen, decided by a team."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relapse",
     "q": "She improves. On day 7 fever returns with bloody sputum, and X-ray shows a cavity. What is it?",
     "sec": "complications",
     "teach": "Bacterial superinfection: S. pneumoniae, S. aureus. Ceftriaxone + cloxacillin (or vancomycin for MRSA) (STANDARD doses). Culture.",
     "options": [
      {
       "t": "Staphylococcal pneumonia after flu: cultures, then cover for S. aureus and pneumococcus",
       "ok": true,
       "why": "Better, then worse with blood and cavity is typical.",
       "ref": "Influenza chapter, management and complications"
      },
      {
       "t": "Flu resistance; double the oseltamivir",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A cavity here is bacterial, not flu."
      },
      {
       "t": "TB drugs now",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A cavity in 2 days after flu is not TB."
      },
      {
       "t": "Normal recovery",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Fever that returns is a warning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "School",
     "q": "The school asks how to protect others.",
     "sec": "manage",
     "teach": "Yearly vaccine: pregnant women, elderly, chronic illness, health workers, young children. Stay home until 24 h without fever (STANDARD). No aspirin under 18.",
     "options": [
      {
       "t": "Ill pupils stay home, vaccine for pregnant teachers and those at risk each year, no aspirin for children",
       "ok": true,
       "why": "The vaccine also protects her newborn.",
       "ref": "Influenza chapter, populations and management"
      },
      {
       "t": "Antibiotics for every pupil with fever",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Flu is a virus, so they do not help."
      },
      {
       "t": "Vaccine is not allowed in pregnancy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is advised in pregnancy."
      },
      {
       "t": "Aspirin syrup for the class",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It can cause Reye syndrome."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sick, admitted or pregnant with flu: oseltamivir now</b>, no test, no 48-hour limit.</li><li>Pregnancy: SpO₂ 95% or more; pCO₂ of 38 is too high.</li><li>Better then worse = bacteria, think staphylococcus.</li><li>Flu vaccine every pregnancy.</li></ul>"
  });

  add({
   "id": "sinusitis-19m-forehead-lump-slow-pulse",
   "chapter": "rhinosinusitis-adult",
   "chapterTitle": "Sinusitis (Rhinosinusitis) — Acute and Chronic",
   "title": "The soft lump on his forehead",
   "teaser": "A 19-year-old student from Punakha has had sinusitis for two weeks. He now has a soft, painful lump in the middle of his forehead, a severe headache and vomiting. A clinic wants to cut the lump and send him home.",
   "specialty": "ENT / Neurosurgery",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not a Boil",
   "diagnosis": "Pott's puffy tumour with an extradural abscess",
   "patient": "Man, 19 (60 kg)",
   "setting": "Hospital, Punakha",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "58",
    "BP": "152/90",
    "GCS": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pus is on both sides of the skull bone."
   },
   "objectives": [
    {
     "t": "Recognise the deep spread",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat before and after the scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep ordinary sinusitis simple",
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
   "intro": "<p>Two weeks of <b>frontal sinusitis</b>, a <b>doughy lump</b>, headache, and a <b>slow pulse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Days, first better then worse, vision, double vision, fits, behaviour, teeth, diabetes, swimming",
       "a": "<b>Day 14, got better at day 6 then worse; no vision change; quieter than usual since yesterday; no fits or diabetes.</b>",
       "k": "key",
       "min": 1,
       "why": "Better then worse means bacteria; a change of behaviour points to the frontal lobe.",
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
       "t": "Lump, eyes, eye movements, neck, limbs, discs, teeth",
       "a": "<b>Boggy tender swelling in the mid-forehead; eyes move fully; slight neck stiffness; discs blurred; no weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "Blurred discs with a slow pulse mean high pressure in the skull; full eye movements argue against orbital spread.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of head and sinuses with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Frontal sinus full with a hole in its front and back walls; 3 cm of pus outside the brain covering.</b>",
       "k": "key",
       "why": "This shows the source, the bone and the pus in one test.",
       "sec": "invest"
      },
      {
       "t": "Glucose, CBC, blood culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose 101; WBC 21,000; culture sent.</b>",
       "k": "key",
       "why": "Diabetes would raise fear of a fungus.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lump",
     "q": "What is the lump?",
     "sec": "complications",
     "teach": "Pott's puffy tumour: frontal bone osteomyelitis with subperiosteal abscess; often with extradural/subdural/brain abscess. Teenagers.",
     "options": [
      {
       "t": "Infection of the frontal bone from the sinus, with likely pus inside the skull",
       "ok": true,
       "why": "Sinusitis, doughy lump, headache and high pressure.",
       "ref": "Sinusitis chapter, complications; name STANDARD"
      },
      {
       "t": "A boil",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A boil does not blur the discs."
      },
      {
       "t": "A cyst from birth",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It came within days, with fever."
      },
      {
       "t": "Insect bite",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It misses a brain abscess."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lumbar puncture?",
     "q": "His neck is a little stiff. The intern prepares a lumbar puncture. What do you say?",
     "sec": "manage",
     "teach": "No LP: slow pulse, high BP, blurred discs, GCS 14 = raised pressure. Antibiotics now, contrast CT.",
     "options": [
      {
       "t": "No: pressure is high; antibiotics now, and CT",
       "ok": true,
       "why": "A lumbar puncture could push the brain down.",
       "ref": "Sinusitis chapter, complications; LP rule STANDARD"
      },
      {
       "t": "Yes, before antibiotics",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could kill him within minutes."
      },
      {
       "t": "Yes, after sedation",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Sedation adds risk, and he can still cone."
      },
      {
       "t": "Skip both, and give tablets",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Pus in the skull needs IV drugs and surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "multi": true,
     "q": "What treatment does he need? Select all.",
     "sec": "manage",
     "teach": "IV ceftriaxone 2 g 12-hourly + metronidazole 500 mg 8-hourly (add vancomycin for staph; STANDARD); neurosurgery + ENT drainage the same day; ≥ 6 weeks for bone. Anticonvulsant if fits.",
     "options": [
      {
       "t": "Ceftriaxone 2 g every 12 hours with metronidazole, plus staphylococcal cover",
       "ok": true,
       "why": "Sinus germs include streptococcus, anaerobes and staphylococcus.",
       "ref": "Sinusitis chapter, complications; doses STANDARD"
      },
      {
       "t": "Same-day drainage by neurosurgery and ENT",
       "ok": true,
       "why": "Antibiotics alone do not clear this pus.",
       "ref": "Sinusitis chapter, complications"
      },
      {
       "t": "Cut the lump in the clinic and go home",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It leaves the pus inside the skull."
      },
      {
       "t": "Co-amoxiclav tablets for 5 days",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "This is for simple sinusitis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "He is well after 10 days, and wants tablets for 3 more days. What do you say?",
     "sec": "manage",
     "teach": "Bone infection: about 6 weeks in total; follow with CRP and scan (STANDARD).",
     "options": [
      {
       "t": "About 6 weeks in total, with follow-up scan and CRP",
       "ok": true,
       "why": "Infected bone relapses with short courses.",
       "ref": "STANDARD (not in chapter): frontal osteomyelitis"
      },
      {
       "t": "Yes, 3 more days",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The infection would return."
      },
      {
       "t": "Stop now",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Bone infection is still active."
      },
      {
       "t": "A year of antibiotics",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "This is not needed with good drainage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple one",
     "scene": "<p>Next: a <b>30-year-old</b> has had a blocked nose, yellow discharge and mild cheek pain for <b>5 days</b>, no fever. She wants an antibiotic and an X-ray.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "< 10 days = viral. Paracetamol, saline, steam. No antibiotics or imaging. Return: ≥ 10 days, worse again, eye swelling, severe headache. Decongestant ≤ 5 days.",
     "options": [
      {
       "t": "Explain that it lasts 2–3 weeks; pain relief, saline; return if worse again, eye swelling or severe headache",
       "ok": true,
       "why": "Yellow colour does not mean bacteria.",
       "ref": "Sinusitis chapter, management and tests"
      },
      {
       "t": "Co-amoxiclav for 10 days",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It does not help at day 5."
      },
      {
       "t": "Sinus X-ray",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "It does not change her treatment."
      },
      {
       "t": "Oxymetazoline drops for a month",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "After 5 days they cause a rebound block."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sinusitis + forehead lump, eye swelling, severe headache or slow pulse = pus beyond the sinus.</b></li><li>Antibiotics, contrast CT, surgeons. No lumbar puncture with high pressure.</li><li>Bone needs about 6 weeks.</li><li>A 5-day cold needs no antibiotic, no X-ray.</li></ul>"
  });

  add({
   "id": "sorethroat-lemierre-20f-neck-cord-azithromycin",
   "chapter": "tonsillopharyngitis",
   "chapterTitle": "Sore Throat — Tonsillitis and Pharyngitis (Strep Throat)",
   "title": "The sore throat that shivers",
   "teaser": "A 20-year-old woman from Wangdue had a bad sore throat. Six days later she has shaking chills, a sore line down the left side of her neck and chest pain. She has had three days of azithromycin. The clinic says, 'Glandular fever.'",
   "specialty": "Infectious disease / ENT",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Down the Neck",
   "diagnosis": "Lemierre's syndrome: infected clot in the neck vein",
   "patient": "Woman, 20 (52 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "40.1 °C",
    "BP": "92/54",
    "Pulse": "134",
    "SpO2": "92%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Infected clots are flying to her lungs."
   },
   "objectives": [
    {
     "t": "Recognise the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the right antibiotic",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when a throat is simple",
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
   "intro": "<p>Sore throat, then <b>rigors</b>, a <b>tender neck cord</b> and chest pain.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Throat days, side, chills, chest pain, joints, rash, tablets, pregnancy, injecting, past rheumatic fever",
       "a": "<b>Throat pain is now less; chills three times a day; pain on breathing; no rash; no injections; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "A throat that improves while chills begin means that infection has moved to the blood.",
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
       "t": "Throat, opening of the mouth, neck along the muscle, chest, spleen, nodes",
       "a": "<b>Left tonsil red, mouth opens well; tender firm cord along the front of the left neck muscle; crackles on both sides; spleen not felt; no nodes at the back.</b>",
       "k": "key",
       "min": 1,
       "why": "The cord is the clotted vein; no back nodes or spleen argues against glandular fever.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures, including anaerobic bottle",
       "tier": 1,
       "tat": 10,
       "a": "<b>Long thin rods in the anaerobic bottle on day 2.</b>",
       "k": "key",
       "why": "Fusobacterium needs an anaerobic bottle.",
       "sec": "invest"
      },
      {
       "t": "CT of neck and chest with contrast (or neck Doppler)",
       "tier": 1,
       "tat": 40,
       "a": "<b>Clot in the left jugular vein; many lung nodules, some with cavities.</b>",
       "k": "key",
       "why": "It proves the clot and the infected lung emboli.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine, platelets",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lactate 3.4; creatinine 1.3; platelets 62,000.</b>",
       "k": "key",
       "why": "She is septic, and low platelets are common here.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "ddx",
     "teach": "Lemierre: young adult, sore throat → day 4–10 rigors + neck pain/cord + septic lung emboli. Fusobacterium necrophorum. (STANDARD)",
     "options": [
      {
       "t": "Infected clot in the jugular vein after a throat infection",
       "ok": true,
       "why": "Cord, rigors and lung spots together.",
       "ref": "STANDARD (not in chapter): Lemierre's syndrome; deep neck infection in chapter"
      },
      {
       "t": "Glandular fever",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It gives back-of-neck nodes and spleen, without a cord."
      },
      {
       "t": "Pneumonia only",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It misses the source in the neck."
      },
      {
       "t": "Muscle strain of the neck",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A strain does not cause 40.1 °C and rigors."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "Why did azithromycin fail, and what do you give?",
     "sec": "manage",
     "teach": "Fusobacterium resists macrolides. Ceftriaxone 2 g daily + metronidazole 500 mg 8-hourly IV (or pip-taz), 3–6 weeks. Sepsis fluids 30 mL/kg = 1.56 L. (STANDARD)",
     "options": [
      {
       "t": "Fusobacterium resists it; IV ceftriaxone 2 g with metronidazole 500 mg every 8 hours, for 3–6 weeks",
       "ok": true,
       "why": "Metronidazole kills this anaerobe well.",
       "ref": "STANDARD (not in chapter): Lemierre treatment"
      },
      {
       "t": "Azithromycin for 5 more days",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The germ is resistant to this drug."
      },
      {
       "t": "Gentamicin alone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It has no effect on anaerobes."
      },
      {
       "t": "Amoxicillin tablets",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "She is in sepsis and needs IV drugs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else does she need? Select all.",
     "sec": "manage",
     "teach": "Sepsis care, oxygen, drain any abscess (neck, empyema), ENT. Anticoagulation: uncertain; consider if clot spreads; watch platelets 62,000.",
     "options": [
      {
       "t": "Fluids about 1.5 litres with reassessment, oxygen, and intensive monitoring",
       "ok": true,
       "why": "30 mL/kg × 52 kg; BP is 92/54.",
       "ref": "STANDARD (not in chapter): sepsis care"
      },
      {
       "t": "ENT review and drainage of any pus in the neck or chest",
       "ok": true,
       "why": "Pus keeps the clot infected.",
       "ref": "Sore throat chapter, refer deep neck infection"
      },
      {
       "t": "Thrombolysis for the neck clot",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can bleed badly with platelets of 62,000."
      },
      {
       "t": "Massage the cord in her neck",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It sends more clots to the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Quinsy",
     "scene": "<p>Next: a <b>24-year-old</b> cannot open his mouth, has a <b>'hot potato' voice</b>, and his uvula is pushed to the right.</p>",
     "q": "What is it, and what helps?",
     "sec": "ddx",
     "teach": "Peritonsillar abscess: trismus, uvula pushed, muffled voice: needle aspiration or incision + antibiotics, ENT; watch the airway.",
     "options": [
      {
       "t": "Quinsy: aspirate or open the abscess, with antibiotics and pain relief",
       "ok": true,
       "why": "The pus needs to come out.",
       "ref": "Sore throat chapter, differential and refer"
      },
      {
       "t": "Tonsillitis: tablets and home",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He cannot swallow tablets, and the airway is at risk."
      },
      {
       "t": "Tetanus",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "A pushed uvula shows pus on the left."
      },
      {
       "t": "Steroid gargle only",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It does not empty an abscess."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple",
     "scene": "<p>Next: an <b>8-year-old</b> (24 kg) with fever, tonsil pus, tender front nodes and no cough. His sister has rheumatic heart disease.</p>",
     "q": "What treatment?",
     "sec": "manage",
     "teach": "High score, age 5–15, rheumatic family: treat strep: amoxicillin 15 mg/kg TDS = 360 mg × 7–10 days, or benzathine penicillin 600,000 units IM once (≤ 27 kg).",
     "options": [
      {
       "t": "Amoxicillin 360 mg three times daily for 10 days, or one injection of benzathine penicillin 600,000 units",
       "ok": true,
       "why": "It prevents rheumatic fever.",
       "ref": "Sore throat chapter, management"
      },
      {
       "t": "Salt water only",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "This is a likely strep throat with a rheumatic risk."
      },
      {
       "t": "Amoxicillin for 3 days",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It stops too soon to prevent rheumatic fever."
      },
      {
       "t": "Azithromycin first",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "It is kept for penicillin allergy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sore throat, then rigors and a sore neck cord: Lemierre.</b> Anaerobic cultures, contrast CT.</li><li>Macrolides fail. Ceftriaxone + metronidazole for weeks.</li><li>Uvula pushed + mouth closed = quinsy: drain.</li><li>Child 5–15 with strep signs: full 10 days or one injection.</li></ul>"
  });

  add({
   "id": "bronchitis-daughter-38-father-pneumonia-no-fever",
   "chapter": "bronchitis-adult",
   "chapterTitle": "Acute bronchitis — adults",
   "title": "A cough and a request",
   "teaser": "A 38-year-old shopkeeper from Paro has coughed yellow sputum for twelve days. She has had two antibiotics from the pharmacy and now asks for 'the strong one'. She is well, but her father, 72, coughs beside her with fast breathing. No one has looked at him.",
   "specialty": "General practice",
   "hue": 125,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quieter Cough",
   "diagnosis": "Acute viral bronchitis (daughter); pneumonia (father)",
   "patient": "Woman, 38; and her father, 72 (55 kg)",
   "setting": "Clinic, Paro",
   "vitals": {
    "Her": "37.1 °C, SpO₂ 97%",
    "Father": "37.4 °C, SpO₂ 88%",
    "Father RR": "31",
    "Smoker": "no"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The old man has pneumonia without fever."
   },
   "objectives": [
    {
     "t": "Judge a cough well",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the sicker patient",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use antibiotics wisely",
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
   "intro": "<p>She wants a <b>third antibiotic</b>. The ill person is <b>beside her</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Her: days, fever, breath, blood, asthma, tablets, contacts, whoop. Father: eating, confusion, breath",
       "a": "<b>Her: began with a cold, no fever or blood, no pressure tablets, sleep disturbed. Father: ill for 3 days, not eating, muddled since last night.</b>",
       "k": "key",
       "min": 1,
       "why": "A cough after a cold for up to 3–4 weeks is normal; new confusion in an old man is a danger sign.",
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
       "t": "Both: temperature, pulse, breathing rate, chest, oxygen, mind",
       "a": "<b>Her: pulse 78, RR 16, scattered wheeze. Father: pulse 112, RR 31, crackles at the right base, SpO₂ 88%, BP 98/58, muddled.</b>",
       "k": "key",
       "min": 1,
       "why": "Her signs are all safe; his breathing, oxygen, pressure and mind are all unsafe.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Her: no test",
       "tier": 1,
       "tat": 1,
       "a": "<b>None needed.</b>",
       "k": "key",
       "why": "No danger sign means no X-ray and no blood test.",
       "sec": "invest"
      },
      {
       "t": "Father: chest X-ray, urea, glucose, culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Right lower shadow; urea 48 mg/dL (8 mmol/L); glucose 118.</b>",
       "k": "key",
       "why": "CURB-65: confusion 1, urea 1, RR 30 or more 1, BP 60 or below 1, age 1 = 5: severe.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who first",
     "q": "Whom do you treat first?",
     "sec": "ddx",
     "teach": "Pneumonia clues: pulse > 100, RR > 24, focal crackles, low oxygen, confusion in older people, even without fever.",
     "options": [
      {
       "t": "The father: oxygen now and transfer to hospital",
       "ok": true,
       "why": "He has five danger signs, and no fever to warn you.",
       "ref": "Bronchitis chapter, differential"
      },
      {
       "t": "The daughter, as she asked first",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She is well, and safe to wait."
      },
      {
       "t": "Both the same: antibiotics and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The father could die tonight."
      },
      {
       "t": "He has no fever, so he is well",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Old people often have pneumonia without fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Father's drugs",
     "q": "What does he need before transfer?",
     "sec": "ddx",
     "teach": "Severe pneumonia: ceftriaxone 1–2 g IV + macrolide or doxycycline, oxygen 92–96%, fluid 500 mL, transfer. (STANDARD)",
     "options": [
      {
       "t": "Oxygen, ceftriaxone 2 g IV with doxycycline, a fluid bolus, and transfer with an escort",
       "ok": true,
       "why": "The first dose must not wait for the hospital.",
       "ref": "STANDARD (not in chapter): severe pneumonia"
      },
      {
       "t": "Amoxicillin tablets and review in 3 days",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "His CURB-65 score is 5: severe."
      },
      {
       "t": "Codeine syrup",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It slows his breathing further."
      },
      {
       "t": "Transfer without treatment",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "An hour matters in sepsis."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her request",
     "q": "She wants 'the strong one'. What do you say?",
     "sec": "manage",
     "teach": "Acute bronchitis: usually viral; 3–4 weeks; antibiotics shorten by about half a day (STANDARD). Yellow ≠ bacteria. Honey, paracetamol, no smoke.",
     "options": [
      {
       "t": "Coughs like this last 3–4 weeks; a third antibiotic will not help; honey, fluids and paracetamol",
       "ok": true,
       "why": "It is honest, and gives her a plan.",
       "ref": "Bronchitis chapter, management 1–2"
      },
      {
       "t": "Levofloxacin to satisfy her",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It breeds resistance and can injure tendons."
      },
      {
       "t": "Prednisolone",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It does not help without asthma."
      },
      {
       "t": "It is nothing; go home",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It ends her trust in the clinic."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Return",
     "multi": true,
     "q": "When should she come back? Select all.",
     "sec": "manage",
     "teach": "Cough > 3–4 weeks, breathless, fever returns, blood, weight loss. In Bhutan: cough ≥ 2 weeks → sputum for TB (STANDARD, national rule).",
     "options": [
      {
       "t": "Cough lasting over 3–4 weeks, breathlessness, blood or returning fever",
       "ok": true,
       "why": "These need an X-ray and more thought.",
       "ref": "Bronchitis chapter, management 1"
      },
      {
       "t": "At two weeks of cough: sputum test for TB",
       "ok": true,
       "why": "Bhutan tests a cough of 2 weeks or more.",
       "ref": "STANDARD (not in chapter): national TB screening"
      },
      {
       "t": "Every day for an injection",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "She does not need any injection."
      },
      {
       "t": "Never, as it always clears",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A few coughs are something else."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another cough",
     "scene": "<p>Next: a <b>58-year-old</b> man has had a dry tickling cough for 2 months, with no sputum. He started <b>enalapril</b> 10 weeks ago. His chest X-ray and TB test are normal.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "ACE-inhibitor cough: stop, change to losartan; settles in 1–4 weeks (up to 3 months). (STANDARD)",
     "options": [
      {
       "t": "Change enalapril to losartan and review in 4 weeks",
       "ok": true,
       "why": "A dry cough affects about one in ten on this drug.",
       "ref": "STANDARD (not in chapter): ACE inhibitor cough"
      },
      {
       "t": "A third antibiotic",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "There is no infection to treat."
      },
      {
       "t": "Codeine for months",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It only hides a drug side effect."
      },
      {
       "t": "Stop all pressure drugs",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "His pressure still needs treatment."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Look at everyone in the room.</b> The quiet one may be the sick one.</li><li>No fever does not exclude pneumonia in the old: count breaths, check mind and oxygen.</li><li>Bronchitis: 3–4 weeks, no antibiotic.</li><li>Cough 2 weeks: TB test. Dry cough on enalapril: change it.</li></ul>"
  });
})();
