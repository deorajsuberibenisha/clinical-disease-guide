/* Clinical Quest cases, set 545 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the question that changes the treatment.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "four-dead-hens-41m",
   "chapter": "avian-influenza",
   "chapterTitle": "Avian influenza (H5N1 and other zoonotic influenza) in humans",
   "title": "Four dead hens",
   "teaser": "'Bad flu,' says the triage nurse, 'bed 6, between the two old men.' He coughs, he's a farmer, it's January. Everything fits flu. Only one question's missing, and it takes five seconds: 'Are any of your animals ill?' He nods. 'Four hens, last week. I buried them.'",
   "specialty": "Infectious diseases / Public health",
   "hue": 22,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Five-Second Question",
   "diagnosis": "Suspected avian influenza (H5) after contact with dead poultry",
   "patient": "Man, 41 years, 60 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.4 °C",
    "RR": "30",
    "SpO2": "89%",
    "BP": "108/66",
    "Pulse": "118"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If you don't ask, six patients and three nurses breathe the same air tonight. And the drug that helps loses strength with each hour it's waiting for a laboratory report."
   },
   "objectives": [
    {
     "t": "Ask about animals",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Isolate and treat before the result",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the staff, the family and the country",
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
   "intro": "<p><b>Fever, cough and muscle pain for four days, breathless since yesterday.</b> <b>Eyes red, diarrhoea twice.</b> He was about to be put <b>in a six-bed ward</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Animals: sick/dead poultry, wild birds, market, slaughtering, eggs, milk raw; when, with bare hands?; last 10 days; others in the house ill; travel; day of illness; vaccinated; heart/lung disease, pregnancy at home; ticks, rats, fields (scrub typhus, leptospirosis)",
       "a": "<b>Buried four hens with his bare hands six days before the fever; wife well, pregnant; daughter, 7, helped; nobody else ill.</b>",
       "k": "key",
       "min": 1,
       "why": "Six days: within the ten-day window.",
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
       "t": "WITH protection on: breath, oxygen, blue; lungs; eyes; awake; eschar under the clothes; rash, liver, jaundice; hydration",
       "a": "<b>Crackles both sides; eyes red without pus; no eschar; awake, tired.</b>",
       "k": "key",
       "min": 1,
       "why": "The black scab is looked for in each fever here.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Nose/throat swab (deep sample if possible): influenza A PCR WITH H5 subtype, to the reference laboratory; COVID test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Influenza A positive; subtype follows tomorrow.</b>",
       "k": "key",
       "why": "The quick test can't tell bird from human, and a negative one excludes nothing.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Patches on both sides.</b>",
       "k": "key",
       "why": "Pneumonia by day four: quicker than ordinary flu.",
       "sec": "invest"
      },
      {
       "t": "Blood count, liver, creatinine, lactate, blood cultures",
       "tier": 1,
       "tat": 15,
       "a": "<b>White cells 2.9, lymphocytes 500, platelets 104; AST 96; lactate 2.4.</b>",
       "k": "key",
       "why": "Low lymphocytes and platelets: a severe course is on the way.",
       "sec": "invest"
      },
      {
       "t": "Scrub typhus and leptospira tests",
       "tier": 2,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Same field, same fever, other treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which bed",
     "q": "'Bed 6, in the ward?' What do you say?",
     "sec": "glance",
     "teach": "ILL + sick/dead birds within 10 DAYS (or contact with a case) = suspected: SINGLE ROOM (negative pressure if there; otherwise window open to the outside, door shut), mask on him; staff: FFP2/N95 + EYE protection + gown + gloves; list of who comes in.",
     "options": [
      {
       "t": "'No: single room, door shut, window open. Masks N95 and goggles for everyone who goes in'",
       "ok": true,
       "why": "The two old men will never know what they were spared.",
       "ref": "Avian influenza chapter, glance, pearls; room details STANDARD"
      },
      {
       "t": "'Yes, he's the third flu today'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The first two didn't bury any hens."
      },
      {
       "t": "'Yes, but with a curtain'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A curtain doesn't hold back air."
      },
      {
       "t": "'A surgical mask for the staff will do'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The eyes and fine droplets stay open."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "The subtype arrives tomorrow. When does he get oseltamivir, and how much?",
     "sec": "manage",
     "teach": "NOW, also after > 48 h: OSELTAMIVIR 75 mg × 2, severe: 10 days (5 if mild). Oxygen 92–96%; ceftriaxone + doxycycline until bacteria/scrub excluded; fluid sparingly; prone; no routine steroid (unless shock/asthma). Child: by weight. Kidney: reduce.",
     "options": [
      {
       "t": "Now, 75 mg twice daily, without waiting for any result",
       "ok": true,
       "why": "Each day earlier means fewer deaths.",
       "ref": "Avian influenza chapter, glance, manage and pearls; dose and duration STANDARD"
      },
      {
       "t": "Tomorrow, when the laboratory calls",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The virus doesn't wait for tomorrow."
      },
      {
       "t": "No longer, after 48 hours it's useless",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In severe illness it's still worth it."
      },
      {
       "t": "Dexamethasone 6 mg, as in COVID",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "In flu steroid rather brings more deaths."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whom to ring",
     "q": "Whom do you ring, and when?",
     "sec": "glance",
     "teach": "AT ONCE, by telephone, on SUSPICION: district health office/RCDC (national rules; H5 = notifiable to WHO in 24 h by the country). Livestock department: test birds, cull, bury with protection. Don't touch the hens again. Sample transport cooled, labelled.",
     "options": [
      {
       "t": "At once, on suspicion alone: public health, and the livestock office because of the hens",
       "ok": true,
       "why": "The outbreak is in the hen house, not in the bed.",
       "ref": "Avian influenza chapter, glance (notify immediately, IHR); livestock step STANDARD"
      },
      {
       "t": "The laboratory first, the rest next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the neighbours have sold their hens."
      },
      {
       "t": "Nobody, so as not to cause panic",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Panic comes from being told too late."
      },
      {
       "t": "The newspaper",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The office informs people, calmly and correctly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wife and daughter",
     "q": "Both are well. What happens to them?",
     "sec": "scenarios",
     "teach": "CONTACTS (bare hands, same house): 10-day watch: temperature 2×/day, a number to ring; PROPHYLAXIS oseltamivir: H5 contact: TREATMENT dose 2×/day 5 days (10 if exposure goes on); pregnant: YES, allowed. Child 7 y, 22 kg: 45 mg ×2 (15–23 kg). Symptoms: mask, ring, separately in.",
     "options": [
      {
       "t": "Ten days' watch, measure fever twice daily, and oseltamivir as protection for both, pregnancy or not",
       "ok": true,
       "why": "For the pregnant woman flu's more dangerous than the capsule.",
       "ref": "Avian influenza chapter, glance, populations and scenarios; prophylaxis dosing STANDARD"
      },
      {
       "t": "Nothing, they're well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He was well too, until the sixth day."
      },
      {
       "t": "Pregnant: under no circumstances oseltamivir",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's just she who needs it."
      },
      {
       "t": "Both into his room to keep him company",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "They'd breathe in what they've been spared."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the village",
     "multi": true,
     "q": "What does the village need to know? Select all.",
     "sec": "presentation",
     "teach": "DEAD/SICK birds: don't touch, don't sell, don't eat: ring livestock office. Hands with soap; children away. Healthy poultry: well COOKED (70 °C, no pink, yolk firm). Raw milk no. Fever/red eyes within 10 days: ring first, mask. Person to person: rare so far, thus act early. Compensation for culling. Seasonal flu vaccine for poultry workers.",
     "options": [
      {
       "t": "Don't touch, sell or eat dead birds. Ring the livestock office",
       "ok": true,
       "why": "The commonest mistake is saving the meat.",
       "ref": "Avian influenza chapter, scenarios and pearls (exposure); advice STANDARD"
      },
      {
       "t": "Cook eggs and meat right through, and wash hands with soap",
       "ok": true,
       "why": "Heat kills the virus reliably.",
       "ref": "Avian influenza chapter, presentation; food safety STANDARD"
      },
      {
       "t": "With fever, cough or red eyes within ten days of contact: ring beforehand and say so",
       "ok": true,
       "why": "Then someone's waiting with a mask, not in the queue.",
       "ref": "Avian influenza chapter, glance and scenarios; call-ahead STANDARD"
      },
      {
       "t": "Kill all wild birds",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It scatters them, and the virus with them."
      },
      {
       "t": "Never eat chicken again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Cooked right through, chicken is safe."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + cough: ask about sick or dead birds in the last ten days.</b></li><li>Suspicion is enough: single room, N95 and goggles, oseltamivir now, ring public health.</li><li>Contacts: ten days' watch and protection by capsule, in pregnancy too.</li><li>Don't touch dead birds. Cook meat and eggs through.</li></ul>"
  });

  add({
   "id": "the-girl-with-the-pauses-7f",
   "chapter": "childhood-absence-epilepsy",
   "chapterTitle": "Childhood absence epilepsy (CAE)",
   "title": "The girl with the pauses",
   "teaser": "'She dreams all day long, she doesn't listen.' The teacher has moved her to the front, the parents have scolded. Give her a windmill made of paper and let her blow, three minutes long. After ninety seconds the windmill stands still, her eyes are open, and nobody's at home. Then she blows on.",
   "specialty": "Child neurology",
   "hue": 246,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Paper Windmill",
   "diagnosis": "Childhood absence epilepsy, worsened by carbamazepine",
   "patient": "Girl, 7 years, 22 kg",
   "setting": "Regional hospital paediatric clinic",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "88",
    "BP": "96/58"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A hundred times a day a second of her life's cut out, and she's punished for it. And the wrong epilepsy drug makes a hundred into three hundred."
   },
   "objectives": [
    {
     "t": "Tell a pause from a dream",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Show it with a windmill",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the drug that suits this epilepsy",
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
   "intro": "<p><b>Marks have been falling for eight months, 'dreams', stops in the middle of a sentence.</b> A month ago she was given <b>carbamazepine</b>, <b>since then it's far worse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Film it! How long, how often; begins/ends suddenly; can one INTERRUPT it by touch/calling?; blinks, smacks, drops things; afterwards at once clear or tired; large fits, jerks in the morning; age at start (< 4?); birth, development; family; sleep; drug: since when, better/worse; school, mood; swimming, cooking fire",
       "a": "<b>5–10 seconds, thirty times a day, now over a hundred; can't be interrupted; goes on with the sentence; no large fit; develops normally; an aunt had it too.</b>",
       "k": "key",
       "min": 1,
       "why": "'Goes on with the sentence': no tiredness afterwards. That's typical.",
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
       "t": "Let her BLOW at a windmill for 3 minutes, counting; nerves, gait, skin (white/brown spots); heart; growth; hearing/sight",
       "a": "<b>After 90 seconds: stares, eyelids flutter, stops for 8 seconds, then blows on. Otherwise all normal.</b>",
       "k": "key",
       "min": 1,
       "why": "It costs nothing and brings it on in 9 of 10 untreated children.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "EEG with deep breathing",
       "tier": 1,
       "tat": 40,
       "a": "<b>Generalised spike-and-wave three times a second, during the pause.</b>",
       "k": "key",
       "why": "The signature. Blow along in the EEG too, otherwise it may be missed.",
       "sec": "invest"
      },
      {
       "t": "MRI of the head",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Typical age, typical pause, typical EEG: nothing to find.",
       "sec": "invest"
      },
      {
       "t": "Sugar in the brain water (GLUT1), genes",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed: she's 7 and hasn't yet had the right drug.</b>",
       "k": "key",
       "why": "Only with a start before 4 or if two right drugs fail.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dreaming or a pause",
     "q": "How do you tell a daydream from an absence?",
     "sec": "ddx",
     "teach": "ABSENCE: sudden on/off, 4–20 s, in the MIDDLE of play/eating/speaking, can't be interrupted, many a day, at once clear. DREAM: when bored, a touch ends it. FOCAL: > 30 s, smacks, confused after. ADHD: distractible, but there.",
     "options": [
      {
       "t": "An absence comes in the middle of speaking, can't be interrupted by a touch, and ends as if nothing had happened",
       "ok": true,
       "why": "A daydreamer turns round when you tap her.",
       "ref": "Childhood absence chapter, presentation, ddx; bedside contrast STANDARD"
      },
      {
       "t": "By her marks",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Both kinds of child have bad marks."
      },
      {
       "t": "Dreamers are girls",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The most convenient wrong diagnosis in school."
      },
      {
       "t": "It can't be told",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A windmill and three minutes can."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why worse",
     "q": "Since carbamazepine it's gone from thirty to over a hundred. Why?",
     "sec": "pearls",
     "teach": "MAKE IT WORSE: CARBAMAZEPINE, oxcarbazepine, phenytoin, gabapentin, vigabatrin (tiagabine): even absence status (confused for hours). They're for FOCAL epilepsy. STOP: start the right one, then take it out over some days–2 weeks.",
     "options": [
      {
       "t": "Carbamazepine makes just these fits worse. It has to go, and the right drug has to come",
       "ok": true,
       "why": "It's a good drug for another epilepsy.",
       "ref": "Childhood absence chapter, manage, scenarios and pearls; switch pace STANDARD"
      },
      {
       "t": "The dose is too low: double it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Three hundred would become five hundred."
      },
      {
       "t": "Add phenytoin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The second wrong one of the same family."
      },
      {
       "t": "Coincidence, continue",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The curve and the packet began on the same day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "22 kg, no large fits. Which drug and how?",
     "sec": "manage",
     "teach": "ETHOSUXIMIDE: start 125 mg × 2 (= 250 mg/day ≈ 11 mg/kg), after 1–2 weeks 250 mg × 2 (≈ 23 mg/kg); max ~30–40 mg/kg. With food (stomach ache, hiccup, headache). Rash, sore throat/fever: blood count. Not available: valproate (girl! only if necessary)/lamotrigine (slow, weaker). GTCS too: valproate.",
     "options": [
      {
       "t": "Ethosuximide 125 mg twice daily with food, after one to two weeks 250 mg twice daily",
       "ok": true,
       "why": "As strong as valproate, and it leaves her attention alone.",
       "ref": "Childhood absence chapter, glance, manage and drugs; dose steps STANDARD"
      },
      {
       "t": "Lamotrigine 200 mg from tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Far too fast: the skin could come off."
      },
      {
       "t": "Valproate, no matter that she's a girl",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It works, but for her there's a better one."
      },
      {
       "t": "Diazepam every evening",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes her tired, and wears off."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How do we know",
     "q": "After eight weeks the mother says: 'I think it's gone.' How do you check?",
     "sec": "invest",
     "teach": "GOAL: ZERO. Windmill 3 min in clinic + EEG with deep breathing: free of both. Only ~4 in 10 remain on the first drug without trouble at 1 year: change is normal. Attention test, school. 2 years free: try stopping slowly. ~2/3 outgrow it. Large fits in puberty possible.",
     "options": [
      {
       "t": "Let her blow the windmill for three minutes again, and repeat the EEG with deep breathing",
       "ok": true,
       "why": "Parents see the long pauses, the EEG sees the short.",
       "ref": "Childhood absence chapter, invest, manage; follow-up test and prognosis STANDARD"
      },
      {
       "t": "'I think' is enough",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The three-second ones don't get noticed at supper."
      },
      {
       "t": "Drug level every week",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The level doesn't count the pauses."
      },
      {
       "t": "Stop the drug to try it out",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "After eight weeks far too early."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "To the teacher",
     "multi": true,
     "q": "You write to the teacher. What's in the letter? Select all.",
     "sec": "manage",
     "teach": "She isn't lazy/naughty: seconds are missing: repeat, write down, classmate's notes; extra help; attention problems are common also WITHOUT fits. SAFETY: swimming with one adult beside her; no bath alone, shower; cooking fire guard; climbing, road; helmet. Large fit > 5 min: help. No secret, no shame. Later: contraception/valproate, driving.",
     "options": [
      {
       "t": "'She doesn't dream. Seconds are missing for her. Please repeat the sentence, and never punish her for it'",
       "ok": true,
       "why": "The teacher reads it twice, and brings her a small windmill.",
       "ref": "Childhood absence chapter, manage, scenarios and pearls (school impact); wording STANDARD"
      },
      {
       "t": "'Swimming only with an adult directly beside her'",
       "ok": true,
       "why": "Eight seconds are enough under water.",
       "ref": "Childhood absence chapter, manage (safety advice); water rule STANDARD"
      },
      {
       "t": "'Please tell us how often you still see it'",
       "ok": true,
       "why": "She sees her six hours a day.",
       "ref": "Childhood absence chapter, manage (school information); observation STANDARD"
      },
      {
       "t": "'She can't take part in sport'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She may run, play and win."
      },
      {
       "t": "'Please put her into a special class'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's as clever as before, only interrupted."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Stops in mid-sentence, can't be interrupted, goes on at once: absence. Three minutes of blowing brings it on.</b></li><li>Carbamazepine and phenytoin make it worse.</li><li>Ethosuximide first. The goal is zero, checked with an EEG.</li><li>She isn't lazy. Tell the school, and mind the water.</li></ul>"
  });

  add({
   "id": "she-cannot-sit-still-28f",
   "chapter": "antipsychotic-adverse-effects",
   "chapterTitle": "Antipsychotic adverse effects and physical health monitoring",
   "title": "She can't sit still",
   "teaser": "She's walked the corridor since four in the morning. Up, down, up. 'More agitated,' says the night note, 'haloperidol increased.' That's the third time. She stops in front of you: 'It isn't my head. It's my legs. I can't bear being in this body.' That last sentence is an emergency.",
   "specialty": "Mental health",
   "hue": 326,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It's My Legs",
   "diagnosis": "Akathisia caused by haloperidol",
   "patient": "Woman, 28 years, 52 kg",
   "setting": "National referral hospital psychiatric ward",
   "vitals": {
    "Pulse": "98",
    "BP": "118/74",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With every increase it gets worse, and it's read as madness. People have jumped from windows with this, not because of voices, but to get out of their own legs."
   },
   "objectives": [
    {
     "t": "Tell inner restlessness from psychosis",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Go down with the drug, not up",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask about death",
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
   "intro": "<p><b>First psychosis, haloperidol for nine days: 5, then 10, then 15 mg.</b> The voices are quieter. But <b>she can't sit for a minute, day or night</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ask HER: is the restlessness in the head or in the legs? must you move, does walking help?; since when: which dose, which day; sleep; voices, fear now; WISH TO DIE; other drugs: metoclopramide!, fluoxetine; stopped alcohol/diazepam/opioid?; ASTHMA; pregnancy; iron; earlier such",
       "a": "<b>In the legs; since day 3, worse at each increase; walking helps for moments; 'If this stays I don't want to live'; no asthma; voices hardly any more.</b>",
       "k": "key",
       "min": 1,
       "why": "Worse with each dose: the dose is the cause.",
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
       "t": "Let her SIT for 2 minutes, then STAND for 2: rocks, crosses her legs, steps on the spot; stiffness (elbow), tremor, slow steps; neck, jaw; fever, sweat, confused; pulse; thyroid",
       "a": "<b>Sits for 20 seconds, rocks, treads on the spot; not stiff; no fever; clear.</b>",
       "k": "key",
       "min": 1,
       "why": "No fever, no stiffness, clear: no malignant syndrome.",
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
       "a": "<b>QTc 438 ms, pulse 94.</b>",
       "k": "key",
       "why": "Before haloperidol changes and before propranolol.",
       "sec": "invest"
      },
      {
       "t": "Ferritin, TSH, glucose, electrolytes, CK",
       "tier": 2,
       "tat": 10,
       "a": "<b>14; 2.1; 92; normal; 160.</b>",
       "k": "key",
       "why": "Low iron makes the legs even more restless.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, weight, waist, HbA1c, lipids, prolactin",
       "tier": 2,
       "tat": 10,
       "a": "<b>Negative; taken today: first ever.</b>",
       "k": "key",
       "why": "The starting values that should've been there on day 1.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More or less",
     "q": "The nurse asks: 'Shall we increase haloperidol to 20? She's so agitated.' What do you say?",
     "sec": "pearls",
     "teach": "AKATHISIA: within days–weeks of start/increase: inner tension + must move, legs, can't sit; worse with DOSE. PSYCHOTIC agitation: fear, voices, less aim, doesn't concern the legs. Question: 'head or legs?' Danger: suicide, violence, tablet stopped.",
     "options": [
      {
       "t": "No. It's the haloperidol itself that's driving her through the corridor. We'll go down",
       "ok": true,
       "why": "The third increase was the third push.",
       "ref": "Antipsychotic adverse effects chapter, presentation and pearls (akathisia mislabelled); features STANDARD"
      },
      {
       "t": "Yes, 20 mg, and at night 5 more",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She'd be running through the wall tomorrow."
      },
      {
       "t": "Tie her down until she's calm",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Torture, for someone who has to move."
      },
      {
       "t": "Ignore it, she's walking peacefully",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "'I don't want to live' isn't peaceful."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What do you change today?",
     "sec": "manage",
     "teach": "1 HALOPERIDOL 15 → 5 mg (most need ≤ 5) or change: olanzapine 5–10 mg/quetiapine (weight!). 2 PROPRANOLOL 10 mg × 2–3 → 40–80 mg/day (not with asthma, pulse < 60, BP low). Instead: mirtazapine 7.5–15 mg at night; lorazepam 0.5–1 mg some days. 3 iron. Trihexyphenidyl only if stiff too.",
     "options": [
      {
       "t": "Reduce haloperidol to 5 mg or change to a drug that does it less, and propranolol 10 mg three times daily",
       "ok": true,
       "why": "She sleeps for six hours. The voices stay quiet.",
       "ref": "Antipsychotic adverse effects chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Stop everything at once and send her home",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The voices would be back within days."
      },
      {
       "t": "Methylphenidate, because she's restless",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It could bring on the next psychosis."
      },
      {
       "t": "Metoclopramide against the tension",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "From the same family: it makes the same thing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not worth living",
     "q": "'If this stays I don't want to live.' How do you answer?",
     "sec": "presentation",
     "teach": "Take it literally: ask about plan + means; somebody with her until it's calmer, near the nurses, no locked empty room. NAME it: 'side effect, has a name, goes within days'. Check 2×/day (Barnes scale 0–5). Not 'part of your illness'.",
     "options": [
      {
       "t": "'It's called akathisia, it comes from the tablet, and it'll go. Until then somebody stays with you. Are you thinking of doing something to yourself?'",
       "ok": true,
       "why": "'It has a name?' She cries, for the first time in days.",
       "ref": "Antipsychotic adverse effects chapter, presentation (restlessness); suicide risk and wording STANDARD"
      },
      {
       "t": "'It's part of your illness'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's part of our treatment."
      },
      {
       "t": "'Pull yourself together'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She has been doing just that for six days."
      },
      {
       "t": "Write it down and pass on",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The window's on the second floor."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four side effects",
     "q": "Four people on antipsychotics. Which one is the most urgent?",
     "sec": "scenarios",
     "teach": "A CLOZAPINE week 3, fever, chest pain, pulse 120: MYOCARDITIS: troponin, CRP, ECG, stop today. B dystonia (neck twisted): anticholinergic IM now, minutes. C +10 kg: change, metformin. D milk from the breasts: prolactin. NMS: stiff + fever + confused + CK: stop, cool, ICU.",
     "options": [
      {
       "t": "The man in week three of clozapine with fever, chest pain and a pulse of 120",
       "ok": true,
       "why": "His heart muscle can be inflamed: troponin now, stop the drug.",
       "ref": "Antipsychotic adverse effects chapter, glance, scenarios"
      },
      {
       "t": "The woman who's gained ten kilos",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Important, starting this week, not this hour."
      },
      {
       "t": "The woman with milk in her breasts",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Prolactin, and look at the drug in peace."
      },
      {
       "t": "The man with slightly trembling hands",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Lower the dose at the next visit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For the long run",
     "multi": true,
     "q": "She'll need a drug for at least a year or two. What do you set up? Select all.",
     "sec": "invest",
     "teach": "BASELINE + 12 weeks + yearly: weight (monthly at first), waist, BP, HbA1c, lipids, prolactin, ECG. +5–7% weight: act: metformin 500 → 1,000 mg × 2. LOWEST working dose; ONE drug. Movement check each visit (tongue: tardive). Allergy-like NOTE: 'Akathisia with haloperidol 15 mg; careful with metoclopramide'. Family; child wish.",
     "options": [
      {
       "t": "Weight, waist, blood pressure, sugar and fats now, after twelve weeks and every year",
       "ok": true,
       "why": "The heart dies of what nobody weighs.",
       "ref": "Antipsychotic adverse effects chapter, glance, invest and pearls"
      },
      {
       "t": "Lowest dose that keeps the voices away, and just one drug",
       "ok": true,
       "why": "Anything more buys side effects, not calm.",
       "ref": "Antipsychotic adverse effects chapter, manage (lowest dose)"
      },
      {
       "t": "Write in bold in her file and on a card: 'Akathisia with haloperidol'",
       "ok": true,
       "why": "The next night nurse will know it.",
       "ref": "Antipsychotic adverse effects chapter, pearls; alert card STANDARD"
      },
      {
       "t": "Not tell her about side effects, or she won't take it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She'd stop it, without telling us."
      },
      {
       "t": "Two antipsychotics for safety",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Twice the side effects, hardly any more effect."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Restless on an antipsychotic: ask 'head or legs?' Legs, worse with each dose: akathisia.</b></li><li>Dose down, not up. Propranolol (not with asthma).</li><li>It's a suicide risk: ask, and stay with her.</li><li>Baseline values on day 1, and lowest dose that works.</li></ul>"
  });

  add({
   "id": "the-wrong-pipe-24m",
   "chapter": "aspiration-pneumonia",
   "chapterTitle": "Aspiration pneumonia and aspiration pneumonitis",
   "title": "Down the wrong pipe",
   "teaser": "He had a fit, vomited, and breathed it in. An hour later 86%. 'Ceftriaxone and metronidazole!' calls the ward. It's a reflex, not a thought: what's burning in his lungs is stomach acid. No bacterium's in it yet. What does he need, and when would the antibiotic's turn come?",
   "specialty": "Emergency medicine / Chest medicine",
   "hue": 134,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Acid, Not Germs",
   "diagnosis": "Chemical pneumonitis after breathing in vomit",
   "patient": "Man, 24 years, 62 kg",
   "setting": "Regional hospital emergency",
   "vitals": {
    "Temp": "37.9 °C",
    "RR": "30",
    "SpO2": "86%",
    "BP": "122/74",
    "Pulse": "112"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If he gets antibiotics 'in any case', he may pay with diarrhoea and resistance. If nobody looks again after 48 hours, he pays with an abscess. The art lies in the second look."
   },
   "objectives": [
    {
     "t": "Tell acid from infection",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Support first, look again after 48 hours",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the wrong pipe for the future",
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
   "intro": "<p><b>Known epilepsy, fit for three minutes, vomited lying on his back.</b> <b>Wheezing and short of breath within an hour.</b> He's <b>waking up slowly</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHEN did he vomit, how quickly breathless (hours = acid, days = germ); what was in the stomach, teeth/piece missing?; before: cough, fever?; fit: how long, tablets taken?; alcohol, tablets, opioid; swallowing trouble; bowel obstruction; HIV, steroid; hospital lately; teeth",
       "a": "<b>Vomited an hour ago, healthy before that; valproate ran out four days ago; no alcohol; all teeth there.</b>",
       "k": "key",
       "min": 1,
       "why": "The real cause: an empty packet.",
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
       "t": "Airway: suck, look in the mouth; oxygen; breath sounds on both sides (one silent: a piece is stuck); wheeze; awake: GCS, tongue; belly; injury, shoulder; swallow later",
       "a": "<b>GCS 14; crackles right below and behind, wheeze; both sides audible; belly soft; tongue bitten.</b>",
       "k": "key",
       "min": 1,
       "why": "Right below: the straighter pipe goes there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Faint shadow at the lower right.</b>",
       "k": "key",
       "why": "Can be empty in the first hours, and frightening on day 2 without any germ.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, blood gas, glucose, sodium",
       "tier": 1,
       "tat": 10,
       "a": "<b>White cells 14, CRP 6; pO₂ 54; 104; 138.</b>",
       "k": "key",
       "why": "White cells rise after each fit. CRP 6 after one hour says nothing yet.",
       "sec": "invest"
      },
      {
       "t": "Valproate level",
       "tier": 2,
       "tat": 20,
       "a": "<b>Undetectable.</b>",
       "k": "key",
       "why": "Four days without a tablet.",
       "sec": "invest"
      },
      {
       "t": "Culture of phlegm",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not yet.</b>",
       "k": "key",
       "why": "If fever and pus come after 48 hours, then yes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The reflex",
     "q": "'Ceftriaxone and metronidazole?' What do you say?",
     "sec": "glance",
     "teach": "PNEUMONITIS (acid): witnessed, sudden, within ~2 h, healthy beforehand: NO antibiotic at first; often better in 24–48 h. PNEUMONIA (germs from the mouth): bad swallowers, over days, fever, pus: antibiotic. EXCEPTION at once: bowel obstruction, strongly weakened defence, shock/ventilator.",
     "options": [
      {
       "t": "Not now. An hour ago it was acid. We support him and look again after 48 hours: if he's no better then, he gets it",
       "ok": true,
       "why": "A date for looking again isn't doing nothing.",
       "ref": "Aspiration pneumonia chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "Yes, both, for ten days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Against acid ceftriaxone doesn't help."
      },
      {
       "t": "Yes, metronidazole alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's only for an abscess or pus in the chest."
      },
      {
       "t": "No, never, no matter what comes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In one of four or so germs come along later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What he needs",
     "q": "86%, wheezes, half awake. What do you do in the first ten minutes?",
     "sec": "manage",
     "teach": "On his SIDE, head low while vomiting, then upper body 30–45°; SUCK mouth; oxygen to 92–96%; salbutamol for wheeze; IV; nil by mouth. A solid piece/one silent lung: bronchoscopy. High flow/CPAP only if awake + not vomiting; tube: exhausted, GCS ≤ 8. NO steroid, NO washing out, NO charcoal.",
     "options": [
      {
       "t": "On his side, suck out the mouth, oxygen, salbutamol for the wheeze, nothing to eat or drink",
       "ok": true,
       "why": "After twenty minutes 94%.",
       "ref": "Aspiration pneumonia chapter, manage (suction, oxygen, supportive); specifics STANDARD"
      },
      {
       "t": "Dexamethasone against the inflammation",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It's been tried: no use, more infections."
      },
      {
       "t": "Rinse the lungs with saline",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The acid is long since neutral, the water isn't."
      },
      {
       "t": "On his back, so he can rest",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Until the second mouthful."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "48 hours",
     "q": "Two days later. A: no fever, 96% without oxygen, but the X-ray looks worse. B: 38.9 °C, yellow phlegm, 90%. Who needs an antibiotic?",
     "sec": "manage",
     "teach": "Treat the PERSON, not the X-ray: A none: home. B: now PNEUMONIA: amoxicillin-clavulanate 1.2 g IV × 3 or ceftriaxone 1–2 g; ≥ 48 h in hospital/recent antibiotics: piperacillin-tazobactam 4.5 g × 3–4; 5–7 days. Foul phlegm, cavity, empyema: + anaerobes, weeks, drain.",
     "options": [
      {
       "t": "B, for five to seven days. A goes home",
       "ok": true,
       "why": "The picture's always two days behind.",
       "ref": "Aspiration pneumonia chapter, glance, manage, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Both, because of the X-ray",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "One treats A's film, not A."
      },
      {
       "t": "Neither, it's acid",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "For B that was true two days ago."
      },
      {
       "t": "A, the X-ray's worse there",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He's just asked for lunch."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The old lady",
     "q": "Woman, 86, after a stroke, chokes on each meal, fever for three days, third time this year. The son: 'A tube into the stomach, then it can't happen again.' What do you say?",
     "sec": "populations",
     "teach": "Tube does NOT stop aspiration (saliva, reflux), nor prolong life in advanced dementia. Antibiotic yes (this is pneumonia). SWALLOW TEST, thickened, upright 90° + 30 min, small spoon, awake; TEETH brushing 2× daily (fewer pneumonias!); stop sedatives. Talk about goals: eat for joy, little by little.",
     "options": [
      {
       "t": "'The tube doesn't prevent it: she chokes on her saliva too. What helps: sitting up straight, small spoons, clean teeth. And let's talk about what matters to her'",
       "ok": true,
       "why": "A toothbrush does more than a tube.",
       "ref": "Aspiration pneumonia chapter, populations (tube feeding, end of life); oral care and posture STANDARD"
      },
      {
       "t": "'Yes, tomorrow'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It would be tied to her, and the cough would remain."
      },
      {
       "t": "'She mustn't eat any more'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That takes away her last joy, and helps little."
      },
      {
       "t": "'At 86 one doesn't treat that'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One treats her fever, and asks her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The empty packet",
     "multi": true,
     "q": "He's well again. What do you do so that it doesn't happen again? Select all.",
     "sec": "pearls",
     "teach": "WHY empty: BHU had none/money/way? Valproate again in his old dose, TODAY (level zero: loading 20 mg/kg = 1,240 mg IV when no vomiting/liver ok), 2 months' stock, reminder. FAMILY: on the side, nothing in the mouth, time it, > 5 min: help/midazolam. Shoulder + tongue check. Tell: fever, pus, breathless: come. Driving/height/water.",
     "options": [
      {
       "t": "Ask why the packet was empty, and give it again today with a reserve",
       "ok": true,
       "why": "The lung was the second accident. The first was the pharmacy.",
       "ref": "Aspiration pneumonia chapter, invest and pearls (treat cause: seizure); drug supply STANDARD"
      },
      {
       "t": "Show the family: on his side, nothing into the mouth, look at the clock",
       "ok": true,
       "why": "Had he been lying on his side, he'd be at home.",
       "ref": "Aspiration pneumonia chapter, pearls (treat cause); seizure first aid STANDARD"
      },
      {
       "t": "Come back with fever, yellow phlegm or bad breath: also in two weeks still",
       "ok": true,
       "why": "An abscess takes its time.",
       "ref": "Aspiration pneumonia chapter, scenarios (abscess); return window STANDARD"
      },
      {
       "t": "A spoon between the teeth next time",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It breaks teeth, which then land in the lung."
      },
      {
       "t": "Amoxicillin at home in case he vomits",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It doesn't work against acid next time either."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomited, breathed in, short of breath within two hours: acid. No antibiotic, but look again after 48 hours.</b></li><li>Choking for days with fever and pus: pneumonia, antibiotic 5–7 days.</li><li>Metronidazole only for an abscess or empyema.</li><li>On the side, clean teeth, treat the cause. A stomach tube doesn't prevent it.</li></ul>"
  });

  add({
   "id": "the-word-before-cancer-36f",
   "chapter": "endometrial-hyperplasia",
   "chapterTitle": "Endometrial hyperplasia",
   "title": "The word before 'cancer'",
   "teaser": "Three words on the report: 'hyperplasia with atypia'. She reads only that it isn't cancer, and is relieved. The surgeon reads that the womb should come out. She's been married for a year and has no child. Between two rights there's a narrow path, and it has milestones every three months.",
   "specialty": "Women's health",
   "hue": 314,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Narrow Path",
   "diagnosis": "Atypical endometrial hyperplasia in a woman who wants children",
   "patient": "Woman, 36 years, 88 kg, 156 cm",
   "setting": "National referral hospital gynaecology clinic",
   "vitals": {
    "BP": "138/86",
    "Pulse": "80",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a good third of these wombs cancer is already sitting beside the sample. If one just treats and doesn't look, it's missed. If one just cuts, the child's lost who might have been possible."
   },
   "objectives": [
    {
     "t": "Understand what 'atypia' means",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Offer both ways honestly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the cause: hormone without an opponent",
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
   "intro": "<p><b>Bleeds for two years at random, four to ten weeks apart, then for weeks.</b> <b>Sampling: hyperplasia WITH atypia.</b> <b>No pregnancy yet, dearly wanted.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cycle since the first; spotting, clots; pregnant?; children, tried how long; PCOS: hair, acne; weight curve; diabetes; tablets: tamoxifen, oestrogen, herbs; family: WOMB, BOWEL, ovary under 50 (Lynch); smear; clots, migraine, breast cancer (hormones); wish: how strong; whether partner's been examined",
       "a": "<b>Never more than five periods a year; hair on the chin; +20 kg in six years; mother diabetic; aunt: womb cancer at 47; 'a child is the most important thing'.</b>",
       "k": "key",
       "min": 1,
       "why": "No ovulation means no progesterone: the lining grows without a brake.",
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
       "t": "BMI, waist, blood pressure; hair, dark neck; pale; breast; belly; speculum: cervix; womb size, ovaries",
       "a": "<b>BMI 36; dark folds in the neck; pale; womb normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Dark neck: insulin's high. That's part of the cause.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test, blood count, ferritin",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative; Hb 9.4; 7.</b>",
       "k": "key",
       "why": "Needed before any hormone or procedure.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound through the vagina",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lining 19 mm, ovaries with many follicles, no mass.</b>",
       "k": "key",
       "why": "A lump in the ovary would change everything.",
       "sec": "invest"
      },
      {
       "t": "HYSTEROSCOPY with scraping + second pathologist",
       "tier": 1,
       "tat": 40,
       "a": "<b>Atypia confirmed, no cancer.</b>",
       "k": "key",
       "why": "A blind tube sees a small part. Before keeping the womb one must LOOK.",
       "sec": "invest"
      },
      {
       "t": "MRI of the pelvis",
       "tier": 2,
       "tat": 40,
       "a": "<b>No growth into the muscle.</b>",
       "k": "key",
       "why": "Another look for the cancer beside it.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, lipids, TSH; Lynch: test the sample (MMR)",
       "tier": 2,
       "tat": 20,
       "a": "<b>6.3%; high; normal; normal.</b>",
       "k": "key",
       "why": "Aunt at 47: the question has to be asked.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What it means",
     "q": "'It isn't cancer, is it?' What do you say truthfully?",
     "sec": "glance",
     "teach": "WITHOUT atypia: < 5% cancer in 20 years, mostly goes back: hormone. WITH atypia: cancer already there in up to ~1/3+ of removed wombs; later ~1/3. Cause: oestrogen without progesterone: weight, no ovulation, tamoxifen, oestrogen alone.",
     "options": [
      {
       "t": "'Not cancer, but its last step before. In about a third a cancer's already hidden nearby, so we'll look very carefully'",
       "ok": true,
       "why": "She asks: 'And a child?' Now the talk begins.",
       "ref": "Endometrial hyperplasia chapter, glance; figures STANDARD"
      },
      {
       "t": "'Everything's fine, come in a year'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In a year it could've become the next word."
      },
      {
       "t": "'It is cancer'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No, and she'd hear nothing after that."
      },
      {
       "t": "'It's nothing but hormones'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It begins with hormones. It doesn't end there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two ways",
     "q": "Which ways do you offer?",
     "sec": "manage",
     "teach": "STANDARD: womb + tubes out (ovaries stay before menopause; ♀ > 50: out too): safest. CHILD WISH: hormone coil LNG 52 mg (+/− medroxyprogesterone 10–20 mg/day or megestrol 160 mg) IF: cancer excluded by hysteroscopy + MRI, comes to controls, agrees to operation later. NO ablation: hides.",
     "options": [
      {
       "t": "The safest: take the womb out. Or, because she wants a child: a hormone coil with sampling every three months, and the womb afterwards",
       "ok": true,
       "why": "She chooses the narrow path, with her eyes open.",
       "ref": "Endometrial hyperplasia chapter, glance, manage and scenarios; preconditions STANDARD"
      },
      {
       "t": "Only operation, there's nothing to discuss",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's her womb, and there's a second way."
      },
      {
       "t": "Burn away the lining, then it's gone",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It scars over, and cancer grows unseen underneath."
      },
      {
       "t": "The combined pill, for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too weak for atypia, with oestrogen in it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The milestones",
     "q": "The coil's in place. When do you look again, and when does the path end?",
     "sec": "scenarios",
     "teach": "SAMPLE every 3 months (coil stays in: tube goes past it). TWO clean in a row → pregnancy, promptly, fertility clinic. No regression/atypia at 12 months, or cancer: operation. After children/no longer wanted: womb out (returns in ~1/4+). Clean + waiting: coil stays.",
     "options": [
      {
       "t": "A sample every three months. After two clean ones: become pregnant without delay. If atypia's still there after twelve months, or cancer: operation",
       "ok": true,
       "why": "It's written on her card, with dates.",
       "ref": "Endometrial hyperplasia chapter, scenarios (3-monthly, 12-month limit); two negatives STANDARD"
      },
      {
       "t": "When she bleeds again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It can grow without a drop."
      },
      {
       "t": "In five years, as long as the coil lasts",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The coil lasts five years. Trust doesn't."
      },
      {
       "t": "Ultrasound every month is enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Ultrasound measures millimetres, not cells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cause",
     "q": "Which single thing makes everything better: lining, cycle, child and heart?",
     "sec": "pearls",
     "teach": "WEIGHT: 88 kg → −5–10% (4.4–8.8 kg): ovulation often returns, regress more, relapse less. Metformin 500 mg → 1 g × 2: sugar 6.3% + PCOS (lining: weak evidence). Iron. Child wish: ovulation with LETROZOLE 2.5 mg after two clean samples; folic acid. Man: semen test NOW.",
     "options": [
      {
       "t": "Losing five to ten per cent of her weight, with real help",
       "ok": true,
       "why": "Fat tissue makes oestrogen around the clock.",
       "ref": "Endometrial hyperplasia chapter, manage, scenarios and pearls (obesity, weight loss); targets STANDARD"
      },
      {
       "t": "Eating no soya",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Soya beans aren't what's driving this."
      },
      {
       "t": "Oestrogen, so that her cycle comes back",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That would be oil on the fire."
      },
      {
       "t": "Bed rest",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She needs the opposite: movement."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "In whom else must the lining be looked at? Select all.",
     "sec": "populations",
     "teach": "BLEEDING after menopause: always (≥ 4 mm: sample). TAMOXIFEN + bleeding: sample regardless of thickness. Under 45 with years of irregular cycles/obesity/failed treatment. Oestrogen without progestogen with a womb. LYNCH: yearly from 35, operation ~40. PREVENT: PCOS: bleed ≥ every 3 months: progestogen 10–14 days or coil.",
     "options": [
      {
       "t": "In every woman who bleeds after menopause, even just once",
       "ok": true,
       "why": "One drop is enough as a reason.",
       "ref": "Endometrial hyperplasia chapter, glance, presentation (postmenopausal bleeding)"
      },
      {
       "t": "In a woman on tamoxifen who's bleeding",
       "ok": true,
       "why": "It protects the breast and stimulates the womb.",
       "ref": "Endometrial hyperplasia chapter, populations (tamoxifen)"
      },
      {
       "t": "In a young woman with four periods a year for years and heavy bleeding",
       "ok": true,
       "why": "Youth doesn't protect when the brake's missing.",
       "ref": "Endometrial hyperplasia chapter, populations (PCOS), invest"
      },
      {
       "t": "In every girl in her first year of periods",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "There irregular's normal, and sampling harm."
      },
      {
       "t": "In each pregnant woman",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The lining's supposed to be thick there."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>'Atypia': cancer may already be sitting beside it. Look by hysteroscopy, don't only suck a sample.</b></li><li>Safest: womb out. Child wish: hormone coil, sample every 3 months, limit 12 months.</li><li>Never burn the lining, never give oestrogen alone.</li><li>Weight's the cause and the cure. PCOS: a bleed at least every three months.</li></ul>"
  });
})();
