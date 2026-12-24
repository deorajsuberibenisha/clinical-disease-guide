/* Clinical Quest cases, set 512 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the question that opens it.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "tenth-try-to-stop-27m",
   "chapter": "opioid-use-disorder",
   "chapterTitle": "Opioid use disorder",
   "title": "'This time by willpower'",
   "teaser": "A 27-year-old man has tried to stop ten times, by willpower. Tomorrow he comes out of six months in custody. 'Clean!' his mother says proudly. The next two weeks are the most dangerous of his life.",
   "specialty": "Primary care / Addiction medicine",
   "hue": 178,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Dangerous Fortnight",
   "diagnosis": "Opioid use disorder",
   "patient": "Man, 27 years, 56 kg",
   "setting": "District hospital and drop-in centre",
   "vitals": {
    "Pulse": "82",
    "RR": "16",
    "BP": "116/72",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His body has forgotten the old dose. The old dose would now stop his breath."
   },
   "objectives": [
    {
     "t": "Treat an illness, not a weakness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Start safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep him alive in the first weeks",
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
   "intro": "<p>He <b>used heroin and pharmaceutical capsules for five years</b>. He <b>is afraid of going home</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE: what, how much, how (needle?), last time; earlier overdoses; alcohol, diazepam; earlier treatment; HIV, hepatitis; mood, thoughts of death; work, friends, who uses at home",
       "a": "<b>Needle for two years, shared at times; one overdose; used in custody ten days ago; no alcohol; low mood, no plan to die; two friends still use.</b>",
       "k": "key",
       "min": 1,
       "why": "An overdose before and a pause in between: both raise the danger of death.",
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
       "t": "Awareness, breathing, pupils, needle sites, heart murmur, liver, weight, signs of withdrawal",
       "a": "<b>Awake; pupils normal; old scars, no pus; no murmur; no withdrawal.</b>",
       "k": "key",
       "min": 1,
       "why": "No withdrawal: he has lost his tolerance.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HIV, hepatitis B and C, syphilis, with his consent",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hepatitis C positive; HIV and B negative.</b>",
       "k": "key",
       "why": "Hepatitis C can be cured with tablets. B: vaccinate.",
       "sec": "invest"
      },
      {
       "t": "Urine test, with his consent",
       "tier": 2,
       "tat": 5,
       "a": "<b>Opiates negative.</b>",
       "k": "key",
       "why": "It helps to plan, not to punish.",
       "sec": "invest"
      },
      {
       "t": "ECG, if methadone is planned",
       "tier": 1,
       "tat": 5,
       "a": "<b>QTc 418 ms.</b>",
       "k": "key",
       "why": "Methadone can lengthen it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Willpower",
     "q": "His uncle says: 'Lock him in for two weeks, then he is healed.' What do you answer?",
     "sec": "glance",
     "teach": "An illness of the brain with relapses. Detox ALONE: most relapse, and overdose risk rises. Methadone/buprenorphine halve deaths.",
     "options": [
      {
       "t": "Withdrawal alone does not heal. Treatment with methadone or buprenorphine keeps people alive",
       "ok": true,
       "why": "It takes away craving, so that work and family become possible.",
       "ref": "Opioid use disorder chapter, glance"
      },
      {
       "t": "Agreed: hardness helps",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would come out without tolerance, and with the same craving."
      },
      {
       "t": "'He only swaps one drug for another'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One is a steady medicine, the other a gamble with every dose."
      },
      {
       "t": "'He must first want it badly enough'",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "He has already tried ten times."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow",
     "q": "What is the greatest danger in the first two weeks after custody?",
     "sec": "presentation",
     "teach": "Lost tolerance: old dose = no breath. Same after hospital, rehabilitation, detox. Naloxone home, never use alone, small test, start treatment BEFORE release.",
     "options": [
      {
       "t": "He takes his old dose once, and stops breathing",
       "ok": true,
       "why": "After a pause the body no longer bears it.",
       "ref": "Opioid use disorder chapter, glance and scenarios"
      },
      {
       "t": "He gets fat",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That is no danger in two weeks."
      },
      {
       "t": "He becomes bored",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Boredom matters, but it does not stop his breath."
      },
      {
       "t": "None: he is clean now",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Just this makes the old dose deadly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first tablet",
     "q": "Another patient took heroin two hours ago and wants buprenorphine now. He has no withdrawal. What do you do?",
     "sec": "drugs",
     "teach": "Buprenorphine pushes heroin off: sudden withdrawal. Wait until he shivers, yawns, wide pupils: about 12 h (methadone longer). Then 2–4 mg under the tongue, more by effect.",
     "options": [
      {
       "t": "Wait until clear withdrawal, about 12 hours after heroin, and then start with 2–4 mg under the tongue",
       "ok": true,
       "why": "Too early it throws him into the worst withdrawal, and he never comes back.",
       "ref": "Opioid use disorder chapter, manage and drugs; hours and dose STANDARD"
      },
      {
       "t": "24 mg at once, so that it holds",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Far too much for a first dose, and far too early."
      },
      {
       "t": "Swallow it whole with water",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Swallowed it hardly works."
      },
      {
       "t": "Methadone 100 mg today",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A first dose of 100 mg can kill in the night."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Take home",
     "multi": true,
     "q": "What does he take home tomorrow, and what does his family learn? Select all.",
     "sec": "manage",
     "teach": "Naloxone + practice: shake, call for help, breaths, naloxone, on the side, STAY (it wears off in 30–90 min). Appointment within days. Clean needles, no sharing. No diazepam/alcohol with it.",
     "options": [
      {
       "t": "Naloxone, and his mother practises how to give it",
       "ok": true,
       "why": "She will probably be the one who finds him.",
       "ref": "Opioid use disorder chapter, glance and manage"
      },
      {
       "t": "An appointment for treatment in the next days, not weeks",
       "ok": true,
       "why": "The danger is in the first two weeks.",
       "ref": "Opioid use disorder chapter, manage; timing STANDARD"
      },
      {
       "t": "Never together with diazepam or alcohol, and never alone",
       "ok": true,
       "why": "Most deaths are mixtures, behind a closed door.",
       "ref": "Opioid use disorder chapter; STANDARD"
      },
      {
       "t": "A box of diazepam against restlessness",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With an opioid it stops the breath."
      },
      {
       "t": "A signed promise never to use again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "If he breaks it, he will hide, and die alone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relapse",
     "q": "After three months on buprenorphine he uses once. The team wants to throw him out 'as a lesson'. What do you say?",
     "sec": "pearls",
     "teach": "Relapse = more help: dose too low? mood? friends? No time limit for treatment: stopping early = high danger. Hepatitis C tablets now.",
     "options": [
      {
       "t": "Keep him, look whether the dose is enough and what happened, and treat hepatitis C",
       "ok": true,
       "why": "Outside the programme his risk of death jumps.",
       "ref": "Opioid use disorder chapter, glance, manage and pearls"
      },
      {
       "t": "Out: rules are rules",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It could be a death sentence."
      },
      {
       "t": "Halve his dose as a punishment",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Less protection leads to more use."
      },
      {
       "t": "Stop the treatment: three months are enough",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too short treatment is the usual road to relapse."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Opioid addiction is an illness. Methadone or buprenorphine save lives.</b></li><li>After a pause the old dose kills: custody, hospital, detox.</li><li>Buprenorphine only when withdrawal has clearly begun.</li><li>Naloxone for the family. Relapse means more help, not less.</li></ul>"
  });

  add({
   "id": "the-lump-that-came-with-a-cough-69f",
   "chapter": "rectus-sheath-haematoma",
   "chapterTitle": "Rectus sheath haematoma",
   "title": "The lump that came with a cough",
   "teaser": "After a week of coughing a 69-year-old woman suddenly has a lump in her belly and terrible pain. She takes warfarin. 'Operate at once!' If she tenses her belly the lump stays exactly where it is. That changes everything.",
   "specialty": "Surgery / Emergency",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "In the Wall, Not Behind",
   "diagnosis": "Bleeding into the belly wall muscle on warfarin",
   "patient": "Woman, 69 years, 54 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "108",
    "BP": "104/62",
    "SpO2": "95%",
    "Temp": "37.0 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Opening the belly would free the bleeding from its muscle tube, and bring disaster."
   },
   "objectives": [
    {
     "t": "Find out whether it lies in the wall",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop the bleeding without a knife",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the valve as well",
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
   "intro": "<p>It <b>tore during a coughing fit yesterday evening</b>. She has <b>a valve made of metal</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cough, blow, injection into the belly; blood thinner: which, last INR, last dose; new medicines, antibiotics; kidney; valve: which one; earlier clots; fainting; vomiting, stool",
       "a": "<b>Cough for a week; clarithromycin for four days; warfarin for a mitral metal valve; INR two weeks ago 3.0; dizzy on standing; stool normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The antibiotic has driven the INR up.",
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
       "t": "Belly relaxed, then let her lift her head: lump gone or still there? colour of skin, navel, sides; bowel sounds; heart sound",
       "a": "<b>Firm sore lump right below the navel; on lifting the head it REMAINS felt and hurts more; bruise beginning; click of the valve clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Remains with tensed muscle = it is in the wall (Fothergill). Behind the muscle it would vanish.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "INR, Hb, platelets, creatinine, blood group",
       "tier": 1,
       "tat": 15,
       "a": "<b>INR 7.2; Hb 8.6 (before: 12.4); platelets 210; creatinine 1.1.</b>",
       "k": "key",
       "why": "Almost four grams lost, in a lump that looks harmless.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast (or ultrasound)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Haematoma 11 × 7 cm in the right straight belly muscle, a small fresh leak; bowel healthy.</b>",
       "k": "key",
       "why": "It shows place, size, and whether it is still bleeding.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Blood loss can hurt the heart at 69.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lift your head",
     "q": "She lifts her head and tenses her belly. The lump can still be felt. What does this tell you?",
     "sec": "presentation",
     "teach": "Fothergill: still there = IN the wall. Vanishes = behind it (bowel, abscess). Old/thin, cough, thinner, belly injections. Below the navel worse: no firm sheet.",
     "options": [
      {
       "t": "It sits in the belly wall: probably blood in the straight muscle",
       "ok": true,
       "why": "A tensed muscle hides what lies behind it, not what is in it.",
       "ref": "Rectus sheath haematoma chapter, glance and presentation"
      },
      {
       "t": "Blocked hernia: cut at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Stool is normal, and a CT decides first."
      },
      {
       "t": "A tumour that grew overnight",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No tumour grows with one cough."
      },
      {
       "t": "Wind: a warm cloth",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Wind does not cost four grams of blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "INR 7.2",
     "q": "INR 7.2, Hb falling, metal valve. What do you do about the clotting?",
     "sec": "manage",
     "teach": "Major bleeding: stop warfarin; vitamin K slowly IV (with metal valve low dose 1–2.5 mg, cardiologist), PCC 25–50 U/kg = 1,350–2,700 U, or plasma 15 mL/kg = 800 mL. Red cells. NO injection into muscle.",
     "options": [
      {
       "t": "Stop warfarin, vitamin K by vein in a small dose, clotting factors or plasma, and call the heart doctor",
       "ok": true,
       "why": "She must stop bleeding, and the valve must not clot.",
       "ref": "Rectus sheath haematoma chapter, manage and drugs; valve dosing STANDARD"
      },
      {
       "t": "Go on as before because of the valve",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She is bleeding to death with a perfect valve."
      },
      {
       "t": "Vitamin K 10 mg into the thigh muscle",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would make the next bruise, and the valve would lack protection for days."
      },
      {
       "t": "Tranexamic acid, and warfarin as well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The two pull in opposite directions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The surgeon",
     "q": "'Open up and tie it off!' What do you recommend?",
     "sec": "glance",
     "teach": "Closed in the muscle it presses itself shut. Open it = pressure gone. Rest, belly support, cough medicine, Hb every 6 h. Goes on bleeding: vessel closed from inside (embolisation); surgery last.",
     "options": [
      {
       "t": "Do not open: rest, blood, pain relief, watch. If it goes on bleeding, close the vessel from inside",
       "ok": true,
       "why": "The muscle itself presses the leak shut.",
       "ref": "Rectus sheath haematoma chapter, glance, manage and pearls"
      },
      {
       "t": "Operate in the night",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would let the pressure go, and it would bleed on."
      },
      {
       "t": "Stick a needle in to empty it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would bring in germs, and the bleeding again."
      },
      {
       "t": "Home with a warm cloth",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Warmth widens the vessels, and Hb is 8.6."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back to the thinner",
     "q": "On day four all is calm, Hb stable at 9.4. When and how does she get her blood thinner again?",
     "sec": "manage",
     "teach": "Metal mitral valve: not long without. Heart doctor + surgeon together: about day 3–7 once stable: heparin by drip (can be stopped), then warfarin, INR goal 2.5–3.5.",
     "options": [
      {
       "t": "In the next days, agreed with the heart doctor: first heparin by drip under control, then warfarin",
       "ok": true,
       "why": "A drip can be stopped in minutes if it bleeds again.",
       "ref": "Rectus sheath haematoma chapter, manage; plan STANDARD"
      },
      {
       "t": "Never again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The metal valve would clot: stroke, or death."
      },
      {
       "t": "Today a double dose of warfarin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would bring back INR 7."
      },
      {
       "t": "Apixaban, that is more modern",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is forbidden with a metal valve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why it happened",
     "multi": true,
     "q": "How do you prevent the next one? Select all.",
     "sec": "pearls",
     "teach": "New drug with warfarin: INR after 3–5 days. Clarithromycin, metronidazole, cotrimoxazole, fluconazole raise it. Injections: change sides, away from the navel, not into the muscle.",
     "options": [
      {
       "t": "With every new antibiotic check the INR after three to five days",
       "ok": true,
       "why": "Four tablets were enough to drive it from 3 to 7.",
       "ref": "Rectus sheath haematoma chapter, pearls; days STANDARD"
      },
      {
       "t": "Treat the cough itself",
       "ok": true,
       "why": "A strong cough tears vessels in a thin wall.",
       "ref": "Rectus sheath haematoma chapter, glance"
      },
      {
       "t": "Give her a warfarin book, and tell her the signs of bleeding",
       "ok": true,
       "why": "She will be the first to notice.",
       "ref": "Rectus sheath haematoma chapter; STANDARD"
      },
      {
       "t": "Never give her an antibiotic again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She needs them at times, with checks."
      },
      {
       "t": "Ibuprofen instead of paracetamol for the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With warfarin it invites bleeding."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden lump and pain after coughing, on a blood thinner: lift the head.</b></li><li>Still felt: it is in the wall. CT, not the knife.</li><li>Correct clotting with the valve in mind.</li><li>New antibiotic + warfarin: INR in three to five days.</li></ul>"
  });

  add({
   "id": "a-diver-flies-home-31f",
   "chapter": "decompression-illness",
   "chapterTitle": "Decompression illness (diving and altitude)",
   "title": "The holiday that would not end",
   "teaser": "A 31-year-old woman was still diving in the sea yesterday at noon. In the evening she flew home. Now her shoulder hurts, and her legs feel heavy. 'Slept badly on the plane.' There are bubbles in her spinal cord.",
   "specialty": "Emergency / Diving medicine",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Bubbles Going Up",
   "diagnosis": "Decompression illness after diving and flying",
   "patient": "Woman, 31 years, 59 kg",
   "setting": "Airport town hospital, 2,200 m",
   "vitals": {
    "SpO2": "94%",
    "Pulse": "92",
    "BP": "118/72",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every hour the bubbles sit in the cord more nerve cells die."
   },
   "objectives": [
    {
     "t": "Ask about diving",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right gas, in the right position",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get her to a chamber without climbing higher",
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
   "intro": "<p>On her last day <b>three dives, the last to 32 metres</b>. In the plane <b>shoulder pain began, then tingling in both legs</b>. Since this morning <b>she cannot pass urine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dives: how many, how deep, how long, how fast up, stops, last one; flight; when the first sign; breathless, chest pain, awareness; legs, bladder; skin; earlier heart hole, lung illness; alcohol; dive partner: any trouble",
       "a": "<b>Three dives, last one ended 13:00, ascent hurried; plane at 20:00; pain at 21:00; legs since midnight; partner well.</b>",
       "k": "key",
       "min": 1,
       "why": "Seven hours between dive and flight. Advised after several dives: at least 18 to 24.",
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
       "t": "Awareness, eyes, speech, balance; strength and feeling in both legs, level on the trunk; bladder; lungs, crackling under the skin; skin; joints",
       "a": "<b>Clear; both legs weak, feeling lowered from the navel down; bladder full; lungs free; marbled skin on the belly; shoulder moves freely.</b>",
       "k": "key",
       "min": 1,
       "why": "A line at the navel and a full bladder: the spinal cord.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "None that delays oxygen",
       "tier": 1,
       "tat": 1,
       "a": "<b>The diagnosis comes from the story.</b>",
       "k": "key",
       "why": "A normal picture does not exclude it.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 10,
       "a": "<b>No collapsed lung.</b>",
       "k": "key",
       "why": "A collapsed lung would grow in the chamber and in the plane.",
       "sec": "invest"
      },
      {
       "t": "Glucose, blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Glucose 98; blood slightly thick.</b>",
       "k": "key",
       "why": "She has lost fluid into the tissue.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Shoulder pain, heavy legs and a full bladder after a holiday. Which question changes everything?",
     "sec": "glance",
     "teach": "Any sign within 24–48 h after diving = decompression illness until the opposite is proved. Ascent too fast/flight = nitrogen forms bubbles.",
     "options": [
      {
       "t": "'Did you dive, how deep, and when did you fly?'",
       "ok": true,
       "why": "Under less pressure the dissolved gas comes out as bubbles, like in an opened bottle.",
       "ref": "Decompression illness chapter, glance and presentation"
      },
      {
       "t": "'What pillow did you sleep on?'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No pillow paralyses the bladder."
      },
      {
       "t": "'Did you eat seafood?'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It matters for other illnesses, not for a line at the navel."
      },
      {
       "t": "None: an X-ray of the shoulder is enough",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would be normal, and she would lose hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At once",
     "q": "What do you do in the first five minutes?",
     "sec": "manage",
     "teach": "100% oxygen: tight mask with bag, 15 L, also if SpO₂ is normal. FLAT on the back. NOT sitting up. Ringer's/saline 1 L then by urine. Bladder catheter. No nitrous oxide.",
     "options": [
      {
       "t": "100% oxygen by a tight mask with a bag, lay her flat, and give fluid",
       "ok": true,
       "why": "Pure oxygen pulls the nitrogen out of the bubbles.",
       "ref": "Decompression illness chapter, glance and manage; flow STANDARD"
      },
      {
       "t": "No oxygen: 94% is enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Here oxygen is not for the number but against the bubbles."
      },
      {
       "t": "Sit her up, and let her walk about",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Walking shakes more bubbles loose, and sitting harms the brain."
      },
      {
       "t": "Laughing gas for the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It moves into the bubbles, and makes them bigger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Better?",
     "q": "After an hour on oxygen her legs are stronger. 'Then I can go home!' What do you say?",
     "sec": "pearls",
     "teach": "Better on oxygen does NOT mean healed: often returns. Pressure chamber is still needed, best within hours. Call a diving hotline/hyperbaric centre (DAN).",
     "options": [
      {
       "t": "No: the bubbles are smaller, but not gone. She still needs the pressure chamber today",
       "ok": true,
       "why": "Without it the signs often return, and then they stay.",
       "ref": "Decompression illness chapter, glance, manage and pearls"
      },
      {
       "t": "Yes, with ibuprofen",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "In the night her legs could fail for good."
      },
      {
       "t": "Yes, if she can walk 20 steps",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The cord can be damaged even if she walks."
      },
      {
       "t": "Wait for an MRI next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Every hour of waiting costs spinal cord."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The road",
     "q": "The nearest chamber is abroad. She must fly or cross a pass of 3,100 m. What do you look out for?",
     "sec": "manage",
     "teach": "Every metre higher makes the bubbles grow. Aircraft with cabin pressure near ground level, or fly under 300 m. Road: avoid passes. 100% oxygen the whole way, flat, water in tube cuffs instead of air.",
     "options": [
      {
       "t": "A plane with the cabin kept at ground pressure, and pure oxygen all the way",
       "ok": true,
       "why": "The normal cabin is like 2,000 metres: it would feed the bubbles.",
       "ref": "Decompression illness chapter, glance and manage; cabin level STANDARD"
      },
      {
       "t": "The next holiday flight, seat by the window",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It began on just such a flight."
      },
      {
       "t": "By car over the pass, quickly",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At 3,100 metres the bubbles grow."
      },
      {
       "t": "No transport: too complicated",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Without the chamber she may stay paralysed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Later",
     "multi": true,
     "q": "She recovers. What do you tell her and other travellers? Select all.",
     "sec": "pearls",
     "teach": "No flying: 12 h after one dive, 18 h after several, 24 h or more after stops. Bhutan: arrival by plane AND passes. Diving again: only after a diving doctor, look for a hole in the heart.",
     "options": [
      {
       "t": "After diving wait 18 to 24 hours before a flight or a high pass",
       "ok": true,
       "why": "Her last dive was seven hours before.",
       "ref": "Decompression illness chapter, glance; hours STANDARD"
      },
      {
       "t": "Rise slowly, make the safety stops, and drink enough",
       "ok": true,
       "why": "Gas needs time to leave through the lungs.",
       "ref": "Decompression illness chapter; STANDARD"
      },
      {
       "t": "Diving again only after a diving doctor has examined her",
       "ok": true,
       "why": "A hole in the heart lets bubbles through to the brain.",
       "ref": "Decompression illness chapter; STANDARD"
      },
      {
       "t": "Drink alcohol before diving, to relax",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It dries out, and clouds the mind."
      },
      {
       "t": "If something hurts after diving, dive again quickly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is an old and dangerous trick."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Any sign in the two days after diving: bubbles, until the opposite is proved.</b></li><li>Pure oxygen, flat, fluid.</li><li>Better is not healed: she needs the chamber.</li><li>No heights: neither plane nor pass.</li></ul>"
  });

  add({
   "id": "nobody-asked-what-is-in-the-bag-17m",
   "chapter": "vaping-related-harm",
   "chapterTitle": "E-cigarette and vaping-related harm (EVALI, nicotine poisoning)",
   "title": "What is in the school bag?",
   "teaser": "A 17-year-old has been coughing and vomiting for nine days. Both lungs are white. Three antibiotics do nothing. All tests for germs are negative. His mother sits beside him, and so nobody asks the question.",
   "specialty": "Respiratory / Adolescent health",
   "hue": 308,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask Without the Mother",
   "diagnosis": "Lung injury from vaping (EVALI)",
   "patient": "Boy, 17 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "SpO2": "86%",
    "RR": "32",
    "Temp": "38.7 °C",
    "Pulse": "118"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Within days he can need a breathing machine. If he goes on, it will come back."
   },
   "objectives": [
    {
     "t": "Create the right moment",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude infection, and cover it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat lung and dependence",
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
   "intro": "<p>First <b>nausea, vomiting and belly pain</b>, then <b>cough and shortness of breath</b>. He <b>looks at the floor when you speak of school</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, with a promise of confidentiality: 'Many your age vape. You too? What is in it, from where, how often, last time?' Cannabis oil; smoke, drugs, birds, hay; contact with ill people; TB; mood",
       "a": "<b>Vapes for eight months, oil cartridges with THC bought from an older pupil for six weeks, daily, last time ten days ago; no birds; mother does not know.</b>",
       "k": "key",
       "min": 1,
       "why": "THC oil from an unknown source: the most dangerous kind.",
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
       "t": "Breathing, lungs, lips, belly, fingers, skin, heart, awareness",
       "a": "<b>Uses his neck muscles; fine crackles on both sides, or almost nothing; belly soft; no clubbing.</b>",
       "k": "key",
       "min": 1,
       "why": "So little to hear and so little oxygen do not match a simple pneumonia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the chest (X-ray first)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Frosted glass on both sides, the edge under the ribs left free.</b>",
       "k": "key",
       "why": "It fits, but influenza and other viruses can look the same.",
       "sec": "invest"
      },
      {
       "t": "Influenza, COVID-19, other viruses; blood and sputum culture; TB; HIV with consent",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "It is a diagnosis only when infection is excluded.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, liver",
       "tier": 1,
       "tat": 10,
       "a": "<b>White cells 16,000, eosinophils normal; CRP 210.</b>",
       "k": "key",
       "why": "A high CRP does not prove a germ here.",
       "sec": "invest"
      },
      {
       "t": "Urine test, with his consent",
       "tier": 2,
       "tat": 5,
       "a": "<b>THC positive.</b>",
       "k": "key",
       "why": "It supports what he told you himself.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The moment",
     "q": "How do you find out what he will not say in front of his mother?",
     "sec": "pearls",
     "teach": "'I speak with everyone of this age alone for ten minutes.' Promise: what you say stays here, except when life is in danger. Then vape, THC, source.",
     "options": [
      {
       "t": "Ask the mother out for ten minutes, promise confidentiality, and ask about vaping like about a cold",
       "ok": true,
       "why": "Said in passing, without blame, it opens the door.",
       "ref": "Vaping chapter, glance, populations and pearls"
      },
      {
       "t": "Ask in front of the mother whether he takes drugs",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He says no, and the lung goes on failing."
      },
      {
       "t": "Search his bag secretly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would never trust a doctor again."
      },
      {
       "t": "Do not ask: it would be unpleasant",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Three antibiotics have been given because of this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "White lungs on both sides, belly complaints before, vaped until ten days ago, no germ found. What do you think?",
     "sec": "glance",
     "teach": "Vaping within the last 90 days + shadows both sides + no infection/other cause = EVALI. Many first come with vomiting.",
     "options": [
      {
       "t": "Lung injury from vaping, once infection is excluded",
       "ok": true,
       "why": "The oil inflames the air sacs, and no germ is needed.",
       "ref": "Vaping chapter, glance, presentation and ddx; time window STANDARD"
      },
      {
       "t": "Typhoid because of the belly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It does not turn both lungs white in nine days."
      },
      {
       "t": "Asthma: spray, and home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Asthma does not give frosted glass and 86%."
      },
      {
       "t": "Exam nerves",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Nerves do not lower the oxygen to 86%."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "SpO₂ 86%, RR 32. What do you do today?",
     "sec": "manage",
     "teach": "Admit, oxygen/high flow, near ICU. Ceftriaxone 2 g + azithromycin 500 mg UNTIL infection excluded (+ oseltamivir in flu season). Methylprednisolone 40 mg every 8–12 h or prednisolone 40–60 mg, then down over 1–2 weeks. Proof: only observations.",
     "options": [
      {
       "t": "Oxygen, antibiotics until infection is excluded, and steroid under watch in hospital",
       "ok": true,
       "why": "Most breathe better within two or three days of steroid.",
       "ref": "Vaping chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Steroid tablets to take home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With 86% he belongs in hospital."
      },
      {
       "t": "A fourth antibiotic alone",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It treats a germ that is not there."
      },
      {
       "t": "No antibiotics at all from the first hour",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Until the tests are back pneumonia is possible, and deadly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mother",
     "q": "He begs: 'Please do not tell my mother.' She asks: 'What does my son have?' What do you do?",
     "sec": "populations",
     "teach": "Without his consent do not tell what he told in confidence; offer to tell it TOGETHER; mostly he agrees. Exception: acute danger. Say to her truthfully what is being treated.",
     "options": [
      {
       "t": "Offer him to tell her together, and tell her nothing without his yes as long as he is not in danger from it",
       "ok": true,
       "why": "Most agree once somebody stands beside them.",
       "ref": "Vaping chapter, populations; confidentiality STANDARD"
      },
      {
       "t": "Tell her everything in the corridor",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would lie at the next illness."
      },
      {
       "t": "Tell her a lie: 'only flu'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She would learn it, and trust nobody."
      },
      {
       "t": "Call the police",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He is a patient, and others would no longer come."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Discharge",
     "multi": true,
     "q": "On day seven he has 96%. What decides whether it stays that way? Select all.",
     "sec": "manage",
     "teach": "Check within 48 h to 2 weeks; SpO₂ + X-ray, lung function later. Not one more puff. Nicotine dependence: advice, replacement by a doctor. Mood. School: education, not expulsion. Small children: swallowed liquid is deadly.",
     "options": [
      {
       "t": "Not a single puff more, with help against dependence",
       "ok": true,
       "why": "Those who go on may come back on a ventilator.",
       "ref": "Vaping chapter, glance, manage and populations"
      },
      {
       "t": "A check of the oxygen in the first days, and an X-ray after a few weeks",
       "ok": true,
       "why": "Some relapse when the steroid is lowered.",
       "ref": "Vaping chapter, manage; timing STANDARD"
      },
      {
       "t": "Ask about mood, pressure and the source",
       "ok": true,
       "why": "Behind the oil there is often a reason.",
       "ref": "Vaping chapter, populations; STANDARD"
      },
      {
       "t": "Switch to 'pure' nicotine without oil",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It keeps up the dependence, and is not harmless for a young person."
      },
      {
       "t": "Expulsion from school as a warning",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The others would only hide it better."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young, white lungs, no germ, belly complaints before: ask about vaping, alone.</b></li><li>Cover infection until it is excluded.</li><li>Oxygen and steroid, in hospital.</li><li>It heals only if he stops. Help him to do it.</li></ul>"
  });

  add({
   "id": "tb-for-the-third-time-52m",
   "chapter": "chronic-pulmonary-aspergillosis",
   "chapterTitle": "Chronic pulmonary aspergillosis (CPA)",
   "title": "'TB for the third time'",
   "teaser": "A 52-year-old farmer had TB nine years ago and was cured. Now he coughs blood and grows thin. 'It's back,' they say, and begin the drugs for the third time. All tests for TB are negative.",
   "specialty": "Respiratory / Infectious disease",
   "hue": 86,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Negative Means Think",
   "diagnosis": "Chronic fungal infection in an old TB cavity",
   "patient": "Man, 52 years, 45 kg",
   "setting": "Regional hospital, then national referral hospital",
   "vitals": {
    "SpO2": "92%",
    "Temp": "37.6 °C",
    "RR": "22",
    "Pulse": "96"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The fungus slowly eats his lung. The wrong drugs harm his liver, and help nobody."
   },
   "objectives": [
    {
     "t": "Do not treat a scar",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the fungus, exclude TB",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat for long enough, without mistakes in the mixture",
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
   "intro": "<p>For seven months <b>cough, streaks of blood, and tiredness</b>. He has <b>lost eight kilos</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "First TB: proved, finished; second time: proved?; cough, blood: amount; weight, fever; contact; sugar, HIV, steroid; smoking, COPD; medicines, stomach tablets; hay and barn",
       "a": "<b>First TB proved and cured; second treatment two years ago WITHOUT proof and without effect; blood: a spoonful at times; no contact; smokes; omeprazole daily.</b>",
       "k": "key",
       "min": 1,
       "why": "The second treatment was already for a scar.",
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
       "t": "Weight, fingers, lungs above, nodes, voice, liver, eyes",
       "a": "<b>Very thin; upper right duller, coarse crackles; no nodes; clubbing slight.</b>",
       "k": "key",
       "min": 1,
       "why": "It fits TB as well: the body cannot tell them apart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sputum: Xpert twice, culture for TB",
       "tier": 1,
       "tat": 15,
       "a": "<b>Negative; culture negative after eight weeks.</b>",
       "k": "key",
       "why": "Xpert can also find DEAD TB for years. Negative after TB is a strong sign.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest",
       "tier": 1,
       "tat": 30,
       "a": "<b>Two thick-walled cavities above right, pleura thick, a ball in one of them.</b>",
       "k": "key",
       "why": "It has grown compared with the picture from two years ago.",
       "sec": "invest"
      },
      {
       "t": "Aspergillus IgG (sent away), fungal culture",
       "tier": 1,
       "tat": 15,
       "a": "<b>Clearly positive; Aspergillus fumigatus.</b>",
       "k": "key",
       "why": "Together with CT and time over three months it proves it.",
       "sec": "invest"
      },
      {
       "t": "HIV, glucose, liver values, ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Negative; normal; QTc 430 ms.</b>",
       "k": "key",
       "why": "Azole drugs harm the liver, and lengthen QT.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It is back?",
     "q": "Cough, blood, weight loss after an old TB. Xpert negative twice. What do you do?",
     "sec": "pearls",
     "teach": "'Relapse' without proof: CT, Aspergillus IgG, culture, also lung cancer, other mycobacteria. Not very ill: wait for the culture.",
     "options": [
      {
       "t": "Do not start TB drugs blindly. Look with CT and Aspergillus antibodies",
       "ok": true,
       "why": "Old cavities are the favourite home of this fungus.",
       "ref": "Chronic pulmonary aspergillosis chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "TB treatment for the third time",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It did not work the second time, either."
      },
      {
       "t": "Cough syrup",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Eight kilos lost are no simple cough."
      },
      {
       "t": "Prednisolone for his strength",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would let fungus and TB grow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which form",
     "q": "Two cavities with thick walls that grow, a ball inside, seven months of weight loss. Is it a harmless old ball?",
     "sec": "glance",
     "teach": "Simple ball: one cavity, stable, few complaints: watch or cut out. Here: several, growing, weight falls = chronic cavitary form: long tablets.",
     "options": [
      {
       "t": "No: it is the slowly spreading form, and needs months of treatment",
       "ok": true,
       "why": "Weight and pictures show that it is active.",
       "ref": "Chronic pulmonary aspergillosis chapter, glance and manage"
      },
      {
       "t": "Yes, look again in five years",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then his lung would be eaten away."
      },
      {
       "t": "It is an allergy to the fungus",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That is asthma with mucus plugs, another illness."
      },
      {
       "t": "Lung cancer for certain, no sample needed",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It must be excluded, not assumed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "45 kg, itraconazole is available as capsules. How does he take it?",
     "sec": "drugs",
     "teach": "200 mg twice a day at least 6 months, WITH food or something acid. NOT with omeprazole. Level after 1–2 weeks. NOT with rifampicin. Heart failure: not. Simvastatin: stop.",
     "options": [
      {
       "t": "200 mg twice a day with food, stop omeprazole, and check the level and the liver",
       "ok": true,
       "why": "The capsule needs acid. With omeprazole it goes straight through.",
       "ref": "Chronic pulmonary aspergillosis chapter, manage, drugs and pearls; food and level timing STANDARD"
      },
      {
       "t": "Take it together with omeprazole, on an empty stomach",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would hardly get into the blood."
      },
      {
       "t": "Take it for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would come back at once."
      },
      {
       "t": "Together with rifampicin, to cover both",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Rifampicin burns itraconazole away: it is useless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the night",
     "q": "At night he coughs up two cups of blood. SpO₂ 82%. What do you do first?",
     "sec": "manage",
     "teach": "Bleeding side DOWN (right), oxygen, large vein, tranexamic acid 1 g IV, blood, cough damped, tube for the good lung if needed. Then close the artery from inside (embolisation)/surgery.",
     "options": [
      {
       "t": "Lay him on the right, the bleeding side, give oxygen and tranexamic acid, and call for airway help",
       "ok": true,
       "why": "So the blood does not drown the good lung.",
       "ref": "Chronic pulmonary aspergillosis chapter, manage and scenarios; position and dose STANDARD"
      },
      {
       "t": "Lay him on the left side",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The blood would run into the good lung."
      },
      {
       "t": "Lay him flat, and wait for the CT",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He would suffocate on his blood."
      },
      {
       "t": "A higher itraconazole dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It works in months, not in minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months",
     "multi": true,
     "q": "What do you follow over the coming months? Select all.",
     "sec": "scenarios",
     "teach": "Weight, cough, CT after 3–6 months, IgG slowly falls. Itraconazole 6 months at least, often longer; relapse: again. Swollen legs/breathless: heart. Smoke, wood smoke, mouldy hay.",
     "options": [
      {
       "t": "Weight, cough and blood at each visit, and a CT after some months",
       "ok": true,
       "why": "He himself is the best measure.",
       "ref": "Chronic pulmonary aspergillosis chapter, invest and manage; timing STANDARD"
      },
      {
       "t": "Liver values, and ask about swollen legs and breathlessness",
       "ok": true,
       "why": "The drug can harm the liver, and weaken the heart.",
       "ref": "Chronic pulmonary aspergillosis chapter, manage; heart effect STANDARD"
      },
      {
       "t": "Stop smoking, and stay away from mouldy hay",
       "ok": true,
       "why": "Mouldy hay is full of the spores of this fungus.",
       "ref": "Chronic pulmonary aspergillosis chapter, manage; hay STANDARD"
      },
      {
       "t": "Stop as soon as he has gained two kilos",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Stopped early it comes back."
      },
      {
       "t": "Write 'TB relapse' into the file, to be safe",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next doctor would begin the drugs a fourth time."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'TB again', but all tests negative: think of a fungus in the old cavity.</b></li><li>CT and Aspergillus antibodies before TB drugs.</li><li>Itraconazole for at least six months, with food, without omeprazole or rifampicin.</li><li>Coughing much blood: bleeding side down.</li></ul>"
  });
})();
