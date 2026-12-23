/* Clinical Quest cases, set 440 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: serious infections.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sepsis-72-confused-afebrile-lungs-wet-fluid-stop",
   "chapter": "sepsis-adult",
   "chapterTitle": "Sepsis & Septic Shock — Adults",
   "title": "No fever, just confused",
   "teaser": "A 72-year-old woman from Trashi Yangtse is 'just confused from old age'. She has passed little urine and has no fever. She has had 2 litres of saline, and her blood pressure is 82/44. She has now started to cough and needs oxygen. The plan says 'finish 30 mL/kg before any vasopressor'.",
   "specialty": "Emergency / Critical care",
   "hue": 5,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Know When to Stop",
   "diagnosis": "Septic shock from a urinary source, with fluid overload starting",
   "patient": "Woman, 72 (70 kg)",
   "setting": "Emergency department, Mongar",
   "vitals": {
    "Temp": "36.2 °C",
    "BP": "82/44 (MAP 57)",
    "Pulse": "124",
    "RR": "30",
    "SpO2": "89%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each hour of low pressure costs kidneys, brain and life."
   },
   "objectives": [
    {
     "t": "Recognise sepsis without fever",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Balance fluid and pressor",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the source",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its severity."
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
   "intro": "<p><b>New confusion</b> without fever; MAP <b>57</b> after 2 litres; now <b>wet lungs</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, urine, cough, belly, falls, drugs, usual mind, allergy",
       "a": "<b>Confused since yesterday, sharp before; burning urine 4 days ago; cough only since the fluids; no belly pain; no allergy; takes amlodipine.</b>",
       "k": "key",
       "min": 1,
       "why": "New confusion is a sign of organ failure; cough after fluid suggests overload rather than pneumonia.",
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
       "t": "Skin, capillary refill, lungs, JVP, renal angle, belly, wounds, neck",
       "a": "<b>Mottled knees; refill 5 s; new crackles at both bases; right renal angle tender; belly soft; neck supple.</b>",
       "k": "key",
       "min": 1,
       "why": "Mottling shows shock; new crackles after fluid mean stop; the renal angle shows the source.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, gas, creatinine, CBC, glucose",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lactate 5.4; creatinine 2.4 (was 0.9); WBC 22,000; platelets 96,000; glucose 130.</b>",
       "k": "key",
       "why": "Several organs are failing, and low glucose is excluded.",
       "sec": "invest"
      },
      {
       "t": "Two blood cultures, urine, ECG, bedside ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Urine full of pus cells; ECG sinus; right kidney hydronephrotic with a stone; B-lines in both lungs.</b>",
       "k": "key",
       "why": "A blocked infected kidney needs drainage; B-lines mean that the lungs are wet.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sepsis?",
     "q": "She has no fever. Is it sepsis?",
     "sec": "populations",
     "teach": "Older adults: fever may be absent; confusion or falls may be the only sign. Organ failure: confusion, MAP < 65, lactate, creatinine, platelets.",
     "options": [
      {
       "t": "Yes: septic shock, with confusion as the first sign",
       "ok": true,
       "why": "Infected urine with failing brain, kidneys and circulation.",
       "ref": "Sepsis chapter, older adults"
      },
      {
       "t": "No: sepsis needs a fever",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Older people often have no fever, so its absence proves nothing."
      },
      {
       "t": "Dementia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She was sharp two days ago."
      },
      {
       "t": "Heart attack",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The ECG is normal, and the source is clear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid or pressor",
     "q": "She has had 2 litres. 30 mL/kg would be 2.1 litres. MAP is 57 with new crackles. What now?",
     "sec": "manage",
     "teach": "Stop fluid if SpO₂ falls, crackles appear or B-lines spread. Vasopressor if MAP stays under 65 during or after fluids; do not wait for the full 30 mL/kg.",
     "options": [
      {
       "t": "Stop boluses and start noradrenaline now",
       "ok": true,
       "why": "She has wet lungs and still has low pressure.",
       "ref": "Sepsis chapter, sections A and B"
      },
      {
       "t": "Give two more litres",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "This would drown her lungs."
      },
      {
       "t": "Furosemide 80 mg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It drops the pressure further in shock."
      },
      {
       "t": "Wait an hour to see if it rises",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Every hour of MAP 57 injures the kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressor details",
     "q": "How do you give noradrenaline in Mongar? She has only a good vein at the elbow.",
     "sec": "manage",
     "teach": "Noradrenaline 0.05–0.1 µg/kg/min: 70 kg = 3.5–7 µg/min. Single strength 80 µg/mL peripherally, in a large vein above the antecubital fossa. MAP target 60–65 at 65 or older.",
     "options": [
      {
       "t": "0.05–0.1 µg/kg/min of single strength through a large upper-arm vein; MAP target 60–65",
       "ok": true,
       "why": "It can start peripherally, with no wait for a central line.",
       "ref": "Sepsis chapter, section C"
      },
      {
       "t": "Wait for a central line",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "This delays pressure for hours."
      },
      {
       "t": "1 µg/kg/min to begin",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the starting dose."
      },
      {
       "t": "Dopamine to protect the kidneys",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Low-dose dopamine does not protect kidneys and causes arrhythmia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic and source",
     "multi": true,
     "q": "What else must happen? Select all.",
     "sec": "manage",
     "teach": "Antibiotics within 1 hour in shock. Drain an infected, obstructed kidney urgently (STANDARD). Repeat lactate at 2–4 h. Hydrocortisone 50 mg 6-hourly if noradrenaline ≥ 0.25 µg/kg/min for ≥ 4 h.",
     "options": [
      {
       "t": "Ceftriaxone 2 g IV now, after cultures",
       "ok": true,
       "why": "The first-line community drug is given within the hour.",
       "ref": "Sepsis chapter, section A and drugs"
      },
      {
       "t": "Urgent drainage of the blocked kidney (stent or nephrostomy)",
       "ok": true,
       "why": "Antibiotics cannot clear pus behind a stone.",
       "ref": "STANDARD (not in chapter): infected obstructed kidney"
      },
      {
       "t": "Repeat lactate in 2–4 hours and follow urine output",
       "ok": true,
       "why": "This shows whether treatment is working.",
       "ref": "Sepsis chapter, tests"
      },
      {
       "t": "Gentamicin 7 mg/kg daily for a week",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Her creatinine is 2.4, and it can destroy her kidneys."
      },
      {
       "t": "Wait for the urine culture before any antibiotic",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Two days of delay would be fatal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six hours later",
     "q": "MAP is 62, lactate 2.4, urine 45 mL/h, noradrenaline 0.08. What is right?",
     "sec": "manage",
     "teach": "MAP 60–65 is acceptable at 65 or older. Urine > 0.5 mL/kg/h (35 mL/h). Falling lactate. No steroid below 0.25 µg/kg/min. De-escalate by culture.",
     "options": [
      {
       "t": "Continue: she is meeting her targets; no steroid needed; adjust the antibiotic to the culture",
       "ok": true,
       "why": "Pressure, urine and lactate are all on target.",
       "ref": "Sepsis chapter, sections B and C"
      },
      {
       "t": "Raise MAP to 85",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Higher targets give no benefit and more arrhythmia."
      },
      {
       "t": "Give 30 mL/kg again",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Her lungs were wet, and she is well perfused."
      },
      {
       "t": "Stop noradrenaline at once",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Pressure would fall, so it is weaned slowly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New confusion in an older person = sepsis until excluded</b>, even without fever.</li><li>Crackles or falling SpO₂ after fluid: <b>stop fluid, start noradrenaline</b>, even through a peripheral vein.</li><li>Antibiotic within 1 hour; drain a blocked infected kidney.</li><li>Over 65: MAP 60–65 is enough. Follow lactate and urine.</li></ul>"
  });

  add({
   "id": "meningitis-diabetic-62-listeria-lp-before-antibiotic",
   "chapter": "meningitis-adult",
   "chapterTitle": "Meningitis & Encephalitis — Adults",
   "title": "Wait for the lumbar puncture",
   "teaser": "A 62-year-old man with diabetes from Punakha has had fever and headache for a day, and is confused. The team decides to hold antibiotics 'until after the CT and lumbar puncture'. The CT queue is two hours.",
   "specialty": "Medicine / Neurology",
   "hue": 275,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Antibiotics Do Not Queue",
   "diagnosis": "Bacterial meningitis (Listeria) in an older diabetic man",
   "patient": "Man, 62 (70 kg)",
   "setting": "Emergency department, JDWNRH",
   "vitals": {
    "Temp": "39.1 °C",
    "GCS": "12",
    "BP": "118/70",
    "Glucose": "284 mg/dL"
   },
   "start": 55,
   "target": 126,
   "decay": {
    "grace": 126,
    "every": 5,
    "drop": 3,
    "why": "Each hour of delay raises death and brain damage."
   },
   "objectives": [
    {
     "t": "Treat before testing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Cover the right bacteria",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Read the result",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its severity."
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
   "intro": "<p>Fever, headache and <b>confusion</b>; antibiotics <b>on hold for a CT</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, rash, travel, forest or fields, ear infection, head injury, TB, food, allergy, HIV",
       "a": "<b>1 day; no rash; no malaria travel; no eschar risk; no ear pain; eats home-made soft cheese (datshi) from raw milk; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Raw dairy, age over 50 and diabetes all raise the risk of Listeria.",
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
       "t": "Neck, Kernig, rash under a glass, fundi, limbs, eschar, ears",
       "a": "<b>Neck stiff; Kernig negative; no rash or eschar; discs sharp; no weakness; ears clear.</b>",
       "k": "key",
       "min": 1,
       "why": "A negative Kernig does not exclude meningitis; GCS 12 is a reason for CT before puncture.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures, CBC, sodium, clotting; malaria RDT, scrub typhus IgM, HIV",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cultures taken; WBC 19,000; Na 129; clotting normal; other tests negative.</b>",
       "k": "key",
       "why": "Cultures take 2 minutes; low sodium is common; local mimics are excluded.",
       "sec": "invest"
      },
      {
       "t": "CT head, then lumbar puncture",
       "tier": 2,
       "tat": 120,
       "a": "<b>CT: no mass. CSF: 900 cells (60% neutrophils), protein 220 mg/dL, glucose 60 with blood 284; Gram: short gram-positive rods.</b>",
       "k": "key",
       "why": "CSF glucose is only 21% of blood glucose; gram-positive rods mean Listeria.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First ten minutes",
     "q": "The CT is 2 hours away. What do you do?",
     "sec": "manage",
     "teach": "Blood cultures, then dexamethasone 10 mg IV with or just before the first antibiotic. Never delay antibiotics for CT or LP.",
     "options": [
      {
       "t": "Blood cultures, dexamethasone 10 mg IV and antibiotics now, before CT",
       "ok": true,
       "why": "CSF still shows cells and often bacteria hours later.",
       "ref": "Meningitis chapter, section A"
      },
      {
       "t": "Wait for the lumbar puncture",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Two hours of delay costs lives."
      },
      {
       "t": "Lumbar puncture now, without CT",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "GCS 12 and confusion call for imaging first."
      },
      {
       "t": "Oral antibiotic in the meantime",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It cannot reach treatment levels in the CSF."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which antibiotics",
     "q": "Which antibiotics for this man of 62 with diabetes?",
     "sec": "manage",
     "teach": "Ceftriaxone 2 g IV 12-hourly. Add ampicillin 2 g IV 4-hourly if over 50, pregnant, diabetic, alcohol-dependent or immunosuppressed: ceftriaxone does not cover Listeria.",
     "options": [
      {
       "t": "Ceftriaxone 2 g 12-hourly plus ampicillin 2 g 4-hourly",
       "ok": true,
       "why": "Age and diabetes both add Listeria cover.",
       "ref": "Meningitis chapter, section A"
      },
      {
       "t": "Ceftriaxone 2 g once daily",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is half the meningitis dose, and leaves out Listeria."
      },
      {
       "t": "Ceftriaxone alone, 12-hourly",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Listeria is naturally resistant to it."
      },
      {
       "t": "Ampicillin 500 mg 8-hourly",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is an eighth of the daily dose he needs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read the CSF",
     "q": "A colleague says, 'CSF glucose 60 is normal.' What do you say?",
     "sec": "invest",
     "teach": "Compare with blood glucose: 60 ÷ 284 = 0.21. Under 0.4 is low (STANDARD). Diabetes hides a low CSF glucose.",
     "options": [
      {
       "t": "It is low: only 21% of his blood glucose, which fits bacteria",
       "ok": true,
       "why": "The ratio matters, so both are sent together.",
       "ref": "Meningitis chapter, tests; ratio STANDARD"
      },
      {
       "t": "Normal, so viral meningitis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Viral CSF has a normal ratio and mostly lymphocytes."
      },
      {
       "t": "Normal, so stop the antibiotics",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The Gram stain shows bacteria."
      },
      {
       "t": "The laboratory made a mistake",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The value fits once blood glucose is compared."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Listeria",
     "multi": true,
     "q": "Culture confirms Listeria. What changes? Select all.",
     "sec": "manage",
     "teach": "Listeria: ampicillin 2 g 4-hourly for 21 days (± gentamicin, specialist). Stop dexamethasone once a cause other than pneumococcus or Hib is confirmed. Stop ceftriaxone.",
     "options": [
      {
       "t": "Ampicillin 2 g 4-hourly for 21 days",
       "ok": true,
       "why": "It is the drug of choice, and the course is long.",
       "ref": "Meningitis chapter, section B"
      },
      {
       "t": "Stop dexamethasone",
       "ok": true,
       "why": "It is continued only for pneumococcal or unknown cause.",
       "ref": "Meningitis chapter, section B"
      },
      {
       "t": "Stop all antibiotics at 7 days",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Seven days suits meningococcus, not Listeria."
      },
      {
       "t": "Ciprofloxacin for all his family",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Listeria comes from food, so contacts do not need it."
      },
      {
       "t": "Switch to ceftriaxone alone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Listeria is resistant to it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Young recruit",
     "scene": "<p>Next: a 20-year-old army recruit has meningitis with a rash that <b>does not fade under a glass</b>. His barrack mate, and the doctor who intubated him, ask what they need.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Meningococcal contacts: single-dose ciprofloxacin 500 mg (or ceftriaxone 250 mg IM in pregnancy) for household-type contacts and staff exposed to secretions; notify. Dose STANDARD.",
     "options": [
      {
       "t": "Ciprofloxacin 500 mg once for close contacts and the intubating doctor, and notify public health",
       "ok": true,
       "why": "Shared rooms and airway secretions carry the bacteria.",
       "ref": "Meningitis chapter, populations; adult dose STANDARD"
      },
      {
       "t": "Everyone in the hospital",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Brief contact carries very little risk."
      },
      {
       "t": "Nobody; watch for symptoms",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Contacts have a high risk in the first days."
      },
      {
       "t": "Only vaccinate",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Vaccine takes days to protect, so antibiotics come first."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Suspect meningitis: cultures, dexamethasone, antibiotics, then CT and LP.</b></li><li>Over 50, diabetic, pregnant or drinking: add <b>ampicillin</b> for Listeria.</li><li>Compare CSF glucose with blood glucose.</li><li>Listeria: 21 days, stop the steroid. Meningococcus: treat close contacts.</li></ul>"
  });

  add({
   "id": "leprosy-numb-patch-tinea-cream-reaction-ulnar",
   "chapter": "leprosy",
   "chapterTitle": "Leprosy (Hansen disease) — all ages",
   "title": "The patch that does not itch",
   "teaser": "A 31-year-old woodcarver from Trashiyangtse has pale patches that have not improved with a year of antifungal cream. They do not itch. He burned his hand on a stove last month and did not feel it. His wife fears that he will infect their children.",
   "specialty": "Dermatology",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Test the Touch",
   "diagnosis": "Multibacillary leprosy, later with a nerve reaction",
   "patient": "Man, 31 (60 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "72",
    "Patches": "8",
    "Sensation": "lost"
   },
   "start": 55,
   "target": 126,
   "decay": {
    "grace": 126,
    "every": 5,
    "drop": 3,
    "why": "Nerve damage becomes permanent when treatment is late."
   },
   "objectives": [
    {
     "t": "Prove it at the bedside",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the right type",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the nerves",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its severity."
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
   "intro": "<p><b>Eight pale, non-itchy patches</b> that are <b>numb</b>, and a painless burn.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Duration, itch, burns, weakness, contacts, TB symptoms, G6PD, treatment before",
       "a": "<b>2 years; no itch; painless burns; ring finger weak; an uncle had 'numb disease'; no cough or fever; creams for a year.</b>",
       "k": "key",
       "min": 1,
       "why": "Numbness and a family contact point to leprosy; TB symptoms must be asked about before rifampicin.",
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
       "t": "Touch and pin in the patch, nerves at elbow and knee, hands, eyes, feet",
       "a": "<b>Patches feel no touch; right ulnar nerve thick and not tender; early claw of the little finger; eyes close well; no foot ulcer.</b>",
       "k": "key",
       "min": 1,
       "why": "Loss of feeling in a patch with a thick nerve is diagnostic; tinea and vitiligo keep feeling.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Slit-skin smear (ear lobe, forehead, two patches)",
       "tier": 2,
       "tat": 120,
       "a": "<b>Acid-fast bacilli present.</b>",
       "k": "key",
       "why": "A positive smear means multibacillary disease.",
       "sec": "invest"
      },
      {
       "t": "CBC, G6PD, liver tests, chest X-ray",
       "tier": 1,
       "tat": 120,
       "a": "<b>Hb 13.8; G6PD normal; liver normal; X-ray clear.</b>",
       "k": "key",
       "why": "Dapsone causes haemolysis in G6PD deficiency, and rifampicin alone in hidden TB breeds resistance.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Pale or red patches with lost sensation + thickened nerve + smear. Fungus and vitiligo keep normal sensation.",
     "options": [
      {
       "t": "Leprosy",
       "ok": true,
       "why": "Numb patches with a thick ulnar nerve.",
       "ref": "Leprosy chapter, presentation"
      },
      {
       "t": "Tinea; a stronger antifungal",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Tinea itches, has a scaly edge and normal feeling."
      },
      {
       "t": "Vitiligo",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Vitiligo is chalk-white with normal feeling."
      },
      {
       "t": "Diabetic neuropathy",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It does not cause numb patches with thick nerves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Type and drugs",
     "q": "Eight patches and a positive smear. Which treatment?",
     "sec": "manage",
     "teach": "MB = more than 5 patches or positive smear (WHO). MDT for 12 months: monthly supervised rifampicin 600 mg + clofazimine 300 mg; daily dapsone 100 mg + clofazimine 50 mg. PB: same drugs, 6 months.",
     "options": [
      {
       "t": "Multibacillary: rifampicin 600 mg and clofazimine 300 mg monthly, with dapsone 100 mg and clofazimine 50 mg daily, for 12 months",
       "ok": true,
       "why": "Over 5 patches, or any positive smear, is multibacillary.",
       "ref": "Leprosy chapter, section 1; patch count STANDARD (WHO)"
      },
      {
       "t": "The same drugs for 6 months",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Six months is for paucibacillary disease."
      },
      {
       "t": "Dapsone alone for life",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "One drug alone breeds resistance."
      },
      {
       "t": "Rifampicin 600 mg every day",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Rifampicin is monthly here, and daily use alone breeds resistance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "What do you tell his wife? Select all.",
     "sec": "manage",
     "teach": "Not contagious once treatment starts. Examine the household. Single-dose rifampicin for contacts ≥ 2 years after excluding leprosy and TB.",
     "options": [
      {
       "t": "He is not contagious once treatment has started; he stays home and keeps working",
       "ok": true,
       "why": "Isolation is cruel and not needed.",
       "ref": "Leprosy chapter, section 3"
      },
      {
       "t": "Examine the wife and children, and offer single-dose rifampicin after excluding leprosy and TB",
       "ok": true,
       "why": "It lowers the risk for household contacts.",
       "ref": "Leprosy chapter, section 3"
      },
      {
       "t": "Clofazimine darkens the skin and rifampicin turns urine red; both are harmless",
       "ok": true,
       "why": "Knowing this stops him from quitting.",
       "ref": "Leprosy chapter, drugs"
      },
      {
       "t": "He should sleep in another house for 12 months",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "This causes stigma with no benefit."
      },
      {
       "t": "Burn his bedding",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It is not spread by bedding, and burning adds shame."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Month four",
     "scene": "<p>In month 4 his patches become red and swollen. His <b>elbow nerve is very painful</b>, and his hand is suddenly weaker. He thinks that the medicine is harming him.</p>",
     "q": "What do you do?",
     "sec": "complications",
     "teach": "Type 1 (reversal) reaction with neuritis: prednisolone at once (40–60 mg daily, tapered over months; STANDARD), continue MDT, rest the limb. It is an emergency for the nerve.",
     "options": [
      {
       "t": "Start prednisolone today, continue MDT, splint the arm, refer urgently",
       "ok": true,
       "why": "The nerve can be saved only in the first days to weeks.",
       "ref": "Leprosy chapter, complications and drugs; dose STANDARD"
      },
      {
       "t": "Stop MDT",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The reaction is immune, not a drug injury, and MDT must continue."
      },
      {
       "t": "Relapse: start again with new drugs",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "A relapse is slow, without a sudden painful nerve."
      },
      {
       "t": "Ibuprofen, and review in a month",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The hand could be paralysed for life by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hands and feet",
     "q": "How does he protect his hands and feet, as a woodcarver?",
     "sec": "manage",
     "teach": "Look at hands and feet daily, soak and oil dry skin, tools with thick handles, gloves near the stove, proper shoes, early care of ulcers, eye checks.",
     "options": [
      {
       "t": "Daily checks, soak and oil, thick-handled tools, gloves at the stove, good shoes, early wound care",
       "ok": true,
       "why": "Painless injury, not the germ, causes deformity.",
       "ref": "Leprosy chapter, section 2"
      },
      {
       "t": "Stop work for ever",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "With protection he can continue working."
      },
      {
       "t": "Walk barefoot to feel the ground",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "He cannot feel it, so he would injure his feet."
      },
      {
       "t": "Test hot water with the affected hand",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He would burn himself again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A pale patch that cannot feel = leprosy</b>, not fungus.</li><li>More than 5 patches or a positive smear: MDT for 12 months.</li><li>Not contagious after treatment starts. Examine the family.</li><li><b>Sudden painful nerve or new weakness: steroid today</b>, continue MDT.</li></ul>"
  });

  add({
   "id": "hiv-crypto-meningitis-same-day-art-harm",
   "chapter": "hiv-adult",
   "chapterTitle": "HIV Infection and ART — Adults and Adolescents",
   "title": "Start HIV tablets today, or wait?",
   "teaser": "A 38-year-old lorry driver from Phuentsholing has just tested positive for HIV. His CD4 is 42. He has had a headache for three weeks and his vision is blurred. The team wants to be fast and start TLD this afternoon, 'as the guideline says same day'.",
   "specialty": "Infectious disease",
   "hue": 150,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The One Time to Wait",
   "diagnosis": "Advanced HIV with cryptococcal meningitis",
   "patient": "Man, 38 (52 kg)",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "GCS": "14",
    "CD4": "42",
    "Weight": "−11 kg"
   },
   "start": 55,
   "target": 96,
   "decay": {
    "grace": 96,
    "every": 5,
    "drop": 3,
    "why": "The pressure in his head is rising each day."
   },
   "objectives": [
    {
     "t": "Screen before starting",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the meningitis",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Start HIV care correctly",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its severity."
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
   "intro": "<p>New HIV, <b>CD4 42</b>, <b>headache for 3 weeks</b>; same-day ART planned.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Headache, vision, vomiting, cough, night sweats, diarrhoea, drugs, wife, children",
       "a": "<b>Headache worse lying down; double vision; vomits in the morning; no cough; night sweats; wife pregnant, not tested.</b>",
       "k": "key",
       "min": 1,
       "why": "Morning vomiting and double vision mean raised pressure; his pregnant wife needs a test today.",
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
       "t": "Neck, fundi, sixth nerve, focal signs, mouth, nodes, skin",
       "a": "<b>Neck only mildly stiff; swollen discs; left eye does not turn outward; oral thrush; no focal weakness; umbilicated spots on the face.</b>",
       "k": "key",
       "min": 1,
       "why": "Little neck stiffness is typical; a sixth nerve palsy fits raised pressure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Serum CrAg, TB urine LF-LAM, hepatitis B, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>CrAg positive; LF-LAM negative; HBsAg negative; creatinine 0.9.</b>",
       "k": "key",
       "why": "A CrAg is needed at CD4 under 100, and a positive one requires a lumbar puncture.",
       "sec": "invest"
      },
      {
       "t": "CT head, then lumbar puncture with pressure",
       "tier": 2,
       "tat": 90,
       "a": "<b>CT: no mass. Opening pressure 38 cm H₂O; CSF CrAg positive; Xpert negative.</b>",
       "k": "key",
       "why": "Pressure over 25 needs drainage; TB meningitis is less likely.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Start today?",
     "q": "Same-day ART for him?",
     "sec": "manage",
     "teach": "Rapid ART for everyone EXCEPT meningitis. Cryptococcal: defer 4–6 weeks after antifungals start. TB meningitis: defer 4–8 weeks.",
     "options": [
      {
       "t": "No: treat cryptococcal meningitis first; ART after 4–6 weeks",
       "ok": true,
       "why": "Immediate ART in this disease increases deaths.",
       "ref": "HIV chapter, section B"
      },
      {
       "t": "Yes, today",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The recovering immune system can swell his brain fatally."
      },
      {
       "t": "Yes, but at half dose",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Half dose breeds resistance and still risks brain swelling."
      },
      {
       "t": "Never, as he is too ill",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He needs ART soon, at the right time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "Opening pressure is 38 cm H₂O. What do you do about it?",
     "sec": "manage",
     "teach": "Therapeutic lumbar puncture: drain to under 20 cm H₂O or halve it, at most 20–30 mL, repeat daily while high (STANDARD). Not steroids, mannitol or acetazolamide.",
     "options": [
      {
       "t": "Drain CSF until under 20 cm H₂O, and repeat daily while pressure is high",
       "ok": true,
       "why": "Pressure is what blinds and kills early.",
       "ref": "HIV chapter; meningitis chapter, table; volumes STANDARD"
      },
      {
       "t": "Dexamethasone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Steroids increase deaths in cryptococcal meningitis."
      },
      {
       "t": "Mannitol every 6 hours",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It does not work in this kind of raised pressure."
      },
      {
       "t": "Do not repeat the puncture; it is dangerous",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "CT shows no mass, and drainage saves life."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antifungal",
     "q": "Which antifungal plan?",
     "sec": "manage",
     "teach": "Induction: amphotericin + flucytosine (or fluconazole) by a specialist; consolidation and maintenance with fluconazole. Pre-emptive fluconazole 800 mg is only for CrAg-positive WITHOUT meningitis.",
     "options": [
      {
       "t": "Refer for amphotericin with flucytosine or fluconazole, then fluconazole for months",
       "ok": true,
       "why": "Meningitis needs strong induction treatment.",
       "ref": "Meningitis chapter, organisms; HIV chapter, section C"
      },
      {
       "t": "Fluconazole 200 mg daily alone",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is the maintenance dose, too weak for meningitis."
      },
      {
       "t": "Fluconazole 800 mg at home",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is for a positive CrAg without meningitis."
      },
      {
       "t": "Ceftriaxone for 14 days",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Antibiotics do not kill this fungus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Meanwhile",
     "multi": true,
     "q": "What else should be started now? Select all.",
     "sec": "manage",
     "teach": "Co-trimoxazole 960 mg daily (CD4 < 350). Test partner and children; pregnant wife today. TB screening at each visit; TB preventive therapy only once active TB is excluded.",
     "options": [
      {
       "t": "Co-trimoxazole 960 mg once daily",
       "ok": true,
       "why": "His CD4 of 42 is far below the 350 limit.",
       "ref": "HIV chapter, section D"
      },
      {
       "t": "Test his pregnant wife today, with consent and confidentiality",
       "ok": true,
       "why": "If positive, TLD now protects her and the baby.",
       "ref": "HIV chapter, populations"
      },
      {
       "t": "TB preventive therapy today, whatever his symptoms",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "He has night sweats and weight loss, so active TB must be excluded first."
      },
      {
       "t": "Tell his employer",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This breaks confidentiality."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week five",
     "scene": "<p>He has recovered. TLD starts in week 5. In week 8 his sputum Xpert is <b>positive for TB</b>, rifampicin-sensitive.</p>",
     "q": "What changes in his HIV treatment?",
     "sec": "manage",
     "teach": "Rifampicin lowers dolutegravir: DTG 50 mg twice daily during rifampicin and for 2 weeks after. TLD + an extra DTG 50 mg 12 hours later. Do not stop ART.",
     "options": [
      {
       "t": "Start TB treatment and add dolutegravir 50 mg 12 hours after TLD, until 2 weeks after rifampicin",
       "ok": true,
       "why": "Rifampicin halves the dolutegravir level.",
       "ref": "HIV chapter, section B and drugs"
      },
      {
       "t": "Continue TLD unchanged",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Low levels would let resistance grow."
      },
      {
       "t": "Stop TLD until TB is cured",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Stopping for 6 months at a low CD4 could kill him."
      },
      {
       "t": "Two TLD tablets at once each day",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This doubles tenofovir and harms the kidneys."
      }
     ]
    }
   ],
   "debrief": "<ul><li>CD4 under 100: <b>CrAg before ART</b>. Headache: lumbar puncture.</li><li><b>Meningitis is the exception to same-day ART</b>: cryptococcal 4–6 weeks, TB 4–8 weeks.</li><li>Drain the pressure daily; no steroids.</li><li>With rifampicin: dolutegravir twice daily. Test the partner, today if pregnant.</li></ul>"
  });

  add({
   "id": "syphilis-pregnant-allergy-label-fever-6h",
   "chapter": "syphilis",
   "chapterTitle": "Syphilis",
   "title": "Allergic to penicillin, she thinks",
   "teaser": "A woman of 27, 22 weeks pregnant, has a syphilis test that is positive in antenatal clinic. She feels well. Her card says 'penicillin allergy', so the clinic prescribed erythromycin. Her husband had a painless sore eight months ago. Her status two years ago was negative.",
   "specialty": "Obstetrics / Infectious disease",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Only Penicillin Reaches the Baby",
   "diagnosis": "Early latent syphilis in pregnancy",
   "patient": "Woman, 27, 22 weeks pregnant (58 kg)",
   "setting": "Antenatal clinic, Phuentsholing",
   "vitals": {
    "BP": "112/70",
    "Pulse": "82",
    "Temp": "36.8 °C",
    "Fetal": "heart 148"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Untreated, the baby may be stillborn or born infected."
   },
   "objectives": [
    {
     "t": "Stage it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give what works",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect baby and partner",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or its severity."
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
   "intro": "<p>Positive syphilis test at <b>22 weeks</b>; labelled <b>penicillin-allergic</b>; given <b>erythromycin</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Allergy details, sores, rash, headache, hearing, vision, partner, past tests and treatment",
       "a": "<b>'Allergy': stomach upset after amoxicillin, no rash or swelling; faint body rash 5 months ago; no headache, eye or ear symptoms; never treated.</b>",
       "k": "key",
       "min": 1,
       "why": "An upset stomach is not an allergy; the rash 5 months ago dates the infection to under a year.",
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
       "t": "Skin, palms, mouth, genitals, nodes, nerves, fundal height",
       "a": "<b>No rash, sores or warts now; nodes normal; neurology, eyes and hearing normal; fundus fits dates.</b>",
       "k": "key",
       "min": 1,
       "why": "No signs now makes it latent; normal nerves, eyes and ears exclude neurosyphilis at the bedside.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "RPR titre and treponemal test, HIV, hepatitis B",
       "tier": 1,
       "tat": 40,
       "a": "<b>RPR 1:64; TPHA positive; HIV negative; HBsAg negative.</b>",
       "k": "key",
       "why": "Both positive with a high titre means active infection; all patients need HIV and hepatitis B tests.",
       "sec": "invest"
      },
      {
       "t": "Fetal ultrasound",
       "tier": 1,
       "tat": 40,
       "a": "<b>Normal growth; liver and placenta normal; no fluid.</b>",
       "k": "key",
       "why": "After 20 weeks ultrasound looks for signs of fetal infection.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stage",
     "q": "What stage is this?",
     "sec": "presentation",
     "teach": "Early latent: no signs, infected within a year (WHO: 2 years). Late latent or unknown duration: 3 weekly doses. Here the rash 5 months ago dates it.",
     "options": [
      {
       "t": "Early latent syphilis",
       "ok": true,
       "why": "No signs now, a rash 5 months ago, and a partner's sore 8 months ago.",
       "ref": "Syphilis chapter, presentation"
      },
      {
       "t": "Old, cured syphilis",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "RPR 1:64 with no treatment is active."
      },
      {
       "t": "A false positive of pregnancy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The treponemal test is positive too, and the titre is high."
      },
      {
       "t": "Neurosyphilis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "There are no nerve, eye or ear signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Which treatment?",
     "sec": "manage",
     "teach": "Early: benzathine penicillin 2.4 million units IM once (1.2 MU in each buttock). Some experts add a second dose a week later in pregnancy (CDC). Erythromycin does not treat the fetus.",
     "options": [
      {
       "t": "Benzathine penicillin 2.4 million units IM, 1.2 in each buttock; remove the false allergy label",
       "ok": true,
       "why": "Her 'allergy' was a stomach upset, and only penicillin treats the baby.",
       "ref": "Syphilis chapter, management"
      },
      {
       "t": "Continue erythromycin",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It does not reach the baby enough to cure."
      },
      {
       "t": "Doxycycline for 14 days",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Doxycycline is avoided in pregnancy."
      },
      {
       "t": "24 million units IM at once",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If truly allergic",
     "q": "What if she had had true anaphylaxis to penicillin?",
     "sec": "manage",
     "teach": "Pregnancy with true allergy: admit, desensitise, then give penicillin. No other drug is proven for the fetus.",
     "options": [
      {
       "t": "Admit, desensitise under monitoring, then give penicillin",
       "ok": true,
       "why": "Nothing else reliably protects the baby.",
       "ref": "Syphilis chapter, management (pregnancy)"
      },
      {
       "t": "Azithromycin 2 g",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Resistance is common, and it does not protect the fetus."
      },
      {
       "t": "Full-dose injection with adrenaline nearby",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This risks fatal anaphylaxis."
      },
      {
       "t": "Treat after birth",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The baby may be dead or damaged by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "That night",
     "scene": "<p>Eight hours after the injection she has <b>fever 38.9 °C, shivering and headache</b>, with some tightenings. No rash, wheeze or swelling.</p>",
     "q": "What is it, and what do you do?",
     "sec": "manage",
     "teach": "Jarisch–Herxheimer reaction 6–12 h after the first dose: paracetamol, fluids, reassurance. In pregnancy it may cause contractions: check fetal heart and tightenings. It is not an allergy.",
     "options": [
      {
       "t": "Jarisch–Herxheimer reaction: paracetamol, and check the fetal heart and contractions",
       "ok": true,
       "why": "The timing and absence of rash or wheeze fit.",
       "ref": "Syphilis chapter, management and populations"
      },
      {
       "t": "Penicillin allergy; adrenaline",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Allergy gives rash, swelling, wheeze or shock, usually within an hour."
      },
      {
       "t": "Record 'severe penicillin allergy'",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This false label would endanger her next pregnancy."
      },
      {
       "t": "Sepsis; gentamicin for 7 days",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The timing after the dose explains it, and gentamicin can harm the baby's hearing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow-up",
     "multi": true,
     "q": "What completes the care? Select all.",
     "sec": "manage",
     "teach": "Treat partners by stage; contacts within 90 days of early syphilis are treated even if negative. Follow RPR: a fourfold fall (1:64 → 1:16) shows response; TPHA stays positive. Assess the newborn.",
     "options": [
      {
       "t": "Test and treat her husband, and no sex until both are treated",
       "ok": true,
       "why": "Otherwise he will reinfect her before the birth.",
       "ref": "Syphilis chapter, partners"
      },
      {
       "t": "Follow the RPR; expect a fall to 1:16 or lower",
       "ok": true,
       "why": "A fourfold fall shows that treatment has worked.",
       "ref": "Syphilis chapter, tests; fourfold rule STANDARD"
      },
      {
       "t": "Tell the newborn team, and test the baby at birth",
       "ok": true,
       "why": "The baby is assessed by how well the mother was treated.",
       "ref": "Syphilis chapter, populations"
      },
      {
       "t": "Repeat TPHA monthly to prove cure",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "It stays positive for life."
      },
      {
       "t": "Nothing more; one injection was enough",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Reinfection and treatment failure would be missed."
      }
     ]
    }
   ],
   "debrief": "<ul><li>In pregnancy <b>only penicillin</b> treats the baby. Erythromycin does not.</li><li>Ask what the 'allergy' was. True allergy: admit and desensitise.</li><li>Fever 6–12 h after the first dose = Jarisch–Herxheimer; watch for contractions.</li><li>Treat the partner, follow RPR (fourfold fall), check the newborn.</li></ul>"
  });
})();
