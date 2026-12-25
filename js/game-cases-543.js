/* Clinical Quest cases, set 543 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "where-does-the-protein-go-9f",
   "chapter": "protein-losing-enteropathy",
   "chapterTitle": "Protein-losing enteropathy",
   "title": "Where does the protein go?",
   "teaser": "Swollen feet, swollen eyelids, albumin 1.7. 'Kidney,' says the first. The urine is clean. 'Liver,' says the second. The liver is healthy. 'Hunger,' says the third. She eats like her brother. There's a fourth exit through which protein disappears, and nobody has looked there.",
   "specialty": "Child health / Gastroenterology",
   "hue": 170,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Fourth Exit",
   "diagnosis": "Protein loss through the bowel from widened lymph vessels (intestinal lymphangiectasia)",
   "patient": "Girl, 9 years, 24 kg",
   "setting": "National referral hospital children's ward",
   "vitals": {
    "Temp": "36.9 °C",
    "BP": "96/58",
    "Pulse": "96",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 70,
   "decay": {
    "grace": 70,
    "every": 5,
    "drop": 3,
    "why": "Every albumin drip runs through her like water through a sieve. And one cause of this disease sits not in the bowel but around the heart, and could be cured with a knife."
   },
   "objectives": [
    {
     "t": "Find the way by excluding three others",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the loss with one stool test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the cause, up to the heart",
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
   "intro": "<p><b>For eight months swollen feet, now eyelids and belly too.</b> <b>Soft stools three times a day, often infections.</b> She <b>grows slowly</b>. Two albumin drips helped <b>for five days each</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, one side or both; urine froth; yellow, blood, bruises; eats what, how much; stool: how often, fatty, blood, night; infections; cramps, tingling (calcium); growth curve; TB, heart operation (Fontan), breathless lying down; swelling in the family; worms; travel; tablets",
       "a": "<b>Both sides; urine doesn't froth; stool pale and soft; twice pneumonia; sometimes cramps in the hands; no heart operation; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Protein, fat, defence cells and calcium: all swim in the lymph.",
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
       "t": "Height/weight on the curve; swelling; NECK VEINS sitting, on breathing in (Kussmaul); heart sounds; belly: water, liver; nodes; skin; hands cramp when pumping the cuff (Trousseau)",
       "a": "<b>Under the 3rd percentile in height; pitting; neck veins flat; heart clear; fluid in the belly; Trousseau positive.</b>",
       "k": "key",
       "min": 1,
       "why": "Neck veins full would mean: look at the pericardium at once.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine protein; liver values, INR",
       "tier": 1,
       "tat": 10,
       "a": "<b>Trace; all normal, INR 1.1.</b>",
       "k": "key",
       "why": "Two exits closed with two cheap tests.",
       "sec": "invest"
      },
      {
       "t": "Albumin, total protein, immunoglobulins, lymphocytes, calcium, magnesium",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.7 g/dL; 3.4; IgG low; 600/µL; ionised 0.92; 1.3.</b>",
       "k": "key",
       "why": "Few LYMPHOCYTES + low IgG: lymph is leaking out.",
       "sec": "invest"
      },
      {
       "t": "Alpha-1 antitrypsin in the stool",
       "tier": 2,
       "tat": 20,
       "a": "<b>Eight times normal.</b>",
       "k": "key",
       "why": "It's a blood protein the bowel can't digest. If it's in the stool, protein's leaking. The proof.",
       "sec": "invest"
      },
      {
       "t": "Coeliac test, stool (worms, Giardia, calprotectin), HIV, TB",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "The common causes, all treatable.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal, pericardium thin.</b>",
       "k": "key",
       "why": "Constrictive pericarditis looks the same, and can be cured.",
       "sec": "invest"
      },
      {
       "t": "Small bowel endoscopy with samples",
       "tier": 3,
       "tat": 60,
       "a": "<b>White dots like snow; lymph vessels widened.</b>",
       "k": "key",
       "why": "Snow on the bowel lining: that's the disease itself.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fourth exit",
     "q": "Albumin 1.7, urine clean, liver healthy, eats well. Where's the protein going?",
     "sec": "glance",
     "teach": "LOW ALBUMIN: 1 kidney (urine), 2 liver (INR), 3 intake/inflammation/burn, 4 BOWEL: stool alpha-1 antitrypsin. Two types: inflamed/ulcers (coeliac, Crohn, TB, worms) or LYMPH (lymphocytes + IgG low): lymphangiectasia, heart.",
     "options": [
      {
       "t": "Through the bowel. Measure alpha-1 antitrypsin in the stool",
       "ok": true,
       "why": "A test nobody had thought of in eight months.",
       "ref": "Protein-losing enteropathy chapter, glance, ddx and invest; grouping STANDARD"
      },
      {
       "t": "Through the skin",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The skin loses it only after large burns."
      },
      {
       "t": "Nowhere, she eats too little",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She eats like her brother, and he isn't swollen."
      },
      {
       "t": "Through the kidney after all",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The clean urine test says no to that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heart, too",
     "q": "Why do you order a heart ultrasound for a swollen belly?",
     "sec": "scenarios",
     "teach": "CONSTRICTIVE PERICARDITIS (TB!): neck veins, Kussmaul, large liver → lymph is dammed up → bowel leaks protein: pericardiectomy CURES. FONTAN children ~5%: serious: cardiology. Tricuspid, weak heart too. In Bhutan with much TB: always look.",
     "options": [
      {
       "t": "Because a stiff pericardium dams up the lymph of the bowel. In that case an operation heals the 'bowel disease'",
       "ok": true,
       "why": "The most rewarding miss of all, if one looks.",
       "ref": "Protein-losing enteropathy chapter, invest, manage, scenarios and pearls"
      },
      {
       "t": "Every child gets one",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "No, this one has a reason."
      },
      {
       "t": "Because albumin damages the heart",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's the other way round."
      },
      {
       "t": "Because she grows slowly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That's from the lack of food in the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What she eats",
     "q": "The lymph vessels burst after each fatty meal. What does she eat from now on?",
     "sec": "manage",
     "teach": "LOW ordinary fat (long-chain) – no butter, ghee, fat meat, much cheese – + MCT oil (goes directly into the blood, start slowly 5 mL × 3) + PROTEIN 2(–3) g/kg = ~50–70 g/day: egg white, dal, lean chicken, skimmed milk. Vitamins A, D, E, K; essential fatty acids; for LIFE. Dietitian.",
     "options": [
      {
       "t": "Little ordinary fat, MCT oil instead, a lot of protein, fat-soluble vitamins",
       "ok": true,
       "why": "MCT takes another road: straight into the blood.",
       "ref": "Protein-losing enteropathy chapter, glance, manage; amounts STANDARD"
      },
      {
       "t": "Much butter and cheese, so she'll grow",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Every spoonful bursts the next vessel."
      },
      {
       "t": "No protein, since it's lost anyway",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then she'd lose more than she gets."
      },
      {
       "t": "Gluten-free for life",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It helps in coeliac disease. She hasn't got it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The third albumin drip",
     "q": "The ward suggests: albumin 20% every week. What do you say?",
     "sec": "pearls",
     "teach": "Albumin lasts days only: just for danger: very tight belly, breathlessness, severe swelling: 1 g/kg = 24 g (120 mL of 20%) over 4 h + furosemide 0.5–1 mg/kg. Otherwise: diet, spironolactone 1–2 mg/kg, compression. Persistent: octreotide, single bad segment: operation.",
     "options": [
      {
       "t": "Only in distress. It's gone in five days. Diet and treating the cause are what holds",
       "ok": true,
       "why": "You don't fill a bath without a plug.",
       "ref": "Protein-losing enteropathy chapter, manage, drugs and pearls; dose STANDARD"
      },
      {
       "t": "Yes, every week for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It'd run into the stool, week after week."
      },
      {
       "t": "Albumin and high salt",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The swelling would double."
      },
      {
       "t": "Prednisolone 60 mg on suspicion",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without inflammation it only harms her growth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What goes with it",
     "multi": true,
     "q": "With the lymph she's losing other things as well. What do you do? Select all.",
     "sec": "glance",
     "teach": "CALCIUM + MAGNESIUM: ionised 0.92 + Trousseau: replace both, vitamin D. DEFENCE: IgG + lymphocytes low: vaccines (inactivated; live ones only after specialist), fever = early antibiotics, immunoglobulin if often ill. Growth 3-monthly. Clots (loses antithrombin): thick leg. Later: lymphoma rarely.",
     "options": [
      {
       "t": "Give calcium, magnesium and vitamin D: her hands cramp",
       "ok": true,
       "why": "Without magnesium the calcium doesn't hold.",
       "ref": "Protein-losing enteropathy chapter, presentation, manage; mineral replacement STANDARD"
      },
      {
       "t": "With fever: come the same day, and check her vaccinations",
       "ok": true,
       "why": "Her defence cells are swimming out too.",
       "ref": "Protein-losing enteropathy chapter, presentation, manage and pearls (low immunoglobulins); fever rule STANDARD"
      },
      {
       "t": "Measure height and weight every three months",
       "ok": true,
       "why": "The curve shows whether the plug is holding.",
       "ref": "Protein-losing enteropathy chapter, presentation (growth failure); schedule STANDARD"
      },
      {
       "t": "Drink as little as possible",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It's protein she lacks, not less water."
      },
      {
       "t": "Take her out of school",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She can go, with her lunchbox."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Albumin low, urine clean, liver healthy: protein's leaving through the bowel. Stool alpha-1 antitrypsin.</b></li><li>Few lymphocytes and low IgG: lymph. Always look at neck veins and the pericardium.</li><li>Little fat, MCT, much protein. Albumin drip only in distress.</li><li>Think of calcium, magnesium, infections.</li></ul>"
  });

  add({
   "id": "nine-days-of-cigarettes-19m",
   "chapter": "eosinophilic-lung-disease",
   "chapterTitle": "Eosinophilic pneumonias (Löffler, acute and chronic eosinophilic pneumonia)",
   "title": "Nine days of cigarettes",
   "teaser": "The recruit was the fittest of all. Now he lies on fifteen litres of oxygen, both lungs white. Third antibiotic, no germ, getting worse. 'What have you changed lately?' He's ashamed: nine days ago he began to smoke, to belong.",
   "specialty": "Chest medicine / Intensive care",
   "hue": 194,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Have You Started?",
   "diagnosis": "Acute eosinophilic pneumonia after starting to smoke",
   "patient": "Man, 19 years, 66 kg",
   "setting": "National referral hospital intensive care unit",
   "vitals": {
    "Temp": "38.9 °C",
    "RR": "38",
    "SpO2": "88% on 15 L",
    "BP": "118/70",
    "Pulse": "124"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He'll be on a ventilator tonight, and might die of an illness that vanishes within two days with the right drug. But the same drug can kill him if a worm is sleeping in his bowel."
   },
   "objectives": [
    {
     "t": "Ask what's new",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it in the fluid of the lung",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the steroid with cover, and only shortly",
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
   "intro": "<p><b>Fever, dry cough and breathlessness for four days, worse by the hour.</b> <b>White lungs on both sides.</b> <b>Ceftriaxone, azithromycin and vancomycin don't help.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "NEW in the last 4 weeks: cigarettes, e-cigarette, dust, smoke, fireworks, drugs (nitrofurantoin, minocycline, daptomycin, NSAIDs), travel; asthma; soil/barefoot (strongyloides), raw food; TB, HIV; contacts ill; altitude: how quickly up?; heart",
       "a": "<b>Smoking for nine days, a packet a day; otherwise healthy; barefoot as a child in the south; nobody else ill; at the same height for months.</b>",
       "k": "key",
       "min": 1,
       "why": "The first cigarettes, not the thousandth.",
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
       "t": "Work of breathing, blue; crackles; heart, neck veins, legs; rash; nodes; awake; urine",
       "a": "<b>Crackles on both sides; neck veins flat; no rash; exhausted.</b>",
       "k": "key",
       "min": 1,
       "why": "Not the heart: flat veins, normal heart shadow.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count with eosinophils",
       "tier": 1,
       "tat": 10,
       "a": "<b>White cells 17; eosinophils only 1%.</b>",
       "k": "key",
       "why": "At the BEGINNING they're normal in the blood! They're in the lung. Later they rise.",
       "sec": "invest"
      },
      {
       "t": "X-ray/CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cloudy on both sides, thickened lines, small effusions.</b>",
       "k": "key",
       "why": "Looks like ARDS. Effusions on both sides without a weak heart: a hint.",
       "sec": "invest"
      },
      {
       "t": "Lung wash (bronchoscopy)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Eosinophils 44%, no germ.</b>",
       "k": "key",
       "why": "Over 25% proves it. Best before the tube, or straight after it.",
       "sec": "invest"
      },
      {
       "t": "Cultures, Xpert, HIV, influenza/COVID, Pneumocystis",
       "tier": 1,
       "tat": 20,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "Exclude infection BEFORE steroid, without waiting for days.",
       "sec": "invest"
      },
      {
       "t": "Strongyloides serology, stool",
       "tier": 2,
       "tat": 10,
       "a": "<b>Taken.</b>",
       "k": "key",
       "why": "The answer takes days. The tablet doesn't wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Healthy, 19, began to smoke nine days ago, ARDS picture, no germ. What do you think of?",
     "sec": "glance",
     "teach": "ACUTE eosinophilic pneumonia: < 1 month (mostly < 7 days), fever, hypoxia, both sides, new smoker/dust, BAL > 25%, blood eos often normal at first. OTHERS: LÖFFLER (worm, wandering, mild), DRUG, CHRONIC (asthma, weeks, edges), EGPA (nerves), tropical (filaria, night wheeze).",
     "options": [
      {
       "t": "An acute eosinophilic pneumonia. The lung wash will show it, today",
       "ok": true,
       "why": "For once the lung doesn't fight a germ but itself.",
       "ref": "Eosinophilic lung chapter, glance, invest and scenarios; time criteria STANDARD"
      },
      {
       "t": "It isn't, because blood eosinophils are 1%",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At the beginning that's just how it is."
      },
      {
       "t": "Height sickness",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He's been at the same height for months."
      },
      {
       "t": "Resistant pneumonia: a fourth antibiotic",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Three didn't miss a germ. There's none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "88% on 15 litres. The wash shows 44% eosinophils. What does he get tonight?",
     "sec": "manage",
     "teach": "METHYLPREDNISOLONE 60–125 mg IV every 6 h (respiratory failure), no failure: prednisolone 40–60 mg. Better in 12–48 h, then prednisolone 40–60 mg, over in ~2 weeks in all. High flow/mask, tube if exhausted (6 mL/kg). Antibiotic until cultures final.",
     "options": [
      {
       "t": "Methylprednisolone 125 mg by vein every six hours, high-flow oxygen, intensive care",
       "ok": true,
       "why": "After eleven hours he needs six litres, not fifteen.",
       "ref": "Eosinophilic lung chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For white lungs a drop in the ocean."
      },
      {
       "t": "Wait for all cultures, five days",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "With 88% on 15 litres he hasn't got five days."
      },
      {
       "t": "Furosemide in high dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His lungs are full of cells, not water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The worm",
     "q": "Barefoot as a child in the south. What do you give with it, before or at the same time?",
     "sec": "pearls",
     "teach": "IVERMECTIN 200 µg/kg = 13 mg → 12 mg today and tomorrow (again in 2 weeks if test +). Without it steroid can let strongyloides flood the body (gut germs in the blood, 50%+ dead). Don't delay steroid for it. TB: Xpert done.",
     "options": [
      {
       "t": "Ivermectin 12 mg, today and tomorrow, without waiting for the test",
       "ok": true,
       "why": "A cheap tablet against a deadly side effect.",
       "ref": "Eosinophilic lung chapter, glance, manage, drugs and pearls; dose STANDARD"
      },
      {
       "t": "Nothing, the serology is on its way",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It's back on Friday. The steroid's running now."
      },
      {
       "t": "No steroid because of the worm",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Then he'd die of the lung."
      },
      {
       "t": "Albendazole 400 mg once",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "One tablet hardly touches strongyloides."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next three",
     "q": "Which of these gets NO steroid?",
     "sec": "scenarios",
     "teach": "A Boy, 6, wandering spots, cough, eos 22%, ASCARIS: Löffler: wait/albendazole 400 mg after the lung stage: no steroid. B Man on NITROFURANTOIN: stop, sometimes steroid. C Asthma, weeks, 'butterfly upside down' at the edges: CHRONIC: prednisolone 0.5 mg/kg, months, relapses.",
     "options": [
      {
       "t": "The boy of six with a mild cough, wandering shadows and Ascaris",
       "ok": true,
       "why": "The worms are passing through. In two weeks it'll be over.",
       "ref": "Eosinophilic lung chapter, glance, manage, populations; albendazole timing STANDARD"
      },
      {
       "t": "The woman with asthma, ill for eight weeks, with shadows along the edges",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She improves with prednisolone within days."
      },
      {
       "t": "The man on nitrofurantoin with 84% oxygen",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Stop the drug, and in a severe case steroid too."
      },
      {
       "t": "The next new smoker on the ventilator",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He above all needs it, and tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "He goes home after nine days. What does he take along? Select all.",
     "sec": "manage",
     "teach": "SMOKING: never again, incl. e-cigarette: comes back within hours–days. No relapse otherwise: steroid ends after ~2 weeks; no year-long. X-ray 4 weeks: clear. Tell the barracks: other recruits? Praise. Prednisolone tail not alone. Fever/breathless: at once.",
     "options": [
      {
       "t": "Not a single cigarette more, also no e-cigarette: it could come back within a day",
       "ok": true,
       "why": "For him it isn't a warning on a packet but a fact.",
       "ref": "Eosinophilic lung chapter, manage and scenarios (stop smoking); recurrence STANDARD"
      },
      {
       "t": "End prednisolone after about two weeks, and an X-ray after four",
       "ok": true,
       "why": "This illness doesn't linger if one takes away its reason.",
       "ref": "Eosinophilic lung chapter, manage (short course); X-ray timing STANDARD"
      },
      {
       "t": "Help him to say no without losing face",
       "ok": true,
       "why": "'My lungs forbid it' closes every discussion.",
       "ref": "Eosinophilic lung chapter, manage; counselling STANDARD"
      },
      {
       "t": "Prednisolone for a year",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "That's for the chronic sister."
      },
      {
       "t": "Light cigarettes are allowed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The lung doesn't read the packet."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>White lungs, no germ, something NEW (cigarettes, dust, a drug): lung wash, eosinophils over 25%.</b></li><li>At the beginning the blood count can be normal.</li><li>Methylprednisolone works within a day or two. Ivermectin along with it.</li><li>Two weeks are enough. Never smoke again.</li></ul>"
  });

  add({
   "id": "lightning-in-the-head-34f",
   "chapter": "antidepressant-discontinuation",
   "chapterTitle": "Stopping antidepressants: withdrawal (discontinuation) symptoms and tapering",
   "title": "Lightning in the head",
   "teaser": "'I'm well again, I stopped the tablet on Friday.' On Sunday came small electric shocks in her head at each turn of the eyes, dizziness, tears for no reason. 'It's back,' she thinks. 'I'm dependent for life.' Neither is true. The calendar knows better.",
   "specialty": "Mental health",
   "hue": 302,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Calendar Knows",
   "diagnosis": "Antidepressant discontinuation symptoms",
   "patient": "Woman, 34 years, 57 kg",
   "setting": "Regional hospital outpatient clinic",
   "vitals": {
    "BP": "118/74",
    "Pulse": "86",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If this is mistaken for depression, she'll swallow it for ten more years. If depression is mistaken for this, she'll be alone when it really returns."
   },
   "objectives": [
    {
     "t": "Tell withdrawal from relapse by time and kind",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bring calm quickly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take a tablet down like a staircase, not like a cliff",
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
   "intro": "<p><b>Paroxetine 20 mg for two years, felt well for one.</b> Stopped it on Friday from one day to the next. <b>Since Sunday 'lightning' in the head, dizziness, nausea, vivid dreams, irritable.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHICH drug, dose, how long, last dose WHEN; what since when; new kind (shocks, dizzy, flu, dreams) or the old kind (joyless, guilt)?; wish to die!; why stopped; earlier attempts; pregnancy; other drugs: tramadol, triptan, NEW antidepressant (serotonin!); alcohol, diazepam; mania ever; what's going on in her life",
       "a": "<b>Began two days after the last tablet; shocks when moving the eyes; no hopelessness, no wish to die; wants a child, therefore stopped.</b>",
       "k": "key",
       "min": 1,
       "why": "'Therefore stopped': the most important sentence comes last.",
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
       "t": "Awake, mood, tears; pulse, temperature, tremor, clonus at the ankle, pupils; gait, nystagmus; hearing",
       "a": "<b>Clear, irritable, no fever, no clonus; walks steadily.</b>",
       "k": "key",
       "min": 1,
       "why": "Clonus + fever + sweat would be too MUCH serotonin, the opposite.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It decides on every next step.",
       "sec": "invest"
      },
      {
       "t": "Blood tests, head CT",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "The calendar explains everything.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back, or not",
     "q": "How do you know that it isn't depression returning?",
     "sec": "ddx",
     "teach": "WITHDRAWAL: 2–4 days after stopping/reducing, NEW bodily signs (FINISH: flu-like, insomnia, nausea, imbalance, sensory 'zaps', hyperarousal), gone in 1–3 days when restarted. RELAPSE: weeks–months, the OLD signs, back slowly. Not addiction: no craving.",
     "options": [
      {
       "t": "It began after two days, with shocks and dizziness she never had in her depression. A relapse takes weeks and feels like then",
       "ok": true,
       "why": "Two questions: when, and does she know it?",
       "ref": "Antidepressant discontinuation chapter, glance, presentation, ddx and pearls; craving contrast STANDARD"
      },
      {
       "t": "She's crying, so it's depression",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She's crying about shocks in her head."
      },
      {
       "t": "It's a stroke",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It doesn't flash at each glance for three days."
      },
      {
       "t": "She's addicted",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She doesn't crave it, she threw it away."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What do you do today?",
     "sec": "manage",
     "teach": "Severe/tormenting: RESTART the last dose (20 mg): better in 1–3 days; then plan. Mild: explain, wait 1–3 weeks. No diazepam. Driving: not while dizzy. Paroxetine + venlafaxine worst (short time in the body), fluoxetine mildest.",
     "options": [
      {
       "t": "Paroxetine 20 mg again from today, so that it stops within days. Then we'll go down slowly, together",
       "ok": true,
       "why": "On Wednesday she turns her head without fear.",
       "ref": "Antidepressant discontinuation chapter, glance, manage and scenarios; response time STANDARD"
      },
      {
       "t": "Diazepam three times daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "From one staircase to a much steeper one."
      },
      {
       "t": "Bear it, whoever stops must suffer",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She must not. It can be avoided."
      },
      {
       "t": "A second antidepressant on top",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Then it'd really become too much serotonin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The staircase",
     "q": "How do you take her down from 20 mg?",
     "sec": "manage",
     "teach": "Small steps BELOW: 20 → 15 → 10 → 7.5 → 5 → 2.5 → (1.25) → 0, each 2–4 weeks (after 2 years ~3–6+ months); LAST steps the hardest (brain sees the first milligrams most strongly). Drops/halved; not every other day (paroxetine: ups and downs). Alternative: switch to fluoxetine.",
     "options": [
      {
       "t": "In steps of two to four weeks, and the lower, the smaller: 15, 10, 7.5, 5, 2.5. If a step hurts, one goes back up one",
       "ok": true,
       "why": "The last milligrams weigh the most.",
       "ref": "Antidepressant discontinuation chapter, glance, manage, scenarios and pearls; step plan STANDARD"
      },
      {
       "t": "20, 10, 0 within two weeks",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The final jump from 10 would be the highest."
      },
      {
       "t": "One tablet every second day",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She'd get shocks every second day."
      },
      {
       "t": "Cut it in half at once, then stop on Sunday",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A cliff with a small ledge."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A child",
     "q": "She wants to become pregnant. What do you say about paroxetine?",
     "sec": "populations",
     "teach": "Plan BEFORE: paroxetine: slightly more heart defects in the 1st trimester possible: if a drug's needed: SERTRALINE. Pregnant already: don't stop abruptly! Weigh relapse (untreated depression harms too). Folic acid 400 µg from today. Contraception until then. Earlier depressions: how many?",
     "options": [
      {
       "t": "'We'll plan it: either come down calmly beforehand, or change to sertraline. And if you're already pregnant, never stop it from one day to the next'",
       "ok": true,
       "why": "A wish for a child is a good reason, only not a sudden one.",
       "ref": "Antidepressant discontinuation chapter, populations; drug choice and folic acid STANDARD"
      },
      {
       "t": "'With this illness no children'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That would be cruel, and wrong as well."
      },
      {
       "t": "'Then all drugs must go today'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That's how it began on Friday."
      },
      {
       "t": "'Paroxetine is best in pregnancy'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Of all of them it's rather the last choice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What do you agree on for the year after stopping? Select all.",
     "sec": "scenarios",
     "teach": "Who may stop: 1st episode: 6–9(–12) months WELL; ≥ 2–3 episodes/severe: ≥ 2 years or longer. Written plan, husband. EARLY signs list: sleep, joy, eating; call at 2 weeks of low mood; wish to die: at once (helpline/ER). CBT, sport, light. Appointments at 1, 3, 6 months. Others shouldn't stop because of her.",
     "options": [
      {
       "t": "Her own early signs on a sheet: if two weeks of joylessness return, come",
       "ok": true,
       "why": "She knows her illness better than any test.",
       "ref": "Antidepressant discontinuation chapter, ddx and scenarios (relapse); plan STANDARD"
      },
      {
       "t": "Appointments one, three and six months after the last tablet",
       "ok": true,
       "why": "The relapse comes in weeks, so we look in weeks.",
       "ref": "Antidepressant discontinuation chapter, scenarios; schedule STANDARD"
      },
      {
       "t": "Talk therapy, movement and sleep as a railing on the staircase",
       "ok": true,
       "why": "Without a railing one falls more easily.",
       "ref": "Antidepressant discontinuation chapter, manage; relapse prevention STANDARD"
      },
      {
       "t": "Never tell anyone that she took tablets",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her husband must know the early signs."
      },
      {
       "t": "Keep the rest and take one whenever she's sad",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They don't work like that, only like the staircase."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Days after stopping, shocks, dizziness, flu: withdrawal. Weeks later, the old signs: relapse.</b></li><li>Restart the last dose, then small steps, smaller and smaller towards the end.</li><li>Paroxetine and venlafaxine are the hardest.</li><li>Never stop suddenly, not even in pregnancy.</li></ul>"
  });

  add({
   "id": "two-cherries-in-the-nose-12m",
   "chapter": "nasal-fracture",
   "chapterTitle": "Nasal fracture",
   "title": "Two cherries in the nose",
   "teaser": "A volleyball, a crack, a lot of blood. It's stopped now. 'Nose broken, X-ray, goodbye.' But he can't breathe through it, not even slightly. Look inside: left and right a dark red, soft cherry. The nose has until tomorrow evening.",
   "specialty": "Ear, nose and throat / Emergency medicine",
   "hue": 2,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Inside",
   "diagnosis": "Septal haematoma after a broken nose",
   "patient": "Boy, 12 years, 38 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "92",
    "BP": "108/66",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind the cherries the cartilage is starving. In a day or two it's dead, and then the bridge of his nose sinks in for life, or pus rises towards the brain."
   },
   "objectives": [
    {
     "t": "Look inside before looking at pictures",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open it today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the right day for straightening",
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
   "intro": "<p><b>Hit on the nose by a ball twenty hours ago.</b> <b>Completely blocked on both sides, throbbing.</b> The nose <b>looks straight</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How, how hard; unconscious, vomiting, headache; neck; vision, double; bleeding: how long; CLEAR fluid, salty?; blocked since when: one side/both; fever; teeth bite as before?; earlier bend; blood disease, drugs; tetanus; WHO hit him? Does the story fit?",
       "a": "<b>Ball, three witnesses; not unconscious; no clear dripping; blocked worse and worse since evening.</b>",
       "k": "key",
       "min": 1,
       "why": "Worse and worse: it's growing inside.",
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
       "t": "Head to toe: awake, neck, eyes (movement, vision), cheekbone, bite; nose outside: crooked, crunching, wide between the eyes?; INSIDE with light: both sides; TOUCH with a cotton bud: soft or hard?; behind the ears: bruise",
       "a": "<b>Slightly swollen, straight; inside on both sides of the wall a dark red, smooth bulge that gives way under the cotton bud.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft = blood. Hard = bent wall. The cotton bud knows.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the nose",
       "tier": 3,
       "tat": 15,
       "a": "<b>Not ordered.</b>",
       "k": "key",
       "why": "It changes nothing, and shows no cherry.",
       "sec": "invest"
      },
      {
       "t": "CT of face/head: unconscious, vomits, bite wrong, double vision, clear dripping, flat face",
       "tier": 2,
       "tat": 20,
       "a": "<b>None of it.</b>",
       "k": "key",
       "why": "For the neighbours of the nose, not for the nose itself.",
       "sec": "invest"
      },
      {
       "t": "Blood count/clotting: with much bleeding or family history",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "A small knock and a large haematoma: think of clotting.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cherries",
     "q": "Soft dark red bulge on both sides, can't breathe through it. What is it, and how urgent?",
     "sec": "glance",
     "teach": "SEPTAL HAEMATOMA: blood lifts the skin off the cartilage: starved: dead in ~24–72 h → saddle nose, abscess, sinus clot in the brain. Children more often, also after small knocks. DRAIN TODAY. Crooked? secondary.",
     "options": [
      {
       "t": "Blood between skin and cartilage of the nasal wall. It must be opened today, otherwise the cartilage dies",
       "ok": true,
       "why": "He'll thank you when he's twenty.",
       "ref": "Nasal fracture chapter, glance, populations, scenarios and pearls; time window STANDARD"
      },
      {
       "t": "Normal swelling, ice and wait a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a week he'd have a different nose."
      },
      {
       "t": "Polyps",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Not since yesterday, not after a ball."
      },
      {
       "t": "A cold on top of it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A cold isn't a dark red cherry."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Open it",
     "q": "ENT is three hours away and can't come. What happens today?",
     "sec": "manage",
     "teach": "Refer today; if impossible do it here: numb (lidocaine 1% max 3 mg/kg = 114 mg = 11 mL; cotton with it), CUT (needle alone refills!), one side low, press/suck out, wash; packing/quilting BOTH sides 2–3 days, so it can't refill. Child: ketamine/anaesthesia. Amoxicillin-clavulanate 5–7 days. Look again 24 h.",
     "options": [
      {
       "t": "Refer him today still. If that's impossible: numb, open with a small cut, empty it, press both sides together with packing, antibiotic, look again tomorrow",
       "ok": true,
       "why": "A cut of one centimetre saves the whole nose.",
       "ref": "Nasal fracture chapter, glance, manage, drugs and scenarios; technique and dose STANDARD"
      },
      {
       "t": "Puncture with a thin needle, home",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "By evening it's full again."
      },
      {
       "t": "Antibiotic and an appointment on Monday",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The antibiotic doesn't reach dead cartilage."
      },
      {
       "t": "Decongestant drops",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They shrink lining, not blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Crooked",
     "q": "His sister's nose was hit two days ago: crooked, but swollen like a potato. Inside free. When is it straightened?",
     "sec": "glance",
     "teach": "Today: exclude haematoma, ice, head up, paracetamol. LOOK AGAIN day 5–7 (children 3–5): crooked/blocked? → straighten within ~7–10 days (children), ≤ 14(–21) days (adults). Later: grown fast: rhinoplasty after ≥ 6–12 months. First hours, not swollen: possible at once. Old photo!",
     "options": [
      {
       "t": "When the swelling's gone: look again after about five days, and straighten her within ten days to two weeks",
       "ok": true,
       "why": "Bring an old photo along, noses are often crooked beforehand.",
       "ref": "Nasal fracture chapter, glance, scenarios and pearls; day limits STANDARD"
      },
      {
       "t": "Today, whether one sees anything or not",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "One doesn't straighten a potato."
      },
      {
       "t": "In two months",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Then it's grown firmly crooked."
      },
      {
       "t": "Never, it straightens by itself",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Bones don't know what's straight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clear drops",
     "q": "A man with a broken nose: since yesterday clear water drips from it, when he bends forward, tastes salty. What does it mean?",
     "sec": "scenarios",
     "teach": "CSF LEAK: ring on gauze, beta-2 transferrin/glucose; CT; don't blow, don't pack the nose, NO stomach tube/airway through the nose; head up 30°; neurosurgery/ENT; pneumococcal vaccine; antibiotic no routine. Fever + stiff neck: meningitis at once. Bruise behind the ears/eyes.",
     "options": [
      {
       "t": "Brain fluid is running out: CT, neurosurgeon, don't blow the nose, no tube through the nose",
       "ok": true,
       "why": "It's an open door between nose and brain.",
       "ref": "Nasal fracture chapter, scenarios; precautions STANDARD"
      },
      {
       "t": "A cold: nasal drops",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It doesn't only drip when he bends."
      },
      {
       "t": "Pack the nose tightly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The germs would be pushed upwards."
      },
      {
       "t": "Nothing, water's better than blood",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Meningitis comes along this way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For home",
     "multi": true,
     "q": "The boy goes home tomorrow. What must his mother know? Select all.",
     "sec": "manage",
     "teach": "AT ONCE: blocked again, throbbing, fever, pus, headache, swollen eye, drowsy (abscess/clot in the brain). Don't blow 1–2 weeks, sneeze with the mouth open, sleep raised. No ball sport 6 weeks, then mask. Nosebleed: press the soft part 10–15 min, lean forward. ENT 1 week; look at the bridge for 1 year (growth). Story doesn't fit: child protection.",
     "options": [
      {
       "t": "Blocked again, throbbing, fever or a swollen eye: at once, at night too",
       "ok": true,
       "why": "It can fill up again, or fester.",
       "ref": "Nasal fracture chapter, scenarios and complications; warning signs STANDARD"
      },
      {
       "t": "For six weeks no ball games, for two weeks no nose-blowing",
       "ok": true,
       "why": "The wall must grow on again first.",
       "ref": "Nasal fracture chapter, manage; activity limits STANDARD"
      },
      {
       "t": "Nosebleed: press the soft part for ten minutes, leaning forward",
       "ok": true,
       "why": "Head back only means swallowing blood.",
       "ref": "Nasal fracture chapter, manage (epistaxis); first aid STANDARD"
      },
      {
       "t": "Aspirin for the pain",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It'd fill the cherry again, and children don't get it."
      },
      {
       "t": "Press on his nose every day to shape it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd break the clean cut open."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After each blow: light, look inside, touch with a cotton bud. Soft and dark red: open today.</b></li><li>No X-ray of the nose.</li><li>Crooked: look again at day 5–7, straighten within 2 weeks.</li><li>Clear salty drops: brain fluid. Don't pack, no tube through the nose.</li></ul>"
  });

  add({
   "id": "a-map-without-a-start-26m",
   "chapter": "carcinoma-unknown-primary",
   "chapterTitle": "Cancer of unknown primary (CUP)",
   "title": "A map without a starting point",
   "teaser": "'Cancer everywhere, origin unknown.' On the ward they're already speaking quietly of morphine. He's 26. The lump sits exactly in the middle: behind the breastbone, along the spine. There's one form of cancer that sits like this and can be cured even now. One tube of blood is enough.",
   "specialty": "Oncology",
   "hue": 258,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The One You Can Cure",
   "diagnosis": "Extragonadal germ cell tumour, first called cancer of unknown origin",
   "patient": "Man, 26 years, 63 kg",
   "setting": "National referral hospital",
   "vitals": {
    "RR": "24",
    "SpO2": "94%",
    "Pulse": "104",
    "BP": "116/70",
    "Temp": "37.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every week counts: this tumour doubles within weeks, and answers to chemotherapy like hardly any other. Whoever writes 'palliative' today takes 50 years from him."
   },
   "objectives": [
    {
     "t": "Not call everything 'unknown' hopeless",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for the groups that can be cured",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop searching when it only delays",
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
   "intro": "<p><b>Breathless and weak for five weeks, minus eight kilos.</b> <b>CT: large lump in the middle of the chest, nodes along the aorta, spots in both lungs.</b> <b>Biopsy: 'badly differentiated carcinoma'.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Age, midline?; testicle: lump, pain, undescended as a child, operated; breasts swollen; breath, face swollen on lying (blocked vein!), hoarse; sweats, itch (lymphoma); smoking; family; hepatitis; children wanted?!; how fit is he: works, walks; what does he already know",
       "a": "<b>Right testicle operated down at four; face puffy in the mornings; until five weeks ago he carried rice sacks; unmarried, wants children.</b>",
       "k": "key",
       "min": 1,
       "why": "A testicle that came down late: tumour risk several times higher.",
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
       "t": "TESTICLES, both, yourself; breasts; nodes; face, neck veins, arms up; lungs; belly; skin, moles; rectum; for women: breast, pelvis",
       "a": "<b>Testicles feel normal; slightly swollen breasts; full neck veins; left node above the collar bone.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen breasts in a man: the pregnancy hormone from the tumour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "AFP, beta-hCG, LDH: TODAY",
       "tier": 1,
       "tat": 10,
       "a": "<b>AFP 4,200; hCG 860; LDH 3 × normal.</b>",
       "k": "key",
       "why": "In a young man with a midline tumour almost proof. A pregnancy test in the urine is positive too!",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of both testicles",
       "tier": 1,
       "tat": 15,
       "a": "<b>Small scar right, no lump.</b>",
       "k": "key",
       "why": "A 'burnt-out' tumour, or it grew directly in the middle.",
       "sec": "invest"
      },
      {
       "t": "Biopsy looked at again: more stains (SALL4, OCT3/4, CK7/20)",
       "tier": 2,
       "tat": 30,
       "a": "<b>Fits a germ cell tumour.</b>",
       "k": "key",
       "why": "Needs a core, not only a thin needle. But don't wait for it if markers are high.",
       "sec": "invest"
      },
      {
       "t": "CT chest/belly/pelvis (done); head with hCG very high or headache",
       "tier": 2,
       "tat": 30,
       "a": "<b>Head free.</b>",
       "k": "key",
       "why": "PET only if it changes something.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, hearing, lung function; SPERM stored",
       "tier": 1,
       "tat": 20,
       "a": "<b>0.8; good; frozen in time.</b>",
       "k": "key",
       "why": "The chemo can take away kidneys, ears and children.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What first",
     "q": "26 years, tumour exactly in the middle, 'unknown origin'. What do you do in this hour?",
     "sec": "scenarios",
     "teach": "MIDLINE + young man (< 50) = GERM CELL until disproved: AFP + hCG + LDH today; testicles. Often curable even when spread (starting in the middle of the chest: about half). 'Unknown primary' always: search the FAVOURABLE groups (~20%).",
     "options": [
      {
       "t": "Blood for AFP and beta-hCG, today, and examine his testicles",
       "ok": true,
       "why": "Two numbers separate months from decades.",
       "ref": "Unknown primary chapter, glance, populations, pearls (AFP/hCG); cure rates STANDARD"
      },
      {
       "t": "A morphine pump and talk to the family",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Too early by fifty years."
      },
      {
       "t": "PET, colonoscopy, gastroscopy, in turn",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Three weeks in which it doubles."
      },
      {
       "t": "Wait for a second opinion from abroad",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Yes, but the tube of blood goes off now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How quickly",
     "q": "AFP 4,200, hCG 860. What next?",
     "sec": "manage",
     "teach": "Oncology centre THIS week: BEP (bleomycin, etoposide, cisplatin) × 4 (middle of the chest = poor risk; lungs affected: VIP); start may precede final pathology. Before: sperm, creatinine, hearing, fluid, TUMOUR LYSIS (allopurinol 300 mg). Markers weekly. Rest lump: operation. Blocked vein: raise the upper body.",
     "options": [
      {
       "t": "To the oncology centre this very week for a chemotherapy meant to cure, with sperm frozen beforehand",
       "ok": true,
       "why": "'To cure': his mother asks you to say it again.",
       "ref": "Unknown primary chapter, populations (germ cell protocol) and manage; regimen STANDARD"
      },
      {
       "t": "Operate first and take out everything",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It answers to drugs, and the surgeon comes last."
      },
      {
       "t": "Radiate the chest",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It isn't the first weapon here."
      },
      {
       "t": "Half the dose, he's weak",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He's weak from the tumour. Half a dose cures nobody."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other favourable groups",
     "q": "Four others with 'unknown primary'. Which match between finding and treatment is right?",
     "sec": "manage",
     "teach": "FAVOURABLE: armpit node, woman → BREAST. Belly lining, woman, CA-125 → OVARY. Neck node, squamous → HEAD–NECK (tonsil!). CK20+/CK7−/CDX2+ → BOWEL. Bone-forming spots, man, PSA → PROSTATE. Neuroendocrine. One single resectable. LYMPHOMA/TB can look alike!",
     "options": [
      {
       "t": "Woman with adenocarcinoma in an armpit node, mammogram normal: treat as breast cancer, MRI of the breast",
       "ok": true,
       "why": "The place of the node is a signpost.",
       "ref": "Unknown primary chapter, glance, invest, manage and scenarios; IHC pairs STANDARD"
      },
      {
       "t": "Man with a squamous node in the neck: bowel cancer",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It comes from tonsil, tongue base or throat."
      },
      {
       "t": "Woman with tumour on the belly lining and high CA-125: palliative",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She's treated like ovarian cancer, often with success."
      },
      {
       "t": "Man with bone-forming spots: search for years",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "PSA first: one tube may answer it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop searching",
     "q": "A woman of 81 who's been in bed for weeks, liver full of metastases, origin unknown after CT and biopsy. The son: 'Search on until you find it!' What do you say?",
     "sec": "pearls",
     "teach": "PS 3–4, unfavourable: further tests change nothing: STOP. Goals: pain, nausea, breath, being at home, who'll be there. Morphine 2.5–5 mg/4 h + laxative; dexamethasone 4–8 mg liver capsule. Explain: 'We know enough to help her.' Fit + unfavourable: platinum doublet.",
     "options": [
      {
       "t": "'We could find out its name, but it wouldn't change what helps her. Let's use the time for what matters to her'",
       "ok": true,
       "why": "He's silent for a long time, then sits down with her.",
       "ref": "Unknown primary chapter, manage, populations, scenarios and pearls; wording and doses STANDARD"
      },
      {
       "t": "Colonoscopy, breast MRI, PET, one after another",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She'd spend her last weeks in corridors."
      },
      {
       "t": "'Nothing more can be done'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There's a lot: pain, fear, breath, closeness."
      },
      {
       "t": "Chemotherapy to be on the safe side",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She'd die of it, earlier."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The young man afterwards",
     "multi": true,
     "q": "After four cycles his markers are normal. What now? Select all.",
     "sec": "manage",
     "teach": "Markers + CT: monthly/quarterly year 1–2, 5+ years. REST lump > 1 cm: cut out (teratoma grows on). Scarred right testicle (perhaps a burnt-out primary): urology, usually taken out after the chemo. The other: check himself monthly. Late: kidney, ears, lungs (bleomycin: tell the anaesthetist: low oxygen; diving no), heart, testosterone. Work, soul, wish for children.",
     "options": [
      {
       "t": "Remove what's left of the lump, if it can be reached: living tumour could still be sitting in it",
       "ok": true,
       "why": "A quiet marker doesn't prove an empty scar.",
       "ref": "Unknown primary chapter, manage; residual surgery STANDARD"
      },
      {
       "t": "Markers at short intervals for years, and examine his remaining testicle every month",
       "ok": true,
       "why": "A relapse is curable too, if it's small.",
       "ref": "Unknown primary chapter, populations; follow-up STANDARD"
      },
      {
       "t": "A card: 'Had bleomycin'. Every anaesthetist must know it",
       "ok": true,
       "why": "Too much oxygen can inflame his lungs years later.",
       "ref": "Unknown primary chapter, drugs; bleomycin precaution STANDARD"
      },
      {
       "t": "Declare him healthy and end all appointments",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The first two years are the decisive ones."
      },
      {
       "t": "Chemotherapy for life",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It has done its work and may end."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young man, tumour in the midline, origin unknown: AFP and hCG today. It's curable.</b></li><li>Always look for favourable groups: armpit = breast, belly lining = ovary, neck = throat.</li><li>Freeze sperm before chemotherapy.</li><li>When the answer changes nothing: stop searching, begin caring.</li></ul>"
  });
})();
