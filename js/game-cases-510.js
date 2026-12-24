/* Clinical Quest cases, set 510 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: safe before fast.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "five-men-to-hold-him-38m",
   "chapter": "acute-behavioural-disturbance",
   "chapterTitle": "Acute agitation and rapid tranquillisation",
   "title": "Five men on top of him",
   "teaser": "A 38-year-old man is raging in the emergency room. Five people are pressing him face down onto the floor. 'Haloperidol, quickly!' He suddenly becomes quiet. That is the most dangerous moment.",
   "specialty": "Emergency / Psychiatry",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Off His Back",
   "diagnosis": "Severe agitation from low sugar and alcohol withdrawal",
   "patient": "Man, 38 years, 62 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "132",
    "RR": "32",
    "SpO2": "90%",
    "Temp": "38.0 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "People die under such restraint, because they cannot breathe."
   },
   "objectives": [
    {
     "t": "Save his breath first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the illness behind the rage",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Calm him with safe steps",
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
   "intro": "<p>His brother says he <b>'has been like mad since this morning'</b>. He <b>trembles, sweats, and fights against things nobody sees</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Brother, in another room: since when; alcohol: how much, last drink; drugs; diabetes, tablets; fall, fit; fever; earlier illness; weapons; what calms him",
       "a": "<b>Drinks ara daily, none for two days because of a pilgrimage; hardly any food; fell yesterday; never mentally ill; his mother's voice calms him.</b>",
       "k": "key",
       "min": 1,
       "why": "Two days without alcohol: withdrawal. No food: sugar. A fall: the head.",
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
       "t": "While others speak calmly: breathing, colour, skin, pupils, head, neck, injuries, heart",
       "a": "<b>Lips blue under the pressure, pink after turning him; wet with sweat; pupils wide; bump behind the ear; neck free.</b>",
       "k": "key",
       "min": 1,
       "why": "Blue lips: the hold itself is the danger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "GLUCOSE, from the finger, in the first two minutes",
       "tier": 1,
       "tat": 1,
       "a": "<b>41 mg/dL.</b>",
       "k": "key",
       "why": "Nobody may be called 'mad' before this number.",
       "sec": "invest"
      },
      {
       "t": "Oxygen, temperature",
       "tier": 1,
       "tat": 2,
       "a": "<b>90%, 38.0 °C.</b>",
       "k": "key",
       "why": "Over 39 with rage: a deadly emergency (poison, heat).",
       "sec": "invest"
      },
      {
       "t": "ECG, as soon as possible",
       "tier": 1,
       "tat": 5,
       "a": "<b>QT 512 ms.</b>",
       "k": "key",
       "why": "So haloperidol is forbidden.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "Fall + alcohol + confused: needed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heap",
     "q": "Five people are pressing him face down. What do you say first?",
     "sec": "pearls",
     "teach": "NEVER face down with weight on back/neck. On his side or back, one leader who speaks, one watches face + breathing. As short as possible.",
     "options": [
      {
       "t": "'Off his back! Turn him on his side. One person watches his breathing'",
       "ok": true,
       "why": "Pressure on the back stops the breath, and the heart after it.",
       "ref": "Agitation chapter, glance and pearls"
      },
      {
       "t": "'Hold him tighter'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die under your hands."
      },
      {
       "t": "'Tie his hands to his feet behind his back'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is a known way to die."
      },
      {
       "t": "'He is quiet now, good'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Suddenly quiet can mean: no breath any more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before 'mad'",
     "q": "What do you measure before you call it an illness of the mind?",
     "sec": "glance",
     "teach": "Glucose, oxygen, temperature, pulse; head injury, infection, withdrawal, poison. 41: thiamine 200–300 mg IV and glucose 10% 150–250 mL (STANDARD).",
     "options": [
      {
       "t": "Glucose and oxygen, at once: with 41 thiamine and glucose",
       "ok": true,
       "why": "With sugar his brain may be able to think again.",
       "ref": "Agitation chapter, glance, Bhutan note, invest and pearls; doses STANDARD"
      },
      {
       "t": "Nothing: his brother says he is mad",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would have lost brain, or his life."
      },
      {
       "t": "Only alcohol in the blood",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not explain the 41."
      },
      {
       "t": "A psychiatrist first",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Before that the body must be safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Talk",
     "q": "Sugar is better, he is still restless and frightened. What comes before a needle?",
     "sec": "manage",
     "teach": "One voice, short sentences, distance of two arm lengths, no crowd, water, his mother. Then offer a tablet: lorazepam 1–2 mg or diazepam 10–20 mg.",
     "options": [
      {
       "t": "One calm voice, room, water, his mother beside him, and offer him a tablet",
       "ok": true,
       "why": "Many then need no needle at all.",
       "ref": "Agitation chapter, glance and manage; tablet doses STANDARD"
      },
      {
       "t": "Shout louder than he does",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Fear makes him fight more."
      },
      {
       "t": "Threaten him with the police",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He sees enemies everywhere already."
      },
      {
       "t": "The needle at once, without a word",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is the last step, not the first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which needle",
     "q": "He refuses the tablet, and hits out. QT 512 ms. What do you inject?",
     "sec": "drugs",
     "teach": "Lorazepam 2 mg IM (or diazepam slowly IV). Haloperidol 5 mg + promethazine 25–50 only with a NORMAL ECG. Old/thin: half. NOT lorazepam + IM olanzapine together.",
     "options": [
      {
       "t": "Lorazepam 2 mg into the muscle, one that also treats the withdrawal",
       "ok": true,
       "why": "Haloperidol could throw his heart out of rhythm at this QT.",
       "ref": "Agitation chapter, glance, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Haloperidol 10 mg",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With QT 512 it is a gamble with his life."
      },
      {
       "t": "Lorazepam 20 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At ten times the dose he would stop breathing."
      },
      {
       "t": "Morphine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It calms his breath, not his fear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "He is asleep. What must happen now? Select all.",
     "sec": "glance",
     "teach": "On his side, oxygen meter, breathing + pressure every 15 min for 1 h, then half-hourly until awake. RR under 10: airway, help, flumazenil only with caution (alcohol/fits). Withdrawal plan. Talk with him, team, brother.",
     "options": [
      {
       "t": "Look at breathing, pulse, pressure and awareness every 15 minutes for at least an hour",
       "ok": true,
       "why": "The calm after the needle is the time of danger.",
       "ref": "Agitation chapter, glance and manage"
      },
      {
       "t": "Treat the withdrawal: diazepam by signs, thiamine",
       "ok": true,
       "why": "Otherwise it begins again tonight, perhaps with a fit.",
       "ref": "Agitation chapter, Bhutan note; plan STANDARD"
      },
      {
       "t": "Speak with him and the team when he is awake",
       "ok": true,
       "why": "He should know what happened, and he will come again sooner.",
       "ref": "Agitation chapter, glance"
      },
      {
       "t": "Lock him in, and look in the morning",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could be dead by then."
      },
      {
       "t": "Tie him to the bed until discharge",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It harms him, and helps nobody."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Raging patient: off his back, onto his side, watch his breathing.</b></li><li>Glucose and oxygen before the word 'mad'.</li><li>Voice, tablet, needle: in this order. ECG before haloperidol.</li><li>Look every 15 minutes. Quiet is not calm.</li></ul>"
  });

  add({
   "id": "a-tablet-for-every-night-since-2009-71f",
   "chapter": "benzodiazepine-dependence",
   "chapterTitle": "Benzodiazepine dependence and tapering",
   "title": "Every night since 2009",
   "teaser": "A 71-year-old woman has taken a sleeping tablet every night for 17 years. After a fall someone takes it away from one day to the next. 'High time.' On day three she has a fit.",
   "specialty": "Primary care / Psychiatry",
   "hue": 226,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Slowly Down the Stairs",
   "diagnosis": "Withdrawal after suddenly stopping alprazolam",
   "patient": "Woman, 71 years, 51 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "118",
    "BP": "162/94",
    "Temp": "37.7 °C",
    "Glucose": "104 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This withdrawal can kill just like that of alcohol."
   },
   "objectives": [
    {
     "t": "Recognise what is missing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give it back, then lower it slowly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give her something better for the night",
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
   "intro": "<p>She <b>trembles, does not sleep, sees insects on the wall</b>. This morning she had <b>a fit of one minute</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablet, dose, years, last one, who stopped it; alcohol, other tablets, opioids; earlier fits; falls, memory; why it was begun; how she sleeps; mood; who is at home",
       "a": "<b>Alprazolam 1 mg at night and 0.5 mg twice in the day; stopped three days ago; no alcohol; no fits before; two falls this year; begun after her husband's death; lies awake thinking.</b>",
       "k": "key",
       "min": 1,
       "why": "It was begun for grief, which nobody asked about again.",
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
       "t": "Awareness, tremor, sweat, pupils, head after the fit, neck, tongue, heart, lungs, legs",
       "a": "<b>Awake, does not know the date; hands tremble; sweating; bitten tongue; neck free; no weakness.</b>",
       "k": "key",
       "min": 1,
       "why": "Free neck, no weakness: it fits withdrawal. Still exclude other causes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, sodium, calcium, infection signs, ECG",
       "tier": 1,
       "tat": 15,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "With confusion and a fit at 71 always.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 1,
       "tat": 20,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "Fall + fit: it must be done.",
       "sec": "invest"
      },
      {
       "t": "TSH",
       "tier": 2,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "An overactive thyroid also trembles and races.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is missing",
     "q": "First confused, then a fit, three days after a tablet was stopped. What is it?",
     "sec": "presentation",
     "teach": "Benzodiazepine withdrawal: short-acting (alprazolam, lorazepam) 1–3 days, diazepam up to a week or more. Fear, tremor, sees things, fit.",
     "options": [
      {
       "t": "Withdrawal: her brain has not worked without it for 17 years",
       "ok": true,
       "why": "The tablet list of LAST week holds the answer.",
       "ref": "Benzodiazepine chapter, glance, presentation and pearls"
      },
      {
       "t": "Epilepsy, newly begun at 71",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It must be excluded, but the time fits too well."
      },
      {
       "t": "Old-age dementia",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not come in three days."
      },
      {
       "t": "A spirit has entered her",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The family may pray, and she also needs treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What do you do today?",
     "sec": "manage",
     "teach": "Give back: diazepam (0.5 mg alprazolam ≈ 10 mg diazepam; 2 mg ≈ 40): old + risk of build-up: start lower, e.g. 5–10 mg × 3–4 by signs, or alprazolam again in the old dose (STANDARD). Fit: lorazepam 2 mg IV.",
     "options": [
      {
       "t": "Give a benzodiazepine back in a sufficient dose, stay in hospital, and only then plan",
       "ok": true,
       "why": "First calm the storm, then go down the stairs.",
       "ref": "Benzodiazepine chapter, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Nothing: in a week she is through",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The next fit can kill her."
      },
      {
       "t": "Haloperidol",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It lowers the threshold for fits, and does not replace what is missing."
      },
      {
       "t": "Phenytoin for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hardly helps against withdrawal fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How slowly",
     "q": "She is well again. 'And now off the tablet.' How?",
     "sec": "glance",
     "teach": "With her consent. 5–10% less every 2–4 weeks, pauses allowed, last steps the slowest. 2 mg: first step 0.1–0.2 mg. Takes 6–18 months. Diazepam makes small steps possible.",
     "options": [
      {
       "t": "Five to ten percent less every two to four weeks, together with her, with pauses",
       "ok": true,
       "why": "17 years up need more than 17 days down.",
       "ref": "Benzodiazepine chapter, glance, manage and pearls"
      },
      {
       "t": "Half today, the rest next week",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would throw her back to day three."
      },
      {
       "t": "Never: she is too old",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "For her every tablet is a possible broken hip."
      },
      {
       "t": "Secretly put sugar tablets into her box",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would lose trust, and perhaps have a fit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The nights",
     "multi": true,
     "q": "What helps her to sleep, and to live? Select all.",
     "sec": "manage",
     "teach": "Sleep therapy (CBT-I): same time up, bed only for sleep, no nap over 20 min, light in the day, no suja late. Treat grief/depression: talk, group, mirtazapine/sertraline if needed.",
     "options": [
      {
       "t": "Fixed time for getting up, light and walking by day, no strong tea in the evening",
       "ok": true,
       "why": "It works longer than any tablet.",
       "ref": "Benzodiazepine chapter, manage; steps STANDARD"
      },
      {
       "t": "Ask about her husband, and treat grief or depression",
       "ok": true,
       "why": "The tablet has covered it for 17 years.",
       "ref": "Benzodiazepine chapter, glance and manage"
      },
      {
       "t": "Make the way to the toilet safe: light, rail, no loose rug",
       "ok": true,
       "why": "During these months she must not fall.",
       "ref": "Benzodiazepine chapter, glance; STANDARD"
      },
      {
       "t": "Zopiclone in its place",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is the same trap with another name."
      },
      {
       "t": "A little ara before bed",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With the tablet it can stop her breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another person",
     "q": "A man of 29 takes methadone for opioid addiction, and diazepam from the street. 'First stop methadone,' says a colleague. What do you say?",
     "sec": "pearls",
     "teach": "Never stop methadone/buprenorphine for it: without it overdose. Diazepam slowly down, naloxone at home, no drinking, one prescriber.",
     "options": [
      {
       "t": "No: methadone keeps him alive. Lower diazepam slowly, and give naloxone to take home",
       "ok": true,
       "why": "Without methadone he would go back to the needle.",
       "ref": "Benzodiazepine chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "Yes, both at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He could die in the first week."
      },
      {
       "t": "Yes, methadone first",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The danger of an overdose death would jump."
      },
      {
       "t": "Send him away",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would be the last time he comes."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Never stop a benzodiazepine suddenly. Withdrawal: fear, tremor, seeing things, fits.</b></li><li>Give back first. Then 5–10% less every 2–4 weeks.</li><li>Treat what is behind it: grief, sleep habits.</li><li>Never stop methadone because of diazepam.</li></ul>"
  });

  add({
   "id": "the-bladder-full-of-clots-33f",
   "chapter": "haemorrhagic-cystitis",
   "chapterTitle": "Haemorrhagic cystitis",
   "title": "Red, and then nothing more",
   "teaser": "Five days after an infusion for her lupus a 33-year-old woman's urine turns red. Now nothing comes at all, and she writhes. 'Kidney failure!' A thin catheter goes in, and blocks at once.",
   "specialty": "Urology / Rheumatology",
   "hue": 354,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Thick Catheter",
   "diagnosis": "Bleeding bladder after cyclophosphamide",
   "patient": "Woman, 33 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "124",
    "BP": "146/90",
    "Temp": "37.3 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A bladder full of clots can tear. The kidneys stand under pressure."
   },
   "objectives": [
    {
     "t": "Recognise the blocked bladder",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Clear it with the right tool",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it at the next infusion",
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
   "intro": "<p>She has had <b>red urine with lumps for a day, and no urine for eight hours</b>. Her belly <b>hurts terribly</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which drug, dose, day, mesna, how much drunk, emptied at night; burning, fever; blood thinner; platelets; earlier radiation; pregnancy; earlier urine infections",
       "a": "<b>Cyclophosphamide 1 g five days ago, NO mesna, drank little for nausea, slept through the night; no fever; aspirin 75 mg; no radiation.</b>",
       "k": "key",
       "min": 1,
       "why": "The poison stood in her bladder the whole night.",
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
       "t": "Lower belly, sides, skin, bleeding elsewhere, legs, mouth",
       "a": "<b>Hard ball up to the navel, very sore; sides free; no other bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "A felt bladder: not the kidneys, the exit is blocked.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 5,
       "a": "<b>Bladder 700 mL, a clot like a fist in it; kidneys slightly dammed.</b>",
       "k": "key",
       "why": "It answers 'kidney failure?' in one minute.",
       "sec": "invest"
      },
      {
       "t": "Hb, platelets, clotting, creatinine, blood group",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 7.9; platelets 42,000; INR 1.0; creatinine 1.5.</b>",
       "k": "key",
       "why": "Platelets are low from the infusion as well.",
       "sec": "invest"
      },
      {
       "t": "Urine culture",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "An infection can bleed as well.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No urine",
     "q": "No urine for eight hours. 'Kidney failure!' What do you say?",
     "sec": "presentation",
     "teach": "Pain + ball above the pubic bone + clots = clots block the exit. Kidney failure does not hurt like this.",
     "options": [
      {
       "t": "Clots are blocking the exit: feel the belly, and look with ultrasound",
       "ok": true,
       "why": "Her kidneys work, but nothing gets out.",
       "ref": "Haemorrhagic cystitis chapter, glance and presentation"
      },
      {
       "t": "Three litres by drip against kidney failure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The full bladder could burst."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It fills what cannot empty."
      },
      {
       "t": "Wait for creatinine",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She is screaming with pain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tube",
     "q": "The thin catheter is blocked. What do you need?",
     "sec": "pearls",
     "teach": "Three-way 22–24 Ch. First wash out clots BY HAND with a 50 mL syringe, 0.9% saline, until free; THEN let run continuously. Never let run in what does not run out. None/fails: camera in theatre.",
     "options": [
      {
       "t": "A thick three-way catheter, wash out the clots by hand, then rinse continuously",
       "ok": true,
       "why": "The order matters: first free, then rinse.",
       "ref": "Haemorrhagic cystitis chapter, glance, manage and pearls; size STANDARD"
      },
      {
       "t": "Another thin one",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would block like the first."
      },
      {
       "t": "Rinse continuously through the blocked one",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "What cannot run out would burst the bladder."
      },
      {
       "t": "A water pill, and time",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A clot like a fist will not melt."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bleeding",
     "q": "Hb 7.9, platelets 42,000, the rinse stays red. What do you give?",
     "sec": "manage",
     "teach": "Platelets over 50,000 while bleeding, red cells (pulse 124, going on), aspirin pause. Tranexamic acid: caution: hard clots block ureters. Goes on: camera + coagulation, alum rinse.",
     "options": [
      {
       "t": "Platelets and red cells, pause aspirin, and call the urologist for a look if it stays red",
       "ok": true,
       "why": "The bladder heals by itself, if it stays empty and platelets are there.",
       "ref": "Haemorrhagic cystitis chapter, glance, manage and drugs; limits STANDARD"
      },
      {
       "t": "Tranexamic acid in a high dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can turn the clots hard, and block both ureters."
      },
      {
       "t": "Heparin, to dissolve the clots",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would make the bleeding deadly."
      },
      {
       "t": "Take out the bladder today",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is the very last step."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next infusion",
     "multi": true,
     "q": "She needs cyclophosphamide again for her kidneys. What prevents it? Select all.",
     "sec": "drugs",
     "teach": "Morning infusion, 2–3 L in 24 h, empty every 2–3 h, ALSO AT NIGHT. Mesna 20% of dose at 0, 4, 8 h = 200 mg × 3 for 1 g (STANDARD). Low dose 500 mg. Or mycophenolate.",
     "options": [
      {
       "t": "Mesna, as it catches the poison in the bladder",
       "ok": true,
       "why": "It does so without weakening the effect elsewhere.",
       "ref": "Haemorrhagic cystitis chapter, glance, Bhutan note, drugs and scenarios; dose STANDARD"
      },
      {
       "t": "Infusion in the morning, much to drink, and pass urine every two to three hours",
       "ok": true,
       "why": "So nothing stands in the bladder.",
       "ref": "Haemorrhagic cystitis chapter, glance and Bhutan note; times STANDARD"
      },
      {
       "t": "Talk about the low dose or mycophenolate",
       "ok": true,
       "why": "Perhaps she does not need this drug at all.",
       "ref": "Lupus nephritis chapter, manage"
      },
      {
       "t": "Drink little, so that she need not get up",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is just how it happened."
      },
      {
       "t": "Mesna one week later",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The poison is in the bladder in the first hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Years later",
     "q": "A man of 70 had radiation of the prostate five years ago. Now red urine again and again. 'From the radiation.' What do you do?",
     "sec": "pearls",
     "teach": "Camera of the bladder: cancer until excluded. Then radiation bladder: oxygen under pressure (abroad), coagulation. She too: yearly urine test for blood, cancer risk after cyclophosphamide.",
     "options": [
      {
       "t": "Look into the bladder with a camera: it could be cancer",
       "ok": true,
       "why": "'From the radiation' may only be said after looking.",
       "ref": "Haemorrhagic cystitis chapter, scenarios and pearls"
      },
      {
       "t": "Nothing: it is known",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A cancer would grow unseen."
      },
      {
       "t": "Antibiotics each time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The cultures are negative."
      },
      {
       "t": "Stop his drinking",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Thick urine only makes more clots."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red urine with clots, then none, with great pain: the bladder is blocked.</b></li><li>Thick three-way catheter, wash by hand, then rinse.</li><li>Cyclophosphamide: mesna, drink, empty also at night.</li><li>Red after radiation: look with a camera.</li></ul>"
  });

  add({
   "id": "balloons-on-saturday-night-20f",
   "chapter": "nitrous-oxide-misuse",
   "chapterTitle": "Recreational nitrous oxide misuse",
   "title": "The floor feels like cotton wool",
   "teaser": "A 20-year-old student walks as if on cotton wool. In the dark she falls over. Vitamin B12: normal. 'So it is not that.' She does not say that she breathes from balloons every weekend.",
   "specialty": "Neurology / Toxicology",
   "hue": 256,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Normal, and Yet Missing",
   "diagnosis": "Spinal cord damage from laughing gas",
   "patient": "Woman, 20 years, 55 kg",
   "setting": "National referral hospital, after a year of study abroad",
   "vitals": {
    "BP": "116/72",
    "Pulse": "80",
    "Temp": "36.7 °C",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If it goes on she will be in a wheelchair. Every further balloon costs nerve sheaths."
   },
   "objectives": [
    {
     "t": "Ask without judging",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not trust the normal value",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat at once, and in the right order",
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
   "intro": "<p>For five weeks <b>her feet and fingers have tingled</b>. For ten days she <b>has been unsteady</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: food, meat, tablets, stomach surgery, metformin; alcohol; parties, balloons, gas cylinders, how often; bending the neck; bladder; mood; leg swelling; pregnancy; anaesthetics",
       "a": "<b>Eats meat; no tablets; after a pause: 'balloons with laughing gas, 40 to 60 in a night, since spring'; electric shock down the back when bending the neck; low mood; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Without the direct question she would have said nothing.",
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
       "t": "Feeling: position of the toes, tuning fork; reflexes, strength, standing with eyes closed, walk; neck; bladder; legs; mood",
       "a": "<b>Does not feel the toes' position; falls over with closed eyes; ankle reflexes gone, sole reflex upwards; legs slim.</b>",
       "k": "key",
       "min": 1,
       "why": "Back of the spinal cord AND nerves are affected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "B12 AND methylmalonic acid, homocysteine",
       "tier": 1,
       "tat": 15,
       "a": "<b>B12 340 (normal); methylmalonic acid five times, homocysteine six times too high.</b>",
       "k": "key",
       "why": "The gas makes B12 useless: it is there, but does not work.",
       "sec": "invest"
      },
      {
       "t": "MRI of the spine",
       "tier": 1,
       "tat": 30,
       "a": "<b>Bright stripe at the back of the neck cord, like an upside-down V.</b>",
       "k": "key",
       "why": "It excludes pressure on the cord, too.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>MCV 101, Hb 12.</b>",
       "k": "key",
       "why": "The blood count can even be quite normal.",
       "sec": "invest"
      },
      {
       "t": "Copper, HIV, syphilis",
       "tier": 2,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "All three can look the same.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "How do you ask a student about it, so that she answers?",
     "sec": "pearls",
     "teach": "Alone, normal: 'Many at parties breathe laughing gas from balloons. You too? How often?' Not in front of parents. No police.",
     "options": [
      {
       "t": "Alone and calmly: 'Some people use balloons with laughing gas. You too?'",
       "ok": true,
       "why": "Whoever is not judged answers.",
       "ref": "Nitrous oxide chapter, glance and pearls; wording STANDARD"
      },
      {
       "t": "In front of her parents: 'Do you take drugs?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would say no, and go on."
      },
      {
       "t": "Not at all: it is her private matter",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the cause remains unknown."
      },
      {
       "t": "'You will confess it to me now'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would not come again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal",
     "q": "B12 is normal. Is that settled?",
     "sec": "glance",
     "teach": "Gas burns the B12 out of action. Methylmalonic acid + homocysteine show the lack. Not available: treat on suspicion.",
     "options": [
      {
       "t": "No: the gas makes it useless, although it is there. Measure methylmalonic acid, or simply treat",
       "ok": true,
       "why": "The tank is full, but the fuel does not burn.",
       "ref": "Nitrous oxide chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, look for something else",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would lose the weeks in which it can heal."
      },
      {
       "t": "Yes, it is nerves before the exam",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Exams do not make bright stripes in the cord."
      },
      {
       "t": "Yes, wait and measure again in half a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The damage would be for ever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you give today, and what comes only afterwards?",
     "sec": "drugs",
     "teach": "Hydroxocobalamin 1 mg IM every other day (or daily at first) until no further progress, then every 2 months. Folic acid 5 mg only AFTER the first B12. Not a single balloon more.",
     "options": [
      {
       "t": "Hydroxocobalamin 1 mg into the muscle, today and every other day. Folic acid only afterwards",
       "ok": true,
       "why": "Folic acid alone can make the nerves worse.",
       "ref": "Nitrous oxide chapter, glance, drugs and pearls"
      },
      {
       "t": "Folic acid first",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is the wrong order, and can harm nerves."
      },
      {
       "t": "One vitamin tablet a day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A tablet a day is too little and too slow."
      },
      {
       "t": "Steroid by drip",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not help, as nothing is inflamed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One thick leg",
     "q": "After two weeks she has a thick, sore left leg and pain when breathing in. What do you think of?",
     "sec": "scenarios",
     "teach": "High homocysteine: clots, also in brain and arteries. Doppler/CT, full-dose thinner at least 3 months.",
     "options": [
      {
       "t": "A clot in leg and lung: the gas also makes the blood clot",
       "ok": true,
       "why": "Homocysteine attacks the vessel walls.",
       "ref": "Nitrous oxide chapter, glance and scenarios"
      },
      {
       "t": "A strain from physiotherapy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The pain on breathing in speaks against it."
      },
      {
       "t": "The nerve damage is getting better",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nerves do not make a leg thick."
      },
      {
       "t": "The B12 injection",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The injection does not cause clots."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And then",
     "multi": true,
     "q": "What belongs to her plan? Select all.",
     "sec": "manage",
     "teach": "Physiotherapy, fall protection. Recovery over 6–12 months, sometimes incomplete. Addiction help, mood. Anaesthetist: NO nitrous oxide. In Bhutan: vegetarians, B12 before long operations with the gas.",
     "options": [
      {
       "t": "Support to stay off the gas, and talk about her low mood",
       "ok": true,
       "why": "Without it the injections run into nothing.",
       "ref": "Nitrous oxide chapter, manage and scenarios"
      },
      {
       "t": "Balance training, light at night, and patience for months",
       "ok": true,
       "why": "Nerve sheaths grow slowly.",
       "ref": "Nitrous oxide chapter, glance and manage"
      },
      {
       "t": "A note for every anaesthetist: no laughing gas",
       "ok": true,
       "why": "One long operation could throw her back.",
       "ref": "Nitrous oxide chapter, Bhutan note; STANDARD"
      },
      {
       "t": "Only at weekends, and with B12 beside it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The gas is stronger than the injection."
      },
      {
       "t": "Expel her from university",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She needs help, not an end."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, tingling, unsteady: ask about laughing gas, alone and calmly.</b></li><li>B12 can be normal. Methylmalonic acid is high.</li><li>Stop the gas, hydroxocobalamin at once, folic acid afterwards.</li><li>It also causes clots.</li></ul>"
  });

  add({
   "id": "the-passenger-who-would-not-eat-26m",
   "chapter": "body-packing",
   "chapterTitle": "Body packing and body stuffing",
   "title": "He refuses food",
   "teaser": "The police bring a 26-year-old man from the border. He is well, but will not eat or drink, and does not want an X-ray. An officer says, 'Give him something so that it comes out quickly.'",
   "specialty": "Emergency / Surgery",
   "hue": 136,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Patient First",
   "diagnosis": "Swallowed drug packets (body packing), one leaking",
   "patient": "Man, 26 years, 65 kg",
   "setting": "Border hospital",
   "vitals": {
    "Pulse": "88",
    "BP": "124/78",
    "RR": "16",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If one packet tears, he can be dead in minutes."
   },
   "objectives": [
    {
     "t": "Be his doctor, not the police's",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Watch, and rinse gently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise which poison is leaking",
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
   "intro": "<p>He <b>has no complaints</b>. He sweats, and <b>looks at the clock again and again</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, police outside the door: 'I am your doctor. What did you swallow, how many, when, how packed? I need it to save you.' Vomiting, stool, pain, own drug use, allergies, last meal",
       "a": "<b>After a long silence: 62 packets, two days ago, 'white powder', took loperamide so that nothing comes; no pain; one packet looked badly tied.</b>",
       "k": "key",
       "min": 1,
       "why": "Loperamide: the bowel stands still. White: cocaine or heroin? He does not know.",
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
       "t": "Pulse, pressure, temperature, pupils, skin, awareness, belly; rectum only with consent; bowel sounds",
       "a": "<b>All normal now; pupils 4 mm; belly soft, few sounds.</b>",
       "k": "key",
       "min": 1,
       "why": "These numbers are the comparison. Repeat every hour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the belly WITHOUT contrast, with his consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>About 60 oval packets in stomach and bowel, no block, no air outside.</b>",
       "k": "key",
       "why": "Contrast by mouth can hide packets.",
       "sec": "invest"
      },
      {
       "t": "ECG, glucose, potassium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Cocaine shows itself early in the heart.",
       "sec": "invest"
      },
      {
       "t": "Urine drug test",
       "tier": 3,
       "tat": 10,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It neither proves nor excludes: closed packets give nothing off.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The officer",
     "q": "The officer wants 'something quick', and to stand beside the bed. What do you say?",
     "sec": "glance",
     "teach": "Consent, confidentiality, no treatment on police order. Guard outside in sight, not in hearing. Law of the country respected; emergency: life first.",
     "options": [
      {
       "t": "'He is my patient. I will treat him with his consent, please wait outside the door'",
       "ok": true,
       "why": "Only so will he tell what can save him.",
       "ref": "Body packing chapter, glance; ethics STANDARD"
      },
      {
       "t": "Give him a strong purge at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A strong purge can tear packets."
      },
      {
       "t": "Operate on him to find proof",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without a medical reason and consent this is an injury."
      },
      {
       "t": "'Not my business', and send him away",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die in the cell."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No complaints",
     "q": "60 packets, no complaints. What is the treatment?",
     "sec": "manage",
     "teach": "Monitor, vein, whole-bowel rinse: PEG 1–2 L/h by mouth or tube until packets + clear stool (STANDARD). NO oil (dissolves latex), no enema, no endoscope through packets. Count.",
     "options": [
      {
       "t": "Monitor him in intensive care, and rinse the bowel gently with macrogol until all are out",
       "ok": true,
       "why": "Most of these patients need no operation.",
       "ref": "Body packing chapter, glance, manage and scenarios; amount STANDARD"
      },
      {
       "t": "Paraffin oil",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Oil attacks the wrapping of the packets."
      },
      {
       "t": "Pull them out one by one with the camera",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A torn packet would kill him."
      },
      {
       "t": "Loperamide on, so that nothing tears",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The longer they stay, the more dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suddenly",
     "q": "At midnight: pulse 162, 218/124, 40.1 °C, pupils wide, he screams. What is happening, and what do you do?",
     "sec": "scenarios",
     "teach": "Cocaine leaks: NO antidote. Diazepam 10 mg IV again and again, cool, bicarbonate if wide beats, surgeon AT ONCE: open the bowel, take out all. No beta-blocker.",
     "options": [
      {
       "t": "Cocaine is leaking: diazepam, cooling, and the surgeon at once",
       "ok": true,
       "why": "Only taking out the packets stops the supply.",
       "ref": "Body packing chapter, glance, manage and scenarios; doses STANDARD"
      },
      {
       "t": "Naloxone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It works against heroin. Here pupils are WIDE."
      },
      {
       "t": "Metoprolol",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can cramp the heart arteries."
      },
      {
       "t": "Rinse the bowel faster",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It would take hours, and he has minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "q": "A second man from the same bus: sleepy, 6 breaths, pupils like pins. What is different?",
     "sec": "glance",
     "teach": "Heroin leaks: there IS an antidote: naloxone 0.4 mg, repeat, then drip per hour two thirds of the waking dose, for days. Breathe for him. Surgery only if it does not hold or a block.",
     "options": [
      {
       "t": "Heroin: breathe for him, naloxone, and then as a drip over many hours",
       "ok": true,
       "why": "The packet goes on leaking, naloxone wears off after 30–60 minutes.",
       "ref": "Body packing chapter, glance, drugs and scenarios; dosing STANDARD"
      },
      {
       "t": "Operate at once, as with the first",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Here the antidote is usually enough."
      },
      {
       "t": "Naloxone once, then to the cell",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would stop breathing there."
      },
      {
       "t": "Diazepam",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would take his last breath."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "All out?",
     "multi": true,
     "q": "58 packets are out, he feels well. When may he go? Select all that are needed.",
     "sec": "pearls",
     "teach": "62 said, 58 counted: 4 missing! At least two clean stools without packet + CT without contrast clean. Belly pain/vomiting: block. Help: debt, threats, addiction; police report only facts by law.",
     "options": [
      {
       "t": "Several clean stools",
       "ok": true,
       "why": "After the last packet more can follow.",
       "ref": "Body packing chapter, glance and pearls"
      },
      {
       "t": "A CT that shows no packet any more",
       "ok": true,
       "why": "Counting by the patient is often wrong.",
       "ref": "Body packing chapter, glance and pearls"
      },
      {
       "t": "Ask whether he was forced, and offer help",
       "ok": true,
       "why": "Behind many such journeys are debts and threats.",
       "ref": "Body packing chapter, populations; STANDARD"
      },
      {
       "t": "After the first clean stool",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "By his own count four are still inside."
      },
      {
       "t": "When the police want to leave",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The body decides, not the shift plan."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swallowed packets: patient first, alone, with consent. CT without contrast.</b></li><li>No complaints: monitor and rinse gently. No oil, no camera.</li><li>Wide pupils, racing, hot: cocaine, surgeon. Pinpoint, slow breath: heroin, naloxone drip.</li><li>Go only after clean stools and a clean CT.</li></ul>"
  });
})();
