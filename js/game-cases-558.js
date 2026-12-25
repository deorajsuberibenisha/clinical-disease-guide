/* Clinical Quest cases, set 558 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "ninety-seconds-in-the-canteen-38m",
   "chapter": "first-seizure-adult",
   "chapterTitle": "First seizure in adults",
   "title": "Ninety seconds in the canteen",
   "teaser": "He drives a truck over Dochula every day. This morning he fell off his chair in the canteen. He jerked, turned blue, and then slept. Now he's sitting there with a sore tongue and asks for his car keys.",
   "specialty": "Brain and nerves",
   "hue": 282,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Keys on the Table",
   "diagnosis": "First unprovoked epileptic seizure, later with epileptic activity on the EEG",
   "patient": "Man, 38 years, 64 kg",
   "setting": "Emergency room, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "92",
    "BP": "132/80",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Half of first fits have a cause you can find within ten minutes. The rest is a decision with the patient: tablet or not, and how he earns his living until then."
   },
   "objectives": [
    {
     "t": "Tell a seizure from a faint",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for a cause in ten minutes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Decide on tablet, tests and driving",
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
   "intro": "<p><b>Fell without warning two hours ago, stiff, then jerking for about 90 seconds.</b> <b>Confused for 20 minutes afterwards.</b> Never before. His colleague filmed part of it. He feels fine and wants to go to work.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From the WITNESS, watch the film: before (pale? turned head? strange smell?), eyes open, colour, how long, both sides, after: how long confused; tongue, urine; earlier: twitches in the morning, staring, nights; ara: how much, last drink; drugs (tramadol), sleep; fever, headache, injury; pork, worms; family; sudden death in the family; job",
       "a": "<b>Eyes open, blue, 90 seconds; confused for 20 minutes; no ara for years; no tramadol; slept well; no fever; childhood meningitis at the age of 4; no sudden deaths.</b>",
       "k": "key",
       "min": 1,
       "why": "Two clues: 20 minutes of confusion, and an old meningitis.",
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
       "t": "Awake, oriented; tongue (SIDE); injuries: shoulder (dislocated backwards?), spine, head; temperature, neck; weakness, field of vision, reflexes; heart murmur, pressure lying and standing; skin: small lumps, birthmarks; signs of ara",
       "a": "<b>Fresh bite on the right side of the tongue; oriented; no weakness; neck soft; shoulders move freely; no murmur; pressure doesn't fall on standing.</b>",
       "k": "key",
       "min": 1,
       "why": "A bite at the SIDE of the tongue is almost proof of a seizure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood sugar at the finger",
       "tier": 1,
       "tat": 2,
       "a": "<b>98 mg/dL.</b>",
       "k": "key",
       "why": "The first test in every fit, every time.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 92, QTc 412 ms, no block, normal V1 to V3.</b>",
       "k": "key",
       "why": "A heart rhythm that stops blood flow can look just like this. Every first fit gets an ECG.",
       "sec": "invest"
      },
      {
       "t": "Sodium, calcium, magnesium, creatinine, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>138; 9.4; 2.0; 0.9; normal.</b>",
       "k": "key",
       "why": "Sodium under 120 or low calcium would explain it.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 2,
       "tat": 40,
       "a": "<b>No bleeding, no tumour, no calcified spots.</b>",
       "k": "key",
       "why": "Must be done: he's an adult, and pork tapeworm is common here.",
       "sec": "invest"
      },
      {
       "t": "Lumbar puncture",
       "tier": 2,
       "tat": 60,
       "a": "<b>Not needed: no fever, neck soft, mind clear.</b>",
       "k": "key",
       "why": "If fever or confusion remains: at once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What was it?",
     "q": "Eyes open, blue, 90 seconds, side of the tongue bitten, 20 minutes confused. Seizure or faint?",
     "sec": "presentation",
     "teach": "SEIZURE: BLUE, eyes open, 1–2 min, SIDE of tongue, confused > 10 min, muscles sore. FAINT: PALE, trigger, limp, jerks for only seconds, clear at once. HEART: without warning, during effort or lying, sudden deaths in the family: ECG! FUNCTIONAL: eyes SHUT tight, long, changing, head from side to side.",
     "options": [
      {
       "t": "A seizure: long confusion and the bite at the side speak clearly",
       "ok": true,
       "why": "The film and the witness are worth more than any scan.",
       "ref": "First seizure chapter, subtitle, presentation, ddx"
      },
      {
       "t": "A faint: he may go",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "After a faint you're clear within a minute."
      },
      {
       "t": "Acting: he doesn't want to work",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He wants his keys back, to work."
      },
      {
       "t": "A stroke: give a clot-dissolving drug",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "No weakness and no lasting deficit. It would be dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ten minutes",
     "multi": true,
     "q": "Which causes must be excluded today, because they'd change the treatment at once? Select all that apply.",
     "sec": "invest",
     "teach": "PROVOKED: SUGAR, SODIUM, CALCIUM; ARA withdrawal (6–48 h after the last drink); TRAMADOL; INFECTION; BLEEDING, stroke; PREGNANCY (eclampsia: magnesium). Treat the CAUSE, usually no long-term tablet. CT TODAY: over 40, deficit, still confused, injury, thinner, fever, HIV, cancer.",
     "options": [
      {
       "t": "Low sugar, low sodium, low calcium",
       "ok": true,
       "why": "Two minutes and one tube of blood.",
       "ref": "First seizure chapter, glance, subtitle, invest, qbank"
      },
      {
       "t": "Ara withdrawal and drugs such as tramadol",
       "ok": true,
       "why": "Both are common here, and both are forgotten.",
       "ref": "First seizure chapter, subtitle, bt note, scenarios"
      },
      {
       "t": "An abnormal heart rhythm, by ECG",
       "ok": true,
       "why": "A missed one is a sudden death next time.",
       "ref": "First seizure chapter, pearls (missing cardiac syncope)"
      },
      {
       "t": "An angry spirit, before any test",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The family may hold its ritual, but the tests come first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet today?",
     "q": "All tests normal, first fit of his life, he's fine. Does he start a tablet for epilepsy today?",
     "sec": "manage",
     "teach": "FIRST fit without a cause: returns in 21–45% within 2 YEARS. A tablet lowers EARLY repeats, not the long-term outlook. USUALLY WAIT, unless: spikes on EEG, scar/tumour on the scan, deficit, or he wants it. EEG ideally within 72 HOURS (normal doesn't exclude it), MRI, first-seizure clinic within 2 WEEKS.",
     "options": [
      {
       "t": "Not yet: EEG within 72 hours, MRI, specialist within two weeks, and decide with him then",
       "ok": true,
       "why": "More than half never have a second one.",
       "ref": "First seizure chapter, glance, subtitle, overview"
      },
      {
       "t": "Valproate for life from today",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "One fit isn't yet a lifelong illness."
      },
      {
       "t": "Nothing, no appointment",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The EEG is most telling in the first three days."
      },
      {
       "t": "Diazepam 5 mg every evening",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes him tired and dependent, and protects badly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The EEG",
     "q": "Two days later: clear spikes over the left temple, and on MRI an old scar there. What now?",
     "sec": "conflicts",
     "teach": "SPIKES + SCAR: risk now > 60%: that already counts as EPILEPSY. START: LEVETIRACETAM 250 mg twice daily, after 2 weeks 500 mg twice daily (mood!), or LAMOTRIGINE very slowly (RASH), or CARBAMAZEPINE. WOMEN who can get pregnant: NO valproate. Never miss doses, never stop abruptly. Doses STANDARD.",
     "options": [
      {
       "t": "Recommend levetiracetam 250 mg twice daily, 500 mg after two weeks, and ask about his mood",
       "ok": true,
       "why": "Two high-risk signs: now the tablet is worth it.",
       "ref": "First seizure chapter, subtitle (high-risk features), drugs, qbank; dose STANDARD"
      },
      {
       "t": "Still wait for the second fit",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It might come on the road over Dochula."
      },
      {
       "t": "Levetiracetam 5,000 mg twice daily",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times too much: he'd sleep all day."
      },
      {
       "t": "Lamotrigine 200 mg from the first day",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Such a fast start brings a dangerous skin rash."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The keys",
     "q": "He says, 'I have three children. I drive tomorrow.' What do you tell him, and what do you write down?",
     "sec": "followup",
     "teach": "NO DRIVING: car commonly 6–12 MONTHS without a fit; TRUCK and bus much longer, often for good. WRITE IT DOWN. NOT ALONE: river, bath, ladder, open fire. SLEEP, no ara. FAMILY: on the side, nothing in the mouth, time it: > 5 MIN = emergency: midazolam 10 mg into the cheek or diazepam 10 mg into the vein (STANDARD).",
     "options": [
      {
       "t": "'No driving now. I'll write a letter to your employer about other work, and show your wife what to do in a fit.' Then I note it in the file",
       "ok": true,
       "why": "A ban without help is broken. With a letter he can keep his job.",
       "ref": "First seizure chapter, subtitle (safety advice), pearls (document advice); employment help STANDARD"
      },
      {
       "t": "'Drive carefully and not at night'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A fit doesn't ask about the time of day."
      },
      {
       "t": "Say nothing about it: he didn't ask",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He did, in the first minute."
      },
      {
       "t": "'Put a spoon between your teeth if it comes'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It breaks teeth and blocks breathing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A film, a drop of blood, an ECG.</b></li><li>Blue, long confusion, bite at the side: seizure. Pale and quickly clear: faint.</li><li>Always sugar, sodium, calcium and ECG. Ask about ara and tramadol.</li><li>After one fit without a cause usually no tablet yet. With spikes or a scar, yes.</li><li>Driving, water, heights, fire: say it, write it down, and help with work.</li></ul>"
  });

  add({
   "id": "the-sac-at-the-old-seam-33f",
   "chapter": "non-tubal-ectopic-pregnancy",
   "chapterTitle": "Non-tubal ectopic pregnancy (caesarean scar, interstitial, cervical, ovarian, abdominal)",
   "title": "Low, too low",
   "teaser": "Seven weeks pregnant, a little bleeding. The scan report says 'sac low in the womb, miscarriage under way, book for scraping'. She's had two caesareans. You ask for the pictures and look at where exactly the sac is sitting.",
   "specialty": "Early pregnancy",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Where It Sits",
   "diagnosis": "Caesarean scar pregnancy at 7 weeks",
   "patient": "Woman, 33 years, 55 kg",
   "setting": "Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "84",
    "BP": "112/70",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The pregnancy has settled in the scar of the last operation. Scraping it blindly can open an artery that nobody can close. Two more minutes with the scan change the whole plan."
   },
   "objectives": [
    {
     "t": "Find the sac in relation to scar and cervix",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Say why waiting and blind scraping are wrong",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare the safe way, and the next pregnancy",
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
   "intro": "<p><b>Positive test, 7 weeks, light bleeding for three days, hardly any pain.</b> <b>Two caesareans, the last one 14 months ago.</b> Blood group O negative. She's already on this afternoon's list for scraping.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last period, sure of dates?; bleeding: how much, tissue; pain, shoulder pain, dizzy; number and dates of caesareans, earlier scrapings, IVF; pregnancy wanted?; more children wanted?; blood group, anti-D before; liver, kidneys, breastfeeding (methotrexate); how far from the hospital",
       "a": "<b>Two caesareans, no IVF; two pads a day; no tissue passed; wanted, but her life comes first, and perhaps one more child later; no longer breastfeeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Her wishes decide between the safe ways, not whether to act.",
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
       "t": "Pulse, pressure, colour; belly: scar, tender, tense; speculum: cervix open or shut, how much blood, tissue; bimanual only GENTLY and once; look for shoulder pain",
       "a": "<b>Stable; belly soft; cervix shut; some dark blood, no tissue.</b>",
       "k": "key",
       "min": 1,
       "why": "A miscarriage 'under way' with a shut cervix and live embryo doesn't add up.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Scan through the vagina, with colour, bladder half full",
       "tier": 2,
       "tat": 30,
       "a": "<b>Womb cavity and cervix EMPTY; sac with a heartbeat in the front wall at the scar; only 2 mm of muscle to the bladder; strong blood flow around it.</b>",
       "k": "key",
       "why": "Three questions: cavity empty? cervix empty? how much muscle in front?",
       "sec": "invest"
      },
      {
       "t": "Pregnancy hormone (hCG)",
       "tier": 1,
       "tat": 60,
       "a": "<b>38,400 IU/L.</b>",
       "k": "key",
       "why": "The starting value: after treatment it must fall to zero.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, crossmatch",
       "tier": 1,
       "tat": 60,
       "a": "<b>11.4 g/dL; four units O negative ordered.</b>",
       "k": "key",
       "why": "O negative blood is rare: order it today, not during the bleed.",
       "sec": "invest"
      },
      {
       "t": "Liver values, creatinine, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Needed if methotrexate is considered.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pelvis",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not needed: the scan is clear.</b>",
       "k": "key",
       "why": "Only if the site remains doubtful.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The picture",
     "q": "Cavity empty, cervix empty, sac with a heartbeat in the front wall at the scar. What is it?",
     "sec": "invest",
     "teach": "EVERY woman with a caesarean + positive test: early scan and ask WHERE IS THE SAC? SCAR: cavity and cervix empty, sac in the front wall, thin muscle, blood flow around it. MISCARRIAGE passing through: slides when pressed gently, no blood flow, no heartbeat. CERVIX: sac below the inner opening, barrel-shaped.",
     "options": [
      {
       "t": "A pregnancy in the caesarean scar",
       "ok": true,
       "why": "Heartbeat, blood flow and thin muscle in front exclude a miscarriage passing by.",
       "ref": "Non-tubal ectopic chapter, subtitle, ddx, pearls"
      },
      {
       "t": "A miscarriage under way",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would slide, and it would have no heartbeat."
      },
      {
       "t": "A normal pregnancy, just a little low",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At 7 weeks it should lie in the cavity."
      },
      {
       "t": "A pregnancy in the tube",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The tubes are free. The sac lies in the front wall of the womb."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The list",
     "q": "The theatre calls: 'She's next for scraping.' What do you say?",
     "sec": "pearls",
     "teach": "NEVER scrape ALONE and blindly: the wall is 2 mm thin, the vessels don't contract: torrential bleeding, loss of the womb. NEVER wait: rupture, or the placenta grows into the bladder. SYSTEMIC methotrexate alone often FAILS. SAFE: suction under ULTRASOUND, cutting it out (keyhole or vaginal), or methotrexate INTO the sac.",
     "options": [
      {
       "t": "'Stop. No scraping. She stays in, we talk to the specialists, blood first'",
       "ok": true,
       "why": "This sentence saves her womb, perhaps her life.",
       "ref": "Non-tubal ectopic chapter, pearls (D&C alone), glance"
      },
      {
       "t": "'Go ahead, but gently'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Gently doesn't close an artery either."
      },
      {
       "t": "'Then we'll wait and scan again in two weeks'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Waiting isn't recommended: it only gets bigger."
      },
      {
       "t": "'Tablets of misoprostol, and home'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She'd bleed at home, hours away from blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way",
     "q": "She's stable. The team has a skilled scanner, a suction set and a keyhole surgeon. What do you recommend?",
     "sec": "manage",
     "teach": "FOR HER: suction under ultrasound or cutting out the scar with repair (repair also helps the next pregnancy). Methotrexate INTO the sac: possible, slow, hCG falls over weeks. TRANSFER if the team or blood is missing: with a doctor, two lines. CONTINUE the pregnancy? Only after honest words: placenta accreta, birth by caesarean at 34+0–35+6 weeks, often loss of the womb.",
     "options": [
      {
       "t": "Remove it within a day or two, by suction under ultrasound or by surgery, with blood ready",
       "ok": true,
       "why": "Planned and in good hands it's safe. At night in an emergency it isn't.",
       "ref": "Non-tubal ectopic chapter, subtitle, manage, scenarios"
      },
      {
       "t": "Methotrexate 50 mg/m² into the muscle, and nothing else",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At 38,400 and with a heartbeat it often fails."
      },
      {
       "t": "Remove the womb straight away",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Not needed, and she'd like another child."
      },
      {
       "t": "Methotrexate every day for four weeks",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It destroys marrow and mucosa. That can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the first cut",
     "multi": true,
     "q": "What must be ready before the suction starts? Select all that apply. She's O negative.",
     "sec": "glance",
     "teach": "READY: 4 units crossmatched, 2 wide lines, tranexamic acid 1 g, FOLEY catheter to press from inside (30–60 mL in the balloon), consent also for open surgery and, if all fails, removal of the womb. ANTI-D: none up to 11+6 weeks (NICE, June 2026); the older British guideline (BSH 2014) gives 250 IU (50 µg), so follow your unit. Don't put stitches or balloon off. STANDARD.",
     "options": [
      {
       "t": "Four crossmatched units of blood, and theatre ready for open surgery",
       "ok": true,
       "why": "Rare blood must be ordered early, before anyone bleeds.",
       "ref": "Non-tubal ectopic chapter, glance, bt note; quantity STANDARD"
      },
      {
       "t": "A Foley catheter with a balloon to press on the scar from inside",
       "ok": true,
       "why": "The simplest and quickest way to stop it.",
       "ref": "Non-tubal ectopic chapter, scenarios (tamponade); volume STANDARD"
      },
      {
       "t": "The week and the blood group written down, and the unit's anti-D rule checked",
       "ok": true,
       "why": "At 7 weeks NICE (June 2026) gives no anti-D; it starts at 12+0 weeks. Some units still follow the older 250 IU advice.",
       "ref": "Non-tubal ectopic chapter, drugs; NICE NG126, June 2026"
      },
      {
       "t": "Oxytocin as the only means against bleeding",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "At 7 weeks the womb hardly responds, and the scar has no muscle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "All went well. hCG is falling: 4,100, 620, 45. She asks about another child. What do you say?",
     "sec": "followup",
     "teach": "hCG every WEEK until ZERO. Plateau or rise = remains: scan. PAUSE: about 6–12 months (after methotrexate at least 3 months, with folic acid; STANDARD). NEXT pregnancy: scan at 6–7 WEEKS: where is the sac? Later: where is the placenta? CONTRACEPTION today. Every caesarean avoided prevents this illness.",
     "options": [
      {
       "t": "'Yes, that's possible. Check hCG until it's zero, protect yourself for half a year or more, and next time come for a scan at six to seven weeks'",
       "ok": true,
       "why": "It can happen again, so we look early.",
       "ref": "Non-tubal ectopic chapter, followup; intervals STANDARD"
      },
      {
       "t": "'hCG 45 is good enough, no more checks'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Only zero is zero. Remains can bleed weeks later."
      },
      {
       "t": "'Never again a pregnancy'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Most women have a normal one later."
      },
      {
       "t": "'Come at five months, as usual'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then the placenta may already have grown through the scar."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Where is the sac?</b></li><li>After a caesarean: early scan. Cavity and cervix empty, sac in the front wall: scar pregnancy.</li><li>Never blind scraping, never waiting, and not methotrexate into the muscle alone.</li><li>Suction under ultrasound or surgery, with blood, balloon and theatre ready. Anti-D is not given up to 11+6 weeks (NICE, June 2026).</li><li>hCG down to zero. In the next pregnancy a scan at six to seven weeks.</li></ul>"
  });

  add({
   "id": "such-a-good-quiet-baby-35wk-boy",
   "chapter": "late-preterm-infant",
   "chapterTitle": "Late preterm and early term infants",
   "title": "Such a good, quiet baby",
   "teaser": "'He never cries, he sleeps all day,' says his grandmother proudly. He was born five weeks early, looks like any other baby, and the taxi to Zhemgang is waiting outside. He's 26 hours old.",
   "specialty": "Newborn care",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Woken Every Three Hours",
   "diagnosis": "Late preterm baby with poor feeding, low blood sugar and later jaundice",
   "patient": "Boy, 1 day, 2.3 kg",
   "setting": "Maternity ward, regional referral hospital",
   "vitals": {
    "Temp": "36.2 °C",
    "Pulse": "142",
    "BP": "62/38",
    "SpO2": "96%",
    "RR": "48"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "He's no small full-term baby. Warmth, sugar, drinking, jaundice: he can fail in each of them quietly. The quiet ones are the ones who come back."
   },
   "objectives": [
    {
     "t": "Refuse a discharge that's too early, and explain it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calculate sugar and feeds",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use the jaundice line for HIS weeks",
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
   "intro": "<p><b>Born at 35 weeks + 2 days, 2.3 kg, cried at once.</b> <b>Hardly drinks, sleeps through feeds.</b> The family wants to go home today. It's a five-hour drive, and it's cold.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks by which method, why so early (waters broken, fever, infection), birth, steroids; drinks: how often, how long, swallowing heard?; wet nappies, stool colour; crying; blood group of mother and child; siblings with jaundice; mother: milk, sugar, medicines; road home, nearest help",
       "a": "<b>Waters broke 6 hours before birth, no fever; 5 feeds in 24 hours, falls asleep after 3 minutes; 1 wet nappy; mother O positive; sister needed light treatment.</b>",
       "k": "key",
       "min": 1,
       "why": "Two risks for jaundice: his weeks and his sister.",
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
       "t": "UNDRESSED under the warmer: temperature in the armpit, hands and feet cold?; wakes when stroked?, tone; watch ONE feed; weigh naked; colour in daylight, gums; breathing: grunting, pauses; soft spot; navel; bruises; hips, heart, pulses in the groin",
       "a": "<b>36.2 °C, feet cold; wakes, sucks 8 times, sleeps; weight 2.18 kg (−5%); breathing quiet; faintly yellow face; soft spot level.</b>",
       "k": "key",
       "min": 1,
       "why": "Yellow in the first day or two and sleepy: measure, don't guess.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood sugar from the heel, before a feed",
       "tier": 1,
       "tat": 2,
       "a": "<b>41 mg/dL.</b>",
       "k": "key",
       "why": "Under 45 it's treated in a baby at risk.",
       "sec": "invest"
      },
      {
       "t": "Bilirubin (skin, or blood if high)",
       "tier": 1,
       "tat": 20,
       "a": "<b>5.4 mg/dL (92 µmol/L) at 26 hours.</b>",
       "k": "key",
       "why": "Below the 35-week line, which is about 6.8 at this hour. In late preterm babies the peak comes only on days 5 to 7.",
       "sec": "invest"
      },
      {
       "t": "Blood group and Coombs test of the child",
       "tier": 1,
       "tat": 60,
       "a": "<b>O positive, Coombs negative.</b>",
       "k": "key",
       "why": "No antibodies that dissolve his blood.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, blood culture",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal; culture running.</b>",
       "k": "key",
       "why": "A cold, sleepy baby can have sepsis. Decide with the whole picture.",
       "sec": "invest"
      },
      {
       "t": "Oxygen at right hand and foot",
       "tier": 1,
       "tat": 5,
       "a": "<b>96 and 97%.</b>",
       "k": "key",
       "why": "A simple search for heart defects before discharge.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The taxi",
     "q": "26 hours old, 35 weeks, 36.2 °C, hardly drinks. The family wants to go. What do you say?",
     "sec": "scenarios",
     "teach": "LATE PRETERM = 34+0 to 36+6: looks mature, isn't. Comes back 2–3 TIMES as often. HOME only if: ≥ 48 HOURS old, 24 h warm in clothes in a cot, drinks well (watched), weight loss < 7–10%, bilirubin plan, check within 48–72 HOURS. HERE none of it is fulfilled.",
     "options": [
      {
       "t": "'Not today. He isn't lazy, he's early. At least two days, until he's warm and drinks well.'",
       "ok": true,
       "why": "And a bed for mother and grandmother beside him.",
       "ref": "Late preterm chapter, glance, scenarios (discharge at 24 h), subtitle"
      },
      {
       "t": "'He may go, he looks healthy'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's how most of the returning babies left."
      },
      {
       "t": "'He may go if you sign'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A signature warms nobody."
      },
      {
       "t": "'He goes to the intensive unit, you go home'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He's stable and needs his mother: skin, milk, warmth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sugar 41",
     "q": "He's sleepy but can be woken, and sucks a little. Sugar 41 mg/dL. What do you do now?",
     "sec": "invest",
     "teach": "< 45 mg/dL, awake enough to drink: FEED AT ONCE (milk by breast + cup) + GLUCOSE GEL 40% 0.5 mL/kg into the cheek. HERE: 0.5 × 2.3 = 1.15 mL. SKIN TO SKIN. Again after 30–60 MIN. < 25, or FITS, limp, won't drink: 10% glucose 2 mL/kg INTO THE VEIN: 4.6 mL, then a drip. NEVER 50%. STANDARD.",
     "options": [
      {
       "t": "Skin to skin, glucose gel 1.2 mL into the cheek, feed straight away, check again in 30 minutes",
       "ok": true,
       "why": "Warmth and sugar belong together: cold burns sugar.",
       "ref": "Late preterm chapter, glance (glucose, warmth), manage; gel dose STANDARD"
      },
      {
       "t": "50% glucose 5 mL into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It destroys the vein and swells the brain."
      },
      {
       "t": "Water with sugar from a bottle",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "No milk, no protein, and wrong salts."
      },
      {
       "t": "Check tomorrow, he's sleeping so well",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He sleeps BECAUSE the sugar is low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The feeding plan",
     "q": "Sugar 62. Mother has a little first milk. How do you feed him for the next 24 hours?",
     "sec": "manage",
     "teach": "WAKE him at least every 3 HOURS (8–12 feeds): breast first, then expressed milk by CUP or spoon. AMOUNT day 2: about 80 mL/kg/day. HERE: 80 × 2.3 = 184 mL ÷ 8 = 23 mL a feed, breast included. MOTHER pumps after every feed. WEIGH daily: > 8–10% lost = alarm, check sodium. Volumes STANDARD.",
     "options": [
      {
       "t": "Wake every three hours, breast first, then top up by cup to about 23 mL, mother expresses milk, weigh daily",
       "ok": true,
       "why": "He's too weak to ask for it himself.",
       "ref": "Late preterm chapter, subtitle (structured feeding plan), glance; volume STANDARD"
      },
      {
       "t": "Feed when he cries",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He won't cry. That's the trap."
      },
      {
       "t": "230 mL a feed",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much: that's his whole day and more."
      },
      {
       "t": "Formula only, the breast is too tiring",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Mother's milk protects early babies best. It only needs help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Seventy-two hours",
     "q": "72 hours old, drinks better, but yellow down to the belly. Bilirubin 15.8 mg/dL (270 µmol/L). The nurse says, 'Under 17.5, no light needed.' Is that right?",
     "sec": "pearls",
     "teach": "The line depends on the WEEKS. Under 38 weeks, from 72 h (NICE): weeks × 10 − 100 = µmol/L. HERE: 35 × 10 − 100 = 250 (14.6 mg/dL). TERM at 72 h: 300 (17.5). EXCHANGE: weeks × 10 = 350 (20.5). LIGHT: naked, eyes covered, go on feeding, check after 4–6 HOURS. Peak on days 5–7: check again after stopping.",
     "options": [
      {
       "t": "No: 17.5 is the line for full-term babies. For 35 weeks it's 14.6, so light now",
       "ok": true,
       "why": "Same number, other child, other danger to the brain.",
       "ref": "Late preterm chapter, pearls (term jaundice thresholds), scenarios; line from NICE CG98"
      },
      {
       "t": "Yes: come back in two days",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's still rising, and his brain is more sensitive."
      },
      {
       "t": "Put him in the sun by the window",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Too little light, too much cold or heat."
      },
      {
       "t": "Stop breastfeeding for three days",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Less milk means more jaundice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Going home",
     "multi": true,
     "q": "Day six: drinks 8 times, 2.28 kg, bilirubin falling without light for 24 hours. What goes with him? Select all that apply.",
     "sec": "followup",
     "teach": "BEFORE LEAVING: temperature steady, feeding watched, weight rising, bilirubin after light checked, vitamin K 1 mg, vaccines, danger signs EXPLAINED to mother AND grandmother. CHECK within 48–72 h by the village health post. COME AT ONCE: doesn't drink, can't be woken, cold or hot, yellow soles, pauses in breathing, fits.",
     "options": [
      {
       "t": "An appointment at the health post within two to three days, by phone today, with weight and colour check",
       "ok": true,
       "why": "Zhemgang is far. The health post isn't.",
       "ref": "Late preterm chapter, glance (review 48–72 h), bt note"
      },
      {
       "t": "Skin-to-skin on the journey and at home, hat on, no early bath",
       "ok": true,
       "why": "He still loses warmth quickly.",
       "ref": "Late preterm chapter, subtitle (kangaroo care, avoid early bathing)"
      },
      {
       "t": "'Wake him for feeds until he wakes by himself. Come at once if he can't be woken'",
       "ok": true,
       "why": "Say it to the grandmother too: quiet isn't always good.",
       "ref": "Late preterm chapter, subtitle, presentation"
      },
      {
       "t": "Phenobarbital syrup against jaundice",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes him sleepy, and then he drinks less."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Quiet isn't good.</b></li><li>34 to 36 weeks looks mature and isn't: warmth, sugar, feeding, jaundice.</li><li>Sugar under 45: gel, milk, skin to skin, check again after 30 minutes.</li><li>Wake him every three hours. The jaundice line follows his weeks, not those of a full-term baby.</li><li>Home after 48 hours at the earliest, warm and drinking, with a check within 2 to 3 days.</li></ul>"
  });

  add({
   "id": "a-cup-of-tea-with-the-tablets-72f",
   "chapter": "oropharyngeal-dysphagia",
   "chapterTitle": "Oropharyngeal dysphagia and swallow screening",
   "title": "A cup of tea with her tablets",
   "teaser": "The stroke was five hours ago. Her daughter has brought warm butter tea, the nurse has the aspirin in her hand. The patient smiles crookedly and opens her mouth. This is the most dangerous moment of the day.",
   "specialty": "Stroke ward",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before the First Sip",
   "diagnosis": "Unsafe swallowing after a stroke",
   "patient": "Woman, 72 years, 52 kg",
   "setting": "Stroke ward, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "82",
    "BP": "164/88",
    "SpO2": "95%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Up to half of all stroke patients can't swallow safely at first, and many don't even cough when tea runs into the lungs. A three-minute test prevents most of these pneumonias."
   },
   "objectives": [
    {
     "t": "Test before the first sip and the first tablet",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get drugs and food in safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise aspiration pneumonia, and know when a tube is wrong",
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
   "intro": "<p><b>Right side of face and arm weak since the morning, speech slurred.</b> <b>CT: no bleeding.</b> Too late for clot-dissolving treatment. Awake. She's thirsty and has had nothing since breakfast.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stroke: when, what fails; before: choked at meals, weight, pneumonias, Parkinson's, memory; since the stroke: has she had ANYTHING?; dribbles, voice wet; dentures; usual tablets, which of them slow-release; what she likes to eat; who cares for her; what matters to her",
       "a": "<b>No trouble before; a sip of water in the ambulance, then she coughed; dentures at home; slow-release nifedipine and metformin; loves suja.</b>",
       "k": "key",
       "min": 1,
       "why": "The cough in the ambulance is the first clue.",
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
       "t": "Awake for 15 minutes?, sits upright?; voice, dribbling, tongue (which way), palate, strong cough on request; mouth: clean, dry, dentures; lungs; THEN the test: teaspoon of water three times, then 50 mL: cough, wet voice, choking, breathless, dribbling?",
       "a": "<b>Awake, sits; face droops, tongue goes to the right; cough weak; at the second teaspoon no cough, but the voice turns wet.</b>",
       "k": "key",
       "min": 1,
       "why": "A wet voice means fluid on the vocal cords. She didn't cough: that's silent aspiration.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Water swallow test at the bedside",
       "tier": 1,
       "tat": 3,
       "a": "<b>Failed: wet voice after the second teaspoon.</b>",
       "k": "key",
       "why": "One sign is enough. Stop the test and note the time.",
       "sec": "invest"
      },
      {
       "t": "Blood sugar",
       "tier": 1,
       "tat": 2,
       "a": "<b>148 mg/dL.</b>",
       "k": "key",
       "why": "She gets nothing by mouth, so check it regularly.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clear.</b>",
       "k": "key",
       "why": "The starting picture, should fever come.",
       "sec": "invest"
      },
      {
       "t": "Swallowing seen by camera through the nose (FEES) or moving X-ray",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Thin fluid runs into the windpipe; thick porridge goes down safely with the chin tucked.</b>",
       "k": "key",
       "why": "It shows what she CAN eat, not only what she can't.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 82, no ischaemia.</b>",
       "k": "key",
       "why": "Look for atrial fibrillation after every stroke, also by longer monitoring.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cup",
     "q": "Tea and aspirin are ready. She opens her mouth. What do you do?",
     "sec": "glance",
     "teach": "AFTER EVERY STROKE: NOTHING by mouth, no tablet, no sip, until the SWALLOW TEST. Condition: awake, upright. ONE sign = FAILED: cough, wet voice, dribbling, choking, breathless. NO COUGH proves nothing: SILENT aspiration. Then nothing by mouth, drip, swallowing therapist.",
     "options": [
      {
       "t": "Stop kindly: first the swallow test, sitting upright, mouth clean",
       "ok": true,
       "why": "Three minutes against a pneumonia.",
       "ref": "Dysphagia chapter, glance, scenarios (tea before screen), pearls"
      },
      {
       "t": "Give the tea, she's thirsty",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Thin fluid is the hardest to swallow."
      },
      {
       "t": "Only the tablet, with a small sip",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The tablet ends up in the lung too."
      },
      {
       "t": "Give it with a straw, that's safer",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A straw brings more fluid, faster and further back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The aspirin",
     "q": "Test failed. But she needs aspirin today. How does it get in?",
     "sec": "drugs",
     "teach": "ASPIRIN 300 mg within 24–48 h, after CT without bleeding: as a SUPPOSITORY or by STOMACH TUBE. (After clot-dissolving treatment only after 24 h.) CRUSHING: never slow-release tablets: the whole dose comes at once. NIFEDIPINE slow-release: pause; pressure up to 220/120 is tolerated at first. FLUID by drip. STANDARD.",
     "options": [
      {
       "t": "300 mg as a suppository, or by stomach tube once its position is proven; pause the slow-release nifedipine",
       "ok": true,
       "why": "It gets in safely, and in time to protect her.",
       "ref": "Dysphagia chapter, drugs, pearls (tablets before screen); doses STANDARD"
      },
      {
       "t": "Crush everything and give it in tea",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Crushed slow-release nifedipine makes the pressure crash."
      },
      {
       "t": "No aspirin until she can swallow",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "That may take weeks. The next stroke comes in the first days."
      },
      {
       "t": "Aspirin 3,000 mg as a suppository",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A slipped zero: ten times too much."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tube",
     "q": "Next day still unsafe. A stomach tube is in. How do you know it's in the right place before feeding?",
     "sec": "manage",
     "teach": "POSITION before EVERY first use: stomach juice pH ≤ 5.5, or X-RAY. NOT the air-and-listen test: it sounds the same from the lung. HEAD UP 30–45°, also 30–60 min after. START 20–30 mL/h, goal 25–30 kcal/kg: HERE about 1,300–1,560 kcal/day. FEEDING within a few days; tube through the belly wall (PEG) only if needed > 4 weeks. STANDARD.",
     "options": [
      {
       "t": "Draw up juice and test: pH 5.5 or less. If not, an X-ray. Head raised to 30 to 45 degrees",
       "ok": true,
       "why": "Food into the lung kills. The strip costs almost nothing.",
       "ref": "Dysphagia chapter, glance (NG short term), manage; position check STANDARD"
      },
      {
       "t": "Blow in air and listen over the stomach",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It gurgles the same when the tube lies in the lung."
      },
      {
       "t": "She isn't coughing, so it's fine",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Her cough is exactly what she's lost."
      },
      {
       "t": "A tube through the belly wall straight away",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Many swallow again within two weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "38.7 °C, breathing 28, SpO₂ 88%, crackles low on the right. Yesterday a visitor 'gave her just a little tea'. What do you do?",
     "sec": "complications",
     "teach": "ASPIRATION PNEUMONIA: usually LOW on the RIGHT. OXYGEN to 94–96%, sit up, suction. ANTIBIOTIC within the hour: amoxicillin-clavulanate 1.2 g every 8 h or ceftriaxone 1–2 g once daily, 5–7 DAYS. PAUSE feeding until breathing is calmer. FEVER harms the brain: paracetamol. SIGN at the bed: 'Nothing by mouth'. STANDARD.",
     "options": [
      {
       "t": "Sit her up, oxygen, suction, amoxicillin-clavulanate 1.2 g into the vein now, chest X-ray, sign at the bed",
       "ok": true,
       "why": "Pneumonia is one of the main killers after a stroke.",
       "ref": "Dysphagia chapter, complications, subtitle; antibiotic STANDARD"
      },
      {
       "t": "Fever comes from the brain: wait",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It exists, but not with crackles and 88%."
      },
      {
       "t": "Scold the visitor and check tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She meant well. Nobody had explained it, and tomorrow is too late."
      },
      {
       "t": "Antibiotics from the first day for every stroke",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Studies found no benefit. Testing and clean mouths protect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Getting better",
     "multi": true,
     "q": "Day ten: she's recovering, and swallows porridge safely with her chin tucked. What do you teach the family? Select all that apply.",
     "sec": "populations",
     "teach": "TEXTURE by levels (IDDSI): thickened drinks, soft food: thick porridge, mashed rice, WITHOUT ezay. UPRIGHT at 90°, chin to chest, teaspoons, no talking, 30 min upright afterwards. MOUTH CARE twice daily: fewer germs, less pneumonia. ADVANCED DEMENTIA: feed patiently by hand, NO tube through the belly wall: it doesn't prolong life.",
     "options": [
      {
       "t": "Upright, chin to chest, small spoons, and upright for half an hour afterwards",
       "ok": true,
       "why": "Simple, free, and it works.",
       "ref": "Dysphagia chapter, subtitle (postural strategies)"
      },
      {
       "t": "Clean teeth, tongue and dentures twice a day, even when she isn't eating",
       "ok": true,
       "why": "What runs into the lung is then almost clean.",
       "ref": "Dysphagia chapter, subtitle, pearls (oral hygiene)"
      },
      {
       "t": "Thicken her suja with a little flour or porridge until the therapist allows thin drinks",
       "ok": true,
       "why": "So she gets her tea back, safely.",
       "ref": "Dysphagia chapter, bt note (local thick foods), subtitle"
      },
      {
       "t": "A tube through the belly wall for her sister with advanced dementia, who coughs at meals",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There, patient feeding by hand is better."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before the first sip.</b></li><li>After every stroke: nothing by mouth, not even a tablet, until the swallow test.</li><li>A wet voice is a fail. No cough proves nothing.</li><li>Aspirin by suppository or tube. Check the tube by pH or X-ray, never by listening.</li><li>Upright, chin to chest, small spoons, clean mouth. No feeding tube in advanced dementia.</li></ul>"
  });

  add({
   "id": "three-falls-before-the-altar-room-76m",
   "chapter": "orthostatic-hypotension-pots",
   "chapterTitle": "Orthostatic (postural) hypotension",
   "title": "Three falls on the way to the altar room",
   "teaser": "Every morning he gets up at four to fill the water bowls. Three times this month he was found on the floor. 'Old age,' says the family. His blood pressure at the clinic is always 'a bit high', and so he was given another tablet.",
   "specialty": "Older people",
   "hue": 58,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Measured Standing",
   "diagnosis": "Orthostatic hypotension from medicines and diabetic nerve damage",
   "patient": "Man, 76 years, 58 kg",
   "setting": "District hospital, Wangdue",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "152/84",
    "SpO2": "95%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Nobody has measured him standing. Lying down his pressure is high, standing up it collapses. The next tablet for the high value would lead to a broken hip."
   },
   "objectives": [
    {
     "t": "Measure lying and standing, with a clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the guilty tablets",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat step by step, without salt for the wrong heart",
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
   "intro": "<p><b>Three falls in a month, always just after getting up.</b> <b>Dizzy, goes black, clear again at once.</b> High blood pressure, diabetes for 18 years, prostate. Four tablets for them, and one to sleep.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exactly: lying, sitting, standing, after food, after the toilet?; black, palpitations, chest pain, tongue bite, how long; injuries, head, blood thinner; ALL tablets with times (bring the bag); drinks a day, stool black, diarrhoea; feet numb, sweating, bladder, slow movements, tremor; ara; heart failure",
       "a": "<b>Always within a minute of standing up; no palpitations; drinks 'little, because of the toilet'; enalapril 10, hydrochlorothiazide 25, tamsulosin, amitriptyline 25 at night, metformin; numb feet.</b>",
       "k": "key",
       "min": 1,
       "why": "Four of his five tablets lower the standing pressure.",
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
       "t": "Lie down for 5 MINUTES, measure; stand up, measure at 1 and 3 minutes with pulse, ask about dizziness; heart: narrow valve?; tongue, neck veins, ankles; feet: feeling, vibration; stiffness, tremor, walk; head injury, hip, wrists; stool colour",
       "a": "<b>Lying 152/84, pulse 72. Standing after 1 minute 118/66, pulse 78; after 3 minutes 108/62, pulse 80, dizzy. No murmur; no swelling; feet numb to the ankles; no stiffness.</b>",
       "k": "key",
       "min": 1,
       "why": "44 mmHg down, and the pulse hardly answers. That's the nerve.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 72, no block, QTc 430 ms.</b>",
       "k": "key",
       "why": "A slow or stopping heart must be excluded in every fall with blackout.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin",
       "tier": 1,
       "tat": 20,
       "a": "<b>12.8 g/dL.</b>",
       "k": "key",
       "why": "Bleeding also shows first on standing.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>131; 3.6; 1.3 mg/dL.</b>",
       "k": "key",
       "why": "Low sodium: the water tablet and too little to drink.",
       "sec": "invest"
      },
      {
       "t": "Blood sugar and HbA1c",
       "tier": 1,
       "tat": 20,
       "a": "<b>164 mg/dL; 8.1%.</b>",
       "k": "key",
       "why": "Low sugar causes falls too. Here it's the long course that has hurt the nerves.",
       "sec": "invest"
      },
      {
       "t": "Morning cortisol",
       "tier": 2,
       "tat": 1440,
       "a": "<b>14 µg/dL.</b>",
       "k": "key",
       "why": "Low sodium with low pressure: think of the adrenal gland. This value is fine.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "152/84 lying, 108/62 after three minutes of standing, dizzy. What does he have?",
     "sec": "glance",
     "teach": "ORTHOSTATIC HYPOTENSION: drop ≥ 20 upper or ≥ 10 lower value within 3 MINUTES of standing. HERE 44/22. POTS: pulse +30 (+40 under 18 years) WITHOUT a drop, mostly young women. FAINT from fear or standing long: nausea, sweat. HEART: without warning, during effort: ECG. EVERYONE who falls: lying AND standing.",
     "options": [
      {
       "t": "A collapse of pressure on standing: 44 upper, 22 lower",
       "ok": true,
       "why": "20 or 10 would already be enough.",
       "ref": "Orthostatic chapter, glance, qbank, invest"
      },
      {
       "t": "High blood pressure: add amlodipine",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Then he would fall every single day."
      },
      {
       "t": "Old age: nothing can be done",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd break his hip. Very much can be done."
      },
      {
       "t": "Epilepsy: start a tablet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's clear at once, and it only happens on standing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pulse",
     "q": "Pressure falls by 44, the pulse rises by only 8. What does that tell you?",
     "sec": "invest",
     "teach": "PULSE ANSWERS: > 15 more = too little volume or drugs: drinking, bleeding, diarrhoea, water tablet. PULSE SILENT: < 15 more = the NERVES are damaged: diabetes, Parkinson's, multiple system atrophy, amyloid. (Beta-blockers also keep it silent.) OFTEN BOTH, as here: dry + tablets + nerves.",
     "options": [
      {
       "t": "The nerve control is damaged, most likely by 18 years of diabetes, and the tablets do the rest",
       "ok": true,
       "why": "Healthy nerves would drive the pulse up.",
       "ref": "Orthostatic chapter, invest (HR rises < 15), qbank, ddx"
      },
      {
       "t": "The heart is healthy, so everything is fine",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The heart is healthy. It just isn't getting the message."
      },
      {
       "t": "He's bleeding inside",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then the pulse would race, and the haemoglobin would be lower."
      },
      {
       "t": "POTS",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "There the pulse jumps by 30, and the pressure holds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bag",
     "multi": true,
     "q": "You empty the bag of tablets on the table. What do you change first? Select all that apply.",
     "sec": "manage",
     "teach": "REVIEW FIRST, one or two at a time: WATER TABLET (sodium 131 as well): stop. TAMSULOSIN: stop or at bedtime, reconsider. AMITRIPTYLINE in the old: stop slowly. ENALAPRIL: keep in low dose at BEDTIME, for kidneys and the pressure when lying. Goal: STANDING well, not a perfect value lying down.",
     "options": [
      {
       "t": "Stop hydrochlorothiazide",
       "ok": true,
       "why": "It dries him out, and his sodium is 131.",
       "ref": "Orthostatic chapter, manage, ddx (diuretics), pearls"
      },
      {
       "t": "Taper off amitriptyline",
       "ok": true,
       "why": "It lowers standing pressure, confuses, and blocks the bladder.",
       "ref": "Orthostatic chapter, ddx (antidepressants); older people STANDARD"
      },
      {
       "t": "Check whether he still needs tamsulosin; if so, only at bedtime",
       "ok": true,
       "why": "It relaxes vessels too, not just the prostate.",
       "ref": "Orthostatic chapter, ddx (alpha-blockers); timing STANDARD"
      },
      {
       "t": "Stop metformin",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It doesn't lower blood pressure. His sugar needs it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Without tablets",
     "q": "No heart failure. What do you teach him and his granddaughter?",
     "sec": "drugs",
     "teach": "GET UP in three steps: sit 2 minutes on the edge, move the feet, then stand and hold on. WATER: a large glass (500 mL) BEFORE getting up; 2–2.5 L a day. SALT a little more, ONLY without heart or kidney failure. BED: head end raised 15–20 cm. STOCKINGS up to the waist, belly band. MEALS small, no ara. DIZZY: cross legs, squat.",
     "options": [
      {
       "t": "A large glass of water before getting up, two minutes on the edge of the bed, head end raised, stockings, small meals",
       "ok": true,
       "why": "It's worth 10 to 20 mmHg, without a tablet.",
       "ref": "Orthostatic chapter, manage; water effect STANDARD"
      },
      {
       "t": "Drink less, so that he needn't go at night",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Too little fluid is half the problem."
      },
      {
       "t": "Stay in bed as much as possible",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Lying makes it worse from week to week."
      },
      {
       "t": "Jump up quickly, to train the vessels",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd lie on the floor for the fourth time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still dizzy",
     "q": "After four weeks: standing 116/66, still dizzy most mornings, no more falls. Potassium 4.1, no heart failure. What next?",
     "sec": "scenarios",
     "teach": "DRUG only now. FLUDROCORTISONE 0.05–0.1 mg in the MORNING: check POTASSIUM and ankles after 1–2 weeks; not in heart failure. MIDODRINE 2.5 mg three times daily, LAST dose at least 4 h before lying down. HIGH LYING pressure: raise the head end, don't lie flat by day. Goal: stand without falling. STANDARD.",
     "options": [
      {
       "t": "Fludrocortisone 0.05 to 0.1 mg in the morning, check potassium and lying pressure in one to two weeks",
       "ok": true,
       "why": "Small, watched, with a goal: standing in the altar room.",
       "ref": "Orthostatic chapter, drugs, scenarios; dose STANDARD"
      },
      {
       "t": "Fludrocortisone 1 mg twice daily",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Twenty times his dose: potassium falls, the lungs fill."
      },
      {
       "t": "Midodrine at bedtime",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Then the pressure soars while he lies down: stroke."
      },
      {
       "t": "Hydrocortisone 100 mg daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "His adrenal glands are healthy. That only brings harm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Measure standing.</b></li><li>Everyone who falls: five minutes lying, then standing at one and three minutes, with pulse.</li><li>A drop of 20 or 10 is the diagnosis. If the pulse stays silent, the nerves are damaged.</li><li>Tablets out before tablets in. Water, slow getting up, raised head end.</li><li>Only then fludrocortisone or midodrine, never before lying down.</li></ul>"
  });
})();
