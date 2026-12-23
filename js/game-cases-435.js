/* Clinical Quest cases, set 435 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: everyday child problems.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "anaemiachild-14m-milk-1litre-iron-no-rise",
   "chapter": "anaemia-child",
   "chapterTitle": "Anaemia — Children & Adolescents",
   "title": "A litre of milk a day",
   "teaser": "A 14-month-old boy (9 kg) is pale and irritable. He drinks a litre of cow's milk a day and eats soil. His haemoglobin is 6.8 g/dL. His grandmother wants a blood transfusion today, and the clinic suggests iron syrup mixed into his milk.",
   "specialty": "Paediatrics",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not in the Milk",
   "diagnosis": "Severe iron-deficiency anaemia from excess cow's milk",
   "patient": "Boy, 14 months (9 kg)",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "132",
    "RR": "30",
    "Hb": "6.8 g/dL",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Months of iron deficiency at this age harm learning and development."
   },
   "objectives": [
    {
     "t": "Find the cause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Handle non-response",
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
   "intro": "<p>Pale toddler with <b>pica</b>, a <b>litre of milk a day</b>, Hb <b>6.8 g/dL</b>, playing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Milk, foods, pica, birth, jaundice, bleeding, family, development, infections",
       "a": "<b>1 litre of cow's milk daily, little else; eats soil; born at term; no jaundice or bleeding; no family anaemia; walks and babbles.</b>",
       "k": "key",
       "min": 1,
       "why": "Milk displaces iron-rich food and is a classic cause; jaundice or family history would point to haemolysis.",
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
       "t": "Palms, heart failure, liver, spleen, nodes, bruises, nutrition",
       "a": "<b>Severe palmar pallor; no gallop or fast breathing; liver and spleen not enlarged; no nodes or bruises; no wasting or oedema.</b>",
       "k": "key",
       "min": 1,
       "why": "No heart failure means no emergency transfusion; no spleen, nodes or bruises argues against thalassaemia major and leukaemia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC, film, ferritin with CRP",
       "tier": 1,
       "tat": 40,
       "a": "<b>MCV 58, pale small cells, no blasts; white cells and platelets normal; ferritin 4 µg/L; CRP normal.</b>",
       "k": "key",
       "why": "Low ferritin with normal CRP confirms iron deficiency, and the film excludes leukaemia.",
       "sec": "invest"
      },
      {
       "t": "Malaria RDT and stool for ova",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; no ova seen.</b>",
       "k": "key",
       "why": "These look for other treatable causes in a child over one year.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "What is the cause?",
     "sec": "presentation",
     "teach": "Limit cow's milk to under 500 mL/day after 12 months. Excess milk displaces iron-rich food. Ferritin 4 proves deficiency.",
     "options": [
      {
       "t": "Iron deficiency from too much cow's milk and too little food",
       "ok": true,
       "why": "One litre a day is double the limit, and ferritin is 4.",
       "ref": "Anaemia in children chapter"
      },
      {
       "t": "Thalassaemia major",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "He has no big spleen, and ferritin would not be low."
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "White cells and platelets are normal, with no blasts."
      },
      {
       "t": "Lead or soil poisoning is the main cause",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Eating soil is a result of iron deficiency here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Transfuse?",
     "q": "Hb is 6.8 g/dL. He is alert, with no respiratory distress. Transfuse?",
     "sec": "manage",
     "teach": "WHO: transfuse if Hb is under 4 g/dL, or under 6 g/dL with respiratory distress, heart failure, shock, impaired consciousness or high malaria parasitaemia.",
     "options": [
      {
       "t": "No: oral iron with close review",
       "ok": true,
       "why": "He is above both thresholds and stable.",
       "ref": "Anaemia in children chapter, section B (WHO)"
      },
      {
       "t": "Yes: 20 mL/kg packed cells quickly",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is not indicated, and rapid volume can cause heart failure."
      },
      {
       "t": "Yes: any Hb under 7 in a child",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "This is an adult threshold, and children differ."
      },
      {
       "t": "Intramuscular iron weekly",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Oral iron works well; injected iron is for specialists."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Iron",
     "multi": true,
     "q": "Write the plan. Select all that are right.",
     "sec": "manage",
     "teach": "Elemental iron 3 mg/kg/day (up to 6 in severe anaemia): 27–54 mg/day for 9 kg, between meals with water or juice. Albendazole 200 mg at 12–23 months. Continue iron 3 months after Hb is normal.",
     "options": [
      {
       "t": "Elemental iron 27–54 mg once daily with juice, between meals",
       "ok": true,
       "why": "3–6 mg/kg × 9 kg gives 27–54 mg.",
       "ref": "Anaemia in children chapter, section A"
      },
      {
       "t": "Cut milk to under 500 mL a day; add meat, eggs, pulses and greens",
       "ok": true,
       "why": "Without this change the anaemia will return.",
       "ref": "Anaemia in children chapter, section A"
      },
      {
       "t": "Albendazole 200 mg once",
       "ok": true,
       "why": "This is the dose at 12–23 months.",
       "ref": "Anaemia in children chapter, section A"
      },
      {
       "t": "Mix the iron into his milk so that he takes it",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Milk blocks iron absorption."
      },
      {
       "t": "Stop iron as soon as Hb is normal",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Stores need 3 more months of treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four weeks later",
     "scene": "<p>At 4 weeks Hb is <b>7.0 g/dL</b>. His mother says that he takes it every day.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Expect a rise of at least 10 g/L (1 g/dL) at 4 weeks. No rise: adherence and method, ongoing loss, infection, thalassaemia trait.",
     "options": [
      {
       "t": "Check how it is given, then ongoing loss and infection, then Hb electrophoresis",
       "ok": true,
       "why": "A rise of 0.2 is a failure, and the causes are checked in order.",
       "ref": "Anaemia in children chapter, section A"
      },
      {
       "t": "Accept it; iron takes a year",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "A rise of at least 1 g/dL is expected by 4 weeks."
      },
      {
       "t": "Give 270 mg of iron a day",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "That is 30 mg/kg/day, a toxic dose."
      },
      {
       "t": "Transfuse, as iron has failed",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "He is stable, and the reason must be found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another child",
     "scene": "<p>A 2-year-old (11 kg) with <b>Hb 3.8 g/dL</b> arrives grunting, with a gallop and a liver at 5 cm.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Packed red cells 10 mL/kg over 3–4 hours (110 mL) with furosemide 1 mg/kg in heart failure.",
     "options": [
      {
       "t": "Admit: oxygen, packed cells 110 mL over 3–4 hours, furosemide 11 mg",
       "ok": true,
       "why": "10 mL/kg slowly with 1 mg/kg furosemide is the failure protocol.",
       "ref": "Anaemia in children chapter, section B"
      },
      {
       "t": "Saline 20 mL/kg for the fast pulse",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "He is in heart failure, and a bolus could kill him."
      },
      {
       "t": "Oral iron 6 mg/kg/day and review",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Iron takes weeks, and he may die today."
      },
      {
       "t": "Packed cells 40 mL/kg over 1 hour",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Four times the volume, given fast, would overload his heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li>After 12 months: <b>milk under 500 mL a day</b>.</li><li>Iron 3 mg/kg/day (up to 6 if severe), with juice, never milk; until 3 months after Hb is normal.</li><li>Transfuse: Hb < 4, or < 6 with distress or failure. <b>10 mL/kg over 3–4 h</b>.</li><li>Expect +1 g/dL at 4 weeks; if not, check giving, loss, infection, then electrophoresis.</li></ul>"
  });

  add({
   "id": "wormschild-6y-roundworm-obstruction-albendazole-now",
   "chapter": "worms-child",
   "chapterTitle": "Worm Infestations",
   "title": "A bundle of worms",
   "teaser": "A 6-year-old girl from Zhemgang has colicky belly pain and has vomited bile and a long pale worm. Her abdomen is distended, with a rope-like lump. The health assistant has albendazole ready and says, 'Kill the worms and it will clear.'",
   "specialty": "Paediatrics / Surgery",
   "hue": 75,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Rest the Gut First",
   "diagnosis": "Intestinal obstruction from roundworms (ascariasis)",
   "patient": "Girl, 6 (18 kg)",
   "setting": "District hospital with surgeon",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "124",
    "BP": "94/60",
    "CRT": "2 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A blocked bowel can twist, die and perforate."
   },
   "objectives": [
    {
     "t": "Recognise obstruction",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat in the right order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next one",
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
   "intro": "<p>Colic, bilious vomiting <b>with a worm</b>, distension and a <b>rope-like mass</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, vomiting, stool and wind, blood, previous worms, deworming, fits",
       "a": "<b>Colic for 2 days; bilious vomits; no stool or wind since yesterday; no blood; passed worms last year; never dewormed.</b>",
       "k": "key",
       "min": 1,
       "why": "No stool or wind means obstruction, and a worm in the vomit gives the cause.",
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
       "t": "Hydration, distension, mass, tenderness, bowel sounds, hernia sites, scars",
       "a": "<b>Dry mouth; distended; mobile rope-like mass; tender without guarding; loud bowel sounds; no hernia or scar.</b>",
       "k": "key",
       "min": 1,
       "why": "No guarding means that conservative treatment is safe for now.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Abdominal X-ray and ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Dilated loops with fluid levels; a tangled mass of worms in the ileum; no free air.</b>",
       "k": "key",
       "why": "This confirms obstruction by worms and excludes perforation.",
       "sec": "invest"
      },
      {
       "t": "CBC, electrolytes",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 9.4; eosinophils 12%; K 3.1.</b>",
       "k": "key",
       "why": "Eosinophilia and mild anaemia fit, and low potassium must be corrected.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is the diagnosis?",
     "sec": "presentation",
     "teach": "Obstruction from worms: colicky pain, vomiting (worms), distension, palpable worm mass.",
     "options": [
      {
       "t": "Small bowel obstruction from a roundworm bolus",
       "ok": true,
       "why": "The worm, rope-like mass and fluid levels fit together.",
       "ref": "Worm chapter, presentation"
      },
      {
       "t": "Intussusception",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "That gives redcurrant stool and a sausage mass, usually in younger children."
      },
      {
       "t": "Simple constipation",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Bile vomiting with fluid levels is not constipation."
      },
      {
       "t": "Appendicitis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "She has a mobile mass and no local peritonism."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First treatment",
     "multi": true,
     "q": "What do you do first? Select all.",
     "sec": "manage",
     "teach": "Roundworm obstruction: NG suction and IV fluids; anthelmintic only after obstruction settles; surgery if there is no resolution.",
     "options": [
      {
       "t": "Nil by mouth and nasogastric suction",
       "ok": true,
       "why": "This rests and decompresses the blocked bowel.",
       "ref": "Worm chapter, management"
      },
      {
       "t": "IV fluids with potassium correction",
       "ok": true,
       "why": "She is dry, and her potassium is 3.1.",
       "ref": "Worm chapter, management; potassium STANDARD"
      },
      {
       "t": "Surgical review now, with repeated examination",
       "ok": true,
       "why": "Guarding or no resolution means an operation.",
       "ref": "Worm chapter, management"
      },
      {
       "t": "Albendazole 400 mg straight away",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Killing or stirring the worms during obstruction can make it worse."
      },
      {
       "t": "A strong oral laxative",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Pushing against a blockage risks perforation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to deworm",
     "q": "After 36 hours she passes stool with worms, and the mass has gone. What now?",
     "sec": "manage",
     "teach": "Anthelmintic after obstruction settles: albendazole 400 mg once (200 mg at 12–23 months).",
     "options": [
      {
       "t": "Albendazole 400 mg once now",
       "ok": true,
       "why": "The bowel is open, so treatment is safe and needed.",
       "ref": "Worm chapter, management and drugs"
      },
      {
       "t": "No drug; the worms have all gone",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Many remain, and obstruction can recur."
      },
      {
       "t": "Albendazole 4,000 mg once",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Ivermectin 200 µg/kg for 2 days",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "That is the treatment for strongyloides."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it goes wrong",
     "q": "Suppose instead that at 24 hours she has fever, guarding and a pulse of 150. What does that mean?",
     "sec": "complications",
     "teach": "Complications: volvulus, perforation. Peritonism or failure to resolve = surgery.",
     "options": [
      {
       "t": "Strangulation or perforation: resuscitate, antibiotics and laparotomy now",
       "ok": true,
       "why": "Peritonism with fever means that the bowel is dying.",
       "ref": "Worm chapter, complications; antibiotics STANDARD"
      },
      {
       "t": "Worms are dying: a good sign",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Fever and guarding are never a good sign here."
      },
      {
       "t": "Give more time on suction",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Delay after peritonism costs bowel and life."
      },
      {
       "t": "Give morphine and review tomorrow",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Relieve pain, but do not delay surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "Before discharge, what prevents a recurrence? Her classmate, aged 7, has hookworm and Hb 8.2.",
     "sec": "presentation",
     "teach": "Family deworming, handwashing, latrine. Hookworm anaemia: albendazole 400 mg once, iron + folic acid 3 months, shoes.",
     "options": [
      {
       "t": "Deworm the family, wash hands and use a latrine; classmate: albendazole, iron for 3 months, shoes",
       "ok": true,
       "why": "Reinfection comes from soil, and hookworm enters through bare feet.",
       "ref": "Worm chapter, typical patient"
      },
      {
       "t": "Deworm only this girl",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The family and soil will reinfect her."
      },
      {
       "t": "Iron alone for the classmate",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Blood loss continues until the hookworms are killed."
      },
      {
       "t": "Monthly albendazole for life",
       "ok": false,
       "harm": 15,
       "pit": "drug",
       "why": "Periodic school deworming is enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Worm in the vomit + distension + no stool = <b>obstruction</b>.</li><li><b>Suction and fluids first; albendazole only when the gut has opened.</b></li><li>Fever or guarding: operate.</li><li>Deworm the family, soap, latrine and shoes. Hookworm: add 3 months of iron.</li></ul>"
  });

  add({
   "id": "asthmachild-7y-silent-chest-normal-co2",
   "chapter": "asthma-child",
   "chapterTitle": "Asthma — Children",
   "title": "The wheeze has stopped",
   "teaser": "A 7-year-old boy (22 kg) with asthma has been breathless since last night. He used his blue inhaler without a spacer, about 20 times. The nurse is relieved, because 'the wheeze has gone'. He is sitting forward, too breathless to speak, and is becoming sleepy.",
   "specialty": "Paediatrics / Emergency",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Silence Is Not Relief",
   "diagnosis": "Life-threatening asthma with a silent chest",
   "patient": "Boy, 7 (22 kg)",
   "setting": "Emergency department, Trashigang",
   "vitals": {
    "SpO2": "86%",
    "RR": "44",
    "Pulse": "158",
    "GCS": "13"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He may stop breathing within minutes."
   },
   "objectives": [
    {
     "t": "Recognise the severity",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat fast",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the next attack",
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
   "intro": "<p>Exhausted child: <b>silent chest</b>, SpO₂ <b>86%</b>, drowsy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, triggers, fever, choking, preventer, past ICU, allergies, smoke",
       "a": "<b>Cold for 2 days; no choking; no preventer; ventilated once last year; father smokes indoors; bukhari in the bedroom.</b>",
       "k": "key",
       "min": 1,
       "why": "A previous ventilation predicts fatal asthma; no choking makes a foreign body unlikely.",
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
       "t": "Speech, effort, air entry both sides, trachea, skin, consciousness",
       "a": "<b>Single words; deep recessions; almost no air entry on either side; trachea central; no urticaria; drowsy.</b>",
       "k": "key",
       "min": 1,
       "why": "Silent chest and drowsiness are life-threatening; equal sides and a central trachea argue against pneumothorax.",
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
       "tat": 5,
       "a": "<b>pH 7.30, pCO₂ 48 mmHg, pO₂ 54 mmHg.</b>",
       "k": "key",
       "why": "A normal or high pCO₂ in a breathless child means he is tiring.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "q": "How severe is this attack?",
     "sec": "presentation",
     "teach": "Wheeze is absent in a severe, tired child (silent chest). Silent chest, drowsiness and desaturation = respiratory failure.",
     "options": [
      {
       "t": "Life-threatening: silent chest, drowsy, SpO₂ 86%",
       "ok": true,
       "why": "Any of these is enough, and he has all three.",
       "ref": "Asthma in children chapter"
      },
      {
       "t": "Improving, as the wheeze has gone",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The wheeze stopped because hardly any air is moving."
      },
      {
       "t": "Moderate: give 2 puffs and observe",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He cannot speak and is drowsy."
      },
      {
       "t": "Panic; ask him to breathe slowly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Hypoxia of 86% is not panic."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First 10 minutes",
     "multi": true,
     "q": "What do you give now? Select all.",
     "sec": "manage",
     "teach": "Life-threatening: oxygen (SpO₂ ≥ 94%), repeated nebulised salbutamol 2.5 mg every 15–20 minutes with ipratropium, steroid (prednisolone 1–2 mg/kg, max 40 mg, or dexamethasone 0.6 mg/kg IM), critical-care transfer.",
     "options": [
      {
       "t": "Oxygen to keep SpO₂ at 94% or more",
       "ok": true,
       "why": "Hypoxia is what kills first.",
       "ref": "Asthma in children chapter, acute attack"
      },
      {
       "t": "Nebulised salbutamol 2.5 mg repeated, driven by oxygen, with ipratropium",
       "ok": true,
       "why": "This is the listed life-threatening treatment.",
       "ref": "Asthma in children chapter, acute attack"
      },
      {
       "t": "Dexamethasone 0.6 mg/kg IM (13 mg)",
       "ok": true,
       "why": "He cannot swallow safely, and 0.6 × 22 = 13 mg.",
       "ref": "Asthma in children chapter, acute attack"
      },
      {
       "t": "Diazepam to calm him",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Sedation removes his remaining drive to breathe."
      },
      {
       "t": "Amoxicillin and a cough syrup",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "Most attacks are viral, and syrup does nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The gas",
     "q": "His pCO₂ is 48 mmHg. A colleague says, 'Nearly normal, good.' Your view?",
     "sec": "complications",
     "teach": "A breathless child should blow off CO₂, so it should be low. Normal or high means exhaustion: call critical care, prepare to ventilate.",
     "options": [
      {
       "t": "He is tiring: call critical care and prepare to support ventilation",
       "ok": true,
       "why": "At RR 44 the pCO₂ should be low.",
       "ref": "Asthma in children chapter, complications; gas reading STANDARD"
      },
      {
       "t": "Good sign: move him to the ward",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He may arrest on the ward."
      },
      {
       "t": "Reduce oxygen so CO₂ falls",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "He is hypoxic, and oxygen must continue."
      },
      {
       "t": "Give bicarbonate",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This is respiratory acidosis, and bicarbonate produces more CO₂."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden change",
     "scene": "<p>He improves, then suddenly worsens: SpO₂ 80%, <b>no breath sounds on the left</b>, trachea pushed to the right.</p>",
     "q": "What do you do?",
     "sec": "complications",
     "teach": "Pneumothorax complicates severe asthma. Tension: decompress immediately, then a chest drain (STANDARD).",
     "options": [
      {
       "t": "Decompress the left chest at once, then a chest drain",
       "ok": true,
       "why": "One silent side with a shifted trachea is tension pneumothorax.",
       "ref": "Asthma in children chapter, complications; procedure STANDARD"
      },
      {
       "t": "Wait for the chest X-ray",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He could arrest before the film is ready."
      },
      {
       "t": "Another salbutamol nebuliser",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Salbutamol does not release trapped air."
      },
      {
       "t": "Decompress the right side",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The silent side is the left."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "q": "Three days later he is well. What matters most to prevent another attack?",
     "sec": "manage",
     "teach": "Daily low-dose inhaled steroid (beclometasone 100–200 µg/day), through a spacer; check technique; written plan; smoke-free home.",
     "options": [
      {
       "t": "Daily inhaled steroid through a spacer, technique check, written plan, no indoor smoke",
       "ok": true,
       "why": "He has never had a preventer and nearly died twice.",
       "ref": "Asthma in children chapter, chronic treatment and family"
      },
      {
       "t": "A new blue inhaler only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Relying on reliever alone is what led to this."
      },
      {
       "t": "Salbutamol syrup every day",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Oral salbutamol does not treat inflammation."
      },
      {
       "t": "Avoid all sport",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Well-controlled children should take part in sport."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Silent chest, drowsy, exhausted</b> = life-threatening, not better.</li><li>Oxygen, repeated salbutamol + ipratropium, steroid, early critical care.</li><li>A <b>normal pCO₂ in a tachypnoeic child is a warning</b>.</li><li>Sudden one-sided silence: decompress. Discharge: inhaled steroid + spacer + plan + smoke-free home.</li></ul>"
  });

  add({
   "id": "utichild-7m-bag-urine-still-hot-48h",
   "chapter": "uti-child",
   "chapterTitle": "Urinary Tract Infection — Children & Neonates",
   "title": "Fever, and a bag of urine",
   "teaser": "A 7-month-old boy (8 kg) has had fever of 39.3 °C for 2 days with no cough or cold. He was told that he was teething. A urine bag result shows 'bacteria ++'. He is vomiting everything. His mother says that his stream only ever dribbles.",
   "specialty": "Paediatrics",
   "hue": 50,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Stream That Dribbles",
   "diagnosis": "Febrile UTI with bladder outlet obstruction (posterior urethral valves suspected)",
   "patient": "Boy, 7 months (8 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.3 °C",
    "Pulse": "158",
    "RR": "38",
    "CRT": "2 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Infection above a blocked bladder destroys kidneys and can cause sepsis."
   },
   "objectives": [
    {
     "t": "Prove it properly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat correctly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the blockage",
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
   "intro": "<p><b>Fever without a focus</b> at 7 months, vomiting, and a <b>poor urinary stream</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, feeding, wet nappies, stream, antenatal scan, stools, vaccines, travel",
       "a": "<b>Two wet nappies today; stream has always dribbled; antenatal scan mentioned 'swollen kidneys', never followed up; no travel.</b>",
       "k": "key",
       "min": 1,
       "why": "A dribbling stream with antenatal hydronephrosis in a boy means valves until excluded.",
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
       "t": "Fontanelle, ears, chest, abdomen, genitalia, spine, perfusion",
       "a": "<b>Fontanelle flat; ears and chest clear; firm midline mass up to the umbilicus; normal foreskin; spine normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The mass is a full bladder; a normal spine argues against a neurogenic bladder.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Catheter urine: microscopy and culture",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pus cells over 50, gram-negative rods; culture sent.</b>",
       "k": "key",
       "why": "A bag sample cannot diagnose UTI; a catheter sample is reliable and also drains him.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, electrolytes, CBC, blood culture",
       "tier": 1,
       "tat": 40,
       "a": "<b>Creatinine 1.1 mg/dL (high for age); K 5.4; WBC 22,000.</b>",
       "k": "key",
       "why": "Raised creatinine and potassium suggest obstructed kidneys.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sample",
     "q": "Why was the bag result not enough?",
     "sec": "invest",
     "teach": "A positive bag cannot diagnose UTI because of contamination; a negative one helps to rule it out. Use clean catch, or a catheter in ill infants.",
     "options": [
      {
       "t": "A positive bag is often contamination; he needs clean catch or a catheter sample",
       "ok": true,
       "why": "He is ill, so the catheter is right for him.",
       "ref": "UTI in children chapter, tests"
      },
      {
       "t": "Bag results are the most accurate",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "They have the highest contamination rate."
      },
      {
       "t": "No urine test is needed; treat the teething",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Teething does not cause 39.3 °C."
      },
      {
       "t": "Wait until he is toilet trained",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Untreated UTI scars kidneys now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "He vomits everything. Which treatment? He is 8 kg.",
     "sec": "manage",
     "teach": "Vomiting or unwell: ceftriaxone 75 mg/kg once daily = 600 mg. Oral cefixime is for well children who can drink. Gentamicin needs adequate urine output.",
     "options": [
      {
       "t": "Ceftriaxone 600 mg IV once daily",
       "ok": true,
       "why": "75 mg/kg × 8 kg = 600 mg; he cannot keep oral drugs down.",
       "ref": "UTI in children chapter, section B"
      },
      {
       "t": "Oral cefixime 64 mg daily at home",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "The dose is right, but he vomits everything and may be obstructed."
      },
      {
       "t": "Gentamicin 60 mg IV daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "His kidneys are impaired and urine output is poor."
      },
      {
       "t": "Ceftriaxone 6 g IV",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times his dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Obstruction",
     "multi": true,
     "q": "What else does he need today? Select all.",
     "sec": "manage",
     "teach": "Suspected valves: bladder drainage by catheter, urgent ultrasound, correct electrolytes, referral to paediatric surgery and nephrology.",
     "options": [
      {
       "t": "Leave the catheter in to drain the bladder",
       "ok": true,
       "why": "Infection behind a blockage will not settle without drainage.",
       "ref": "UTI in children chapter, referral level; drainage STANDARD"
      },
      {
       "t": "Urgent ultrasound of kidneys and bladder",
       "ok": true,
       "why": "It looks for hydronephrosis and a thick bladder.",
       "ref": "UTI in children chapter, sections B and E"
      },
      {
       "t": "Refer to paediatric surgery and nephrology",
       "ok": true,
       "why": "Valves need surgery, and his kidneys need follow-up.",
       "ref": "UTI in children chapter, section E"
      },
      {
       "t": "Press on the bladder every 3 hours",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Pressure drives infected urine up into the kidneys."
      },
      {
       "t": "Potassium-containing fluids to correct vomiting",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "His potassium is 5.4 with impaired kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "48 hours",
     "q": "After 48 hours of ceftriaxone a different infant is still at 39.5 °C. What do you do?",
     "sec": "manage",
     "teach": "Still febrile at 48 hours: check culture and sensitivity, ultrasound for obstruction or abscess.",
     "options": [
      {
       "t": "Check culture sensitivity and scan for obstruction or abscess",
       "ok": true,
       "why": "These are the two main reasons for failure.",
       "ref": "UTI in children chapter, section B"
      },
      {
       "t": "Continue for 10 days before thinking again",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Kidney damage continues meanwhile."
      },
      {
       "t": "Stop antibiotics; it must be viral",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Persistent fever with proven UTI needs a cause."
      },
      {
       "t": "Add paracetamol and discharge",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This hides the fever, not the abscess."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "School-age sister",
     "scene": "<p>His 6-year-old sister has had <b>three bladder infections</b> this year. She opens her bowels twice a week and holds her urine at school.</p>",
     "q": "What helps most?",
     "sec": "manage",
     "teach": "Recurrent UTI: treat constipation fully, timed voiding every 2–3 hours, fluids, no holding on. Refer: 2 or more in 6 months or 3 or more in total (STG).",
     "options": [
      {
       "t": "Treat the constipation, timed voiding every 2–3 hours, fluids, and refer for ultrasound",
       "ok": true,
       "why": "Bladder and bowel dysfunction is the usual driver.",
       "ref": "UTI in children chapter, section D"
      },
      {
       "t": "Six months of antibiotics and nothing else",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Without fixing the bowel and bladder, it returns."
      },
      {
       "t": "Drink less to avoid accidents",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Less fluid increases stasis and infection."
      },
      {
       "t": "Wait; girls grow out of it",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "She meets the criteria for referral."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Fever without focus under 2 = <b>test the urine</b>, by clean catch or catheter, not a bag.</li><li>Vomiting or unwell: ceftriaxone 75 mg/kg/day. Well: oral cefixime 8 mg/kg/day.</li><li><b>Boy + dribbling stream + palpable bladder = valves.</b> Drain, scan, refer.</li><li>Recurrent UTI: fix constipation and holding first.</li></ul>"
  });

  add({
   "id": "toddlerdiarr-2y-juice-peas-vs-giardia-weight",
   "chapter": "toddler-diarrhoea",
   "chapterTitle": "Toddler's diarrhoea and chronic loose stools in young children",
   "title": "Six loose stools a day, and full of energy",
   "teaser": "A 2-year-old girl has had 4–6 loose stools a day for 3 months, with bits of peas and carrot. She is lively and drinks a litre of packet juice a day. She has had three courses of metronidazole, and her family has stopped milk, eggs and fat.",
   "specialty": "Paediatrics",
   "hue": 130,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Four Fs",
   "diagnosis": "Toddler's diarrhoea made worse by fruit juice",
   "patient": "Girl, 2 (12 kg)",
   "setting": "Child clinic, Thimphu",
   "vitals": {
    "Weight": "50th centile, steady",
    "Height": "50th centile",
    "Temp": "36.8 °C",
    "Hydration": "normal"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Needless diets and drugs are now a bigger risk than the stools."
   },
   "objectives": [
    {
     "t": "Recognise the harmless pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat with diet",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know who is different",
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
   "intro": "<p>Loose stools with undigested food for <b>3 months</b>; <b>growing well</b>; a litre of juice a day.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Night stools, blood, juice, foods, weight, wheat, travel, family illness",
       "a": "<b>None at night; no blood or mucus; 1 litre of juice daily; low-fat diet since last month; no travel.</b>",
       "k": "key",
       "min": 1,
       "why": "No night stools or blood is reassuring, and juice explains the looseness.",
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
       "t": "Growth chart, pallor, distension, buttocks, perianal skin, rectum for hard stool",
       "a": "<b>Weight and height track the 50th centile; pink; belly soft; buttocks well filled; no faecal mass.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal growth separates this from coeliac disease and malabsorption; no mass excludes overflow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool microscopy, three samples",
       "tier": 1,
       "tat": 60,
       "a": "<b>No Giardia, ova or red cells.</b>",
       "k": "key",
       "why": "In Bhutan the threshold for checking parasites is low.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is this?",
     "sec": "glance",
     "teach": "Toddler's diarrhoea: a thriving child, loose stools with undigested food, by day only. Harmless; outgrown by school age.",
     "options": [
      {
       "t": "Toddler's diarrhoea",
       "ok": true,
       "why": "Thriving, daytime only, undigested food, no blood.",
       "ref": "Toddler's diarrhoea chapter"
      },
      {
       "t": "Coeliac disease",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "Her growth is normal and her belly is not distended."
      },
      {
       "t": "Resistant giardiasis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "Three samples are clear and she has no bloating or weight loss."
      },
      {
       "t": "Overflow from constipation",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "There is no hard stool in the rectum and no soiling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diet",
     "multi": true,
     "q": "What do you advise? Select all.",
     "sec": "manage",
     "teach": "Four Fs: normal Fat, more Fibre, limit Fluids, especially Fruit juice.",
     "options": [
      {
       "t": "Stop the packet juice; offer water and normal milk",
       "ok": true,
       "why": "Sugar and sorbitol in juice pull water into the bowel.",
       "ref": "Toddler's diarrhoea chapter (Merck)"
      },
      {
       "t": "Return to normal fat, with eggs, butter and oil",
       "ok": true,
       "why": "Fat slows the gut and feeds growth.",
       "ref": "Toddler's diarrhoea chapter (Merck)"
      },
      {
       "t": "More fibre: vegetables, fruit, whole grains",
       "ok": true,
       "why": "Fibre is one of the four Fs.",
       "ref": "Toddler's diarrhoea chapter"
      },
      {
       "t": "Continue with no milk, eggs or fat",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Restrictive diets cause harm without benefit."
      },
      {
       "t": "Replace meals with rice water",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "This starves a healthy child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "The family asks for a medicine to stop it.",
     "sec": "drugs",
     "teach": "No drugs. Avoid antidiarrhoeals, and use metronidazole only for proven Giardia.",
     "options": [
      {
       "t": "None: explain that it is harmless and settles by school age",
       "ok": true,
       "why": "A clear explanation is the treatment.",
       "ref": "Toddler's diarrhoea chapter"
      },
      {
       "t": "Loperamide drops",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Antidiarrhoeals are avoided and can be dangerous in small children."
      },
      {
       "t": "A fourth course of metronidazole",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "No parasite was found, and three courses did nothing."
      },
      {
       "t": "A broad-spectrum antibiotic",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "It can cause more diarrhoea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Follow-up",
     "q": "Which finding at follow-up would make you change your mind?",
     "sec": "ddx",
     "teach": "Red flags: poor growth, blood, night stools, distension, fever. Then FBC, coeliac serology (tTG-IgA), stool culture if blood.",
     "options": [
      {
       "t": "Weight crossing down the centiles, blood, or stools that wake her",
       "ok": true,
       "why": "These never belong to toddler's diarrhoea.",
       "ref": "Toddler's diarrhoea chapter, tests"
      },
      {
       "t": "Peas still visible in the stool",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Undigested vegetables are typical and harmless."
      },
      {
       "t": "Five stools instead of four",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Number varies from day to day."
      },
      {
       "t": "A stool that changes colour",
       "ok": false,
       "harm": 10,
       "pit": "miss",
       "why": "Stool colour varies with what she eats."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cousin",
     "scene": "<p>Her cousin, also 2, has loose, bulky, smelly stools, a <b>swollen belly, thin buttocks</b> and falling weight since starting wheat porridge.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "Coeliac disease: poor growth, distension after wheat. FBC, tTG-IgA while still eating wheat (STANDARD), refer. A malnourished child does not have toddler's diarrhoea.",
     "options": [
      {
       "t": "Test for coeliac disease while he still eats wheat, check nutrition, and refer",
       "ok": true,
       "why": "Falling weight with wasting after wheat is a red flag.",
       "ref": "Toddler's diarrhoea chapter, differential; wheat advice STANDARD"
      },
      {
       "t": "Give the same advice: four Fs",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He is failing to thrive, so this is not the same condition."
      },
      {
       "t": "Stop wheat today and skip the test",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "Stopping first can make the test falsely negative."
      },
      {
       "t": "Albendazole and review in 6 months",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "He is losing weight now and cannot wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li>Loose stools + undigested food + <b>normal growth</b> = toddler's diarrhoea.</li><li>Four Fs: normal <b>f</b>at, more <b>f</b>ibre, fewer <b>f</b>luids and less <b>f</b>ruit juice.</li><li>No loperamide, no repeated metronidazole, no restrictive diets.</li><li>Weight loss, blood, night stools or distension: investigate.</li></ul>"
  });
})();
