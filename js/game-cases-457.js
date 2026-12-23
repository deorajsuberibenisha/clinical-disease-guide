/* Clinical Quest cases, set 457 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: children in danger.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "enteric-10y-day16-quiet-belly-perforation",
   "chapter": "enteric-child",
   "chapterTitle": "Enteric (Typhoid) Fever — Children",
   "title": "The day the pain moved",
   "teaser": "A 10-year-old boy from a boarding school in Trashigang has had typhoid for 16 days. He took ciprofloxacin from a shop for three days. This morning his belly pain became sudden and sharp, then 'a little better'. He lies very still, and the fever has dropped.",
   "specialty": "Paediatric surgery",
   "hue": 65,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Week Three",
   "diagnosis": "Intestinal perforation from typhoid fever",
   "patient": "Boy, 10 (26 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "148",
    "BP": "86/50",
    "Belly": "hard"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Bowel contents are spreading through his belly."
   },
   "objectives": [
    {
     "t": "Read the false calm",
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
     "t": "Stop the school outbreak",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Day <b>16</b> of typhoid: <b>sudden pain</b>, then stillness and a <b>falling fever</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day of fever, drugs and doses, stool, blood, pain start, vomiting, urine, others ill, water, vaccine",
       "a": "<b>16 days; ciprofloxacin 3 days only; black stool yesterday; pain at 6 am like a knife; green vomit; no urine since midnight; five boys ill; water from a stream.</b>",
       "k": "key",
       "min": 1,
       "why": "Week 2–3 is when ulcers burst; black stool shows deep ulcers; five ill boys show a common source.",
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
       "t": "Belly, liver dullness, hernias, chest, refill, mind, spots, spleen",
       "a": "<b>Belly tight as a board, silent; liver dullness gone; refill 5 s; spleen 2 cm; drowsy.</b>",
       "k": "key",
       "min": 1,
       "why": "Lost liver dullness means free gas; a falling fever with a fast pulse is shock, not recovery.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Upright chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>Gas under both diaphragms.</b>",
       "k": "key",
       "why": "It proves the hole; if absent, the belly still decides.",
       "sec": "invest"
      },
      {
       "t": "Lactate, CBC, group, blood culture, potassium",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lactate 5.2; WBC 3,100; Hb 8.1; K 2.8; culture sent.</b>",
       "k": "key",
       "why": "A low white count is common in typhoid, and does not exclude peritonitis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Better?",
     "q": "The fever is gone and the pain is less. What do you think?",
     "sec": "complications",
     "teach": "Perforation: week 2–3: sudden pain, rigid belly; then a deceptive calm with rising pulse and falling BP and temperature.",
     "options": [
      {
       "t": "Perforation with shock: false calm",
       "ok": true,
       "why": "Pulse 148 with a hard belly is not recovery.",
       "ref": "Enteric child chapter, complications"
      },
      {
       "t": "The ciprofloxacin has worked",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Three days cannot do this, and the belly is hard."
      },
      {
       "t": "Appendicitis for certain",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Sixteen days of fever came first."
      },
      {
       "t": "Constipation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not cause gas under the diaphragm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour (26 kg)? Select all.",
     "sec": "manage",
     "teach": "Nil by mouth, NG tube, RL 10–20 mL/kg = 260–520 mL boluses, ceftriaxone 80 mg/kg = 2.08 → 2 g + metronidazole 7.5–10 mg/kg = 195–260 mg 8-hourly, K, blood, urgent surgeon.",
     "options": [
      {
       "t": "Ringer's lactate 260–520 mL boluses with reassessment, stomach tube, oxygen",
       "ok": true,
       "why": "This is 10–20 mL/kg × 26 kg.",
       "ref": "Enteric child chapter, perforation; Shock child chapter"
      },
      {
       "t": "Ceftriaxone 2 g and metronidazole about 200 mg IV",
       "ok": true,
       "why": "80 mg/kg is 2.08 g, capped at 2 g; gut germs need metronidazole.",
       "ref": "Enteric child chapter, perforation; metronidazole dose STANDARD"
      },
      {
       "t": "Call the surgeon now",
       "ok": true,
       "why": "He needs surgery within hours.",
       "ref": "Enteric child chapter, perforation"
      },
      {
       "t": "Barium enema",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It spills barium into his belly."
      },
      {
       "t": "Oral azithromycin",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "His gut has a hole in it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When",
     "q": "The surgeon asks, 'Resuscitate for two days first?' What do you say?",
     "sec": "complications",
     "teach": "Short resuscitation (2–4 h), then laparotomy; each delay worsens. Repair or resect, washout.",
     "options": [
      {
       "t": "Correct fluids, potassium and blood over a few hours, then operate today",
       "ok": true,
       "why": "Stool in the belly undoes every fluid bag.",
       "ref": "Enteric child chapter, complications; timing STANDARD"
      },
      {
       "t": "Two days of antibiotics first",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He would die of sepsis while waiting."
      },
      {
       "t": "Operate in shock without any fluid",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "He could die at induction."
      },
      {
       "t": "Drain only, and no surgery",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "The hole would continue to leak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "Should he get dexamethasone, as in severe typhoid?",
     "sec": "manage",
     "teach": "Dexamethasone 3 mg/kg then 1 mg/kg 6-hourly × 8: only for encephalopathy/shock from toxaemia, by a specialist: not with perforation.",
     "options": [
      {
       "t": "No: it is for typhoid with coma or toxic shock, not for a perforation",
       "ok": true,
       "why": "Steroids hide the belly and slow healing.",
       "ref": "Enteric child chapter, severe"
      },
      {
       "t": "Yes, 78 mg at once",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This dose is for typhoid of the brain."
      },
      {
       "t": "Yes, for a month",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It would invite infection and wound breakdown."
      },
      {
       "t": "Prednisolone by mouth",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "He cannot absorb it, and it is not indicated."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "School",
     "q": "Five other boys have fever. What is needed?",
     "sec": "manage",
     "teach": "Notify DHO; blood cultures; azithromycin 20 mg/kg × 7 days; water boiled/chlorinated, kitchen inspection, screen cooks; vaccine (conjugate). Full courses.",
     "options": [
      {
       "t": "Blood cultures, azithromycin 20 mg/kg daily for 7 days, notify, clean water and test the cooks",
       "ok": true,
       "why": "The next perforation can be prevented this week.",
       "ref": "Enteric child chapter, manage A and C"
      },
      {
       "t": "Ciprofloxacin for 3 days for all",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Short and often resistant: this is what failed him."
      },
      {
       "t": "Send them home by bus",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It spreads disease, and they may perforate far from help."
      },
      {
       "t": "Wait for the first culture",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Those with fever need treatment now."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Typhoid in week 2–3: sudden pain, then calm = perforation.</b></li><li>Fast pulse with falling fever is shock.</li><li>Few hours of resuscitation, then surgery the same day.</li><li>One case in a school: water, kitchen, cultures, full courses.</li></ul>"
  });

  add({
   "id": "malariachild-3y-cerebral-artesunate-3mgkg-black-urine",
   "chapter": "malaria-child",
   "chapterTitle": "Malaria — Children",
   "title": "He will not wake after the fit",
   "teaser": "A 3-year-old boy from Samdrup Jongkhar had a fit with fever two hours ago. He is still asleep. 'Children are sleepy after a febrile fit,' says the clinic. His palms are white as paper, and his breathing is deep.",
   "specialty": "Paediatrics / Infectious disease",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Hour Awake",
   "diagnosis": "Severe falciparum malaria: cerebral malaria with severe anaemia",
   "patient": "Boy, 3 (13 kg)",
   "setting": "District hospital",
   "vitals": {
    "GCS": "8",
    "Temp": "39.9 °C",
    "Hb": "4.1 g/dL",
    "Glucose": "36 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His brain has no sugar and too little blood."
   },
   "objectives": [
    {
     "t": "Know it is not a simple fit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat four dangers at once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Finish and prevent",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Not awake</b> two hours after a fit, <b>white palms</b>, deep breaths.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever days, travel or border, nets, fits, urine colour, drinking, vaccines, drugs, bleeding",
       "a": "<b>Fever for 3 days; family camp by the river across the border; no net; two fits; dark urine; not drinking since morning; vaccines complete.</b>",
       "k": "key",
       "min": 1,
       "why": "Simple febrile fits end with a child who wakes within an hour; the camp gives the cause.",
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
       "t": "GCS (or AVPU), neck, breathing, palms, liver, spleen, refill, rash, eschar",
       "a": "<b>GCS 8; neck soft; deep fast breaths, chest clear; palms white; liver 4 cm, spleen 3 cm; refill 4 s.</b>",
       "k": "key",
       "min": 1,
       "why": "Deep breaths with a clear chest mean acid blood, not pneumonia; liver edge is the baseline for transfusion.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>36 mg/dL.</b>",
       "k": "key",
       "why": "It can cause the coma by itself, and is treated within a minute.",
       "sec": "invest"
      },
      {
       "t": "Rapid test and film",
       "tier": 1,
       "tat": 15,
       "a": "<b>P. falciparum, 11%.</b>",
       "k": "key",
       "why": "It is needed at once in every fever with a fit from a risk area.",
       "sec": "invest"
      },
      {
       "t": "Hb, gas and lactate, group",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 4.1; pH 7.12; lactate 9.</b>",
       "k": "key",
       "why": "Severe anaemia with acidosis needs blood now.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fit",
     "q": "Is it a simple febrile fit?",
     "sec": "complications",
     "teach": "Not normal within 1 hour of a fit = not simple: malaria, meningitis. Any fit with falciparum = danger sign.",
     "options": [
      {
       "t": "No: still unconscious after 2 hours is severe malaria or meningitis until excluded",
       "ok": true,
       "why": "He should be awake within an hour.",
       "ref": "Febrile seizure chapter, danger signs; Malaria child chapter, presentation"
      },
      {
       "t": "Yes, let him sleep",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could die in this sleep."
      },
      {
       "t": "Epilepsy; start phenytoin for life",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Fever and white palms tell another story."
      },
      {
       "t": "Diazepam made him sleepy",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He was not given any diazepam."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you give in the next 15 minutes (13 kg)? Select all.",
     "sec": "manage",
     "teach": "10% dextrose 5 mL/kg = 65 mL; artesunate 3.0 mg/kg (< 20 kg) = 39 mg IV/IM at 0, 12, 24 h; blood: whole 20 mL/kg = 260 mL or red cells 10 mL/kg = 130 mL over 3–4 h; ceftriaxone 80–100 mg/kg = 1.0–1.3 g as meningitis is not excluded.",
     "options": [
      {
       "t": "10% dextrose 65 mL IV",
       "ok": true,
       "why": "The dose is 5 mL/kg × 13 kg = 65 mL.",
       "ref": "Malaria child chapter, severe; dose STANDARD"
      },
      {
       "t": "Artesunate 39 mg IV or IM now, at 12 and at 24 hours",
       "ok": true,
       "why": "Under 20 kg the dose is 3.0 mg/kg.",
       "ref": "Malaria child chapter, severe"
      },
      {
       "t": "Blood: red cells 130 mL or whole blood 260 mL over 3–4 hours",
       "ok": true,
       "why": "Hb 4.1 with acidosis kills within hours.",
       "ref": "Malaria child chapter, severe; Transfusion chapter"
      },
      {
       "t": "Ceftriaxone 1.3 g IV",
       "ok": true,
       "why": "Meningitis can hide behind malaria.",
       "ref": "Malaria child chapter, differential; dose STANDARD"
      },
      {
       "t": "Saline 40 mL/kg fast",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "In malaria with severe anaemia it causes deaths."
      },
      {
       "t": "Quinine tablets by stomach tube",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is weaker, and drops his sugar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pressure",
     "q": "His parents ask for a lumbar puncture 'to be sure'. When do you do it?",
     "sec": "ddx",
     "teach": "Deep coma, breathing trouble, shock: delay LP; treat for both. Do when stable.",
     "options": [
      {
       "t": "Later, when he is stable; treat for meningitis meanwhile",
       "ok": true,
       "why": "Bending him now could stop his breathing.",
       "ref": "Malaria child chapter, differential; LP safety STANDARD"
      },
      {
       "t": "Now, before any drug",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It delays treatment, and may kill him."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "If he does not improve it is needed."
      },
      {
       "t": "Under heavy sedation now",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Sedation would stop his breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 2",
     "q": "He wakes and eats on day 2. What completes the treatment?",
     "sec": "manage",
     "teach": "At least 3 artesunate doses, then full AL: < 15 kg: 1 tablet × 6 doses with milk; primaquine single 0.5 mg/kg = 6.5 mg (not < 6 months). Hb at 7, 14, 28 days: delayed haemolysis.",
     "options": [
      {
       "t": "Artemether–lumefantrine 1 tablet at each of 6 doses with milk, and one dose of primaquine 6.5 mg",
       "ok": true,
       "why": "Under 15 kg it is one tablet per dose; artesunate alone allows relapse.",
       "ref": "Malaria child chapter, manage B"
      },
      {
       "t": "Stop, as he is well",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Parasites would return within weeks."
      },
      {
       "t": "Primaquine 6.5 mg daily for a month",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "For falciparum it is a single dose."
      },
      {
       "t": "Four tablets per dose, like his father",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is four times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warn",
     "q": "What do you tell his family?",
     "sec": "complications",
     "teach": "Check Hb at about day 7, 14 and 28 (haemolysis after artesunate); about 1 in 10 survivors has brain problems: hearing, walking, learning. Nets, report, family test.",
     "options": [
      {
       "t": "Return for dark urine or paleness in the next 4 weeks; check hearing and learning; nets; test the family",
       "ok": true,
       "why": "Late breakdown of red cells and brain effects are both real.",
       "ref": "Malaria child chapter, complications; Hb dates STANDARD"
      },
      {
       "t": "He is immune now",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Children can get severe malaria again."
      },
      {
       "t": "Primaquine for the family without tests",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can destroy red cells in G6PD lack."
      },
      {
       "t": "No follow-up",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Late anaemia would be missed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Child not awake an hour after a fit: glucose and malaria test now.</b></li><li>Under 20 kg: artesunate <b>3 mg/kg</b>. No fast fluid boluses.</li><li>White palms + deep breaths: blood tonight.</li><li>Finish with AL. Watch for dark urine for 4 weeks.</li></ul>"
  });

  add({
   "id": "rhdchild-9y-one-knee-aspirin-missed-injection-chorea",
   "chapter": "rhd-child",
   "chapterTitle": "Acute Rheumatic Fever & RHD — Children",
   "title": "Growing pains and a clumsy hand",
   "teaser": "A 9-year-old girl from a school in Zhemgang had a painful knee, then a painful ankle. She was told 'growing pains'. Now she drops her cup, makes faces, and is scolded at school. This week she is breathless at night.",
   "specialty": "Paediatric cardiology",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Moving Pain",
   "diagnosis": "Acute rheumatic fever with carditis and chorea",
   "patient": "Girl, 9 (24 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "128 asleep 112",
    "SpO2": "94%",
    "RR": "36"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her heart valves are inflamed and her heart is failing."
   },
   "objectives": [
    {
     "t": "Make the diagnosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat heart and germ",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect for ten years or more",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Pain moving</b> from joint to joint, <b>clumsy hands</b>, and breathless at night.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Joints in order, sore throat, days, breath at night, movements in sleep, family, past injections, skin",
       "a": "<b>Knee for 3 days, then ankle, then wrist; sore throat 4 weeks ago; sleeps on two pillows; movements stop in sleep; cousin has valve disease.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain that leaves one joint for the next is rheumatic fever; movements that stop in sleep are chorea, not naughtiness.",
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
       "t": "Heart sounds, pulse asleep, liver, lungs, joints, skin, nodules, hand grip, tongue",
       "a": "<b>Loud blowing murmur at the apex to the armpit; liver 3 cm; crackles; grip that milks; tongue darts; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "The new murmur is a leaking mitral valve; a fast pulse in sleep supports carditis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Echo",
       "tier": 1,
       "tat": 40,
       "a": "<b>Moderate to severe leak of the mitral valve, left heart enlarged, pumping well.</b>",
       "k": "key",
       "why": "Echo is done in every suspected case, as many leaks are silent.",
       "sec": "invest"
      },
      {
       "t": "ESR, CRP, ASO, ECG, throat culture, blood culture",
       "tier": 1,
       "tat": 40,
       "a": "<b>ESR 88; CRP 94; ASO 800; PR 0.22 s; blood culture negative.</b>",
       "k": "key",
       "why": "Proof of streptococcus plus two majors makes the diagnosis; cultures exclude endocarditis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Criteria",
     "q": "Does she meet the criteria?",
     "sec": "presentation",
     "teach": "Major: carditis, arthritis, chorea (3). + minor: fever, ESR/CRP, PR. + strep evidence. Chorea alone is enough.",
     "options": [
      {
       "t": "Yes: carditis, moving arthritis and chorea, with proof of streptococcus",
       "ok": true,
       "why": "Two majors are enough, and she has three.",
       "ref": "RHD child chapter, Jones criteria"
      },
      {
       "t": "Growing pains",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "These come in both legs at night, without fever or murmur."
      },
      {
       "t": "A behaviour problem",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The movements stop in sleep, and she has a murmur."
      },
      {
       "t": "Septic arthritis",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "One hot joint would stay, not move."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Germ",
     "q": "How do you clear streptococcus (24 kg)?",
     "sec": "manage",
     "teach": "Benzathine penicillin IM once: 6 lakh units under 30 kg (STG); also the first prophylactic dose.",
     "options": [
      {
       "t": "Benzathine penicillin 600,000 units deep into the muscle, once, also her first preventive dose",
       "ok": true,
       "why": "She is under 30 kg, so 6 lakh units.",
       "ref": "RHD child chapter, manage 1"
      },
      {
       "t": "Benzathine penicillin 6 million units",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Benzathine penicillin IV",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Into a vein it can kill at once."
      },
      {
       "t": "Throat gargle",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It does not remove the germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heart",
     "multi": true,
     "q": "What does her heart need now? Select all.",
     "sec": "manage",
     "teach": "Moderate–severe carditis: prednisolone 1–2 mg/kg/day = 24–48 mg for 2–4 weeks, taper; furosemide 1 mg/kg = 24 mg; ACE inhibitor; rest while breathless; cardiologist. Anti-inflammatories do not prevent RHD.",
     "options": [
      {
       "t": "Furosemide 24 mg, oxygen and rest while she is breathless",
       "ok": true,
       "why": "The dose is 1 mg/kg × 24 kg = 24 mg.",
       "ref": "RHD child chapter, heart failure; dose STANDARD"
      },
      {
       "t": "Prednisolone 24–48 mg daily for 2–4 weeks, then taper",
       "ok": true,
       "why": "1–2 mg/kg for moderate to severe carditis.",
       "ref": "RHD child chapter, manage 2"
      },
      {
       "t": "Call the paediatric cardiologist",
       "ok": true,
       "why": "A severe leak may need surgery.",
       "ref": "RHD child chapter, heart failure"
      },
      {
       "t": "Large fluid boluses",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They would flood her lungs."
      },
      {
       "t": "Paracetamol only",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It does not control rheumatic inflammation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "How long do the penicillin injections go on?",
     "sec": "populations",
     "teach": "Every 4 weeks (3 if recurrence). With carditis (STG): until 25, or 10 years after the last attack, whichever is longer; longer with lasting valve disease. Chorea: carbamazepine/valproate only if disabling.",
     "options": [
      {
       "t": "Every 4 weeks until age 25 or 10 years after the last attack, whichever is longer, and longer still if her valve stays damaged",
       "ok": true,
       "why": "Each new attack injures the valve more.",
       "ref": "RHD child chapter, duration table (STG)"
      },
      {
       "t": "Until the joints stop hurting",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The joints heal, and the valve is what matters."
      },
      {
       "t": "For 3 months",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would leave her open to the next attack."
      },
      {
       "t": "Only when she has a sore throat",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Many attacks follow a silent infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Missed",
     "q": "Six months later she has missed two injections, because of the road to the BHU. What do you do?",
     "sec": "populations",
     "teach": "Remote: arrange delivery at school/BHU, register, phone reminder, give today (after allergy check), pain relief, involve teacher; check for recurrence.",
     "options": [
      {
       "t": "Give today's dose, arrange it at her school or nearest BHU, add her to the register, phone reminders",
       "ok": true,
       "why": "The best drug is the one that arrives.",
       "ref": "RHD child chapter, populations"
      },
      {
       "t": "Scold the mother",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Scolding keeps families away."
      },
      {
       "t": "Change to tablets twice daily for 10 years",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It protects less, and is easily missed."
      },
      {
       "t": "Two injections today to catch up",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "A double dose does not replace lost weeks."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain that moves from joint to joint + fever = echo.</b></li><li>Clumsy, face-making, dropping things: chorea, not bad behaviour.</li><li>Benzathine 6 lakh under 30 kg, 12 lakh from 30 kg; every 4 weeks for many years.</li><li>Bring the injection to the child.</li></ul>"
  });

  add({
   "id": "preterm-30w-day9-green-aspirate-formula-apnoea",
   "chapter": "preterm-child",
   "chapterTitle": "Preterm & Low-Birth-Weight Newborn",
   "title": "He was doing so well",
   "teaser": "A baby born at 30 weeks in Mongar is nine days old and growing. Yesterday his mother's milk was replaced by formula 'to fatten him'. Today he has pauses in breathing, green fluid in the stomach tube and a tight belly. The plan is more caffeine.",
   "specialty": "Neonatology",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Just Apnoea",
   "diagnosis": "Necrotising enterocolitis",
   "patient": "Boy, born at 30 weeks, day 9 (1.3 kg)",
   "setting": "Neonatal unit",
   "vitals": {
    "Temp": "35.9 °C",
    "HR": "176, dips to 70",
    "Glucose": "58 mg/dL",
    "Belly": "+2.5 cm"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His bowel is dying, and can burst within hours."
   },
   "objectives": [
    {
     "t": "Look behind the apnoea",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rest the bowel and treat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it in the next baby",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>New pauses</b>, <b>green aspirate</b> and a tight belly after <b>formula</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Feeds, change, stool, blood, pauses, fever, lines, steroids before birth, kangaroo care, caffeine level",
       "a": "<b>Full tube feeds; formula since yesterday, 180 mL/kg; blood streak in the stool this morning; six pauses since midnight; vein line out for 4 days; caffeine unchanged.</b>",
       "k": "key",
       "min": 1,
       "why": "A baby stable on caffeine who starts to pause again has a new illness; formula and blood point to the bowel.",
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
       "t": "Belly colour, wall, tenderness, sounds, refill, tone, hernias, line sites",
       "a": "<b>Belly shiny and red on the right, tender, silent; refill 4 s; floppy; no hernia.</b>",
       "k": "key",
       "min": 1,
       "why": "A red, tender wall is bowel injury; an obstructed hernia is a simple cause to exclude.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Belly X-ray, front and side lying",
       "tier": 1,
       "tat": 10,
       "a": "<b>Gas bubbles inside the bowel wall; no free gas.</b>",
       "k": "key",
       "why": "Gas in the wall proves it; free gas would mean a hole and surgery now.",
       "sec": "invest"
      },
      {
       "t": "CBC, platelets, gas, culture, sodium, glucose",
       "tier": 1,
       "tat": 20,
       "a": "<b>Platelets 64,000; pH 7.18; Na 126; WBC 2,900; culture sent.</b>",
       "k": "key",
       "why": "Falling platelets, acid and low sodium mean a severe form.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More caffeine?",
     "q": "What do these new pauses mean?",
     "sec": "ddx",
     "teach": "Apnoea of prematurity: only after excluding sepsis, NEC, glucose, anaemia, temperature. New apnoea at day 9 = illness.",
     "options": [
      {
       "t": "A new illness: with this belly, necrotising enterocolitis",
       "ok": true,
       "why": "He was stable on the same caffeine.",
       "ref": "Preterm chapter, differential and complications"
      },
      {
       "t": "Prematurity: more caffeine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It hides the alarm while the bowel dies."
      },
      {
       "t": "Reflux",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Reflux does not turn the belly red and hard."
      },
      {
       "t": "Normal at his age",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Pauses that return after days of quiet are never normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bowel",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "complications",
     "teach": "Stop all feeds; wide NG tube on free drainage; IV fluids and nutrition; ampicillin 50 mg/kg = 65 mg + gentamicin + metronidazole 7.5 mg/kg ≈ 10 mg; platelets if bleeding; X-ray 6-hourly; surgeon. (STANDARD)",
     "options": [
      {
       "t": "Stop all feeds, drain the stomach, IV fluid",
       "ok": true,
       "why": "The bowel must rest completely.",
       "ref": "STANDARD (not in chapter): necrotising enterocolitis"
      },
      {
       "t": "Ampicillin, gentamicin and metronidazole IV for 10–14 days",
       "ok": true,
       "why": "Germs cross the injured wall into the blood.",
       "ref": "STANDARD (not in chapter): NEC antibiotics"
      },
      {
       "t": "Call the surgeon, X-ray every 6 hours",
       "ok": true,
       "why": "A hole can appear at any hour.",
       "ref": "STANDARD (not in chapter): NEC monitoring"
      },
      {
       "t": "Smaller formula feeds",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Any feed can burst the bowel."
      },
      {
       "t": "An enema for the tight belly",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can tear a fragile bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Free gas",
     "q": "At 4 am the X-ray shows gas around the liver. What does this mean?",
     "sec": "complications",
     "teach": "Perforation: surgery (laparotomy) or bedside drain if < 1,000 g/too unstable. Transfer in warmth.",
     "options": [
      {
       "t": "The bowel has burst: surgery, or a drain first if he is too unstable",
       "ok": true,
       "why": "Stool in the belly kills within a day.",
       "ref": "STANDARD (not in chapter): perforated NEC"
      },
      {
       "t": "Good sign: gas is passing",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This gas is outside the bowel."
      },
      {
       "t": "Wait 24 hours",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He would not survive the delay."
      },
      {
       "t": "Rectal tube",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A tube cannot close a hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevention",
     "q": "How could it have been prevented?",
     "sec": "manage",
     "teach": "Mother's own milk for every preterm; donor milk before formula; slow increases (about 20–30 mL/kg/day), steroids before birth, KMC, hand hygiene; no unneeded antacids or long antibiotics.",
     "options": [
      {
       "t": "Mother's milk, slow increases, kangaroo care and clean hands",
       "ok": true,
       "why": "Human milk is the strongest protection.",
       "ref": "Preterm chapter, feeding; increase rate STANDARD"
      },
      {
       "t": "Formula with extra sugar",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Formula raises the risk of this disease."
      },
      {
       "t": "Antibiotics for all preterm babies for a month",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Long courses raise the risk of this disease."
      },
      {
       "t": "No feeds for the first 2 weeks",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "It weakens the gut, and starves him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mother",
     "q": "His mother says, 'My milk was too thin; it is my fault.' What do you do?",
     "sec": "manage",
     "teach": "Correct: her milk was right. Express every 2–3 h, store; kangaroo when stable; father too; truthful updates; restart with her milk after 7–14 days.",
     "options": [
      {
       "t": "Tell her that her milk is the best medicine; help her express every 2–3 hours for when he can feed again",
       "ok": true,
       "why": "She has done nothing wrong, and her milk will be needed.",
       "ref": "Preterm chapter, feeding and kangaroo care"
      },
      {
       "t": "Tell her to stop expressing",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Her milk supply would dry up."
      },
      {
       "t": "Keep her outside",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "He needs her touch, and she needs him."
      },
      {
       "t": "Say that everything is fine",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He may die, and she must know."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>New apnoea in a stable preterm = new illness</b>: belly, sepsis, sugar, temperature.</li><li>Green aspirate + tight belly + blood = stop feeds, X-ray, antibiotics, surgeon.</li><li>Mother's milk protects more than any drug.</li><li>Honest words and a pump for the mother.</li></ul>"
  });

  add({
   "id": "febrileseizure-5m-meningitis-lp-antibiotic-prior",
   "chapter": "febsz-child",
   "chapterTitle": "Febrile Seizures",
   "title": "Only a fever fit?",
   "teaser": "A 5-month-old girl from Haa had a fit of eight minutes with fever. It was mainly on the left. She had two doses of amoxicillin syrup yesterday. Now she is 'just grumpy', and her neck is soft. The team calls it a simple febrile fit.",
   "specialty": "Paediatrics",
   "hue": 230,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Under Six Months",
   "diagnosis": "Bacterial meningitis presenting as a febrile seizure",
   "patient": "Girl, 5 months (6.5 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.6 °C",
    "Pulse": "178",
    "GCS": "14",
    "Refill": "3 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Meningitis at this age has no stiff neck, and kills within a day."
   },
   "objectives": [
    {
     "t": "Know what is not simple",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test and treat early",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach about true febrile fits",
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
     "t": "Unsafe drug, dose or fluid."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>5 months</b> old, one-sided fit of <b>8 minutes</b>, and already on amoxicillin.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Age, length, side, repeats, waking, feeding, cry, vaccines, antibiotics, contacts, rash, birth",
       "a": "<b>5 months; left arm and face, 8 minutes; one more twitch in the car; high-pitched cry; feeds half; one of three vaccine doses; amoxicillin since yesterday.</b>",
       "k": "key",
       "min": 1,
       "why": "Age under 6 months, one side, and repeat: each one makes it not simple; amoxicillin can hide meningitis.",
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
       "t": "Fontanelle, eyes, tone, skin all over, ears, chest, belly, refill; pick her up",
       "a": "<b>Fontanelle full and tight; cries more when held; two tiny purple spots on the leg; ears red.</b>",
       "k": "key",
       "min": 1,
       "why": "Crying more when cuddled and a full fontanelle are the infant's stiff neck; red ears do not explain it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>62 mg/dL.</b>",
       "k": "key",
       "why": "Low sugar causes fits, and is needed to compare with the CSF.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cloudy; 2,300 white cells, 88% neutrophils; glucose 14; protein 210; Gram negative.</b>",
       "k": "key",
       "why": "CSF sugar 14 ÷ 62 = 0.23: bacterial, even with no germ seen after amoxicillin.",
       "sec": "invest"
      },
      {
       "t": "Blood culture, CBC, sodium, urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>WBC 24,000; Na 128; urine clean; culture sent.</b>",
       "k": "key",
       "why": "Low sodium can cause the next fit.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple?",
     "q": "Is it a simple febrile fit?",
     "sec": "presentation",
     "teach": "Simple: age 6 months–5 years, generalised, < 15 min, once in 24 h, normal within 1 h. She fails: age, side, repeat, behaviour.",
     "options": [
      {
       "t": "No: under 6 months, one-sided and repeated; meningitis until excluded",
       "ok": true,
       "why": "Any one of these is enough.",
       "ref": "Febrile seizure chapter, presentation and populations"
      },
      {
       "t": "Yes, as it was under 15 minutes",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Length is only one of the conditions."
      },
      {
       "t": "Yes, as her neck is soft",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Infants seldom get a stiff neck."
      },
      {
       "t": "Ear infection explains it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Red ears are common in any crying child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "LP",
     "q": "She is stable. The junior says, 'She had amoxicillin, so the lumbar puncture is useless.' Your answer?",
     "sec": "populations",
     "teach": "Prior antibiotics lower Gram/culture yield, but cells, glucose, protein stay abnormal for days. More reason to do LP. If it must wait: antibiotic first.",
     "options": [
      {
       "t": "Do it now: cells, sugar and protein stay abnormal, even when the germ cannot be seen",
       "ok": true,
       "why": "It decides treatment for weeks.",
       "ref": "Febrile seizure chapter, populations; CSF after antibiotics STANDARD"
      },
      {
       "t": "Skip it, and give more amoxicillin",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It undertreats meningitis."
      },
      {
       "t": "Wait 2 days for the drug to wear off",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could be dead in 2 days."
      },
      {
       "t": "CT first, as a routine",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It delays, and is not needed without danger signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you give (6.5 kg)? Select all.",
     "sec": "ddx",
     "teach": "Ceftriaxone 100 mg/kg/day = 650 mg (50 mg/kg 12-hourly = 325 mg); dexamethasone 0.15 mg/kg ≈ 1 mg 6-hourly × 4 days with/before first dose (Hib, STANDARD); isotonic fluid; diazepam 0.3 mg/kg = 2 mg IV if fits > 5 min.",
     "options": [
      {
       "t": "Ceftriaxone 325 mg IV every 12 hours, first dose now",
       "ok": true,
       "why": "This is 100 mg/kg/day × 6.5 kg, in two doses.",
       "ref": "STANDARD (not in chapter): infant meningitis"
      },
      {
       "t": "Dexamethasone 1 mg with the first dose",
       "ok": true,
       "why": "It lowers deafness in Hib, and her vaccines are incomplete.",
       "ref": "STANDARD (not in chapter): adjunct steroid"
      },
      {
       "t": "Isotonic fluid, with sodium checks",
       "ok": true,
       "why": "Sodium is 128, and sugar-water would swell her brain.",
       "ref": "STANDARD (not in chapter): fluid in meningitis"
      },
      {
       "t": "Oral cefixime at home",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It cannot treat meningitis."
      },
      {
       "t": "Diazepam 20 mg if she fits again",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "q": "On day 10 she is well. What must be done before and after home?",
     "sec": "complications",
     "teach": "Hearing test within 4 weeks, head circumference (hydrocephalus), development, complete vaccines, contacts of meningococcus: prophylaxis if proven. (STANDARD)",
     "options": [
      {
       "t": "Hearing test, head size and development checks, and finish her vaccines",
       "ok": true,
       "why": "Deafness is the most common harm, and it hides in babies.",
       "ref": "STANDARD (not in chapter): meningitis follow-up"
      },
      {
       "t": "Phenytoin for life",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Fits in the first days rarely need this."
      },
      {
       "t": "No follow-up",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Deafness would be found too late for speech."
      },
      {
       "t": "No more vaccines",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "She needs them more than ever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "True one",
     "scene": "<p>Next: a <b>2-year-old</b> (12 kg) had one general fit of 2 minutes with a cold. An hour later he plays. Vaccines are complete.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Simple: find fever source, glucose; no EEG, CT, bloods. Teach: on side, nothing in mouth, time it, call at 5 min. About 1 in 3 recur. No daily drug; paracetamol for comfort only.",
     "options": [
      {
       "t": "Reassure and teach: on his side, nothing in the mouth, time it, help at 5 minutes; no daily medicine",
       "ok": true,
       "why": "It does not harm his brain, but may recur in one of three.",
       "ref": "Febrile seizure chapter, manage; recurrence STANDARD"
      },
      {
       "t": "EEG and CT",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "They change nothing in a simple fit."
      },
      {
       "t": "Valproate for 2 years",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Its harm outweighs a harmless fit."
      },
      {
       "t": "Paracetamol day and night to prevent fits",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It does not prevent them."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Febrile fit under 6 months, one-sided, repeated or not awake in an hour = lumbar puncture.</b></li><li>Soft neck does not exclude it in babies. Feel the fontanelle, watch the cuddle.</li><li>Antibiotic syrup hides the germ, not the cells.</li><li>Simple febrile fit: teach, no drugs.</li></ul>"
  });
})();
