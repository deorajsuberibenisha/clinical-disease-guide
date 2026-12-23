/* Clinical Quest cases, set 431 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: southern fevers.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "malaria-severe-drowsy-glucose-34-artesunate",
   "chapter": "malaria-adult",
   "chapterTitle": "Malaria — Adults",
   "title": "Back from Assam, and hard to wake",
   "teaser": "A 34-year-old hydropower worker (60 kg) returned from Assam 12 days ago. After 5 days of fever he is drowsy and confused, breathing fast, and passing dark urine. The rapid test shows P. falciparum. The nurse has chloroquine ready and wants to hang two litres of saline.",
   "specialty": "Infectious diseases",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Artesunate First",
   "diagnosis": "Severe P. falciparum malaria with hypoglycaemia and acute kidney injury",
   "patient": "Man, 34 (60 kg)",
   "setting": "Emergency department, Gelephu",
   "vitals": {
    "Temp": "39.6 °C",
    "GCS": "10",
    "RR": "32",
    "BP": "104/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Severe falciparum malaria kills within hours when artesunate or glucose is delayed."
   },
   "objectives": [
    {
     "t": "Recognise severe malaria",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat it correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Finish the cure",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "severity",
     "t": "Missing or under-treating severe malaria."
    },
    {
     "id": "fluid",
     "t": "Causing pulmonary oedema with fluids."
    },
    {
     "id": "dose",
     "t": "Wrong drug or dose."
    }
   ],
   "intro": "<p>Imported <b>P. falciparum</b> malaria, <b>GCS 10</b>, fast breathing and dark urine.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Travel, fever days, fits, urine, drugs taken, quinine in the last 12 hours",
       "a": "<b>Assam until 12 days ago, no bed net; fever 5 days; no fits; dark, scanty urine since morning; only paracetamol taken; no quinine.</b>",
       "k": "key",
       "min": 1,
       "why": "Travel in a non-immune person makes falciparum likely; recent quinine changes dosing.",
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
       "t": "Conscious level, neck, chest, jaundice, spleen, bleeding",
       "a": "<b>GCS 10; neck soft; chest clear; mild jaundice; spleen tip palpable; no bleeding; capillary refill 3 seconds.</b>",
       "k": "key",
       "min": 1,
       "why": "GCS below 11 is a severity criterion; a soft neck makes meningitis less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bedside glucose",
       "tier": 1,
       "tat": 2,
       "a": "<b>34 mg/dL.</b>",
       "k": "key",
       "why": "Under 40 mg/dL is both a severity criterion and a reversible cause of drowsiness.",
       "sec": "manage"
      },
      {
       "t": "Blood film, Hb, creatinine, bicarbonate, blood culture",
       "tier": 1,
       "tat": 45,
       "a": "<b>P. falciparum on film; Hb 8.4 g/dL; creatinine 3.6 mg/dL; bicarbonate 13; culture sent.</b>",
       "k": "key",
       "why": "The film confirms species and density; creatinine over 3 and bicarbonate under 15 are severe.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "multi": true,
     "q": "Which findings make this severe malaria? Select all.",
     "sec": "presentation",
     "teach": "Any one feature with a positive test is enough: GCS under 11, acidosis (bicarbonate under 15), glucose under 40 mg/dL, Hb under 7, creatinine over 3 mg/dL, SpO₂ under 92%, prostration or repeated convulsions.",
     "options": [
      {
       "t": "GCS 10",
       "ok": true,
       "why": "GCS under 11 meets the impaired consciousness criterion.",
       "ref": "Malaria chapter (WHO; Bhutan 2024)"
      },
      {
       "t": "Glucose 34 mg/dL",
       "ok": true,
       "why": "Glucose under 40 mg/dL is a severity criterion on its own.",
       "ref": "Malaria chapter (WHO; Bhutan 2024)"
      },
      {
       "t": "Creatinine 3.6 mg/dL and bicarbonate 13",
       "ok": true,
       "why": "Kidney injury over 3 mg/dL and acidosis under 15 both count.",
       "ref": "Malaria chapter (WHO; Bhutan 2024)"
      },
      {
       "t": "Haemoglobin 8.4 g/dL",
       "ok": false,
       "harm": 10,
       "pit": "severity",
       "why": "The severe anaemia cut-off is under 7 g/dL, so this one does not count."
      },
      {
       "t": "Temperature 39.6 °C",
       "ok": false,
       "harm": 10,
       "pit": "severity",
       "why": "High fever is common in uncomplicated malaria and is not a severity criterion."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First drug",
     "q": "Which antimalarial, and how much, right now?",
     "sec": "manage",
     "teach": "Artesunate 2.4 mg/kg IV or IM at 0, 12 and 24 hours, then every 24 hours. 2.4 × 60 kg = 144 mg. It lowers mortality by about a third compared with quinine (SEAQUAMAT).",
     "options": [
      {
       "t": "Artesunate 144 mg IV now, again at 12 and 24 hours, then daily",
       "ok": true,
       "why": "2.4 mg/kg × 60 kg = 144 mg, on the severe malaria schedule.",
       "ref": "Malaria chapter, Protocol E [3]"
      },
      {
       "t": "Chloroquine 600 mg base by mouth",
       "ok": false,
       "harm": 35,
       "pit": "severity",
       "why": "Chloroquine is for vivax; oral drugs are unsafe and inadequate in a drowsy man with falciparum."
      },
      {
       "t": "Artesunate 1,440 mg IV now",
       "ok": false,
       "harm": 35,
       "pit": "dose",
       "why": "That is a tenfold error: 2.4 mg/kg × 60 kg is 144 mg."
      },
      {
       "t": "Artemether–lumefantrine 4 tablets by mouth",
       "ok": false,
       "harm": 30,
       "pit": "severity",
       "why": "Tablets are for uncomplicated falciparum and for completing the cure once he can swallow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Glucose & fluids",
     "q": "Glucose is 34 mg/dL and the nurse asks about the two litres of saline.",
     "sec": "manage",
     "teach": "Give dextrose, then a glucose-containing infusion, rechecking 4-hourly. Give fluids cautiously and reassess often, because pulmonary oedema develops easily in severe malaria.",
     "options": [
      {
       "t": "IV dextrose now, then a glucose infusion with cautious, reassessed fluids",
       "ok": true,
       "why": "This corrects hypoglycaemia without flooding leaky lungs.",
       "ref": "Malaria chapter, Protocol E [1][2]"
      },
      {
       "t": "Two litres of saline fast; recheck glucose in the morning",
       "ok": false,
       "harm": 35,
       "pit": "fluid",
       "why": "Rapid loading risks pulmonary oedema, and untreated hypoglycaemia injures the brain."
      },
      {
       "t": "Mannitol and dexamethasone for cerebral malaria",
       "ok": false,
       "harm": 25,
       "pit": "severity",
       "why": "The guideline says no steroids, mannitol or heparin in cerebral malaria."
      },
      {
       "t": "Withhold all fluid and glucose because of the kidney injury",
       "ok": false,
       "harm": 30,
       "pit": "severity",
       "why": "Hypoglycaemia must be treated at once, and hypovolaemia corrected carefully."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hour 18",
     "scene": "<p>At 18 hours he is more awake, but <b>SpO₂ falls to 88%</b> with crackles in both lungs. He has had 3 litres of fluid in total.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Pulmonary oedema in malaria: sit up, oxygen, diuretic, stop IV fluids, ventilate with PEEP or CPAP if needed. Continue artesunate.",
     "options": [
      {
       "t": "Sit him up, oxygen, stop IV fluids, give a diuretic; CPAP or ventilation if it fails",
       "ok": true,
       "why": "These are the listed steps for pulmonary oedema in severe malaria.",
       "ref": "Malaria chapter, complications table"
      },
      {
       "t": "Another litre of saline for his kidneys",
       "ok": false,
       "harm": 40,
       "pit": "fluid",
       "why": "Fluid is what is filling his lungs; more will worsen the hypoxia."
      },
      {
       "t": "Stop artesunate, as it caused the lung problem",
       "ok": false,
       "harm": 35,
       "pit": "severity",
       "why": "Pulmonary oedema is a complication of malaria and fluid; stopping artesunate risks death."
      },
      {
       "t": "Observe; crackles are expected",
       "ok": false,
       "harm": 30,
       "pit": "fluid",
       "why": "SpO₂ under 92% with pulmonary oedema is itself a severity criterion."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Complete the cure",
     "q": "After 36 hours he is alert, eating, and his film is improving. How do you finish treatment?",
     "sec": "drugs",
     "teach": "After at least 24 hours of parenteral treatment give a full 3-day artemether–lumefantrine course plus single-dose primaquine 0.5 mg/kg (Bhutan). Check Hb 1–3 weeks later for delayed haemolysis. Notify; follow-up films on days 0, 1, 2 and 28.",
     "options": [
      {
       "t": "Full 3-day artemether–lumefantrine with fatty food, single-dose primaquine 30 mg, notify, and check Hb over the next 1–3 weeks",
       "ok": true,
       "why": "Completes the cure, blocks transmission (0.5 × 60 = 30 mg) and looks for delayed haemolysis.",
       "ref": "Malaria chapter, Protocols B and E"
      },
      {
       "t": "Discharge now; the artesunate has cleared the parasite",
       "ok": false,
       "harm": 30,
       "pit": "dose",
       "why": "Artesunate alone allows recrudescence, so a full oral course must follow."
      },
      {
       "t": "Primaquine 30 mg daily for 7 days for liver parasites",
       "ok": false,
       "harm": 15,
       "pit": "dose",
       "why": "Falciparum has no dormant liver stage; the 7-day course is for vivax."
      },
      {
       "t": "Chloroquine for three days to finish",
       "ok": false,
       "harm": 25,
       "pit": "dose",
       "why": "Chloroquine is the vivax blood-stage drug, not follow-on for falciparum."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Severe malaria = positive test plus <b>any one</b> severity feature.</li><li><b>Artesunate 2.4 mg/kg</b> IV/IM at 0, 12, 24 h, then daily: 60 kg = 144 mg. In a PHC give one IM dose and refer.</li><li>Check glucose at once and 4-hourly. Fluids cautiously. No steroids or mannitol.</li><li>Then a full AL course + single primaquine 0.5 mg/kg; look for <b>delayed haemolysis</b> at 1–3 weeks.</li></ul>"
  });

  add({
   "id": "dogbite-pregnant-day5-hand-erig-window",
   "chapter": "rabies-adult",
   "chapterTitle": "Dog Bites and Rabies Prevention — Adults & Children",
   "title": "The bite was five days ago",
   "teaser": "A 26-year-old woman from Samtse, 24 weeks pregnant (60 kg), was bitten on the hand and fingers by a stray dog 5 days ago. The dog has disappeared. A relative put chilli and oil on the wounds. A health worker told her that it is too late, and that the vaccine would harm the baby.",
   "specialty": "Emergency / Public health",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Too Late",
   "diagnosis": "Category III rabies exposure, presenting on day 5, in pregnancy",
   "patient": "Woman, 26, 24 weeks pregnant (60 kg)",
   "setting": "Emergency department, Samtse",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "84",
    "Wounds": "3 punctures, 2 fingers and palm",
    "Rabies vaccine": "never"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every day without PEP lets the virus move closer to the nervous system."
   },
   "objectives": [
    {
     "t": "Judge the exposure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give complete PEP",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid common errors",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "delay",
     "t": "Delaying or refusing PEP."
    },
    {
     "id": "rig",
     "t": "Immunoglobulin errors."
    },
    {
     "id": "wound",
     "t": "Wrong wound care."
    }
   ],
   "intro": "<p>Stray dog bite to the <b>hand</b> 5 days ago; the dog has <b>disappeared</b>; pregnant; no treatment yet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Animal, provocation, wound site, first aid, vaccines, tetanus, pregnancy",
       "a": "<b>Unprovoked bite by an unknown stray, now gone; bled; chilli and oil applied; no rabies vaccine ever; last tetanus dose 8 years ago; pregnancy normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Unprovoked bite and a missing dog raise the risk; the tetanus gap exceeds 5 years.",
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
       "t": "Wounds, tendons, joints, infection, neurology",
       "a": "<b>Three healing punctures on the palm and two fingers; no pus; tendons and sensation intact; no neurological signs.</b>",
       "k": "key",
       "min": 1,
       "why": "Hands are nerve-rich; tendon and joint injury must be excluded in hand bites.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Any test before PEP?",
       "tier": 1,
       "tat": 1,
       "a": "<b>None needed. The decision rests on the exposure.</b>",
       "k": "key",
       "why": "Tests never delay rabies PEP; antibody tests are only for immunocompromised people.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Category",
     "q": "Which exposure category, and what does it need?",
     "sec": "glance",
     "teach": "Category III: one or more bites that break the skin. It needs wound care, vaccine and immunoglobulin.",
     "options": [
      {
       "t": "Category III: wound care, vaccine and immunoglobulin",
       "ok": true,
       "why": "The punctures broke the skin on a high-risk, nerve-rich site.",
       "ref": "Dog bite chapter, WHO categories [1]"
      },
      {
       "t": "Category II: vaccine only",
       "ok": false,
       "harm": 30,
       "pit": "rig",
       "why": "Category II is a nibble or scratch without bleeding; hers bled."
      },
      {
       "t": "Category I: reassure",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Category I is touching or licks on intact skin."
      },
      {
       "t": "No category; five days is too late",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Late presenters still get full PEP because incubation can be long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnancy",
     "q": "She asks whether treatment will harm the baby, and whether to wait and look for the dog.",
     "sec": "populations",
     "teach": "Vaccine and immunoglobulin are safe in pregnancy and must be given. Never delay PEP to watch or find the dog.",
     "options": [
      {
       "t": "Both are safe in pregnancy; start today without waiting for the dog",
       "ok": true,
       "why": "Rabies is almost always fatal, and pregnancy is not a contraindication.",
       "ref": "Dog bite chapter, populations"
      },
      {
       "t": "Wait 10 days to see whether the dog is found alive",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Watching the animal must never delay the first dose."
      },
      {
       "t": "Give vaccine after delivery",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Delay until delivery leaves her unprotected during the incubation period."
      },
      {
       "t": "Vaccine today but no immunoglobulin in pregnancy",
       "ok": false,
       "harm": 30,
       "pit": "rig",
       "why": "Immunoglobulin is safe in pregnancy and essential in category III."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "ERIG",
     "q": "She weighs 60 kg. ERIG is 300 IU/mL. How do you give it on day 5?",
     "sec": "drugs",
     "teach": "ERIG 40 IU/kg (max 3000 IU): 40 × 60 = 2400 IU = 8 mL. Infiltrate into and around every wound, gently in fingers. Give it with the first vaccine dose, up to day 7.",
     "options": [
      {
       "t": "2400 IU (8 mL), infiltrated into and around every wound, gently in the fingers",
       "ok": true,
       "why": "40 IU/kg × 60 kg = 2400 IU, and 2400 ÷ 300 = 8 mL.",
       "ref": "Dog bite chapter, section C"
      },
      {
       "t": "2400 IU as one injection into the buttock",
       "ok": false,
       "harm": 30,
       "pit": "rig",
       "why": "Antibody must be at the wound, before virus enters the nerves."
      },
      {
       "t": "24,000 IU into the wounds",
       "ok": false,
       "harm": 35,
       "pit": "rig",
       "why": "This is ten times her dose and far above the 3000 IU maximum."
      },
      {
       "t": "None; it is only allowed in the first 24 hours",
       "ok": false,
       "harm": 35,
       "pit": "rig",
       "why": "It can be given up to day 7 after the first vaccine dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Vaccine & wound",
     "multi": true,
     "q": "Complete today's care. Select all that apply.",
     "sec": "manage",
     "teach": "Wash 15 minutes with soap and water even when late, then povidone-iodine. Vaccine 0.1 mL ID at 2 sites on days 0, 3 and 7. Td 0.5 mL IM if not boosted within 5 years. Co-amoxiclav prophylaxis for hand bites. No primary suturing.",
     "options": [
      {
       "t": "Wash the wounds with soap and running water for 15 minutes, then povidone-iodine",
       "ok": true,
       "why": "Washing is still advised for late presenters.",
       "ref": "Dog bite chapter, section A"
      },
      {
       "t": "Rabies vaccine 0.1 mL ID at 2 sites on days 0, 3 and 7",
       "ok": true,
       "why": "This is the standard schedule at every age and weight.",
       "ref": "Dog bite chapter, section B"
      },
      {
       "t": "Td 0.5 mL IM, as her last dose was 8 years ago",
       "ok": true,
       "why": "A booster is due when none was given within 5 years.",
       "ref": "Dog bite chapter, section A"
      },
      {
       "t": "Stitch the wounds closed for a better result",
       "ok": false,
       "harm": 25,
       "pit": "wound",
       "why": "Bite wounds are not sutured primarily; closure drives virus and bacteria deeper."
      },
      {
       "t": "Reapply the family's chilli and oil dressing",
       "ok": false,
       "harm": 20,
       "pit": "wound",
       "why": "Chilli, herbs, oil and turmeric irritate tissue and must not be used."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Missed dose",
     "scene": "<p>She misses the <b>day 3</b> visit because the road is blocked, and comes on <b>day 5</b> of the schedule.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "A missed dose: continue the schedule; do not restart. Immunoglobulin is not repeated.",
     "options": [
      {
       "t": "Give the missed dose now and continue the schedule",
       "ok": true,
       "why": "A delayed dose is given and the series carries on.",
       "ref": "Dog bite chapter, section B"
      },
      {
       "t": "Restart the whole course from day 0",
       "ok": false,
       "harm": 15,
       "pit": "delay",
       "why": "Restarting is unnecessary and wastes vaccine."
      },
      {
       "t": "Stop; the first dose is enough",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "One visit does not complete protection."
      },
      {
       "t": "Repeat the full immunoglobulin dose",
       "ok": false,
       "harm": 20,
       "pit": "rig",
       "why": "Extra immunoglobulin can blunt the vaccine response."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Category III = skin broken: <b>wash, vaccine and immunoglobulin</b>.</li><li><b>ERIG 40 IU/kg</b> (max 3000 IU) into the wounds, up to day 7: 60 kg = 2400 IU = 8 mL.</li><li>Vaccine 0.1 mL ID × 2 sites, days 0, 3, 7. A missed dose is continued, not restarted.</li><li>Pregnancy, late arrival and a missing dog are never reasons to withhold PEP.</li></ul>"
  });

  add({
   "id": "lepto-paddy-calves-jaundice-haemoptysis",
   "chapter": "leptospirosis",
   "chapterTitle": "Leptospirosis — all ages",
   "title": "Yellow eyes and aching calves",
   "teaser": "A 38-year-old paddy farmer from Samtse has had fever, severe calf pain and red eyes for 6 days. He is now deeply jaundiced, passing little urine, and has begun coughing blood. He was told that he has 'hepatitis'. His ALT is only 90.",
   "specialty": "Infectious diseases",
   "hue": 48,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Calves and Creatinine",
   "diagnosis": "Severe leptospirosis (Weil's disease) with pulmonary haemorrhage",
   "patient": "Man, 38",
   "setting": "Regional referral hospital, monsoon",
   "vitals": {
    "Temp": "38.8 °C",
    "RR": "34",
    "SpO2": "89%",
    "BP": "98/60"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Alveolar haemorrhage and kidney failure advance quickly without support."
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
     "t": "Treat severe disease",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect others",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "label",
     "t": "Accepting the hepatitis label."
    },
    {
     "id": "under",
     "t": "Under-treating severe disease."
    }
   ],
   "intro": "<p>Fever, <b>calf pain</b>, red eyes, then deep jaundice, low urine output and <b>haemoptysis</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exposure, day of illness, urine, cough, drugs, alcohol, smoking",
       "a": "<b>Barefoot in flooded paddy with rats; day 6; urine dark and scanty; blood-streaked cough since last night; no alcohol; smoker.</b>",
       "k": "key",
       "min": 1,
       "why": "Wet-field exposure fits, and smokers have more lung involvement.",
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
       "t": "Eyes, calves, skin, chest, liver, neck",
       "a": "<b>Conjunctival suffusion without pus; exquisite calf tenderness; no eschar or rash; crackles in both lungs; liver just palpable; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Suffusion and calf tenderness point to leptospirosis; no eschar was found.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "LFT, creatinine, potassium, CBC, CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>Bilirubin 24 mg/dL, ALT 90, creatinine 4.2, K 3.1, neutrophilia, platelets 62,000, CK high.</b>",
       "k": "key",
       "why": "Very high bilirubin with mildly raised transaminases, AKI and low potassium is typical.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, malaria RDT, dengue NS1, leptospira rapid IgM",
       "tier": 1,
       "tat": 40,
       "a": "<b>Patchy bilateral infiltrates; malaria and dengue negative; leptospira IgM negative.</b>",
       "k": "key",
       "why": "The rapid test misses many patients before day 7, so a negative does not exclude it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is the most likely diagnosis?",
     "sec": "presentation",
     "teach": "Weil's disease: profound jaundice with only mildly raised transaminases, AKI (often with low potassium) and bleeding. Viral hepatitis gives high transaminases.",
     "options": [
      {
       "t": "Severe leptospirosis with lung haemorrhage",
       "ok": true,
       "why": "Exposure, calf pain, suffusion, jaundice, AKI and haemoptysis fit together.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Acute viral hepatitis",
       "ok": false,
       "harm": 25,
       "pit": "label",
       "why": "Viral hepatitis gives very high transaminases, and calf pain with early AKI is unusual."
      },
      {
       "t": "Dengue shock syndrome",
       "ok": false,
       "harm": 20,
       "pit": "label",
       "why": "NS1 is negative and dengue does not explain bilirubin 24 with calf tenderness."
      },
      {
       "t": "Obstructed bile duct",
       "ok": false,
       "harm": 20,
       "pit": "label",
       "why": "There is no biliary pain, and obstruction does not cause haemoptysis or calf pain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Negative test",
     "q": "The rapid leptospira test is negative on day 6. What do you do?",
     "sec": "invest",
     "teach": "Rapid IgM sensitivity is 63–72% before day 7 and over 90% after. Treat on suspicion and repeat with paired sera; MAT single titre ≥ 1:400 or a four-fold rise confirms.",
     "options": [
      {
       "t": "Treat now and send paired sera (or PCR) later",
       "ok": true,
       "why": "Early sensitivity is only 63–72%, and he is critically ill.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Leptospirosis is excluded; stop there",
       "ok": false,
       "harm": 35,
       "pit": "label",
       "why": "A negative test before day 7 cannot exclude the disease."
      },
      {
       "t": "Wait for the culture",
       "ok": false,
       "harm": 35,
       "pit": "under",
       "why": "Culture takes 6–8 weeks, so it cannot guide treatment."
      },
      {
       "t": "Repeat the test tomorrow, then decide",
       "ok": false,
       "harm": 30,
       "pit": "under",
       "why": "Treatment must not wait in severe disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which regimen?",
     "sec": "manage",
     "teach": "Severe disease, 7 days: IV penicillin G 1.5 million units 6-hourly (drug of choice), or IV doxycycline 100 mg twice daily, or IV ceftriaxone 2 g once daily.",
     "options": [
      {
       "t": "IV penicillin G 1.5 million units 6-hourly, or ceftriaxone 2 g once daily, for 7 days",
       "ok": true,
       "why": "Both are listed regimens for severe adult disease.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Oral doxycycline 100 mg twice daily at home",
       "ok": false,
       "harm": 35,
       "pit": "under",
       "why": "The oral regimen is for mild disease; he has organ failure."
      },
      {
       "t": "Azithromycin 500 mg for 3 days",
       "ok": false,
       "harm": 30,
       "pit": "under",
       "why": "That is a mild-disease regimen, not one for Weil's disease."
      },
      {
       "t": "Penicillin G 15 million units 6-hourly",
       "ok": false,
       "harm": 30,
       "pit": "under",
       "why": "This is ten times the listed dose of 1.5 million units."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What support does he need? Select all.",
     "sec": "manage",
     "teach": "Supportive care: oxygen and ventilation, careful fluids, renal replacement therapy, blood products, and referral to a higher centre.",
     "options": [
      {
       "t": "Oxygen with early ventilation, in intensive care",
       "ok": true,
       "why": "RR over 30, haemoptysis and hypoxia suggest alveolar haemorrhage.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Careful fluids and early dialysis planning",
       "ok": true,
       "why": "AKI usually recovers when it is supported.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Potassium monitoring, with blood products for bleeding",
       "ok": true,
       "why": "Low potassium and low platelets are both part of this illness.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Diclofenac injection for the calf pain",
       "ok": false,
       "harm": 30,
       "pit": "under",
       "why": "NSAIDs worsen kidney injury and bleeding."
      },
      {
       "t": "Large rapid saline loads until urine flows",
       "ok": false,
       "harm": 30,
       "pit": "under",
       "why": "Fluid must be careful because his lungs are bleeding and leaking."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevention",
     "scene": "<p>Soldiers are being sent into the same <b>flooded</b> area for two weeks. The team includes a <b>pregnant</b> medical officer.</p>",
     "q": "What prophylaxis do you advise?",
     "sec": "manage",
     "teach": "Doxycycline 200 mg once weekly from 1–2 days before until the end of high-risk exposure; adults only; not in pregnancy.",
     "options": [
      {
       "t": "Doxycycline 200 mg once weekly for the soldiers; not for the pregnant officer",
       "ok": true,
       "why": "This is the listed regimen, and pregnancy is an exclusion.",
       "ref": "Leptospirosis chapter [1]"
      },
      {
       "t": "Doxycycline 200 mg weekly for everyone, including her",
       "ok": false,
       "harm": 25,
       "pit": "under",
       "why": "Doxycycline prophylaxis is not given in pregnancy."
      },
      {
       "t": "Penicillin injections daily for two weeks",
       "ok": false,
       "harm": 15,
       "pit": "under",
       "why": "Daily penicillin is not the listed prophylaxis."
      },
      {
       "t": "Nothing works; treat them if they fall ill",
       "ok": false,
       "harm": 20,
       "pit": "under",
       "why": "Weekly doxycycline is advised for high-risk short exposures."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>High bilirubin with near-normal ALT + AKI + calf pain</b> = leptospirosis, not hepatitis.</li><li>The rapid IgM test misses about a third before day 7: treat on suspicion.</li><li>Severe: penicillin G 1.5 MU 6-hourly or ceftriaxone 2 g daily for 7 days, with ICU support.</li><li>Haemoptysis on days 4–6 warns of alveolar haemorrhage.</li></ul>"
  });

  add({
   "id": "typhoid-week3-cipro-perforation-cook",
   "chapter": "enteric-adult",
   "chapterTitle": "Enteric (Typhoid) Fever — Adults",
   "title": "The fever that antibiotics did not touch",
   "teaser": "A 29-year-old hotel cook has had fever for 18 days. She took ciprofloxacin for a week with no benefit, because her Widal test was 'positive'. This morning she had sudden severe abdominal pain, and her abdomen is now rigid.",
   "specialty": "Medicine / Surgery",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Week Three Danger",
   "diagnosis": "Enteric fever with ileal perforation (fluoroquinolone-resistant)",
   "patient": "Woman, 29, cook",
   "setting": "District hospital with surgeon",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "128",
    "BP": "92/58",
    "RR": "26"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Delay to surgery after perforation raises mortality sharply."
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
     "t": "Resuscitate and operate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Resistance and carriage",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "delay",
     "t": "Delaying surgery."
    },
    {
     "id": "resist",
     "t": "Ignoring resistance."
    }
   ],
   "intro": "<p><b>Day 18</b> of fever, failed ciprofloxacin, then sudden pain and a <b>rigid abdomen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever pattern, bowels, bleeding, treatment, pregnancy, work",
       "a": "<b>Fever rose stepwise; constipated then loose; no melaena; ciprofloxacin 7 days, taken fully; period normal last week; cooks for guests.</b>",
       "k": "key",
       "min": 1,
       "why": "Step-ladder fever and full adherence suggest resistance; her job matters later.",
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
       "t": "Abdomen, liver dullness, rectal examination, mental state",
       "a": "<b>Board-like rigidity, absent bowel sounds, loss of liver dullness; no melaena; alert but toxic.</b>",
       "k": "key",
       "min": 1,
       "why": "Absent sounds with guarding in week 3 signals perforation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Erect chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Free air under the right diaphragm.</b>",
       "k": "key",
       "why": "Free air confirms a perforated viscus.",
       "sec": "invest"
      },
      {
       "t": "Blood culture, CBC, creatinine, lactate, cross-match",
       "tier": 1,
       "tat": 45,
       "a": "<b>WBC 15,800 (was 3,900 last week); Hb 9.6; creatinine 1.5; culture sent.</b>",
       "k": "key",
       "why": "A high count in typhoid suggests perforation or another diagnosis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What has happened?",
     "sec": "complications",
     "teach": "Ileal perforation occurs in 1–3%, in weeks 2–3, with sudden pain, peritonitis and free air.",
     "options": [
      {
       "t": "Typhoid ileal perforation with peritonitis",
       "ok": true,
       "why": "Week 3, sudden pain, rigidity and free air fit exactly.",
       "ref": "Enteric fever chapter, complications"
      },
      {
       "t": "Relapse of typhoid",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "Relapse comes 2–3 weeks after recovery and does not cause free air."
      },
      {
       "t": "Ciprofloxacin gastritis",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Gastritis does not cause rigidity or free air."
      },
      {
       "t": "Typhoid hepatitis",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "Hepatitis does not explain peritonitis or free gas."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Resuscitate",
     "multi": true,
     "q": "What do you do in the next hour? Select all.",
     "sec": "manage",
     "teach": "Perforation: nil by mouth, IV fluids, ceftriaxone + metronidazole, early surgery.",
     "options": [
      {
       "t": "Nil by mouth, IV fluids and close monitoring",
       "ok": true,
       "why": "She is shocked and going to theatre.",
       "ref": "Enteric fever chapter, section C"
      },
      {
       "t": "Ceftriaxone 2 g IV plus metronidazole 500 mg IV 8-hourly",
       "ok": true,
       "why": "This covers Salmonella and the gut anaerobes in the peritoneum.",
       "ref": "Enteric fever chapter, drugs"
      },
      {
       "t": "Call the surgeon now for early operation",
       "ok": true,
       "why": "Delay to surgery raises mortality sharply.",
       "ref": "Enteric fever chapter, section C"
      },
      {
       "t": "Continue oral ciprofloxacin at a higher dose",
       "ok": false,
       "harm": 35,
       "pit": "resist",
       "why": "She has already failed it and cannot absorb tablets now."
      },
      {
       "t": "Observe for 24 hours on IV fluids alone",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Peritonitis with free air needs surgery, not watching."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operation",
     "q": "The surgeon asks what the plan is for the ileum.",
     "sec": "manage",
     "teach": "Early surgery with simple closure or resection.",
     "options": [
      {
       "t": "Early laparotomy: simple closure or resection according to the findings",
       "ok": true,
       "why": "These are the operations the chapter lists.",
       "ref": "Enteric fever chapter, section C"
      },
      {
       "t": "Percutaneous drain and antibiotics only",
       "ok": false,
       "harm": 30,
       "pit": "delay",
       "why": "A drain alone leaves the hole in the bowel leaking."
      },
      {
       "t": "Wait until the fever has settled",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "The fever will not settle with ongoing peritonitis."
      },
      {
       "t": "Appendicectomy through a small incision",
       "ok": false,
       "harm": 25,
       "pit": "delay",
       "why": "The disease is in the ileum, so the whole bowel must be inspected."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Widal & resistance",
     "scene": "<p>Blood culture grows <b>Salmonella Typhi</b>: resistant to ciprofloxacin, sensitive to azithromycin and ceftriaxone.</p>",
     "q": "What is the lesson for the ward?",
     "sec": "invest",
     "teach": "A single Widal titre should not decide treatment. Take a blood culture before the first dose. Ciprofloxacin only if the isolate is sensitive; azithromycin or cefixime otherwise.",
     "options": [
      {
       "t": "Culture before antibiotics; ciprofloxacin only when the isolate is sensitive",
       "ok": true,
       "why": "Fluoroquinolone resistance is common in South Asia, and Widal misleads.",
       "ref": "Enteric fever chapter, sections A and D"
      },
      {
       "t": "A positive Widal is enough to start ciprofloxacin",
       "ok": false,
       "harm": 25,
       "pit": "resist",
       "why": "False positives are common, and her isolate was resistant."
      },
      {
       "t": "Double the ciprofloxacin dose next time",
       "ok": false,
       "harm": 25,
       "pit": "resist",
       "why": "A higher dose does not overcome established resistance."
      },
      {
       "t": "Use meropenem for every typhoid",
       "ok": false,
       "harm": 15,
       "pit": "resist",
       "why": "Meropenem is for XDR typhoid guided by culture."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back to the kitchen",
     "q": "She recovers. Thirteen months later her stool still grows S. Typhi (now fluoroquinolone-sensitive), and she has gallstones.",
     "sec": "manage",
     "teach": "Chronic carrier: stool positive over 12 months. Prolonged therapy, for example ciprofloxacin 750 mg twice daily for 4 weeks if sensitive; cholecystectomy if gallstones. Food handlers matter most.",
     "options": [
      {
       "t": "Chronic carrier: ciprofloxacin 750 mg twice daily for 4 weeks, cholecystectomy, and no food handling meanwhile",
       "ok": true,
       "why": "Prolonged sensitive-drug therapy and removing the gallstones treat carriage.",
       "ref": "Enteric fever chapter, section E"
      },
      {
       "t": "No action, as she feels well",
       "ok": false,
       "harm": 30,
       "pit": "resist",
       "why": "A healthy carrier who cooks can infect many people."
      },
      {
       "t": "Repeat the Widal test to see whether she is cured",
       "ok": false,
       "harm": 20,
       "pit": "resist",
       "why": "Antibody tests cannot show clearance of carriage."
      },
      {
       "t": "One week of azithromycin",
       "ok": false,
       "harm": 20,
       "pit": "resist",
       "why": "A short course treats acute illness, not gallbladder carriage."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Weeks 2–3 are the danger weeks: <b>sudden pain + rigidity = perforation</b>.</li><li>Nil by mouth, fluids, <b>ceftriaxone + metronidazole</b>, early surgery.</li><li>Do not treat on a single Widal. Culture first; ciprofloxacin only if sensitive.</li><li>Stool positive over 12 months = carrier: 4 weeks of therapy ± cholecystectomy.</li></ul>"
  });

  add({
   "id": "afi-pregnant-zhemgang-eschar-waistband",
   "chapter": "afi-adult",
   "chapterTitle": "Acute Fever Without a Focus",
   "title": "Five days of fever and nothing to find",
   "teaser": "A 30-year-old farmer from Zhemgang, 20 weeks pregnant, has had fever and headache for 5 days in October. Amoxicillin has not helped. Her notes say 'viral fever, no focus'. Today she is breathless, and her blood pressure is falling.",
   "specialty": "General medicine",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Under the Waistband",
   "diagnosis": "Severe scrub typhus in pregnancy, presenting as fever without a focus",
   "patient": "Woman, 30, 20 weeks pregnant",
   "setting": "District hospital, October",
   "vitals": {
    "Temp": "39.3 °C",
    "BP": "88/54",
    "RR": "30",
    "SpO2": "91%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Undiagnosed scrub typhus progresses to shock and ARDS without the right antibiotic."
   },
   "objectives": [
    {
     "t": "Find the clue",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat empirically",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Adapt to pregnancy",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "search",
     "t": "Not searching for the focus."
    },
    {
     "id": "drug",
     "t": "Wrong antibiotic or drug."
    }
   ],
   "intro": "<p><b>Five days</b> of fever in harvest season, no response to amoxicillin, now <b>shock</b>, in pregnancy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fields, animals, travel, water, contacts, drugs, bleeding, fetal movements",
       "a": "<b>Cut grass and harvested cardamom 2 weeks ago; no travel; no flood water; took amoxicillin and paracetamol; no bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Field exposure in October raises scrub typhus; beta-lactams do not treat it.",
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
       "t": "Undress and look: groin, axilla, waistline; nodes, neck, abdomen, fetal heart",
       "a": "<b>A small painless black scab under the waistband; tender groin node; neck soft; chest crackles; fetal heart 160.</b>",
       "k": "key",
       "min": 1,
       "why": "The eschar hides in covered areas, so an undressed search makes the diagnosis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Malaria RDT, dengue NS1/IgM, scrub IgM",
       "tier": 1,
       "tat": 20,
       "a": "<b>Malaria and dengue negative; scrub typhus IgM pending until tomorrow.</b>",
       "k": "key",
       "why": "Rule out malaria and dengue quickly; treatment does not wait for serology.",
       "sec": "invest"
      },
      {
       "t": "FBC, LFT, creatinine, blood culture, urine, chest X-ray",
       "tier": 1,
       "tat": 60,
       "a": "<b>Platelets 88,000; ALT 140; creatinine 1.3; bilateral interstitial shadowing; culture sent.</b>",
       "k": "key",
       "why": "Low platelets, raised ALT and lung shadows suggest severe rickettsial illness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "What is the most likely cause?",
     "sec": "presentation",
     "teach": "Look hard for an eschar in the groin, axilla and waistline. Eschar, nodes, low platelets and raised ALT in a farmer in October suggest scrub typhus.",
     "options": [
      {
       "t": "Scrub typhus with shock and lung involvement",
       "ok": true,
       "why": "Eschar, node, season, exposure and lack of amoxicillin response all fit.",
       "ref": "Acute fever chapter, typical patient"
      },
      {
       "t": "Viral fever; continue paracetamol",
       "ok": false,
       "harm": 40,
       "pit": "search",
       "why": "She has an eschar and shock, so this label is unsafe."
      },
      {
       "t": "Dengue",
       "ok": false,
       "harm": 20,
       "pit": "search",
       "why": "NS1 is negative and dengue does not cause an eschar."
      },
      {
       "t": "Anthrax",
       "ok": false,
       "harm": 15,
       "pit": "search",
       "why": "A painless scab with rickettsial features and a field history fits scrub typhus better."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnancy drug",
     "q": "Which antibiotic covers scrub typhus here?",
     "sec": "populations",
     "teach": "Azithromycin for scrub typhus in pregnancy (scrub chapter: 500 mg once daily for 7 days, IV if severe).",
     "options": [
      {
       "t": "Azithromycin 500 mg daily, IV because she is severely ill",
       "ok": true,
       "why": "It is the pregnancy choice, and the IV route suits shock.",
       "ref": "Acute fever chapter, populations; Scrub typhus chapter"
      },
      {
       "t": "Higher-dose amoxicillin",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Orientia lives inside cells and does not respond to penicillins."
      },
      {
       "t": "Gentamicin alone",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Aminoglycosides do not work against Orientia, and it risks harm to the fetus."
      },
      {
       "t": "Doxycycline 1,000 mg twice daily",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the usual 100 mg dose, and azithromycin is the choice in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sepsis bundle",
     "multi": true,
     "q": "She is shocked, and serology is pending. What else now? Select all.",
     "sec": "manage",
     "teach": "Danger signs: sepsis bundle with ceftriaxone plus scrub cover. In scrub typhus the lungs leak, so fluids are careful with early vasopressors.",
     "options": [
      {
       "t": "Blood culture, then ceftriaxone 2 g IV alongside azithromycin",
       "ok": true,
       "why": "Bacterial sepsis cannot be excluded at the bedside.",
       "ref": "Acute fever chapter, management"
      },
      {
       "t": "Oxygen and careful fluid boluses with early vasopressor planning",
       "ok": true,
       "why": "The lungs are already wet, so fluid is given in small reassessed steps.",
       "ref": "Scrub typhus chapter, severe disease"
      },
      {
       "t": "Left tilt, fetal monitoring and obstetric involvement",
       "ok": true,
       "why": "Scrub typhus is linked to miscarriage and preterm birth.",
       "ref": "Scrub typhus chapter, pregnancy"
      },
      {
       "t": "Diclofenac injection for the fever",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "NSAIDs are avoided, both in undifferentiated fever and in pregnancy."
      },
      {
       "t": "Wait for the scrub IgM before any antibiotic",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Waiting a day in shock costs lives."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Expected course",
     "q": "After 48 hours of azithromycin she is afebrile. What does that tell you?",
     "sec": "presentation",
     "teach": "Defervescence is expected within about 48 hours of the right drug; if not, rethink the diagnosis.",
     "options": [
      {
       "t": "The response supports scrub typhus; complete the 7-day course",
       "ok": true,
       "why": "Rapid defervescence is typical once treatment is effective.",
       "ref": "Acute fever chapter; Scrub typhus chapter"
      },
      {
       "t": "She is cured; stop today",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Stopping early risks relapse, so the course is completed."
      },
      {
       "t": "The fever would have gone anyway",
       "ok": false,
       "harm": 15,
       "pit": "search",
       "why": "She was deteriorating until the right drug was started."
      },
      {
       "t": "Change to amoxicillin to finish",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Amoxicillin does not treat Orientia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next patient",
     "scene": "<p>The next patient is a non-pregnant 40-year-old with 5 days of fever, a groin eschar, stable observations and platelets of 110,000.</p>",
     "q": "Treatment?",
     "sec": "drugs",
     "teach": "Doxycycline 100 mg twice daily for 7 days; expect defervescence within 48 hours.",
     "options": [
      {
       "t": "Doxycycline 100 mg twice daily for 7 days, reviewed at 48 hours",
       "ok": true,
       "why": "This is the standard first-line outpatient treatment.",
       "ref": "Acute fever chapter, drugs"
      },
      {
       "t": "Transfuse platelets first",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "A count of 110,000 without bleeding needs no transfusion."
      },
      {
       "t": "Ceftriaxone alone for 7 days",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Cephalosporins do not treat Orientia."
      },
      {
       "t": "Send home with paracetamol until IgM returns",
       "ok": false,
       "harm": 30,
       "pit": "search",
       "why": "An eschar with fever is enough to treat today."
      }
     ]
    }
   ],
   "debrief": "<ul><li>'No focus' means <b>look again</b>: groin, axilla, waistline, under the breasts.</li><li>Beta-lactam failure + field exposure + eschar = <b>scrub typhus</b>.</li><li>Pregnancy: azithromycin. Otherwise doxycycline 100 mg twice daily for 7 days.</li><li>Shock: do not wait for serology; add ceftriaxone. No fever response at 48 h = rethink.</li></ul>"
  });
})();
