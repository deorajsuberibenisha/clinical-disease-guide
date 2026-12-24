/* Clinical Quest cases, set 527 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: look, measure, ask again.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "three-chairs-three-drips-59f",
   "chapter": "infusion-reactions",
   "chapterTitle": "Drug infusion reactions",
   "title": "Three chairs, three drips",
   "teaser": "Day unit, 11 o'clock. In chair 1 a woman shivers. In chair 2 a man goes red as a lobster. In chair 3 somebody whispers: 'I feel strange.' Three drips, three reactions. Only one of them kills within minutes.",
   "specialty": "Oncology / Nursing",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Who First?",
   "diagnosis": "Three infusion reactions: anaphylaxis to carboplatin, first-dose reaction to rituximab, vancomycin flushing",
   "patient": "Woman, 59 years, 62 kg (chair 3)",
   "setting": "Referral hospital day unit",
   "vitals": {
    "BP": "74/40",
    "Pulse": "136",
    "SpO2": "88%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "That it always went well before does not protect her. On the contrary: her body has had six chances to learn."
   },
   "objectives": [
    {
     "t": "Recognise the deadly reaction by its timing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop, but keep the vein",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Restart the right two, never the third",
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
   "intro": "<p>Chair 3: <b>seventh cycle of carboplatin, six went without a problem</b>. After five minutes she has <b>itching palms, coughs, and 'feels strange'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which drug, which dose number, after how many minutes, how fast; itch of palms and soles, throat, breath, belly; earlier reactions; premedication given?; beta-blocker; fever yesterday",
       "a": "<b>Chair 1: FIRST rituximab, after 40 min shivers, 38.4 °C. Chair 2: vancomycin 1 g in 20 minutes, red face and neck, itching. Chair 3: SEVENTH carboplatin, after 5 minutes.</b>",
       "k": "key",
       "min": 1,
       "why": "First dose + shivers; too fast + red; many doses + minutes: three patterns.",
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
       "t": "All three, 20 seconds each: does she speak, breath, pressure, skin",
       "a": "<b>1: speaks, 118/70. 2: speaks, 124/76, SpO₂ 97%. 3: hoarse, wheezes, 74/40, wheals on the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "Pressure and breath decide, not the colour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "In chair 3: no test before treatment",
       "tier": 1,
       "tat": 1,
       "a": "<b>Adrenaline first.</b>",
       "k": "key",
       "why": "Those who wait for the laboratory treat a corpse.",
       "sec": "invest"
      },
      {
       "t": "Tryptase, one to two hours after it began",
       "tier": 1,
       "tat": 5,
       "a": "<b>Four times normal.</b>",
       "k": "key",
       "why": "It proves the allergy afterwards, for her next decision.",
       "sec": "invest"
      },
      {
       "t": "In chair 1: blood cultures if the fever stays",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Shivers under a drip can also be sepsis from the port.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who first",
     "q": "One pair of hands, three patients. Whom do you go to?",
     "sec": "glance",
     "teach": "ABC: hoarse, wheeze, low pressure = chair 3. Meanwhile call out: 'Stop the drip in 1 and 2!' Whispering and quiet is more dangerous than red and loud.",
     "options": [
      {
       "t": "Chair 3: pressure 74, hoarse, wheezing. And call out: stop the drips in 1 and 2",
       "ok": true,
       "why": "The quietest is the sickest.",
       "ref": "Infusion reactions chapter, glance and scenarios; triage STANDARD"
      },
      {
       "t": "Chair 2: he is reddest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Red, but with good pressure and breath."
      },
      {
       "t": "Chair 1: she shivers loudest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She can still speak and has pressure."
      },
      {
       "t": "First fetch the doctor on the second floor",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Treatment begins here and now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chair 3",
     "q": "What do you do in the first minute? 62 kg.",
     "sec": "drugs",
     "teach": "STOP the drug, KEEP the vein (new line). Adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the outer thigh; again after 5 min. Lie flat, legs up, oxygen, saline 1 L quickly. THEN antihistamine/steroid. On a beta-blocker without response: glucagon 1–2 mg.",
     "options": [
      {
       "t": "Stop the drug, adrenaline 0.5 mg into the thigh, lay her flat, oxygen, a litre of fluid through a new line",
       "ok": true,
       "why": "Into the thigh muscle, and now.",
       "ref": "Infusion reactions chapter, glance, Bhutan note and drugs; dose STANDARD"
      },
      {
       "t": "Hydrocortisone and antihistamine, then wait",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "They work after an hour, she has minutes."
      },
      {
       "t": "Adrenaline 5 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tenfold: rhythm and heart could fail."
      },
      {
       "t": "Pull out the vein needle",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "You need it more than ever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chair 1",
     "q": "First rituximab: shivers, 38.4 °C, pressure good. What now?",
     "sec": "scenarios",
     "teach": "Not an allergy: signals from dying cells (cytokines), mostly 1st dose, 30–120 min. PAUSE, paracetamol, antihistamine, ± steroid. Settled: restart at HALF speed. Many cancer cells: think of tumour breakdown (potassium, urate).",
     "options": [
      {
       "t": "Pause, paracetamol and an antihistamine, and restart at half speed once it has settled",
       "ok": true,
       "why": "She needs this drug, and will get it.",
       "ref": "Infusion reactions chapter, glance, scenarios and pearls; tumour lysis STANDARD"
      },
      {
       "t": "Never rituximab again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would take away an important drug without reason."
      },
      {
       "t": "Continue at full speed, she'll get used to it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It could tip over within minutes."
      },
      {
       "t": "Adrenaline as in chair 3",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Her pressure is good, she speaks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chair 2",
     "q": "Vancomycin 1 g in 20 minutes: face and neck red, itching, pressure good. What do you write into his file?",
     "sec": "pearls",
     "teach": "Too FAST, no allergy: at least 60 min per gram (max ~10–15 mg/min). Stop, antihistamine, restart over ≥ 2 h. Write: 'flushing with fast infusion: give slowly'. NOT 'allergy'!",
     "options": [
      {
       "t": "'Flushing when given too fast. Not an allergy: give over two hours'",
       "ok": true,
       "why": "Seven words keep a life-saving drug for him.",
       "ref": "Infusion reactions chapter, glance, Bhutan note, scenarios and pearls"
      },
      {
       "t": "'Vancomycin allergy'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One day he will need it, and not get it."
      },
      {
       "t": "'Red skin'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The next nurse does not know what to do with it."
      },
      {
       "t": "Nothing",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Tomorrow it will be given in 20 minutes again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And her cancer",
     "multi": true,
     "q": "Chair 3 is stable after two doses of adrenaline. What follows? Select all.",
     "sec": "populations",
     "teach": "Watch 12–24 h (second wave). NEVER simply again: allergist: desensitise in tiny steps in the ICU, or another drug. Red entry: 'ANAPHYLAXIS carboplatin, date, dose'. Unit: kit at every chair, cycle 6+ platinum: watch closely the first 30 min.",
     "options": [
      {
       "t": "Keep her for at least 12 hours, as a second wave may come",
       "ok": true,
       "why": "The adrenaline goes faster than the allergy.",
       "ref": "Infusion reactions chapter, glance; observation time STANDARD"
      },
      {
       "t": "Never give it again as before: only with an allergy specialist in tiny steps, or another drug",
       "ok": true,
       "why": "Her cancer needs a plan, not a ban on thinking.",
       "ref": "Infusion reactions chapter, populations, scenarios and pearls"
      },
      {
       "t": "An adrenaline kit at every chair, and extra care from the sixth platinum cycle",
       "ok": true,
       "why": "It comes just when everyone feels safe.",
       "ref": "Infusion reactions chapter, Bhutan note; cycle rule STANDARD"
      },
      {
       "t": "Next time more antihistamine beforehand is enough",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It does not stop an anaphylaxis."
      },
      {
       "t": "Home at 1 o'clock, she feels well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The second wave would come on the bus."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hoarse, wheezing, low pressure under a drip: stop, adrenaline into the thigh, now.</b></li><li>First dose with shivers: pause, then half speed.</li><li>Vancomycin red: too fast, not an allergy.</li><li>Platinum: the danger grows with the number of cycles.</li></ul>"
  });

  add({
   "id": "he-pulls-and-he-cries-5m",
   "chapter": "bladder-stones",
   "chapterTitle": "Bladder Stones (Vesical Calculi)",
   "title": "He pulls and he cries",
   "teaser": "Five courses of antibiotics in a year. 'Always this urine infection.' While he passes urine the stream stops suddenly. He hops, pulls, and cries. Nobody has ever watched him.",
   "specialty": "Paediatrics / Surgery",
   "hue": 200,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch Him Once",
   "diagnosis": "Bladder stone in a child",
   "patient": "Boy, 5 years, 14 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "104",
    "RR": "22",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The stone grows, and behind it the kidneys. No antibiotic in the world dissolves it."
   },
   "objectives": [
    {
     "t": "Ask the question behind repeated infections",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the stone with the simplest tools",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remove the cause as well",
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
   "intro": "<p>For a year he has <b>cried when passing urine, and always pulls at his penis</b>. He lives <b>two days' walk away, eats almost only rice, and often has diarrhoea</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Watch: stream stops? Posture? Better lying down?; blood at the end; pulls the penis; pushes hard, bowel slips out; fever; since when; food, milk, egg, meat; diarrhoea, water; brothers; what antibiotics, urine ever cultured?",
       "a": "<b>Stream breaks off, then he leans back and it flows again; last drops red; rectum slipped out twice; never a culture; no egg, no milk.</b>",
       "k": "key",
       "min": 1,
       "why": "The stone falls on the outlet like a ball into a drain. Lying down it rolls away.",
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
       "t": "Belly above the pubic bone, kidneys; penis: opening, foreskin; anus; weight, height, arm; fever; spine and legs",
       "a": "<b>Bladder can be felt; opening normal; rectum just now in place; arm 12.2 cm; legs strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Always look at the spine: a paralysed bladder makes stones too.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of bladder and kidneys",
       "tier": 1,
       "tat": 10,
       "a": "<b>Bright spot of 2.4 cm with a shadow, rolls when he turns; 40 mL left in the bladder; both kidneys slightly widened.</b>",
       "k": "key",
       "why": "'Rolls when he turns': it is not a tumour.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the lower belly",
       "tier": 1,
       "tat": 10,
       "a": "<b>Round white shadow in the pelvis.</b>",
       "k": "key",
       "why": "Not every child's stone (urate) shows up: ultrasound is better.",
       "sec": "invest"
      },
      {
       "t": "Urine: culture BEFORE the antibiotic; creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>E. coli, sensitive to cefalexin; creatinine 0.5.</b>",
       "k": "key",
       "why": "It is the first culture in a year.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Again an infection?",
     "q": "The sixth 'urine infection' in a year in a boy. What do you do differently from the five before you?",
     "sec": "pearls",
     "teach": "Boy + repeated: ALWAYS look for why: watch him pass urine, ultrasound, culture. Stone, valves in the urethra, reflux, tight foreskin, constipation.",
     "options": [
      {
       "t": "Watch him pass urine, take a culture and do an ultrasound",
       "ok": true,
       "why": "Three simple things nobody has done for a year.",
       "ref": "Bladder stones chapter, presentation, invest and pearls"
      },
      {
       "t": "A sixth, stronger antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The house of the germs would stay."
      },
      {
       "t": "He must drink more, and home",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is right, but does not dissolve 2.4 cm."
      },
      {
       "t": "He does it to be noticed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He has been in pain for a year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why pull",
     "q": "Why does he pull at his penis, and why does the stream stop?",
     "sec": "presentation",
     "teach": "Stone blocks the outlet → stream stops, pain runs to the tip. Pushing: rectum slips out, blood at the END. Change of posture frees it. Full block: retention.",
     "options": [
      {
       "t": "The stone falls on the outlet of the bladder: the stream breaks off, and the pain runs to the tip",
       "ok": true,
       "why": "So he shows you with his hand where it is.",
       "ref": "Bladder stones chapter, glance and presentation"
      },
      {
       "t": "A bad habit",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It stops as soon as the stone is out."
      },
      {
       "t": "Worms",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They itch at the anus, at night."
      },
      {
       "t": "His foreskin is too long",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The opening of the foreskin is free."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "In the night he can't pass a drop, his bladder is like a ball. The catheter meets something hard. What do you do?",
     "sec": "pearls",
     "teach": "NEVER push: urethra tears. Lie on his back, pelvis up, soft thin catheter with gel ONCE carefully; otherwise puncture above the pubic bone (needle under ultrasound) or suprapubic catheter. Pain relief.",
     "options": [
      {
       "t": "Do not push. Lay him with his pelvis raised, and if nothing flows, empty the bladder through the belly wall",
       "ok": true,
       "why": "Above the pubic bone the way is safe and short.",
       "ref": "Bladder stones chapter, manage and pearls; positioning STANDARD"
      },
      {
       "t": "A thicker, stiffer catheter with force",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would tear the urethra for life."
      },
      {
       "t": "A water tablet",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would fill the bladder further."
      },
      {
       "t": "Wait until morning",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He screams, and his kidneys are damming up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Take it out",
     "q": "How is he freed of it?",
     "sec": "manage",
     "teach": "First treat the infection (cefalexin by culture, 25 mg/kg = 350 mg × 2–3), then: through the urethra/skin at JDWNRH, or open through a small cut (one stone, 2.4 cm, small boy: often the safest at a regional hospital). Tablets do not dissolve it.",
     "options": [
      {
       "t": "First clear the infection by the culture, then remove the stone: through a small cut or by endoscope, depending on the hospital",
       "ok": true,
       "why": "Half an hour, after a year of tears.",
       "ref": "Bladder stones chapter, Bhutan note and manage; dose STANDARD"
      },
      {
       "t": "Potassium citrate, until it is dissolved",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "This stone does not dissolve like that."
      },
      {
       "t": "Operate today with fever and germs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The germs could enter the blood."
      },
      {
       "t": "Wait: it will come out by itself",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "2.4 cm do not pass a boy's urethra."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Never again",
     "multi": true,
     "q": "The stone is out. How do you prevent the next one, for him and his village? Select all.",
     "sec": "manage",
     "teach": "Nutrition stone: only rice/grain, little phosphate/animal protein + diarrhoea/little water → acid concentrated urine. Egg, milk, dal, vegetables; drink until urine is pale; ORS with diarrhoea; clean water. Stone to the lab if possible. Ultrasound of the kidneys after 3 months.",
     "options": [
      {
       "t": "Egg, milk or dal every day in addition to the rice",
       "ok": true,
       "why": "It is about the plate, not about a tablet.",
       "ref": "Bladder stones chapter, glance and manage"
      },
      {
       "t": "Drink until the urine is pale, and ORS with every diarrhoea",
       "ok": true,
       "why": "Concentrated urine makes crystals.",
       "ref": "Bladder stones chapter, manage; ORS STANDARD"
      },
      {
       "t": "Check the kidneys again in three months, and ask about other boys in the village",
       "ok": true,
       "why": "Where there is one, there are others.",
       "ref": "Bladder stones chapter, invest and Bhutan note; follow-up STANDARD"
      },
      {
       "t": "No milk for ever because of the calcium",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He needs it, and it protects him rather."
      },
      {
       "t": "An antibiotic every day for years",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The cause is gone, it only breeds resistant germs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Boy, 'infections' again and again, pulls the penis, stream stops: stone.</b></li><li>Watch him, culture, ultrasound.</li><li>Never force a catheter past a stone: empty through the belly wall.</li><li>Remove the stone AND improve food, water and diarrhoea care.</li></ul>"
  });

  add({
   "id": "the-harmless-injection-34f",
   "chapter": "drug-induced-qt-prolongation",
   "chapterTitle": "Drug-Induced QT Prolongation and Torsades de Pointes",
   "title": "The harmless injection against nausea",
   "teaser": "She is being treated for resistant TB, and has been vomiting for three days. Four milligrams against nausea, a routine injection. Twenty minutes later she turns blue, twitches, and wakes up as if nothing had happened. 'Epilepsy?'",
   "specialty": "Medicine / TB",
   "hue": 286,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Drug Too Many",
   "diagnosis": "Torsades from several QT-prolonging drugs with low potassium",
   "patient": "Woman, 34 years, 44 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Pulse": "52",
    "BP": "98/60",
    "SpO2": "95%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It was not a fit. Her heart had stood still in chaos for twenty seconds. The next time it may not start again."
   },
   "objectives": [
    {
     "t": "Count the drugs that stretch the QT",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the picture and the two antidotes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Go on treating her TB safely",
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
   "intro": "<p>TB tablets for ten weeks: <b>bedaquiline, moxifloxacin, clofazimine, linezolid</b>. <b>For three days she has kept nothing down.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the attack: palpitations, dizzy; how long unconscious, awake at once afterwards?; earlier faints; ALL drugs incl. against nausea, malaria, mood, allergy; vomiting, diarrhoea, food; family: sudden death; last ECG and potassium",
       "a": "<b>Suddenly gone, 20 seconds, awake at once; ondansetron 4 mg IV 20 minutes earlier; ECG last measured seven weeks ago: QTc 468; no family history.</b>",
       "k": "key",
       "min": 1,
       "why": "Awake at once = heart. After a fit people are confused for minutes.",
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
       "t": "Pulse, pressure, rhythm on the monitor; dryness; tongue bitten?; muscles; belly, yellow?",
       "a": "<b>52 a minute, with pauses; very dry; tongue unhurt.</b>",
       "k": "key",
       "min": 1,
       "why": "SLOW pulse is the fourth danger besides drugs, potassium and magnesium.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG with 12 leads: measure QT YOURSELF in II or V5",
       "tier": 1,
       "tat": 5,
       "a": "<b>QT 580 ms at 52/min: QTc about 540 (Bazett); the machine wrote 470.</b>",
       "k": "key",
       "why": "580 × √(52/60) = 580 × 0.93 = 540. T wave runs into a U wave: the machine misses it.",
       "sec": "invest"
      },
      {
       "t": "Monitor strip of the attack",
       "tier": 1,
       "tat": 5,
       "a": "<b>Broad waves which wind around the line like a ribbon, 20 seconds.</b>",
       "k": "key",
       "why": "Twisting + long QT: torsades.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, calcium",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.8; 0.55; 2.1 mmol/L.</b>",
       "k": "key",
       "why": "Three days of vomiting in three numbers.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fit or heart",
     "q": "Unconscious for 20 seconds, twitched, awake at once. What speaks for the heart?",
     "sec": "presentation",
     "teach": "HEART: sudden, pale/blue, short, awake AT ONCE. FIT: longer, bitten tongue at the side, wet, confused 10–30 min. Everybody who 'had a fit': ECG.",
     "options": [
      {
       "t": "Sudden, short, clear at once afterwards, and three QT drugs in her blood",
       "ok": true,
       "why": "The brain twitches when it gets no blood.",
       "ref": "QT chapter, presentation; comparison STANDARD"
      },
      {
       "t": "Twitching always proves epilepsy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Many ordinary faints twitch a little too."
      },
      {
       "t": "That she is a young woman",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is a risk factor, but does not decide this."
      },
      {
       "t": "That she is afraid",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear does not make a ribbon on the monitor."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next attack",
     "q": "The monitor is winding again, but she is awake. What do you give at once?",
     "sec": "manage",
     "teach": "MAGNESIUM sulfate 2 g IV over 2–10 min (pulseless: at once), also if the value is normal; repeat, then 1 g/h. No pulse: DEFIBRILLATE (not synchronised), CPR. NO amiodarone (lengthens QT!).",
     "options": [
      {
       "t": "Magnesium sulfate 2 g by vein within minutes, defibrillator pads on. No pulse: shock",
       "ok": true,
       "why": "It works even when the value is normal.",
       "ref": "QT chapter, glance and manage; rate STANDARD"
      },
      {
       "t": "Amiodarone 300 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It lengthens the QT still further."
      },
      {
       "t": "Diazepam against the fit",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not treat a heart in chaos."
      },
      {
       "t": "Ondansetron again, as she feels sick",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It was the last drop in a full glass."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And then",
     "q": "It keeps coming back: always after a pause, pulse 48. What holds it off?",
     "sec": "manage",
     "teach": "Potassium up to 4.5–5: 10–20 mmol/h with ECG; magnesium. STOP all QT drugs. Make the heart FASTER (90–110): isoprenaline or temporary pacing: shortens QT, no pauses. No beta-blocker now.",
     "options": [
      {
       "t": "Raise potassium to 4.5–5, stop all QT drugs, and make the heart faster with isoprenaline or a temporary pacemaker",
       "ok": true,
       "why": "A quicker heart leaves the chaos no pause to begin in.",
       "ref": "QT chapter, glance and manage; pacing rate STANDARD"
      },
      {
       "t": "Bisoprolol to calm it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It makes longer pauses, and so more attacks."
      },
      {
       "t": "Only more fluid",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without potassium it dilutes her further."
      },
      {
       "t": "Potassium 40 mmol pushed in",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed in, it would stop her heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "She has to vomit. Which other everyday drugs stretch the QT as well?",
     "sec": "glance",
     "teach": "ONDANSETRON, domperidone, metoclopramide (a little), HALOPERIDOL, azithromycin/clarithromycin, moxi-/levofloxacin, fluconazole, chloroquine, methadone, citalopram, amiodarone. Rather: fluid, small meals, treat the cause; promethazine also lengthens.",
     "options": [
      {
       "t": "Azithromycin, haloperidol, fluconazole, chloroquine, citalopram and domperidone, among others",
       "ok": true,
       "why": "One alone is usually fine, the third one tips it over.",
       "ref": "QT chapter, glance and pearls; list STANDARD"
      },
      {
       "t": "Only heart drugs",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Most of those on the list are everyday ones."
      },
      {
       "t": "Amoxicillin and paracetamol",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "These two are safe for the heart's rhythm."
      },
      {
       "t": "None if given by mouth",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Tablets stretch the QT as well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her TB",
     "multi": true,
     "q": "She still has resistant TB. How do you go on? Select all.",
     "sec": "populations",
     "teach": "Not simply stop everything for good: pause QT drugs until QTc under 500 (better 470–480) + salts normal, TB expert SAME DAY: which one replaced (moxifloxacin/clofazimine first). ECG: before, week 2, then monthly, + after each new drug or vomiting. Vomiting over 24 h: come.",
     "options": [
      {
       "t": "Speak with the TB expert the same day about which drug can be replaced, and restart when QT and salts are safe",
       "ok": true,
       "why": "TB untreated kills as well, only more slowly.",
       "ref": "QT chapter, Bhutan note and scenarios; restart limits STANDARD"
      },
      {
       "t": "An ECG with your own measurement every month, and after each new drug",
       "ok": true,
       "why": "The last one was seven weeks old.",
       "ref": "QT chapter, Bhutan note, invest and pearls; interval STANDARD"
      },
      {
       "t": "A list for her: which drugs she must not take, and come if she vomits for more than a day",
       "ok": true,
       "why": "The list belongs in her TB card.",
       "ref": "QT chapter, glance and pearls; list STANDARD"
      },
      {
       "t": "Stop all TB drugs for ever",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would die of TB, and infect her children."
      },
      {
       "t": "Carry on as before",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The next pause could be the last."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Short, sudden, awake at once: heart, not epilepsy. ECG!</b></li><li>QTc over 500: stop drugs, potassium 4.5–5, magnesium.</li><li>Torsades: magnesium 2 g. No pulse: shock. Never amiodarone.</li><li>Before ondansetron: which other drugs, which potassium?</li></ul>"
  });

  add({
   "id": "only-a-few-drops-again-64f",
   "chapter": "postmenopausal-bleeding",
   "chapterTitle": "Postmenopausal bleeding",
   "title": "Only a few drops, again",
   "teaser": "A few drops, two years after her last period would have been long forgotten. 'The lining is thin, 3 mm, all good.' She was glad. Four months later there are a few drops again. Is 3 mm still good?",
   "specialty": "Women's health",
   "hue": 328,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Second Time",
   "diagnosis": "Endometrial cancer behind a thin lining",
   "patient": "Woman, 64 years, 58 kg",
   "setting": "Regional hospital clinic",
   "vitals": {
    "BP": "134/82",
    "Pulse": "76",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is a kind of womb cancer that makes no thick lining. It shows itself only by coming again."
   },
   "objectives": [
    {
     "t": "Know what 4 mm can promise and what it cannot",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take tissue at the right moment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "See the whole path, not only the womb",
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
   "intro": "<p>Last period at 51. In spring <b>two days of spotting: ultrasound, 3 mm, cream</b>. Now <b>again, for a week</b>. She <b>almost did not come 'because of such a trifle'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Amount, how often; after closeness?; blood in urine or stool; hormones, TAMOXIFEN, thinner, herbal powder; children, weight, sugar; breast, bowel, womb cancer in the family; last smear; discharge, weight",
       "a": "<b>Second time; no hormones; watery discharge for weeks; brother bowel cancer at 47; last smear ten years ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Brother with bowel cancer at 47: Lynch syndrome also hits the womb.",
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
       "t": "Look at vulva, vagina, CERVIX with a speculum; feel the womb and ovaries; anus; nodes; lids",
       "a": "<b>Vagina a little dry; cervix smooth; dark blood comes from inside; womb normal size.</b>",
       "k": "key",
       "min": 1,
       "why": "'Dry' is found in almost every woman of 64. It explains much too much.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound through the vagina: is the lining seen COMPLETELY?",
       "tier": 1,
       "tat": 15,
       "a": "<b>3 mm in front, at the top not seen clearly, a little fluid.</b>",
       "k": "key",
       "why": "'Not completely seen' = not normal, whatever the number.",
       "sec": "invest"
      },
      {
       "t": "Tissue sample with a thin tube (Pipelle)",
       "tier": 2,
       "tat": 15,
       "a": "<b>'Too little material.'</b>",
       "k": "key",
       "why": "That is not 'negative'. It is 'no answer'.",
       "sec": "invest"
      },
      {
       "t": "Look inside with a camera and take samples",
       "tier": 2,
       "tat": 30,
       "a": "<b>Rough spot of 1 cm in the corner: serous carcinoma.</b>",
       "k": "key",
       "why": "This type grows in thin linings of older women.",
       "sec": "invest"
      },
      {
       "t": "MRI/CT",
       "tier": 2,
       "tat": 30,
       "a": "<b>Limited to the womb.</b>",
       "k": "key",
       "why": "It is early because she came.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thin = good?",
     "q": "Lining 3 mm, bleeding for the second time. What do you say?",
     "sec": "glance",
     "teach": "≤ 4 mm + ONE bleed + fully seen + no risk: under 1% cancer: wait and see. NOT enough: second bleed, not fully seen, tamoxifen, risk factors (weight, sugar, Lynch): TISSUE.",
     "options": [
      {
       "t": "With a second bleeding a thin lining is no longer enough: she needs a camera look and tissue",
       "ok": true,
       "why": "The number was a promise for the first time only.",
       "ref": "Postmenopausal bleeding chapter, glance, scenarios and pearls"
      },
      {
       "t": "Thin is thin: cream again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would come a third time, too late."
      },
      {
       "t": "Another ultrasound in a year",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In a year it would no longer be limited."
      },
      {
       "t": "It is a late period",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "After thirteen years no period comes back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too little",
     "q": "The sample says 'too little material'. How do you treat this result?",
     "sec": "invest",
     "teach": "Insufficient + thin + first bleed + no risk: may be observed. Insufficient + repeated/thick/risk: camera (hysteroscopy) + targeted sample. Never tell her 'negative'.",
     "options": [
      {
       "t": "As no result: now look inside with the camera, and take a sample from the right place",
       "ok": true,
       "why": "Blind, one easily misses one centimetre.",
       "ref": "Postmenopausal bleeding chapter, invest and scenarios"
      },
      {
       "t": "As 'negative', and calm her",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be a wrong word with great consequences."
      },
      {
       "t": "Remove the womb without any diagnosis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One must first know how large the operation has to be."
      },
      {
       "t": "Repeat it blind three times",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It hurts, and misses again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "q": "Three other women with bleeding. In whom does the thickness on ultrasound NOT help?",
     "sec": "populations",
     "teach": "TAMOXIFEN: lining looks thick/spongy: number useless: hysteroscopy for every bleed. HRT: bleeding in the first 6 months of continuous therapy frequent; later: examine. Thinner (warfarin): never the explanation alone.",
     "options": [
      {
       "t": "In the one who takes tamoxifen for breast cancer: every bleeding there means a camera look",
       "ok": true,
       "why": "The drug spoils the ruler.",
       "ref": "Postmenopausal bleeding chapter, populations and pearls"
      },
      {
       "t": "In the one with 9 mm and diabetes",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "There it helps: 9 mm means tissue."
      },
      {
       "t": "In the one with a single drop, 3 mm, slim, healthy",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "This is where it helps most."
      },
      {
       "t": "In none, it always helps",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Tamoxifen makes it useless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cream",
     "q": "When is vaginal oestrogen cream the right treatment?",
     "sec": "manage",
     "teach": "Only AFTER the scan: thin (≤ 4 mm), completely seen, first bleed, typical dry thin skin. Says: 'If it happens again, come back the same week.' Written down.",
     "options": [
      {
       "t": "After a complete ultrasound with a thin lining and only one bleed, with a clear 'come back if it happens again'",
       "ok": true,
       "why": "Then it is good, and does good.",
       "ref": "Postmenopausal bleeding chapter, manage, scenarios and pearls"
      },
      {
       "t": "Always first, the scan later",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "So one paints over the warning sign."
      },
      {
       "t": "Never, it makes cancer",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "In this small dose hardly anything gets into the blood."
      },
      {
       "t": "Oestrogen tablets in its place, alone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without a second hormone they make the lining grow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Everything",
     "multi": true,
     "q": "It is cancer, limited to the womb. What belongs to good care? Select all.",
     "sec": "manage",
     "teach": "Cancer team: womb + tubes + ovaries out, nodes, for serous also omentum; often chemo/radiation. Lynch test on the tumour: she + brother's children. Village: 'any drop after the change = come', ask at every pressure check.",
     "options": [
      {
       "t": "An operation by a cancer team, and afterwards more treatment according to type",
       "ok": true,
       "why": "The serous type needs more than the usual one.",
       "ref": "Postmenopausal bleeding chapter, manage; serous plan STANDARD"
      },
      {
       "t": "Test the tumour for Lynch syndrome: brother with bowel cancer at 47",
       "ok": true,
       "why": "It could save the lives of her nephews and nieces.",
       "ref": "Postmenopausal bleeding chapter, presentation; test STANDARD"
      },
      {
       "t": "Ask every woman after the change at each check: 'Have you ever bled again?'",
       "ok": true,
       "why": "They don't tell it by themselves.",
       "ref": "Postmenopausal bleeding chapter, Bhutan note"
      },
      {
       "t": "Tell her that coming earlier would not have helped",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She came in time, tell her that!"
      },
      {
       "t": "Tranexamic acid until it stops",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It stops the blood, not the cause."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Every drop after the change is examined. The second time ALWAYS with tissue.</b></li><li>4 mm or less helps only for one bleed, fully seen, without risks.</li><li>'Too little material' is not 'negative'.</li><li>Tamoxifen: thickness is useless, look inside.</li></ul>"
  });

  add({
   "id": "the-arm-that-obeys-only-help-47m",
   "chapter": "rotator-cuff-disorders",
   "chapterTitle": "Rotator cuff disorders (tendinopathy and tears)",
   "title": "The arm that only obeys with help",
   "teaser": "He slipped on wet steps and caught himself on the rail. X-ray 'no fracture': sling, tablets, 'wait six weeks'. If you lift his arm for him, it goes right up. Let go, and it falls like a stone.",
   "specialty": "Orthopaedics / General practice",
   "hue": 218,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Let Go and See",
   "diagnosis": "Acute traumatic full-thickness rotator cuff tear",
   "patient": "Man, 47 years, 74 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "BP": "128/80",
    "Pulse": "72",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is a window of some weeks. After that the muscle shrinks and turns to fat, and no surgeon can sew it any more."
   },
   "objectives": [
    {
     "t": "Tell 'cannot' from 'hurts' and from 'stiff'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Refer in days, not after 'six weeks'",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not operate on those who don't need it",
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
   "intro": "<p>A carpenter, right-handed. <b>For nine days he hasn't been able to lift his right arm to his mouth.</b> At night <b>he cannot lie on it</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the fall healthy?; a snap; at once weak?; which movements; night; numb: outer shoulder, hand; neck pain; fever; earlier injections; job, hand; sugar; chest pain with effort (left!)",
       "a": "<b>Before it healthy; a snap, at once no strength; no numbness; no fever; lives by his arm.</b>",
       "k": "key",
       "min": 1,
       "why": "Healthy before + weak at once: torn by the accident, not worn out.",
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
       "t": "YOU move it (passive), then HE (active); lift sideways, turn outwards against your hand, hand on the back; drop arm; feeling at the deltoid, strength of hand; collar bone; neck",
       "a": "<b>Passive full. Active only 40°. Turning outwards very weak. Held up at 90°: falls. Feeling normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Passive ALSO blocked = frozen shoulder, joint wear or dislocated at the back.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray in TWO planes, also from the side/armpit",
       "tier": 1,
       "tat": 10,
       "a": "<b>No fracture, joint in place, head not displaced upwards.</b>",
       "k": "key",
       "why": "Head pushed up = old, large tear. A dislocation to the back is missed in one plane.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the shoulder, within days",
       "tier": 1,
       "tat": 20,
       "a": "<b>Tendon torn right through, 2.5 cm; muscle still full.</b>",
       "k": "key",
       "why": "Ultrasound in good hands is enough; MRI shows the muscle quality.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three words",
     "q": "You can lift his arm right up, he himself can't. What does this mean?",
     "sec": "presentation",
     "teach": "Passive good + active WEAK = tendon torn (or nerve: numb). Passive ALSO blocked, mostly turning outwards = frozen. Both good but painful at 60–120° = irritated tendon.",
     "options": [
      {
       "t": "The joint is free, the tendon that lifts is torn",
       "ok": true,
       "why": "The hinge is good, the rope is torn.",
       "ref": "Rotator cuff chapter, presentation and ddx"
      },
      {
       "t": "The shoulder is frozen",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then you could not lift it either."
      },
      {
       "t": "He doesn't want to",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He is a carpenter, he wants nothing more."
      },
      {
       "t": "It just hurts, the strength will come",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It falls down even when pain is numbed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks",
     "q": "'No fracture: sling, and come back in six weeks.' What do you do instead?",
     "sec": "manage",
     "teach": "Under ~60–65, healthy before, fall, suddenly weak: ultrasound/MRI within 1–2 weeks, surgeon at once: repair ideally within weeks (up to ~3 months). X-ray cannot show tendons.",
     "options": [
      {
       "t": "Ultrasound this week, and refer to the shoulder surgeon: repair within a few weeks",
       "ok": true,
       "why": "The X-ray was right, and has answered the wrong question.",
       "ref": "Rotator cuff chapter, glance, Bhutan note, manage and scenarios; window STANDARD"
      },
      {
       "t": "Yes, six weeks of rest",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Six of his few weeks would be gone."
      },
      {
       "t": "Three cortisone injections",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They weaken the tendon, and hide it."
      },
      {
       "t": "Plaster for the arm",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would then have a torn AND a stiff shoulder."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "q": "What does he do until the operation?",
     "sec": "drugs",
     "teach": "Paracetamol + short NSAID, cooling, sling only for pain relief, daily pendulum + passively lifted by the other hand; sleep half sitting. No lifting, no steroid injection before repair (infection, weak tissue).",
     "options": [
      {
       "t": "Pain relief, move the arm daily with the help of the other one, sleep half sitting",
       "ok": true,
       "why": "So it stays supple for the operation.",
       "ref": "Rotator cuff chapter, manage and drugs; exercises STANDARD"
      },
      {
       "t": "Don't move it at all",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The joint becomes stiff within weeks."
      },
      {
       "t": "Carry on as a carpenter with tablets",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The tear would get larger."
      },
      {
       "t": "Morphine tablets for three weeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "For this pain there are better means."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No fall",
     "q": "Next: farmer, 55 years, aches when working overhead for four months, painful from 60 to 120°, strength good, no fall. What helps him?",
     "sec": "scenarios",
     "teach": "Tendon irritation: no X-ray/MRI needed at first. Exercises, progressively, 12 weeks (3 × per week with resistance band). One injection at most for exercise. Operation 'to make room': no better than sham.",
     "options": [
      {
       "t": "An exercise programme for twelve weeks, adapt the work, a short pain relief. No operation",
       "ok": true,
       "why": "He does not need an MRI, he needs a rubber band.",
       "ref": "Rotator cuff chapter, glance, manage, scenarios and pearls; frequency STANDARD"
      },
      {
       "t": "An operation to make more room",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In trials no better than a sham operation."
      },
      {
       "t": "An injection each month",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It wears the tendon away."
      },
      {
       "t": "Rest until it is gone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It grows weaker and lasts longer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not the shoulder",
     "multi": true,
     "q": "Shoulder pain that does NOT come from the shoulder. When do you prick up your ears? Select all.",
     "sec": "ddx",
     "teach": "Effort + left + sweat: HEART. Neck turning, to the thumb, numb: nerve root. Fever, hot, every movement hurts: PUS: puncture today. Tip of the shoulder + belly: diaphragm (gall bladder, ectopic pregnancy, spleen). Smoker + small pupil + hand: lung tip.",
     "options": [
      {
       "t": "Comes on climbing, goes at rest, the arm itself moves painlessly: heart",
       "ok": true,
       "why": "Take an ECG before you order exercises.",
       "ref": "Rotator cuff chapter, ddx; STANDARD"
      },
      {
       "t": "Hot, fever, no movement possible: pus in the joint, puncture today",
       "ok": true,
       "why": "Hours count for the cartilage.",
       "ref": "Rotator cuff chapter, ddx; STANDARD"
      },
      {
       "t": "Young woman, tip of the shoulder, belly pain, period late: pregnancy in the tube",
       "ok": true,
       "why": "Blood under the diaphragm hurts in the shoulder.",
       "ref": "Rotator cuff chapter, ddx (referred, diaphragmatic); ectopic STANDARD"
      },
      {
       "t": "Pain when lying on the shoulder at night",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is typical of the shoulder itself."
      },
      {
       "t": "Cracking without pain",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is harmless in most people."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Passive free, active weak after a fall: torn tendon.</b></li><li>Ultrasound within days, repair within weeks. The X-ray is normal.</li><li>Without a fall and with strength: exercises for 12 weeks, no operation.</li><li>Shoulder pain can come from heart, belly or neck.</li></ul>"
  });
})();
