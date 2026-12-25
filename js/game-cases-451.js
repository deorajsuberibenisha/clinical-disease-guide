/* Clinical Quest cases, set 451 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: vaccine diseases and brain fever.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "diphtheria-9y-membrane-swab-wait-heart-block-week2",
   "chapter": "diphtheria",
   "chapterTitle": "Diphtheria",
   "title": "The grey skin in his throat",
   "teaser": "A 9-year-old boy from a remote village in Lhuentse, never vaccinated, has a sore throat for three days with a grey membrane. The team treats tonsillitis with amoxicillin and waits for the swab. His neck is now as wide as his face.",
   "specialty": "Paediatrics / Infectious disease",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Toxin Runs Ahead",
   "diagnosis": "Respiratory diphtheria with bull neck, later heart block",
   "patient": "Boy, 9 (26 kg), unvaccinated",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.1 °C",
    "Pulse": "132",
    "SpO2": "95%",
    "Voice": "thick"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Toxin is binding to his heart and nerves each hour."
   },
   "objectives": [
    {
     "t": "Act on suspicion",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give antitoxin and guard the airway",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch the heart and contacts",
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
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p>A <b>grey membrane</b> that bleeds when touched, a <b>bull neck</b> and no vaccines.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vaccines, days, voice, breathing, choking on water, contacts, travel, antitoxin or horse serum before",
       "a": "<b>No vaccines; day 3; noisy at night; no choking yet; two sisters at home, one with a sore throat; never had horse serum.</b>",
       "k": "key",
       "min": 1,
       "why": "No vaccination is the main clue; the sick sister may be a second case.",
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
       "t": "Membrane, edge, neck, stridor, nose, palate movement, heart, skin sores",
       "a": "<b>Grey sheet over tonsils, palate and uvula, bleeds at the edge; neck very swollen; soft stridor when he cries; bloody nose; palate moves well.</b>",
       "k": "key",
       "min": 1,
       "why": "It spreads past the tonsils and bleeds: not tonsillitis; stridor means the larynx may be next.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Swabs of throat, nose and under the membrane edge",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sent for culture and toxin test.</b>",
       "k": "key",
       "why": "Taken at first contact, but nothing waits for the result.",
       "sec": "invest"
      },
      {
       "t": "ECG, now and daily",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal today.</b>",
       "k": "key",
       "why": "The heart is hit early or weeks later; this is the baseline.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wait?",
     "q": "The swab result will take 3 days. What do you do?",
     "sec": "invest",
     "teach": "Treat on suspicion: membrane beyond the tonsils that bleeds + bull neck. Never wait for results before antitoxin.",
     "options": [
      {
       "t": "Treat as diphtheria now, isolate him, and call VPDP for antitoxin",
       "ok": true,
       "why": "Toxin already bound cannot be neutralised.",
       "ref": "Diphtheria chapter, tests and Bhutan note"
      },
      {
       "t": "Wait for the result",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "By then the toxin has reached his heart."
      },
      {
       "t": "Keep amoxicillin for tonsillitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It leaves the toxin free."
      },
      {
       "t": "Pull the membrane off",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It bleeds and can block his windpipe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antitoxin",
     "q": "How is antitoxin dosed and given?",
     "sec": "manage",
     "teach": "By extent and duration, not weight: 10,000 units (short, tonsillar) to 100,000–150,000 units (extensive, ≥ 3 days / bull neck). IV in saline, after a sensitivity test, adrenaline ready (horse serum).",
     "options": [
      {
       "t": "By extent: 100,000–150,000 units IV for extensive disease, after a sensitivity test with adrenaline ready",
       "ok": true,
       "why": "The dose follows the toxin, not his weight.",
       "ref": "Diphtheria chapter, antitoxin dose; IV and test STANDARD"
      },
      {
       "t": "10,000 units, as he is small",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Children get the same dose as adults."
      },
      {
       "t": "Spread small doses over a week",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It must bind the toxin today."
      },
      {
       "t": "Antitoxin for all his classmates",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It is not used for prevention."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Airway",
     "multi": true,
     "q": "What else tonight? Select all.",
     "sec": "manage",
     "teach": "Early airway plan; antibiotic 14 days (erythromycin 40–50 mg/kg/day, or IV benzylpenicillin); bed rest; ECG; droplet isolation; staff vaccinated. Erythromycin 26 kg × 40–50 ÷ 4 = 260–325 mg 6-hourly.",
     "options": [
      {
       "t": "Senior anaesthetist and tracheostomy kit near his bed",
       "ok": true,
       "why": "Stridor with a bull neck can close in an hour.",
       "ref": "Diphtheria chapter, airway"
      },
      {
       "t": "Antibiotic for 14 days, mask and single room, staff with known vaccination",
       "ok": true,
       "why": "It stops toxin production and spread.",
       "ref": "Diphtheria chapter, manage"
      },
      {
       "t": "Sedate him to stop the crying",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It could stop his breathing."
      },
      {
       "t": "Let him play in the ward when better",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Strict bed rest protects his heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Week 2",
     "q": "On day 10 his throat is clean. He is pale, his pulse is 44, and he vomits. What is it?",
     "sec": "complications",
     "teach": "Diphtheritic myocarditis: early or weeks later; block, arrhythmia, failure. ECG, pacing, ICU. No more antitoxin.",
     "options": [
      {
       "t": "Toxin damage to the heart with heart block: ECG, monitor, pacing, referral",
       "ok": true,
       "why": "The clean throat gives false hope.",
       "ref": "Diphtheria chapter, complications and management"
      },
      {
       "t": "Recovery: a slow pulse is good",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A pulse of 44 with vomiting in a child is not health."
      },
      {
       "t": "Stomach upset",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This misses the injured heart."
      },
      {
       "t": "Exercise will wake his heart",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Effort can cause sudden death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Contacts",
     "q": "What do you do for his family (sisters 4 and 12) and classmates?",
     "sec": "populations",
     "teach": "Swab first; benzathine penicillin IM once: 600,000 units if < 7 years, 1.2 MU ≥ 7 years; monitor 10 days; vaccine by age; no antitoxin unless ill. Notify.",
     "options": [
      {
       "t": "Swab, then benzathine penicillin 600,000 units (age 4) and 1.2 million (age 12), watch for 10 days, vaccinate, notify",
       "ok": true,
       "why": "The 4-year-old with a sore throat is examined first, today.",
       "ref": "Diphtheria chapter, contacts"
      },
      {
       "t": "Nothing, unless they are ill",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Healthy carriers spread it too."
      },
      {
       "t": "Vaccine only",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "It takes too long to protect in this outbreak."
      },
      {
       "t": "Close the village for a year",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Swabs, antibiotic and vaccine control it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Grey membrane past the tonsils that bleeds + bull neck = antitoxin now</b>, before the swab.</li><li>Dose by extent, not by weight. 14 days of antibiotic.</li><li>Clean throat, slow pulse in week 2: the heart.</li><li>Contacts: swab, penicillin, vaccine, 10 days of watching.</li></ul>"
  });

  add({
   "id": "tetanus-woman-52-fifth-hour-tig-then-storm",
   "chapter": "tetanus-adult",
   "chapterTitle": "Tetanus — Adults",
   "title": "The jaw that would not open",
   "teaser": "A 52-year-old woman from Pemagatshel cannot open her mouth. The dentist found nothing wrong. She had metoclopramide yesterday, and the clinic says that it is a drug reaction. When a door bangs her back arches, and she cries out, fully awake.",
   "specialty": "Critical care / Infectious disease",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Quiet, Please",
   "diagnosis": "Generalised tetanus with autonomic storm",
   "patient": "Woman, 52 (54 kg)",
   "setting": "District hospital then ICU",
   "vitals": {
    "BP": "158/96",
    "Pulse": "118",
    "Temp": "37.6 °C",
    "SpO2": "94%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next spasm may close her throat."
   },
   "objectives": [
    {
     "t": "Know it by looking",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the airway and calm the spasms",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Handle the storm",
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
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p><b>Locked jaw</b>, spasms with noise, and a clear mind.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Wound, days, first symptom to first spasm, vaccines, swallowing, metoclopramide dose, strychnine",
       "a": "<b>Axe cut on the shin 8 days ago with ash on it; jaw stiff for 30 hours, first spasm 6 hours ago; no vaccines ever; chokes on water; metoclopramide came after the stiffness.</b>",
       "k": "key",
       "min": 1,
       "why": "Jaw to first spasm in 24 hours means severe disease; stiffness before metoclopramide excludes a drug reaction.",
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
       "t": "Face, jaw, neck, belly, between spasms, eyes, mind, wound, spatula test",
       "a": "<b>Fixed grin; board-like belly; stiff also between spasms; eyes normal; alert; black tissue in the wound; bites hard on the spatula.</b>",
       "k": "key",
       "min": 1,
       "why": "Stiffness between spasms and biting on the spatula are tetanus; drug dystonia often turns the eyes up and relaxes between.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK, creatinine, potassium, calcium",
       "tier": 1,
       "tat": 40,
       "a": "<b>CK 9,800; creatinine 1.4; K 5.0; calcium normal.</b>",
       "k": "key",
       "why": "Spasms break down muscle and threaten her kidneys; normal calcium excludes tetany.",
       "sec": "invest"
      },
      {
       "t": "Oxygen level during a spasm",
       "tier": 1,
       "tat": 2,
       "a": "<b>Falls to 78%.</b>",
       "k": "key",
       "why": "This shows how close she is to losing her airway.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "How is it confirmed?",
     "sec": "invest",
     "teach": "Clinical diagnosis only. Culture and antibody tests do not decide. Drug dystonia: diphenhydramine or benztropine works within minutes.",
     "options": [
      {
       "t": "By bedside signs; start treatment now",
       "ok": true,
       "why": "No test confirms or excludes it in time.",
       "ref": "Tetanus chapter, tests"
      },
      {
       "t": "Wound culture first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It is often negative, and it wastes days."
      },
      {
       "t": "Drug reaction to metoclopramide",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Stiffness came first and stays between spasms."
      },
      {
       "t": "Hysteria",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has a wound, a stiff belly and low oxygen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "Dark, quiet room; suction, oxygen; diazepam 0.1–0.3 mg/kg slow IV (5–16 mg for 54 kg) every 1–4 h; TIG 500 IU IM in two sites; metronidazole 500 mg IV 8-hourly × 7 days; clean the wound under sedation, after TIG.",
     "options": [
      {
       "t": "Dark quiet room and diazepam 5–16 mg slowly IV, repeated by response",
       "ok": true,
       "why": "Each touch or noise can start a spasm.",
       "ref": "Tetanus chapter, management"
      },
      {
       "t": "TIG 500 IU IM, then remove dead tissue under sedation; metronidazole 500 mg 8-hourly",
       "ok": true,
       "why": "TIG catches free toxin; removing the wound stops more.",
       "ref": "Tetanus chapter, management"
      },
      {
       "t": "TIG 500 IU IV",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This product is never given into a vein."
      },
      {
       "t": "Penicillin and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She could die in the next spasm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Airway",
     "q": "Her oxygen falls to 78% in each spasm, and she cannot swallow saliva. What next?",
     "sec": "manage",
     "teach": "Intubate and plan early tracheostomy; vecuronium in ICU if spasms persist despite sedation.",
     "options": [
      {
       "t": "Intubate now, plan an early tracheostomy, and transfer to ICU",
       "ok": true,
       "why": "Spasms last for weeks, and throat spasm kills.",
       "ref": "Tetanus chapter, airway"
      },
      {
       "t": "Hold her mouth open with a wooden wedge",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It breaks teeth and triggers a spasm."
      },
      {
       "t": "Feed her water with a spoon",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "She would inhale the water."
      },
      {
       "t": "Increase oxygen and wait",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The throat itself closes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 7",
     "q": "On the ventilator, her pressure swings from 210/130 to 80/40, with sweating and a pulse of 150. What do you do?",
     "sec": "complications",
     "teach": "Autonomic storm: magnesium 0.5–2 g/h by reflexes and level, morphine, more sedation; treat triggers. Avoid pure long beta-blockers (sudden death).",
     "options": [
      {
       "t": "Magnesium infusion with reflex checks, morphine and deeper sedation in ICU",
       "ok": true,
       "why": "It calms the storm without long-lasting pressure drugs.",
       "ref": "Tetanus chapter, autonomic instability"
      },
      {
       "t": "Propranolol alone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It has caused sudden cardiac arrest in tetanus."
      },
      {
       "t": "Repeat TIG each day",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It does not affect bound toxin."
      },
      {
       "t": "Three pressure tablets",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The pressure will crash within the hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "She goes home after 5 weeks. Is she now immune?",
     "sec": "manage",
     "teach": "No: tetanus gives no immunity. Td now (other limb than TIG), then complete the course; family wounds: ash, soil. 6 lifetime doses.",
     "options": [
      {
       "t": "No: start Td now and complete the course, and check her whole family",
       "ok": true,
       "why": "The amount of toxin that kills is too small to teach the body.",
       "ref": "Tetanus chapter, drugs and prevention"
      },
      {
       "t": "Yes, for life",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "People have had tetanus twice."
      },
      {
       "t": "Vaccine only after the next wound",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "She could forget, or come too late."
      },
      {
       "t": "TIG each year",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It protects for only a few weeks."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Locked jaw + spasm with noise + clear mind = tetanus.</b> No test needed.</li><li>Quiet room, diazepam, TIG 500 IU IM, clean the wound, metronidazole.</li><li>Throat spasm: early airway. Storm: magnesium, not propranolol alone.</li><li>Surviving tetanus gives no immunity: vaccinate.</li></ul>"
  });

  add({
   "id": "je-8y-odd-behaviour-paddy-hypotonic-fluid-na-118",
   "chapter": "japanese-encephalitis",
   "chapterTitle": "Japanese Encephalitis",
   "title": "He is acting strangely",
   "teaser": "An 8-year-old boy from Samtse, living beside paddy fields and pigs, has had fever for four days. Yesterday he shouted at people who were not there. His family wants a ritual healer. He then has a fit. The ward hangs up a bag of 5% dextrose.",
   "specialty": "Paediatrics / Neurology",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Between Paddy and Pig",
   "diagnosis": "Japanese encephalitis with seizures and low sodium",
   "patient": "Boy, 8 (22 kg)",
   "setting": "Hospital, Samtse",
   "vitals": {
    "Temp": "39.7 °C",
    "GCS": "9",
    "Pulse": "124",
    "Sodium": "118 mmol/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His swollen brain is taking in water."
   },
   "objectives": [
    {
     "t": "Treat what is treatable",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Control fits, sodium and pressure",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Help the family for life",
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
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p><b>Fever, strange behaviour</b> and a fit in monsoon season.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, behaviour, fits, vaccines, malaria, tick bite, dog bite, mosquito nets, others ill, tablets",
       "a": "<b>Fever for 4 days, odd behaviour for 1; two fits today, the last 20 minutes long; moved from across the border, no JE vaccine; no net; no dog bite.</b>",
       "k": "key",
       "min": 1,
       "why": "A fit of 20 minutes is status; missing vaccine and paddy with pigs fit JE; a dog bite would mean rabies.",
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
       "t": "GCS, neck, face, tone, movements, eschar, spleen, pupils, breathing",
       "a": "<b>GCS 9; stiff neck; mask-like face with slow tremor; one-sided weakness; no eschar; pupils equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Mask face and tremor suggest deep brain nuclei, typical of JE; eschar is searched as scrub typhus is curable.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, malaria test, sodium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 88; malaria negative; sodium 118.</b>",
       "k": "key",
       "why": "Three causes of fits that can be treated within minutes.",
       "sec": "invest"
      },
      {
       "t": "CSF and JE IgM in CSF, once safe",
       "tier": 1,
       "tat": 60,
       "a": "<b>110 cells, mostly lymphocytes; protein 82; glucose normal; JE IgM positive.</b>",
       "k": "key",
       "why": "Normal glucose argues against bacterial meningitis; CSF IgM confirms it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fit",
     "q": "He is fitting again. What do you give (22 kg)?",
     "sec": "manage",
     "teach": "Diazepam 0.3 mg/kg IV = 6.6 mg (max 10), repeat once; then loading drug: phenytoin 20 mg/kg = 440 mg over 20+ min, or levetiracetam. Airway, side, oxygen. (Doses STANDARD.)",
     "options": [
      {
       "t": "Diazepam 6.6 mg slow IV, then phenytoin 440 mg over at least 20 minutes, with sodium correction",
       "ok": true,
       "why": "0.3 and 20 mg/kg × 22 kg.",
       "ref": "JE chapter, manage; doses STANDARD"
      },
      {
       "t": "Diazepam 66 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Put a spoon in his mouth",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It breaks teeth and blocks the airway."
      },
      {
       "t": "Wait for the fit to end by itself",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Long fits kill brain cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sodium",
     "q": "Sodium is 118 with fits. What do you do about the drip?",
     "sec": "manage",
     "teach": "No hypotonic fluid in encephalitis. 3% saline 3–5 mL/kg = 66–110 mL over 15–30 min until fits stop; then ≤ 8–10 mmol/L in 24 h. Then isotonic fluid. (Doses STANDARD.)",
     "options": [
      {
       "t": "Take down the dextrose; 3% saline 66–110 mL over 15–30 minutes, then isotonic fluid with slow correction",
       "ok": true,
       "why": "Water without salt swells the brain.",
       "ref": "JE chapter, raised ICP; dose STANDARD"
      },
      {
       "t": "Faster 5% dextrose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It lowers sodium further, and he could cone."
      },
      {
       "t": "Raise sodium to 140 by tonight",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Too fast damages the brainstem."
      },
      {
       "t": "Leave it: it is only a number",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This number is causing his fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cover",
     "multi": true,
     "q": "Before results come, what else do you treat? Select all.",
     "sec": "ddx",
     "teach": "Ceftriaxone until bacterial meningitis is excluded; doxycycline for scrub typhus (STANDARD); aciclovir for herpes encephalitis if JE is unproved (STANDARD); antimalarial if test positive.",
     "options": [
      {
       "t": "Ceftriaxone",
       "ok": true,
       "why": "Bacterial meningitis kills in hours and looks the same.",
       "ref": "JE chapter, manage"
      },
      {
       "t": "Doxycycline, as scrub typhus is common here",
       "ok": true,
       "why": "It is curable, and an eschar may be hidden.",
       "ref": "JE chapter, differential; empiric use STANDARD"
      },
      {
       "t": "Aciclovir until herpes is unlikely",
       "ok": true,
       "why": "Herpes encephalitis is the other treatable virus.",
       "ref": "STANDARD (not in chapter): encephalitis care"
      },
      {
       "t": "High-dose steroids for JE",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Steroids do not improve JE."
      },
      {
       "t": "Nothing, as viruses have no treatment",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "It is not yet proved to be a virus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Healer",
     "q": "His grandmother wants the healer to take him home for a ritual. What do you say?",
     "sec": "manage",
     "teach": "Respect: ritual at the bedside, stay in hospital. Explain fits and swelling of the brain.",
     "options": [
      {
       "t": "Invite a prayer at the bedside while he stays on treatment",
       "ok": true,
       "why": "This respects their belief and keeps him safe.",
       "ref": "STANDARD (not in chapter): respectful care"
      },
      {
       "t": "Forbid all rituals",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "They may take him away at night."
      },
      {
       "t": "Let him go for one night",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could die in a fit on the road."
      },
      {
       "t": "Laugh at the idea",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This would lose their trust."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "He wakes after 12 days, with a tremor and a changed character. What now?",
     "sec": "complications",
     "teach": "30–50% have lasting problems: physio, speech, schooling, epilepsy follow-up. Prevent: vaccine, nets, pig pens away; report; vaccinate siblings.",
     "options": [
      {
       "t": "Early physiotherapy, speech and school help, fit follow-up; report the case and vaccinate siblings",
       "ok": true,
       "why": "Children can improve for a year or more.",
       "ref": "JE chapter, complications and management; recovery time STANDARD"
      },
      {
       "t": "Tell them that nothing more will change",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Hope and therapy both matter."
      },
      {
       "t": "Isolate him from his siblings",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "JE does not pass from person to person."
      },
      {
       "t": "Kill all pigs in the village",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The vaccine protects far better."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + odd behaviour = the brain.</b> Not a spirit, not a psychiatric case first.</li><li>Treat the treatable: glucose, sodium, malaria, bacteria, scrub, herpes.</li><li>No sugar-water drips in encephalitis.</li><li>JE vaccine and nets. Rehabilitation starts early.</li></ul>"
  });

  add({
   "id": "varicella-leukaemia-6y-back-pain-steroid-exposure",
   "chapter": "chickenpox-child",
   "chapterTitle": "Chickenpox & Shingles",
   "title": "A few spots and a sore belly",
   "teaser": "A 6-year-old girl having leukaemia treatment has five chickenpox spots and severe belly and back pain. She is on prednisolone. The clinic calls it 'mild chickenpox' and gives calamine and ibuprofen. Her cousin had chickenpox 2 weeks ago.",
   "specialty": "Paediatrics / Oncology",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Five Spots, Whole Body",
   "diagnosis": "Disseminated varicella in a child with leukaemia",
   "patient": "Girl, 6 (20 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "138",
    "SpO2": "93%",
    "ALT": "840 U/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The virus is in her liver and lungs before it shows on her skin."
   },
   "objectives": [
    {
     "t": "See the high-risk child",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right drug by vein",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the exposed",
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
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p><b>Leukaemia</b>, few spots, but <b>severe belly pain</b> and a high ALT.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exposure day, treatment phase, steroid, neutrophils, past chickenpox, breathing, bleeding, ibuprofen or aspirin",
       "a": "<b>Played with her cousin 14 days ago; nobody told the ward; prednisolone 40 mg/m² for 3 weeks; neutrophils 300; never had chickenpox; one dose of ibuprofen.</b>",
       "k": "key",
       "min": 1,
       "why": "Exposure was the time to prevent it; steroids plus leukaemia predict spread to organs.",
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
       "t": "Skin all over, mouth, chest, liver, belly, bleeding, alertness",
       "a": "<b>12 spots, some with blood inside; crackles; liver 4 cm and tender; gum bleeding; drowsy.</b>",
       "k": "key",
       "min": 1,
       "why": "Bleeding spots, chest signs and a tender liver mean spread through the body.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC, clotting, liver tests, sodium",
       "tier": 1,
       "tat": 40,
       "a": "<b>Platelets 18,000; INR 1.9; ALT 840; Na 128.</b>",
       "k": "key",
       "why": "This is liver and clotting failure from the virus.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray; PCR of a spot",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fine spots in both lungs; PCR sent.</b>",
       "k": "key",
       "why": "Lungs are involved; treatment does not wait for PCR.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How bad",
     "q": "Is it mild chickenpox?",
     "sec": "presentation",
     "teach": "Immunocompromised: few spots can mean disseminated disease; belly or back pain precedes rash (STANDARD). Lung, liver, brain, clotting.",
     "options": [
      {
       "t": "No: it is spreading through her organs; admit to intensive care level",
       "ok": true,
       "why": "Pain, lungs, liver and bleeding all agree.",
       "ref": "Chickenpox chapter, complications; visceral pain STANDARD"
      },
      {
       "t": "Yes: she has only a few spots",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Her immune system cannot make a rash."
      },
      {
       "t": "Drug reaction to chemotherapy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Spots with fluid after contact are chickenpox."
      },
      {
       "t": "Appendicitis; operate now",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Platelets of 18,000 and this picture forbid it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Which aciclovir for her (20 kg)?",
     "sec": "manage",
     "teach": "Leukaemia + under 12 years: IV 20 mg/kg (or 500 mg/m²) 8-hourly = 400 mg over 1 hour, STANDARD; less if the kidneys are weak; fluids and creatinine watch. 10 mg/kg is the dose for adults. Oral is absorbed poorly.",
     "options": [
      {
       "t": "Aciclovir IV 400 mg (20 mg/kg) every 8 hours, each over 1 hour, with fluids; call oncology today",
       "ok": true,
       "why": "Only the vein gives enough drug.",
       "ref": "Chickenpox chapter, drugs; dose for immunocompromised children STANDARD (US label)"
      },
      {
       "t": "Oral aciclovir at home",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It reaches too low a level."
      },
      {
       "t": "Aciclovir 4 g IV fast",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It is ten times the dose, and blocks the kidneys."
      },
      {
       "t": "Calamine only",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It treats the itch while she dies."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other drugs",
     "multi": true,
     "q": "What else do you change today? Select all.",
     "sec": "manage",
     "teach": "No ibuprofen (necrotising strep, bleeding) and no aspirin (Reye). Hold chemotherapy with oncology; steroid: do not stop suddenly after 3 weeks: stress dose, taper plan. Ceftriaxone/pip-taz as neutrophils 300 with fever. Platelets if bleeding. (STANDARD parts)",
     "options": [
      {
       "t": "Stop ibuprofen, never aspirin; paracetamol 300 mg with care",
       "ok": true,
       "why": "15 mg/kg × 20 kg; ibuprofen raises bleeding and deep infection.",
       "ref": "Chickenpox chapter, management; Bhutan comparison table"
      },
      {
       "t": "Broad IV antibiotics, as she has fever with neutrophils of 300",
       "ok": true,
       "why": "Bacteria can kill her within hours too.",
       "ref": "STANDARD (not in chapter): febrile neutropenia"
      },
      {
       "t": "Stop prednisolone at once",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "After 3 weeks her body cannot make its own; she could collapse."
      },
      {
       "t": "Continue chemotherapy today",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It weakens her defence further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Should have",
     "q": "What should have happened on the day after she met her cousin?",
     "sec": "manage",
     "teach": "Exposure in immunocompromised: VZIG within 10 days if available (STANDARD), or aciclovir days 7–14 after exposure. Parents must call the ward after contact.",
     "options": [
      {
       "t": "VZIG, or oral aciclovir from day 7 to 14, and a phone call to the ward",
       "ok": true,
       "why": "Prevention is given before any spot appears.",
       "ref": "Chickenpox chapter, exposure"
      },
      {
       "t": "Chickenpox vaccine that day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is a live vaccine, and is unsafe during treatment."
      },
      {
       "t": "Wait for the spots",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Spots come after the virus has spread."
      },
      {
       "t": "Nothing can prevent it",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It can often be prevented."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ward",
     "q": "She spent 2 hours in the open ward with six other children. What do you do?",
     "sec": "populations",
     "teach": "Airborne + contact isolation until all crusted; list contacts, check immunity; protect the immunocompromised, newborns, pregnant staff. Infectious from 2 days before rash.",
     "options": [
      {
       "t": "Move her to a closed room, list all contacts, and give protection to those at high risk",
       "ok": true,
       "why": "It spreads in the air, starting 2 days before the rash.",
       "ref": "Chickenpox chapter, exposure; airborne care STANDARD"
      },
      {
       "t": "A curtain around the bed is enough",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The virus travels in the air."
      },
      {
       "t": "Send all six home without notes",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "They could carry it to a newborn or a pregnant mother."
      },
      {
       "t": "Give all six children vaccine, including two on chemotherapy",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Live vaccine is unsafe for those two."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Chickenpox + leukaemia or steroids = IV aciclovir now</b>, even with five spots.</li><li>Belly pain before the rash is the virus in the organs.</li><li>No aspirin, no ibuprofen, no live vaccine, no sudden steroid stop.</li><li>Tell every such family: phone us on the day of contact.</li></ul>"
  });

  add({
   "id": "mumps-monk-20-orchitis-headache-torsion-pancreas",
   "chapter": "mumps",
   "chapterTitle": "Mumps",
   "title": "Swollen cheeks in the dormitory",
   "teaser": "Eleven young monks in a Trongsa dormitory have swollen cheeks. One, aged 20, now has a painful swollen testis, headache and vomiting. The clinic gave him prednisolone 'to save his fertility', and all the monks amoxicillin.",
   "specialty": "Infectious disease / Public health",
   "hue": 90,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "More Than Cheeks",
   "diagnosis": "Mumps outbreak with orchitis and meningitis",
   "patient": "Man, 20 (60 kg)",
   "setting": "District hospital, Trongsa",
   "vitals": {
    "Temp": "39.0 °C",
    "Pulse": "106",
    "BP": "118/70",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A twisted testis or bacterial meningitis could hide behind mumps."
   },
   "objectives": [
    {
     "t": "Exclude the dangerous look-alikes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give care that works",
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
     "t": "Delaying life-saving care."
    }
   ],
   "intro": "<p><b>Cheek swelling</b>, then a painful testis and headache on day 6.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cheek days, side, vaccines, testis start sudden or slow, vomiting, neck pain, belly pain, hearing",
       "a": "<b>Both cheeks 6 days ago; no vaccine record; testis pain grew over 12 hours; headache with light; slight ringing in the left ear.</b>",
       "k": "key",
       "min": 1,
       "why": "Slow onset after cheek swelling favours orchitis; ringing may be the first sign of deafness.",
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
       "t": "Testis position, reflex, cheek duct, neck, mind, belly, hearing",
       "a": "<b>Right testis swollen, normal position, reflex present, redness; no pus from the duct; mild neck stiffness, fully alert; belly soft; left hearing reduced.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal position with reflex argues against torsion; no pus argues against bacterial parotitis; an alert mind favours viral meningitis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Doppler ultrasound of the testes",
       "tier": 1,
       "tat": 20,
       "a": "<b>Blood flow increased on the right.</b>",
       "k": "key",
       "why": "More flow is inflammation; no flow would be torsion.",
       "sec": "invest"
      },
      {
       "t": "CSF",
       "tier": 1,
       "tat": 60,
       "a": "<b>180 cells, mostly lymphocytes; glucose normal; protein 55; Gram negative.</b>",
       "k": "key",
       "why": "This is viral meningitis, not bacterial.",
       "sec": "invest"
      },
      {
       "t": "Cheek swab PCR",
       "tier": 1,
       "tat": 20,
       "a": "<b>Mumps positive.</b>",
       "k": "key",
       "why": "It confirms the outbreak for public health.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Testis",
     "q": "What must you exclude first in this young man?",
     "sec": "manage",
     "teach": "Torsion if history or exam unclear: theatre or Doppler within the hour. Mumps orchitis: day 4–8 after parotitis, gradual.",
     "options": [
      {
       "t": "Torsion, by examination and Doppler now",
       "ok": true,
       "why": "A twisted testis dies in hours, and mumps does not protect him from it.",
       "ref": "Mumps chapter, orchitis"
      },
      {
       "t": "Nothing: it is always mumps",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Two illnesses can come together."
      },
      {
       "t": "Cancer",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "A 12-hour fever and pain is not cancer."
      },
      {
       "t": "Hernia repair tonight",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "No hernia was found on examination."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "What do you do about prednisolone and amoxicillin?",
     "sec": "manage",
     "teach": "Steroids do not speed recovery and may lower testosterone. Antibiotics only for bacterial infection. Bed rest, scrotal support, ice, pain relief.",
     "options": [
      {
       "t": "Stop both; bed rest, scrotal support, ice, paracetamol or ibuprofen",
       "ok": true,
       "why": "Neither drug helps, and steroids may do harm.",
       "ref": "Mumps chapter, orchitis"
      },
      {
       "t": "Double the prednisolone",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It does not save fertility."
      },
      {
       "t": "Change to ceftriaxone for the testis",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Mumps is a virus, not a bacterium."
      },
      {
       "t": "Drain the testis with a needle",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "There is no pus to drain here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fertility",
     "q": "He asks, 'Will I be able to have children?' What do you say?",
     "sec": "populations",
     "teach": "Half show some shrinkage; sterility is rare, especially when one-sided.",
     "options": [
      {
       "t": "Sterility is rare; the testis may become a little smaller, and the other side is healthy",
       "ok": true,
       "why": "This is true and calming.",
       "ref": "Mumps chapter, populations"
      },
      {
       "t": "You are sterile now",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This is false, and it frightens him."
      },
      {
       "t": "Store sperm today at any cost",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "It is not needed for one-sided orchitis."
      },
      {
       "t": "Do not ask such questions",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It leaves him alone with his fear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warning",
     "multi": true,
     "q": "What other harm do you watch for? Select all.",
     "sec": "complications",
     "teach": "Pancreatitis (belly pain, vomiting), encephalitis (drowsy, fits), deafness (hearing test). In women: ovaries, breast.",
     "options": [
      {
       "t": "Upper belly pain with vomiting: pancreatitis",
       "ok": true,
       "why": "It needs fluids and lipase.",
       "ref": "Mumps chapter, management and complications"
      },
      {
       "t": "Hearing test for the ringing ear",
       "ok": true,
       "why": "Mumps deafness is sudden and can be permanent.",
       "ref": "Mumps chapter, complications; hearing test STANDARD"
      },
      {
       "t": "Drowsiness or a fit: encephalitis",
       "ok": true,
       "why": "It is rare, but it is serious.",
       "ref": "Mumps chapter, complications"
      },
      {
       "t": "Kidney stones",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Mumps does not cause them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dormitory",
     "q": "How do you stop the outbreak?",
     "sec": "manage",
     "teach": "Isolate 5 days from start of swelling; MMR to the unvaccinated (protects future exposure, not this one); not in pregnancy or severe immunosuppression; report the cluster. No immune globulin.",
     "options": [
      {
       "t": "Separate the ill for 5 days from the start of swelling, MMR for the unvaccinated, report the cluster",
       "ok": true,
       "why": "The vaccine protects against the next wave.",
       "ref": "Mumps chapter, isolation and contacts"
      },
      {
       "t": "Amoxicillin for the whole dormitory",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It does nothing against a virus."
      },
      {
       "t": "Immune globulin for all",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It does not prevent mumps."
      },
      {
       "t": "Send everyone home today",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It carries mumps to every valley."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Mumps with a painful testis: exclude torsion first.</b></li><li>No steroids, no antibiotics. Support, ice, pain relief. Sterility is rare.</li><li>Headache, belly pain, deafness: look for them.</li><li>5 days apart, MMR for the unvaccinated, report clusters.</li></ul>"
  });
})();
